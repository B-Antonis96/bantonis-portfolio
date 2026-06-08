import time


class Mode:
    """Small MicroPython state helper with optional active and pending timers."""

    def __init__(self, name, duration=None, init_duration=None):
        self._name = name
        self._active = False
        self._init_active = False
        self._time = time.ticks_ms() if (duration is not None or init_duration is not None) else None
        self._dur_ms = int(duration * 1000) if duration is not None else None
        self._init_dur_ms = int(init_duration * 1000) if init_duration is not None else None

    def info(self):
        return self._name

    def is_active(self):
        return self._active

    def is_init_active(self):
        return self._init_active

    def set_active(self, state):
        self._active = state

    def set_init_active(self, state):
        self._init_active = state

    def start(self):
        self.reset_time()
        self.set_active(True)

    def start_pending(self):
        self.reset_time()
        self.set_init_active(True)

    def cancel_pending(self):
        self.set_init_active(False)
        self.set_active(False)

    def reset_time(self):
        self._time = time.ticks_ms()

    def update(self):
        if self._dur_ms is not None and self._time is not None:
            now = time.ticks_ms()
            if time.ticks_diff(now, self._time) >= self._dur_ms:
                self._time = now
                self._active = False

    def update_init(self):
        if self._init_dur_ms is not None and self._time is not None:
            now = time.ticks_ms()
            if time.ticks_diff(now, self._time) >= self._init_dur_ms:
                self._time = now
                if self._init_active:
                    self._active = True
                    self._init_active = False
