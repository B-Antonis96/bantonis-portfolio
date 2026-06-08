import time
from machine import Pin


class Button:
    def __init__(self, pin: int) -> None:
        self._pin = Pin(pin, mode=Pin.IN, pull=Pin.PULL_UP)

    def is_pushed(self) -> bool:
        return not self._pin.value()


class SwitchButton(Button):
    """Turns one physical push button into a software toggle."""

    def __init__(self, pin: int, read_time: float = 0.5) -> None:
        super().__init__(pin)
        self._switched: bool = False
        self._check_switched: bool = False
        self._last_ms: int = time.ticks_ms()
        self._read_ms: int = int(read_time * 1000)

    def is_switched(self) -> bool:
        now: int = time.ticks_ms()
        if self.is_pushed():
            if not self._check_switched:
                self._check_switched = True
                self._last_ms = now
        if self._check_switched:
            if time.ticks_diff(now, self._last_ms) >= self._read_ms:
                self._switched = not self._switched
                self._check_switched = False
        return self._switched
