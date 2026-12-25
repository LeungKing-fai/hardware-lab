| 标记              | 英文全称或名称说明                                   | 中文含义            | 使用场景                                                          |
| --------------- | ------------------------------------------- | --------------- | ------------------------------------------------------------- |
| ACM             | Abstract Control Model                      | 抽象控制模型          | USB 的 CDC-ACM 功能可让电脑识别出一个串口。Linux 中常见的设备名为 `/dev/ttyACM0`。    |
| BOOT            | Boot                                        | 启动              | 板上的 BOOT 键连接 GPIO0，芯片复位时会根据启动引脚的电平选择启动方式。                     |
| CDC             | Communications Device Class                 | USB 通信设备类       | 规定 USB 设备如何向电脑提供通信功能，常见用途是虚拟串口。                               |
| CH340C          | 芯片型号，属于沁恒 CH340 系列                          | USB 转串口芯片       | 这块板的右口通过它连接 UART0。原理图上标为 `U2`，Linux 的 `lsusb` 可能只显示系列名 CH340。 |
| D+ / D−         | Data Plus / Data Minus                      | USB 差分数据线       | 两根线配合传输数据。左侧原生 USB 的 D+ 接 GPIO20，D− 接 GPIO19。                 |
| ESP32-S3        | 乐鑫芯片系列名                                     | 微控制器芯片          | 运行实验程序的主控。它可以用在多种开发板上，接口位置和接线由板卡设计决定。                         |
| ESP-IDF         | Espressif IoT Development Framework         | 乐鑫物联网开发框架       | 本仓库的 `make build`、`make flash` 调用它提供的 `idf.py` 来编译和烧录。        |
| Flash           | Flash memory                                | 闪存              | 断电后仍能保存固件。`make flash` 中的 flash 是把固件写入闪存的动作。                  |
| FreeRTOS        | 产品名，其中 RTOS 为 Real-Time Operating System    | 实时操作系统          | 串口实验用 `vTaskDelay()` 让当前任务等待一段时间，期间其他任务可以运行。                  |
| GND             | Ground                                      | 地，电路的参考电位       | 在引脚图和原理图中用它确认信号电压的参考点。                                        |
| GPIO            | General-Purpose Input/Output                | 通用输入输出          | GPIO 后的数字标识芯片引脚，如 GPIO19。引脚也可分配给 USB 等专用功能。                   |
| ISP             | In-System Programming                       | 在系统编程           | 芯片装在板上时就能写入程序。这里按开发板烧录语境解释，见 USB-ISP。                         |
| JTAG            | Joint Test Action Group                     | 芯片测试和调试接口的常用名称  | 名称源自制定标准的工作组。配合调试工具可暂停程序、设置断点、检查变量。                           |
| LED             | Light-Emitting Diode                        | 发光二极管           | 板上的电源灯和串口收发指示灯都是 LED，亮灯的含义取决于电路接线。                            |
| MCU             | Microcontroller Unit                        | 微控制器，常称单片机      | 把处理器、存储器和多种外设集成在一颗芯片中。开发板还包含供电和接口等外围电路。                       |
| OTG             | On-The-Go                                   | USB 双角色能力       | 配合相应硬件和程序，板子可以作为设备接电脑，也可作为主机连接 USB 外设。                        |
| PCB             | Printed Circuit Board                       | 印制电路板           | 承载元器件并用铜线连接它们。原理图看电气连接，PCB 图看实际布局和走线。                         |
| PID             | Product ID                                  | USB 产品编号        | 在 `lsusb` 输出的 `1a86:7523` 中，后半段 `7523` 是 PID。                 |
| RGB             | Red, Green, Blue                            | 红、绿、蓝三种颜色       | 板载 RGB 灯可以通过调节三种颜色的亮度来混色。                                     |
| RST             | Reset                                       | 复位              | 按下开发板的 RST 键可让芯片重新启动，已写入闪存的程序仍会保留。                            |
| RX / RXD        | Receive / Receive Data                      | 接收端 / 接收数据      | 方向以当前器件为准。主控的 `U0RXD` 是 UART0 的接收信号，本板接 GPIO44。               |
| SDK             | Software Development Kit                    | 软件开发工具包         | 开发所需的库、工具和示例等。`sdk/` 存放本机安装的开发套件。                             |
| TTY             | Teletypewriter                              | Linux 终端设备的历史名称 | `/dev/ttyUSB0` 和 `/dev/ttyACM0` 都是串口设备路径。末尾数字由系统分配。           |
| TX / TXD        | Transmit / Transmit Data                    | 发送端 / 发送数据      | 主控的 `U0TXD` 是 UART0 的发送信号，本板接 GPIO43，通向 CH340C 的接收端。          |
| U2 / U3         | 原理图中的元件位号                                   | 这张图里两颗器件的编号     | 本板的 `U2` 是 CH340C，`U3` 是主控模组。查器件资料用型号，找它在图中的位置用位号。            |
| UART            | Universal Asynchronous Receiver/Transmitter | 通用异步收发器         | 通过收发线传输串行数据，双方要约定波特率等参数。`UART0` 是编号为 0 的 UART。                |
| USB             | Universal Serial Bus                        | 通用串行总线          | 电脑与外设之间的连接和通信标准。电脑接入设备后会查询设备身份，这个过程叫枚举。                       |
| USB1 / USB2     | 原理图中的连接器位号                                  | 两个 USB 插座的编号    | 在本板原理图中，`USB1` 对应左口，`USB2` 对应右口。数字只用于区分插座，与 USB 协议版本无关。       |
| USB-C           | USB Type-C                                  | USB 连接器类型       | 两个插口都可插同一种线，实际用途还要看数据线接到哪颗芯片。                                 |
| USB-ISP         | 本板厂商的接口名称                                   | USB 转串口烧录口      | 右口经 CH340C 连接主控的 UART0，用于烧录和查看串口日志。                           |
| USB-OTG         | USB On-The-Go                               | 本板的原生 USB 接口    | 左口直连 ESP32-S3。这个名称描述接口用途，当前启用的功能还要看配置和枚举结果。                   |
| USB Serial/JTAG | 乐鑫内置控制器名称                                   | USB 串口与硬件调试     | 可以直接与电脑通信、烧录程序和做 JTAG 调试。这次左口枚举出的就是它。                         |
| VID             | Vendor ID                                   | USB 厂商编号        | 在 `lsusb` 输出的 `1a86:7523` 中，前半段 `1a86` 是 VID。                 |
