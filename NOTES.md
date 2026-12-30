# 教学接续

## 下次从这里开始

[第二课问答][gpio_feedback]已记录四道检查题。电压方向和输入电平判断正确。学习者知道零压降不能证明短路，提出了“没有接 GND”的解释。已给出下拉反例，仍待学习者复述。见[学习记录 0008][record_0008]。尚无 GPIO 实测。

1. 先看[断开地线后的五问][open_circuit]的作答。再回到下拉电阻一端始终接地的情况，让学习者画出松开和按下时的电流路径，解释压降变化以及电阻在两种状态下各起什么作用。
2. 再回到同组脚变式。A 接 2 脚、3.3 V 接 1 脚时，松开和按下分别读几？能沿线说明理由后再核对实板引脚与测量方案。
3. 一周后不看图重画上拉电路，标出松开和按下时的电阻压降与 A 对地电压。给出一例“等电位但没有直连”，再把图旋转半圈，解释上下拉的名称是否改变。

## 已确认的教法

- 学习者希望保留自己提出的问题、解答过程和答案。沿用[学习问答][questions]，同主题的追问和后续作答追加到原文。区分学习者原话、教师解释和实际验证，保留判断变化的原因。结束时把待验证的问题接到本页开头。
- 讲上下拉等电路概念时先给示意图，标明节点、接地和开关状态，再用公式核对电压、电流。
- 用中文教学，保留器件丝印和 API 原名。先看一项可观察的现象，提出预测，再查一手资料。每轮只引入解决当前问题所需的新知识。
- 首次接触的接线、时序、内存和故障处理，先让学习者画图、写关键逻辑或说出判断。卡住时先给一个可验证的提示，再解释和示范。已熟悉的工作交给 AI 实现，学习者定义验收并审查证据。
- 按模块接口分工，同时追问隐藏的物理条件、错误语义和验证方法。综合项目沿用 `/grill-me → /to-spec → /to-tickets`，遇到未知原理插入 `/teach` 和单项实验。
- 下一次学习开头不看答案复述上次结论，约一周后用另一组孔位或故障场景再测。按表现调整间隔，不按课表自动升级。

## 初评依据

| 已有证据 | 教学安排 |
| --- | --- |
| [节点电压与分压][record_0001] | 已能纸面迁移，带到实物测量 |
| [软件工具与内存][record_0002] | 跳过工具入门，用真实故障复核内存和调度 |
| [读数是否仍然有效][record_0003] | 将旧值处理列入第一版验收 |
| [硬件实操起点][record_0004] | 已有[自检复测][record_0005]和[通断迁移][record_0006]证据，待验证 GPIO 输入 |

新证据写入学习记录或对应实验，随后替换本页的“下次从这里开始”。课程页的输入不会自动写入仓库。

[gpio_feedback]: docs/questions/gpio_pulls.md#本轮作答与反馈
[record_0008]: learning-records/0008-voltage-difference.md
[open_circuit]: docs/questions/gpio_pulls.md#断开地线后的五个问题
[questions]: docs/questions/README.md
[record_0001]: learning-records/0001-node-voltage.md
[record_0002]: learning-records/0002-software-foundations.md
[record_0003]: learning-records/0003-sample-validity.md
[record_0004]: learning-records/0004-hardware-baseline.md
[record_0005]: learning-records/0005-continuity-check.md
[record_0006]: learning-records/0006-switch-nodes.md
