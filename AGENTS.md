# Hardware Lab 协作约定

文件和目录用英文命名，自定义名称用 `snake_case`。学习资料、实验说明和代码注释可用中文。

## 按任务读取

- 新建工程、整理资料、编写固件或设计硬件前，阅读[工程约定](docs/project_conventions.md)。
- 配置环境、切换工程、编译或烧录前，阅读[开发指南](docs/development_guide.md)。

## 修改与验证

- 各固件工程独立维护 CMake。在仓库根目录用 `PROJECT=<path>` 临时指定工程，保留用户当前的选择。
- 修改 ESP-IDF 工程后，运行 `make build PROJECT=<path>` 和 `make lint PROJECT=<path>`。修改共享组件或检查工具后，运行 `make lint-all`。
- 报告验证结果时，区分编译通过、预期现象和实板测量，注明尚未验证的部分。
- 目录按需创建，不加占位文件。保留 SDK、第三方库和生成文件。提交前排除本机 SDK、编辑器配置中的绝对路径、构建产物和设备凭据。

## Agent skills

- 处理规格或工单前，阅读 [GitHub Issues 管理约定](docs/agents/issue-tracker.md)。
- 硬件调试中出现可复用的证据时，按[硬件调试记录](docs/agents/issue-tracker.md#硬件调试记录)主动查重、脱敏并起草。每次发布或更新前先请用户确认。
- 分诊工单前，阅读[分诊标签](docs/agents/triage-labels.md)。
- 探索领域术语或设计决策前，阅读[领域文档](docs/agents/domain.md)。
