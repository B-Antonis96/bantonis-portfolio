##################################################
# Fill in and change or copy name to settings.py #
##################################################

# Wi-Fi settings. Real values are kept outside the public example.
WIFI_SSID = ""
WIFI_PASSWORD = ""
WIFI_HOSTNAME = ""

# Internal Home Telegram Bot endpoint.
API_PROTOCOL  = "http"
API_URL       = "home-telegram-bot.local"
API_PORT      = 8080
API_SUFFIX    = "/api/v1/messages"

# Alert throttling.
SEND_FREQUENCY = 60.0

# Pin constants are intentionally symbolic in the public version.
MAG_SWITCH_PIN = "DOOR_CONTACT_PIN"
LRG_BTN_PIN    = "SAFETY_BUTTON_PIN"
SML_BTN1_PIN   = "SLEEP_TOGGLE_PIN"
SML_BTN2_PIN   = "RESET_BUTTON_PIN"
SML_BTN3_PIN   = "SILENT_TOGGLE_PIN"

RED_LED_PIN    = "RED_LED_PIN"
BLUE_LED_PIN   = "BLUE_LED_PIN"
GREEN_LED_PIN  = "GREEN_LED_PIN"

BUZZER_PIN     = "BUZZER_PIN"
