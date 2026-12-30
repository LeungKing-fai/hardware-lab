# Hardware Lab 协作约定

文件和目录用英文命名，自定义名称用 `snake_case`。学习资料、实验说明和代码注释可用中文。

## 按任务读取

- 新建工程、整理资料、编写固件或设计硬件前，阅读[工程约定][conventions]。
- 编写或修改 Markdown 文档时，遵循[全仓链接约定][markdown_links]。
- 配置环境、切换工程、编译或烧录前，阅读[开发指南][development]。

## 继续教学

- 学习、复习或调用 `/teach` 时，先读 [MISSION.md][mission]、[NOTES.md][notes]、`learning-records/` 中最新及相关记录，再核对[路线][learning_path]和实验实测。按证据接续，先处理学习者带回的结果。更改学习目标前确认。
- 先让学习者预测或尝试，再按需提示、讲解和做变式。用[资料索引][resources]核对原厂资料和实物版本。熟悉的实现可委托 AI，关键接线、时序、错误语义和实物验收需能独立解释。
- 课程、速查页和共享组件放在 `lessons/`、`reference/`、`assets/`。沿用 teach 插件的 `0001-<dash-case>.html` 和 `learning-records/0001-<dash-case>.md` 命名，课程与学习记录分别递增。课程链接实验与来源，支持离线练习。
- 网页预测、主机测试、编译和实测分别记录。原始观察进对应实验，明确先验能力、独立迁移、误区纠正或目标变化才新增学习记录，写明依据与待验项。过时记录保留并指向新记录。结束时更新 NOTES.md 的接续点，安排一次延迟复习。
- 公开内容不写个人职业、私人项目细节或机器路径。遵守下方调试案例发布约定。

## 修改与验证

- 各固件工程独立维护 CMake。在仓库根目录用 `PROJECT=<path>` 临时指定工程，保留用户当前的选择。
- 修改 ESP-IDF 工程后，运行 `make build PROJECT=<path>` 和 `make lint PROJECT=<path>`。修改共享组件或检查工具后，运行 `make lint-all`。
- 报告验证结果时，区分编译通过、预期现象和实板测量，注明尚未验证的部分。
- 目录按需创建，不加占位文件。保留 SDK、第三方库和生成文件。提交前排除本机 SDK、编辑器配置中的绝对路径、构建产物和设备凭据。

## Agent skills

- 处理规格或工单前，阅读 [GitHub Issues 管理约定][issues]。
- 硬件调试中出现可复用的证据时，按[硬件调试记录][hardware_debug]主动查重、脱敏并起草。每次发布或更新前先请用户确认。
- 分诊工单前，阅读[分诊标签][triage]。
- 探索领域术语或设计决策前，阅读[领域文档][domain]。

[conventions]: docs/project_conventions.md
[markdown_links]: docs/project_conventions.md#markdown-链接
[development]: docs/development_guide.md
[mission]: MISSION.md
[notes]: NOTES.md
[learning_path]: docs/learning_path.md
[resources]: RESOURCES.md
[issues]: docs/agents/issue-tracker.md
[hardware_debug]: docs/agents/issue-tracker.md#硬件调试记录
[triage]: docs/agents/triage-labels.md
[domain]: docs/agents/domain.md
