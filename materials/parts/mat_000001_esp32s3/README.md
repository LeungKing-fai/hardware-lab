# MAT-000001 · ESP32-S3 开发板

[物料目录][materials] · [引脚定义图][pinout] · [原理图][schematic] · [尺寸图][dimensions] · [厂商资料索引][vendor_resources] · [硬件术语总表][terms]

## 选型依据

- 模组　[原理图][schematic]中 U3 标为 `ESP32-S3-WROOM-1-N16R8`。
- [尺寸][dimensions]　板体 57.15 × 27.94 mm，含天线长 63.611 mm，两排针中心距 25.40 mm。

## 面包板适配

**2026-12-28 已实装**　两块 [400 孔面包板][breadboard]并排，开发板跨在中间，每块插一排针。单板接线空间不足，双板两侧都留有接线孔。

## 两个 USB-C 接口

按[厂商接口图][usb_ports]，元件面朝上，天线在上、USB 口在下。[串口实验][serial_experiment]使用右侧 **USB-ISP**。

| 接口 | 连接 | Linux 识别记录 | 实测 |
| --- | --- | --- | --- |
| 右侧 USB-ISP | USB2 → CH340C（U2）→ UART0，TX 为 GPIO43，RX 为 GPIO44 | `1a86:7523` · `/dev/ttyUSB0` | 烧录校验通过，串口计数 1 至 13 |
| 左侧 USB-OTG | USB1 → 原生 USB，D− 为 GPIO19，D+ 为 GPIO20 | `303a:1001` · `/dev/ttyACM0` | 仅确认 [USB Serial/JTAG][serial_jtag] 枚举，未验证烧录或 [USB OTG 应用][usb_device] |

使用上述接口时，预留相应 GPIO。参见 [IO19 引脚与网络对应关系][io19]。

## 在 Linux 下识别接口

每次只接一个口，比较插拔前后的设备名。

```bash
lsusb
ls -l /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
journalctl -k -b --no-pager -o cat -g 'ttyUSB|ttyACM' | tail -n 12
```

[烧录排查][issue_1]　`Errno 2` 检查设备路径，`Errno 13` 检查串口权限。

## 确认程序把日志送到哪里

串口实验使用 UART0 主控制台和 USB Serial/JTAG 辅助输出。可在仓库根目录核对编译配置。

```bash
grep -E '^CONFIG_ESP_CONSOLE_(UART_DEFAULT|UART_NUM|SECONDARY_USB_SERIAL_JTAG)=' \
  examples/esp32/esp32s3_hello/sdkconfig
```

```text
CONFIG_ESP_CONSOLE_UART_DEFAULT=y
CONFIG_ESP_CONSOLE_SECONDARY_USB_SERIAL_JTAG=y
CONFIG_ESP_CONSOLE_UART_NUM=0
```

## 厂商资料索引

[开发板资料][vendor] · 2026-12-25 核对

| 本地图纸 | 厂商下载 |
| --- | --- |
| [引脚定义图][pinout] | [JPG][vendor_pinout] |
| [原理图][schematic] | [PDF][vendor_schematic] |
| [尺寸图][dimensions] | [PNG][vendor_dimensions] |

[Windows 烧录工具及 WiFiScan][flash_tool] · [Arduino Wi-Fi 示例][wifi_example]。仅核对了压缩包清单，未运行，未确认出厂固件。

[materials]: ../../README.md
[pinout]: pinout.jpg
[schematic]: schematic.pdf
[dimensions]: dimensions.png
[vendor_resources]: #厂商资料索引
[terms]: ../../../docs/hardware_terms.md
[breadboard]: ../prototyping.md#面包板
[usb_ports]: https://testxinlu.oss-cn-beijing.aliyuncs.com/static/upload/images/warehouse/2026/04/18/1776506140612601.png
[serial_experiment]: ../../../examples/esp32/esp32s3_hello/README.md
[serial_jtag]: https://docs.espressif.com/projects/esp-idf/zh_CN/stable/esp32s3/api-guides/usb-serial-jtag-console.html
[usb_device]: https://docs.espressif.com/projects/esp-usb/en/latest/esp32s3/usb_device.html
[io19]: ../../../docs/questions/io19_pin_mapping.md
[issue_1]: https://github.com/LeungKing-fai/hardware-lab/issues/1
[vendor]: https://www.xinlucity.com/?s=resourcedetail/index/id/61.html
[vendor_pinout]: https://testxinlu.oss-cn-beijing.aliyuncs.com/static/upload/file/warehouse/2026/06/24/1782280329828194.jpg
[vendor_schematic]: https://testxinlu.oss-cn-beijing.aliyuncs.com/static/upload/file/warehouse/2026/05/15/1778810837723945.pdf
[vendor_dimensions]: https://testxinlu.oss-cn-beijing.aliyuncs.com/static/upload/file/warehouse/2026/06/24/1782263870271423.png
[flash_tool]: https://www.xinlucity.com/public/static/upload/file/warehouse/2026/04/11/1775887294194252.7z
[wifi_example]: https://testxinlu.oss-cn-beijing.aliyuncs.com/static/upload/file/warehouse/2026/10/29/1793254741278442.zip
