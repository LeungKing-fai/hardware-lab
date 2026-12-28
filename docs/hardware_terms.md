| 标记或术语           | 英文全称或名称说明                                   | 中文含义          | 简要说明                                         |
| --------------- | ------------------------------------------- | ------------- | -------------------------------------------- |
| ACM             | Abstract Control Model                      | 抽象控制模型        | USB 通信设备类中的一种控制模型，常用于实现虚拟串口。                 |
| ADC             | Analog-to-Digital Converter                 | 模数转换器         | 将连续变化的模拟信号转换为数字读数。                           |
| BOOT            | Boot                                        | 启动            | 设备上电或复位后加载并运行程序的过程。标有 BOOT 的按键通常用于选择启动模式。    |
| CDC             | Communications Device Class                 | USB 通信设备类     | 规定通信设备如何通过 USB 与主机交换数据和控制信息。                 |
| CH340C          | 沁恒 CH340 系列芯片型号                             | USB 转串口芯片     | 在 USB 和 UART 之间转换数据，方便计算机与串口设备通信。            |
| D+ / D−         | Data Plus / Data Minus                      | USB 差分数据线     | 成对工作，利用两根线之间的电压差传输数据。                        |
| ESP32-S3        | 乐鑫芯片系列名                                     | 无线微控制器        | 集成处理器、无线通信功能和多种外设，可用于设备控制和数据采集。              |
| ESP-IDF         | Espressif IoT Development Framework         | 乐鑫物联网开发框架     | 为乐鑫芯片提供固件开发所需的驱动、软件库和工具。                     |
| Flash           | Flash Memory                                | 闪存            | 可擦写、断电后仍能保存数据的存储器，常用于存放固件和配置。                |
| FreeRTOS        | 产品名，RTOS 为 Real-Time Operating System       | 实时操作系统        | 负责调度嵌入式设备上的任务，并提供任务间通信和同步机制。                 |
| GND             | Ground                                      | 地             | 电路中用来衡量其他节点电压的公共参考点。                         |
| GPIO            | General-Purpose Input/Output                | 通用输入输出        | 可由程序配置的数字引脚。作为输入时读取外部电平，作为输出时控制引脚电平。         |
| Header          | Pin Header                                  | 排针            | 由一排或多排金属插针组成的连接器，用于引出电源和信号。                  |
| IO / I/O        | Input/Output                                | 输入输出          | 设备与外部交换信号的统称。输入是接收信号，输出是向外发送信号。              |
| I/O/T           | Input / Output / Tri-state                  | 输入、输出、可设为高阻   | 描述管脚支持的电气状态。高阻态下，管脚不主动驱动线路电平。                |
| ISP             | In-System Programming                       | 在系统编程         | 芯片安装在电路板上时，直接向芯片写入程序。                        |
| JTAG            | Joint Test Action Group                     | 测试与调试接口       | 名称源自制定标准的工作组。可用于测试电路连接和调试芯片上的程序。             |
| LED             | Light-Emitting Diode                        | 发光二极管         | 正向通电时发光的半导体器件，常用于指示状态和照明。                    |
| MCU             | Microcontroller Unit                        | 微控制器          | 将处理器、存储器和外设集成在一颗芯片中，用于控制设备。                  |
| Net             | Electrical Net                              | 电气网络          | 电路中由导线或铜箔等直接相连的一组端点。                         |
| Net Label       | 原理图术语                                       | 网络标签          | 原理图上标注网络名称的符号。在同一作用域内，同名标签表示电气连接。            |
| Net Name        | 原理图术语                                       | 网络名称          | 用于识别和区分电气网络的名字，可由设计者指定或由设计软件自动生成。            |
| OTG             | On-The-Go                                   | USB 双角色能力     | 允许兼容设备根据连接情况承担 USB 主机或外设的角色。                 |
| PCB             | Printed Circuit Board                       | 印制电路板         | 用于安装元器件，并通过铜箔走线实现电气连接。                       |
| PID             | Product ID                                  | USB 产品标识符     | 由厂商分配，用于区分同一厂商的不同 USB 产品。                    |
| Pin Mux         | Pin Multiplexing                            | 引脚复用          | 同一个物理管脚支持多种功能，可通过配置选择它承担的功能。                 |
| Pin Name        | 器件手册术语                                      | 管脚名称          | 器件厂商为管脚指定的名称，通常反映信号或功能。                      |
| Pin Number      | 器件手册术语                                      | 管脚编号          | 标识管脚在器件封装中的位置，用于对应原理图上的管脚和封装上的焊盘。            |
| RefDes          | Reference Designator                        | 元件位号          | 用于区分电路中的各个元件，通常由表示元件类别的字母和序号组成。              |
| RGB             | Red, Green, Blue                            | 红、绿、蓝         | 通过调节三种光的相对强度混合出不同颜色。                         |
| RST             | Reset                                       | 复位            | 使器件或电路回到规定的初始状态。                             |
| RX / RXD        | Receive / Receive Data                      | 接收端 / 接收数据    | 从当前设备的角度，表示接收外部数据的信号或管脚。                     |
| SDK             | Software Development Kit                    | 软件开发工具包       | 为特定平台提供开发所需的软件库、工具、文档和示例。                    |
| TTY             | Teletypewriter                              | 终端设备          | 源自电传打字机的名称。在类 Unix 系统中，串口和虚拟终端等可通过 TTY 接口访问。 |
| TX / TXD        | Transmit / Transmit Data                    | 发送端 / 发送数据    | 从当前设备的角度，表示向外发送数据的信号或管脚。                     |
| UART            | Universal Asynchronous Receiver/Transmitter | 通用异步收发器       | 按约定的波特率和帧格式逐位收发数据，通信双方无需共享时钟信号。              |
| USB             | Universal Serial Bus                        | 通用串行总线        | 规定主机与外设之间如何连接、传输数据和供电。                       |
| USB-C           | USB Type-C                                  | USB 连接器类型     | 采用可正反插的连接器。接口外形相同，支持的数据速率和供电能力可能不同。          |
| USB Connector   | 连接器类别                                       | USB 连接器       | 用于建立 USB 物理连接的插头或插座。                         |
| USB-ISP         | 部分厂商使用的接口标识                                 | USB 编程接口      | 表示可通过 USB 为板上的芯片写入程序，具体通信方式取决于电路设计。          |
| USB-OTG         | USB On-The-Go                               | 支持双角色的 USB 接口 | 常用于标注支持 OTG 的接口。实际可用的功能取决于供电电路和软件配置。         |
| USB Serial/JTAG | 乐鑫内置控制器名称                                   | USB 串口与调试控制器  | 通过 USB 提供串口通信、固件烧录和 JTAG 调试功能。               |
| VID             | Vendor ID                                   | USB 厂商标识符     | 用于识别 USB 设备的厂商。主机通常结合 VID 和 PID 判断设备类型。      |
