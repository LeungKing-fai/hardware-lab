# Hardware Lab

个人硬件学习与实践仓库，记录电子基础、嵌入式开发、电路与 PCB 设计，以及软硬件结合的项目实践。

## 实验

| 平台 | 实验 | 学习内容 |
| --- | --- | --- |
| ESP32-S3 | [串口输出](examples/esp32/esp32s3_hello/README.md) | 读取芯片核心数，用 FreeRTOS 定时输出计数 |

## 快速开始

按[开发指南](docs/development_guide.md#开发环境)准备好 ESP-IDF 后，在仓库根目录编译第一个实验。编译无需连接开发板。

```bash
make select PROJECT=examples/esp32/esp32s3_hello
make build
```

成功后可在实验目录的 `build/` 下找到 `esp32s3_hello.bin`。接上开发板后，按[实验步骤](examples/esp32/esp32s3_hello/README.md#实验步骤)验证串口输出。

## 学习资料

- [硬件术语总表](docs/hardware_terms.md) · 按板上标记查英文全称、中文含义和实际用途
- [芯路城 ESP32-S3 开发板笔记][board] · [引脚定义图][pinout] · [原理图][schematic] · [尺寸图][dimensions] · [厂商资料索引][resources]
- 硬件问答 · [为什么 IO19 是模组第 13 脚，却接到排针第 20 脚？][io19]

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

- [开发指南](docs/development_guide.md) · 环境配置、工程切换、编译烧录和代码检查
- [工程约定](docs/project_conventions.md) · 目录组织、文件命名、固件与硬件设计

[board]: docs/embedded_development/esp32/xinlu_esp32s3/README.md
[pinout]: docs/embedded_development/esp32/xinlu_esp32s3/pinout.jpg
[schematic]: docs/embedded_development/esp32/xinlu_esp32s3/schematic.pdf
[dimensions]: docs/embedded_development/esp32/xinlu_esp32s3/dimensions.png
[resources]: docs/embedded_development/esp32/xinlu_esp32s3/README.md#厂商资料索引
[io19]: docs/questions/io19_pin_mapping.md
