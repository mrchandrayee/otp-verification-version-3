# OTP Verification — Version 3

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/otp-verification-version-3/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 14.13-second video.

## What the video shows

- Black background with a glowing blue heading: **OTP Verification — Version 3**.
- A tall, rounded, dark phone-style verification card with a small speaker slot.
- Heading: **Let's verify your number**.
- Instructions: **Enter the 4-digit code sent to your phone. It'll auto-verify once entered.**
- Four outlined OTP boxes.
- **Didn't receive the code? Resend** prompt.
- Small circular reset/refresh button in the bottom-right.
- Once four digits are entered, the OTP boxes animate into a connected 2×2 square arrangement.
- Success state: **Successfully Verified!**, **Your identity has been confirmed.**, a green check circle and falling multicolored confetti.
- The video shows reset and another successful verification sequence.

## Visible source CSS transcribed from the video

The code panel includes a connection overlay and 2×2 square stage layout:

```css
.connections {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  transition: opacity .6s 0.3s;
}

.line {
  position: absolute;
  background: #343743;
  border-radius: 40px;
}

.line.t { height: 4px; width: 130px; left: calc(50% - 65px); top: calc(50% - 65px); }
.line.b { height: 4px; width: 130px; left: calc(50% - 65px); top: calc(50% + 61px); }
.line.l { width: 4px; height: 130px; left: calc(50% - 65px); top: calc(50% - 65px); }
.line.r { width: 4px; height: 130px; left: calc(50% + 61px); top: calc(50% - 65px); }

.stage-square .b1,
.stage-square .b2,
.stage-square .b3,
.stage-square .b4 {
  opacity: 1;
  transform: translate(-50%, -50%);
}

.stage-square .connections { opacity: 1; }
```

The recording's code panel is small; the four-digit input flow, square morph, verification success and confetti have been rebuilt as a working front-end implementation.

## Features

- Four separate numeric OTP fields.
- Automatic focus advance.
- Paste four digits at once.
- Auto-verification after the fourth digit.
- Animated transition into a connected 2×2 square.
- Green success checkmark with SVG draw animation.
- Multicolor confetti celebration.
- Resend and reset controls.
- Responsive layout.
- Reduced-motion accessibility support.
- No external libraries or build step.

## Demo behavior

This is a front-end visual demo: entering **any four digits** triggers the success animation after a short delay. It does not send SMS messages or verify a real phone number.

For production, connect the UI to a secure backend OTP provider and validate the code server-side.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
otp-verification-version-3/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The visible text, four-digit OTP form, connected square CSS concepts and success/confetti states are reconstructed from the recording. The original source is not fully legible in the code panel, so this project is a functional recreation, not a verbatim copy of the creator's complete source.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
