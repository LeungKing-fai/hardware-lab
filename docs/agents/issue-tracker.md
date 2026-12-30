# 工单管理

规格和工单存放在 `LeungKing-fai/hardware-lab` 的 GitHub Issues。
在仓库根目录用 `gh repo view --json nameWithOwner` 核对目标。
使用 `gh issue` 创建、查询、评论和编辑工单。关闭前先单独评论结论。

**PRs as a request surface: no.** 外部 PR 不进入需求分诊队列。

## 硬件调试记录

每条 Issue 围绕一个可观察的故障现象。排查得到可复用的证据后就可以起草，根因尚未确定时标明待验证项。参见[调试模板][debug_template]和[串口烧录案例 #1][serial_issue]。

1. **先查重**　用型号、现象或原始报错搜索开放和已关闭的 Issue，例如 `gh issue list --state all --search '"No esp32s3 device found"'`。阅读相似记录的正文和评论。同一现象的不同原因在原单分开说明，复发时优先补充原单。
2. **整理证据**　标题写明平台、环境和故障现象。正文概括排查过程、无效尝试和解决办法。用到终端时单列「命令行排查」，按下方[记录方法][cli_diagnostics]整理。后续进展写入评论。
3. **选择标签**　用 `debug` 标记调试案例，按需搭配 `platform:<平台系列>` 和 `topic:<技术主题>`。例如 ESP32-S3 的串口问题使用 `platform:esp32` 和 `topic:serial`。优先复用已有标签，具体型号和系统写在标题或正文。调试记录不使用任务分诊或 `wayfinder:*` 标签。
4. **发布前确认**　仓库公开，去掉用户名、主机名、私人路径、设备唯一标识和凭据。每次先向用户展示脱敏草稿、拟用标签和状态变更，确认后再创建或更新 Issue、追加评论或新增标签。
5. **实测后关闭**　排查中保持 Open。实测通过后单独评论验证方法、实际结果和结论，再关闭 Issue。检索历史案例时包含已关闭的记录，例如 `gh issue list --state all --label debug --label topic:serial`。

### 命令行排查

按实际诊断顺序，每一步写明要验证的问题、执行的命令、关键输出、判断及下一步。让读者能从同一报错出发，逐步定位到原因。

- 交代执行目录、环境和可变参数。命令放入可复制的 `bash` 代码块，输出另用 `text` 代码块。保留关键参数、管道和错误码，说明空输出能否排除某个原因。
- 指出哪条证据改变了判断，以及结果不同时该查什么。实测、示例和未验证的建议分开写。没有保留输出时如实描述观察结果。
- 将复位、烧录、修改权限等操作与只读检查分开，提前说明影响。记录修复后复查的命令和成功标志。

## 子工单与依赖

优先使用 GitHub 原生子工单和阻塞关系。若本机 gh 缺少相应选项，在仓库根目录用 `gh api --method POST` 建立关系。路径使用工单编号，`-F` 参数使用关联工单的数字数据库 ID，可通过 `gh api "repos/{owner}/{repo}/issues/$number" --jq .id` 查询。

| 操作 | API 路径 | 参数 |
| --- | --- | --- |
| 将子单加入父单 | `repos/{owner}/{repo}/issues/<parent_number>/sub_issues` | `-F sub_issue_id=<child_id>` |
| 为被阻塞单添加依赖 | `repos/{owner}/{repo}/issues/<blocked_number>/dependencies/blocked_by` | `-F issue_id=<blocker_id>` |

若仓库不支持这些关系，在父单维护任务清单，在子单注明 `Part of #编号` 和 `Blocked by: #编号`。全部阻塞单关闭后才可开始。

## Wayfinding operations

- 用 `wayfinder:map` 标记主工单，按模板记录目标、备注、已决事项、待明确事项和范围外事项。
- 子工单只用 `wayfinder:research`、`wayfinder:prototype`、`wayfinder:grilling`
  或 `wayfinder:task`，不混用分诊标签。
- 按主单顺序选取第一条未关闭、无人认领且无未解决依赖的子单，先指派给自己。
- 评论结论并关闭子单，再将一句话摘要和链接写入主单的 `Decisions so far`。

[debug_template]: ../../.github/ISSUE_TEMPLATE/hardware_debug.md
[serial_issue]: https://github.com/LeungKing-fai/hardware-lab/issues/1
[cli_diagnostics]: #命令行排查
