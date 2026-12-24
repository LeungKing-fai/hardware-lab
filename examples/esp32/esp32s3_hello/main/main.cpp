#include <cstdio>
#include "esp_chip_info.h"
#include "esp_system.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "sdkconfig.h"

extern "C" void app_main()
{
    constexpr unsigned report_period_ms = 1000;
    esp_chip_info_t chip{};
    esp_chip_info(&chip);
    std::printf("Hello from %s! %u cores, ESP-IDF %s\n", CONFIG_IDF_TARGET, static_cast<unsigned>(chip.cores),
                esp_get_idf_version());

    // 每秒打印一次，打开串口监视器时无需等开发板重启。
    for (unsigned counter = 1;; ++counter) {
        std::printf("ESP32-S3 ready | count = %u\n", counter);
        vTaskDelay(pdMS_TO_TICKS(report_period_ms));
    }
}
