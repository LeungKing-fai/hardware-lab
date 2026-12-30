# 工程约定

## 目录组织

| 路径 | 用途 |
| --- | --- |
| [`materials/`][materials] | 按物料编号查选型依据、图纸和验证记录。个人采购与库存保存在 Git 忽略的 `materials/local/` |
| `docs/<topic>/` | 按[学习主题][topics]整理笔记 |
| `lessons/`、`reference/`、`assets/` | 交互课、可打印速查页、共享样式与练习组件 |
| [`docs/questions/`][questions] | 按主题记录学习者的提问、推导与验证，同一问题的后续追问接在原文 |
| `learning-records/` | 已有能力、纠错和迁移证据。学习接续点见 [NOTES.md][notes] |
| `examples/<platform>/<experiment>/` | 单项实验，实验说明与代码放在一起 |
| `projects/<project>/` | 综合项目，按需建立 `firmware/`、`hardware/` 和 `docs/` |
| `components/` | 多个固件工程复用的组件 |
| `tools/` | 仓库共用的辅助脚本 |

按实际内容创建目录，Git 不跟踪空目录。每个固件工程独立维护 CMake，根目录的 [Makefile][makefile] 负责选择工程和调用工具。

## 文件与目录命名

- 文件和目录统一用英文。自定义目录名和文件主名使用小写 `snake_case`，例如 `circuit_design/`、`voltage_divider.md`、`status_led.cpp`。文档标题、正文和代码注释可以使用中文。
- 保留工具与框架约定的名称，如 `README.md`、`AGENTS.md`、`CMakeLists.txt`、`sdkconfig.defaults` 和 `.clang-format`。保留第三方库的原始命名。
- 保留插件规定的文件名，例如 `docs/agents/issue-tracker.md` 和 `docs/agents/triage-labels.md`。teach 沿用 `MISSION.md`、`RESOURCES.md`、`NOTES.md`、`lessons/0001-<dash-case>.html` 和 `learning-records/0001-<dash-case>.md`。
- 实验按功能命名，学习顺序放在[首页][experiments]。工程名、CMake 的 `project()` 名和固件主名尽量一致。

## Markdown 链接

仓库内所有 Markdown 文档统一使用引用式链接，正文、表格和图片都遵循此约定。链接定义按首次引用的顺序集中放在文末。同一篇文档中，相同地址复用同一标识。指向同一文件的不同章节或页码时，分别定义。

## 实验记录

实验目录的 `README.md` 说明实验目的、所需硬件、工作原理、操作步骤和预期结果。通用操作链接到[开发指南][development]。实测后补充实际结果、遇到的问题和解决方法，记录与预期不符的现象。

## 固件开发

自写代码放在工程内的 `main/`、`src/`、`include/` 或 `components/`。C 使用 `.c` 和 `.h`，C++ 使用 `.cpp` 和 `.hpp`，同一模块的头文件和实现文件共用主名。可复现的配置写入工程的 `sdkconfig.defaults`。

编辑器、排版和标识符命名分别以 [.editorconfig][editorconfig]、[.clang-format][clang_format] 和 [.clang-tidy][clang_tidy] 为准。人工检查以下约定。

- C 公共接口使用模块前缀，文件作用域静态变量使用 `s_` 前缀。类型名中的缩写按单词拼写，如 `I2cBus`。
- 函数名用动词，布尔量表达条件，如 `is_ready`。物理量注明单位，如 `report_period_ms`。
- 框架回调保留规定的符号与签名。遇到命名误报时，只在必要的声明或定义上使用 `NOLINT(readability-identifier-naming)` 并注明原因。

新增第三方或生成代码目录时，在 [.clang-format-ignore][clang_format_ignore] 中按 `**/directory_name/**` 添加一行。排版和命名检查共用这份排除表。

## 硬件设计

- KiCad 工程、顶层原理图和 PCB 共用主名。单板使用项目名，多板按板名分目录。保留器件位号、原厂型号和已有库名。
- 自定义网络名用大写下划线，低电平有效信号以 `_N` 结尾。原理图网络和固件引脚名称相互对应，如 `STATUS_LED` 和 `status_led_gpio`。

[materials]: ../materials/README.md
[topics]: ../README.md#学习资料
[questions]: questions/README.md
[notes]: ../NOTES.md
[makefile]: ../Makefile
[experiments]: ../README.md#实验
[development]: development_guide.md
[editorconfig]: ../.editorconfig
[clang_format]: ../.clang-format
[clang_tidy]: ../.clang-tidy
[clang_format_ignore]: ../.clang-format-ignore
