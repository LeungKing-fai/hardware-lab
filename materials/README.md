# 个人工程物料库

[Hardware Lab][home] · [选型、采购与盘点][guide] · [串口实验用料][serial_parts]

点击编号查档案，按编号搜索使用该物料的实验和项目。

| 编号 | 类别 | 名称 | 区分规格 | 库存单位 |
| --- | --- | --- | --- | --- |
| [MAT-000001][board] | 开发板 | ESP32-S3 | 图纸标注 N16R8，实物待核。双 USB-C，CH340C，排针行距 25.40 mm | 块 |
| [MAT-000002][breadboard] | 原型搭建 | 面包板 | 400 孔，[双板实装][board_fit] | 块 |
| [MAT-000003][sht31] | 传感器 | SHT31 温湿度模块 | 板标 SHT3X-DIS，4 针，具体芯片待核 | 块 |
| [MAT-000004][capacitor] | 电容 | 瓷片电容 | 104，100 nF，50 V | 只 |
| [MAT-000005][potentiometer] | 电位器 | 3296W | 103，10 kΩ | 只 |
| [MAT-000006][display] | 显示 | 白色显示模块 | 0.96 英寸，4 针，带稳压，已焊排针，驱动待核 | 块 |
| [MAT-000007][switch] | 开关 | 立式微动开关 | 6 × 6 × 5 mm | 只 |
| [MAT-000008][jumper_wires] | 连接线 | 杜邦线 | 公对公，21 cm | 根 |
| [MAT-000009][jumper_wires] | 连接线 | 杜邦线 | 公对母，21 cm | 根 |
| [MAT-000010][jumper_wires] | 连接线 | 杜邦线 | 母对母，21 cm | 根 |
| [MAT-000011][storage_box] | 收纳 | 塑料分格盒 | 可拆分，15 格 | 个 |
| [MAT-000012][led] | 发光二极管 | 5 mm 直插 LED | 透明外壳，发光颜色待核 | 只 |
| [MAT-000013][led] | 发光二极管 | 5 mm 直插 LED | 红色外壳，发光颜色待核 | 只 |
| [MAT-000014][led] | 发光二极管 | 5 mm 直插 LED | 绿色外壳，发光颜色待核 | 只 |
| [MAT-000015][led] | 发光二极管 | 5 mm 直插 LED | 乳白外壳，发光颜色待核 | 只 |
| [MAT-000016][led] | 发光二极管 | 5 mm 直插 LED | 橙色外壳，发光颜色待核 | 只 |
| [MAT-000017][led] | 发光二极管 | 5 mm 直插 LED | 蓝色外壳，发光颜色待核 | 只 |
| [MAT-000018][led] | 发光二极管 | 5 mm 直插 LED | 黄色偏黄绿外壳，发光颜色待核 | 只 |
| [MAT-000019][tft] | 显示 | 1.54 英寸 TFT 彩屏 | 240 × 240（RGB），8 针，已焊排针，驱动待核 | 块 |
| [MAT-000020][adxl345] | 传感器 | GY-291 三轴加速度模块 | 板标 ADXL345，8 针，已焊排针 | 块 |
| [MAT-000021][meter] | 测量工具 | 优利德 UNI-T UT39C+ 数字万用表 | 4000 计数，三插孔，通断与二极管共用档位 · [中文说明书][meter_manual] | 台 |

[杜邦线接法][jumper_wires] · [组合装拆分][assortment]

## 本机台账

- `materials/local/inventory.md`　库存、库位与占用
- `materials/local/purchases.md`　店铺、货号与历史价格

两份台账仅存本机，Git 不同步。

[home]: ../README.md
[guide]: guide.md
[serial_parts]: ../examples/esp32/esp32s3_hello/README.md#硬件准备
[board]: parts/mat_000001_esp32s3/README.md
[breadboard]: parts/prototyping.md#面包板
[board_fit]: parts/mat_000001_esp32s3/README.md#面包板适配
[sht31]: parts/mat_000003_sht31.md
[capacitor]: parts/components.md#瓷片电容
[potentiometer]: parts/components.md#电位器
[display]: parts/mat_000006_display.md
[switch]: parts/components.md#开关
[jumper_wires]: parts/prototyping.md#杜邦线
[storage_box]: parts/prototyping.md#收纳盒
[led]: parts/components.md#直插-led
[tft]: parts/mat_000019_tft.md
[adxl345]: parts/mat_000020_adxl345.md
[meter]: parts/mat_000021_ut39c_plus/README.md
[meter_manual]: parts/mat_000021_ut39c_plus/manual_zh.pdf
[assortment]: parts/components.md#组合装
