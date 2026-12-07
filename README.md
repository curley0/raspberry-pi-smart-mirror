# Raspberry Pi Smart Mirror

A custom-built smart mirror powered by a Raspberry Pi, combining real-time information, music integration and motion detection within a handmade mirror enclosure.

This personal project combines software development, electronics, API integration and physical construction to create a functional smart home display.

## Features

- Real-time clock and date display
- Google Calendar integration
- Live weather conditions and five-day forecast
- Spotify now-playing information, album artwork and playback progress
- NVIDIA and Tesla stock monitoring
- Live news headlines
- Custom monochrome map of Omagh
- Rotating motivational quotes
- Automatic display control using radar motion detection
- Minimalist interface designed for a portrait display

## Project Gallery

### Finished Product

| Finished Mirror | Dashboard |
| :---: | :---: |
| ![Finished Mirror](Images/finished_frame.jpeg) | ![Dashboard](Images/display.jpeg) |

## Technologies Used

| Technology | Purpose |
| :--- | :--- |
| JavaScript | Module development and configuration |
| Python | Motion detection and display control |
| Node.js | Application runtime |
| HTML and CSS | Interface design and styling |
| MagicMirror² | Dashboard framework |
| Raspberry Pi OS | Operating system |
| Leaflet.js | Custom map module |
| Open-Meteo API | Live weather information |
| Spotify API | Music playback information |
| GPIO | Hardware sensor integration |

## Hardware

- Raspberry Pi 4 Model B (4GB RAM)
- 64GB microSD card
- Dell monitor in portrait orientation
- A1 two-way acrylic mirror (3mm thickness)
- RCWL-0516 radar motion sensor
- GPIO jumper wires
- Custom wooden frame and rear enclosure

### Hardware and Electronics

| Raspberry Pi | Radar Motion Sensor |
| :---: | :---: |
| ![Raspberry Pi](Images/raspberry_pi.jpeg) | ![Radar Sensor](Images/radar.jpeg) |

| Screen Behind Mirror | Weather Overlay |
| :---: | :---: |
| ![Screen Behind Mirror](Images/screen_behind_mirror.jpeg) | ![Weather Overlay](Images/weather_overlay.jpeg) |

## Design and Construction

The mirror was designed and assembled from scratch, using a custom frame to house the display, Raspberry Pi, acrylic mirror and associated electronics.

The interface was customised to maintain a clean, minimalist appearance while displaying useful everyday information.

| Initial Frame Sketch | Frame Construction |
| :---: | :---: |
| ![Frame Sketch](Images/frame_sketch.jpeg) | ![Building Frame](Images/building_frame.jpeg) |

## Technical Challenges

Throughout development, I worked on several technical challenges:

- Configuring a portrait display within a Linux environment.
- Integrating multiple external APIs into a single dashboard.
- Developing a custom map module with monochrome styling.
- Connecting a radar motion sensor through the Raspberry Pi GPIO interface.
- Implementing automatic display power management.
- Customising module layouts, typography and visual elements.
- Designing an enclosure to accommodate the display and electronics.

## Repository Structure

| Directory | Description |
| :--- | :--- |
| `config/` | Dashboard configuration |
| `css/` | Custom interface styling |
| `hardware/` | Motion detection and hardware control |
| `modules/` | Custom MagicMirror modules |
| `Images/` | Project photographs and construction documentation |
| `.env.example` | Example environment variables |

## Skills Developed

- API integration
- Hardware and software integration
- Linux configuration and troubleshooting
- JavaScript and Python development
- Electronic prototyping
- User interface design
- Independent problem solving
- Project planning and documentation

## Future Improvements

- Improve motion detection range and reliability.
- Introduce additional smart home integrations.
- Improve power management.
- Explore voice control functionality.

## Project Status

The original physical smart mirror was successfully built and operated in 2026.

The source code in this repository is a reconstruction of the original implementation. Some integrations require additional configuration and hardware testing. Personal credentials and API secrets have been excluded from the reconstructed code.

## Author

**John Michael Doran**

Software Engineering student at Ulster University.

GitHub: [curley0](https://github.com/curley0)
