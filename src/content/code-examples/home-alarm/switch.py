from machine import Pin


class Switch:
    def __init__(self, pin: int) -> None:
        self._pin = Pin(pin, mode=Pin.IN, pull=Pin.PULL_UP)

    def is_opened(self):
        return self._pin.value()
