# Hardware Lab

硬件学习笔记、单项实验和综合项目。各固件工程独立维护 CMake，仓库根目录的 Makefile 负责选择工程和调用工具。

## 第一次编译

在仓库根目录运行以下命令。[ESP32-S3 串口示例](examples/esp32/esp32s3_hello/README.md)的编译不需要开发板。

```bash
make list
make select PROJECT=examples/esp32/esp32s3_hello
make build
make lint
```

`make list` 用星号标记当前工程，`make current` 输出它的相对路径。只有一个工程且尚未选择时，`make build` 会自动选中它。固件与编译数据库位于工程的 `build/` 下。

## 切换工程

- **持续使用**　运行 `make select PROJECT=工程相对路径`。在 VS Code 打开仓库根目录，也可通过“运行任务 → 选择 ESP-IDF 工程”输入同一路径。切换后按 `Ctrl+Shift+B` 编译，生成该工程的 C++ 代码提示数据。
- **只用一次**　给单工程命令传入 `PROJECT`，例如 `make build PROJECT=examples/esp32/esp32s3_hello`。保存的选择和 VS Code 设置保持原样。
- **本机设置**　Make 使用根目录 `.vscode/settings.json` 中的 `cmake.sourceDirectory` 作为当前工程。`make select` 同步更新 `C_Cpp.default.compileCommands`，保留其他设置。此文件由 Git 忽略，使用标准 JSON。切换前请先保存编辑器中的修改。

命令会在 `examples/<平台>/<实验名>/` 和 `projects/<项目名>/firmware/` 下查找引入 `project.cmake` 的 ESP-IDF 工程。烧录或打开串口前先用 `make current` 核对目标，详见[串口示例](examples/esp32/esp32s3_hello/README.md)。

## 检查代码

| 当前工程 | 全仓 | 作用 |
| --- | --- | --- |
| `make fmt` | `make fmt-all` | 用 clang-format 写入排版修改 |
| `make fmt-check` | `make fmt-check-all` | 只检查排版 |
| `make tidy` | `make tidy-all` | 用乐鑫 clang-tidy 检查命名 |
| `make lint` | `make lint-all` | 检查排版和命名，不改源码 |

单工程排版只扫描所选工程的 `main/`、`src/`、`include/` 和 `components/`。全仓排版扫描上述实验和固件目录，另含仓库根目录的共享 `components/`。命名检查按 ESP-IDF 工程逐个运行，只检查参与编译的自写代码及引用的共享组件。Clang 的编译数据库和配置副本用完即清理。

全仓命令不接受 `PROJECT`。厂商和生成代码的目录排除表见 [.clang-format-ignore](.clang-format-ignore)，命名与硬件约定见 [AGENTS.md](AGENTS.md)。

## 目录和环境

- [examples/](examples/) 放实验，`docs/` 放中文学习资料，`tools/` 放辅助脚本。综合项目按需创建 `projects/<项目名>/{firmware,hardware,docs}`。Git 不跟踪空目录。
- 在其他电脑上安装 GNU Make、Python 3.9+、`clang-format-20` 和带 ESP32-S3 工具链及 ESP-Clang 的 ESP-IDF v6.1.1。本机的 `sdk/esp-idf/v6.1.1/` 与 `~/.espressif/` 均由 EIM 管理，克隆仓库时不会下载。
- Make 默认加载 `~/.espressif/tools/activate_idf_v6.1.1.sh`。可用 `IDF_ACTIVATE`、`CLANG_FORMAT`、`CLANG_TIDY` 指定其他路径。使用 `make help` 查看入口。
