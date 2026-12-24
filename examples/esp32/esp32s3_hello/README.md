# ESP32-S3 串口示例

程序从 `main/main.cpp` 的 `app_main()` 开始，打印芯片信息和 ESP-IDF 版本，随后每秒输出计数。无需外接元件。

## 编译

在[仓库根目录](../../../)执行以下命令。选择工程后也可以在 VS Code 按 `Ctrl+Shift+B`。

```bash
make select PROJECT=examples/esp32/esp32s3_hello
make build
```

固件位于本工程的 `build/esp32s3_hello.bin`。需要直接使用 ESP-IDF 时，可在本工程目录的 Bash 终端中加载 `source ~/.espressif/tools/activate_idf_v6.1.1.sh`，再运行 `idf.py build`。

## 接上开发板后

首次加入串口用户组后，注销并重新登录 Linux。用数据线连接开发板，如有标为 UART 的接口，优先使用它。此示例使用默认 UART 控制台。

在仓库根目录运行 `make current`，确认显示 `examples/esp32/esp32s3_hello`。插拔开发板前后查看 `/dev/serial/by-id/`，确认新增的串口。烧录会覆盖板上的原程序。确认后将下面的示例端口换成实际端口，再分别执行。

```bash
make flash PORT=/dev/ttyUSB0
make monitor PORT=/dev/ttyUSB0
```

看到 `ESP32-S3 ready | count = 1` 之类的计数持续增加，说明程序已运行。按 `Ctrl+]` 退出监视器。
