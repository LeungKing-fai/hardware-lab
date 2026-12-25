# 工单管理

规格和工单存放在 `LeungKing-fai/hardware-lab` 的 GitHub Issues。
在仓库根目录用 `gh repo view --json nameWithOwner` 核对目标。
使用 `gh issue` 创建、查询、评论和编辑工单。关闭前先单独评论结论。

**PRs as a request surface: no.** 外部 PR 不进入需求分诊队列。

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
