"""仓库根目录 Makefile 共用的工程选择、源码范围和 ESP-IDF 检查。"""

import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path
from tempfile import NamedTemporaryFile, TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
SETTINGS = ROOT / ".vscode/settings.json"
PREFIX = "${workspaceFolder}/"
SHARED = ROOT / "components"
SOURCE_DIRS = ("main", "src", "include", "components")
SUFFIXES = {".c", ".cc", ".cpp", ".cxx", ".h", ".hh", ".hpp", ".hxx"}
IDF_INCLUDE = re.compile(
    r'^[ \t]*(?i:include)\s*\(\s*("?)\$(?:ENV)?\{IDF_PATH\}/tools/cmake/project\.cmake\1\s*\)',
    re.MULTILINE,
)


def project_dirs():
    for pattern in ("examples/*/*", "projects/*/firmware"):
        for path in sorted(ROOT.glob(pattern)):
            if path.is_dir() and path.resolve() == path:
                yield path


def is_idf_project(path):
    cmake = path / "CMakeLists.txt"
    if not cmake.is_file():
        return False
    # 排除 CMake 的块注释（含 #[=[...]=]）和行注释，再匹配实际的 include 指令。
    content = re.sub(r"#\[(=*)\[.*?\]\1\]|#[^\n]*", "", cmake.read_text(encoding="utf-8-sig"), flags=re.DOTALL)
    return IDF_INCLUDE.search(content) is not None


def settings():
    try:
        data = json.loads(SETTINGS.read_text(encoding="utf-8-sig"))
    except FileNotFoundError:
        return {}
    except (UnicodeError, json.JSONDecodeError) as error:
        raise ValueError("无法解析 .vscode/settings.json，请使用标准 JSON。原文件未改动。") from error
    if not isinstance(data, dict):
        raise ValueError(".vscode/settings.json 应为 JSON 对象。原文件未改动。")
    return data


def save_selection(project):
    data = settings()
    path = PREFIX + project.relative_to(ROOT).as_posix()
    data["cmake.sourceDirectory"] = path
    data["C_Cpp.default.compileCommands"] = f"{path}/build/compile_commands.json"
    data.setdefault("cmake.configureOnOpen", False)
    SETTINGS.parent.mkdir(exist_ok=True)
    with NamedTemporaryFile("w", dir=SETTINGS.parent, delete=False) as temp:
        json.dump(data, temp, ensure_ascii=False, indent=2)
        temp.write("\n")
    os.replace(temp.name, SETTINGS)


def selected(available, override):
    name = override or settings().get("cmake.sourceDirectory")
    if not name and len(available) == 1:
        return available[0]
    if isinstance(name, str) and name:
        path = ROOT / name.removeprefix(PREFIX)
        if path in available:
            return path
    return None


def excluded_dirs():
    # 和 clang-format 共享同一份排除表，避免格式化和命名检查的范围漂移。
    result = set()
    for line in (ROOT / ".clang-format-ignore").read_text().splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        match = re.fullmatch(r"\*\*/([.\w-]+)/\*\*", line)
        if not match:
            sys.exit(f".clang-format-ignore 中不支持的目录规则 {line}")
        result.add(match[1])
    return result


def sources(roots, excluded):
    for root in roots:
        if root.is_symlink():
            continue
        for base, dirs, files in os.walk(root):
            dirs[:] = [d for d in dirs if d not in excluded and not d.startswith(".")]
            for name in files:
                path = Path(base) / name
                if path.suffix.lower() in SUFFIXES and not path.is_symlink() and path.is_file():
                    yield path


def tidy(project, excluded):
    roots = [project / d for d in SOURCE_DIRS] + [SHARED]
    # 仅指定 -B 仍会改写原工程的 sdkconfig，必须同时隔离配置文件。
    with TemporaryDirectory(prefix="hardware-lab-tidy-") as tmp:
        config = Path(tmp) / "sdkconfig"
        if (project / "sdkconfig").is_file():
            shutil.copyfile(project / "sdkconfig", config)
        configure = subprocess.run(
            ["idf.py", "-C", project, "-B", tmp, f"-DSDKCONFIG={config}", "-DIDF_TOOLCHAIN=clang", "reconfigure"],
            env={**os.environ, "TMPDIR": tmp},
            stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True,
        )
        if configure.returncode:
            sys.stderr.write(configure.stdout)
            sys.exit(configure.returncode)

        database = json.loads((Path(tmp) / "compile_commands.json").read_text())
        compiled = {(Path(row["directory"]) / row["file"]).resolve() for row in database}
        files = compiled.intersection(sources(roots, excluded))
        if not files:
            sys.exit(f"编译数据库中没有可检查的自写 C/C++ 源文件 {project}")
        headers = "^(" + "|".join(re.escape(str(d)) for d in roots) + ")/"
        ignored = "^" + re.escape(str(ROOT)) + "/.*/(" + "|".join(map(re.escape, sorted(excluded))) + ")/"
        subprocess.run(
            [os.environ["CLANG_TIDY"], "-p", tmp, "--warnings-as-errors=readability-identifier-naming",
             f"--header-filter={headers}", f"--exclude-header-filter={ignored}", *sorted(files)],
            env={**os.environ, "TMPDIR": tmp}, check=True,
        )


def main(action):
    available = [p for p in project_dirs() if is_idf_project(p)]
    override = os.getenv("PROJECT")
    if action == "list":
        try:
            active = selected(available, override)
        except (OSError, ValueError) as error:
            print(f"警告：{error} 仅列出候选工程，可用 PROJECT 指定目标。", file=sys.stderr)
            active = None
        for p in available:
            print("*" if p == active else " ", p.relative_to(ROOT))
        if not available:
            print("没有找到 ESP-IDF 工程。")
        return

    all_projects = action.endswith("-all")
    if all_projects:
        if override:
            sys.exit("全仓命令不接受 PROJECT，请改用单工程命令。")
        targets = list(project_dirs()) if action.startswith("fmt") else available
    else:
        if action == "select" and not override:
            sys.exit("用 make select PROJECT=工程相对路径 选择工程。")
        project = selected(available, override)
        if not project:
            sys.exit("找不到唯一的有效工程。用 make list 查看路径，再运行 make select PROJECT=工程相对路径。")
        if action == "select" or (action == "build" and not override and not settings().get("cmake.sourceDirectory")):
            save_selection(project)
        if action in ("current", "select", "build", "flash", "monitor"):
            print(project.relative_to(ROOT))
            return
        targets = [project]

    excluded = excluded_dirs()
    if action.startswith("fmt"):
        roots = [p / d for p in targets for d in SOURCE_DIRS]
        if all_projects:
            roots.append(SHARED)
        files = sorted(sources(roots, excluded))
        if not files:
            sys.exit("未找到可格式化的自写 C/C++ 文件。")
        flags = ["--dry-run", "--Werror"] if "check" in action else ["-i"]
        print(f"{action}  {len(files)} 个文件", flush=True)
        subprocess.run([os.environ["CLANG_FORMAT"], *flags, *files], check=True)
    elif action in ("tidy", "tidy-all"):
        if not targets:
            sys.exit("没有找到 ESP-IDF 工程。")
        for p in targets:
            print(f"tidy  {p.relative_to(ROOT)}", flush=True)
            tidy(p, excluded)
        print("命名检查通过")


if __name__ == "__main__":
    try:
        main(sys.argv[1])
    except subprocess.CalledProcessError as error:
        sys.exit(error.returncode)
    except (OSError, ValueError) as error:
        sys.exit(str(error))
