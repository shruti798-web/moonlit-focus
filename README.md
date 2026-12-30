# 🌙 Moonlit Focus

A cozy, pixel-art Pomodoro desktop application designed to make focused work sessions a little more enjoyable.

Moonlit Focus combines a simple Pomodoro timer with cute animated BT21-inspired characters, relaxing visuals, and gentle sound effects to create a comfortable environment for studying, working, and taking breaks.

<p align="center">
  <img 
    src="assets/moonlit-focus-preview.png"
    alt="Moonlit Focus Application Preview"
    width="300"
  />
</p>

## ✨ Features

- **Pomodoro Timer:** 25-minute focus sessions to help maintain concentration.
- **Short Breaks:** 5-minute breaks to relax between sessions.
- **Long Breaks:** 15-minute breaks after every four completed focus sessions.
- **Animated Characters:** Pixel-art character animations that change according to the current session.
- **Session Celebrations:** A special animation when a timer session is completed.
- **Sound Effects:** Gentle audio feedback for button clicks, session changes, and timer completion.
- **Desktop Experience:** A lightweight desktop application built with Electron.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling, layouts, and animations |
| JavaScript | Timer functionality and interactions |
| Electron.js | Desktop application framework |

## 📁 Project Structure

```text
moonlit-focus/
│
├── assets/
│   ├── sounds/
│   ├── background.png
│   ├── focus.png
│   ├── short-break.png
│   ├── long-break.png
│   └── celebration.png
│
├── electron/
│   ├── main.js
│   └── preload.js
│
├── index.html
├── style.css
├── responsive.css
├── script.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/shruti798-web/moonlit-focus.git
```

2. Navigate to the project directory:

```bash
cd moonlit-focus
```

3. Install dependencies:

```bash
npm install
```

4. Start the application:

```bash
npm start
```

## ⏱️ Pomodoro Cycle

| Session | Duration |
|---|---:|
| Focus | 25 minutes |
| Short Break | 5 minutes |
| Long Break | 15 minutes |

After four completed focus sessions, Moonlit Focus automatically switches to a long break.

## 🎨 Design Inspiration

Moonlit Focus is built around a cozy pixel-art aesthetic, combining a dreamy visual atmosphere, animated characters, and a minimal interface.

The goal is to make productivity feel less like a routine and more like a small, enjoyable experience.

## 🌱 Future Improvements

- Customizable focus and break durations.
- Daily focus session tracking.
- Productivity statistics.
- Additional character animations and themes.
- Desktop notifications.

## 📌 Project Status

Currently under development.

## 📄 License

This project is currently available for personal and educational use. A formal open-source license can be added separately.

Made with ☁️, 🌙 and a little pixel magic.
