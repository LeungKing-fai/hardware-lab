# Hardware Lab 协作约定

## 工程与资料

- 单项实验放在 `examples/<平台>/<实验名>/`，综合项目放在 `projects/<项目名>/`。项目下的 `firmware/`、`hardware/`、`docs/` 分别保存固件、硬件设计和说明。
- 自建工程、组件和源文件主名用英文 `snake_case`。实验按功能命名，学习顺序放在 README。学习资料和实验说明用中文，文档目录和标题可用中文。
- 每个固件工程独立维护 CMake。项目名、`project()` 名和固件主名尽量一致。保留 `CMakeLists.txt`、`sdkconfig.defaults` 等约定文件名。目录按需创建，不加占位文件。

## 代码

- 编辑器、排版和命名分别以 [.editorconfig](.editorconfig)、[.clang-format](.clang-format)、[.clang-tidy](.clang-tidy) 为准。自写固件放在工程的 `main/`、`src/`、`include/` 或 `components/`。跨工程复用的组件放在仓库根目录 `components/`。
- 保留 SDK、第三方库和生成文件。新增外部目录时在 [.clang-format-ignore](.clang-format-ignore) 添加 `**/目录名/**`，供格式化和命名检查共用。框架回调保留规定的符号与签名，若命名检查误报，仅在必要的声明或定义上注明原因并使用 `NOLINT(readability-identifier-naming)`。
- C 用 `.c` 和 `.h`，C++ 用 `.cpp` 和 `.hpp`，同一模块的头文件与实现文件主名一致。人工检查 C 接口的模块前缀、文件作用域静态变量的 `s_` 前缀和缩写拼法，如 `I2cBus`。
- 函数名用动词，布尔量表达条件，如 `is_ready`。数值名标明物理单位，如 `report_period_ms`、`voltage_mv`。

## 硬件

- KiCad 工程、顶层原理图和 PCB 共用主名。单板用项目名，多板按板名分目录。保留器件位号、原厂型号和已有库名。
- 自定义网络名用大写下划线，低电平有效信号用 `_N` 后缀。网络与固件引脚名相互对应，如 `STATUS_LED` 和 `status_led_gpio`。

## 验证

- 修改 ESP-IDF 工程后，在仓库根目录运行 `make build PROJECT=<工程目录>` 和 `make lint PROJECT=<工程目录>`，避免改变用户选中的工程。改动共享组件或检查工具时运行 `make lint-all`。任务和工程切换见 [README](README.md)。
- 区分预期结果、实际测量和待验证事项，注明是否实板验证。可复现的配置保存在各项目的 `sdkconfig.defaults`。提交前排除本机 SDK、构建缓存、编辑器绝对路径和设备凭据。
