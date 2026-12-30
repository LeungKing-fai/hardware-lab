# 桌面温湿度监测仪学习资料

[返回首页][home] · [物料档案][materials] · [开发指南][development]

## 知识与原始资料

### 第一课 · 万用表、面包板和按键

只测已断开所有电源的空面包板和独立按键。遇到表孔或档位标识不明确时先停下来。

**[优利德 UT39C+ 中文说明书（离线 PDF）][meter_manual]**　看第 1 页图 1、图 3 和右栏的通断测量。查插孔、档位、开路显示和蜂鸣条件，见 [MAT-000021 通断档][continuity_mode]。

1. [Fluke · 万用表通断测试][fluke_continuity]　对照仪表确认表笔插孔和通断档，弄清蜂鸣阈值与电阻的关系。
2. [Adafruit · 通断档自检][probe_test]　看不同表型的示范。先分开表笔，再让表笔尖相碰，记下自己这块表的声音和显示。
3. [Adafruit · 面包板内部结构][breadboard_guide]　通过金属簧片图预测[400 孔面包板][breadboard]上哪些孔相通，再比较同组、邻组与跨中缝的测量结果。
4. [Adafruit · 电源轨的分段][power_rails]　实测电源轨两端及左右两侧，检查色线连续的地方是否也电气连通。
5. [Adafruit · 四脚按键][push_switches]　先给[手里的开关][switch]标方向和脚位，比较按下、松开时的通断，再对照示意图解释哪两脚可以用作按键输入。

### 第二课 · 按键与 GPIO 输入

先读[上拉与下拉交互图][gpio_lesson]，用[开关实测][switch_pairs]判断哪些脚能控制 GPIO 电平。[Electronics Tutorials · 上拉电阻][pull_resistors]可对照查看上下拉、悬空输入和限流。电路示例的电压与阻值以课件标注为准，实际芯片配置查下方乐鑫 GPIO 文档。

- [Kirtley · 节点电压与参考点][node_voltages]　对照[上拉电路的两组电压][voltage_pairs]，先指出每个减法比较的两个点，再解释电阻压降和 A 对地电压。
- [乐鑫 · ESP32-S3 系列芯片技术规格书][datasheet]　查「直流电气特性」表 5-4 中的 VIL、VIH，按对应电源域的电压换算输入低电平上限和高电平下限。

### ESP32-S3 · 从输入到稳定采样

以下乐鑫文档对应 ESP-IDF v6.1.1。芯片支持的功能还需结合[开发板原理图和接口占用][board]判断。

- [乐鑫 · GPIO][gpio]　选按键引脚时核对复用限制，读 `gpio_config()` 的上下拉设置，预测按下前后的逻辑电平。
- [乐鑫 · ADC][adc]　做[电位器][potentiometer]实验前查量程和衰减设置，比较原始读数、校准电压与万用表读数。
- [C++ 标准草案 · 存储期][storage_duration]　检查传感器驱动返回的指针和异步回调使用的缓冲区，逐个判断对象何时失效、谁负责释放。
- [乐鑫 · FreeRTOS][freertos]　对照[串口计数循环][serial_example]，比较 `vTaskDelay()` 和 `xTaskDelayUntil()` 如何决定下一次采样时间。
- [乐鑫 · I²C][i2c]　先查 SDA、SCL 和上拉要求，再按总线、设备地址与超时返回值排查通信问题。

### 从原型到制板

- [KiCad 10.0 · 入门][kicad]　跟随示例完成原理图、封装分配、布局布线和制造文件导出，分别检查电气规则（ERC）和设计规则（DRC）。

## 实践交流

- [ESP32 Forum 中文社区][esp32_forum]　按芯片、SDK 版本和报错检索已有案例。若要请人复核，先整理脱敏的最小示例、接线图和实际读数，再用本机实验验证建议。

## 待补资料

- **[温湿度模块][sht31]**　板上标有 `SHT3X-DIS`，具体芯片待核。接线前查证模块供电、上拉电压和地址。
- **[0.96 英寸显示模块][display]**　核对供电、驱动芯片、分辨率和接口地址后再选择驱动。两块模块的排针顺序不同，分别核对实物丝印。

[home]: README.md
[materials]: materials/README.md
[development]: docs/development_guide.md
[meter_manual]: materials/parts/mat_000021_ut39c_plus/manual_zh.pdf
[continuity_mode]: materials/parts/mat_000021_ut39c_plus/README.md#通断档
[fluke_continuity]: https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-test-for-continuity
[probe_test]: https://learn.adafruit.com/multimeters/continuity
[breadboard_guide]: https://learn.adafruit.com/breadboards-for-beginners/breadboards
[breadboard]: materials/parts/prototyping.md#面包板
[power_rails]: https://learn.adafruit.com/breadboards-for-beginners/breadboard-tips-and-tricks
[push_switches]: https://learn.adafruit.com/adafruit-arduino-lesson-6-digital-inputs/push-switches
[switch]: materials/parts/components.md#开关
[gpio_lesson]: lessons/0002-gpio-pulls.html
[switch_pairs]: examples/electronics/continuity/README.md#六对引脚与面包板变式
[pull_resistors]: https://www.electronics-tutorials.ws/logic/pull-up-resistor.html
[node_voltages]: https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electro-Optics/Introduction_to_Electric_Power_Systems_%28Kirtley%29/01%3A_Review_of_network_theory/1.03%3A_Node_Voltages_and_Reference
[voltage_pairs]: lessons/0002-gpio-pulls.html#voltage
[datasheet]: https://documentation.espressif.com/esp32-s3_datasheet_cn.pdf#page=62
[board]: materials/parts/mat_000001_esp32s3/README.md
[gpio]: https://docs.espressif.com/projects/esp-idf/zh_CN/v6.1.1/esp32s3/api-reference/peripherals/gpio.html
[adc]: https://docs.espressif.com/projects/esp-idf/zh_CN/v6.1.1/esp32s3/api-reference/peripherals/adc/index.html
[potentiometer]: materials/parts/components.md#电位器
[storage_duration]: https://eel.is/c++draft/basic.stc
[freertos]: https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32s3/api-reference/system/freertos_idf.html
[serial_example]: examples/esp32/esp32s3_hello/main/main.cpp
[i2c]: https://docs.espressif.com/projects/esp-idf/zh_CN/v6.1.1/esp32s3/api-reference/peripherals/i2c.html
[kicad]: https://docs.kicad.org/10.0/zh/getting_started_in_kicad/getting_started_in_kicad.html
[esp32_forum]: https://esp32.com/viewforum.php?f=24
[sht31]: materials/parts/mat_000003_sht31.md
[display]: materials/parts/mat_000006_display.md
