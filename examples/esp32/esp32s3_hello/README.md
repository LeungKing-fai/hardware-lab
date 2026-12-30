# ESP32-S3 串口输出

## 实验目的

通过串口查看编译目标、芯片核心数和 ESP-IDF 版本，观察 FreeRTOS 任务周期性输出的计数。

## 硬件准备

编译无需开发板。验证串口输出需用以下两件物料，无需外接元件。

| 需求 | 数量 | 选用依据 |
| --- | --- | --- |
| ESP32-S3 开发板 | 1 块 | 已验证 [MAT-000001 ESP32-S3][board]。换板时需确认烧录接口与 UART0 的连接 |
| USB 数据线 | 1 根 | 板端为 USB-C，电脑端按主机选择，需支持数据传输 |

使用 MAT-000001 时，元件面朝向自己、天线朝上，先接右侧的 **USB-ISP**。这个口通过 CH340C 连接本实验的主控制台 UART0，已验证烧录和串口输出。左侧 USB-OTG 仅验证了电脑能识别设备。其他型号请按对应板卡的原理图确认接口。

[两个 USB-C 接口的区别][usb_ports] · [厂商资料索引][vendor_resources] · [硬件术语总表][terms]

## 工作原理

[main/main.cpp][source] 中的 `app_main()` 先打印一行启动信息。编译目标由 `CONFIG_IDF_TARGET` 指定。程序运行时通过 `esp_chip_info()` 读取芯片核心数，通过 `esp_get_idf_version()` 获取 ESP-IDF 版本。

接着，任务从 1 开始循环打印计数。每次打印后，`vTaskDelay()` 让当前任务等待约 1 秒，期间调度器可以运行其他任务。

## 实验步骤

1. 按[快速开始][quick_start]选择并编译本实验，确认生成 `build/esp32s3_hello.bin`。
2. 连接开发板，在仓库根目录运行 `make current`，确认输出为 `examples/esp32/esp32s3_hello`。
3. 按[烧录与串口监视][flash_monitor]核对端口、烧录固件并打开监视器。

## 预期结果

启动时打印编译目标 `esp32s3`、芯片核心数和 ESP-IDF 版本，随后约每秒输出一行。

```text
ESP32-S3 ready | count = 1
ESP32-S3 ready | count = 2
ESP32-S3 ready | count = 3
```

如果在程序启动后才打开监视器，首行计数可能大于 1。观察后续计数是否持续递增即可。

## 验证记录

已在 Linux 下通过编译和 `make lint` 检查。ESP32-S3 实板烧录校验通过，串口计数从 1 连续递增到 13。详见[串口与权限排查记录 #1][serial_issue]。

[board]: ../../../materials/parts/mat_000001_esp32s3/README.md
[usb_ports]: ../../../materials/parts/mat_000001_esp32s3/README.md#两个-usb-c-接口
[vendor_resources]: ../../../materials/parts/mat_000001_esp32s3/README.md#厂商资料索引
[terms]: ../../../docs/hardware_terms.md
[source]: main/main.cpp
[quick_start]: ../../../README.md#快速开始
[flash_monitor]: ../../../docs/development_guide.md#烧录与串口监视
[serial_issue]: https://github.com/LeungKing-fai/hardware-lab/issues/1
