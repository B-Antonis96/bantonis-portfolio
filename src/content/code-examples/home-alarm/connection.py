import time
import network
import usocket as socket
import urequests as requests
import ujson as json
import gc

import settings


class ConnectionException(Exception):
    pass


class WifiClient:
    def __init__(self, hostname: str = "") -> None:
        self.wlan = network.WLAN(network.STA_IF)
        self._hostname: str = hostname if hostname else settings.WIFI_HOSTNAME

    def _apply_hostname(self) -> None:
        if not self._hostname:
            return
        try:
            network.hostname(self._hostname)
            return
        except Exception:
            pass

        try:
            self.wlan.config(hostname=self._hostname)
            return
        except Exception:
            pass

        try:
            self.wlan.config(dhcp_hostname=self._hostname)
            return
        except Exception:
            print("Hostname config not supported on this firmware.")

    def connect(self, timeout: int = 20) -> None:
        self.wlan.active(False)
        self._apply_hostname()
        self.wlan.active(True)
        self.wlan.connect(settings.WIFI_SSID, settings.WIFI_PASSWORD)
        start = time.ticks_ms()
        while time.ticks_diff(time.ticks_ms(), start) < timeout * 1000:
            if self.wlan.isconnected():
                ip = self.wlan.ifconfig()[0]
                print(f"Wi-Fi connected (hostname={self._hostname}), IP: {ip}")
                return
            time.sleep(1)
        raise ConnectionException("Wi-Fi connection FAILED")


class ApiClient:
    def __init__(self) -> None:
        self.wifi = WifiClient()
        self.wifi.connect()
        protocol = settings.API_PROTOCOL if hasattr(settings, "API_PROTOCOL") else "https"
        self._base = f"{protocol}://{settings.API_URL}:{settings.API_PORT}{settings.API_SUFFIX}"
        self._send_ms = int(settings.SEND_FREQUENCY * 1000)
        self._last_ms = time.ticks_ms()
        self._sent = False

    def check_connection(self, timeout: float = 1.0) -> bool:
        try:
            addr = socket.getaddrinfo(settings.API_URL, settings.API_PORT)[0][-1]
            s = socket.socket()
            s.settimeout(timeout)
            s.connect(addr)
            s.close()
            return True
        except Exception as e:
            print("Socket check failed:", e)
            return False

    def post(self, text: str, message_type: str) -> None:
        if not self.check_connection():
            print("Re-connecting Wi-Fi...")
            try:
                self.wifi.connect()
            except Exception as ex:
                print("Connecting to Wi-Fi unsuccessful:", ex)

        payload: dict = {"text": text, "type": message_type}
        body = json.dumps(payload)
        headers = {"Content-Type": "application/json"}

        try:
            response = requests.post(self._base, data=body, headers=headers)
            print("POST status:", response.status_code)
            response.close()
            gc.collect()
            if response.status_code >= 400:
                try:
                    err = response.json()
                except Exception:
                    err = "No exception message..."
                raise ConnectionException(
                    f"Server error {response.status_code}: {err}"
                )
        except Exception as e:
            print("POST failed:", e)

    def timed_post(self, text: str, message_type: str) -> None:
        now = time.ticks_ms()

        if not self._sent:
            self._last_ms = now
            self._sent = True
            self.post(text, message_type)
        elif time.ticks_diff(now, self._last_ms) >= self._send_ms:
            self._sent = False
