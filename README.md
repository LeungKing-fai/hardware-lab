# Hardware Lab

个人硬件学习与实践仓库，记录电子基础、嵌入式开发、电路与 PCB 设计，以及软硬件结合的项目实践。

## 从桌面温湿度监测仪开始

[学习目标][mission] · [十二周参考路线][learning_path] · [学习进度][notes] · [资料索引][learning_resources]

**第一课　[万用表、导通与面包板内部结构][continuity_lesson]**　先预测哪两个孔相通，再用断电的空面包板和离板开关验证。[实验单][continuity_experiment] · [可打印速查页][continuity_reference] · [通断问答][continuity_questions]

**第二课　[按键与 GPIO 上拉、下拉][gpio_lesson]**　切换松开和按下，对比电阻两端的压降与 GPIO 输入电压，换一对开关脚预测读数。[四种状态速查][gpio_reference] · [电平与压降问答][gpio_questions]

保留仓库目录结构，在浏览器中按 `Ctrl+O` 选择 `lessons/` 中的课件即可离线练习。下次对 AI 说“继续学习”，附上实测记录或卡住的地方。

## 个人工程物料库

[按规格查物料][materials] · [选型、采购与盘点][materials_guide]

- [MAT-000001 ESP32-S3][board] · [引脚定义图][pinout] · [原理图][schematic] · [尺寸图][dimensions] · [厂商资料索引][resources]
- [ESP32-S3 双面包板接法][fit]

## 实验

| 平台 | 实验 | 学习内容 |
| --- | --- | --- |
| 无需开发板 | [通断测量][continuity_experiment] | 万用表自检、面包板孔组与开关触点 |
| ESP32-S3 | [串口输出][serial_experiment] | 读取芯片核心数，用 FreeRTOS 定时输出计数 |

## 快速开始

按[开发指南][environment]准备好 ESP-IDF 后，在仓库根目录编译 ESP32-S3 串口实验。编译无需连接开发板。

```bash
make select PROJECT=examples/esp32/esp32s3_hello
make build
```

成功后可在实验目录的 `build/` 下找到 `esp32s3_hello.bin`。接上开发板后，按[实验步骤][serial_steps]验证串口输出。

## 学习资料

- [硬件术语总表][terms] · 按板上标记查英文全称、中文含义和实际用途
- [学习问答][questions] · 按主题找原问题、解答过程和回验结果
- [为什么 IO19 是模组第 13 脚，却接到排针第 20 脚？][io19]

笔记按以下主题归档。尚无笔记的目录会随首篇笔记一起入库。

| 主题 | 笔记目录 |
| --- | --- |
| 电子基础 | `docs/electronics_basics/` |
| 元器件 | `docs/electronic_components/` |
| 电路设计 | `docs/circuit_design/` |
| PCB 设计 | `docs/pcb_design/` |
| 嵌入式开发 | `docs/embedded_development/` |
| 通信协议 | `docs/communication_protocols/` |

## 开发文档

- [开发指南][development] · 环境配置、工程切换、编译烧录和代码检查
- [工程约定][conventions] · 目录组织、文件命名、固件与硬件设计

[mission]: MISSION.md
[learning_path]: docs/learning_path.md
[notes]: NOTES.md
[learning_resources]: RESOURCES.md
[continuity_lesson]: lessons/0001-continuity.html
[continuity_experiment]: examples/electronics/continuity/README.md
[continuity_reference]: reference/continuity.html
[continuity_questions]: docs/questions/continuity.md
[gpio_lesson]: lessons/0002-gpio-pulls.html
[gpio_reference]: reference/gpio_pulls.html
[gpio_questions]: docs/questions/gpio_pulls.md
[materials]: materials/README.md
[materials_guide]: materials/guide.md
[board]: materials/parts/mat_000001_esp32s3/README.md
[pinout]: materials/parts/mat_000001_esp32s3/pinout.jpg
[schematic]: materials/parts/mat_000001_esp32s3/schematic.pdf
[dimensions]: materials/parts/mat_000001_esp32s3/dimensions.png
[resources]: materials/parts/mat_000001_esp32s3/README.md#厂商资料索引
[fit]: materials/parts/mat_000001_esp32s3/README.md#面包板适配
[serial_experiment]: examples/esp32/esp32s3_hello/README.md
[environment]: docs/development_guide.md#开发环境
[serial_steps]: examples/esp32/esp32s3_hello/README.md#实验步骤
[terms]: docs/hardware_terms.md
[questions]: docs/questions/README.md
[io19]: docs/questions/io19_pin_mapping.md
[development]: docs/development_guide.md
[conventions]: docs/project_conventions.md
