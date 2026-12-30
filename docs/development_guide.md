# 开发指南

以下操作以 Linux 和 ESP32-S3 为例。在仓库根目录运行 `make` 命令，使用 `make help` 查看可用命令。

## 开发环境

| 用途 | 需要的工具 |
| --- | --- |
| 选择工程 | Bash、GNU Make、Python 3.9 或更高版本 |
| 编译和烧录 | ESP-IDF v6.1.1、ESP32-S3 工具链 |
| 排版和命名检查 | `clang-format-20`、ESP-Clang 提供的 `clang-tidy` |

克隆仓库后需单独安装 SDK 和工具链。本机用 ESP-IDF Installation Manager（EIM）管理 `sdk/esp-idf/v6.1.1/` 和 `~/.espressif/`。只编译固件时可跳过排版和命名检查工具。

[Makefile][makefile] 默认加载 `~/.espressif/tools/activate_idf_v6.1.1.sh`。激活脚本或工具位置不同时，可在终端设置 `IDF_ACTIVATE`、`CLANG_FORMAT` 和 `CLANG_TIDY`，分别指向对应脚本或可执行文件。

## 选择工程

首次编译可直接按[快速开始][quick_start]操作。运行 `make list` 查看工程相对路径，星号与 `make current` 都表示本次生效的工程。找不到工程时，先核对[目录结构][layout]，再检查 `CMakeLists.txt` 是否直接使用 `include($ENV{IDF_PATH}/tools/cmake/project.cmake)` 或对应的 `${IDF_PATH}` 写法。

- **持续使用**　运行 `make select PROJECT=<path>`，将 `<path>` 换成列表中的相对路径。后续命令沿用此选择，`make current` 可核对路径。
- **临时使用**　例如 `make build PROJECT=examples/esp32/esp32s3_hello` 仅对本次编译生效。命令行指定的 `PROJECT` 优先于同名环境变量，两者都优先于已保存的选择。若之前执行过 `export PROJECT=…`，用 `unset PROJECT` 恢复已保存的选择。

## 编译与编辑器

运行 `make build` 编译当前工程。只有一个工程且尚未选择时，首次运行会自动选中它。固件和 `compile_commands.json` 生成在该工程的 `build/` 下。

在 VS Code 中打开仓库根目录，运行任务“选择 ESP-IDF 工程”，输入工程相对路径，再按 `Ctrl+Shift+B` 编译并生成 C++ 代码提示所需的编译数据库。

命令行和 VS Code 共用本机的 `.vscode/settings.json`。切换前保存编辑器中的修改，文件使用标准 JSON。`make select` 更新 `cmake.sourceDirectory` 和 `C_Cpp.default.compileCommands`，保留其他设置。Git 忽略此文件。

若设置文件含注释、尾逗号或其他解析错误，`make list` 会提示问题并列出候选工程。可先用 `make build PROJECT=<path>` 临时编译。修复设置后再用 `make select` 保存选择，工具不会覆盖无法解析的文件。

如需直接调用 ESP-IDF，在固件工程目录打开 Bash，加载环境后运行 `idf.py build`。

```bash
source "${IDF_ACTIVATE:-$HOME/.espressif/tools/activate_idf_v6.1.1.sh}"
idf.py build
```

## 烧录与串口监视

1. 运行 `make current` 核对工程。用 USB 数据线连接开发板，比较插拔前后的 `/dev/serial/by-id/`，确认新增的串口。首次加入串口用户组后，注销并重新登录 Linux。
2. **烧录会覆盖板上的原程序。** 确认目标板和工程后，将下方的 `/dev/ttyUSB0` 换成实际端口，依次执行两条命令。

   ```bash
   make flash PORT=/dev/ttyUSB0
   make monitor PORT=/dev/ttyUSB0
   ```

3. 对照实验说明检查输出。按 `Ctrl+]` 退出监视器。

## 代码检查

- `make lint` 依次检查排版和命名，保留源码原样。单独检查时使用 `make fmt-check` 或 `make tidy`。
- `make fmt` 将排版修改写入源码。修改后可用 `git diff` 查看变化。
- 给上述目标加 `-all` 可检查或格式化全仓，例如 `make lint-all`。全仓命令不接受 `PROJECT`。

排版检查扫描工程的 `main/`、`src/`、`include/` 和 `components/`，全仓排版还包含根目录的共享 `components/`。命名检查按 ESP-IDF 工程逐个运行，只检查参与编译的自写代码和引用的共享组件。检查结束后，临时的 Clang 编译数据库和配置副本自动清理。

[makefile]: ../Makefile
[quick_start]: ../README.md#快速开始
[layout]: project_conventions.md#目录组织
