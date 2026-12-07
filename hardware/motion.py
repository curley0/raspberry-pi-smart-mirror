"""Run in the Raspberry Pi graphical Wayland session. BCM GPIO 17."""
import os
import subprocess
import time
from gpiozero import MotionSensor

sensor = MotionSensor(17)
output = os.environ.get("MIRROR_OUTPUT", "HDMI-A-1")
timeout = int(os.environ.get("MIRROR_IDLE_SECONDS", "60"))

def display(on):
    subprocess.run(["wlopm", "--on" if on else "--off", output], check=True)

last = time.monotonic()
awake = True
while True:
    if sensor.motion_detected:
        last = time.monotonic()
        if not awake:
            display(True)
            awake = True
    elif awake and time.monotonic() - last >= timeout:
        display(False)
        awake = False
    time.sleep(0.2)
