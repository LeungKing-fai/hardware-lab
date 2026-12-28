# 芯路城 ESP32-S3 开发板笔记

[引脚定义图](pinout.jpg) · [原理图](schematic.pdf) · [尺寸图](dimensions.png) · [厂商资料索引](#厂商资料索引) · [硬件术语总表](../../../hardware_terms.md)

第一次做 [ESP32-S3 串口实验](../../../../examples/esp32/esp32s3_hello/README.md)时，建议先接右侧的 **USB-ISP**。这条路径已经在 Linux 上完成烧录，并观察到连续的串口计数。

## 两个 USB-C 接口

USB-C 描述连接器的形态。要弄清两个插口各自能做什么，先看数据线接到了哪里。按[厂商接口图][usb-ports]的方向看，元件面朝向自己，天线在上，两个插口在下。若实物版本不同，以板上标识和对应版本原理图为准。

```text
左侧 USB-OTG   电脑 ↔ USB-C ↔ ESP32-S3 原生 USB（GPIO19 / GPIO20）
右侧 USB-ISP   电脑 ↔ USB-C ↔ CH340C ↔ ESP32-S3 UART0（GPIO43 / GPIO44）
```

| 对比 | 左侧 USB-OTG | 右侧 USB-ISP |
| --- | --- | --- |
| 电脑直接识别的设备 | 本次为乐鑫 USB Serial/JTAG 控制器 | CH340 USB 转串口芯片 |
| 本次 Linux 设备名 | `/dev/ttyACM0` | `/dev/ttyUSB0` |
| 适合做什么 | 原生 USB 串口、烧录、JTAG 调试，或另行开发 USB 应用 | 常规烧录、UART0 日志、串口通信 |
| 本次实测 | 看到设备枚举，未在此口验证烧录 | 烧录校验通过，串口计数从 1 增至 13 |

**为什么换一个口，设备名也变了？** 右口的 CH340C 是一颗 USB 转串口芯片。电脑把数据发给它，它再通过 UART0 与 ESP32-S3 通信。厂商用 ISP 表示这条路径可以给板上的芯片写入程序。左口直接使用 ESP32-S3 内置的 USB 功能。Linux 识别到了两个不同的 USB 设备，设备名末尾的编号由系统分配，换电脑或同时连接多块板时要重新确认。

**左口也能烧录吗？** 可以。[乐鑫 USB Serial/JTAG 说明][serial-jtag]列出了串口、烧录与 JTAG 调试能力。厂商把这个口称为 USB-OTG。电脑接入时会查询设备身份，这个过程称为「枚举」。本次枚举出的 USB Serial/JTAG 和可编程的 USB OTG 是芯片内两套不同的控制器，观察到前者并不能证明后者已启用。要把板子做成 USB 键盘或连接其他 USB 设备，还需核对[USB 应用配置][usb-device]和板卡条件。

## 在 Linux 下识别接口

用同一根支持数据传输的 USB 线，每次只接一个接口。在 Bash 里先记录未连接时的输出，接上右口后再执行一次，拔下换左口后重复。

```bash
lsusb
ls -l /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
journalctl -k -b --no-pager -o cat -g 'ttyUSB|ttyACM' | tail -n 12
```

- `lsusb` 用来找新出现的 USB 设备。按 `VID:PID`（厂商编号和产品编号）看，本次右口是 `1a86:7523`，左口是 `303a:1001`。
- `ls` 查看此刻存在的设备节点。`journalctl` 显示内核记录的插拔历史，两种名字都出现也可能只连接了一个口。
- 能看到设备名后，再检查串口权限。若 `make flash` 提示找不到设备，查看 [Issue #1 的命令行排查][issue-1]。本次 `Errno 2` 表示指定的路径不存在，`Errno 13` 表示当前进程没有访问权限。

## 确认程序把日志送到哪里

编译过示例后，在仓库根目录查看本机生成的配置。

```bash
grep -E '^CONFIG_ESP_CONSOLE_(UART_DEFAULT|UART_NUM|SECONDARY_USB_SERIAL_JTAG)=' \
  examples/esp32/esp32s3_hello/sdkconfig
```

```text
CONFIG_ESP_CONSOLE_UART_DEFAULT=y
CONFIG_ESP_CONSOLE_SECONDARY_USB_SERIAL_JTAG=y
CONFIG_ESP_CONSOLE_UART_NUM=0
```

本次配置使用 UART0 作为主控制台，并启用了 USB Serial/JTAG 辅助输出。两条路径可以输出相同的日志。这次只在右口完成了烧录和串口输出验证。

## 第一次读原理图

打开[原理图](schematic.pdf)，先追两对数据线。图中分开绘制、网络名相同的信号在电气上相连。

1. 左下角的 `USB1` 属于 USB-OTG。沿 D−、D+ 看，能找到 `GPIO19`、`GPIO20`，再到主控模块 `U3` 找同名网络。
2. 右上角的 `USB2` 属于 USB-ISP。沿 `CH340_D+`、`CH340_D-` 找到中间的 `U2`（CH340C）。另一侧的串口信号接到主控的 `U0RXD` 和 `U0TXD`。对照[引脚定义图](pinout.jpg)可查到它们分别是 GPIO44 和 GPIO43。

做后续实验前，如果准备把 GPIO19、20、43 或 44 接给其他外设，先检查是否还要使用对应的 USB 或串口功能。

相关问答 · [为什么 IO19 是模组第 13 脚，却接到排针第 20 脚？][io19]

## 厂商资料索引

来源为[芯路城 ESP32S3 开发板客户资料][vendor]，核对日期为 2026-12-25。三份图纸可离线查阅，两个压缩包按需从厂商下载。接口示意在网页正文「使用前必看」中。

| 资料 | 什么时候看 | 厂商下载 |
| --- | --- | --- |
| [引脚定义图](pinout.jpg) | 接线前核对 GPIO 编号、复用功能及板上位置 | [JPG][vendor-pinout] |
| [开发板原理图](schematic.pdf) | 确认 USB、串口、按键和板载器件的实际连接 | [PDF][vendor-schematic] |
| [尺寸图](dimensions.png) | 设计外壳、底板或确认排针间距时查阅 | [PNG][vendor-dimensions] |
| `flash_download_tool_3.9.3.7z` | 含 Windows 烧录工具及 WiFiScan 等二进制文件。当前 Linux + ESP-IDF 用 `make flash`，无需运行它 | [7z][flash-tool] |
| `wifi.zip` | 内含 Arduino 示例 `wifi/wifi.ino`。后续做 Wi-Fi 实验时可对照阅读，不能直接作为 ESP-IDF 工程编译 | [ZIP][wifi-example] |

两个压缩包仅核对了文件清单，未执行程序。现有信息不足以确认 WiFiScan 二进制文件就是实物板卡的出厂固件。

[io19]: ../../../questions/io19_pin_mapping.md
[usb-ports]: https://testxinlu.oss-cn-beijing.aliyuncs.com/static/upload/images/warehouse/2026/04/18/1776506140612601.png
[serial-jtag]: https://docs.espressif.com/projects/esp-idf/zh_CN/stable/esp32s3/api-guides/usb-serial-jtag-console.html
[usb-device]: https://docs.espressif.com/projects/esp-usb/en/latest/esp32s3/usb_device.html
[issue-1]: https://github.com/LeungKing-fai/hardware-lab/issues/1
[vendor]: https://www.xinlucity.com/?s=resourcedetail/index/id/61.html
[vendor-pinout]: https://testxinlu.oss-cn-beijing.aliyuncs.com/static/upload/file/warehouse/2026/06/24/1782280329828194.jpg
[vendor-schematic]: https://testxinlu.oss-cn-beijing.aliyuncs.com/static/upload/file/warehouse/2026/05/15/1778810837723945.pdf
[vendor-dimensions]: https://testxinlu.oss-cn-beijing.aliyuncs.com/static/upload/file/warehouse/2026/06/24/1782263870271423.png
[flash-tool]: https://www.xinlucity.com/public/static/upload/file/warehouse/2026/04/11/1775887294194252.7z
[wifi-example]: https://testxinlu.oss-cn-beijing.aliyuncs.com/static/upload/file/warehouse/2026/10/29/1793254741278442.zip
