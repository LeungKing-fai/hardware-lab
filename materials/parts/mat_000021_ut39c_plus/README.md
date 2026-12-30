# MAT-000021 · 优利德 UNI-T UT39C+ 数字万用表

[物料目录][materials] · [中文说明书（离线 PDF）][local_manual] · [官网原件][manual] · [产品规格][product] · [通断档][continuity_mode]

## 型号与功能

- 实物面板标有 `UT39C+` 和 `4000 Count`。底部从左到右为 `10A`、`COM`、`VΩμAmA°C` 多功能孔。
- 据[优利德产品页][product]，交直流电压、电流及电阻为手动量程，电容为自动量程。另支持通断、二极管、三极管、频率、温度和非接触交流电场检测（NCV）。使用两节 1.5 V AA 电池。

## 说明书速查

优利德《UT39A+/C+ 新型数字万用表使用说明书》由两款仪表共用，文档编号 `110401107325X`，官网下载文件标为 REV.1。查分型号的参数时看 **UT39C+** 一栏。

| 要查的内容 | PDF 位置 |
| --- | --- |
| 安全要求、插孔、按键 | [第 1 页][manual_page_1]左栏第四节、中栏图 1 和第八节 |
| 电压、电阻、通断、二极管 | [第 1 页][manual_page_1]中栏图 2、图 3，右栏顶部第九节第 3、4 项 |
| 电容、频率 | [第 1 页][manual_page_1]右栏图 4、图 5 |
| 电流、温度、NCV | [第 2 页][manual_page_2]左栏图 6 至图 8 |
| 量程、分辨力、准确度及维护 | [第 2 页][manual_page_2]第十、十一节，换电池和保险管见图 9a、9b |

## 通断档

**先断开全部电源，确认电容已放电。** 通断实验只测离板的[开关][switch]、[跳线][jumper_wires]和[面包板][breadboard]上与电路隔离的空孔组。

1. 黑笔接中间的 `COM`，红笔接右侧多功能孔（说明书简写为 `VΩmA`）。左侧 `10A` 孔留空。
2. 旋钮拨到左侧 `400 Ω` 与 `10 mF` 之间的蜂鸣／二极管共用档。若处于二极管模式，短按黄色 `SEL/REL` 切到蜂鸣档。
3. 将表笔尖分开、轻碰、再分开，预期静音、连续鸣响并亮红灯、恢复静音。若不符，先停下复查插孔、档位、表笔和电池。

**蜂鸣条件**　[第 1 页第九节第 3 项][manual_page_1]和[第 2 页第十节第 4 项][manual_page_2]都标明 ≤10 Ω 时连续蜂鸣。静音条件分别写作 >51 Ω 和 >50 Ω。中间范围及临界值以读数为准，蜂鸣不能证明电阻为零。

**通断档实测**　[实验 01 复测][retest]中，表笔分开时静音，屏幕记为 `0L`。笔尖保持接触时持续蜂鸣、红灯亮，读数接近 0 Ω。记录时区分开路字符与低阻数值，首轮表显不变的原因未确定。

[materials]: ../../README.md
[local_manual]: manual_zh.pdf
[manual]: https://admin-meters.uni-trend.com.cn/static/upload/file/20211101/110401107325X%20UT39A%2BC%2B%E4%B8%AD%E6%96%87%E8%AF%B4%E6%98%8E%E4%B9%A6Chinese%20Manual%20%28%E5%90%88%E8%AE%A2%E6%9C%AC%29UNI-T%E5%94%9B%20REV.1%28RoHS%29.pdf
[product]: https://meters.uni-trend.com.cn/content/1289.html
[continuity_mode]: #通断档
[manual_page_1]: manual_zh.pdf#page=1
[manual_page_2]: manual_zh.pdf#page=2
[switch]: ../components.md#开关
[jumper_wires]: ../prototyping.md#杜邦线
[breadboard]: ../prototyping.md#面包板
[retest]: ../../../examples/electronics/continuity/README.md#万用表自检
