# Radar and display

With the Pi powered off, connect RCWL-0516 VIN to 5 V, GND to ground, and OUT to BCM GPIO 17 (physical pin 11). Verify your board's OUT voltage is safe for 3.3 V GPIO before connecting. Do not connect 5 V to a GPIO input.

Install gpiozero and a compatible GPIO backend using Raspberry Pi OS packages. Install wlopm if supported by your Wayland compositor. From the graphical session run `wlopm` to identify the output name and verify manual on/off commands before running the script. Some monitors lose HDMI signal or cannot wake reliably; this was an issue in the original project. The script defaults to 60 seconds idle, configurable via MIRROR_IDLE_SECONDS. Use MIRROR_OUTPUT to select the actual output. Run `python3 hardware/motion.py` from the repository root. Stop with Ctrl+C; manually restore the output with `wlopm --on HDMI-A-1` (substitute actual output). No autostart service is installed by this repository.
