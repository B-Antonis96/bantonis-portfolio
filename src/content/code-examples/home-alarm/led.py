import time
from machine import Pin


class Led:
    def __init__(self, pin: int) -> None:
        self._pin = Pin(pin, mode=Pin.OUT)

    def on(self, state: bool) -> None:
        self._pin.value(state)

    def is_on(self) -> bool:
        return bool(self._pin.value())


class BlinkLed(Led):
    def __init__(self, pin: int, blink_time: float) -> None:
        super().__init__(pin)
        self._last_ms = time.ticks_ms()
        self._blink_ms = int(blink_time * 1000)

    def blink(self) -> None:
        now = time.ticks_ms()
        if time.ticks_diff(now, self._last_ms) >= self._blink_ms:
            self._last_ms = now
            self._pin.value(not self._pin.value())


class PauseLed(BlinkLed):
    """Blink pattern with a short flash and a longer pause."""

    def __init__(self, pin: int, blink_time: float, pause_time: float) -> None:
        super().__init__(pin, blink_time)
        self._pause_ms = int(pause_time * 1000)

    def paused_blink(self) -> None:
        now = time.ticks_ms()
        if self.is_on():
            if time.ticks_diff(now, self._last_ms) >= self._blink_ms:
                self._last_ms = now
                self._pin.value(False)
        else:
            if time.ticks_diff(now, self._last_ms) >= self._pause_ms:
                self._last_ms = now
                self._pin.value(True)
