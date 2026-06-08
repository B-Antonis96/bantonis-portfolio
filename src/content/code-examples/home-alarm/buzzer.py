import time
from machine import Pin, PWM


class Buzzer:
    def __init__(self, pin_num: int) -> None:
        self._pwm = PWM(Pin(pin_num))
        self._pwm.duty_u16(0)

    def start_beep(self, frequency: int) -> None:
        self._pwm.freq(frequency)
        self._pwm.duty_u16(32767)

    def stop_beep(self) -> None:
        self._pwm.duty_u16(0)


class AlarmBuzzer(Buzzer):
    """Non-blocking repeating alarm pattern for the main loop."""

    def __init__(self, pin_num: int) -> None:
        super().__init__(pin_num)
        self.notes = {
            "A5": 880,
            "G5": 784,
            "F5": 698,
            "E5": 659,
            "D5": 587,
            "R": 0
        }
        self.melody = [
            ("A5", 0.075), ("A5", 0.075), ("A5", 0.075), ("G5", 0.075),
            ("F5", 0.075), ("E5", 0.075), ("D5", 0.075), ("A5", 0.075),
            ("A5", 0.075), ("A5", 0.075), ("A5", 0.075), ("G5", 0.075),
            ("F5", 0.075), ("E5", 0.075), ("D5", 0.075), ("R", 0.150)
        ]
        self._idx = 0
        self._playing = False
        self._last_ms = 0
        self._note_dur_ms = 0

    def is_playing(self) -> bool:
        return self._playing

    def start_alarm(self) -> None:
        self._idx = 0
        self._playing = True
        self._last_ms = time.ticks_ms()
        self._note_dur_ms = 0

    def start_or_update_alarm(self) -> None:
        if not self.is_playing():
            self.start_alarm()
        else:
            self.update()

    def update(self) -> None:
        if not self._playing:
            return
        now = time.ticks_ms()
        if time.ticks_diff(now, self._last_ms) >= self._note_dur_ms:
            note, dur = self.melody[self._idx]
            self._note_dur_ms = int(dur * 1000)
            self._last_ms = now
            if note == "R":
                self.stop_beep()
            else:
                self.start_beep(self.notes[note])
            self._idx = (self._idx + 1) % len(self.melody)

    def stop_alarm(self) -> None:
        self._playing = False
        self.stop_beep()
