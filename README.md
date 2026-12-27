<div align="center">

# `>_` SyntaxSprint

### Type code. Chase the ghost. Beat your personal best.

A browser-based typing playground built for developers.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)

**[Launch SyntaxSprint](https://syntaxsprint.vercel.app/)** · **[Report a bug](https://github.com/yuviacc/SyntaxSprint-/issues)**

</div>

---

## Overview

SyntaxSprint turns typing practice into a competitive coding experience. Instead of typing only ordinary words, practice programming syntax, punctuation and indentation while competing against a simulated opponent.

## Features

- **Code practice:** 32 snippets across JavaScript, Python, HTML/CSS and Lua (Roblox).
- **Writing practice:** essays, fiction, technical prose and nature passages.
- **Word practice:** short sentences and timed vocabulary challenges.
- **Ghost racing:** compete against configurable typing speeds or practice alone.
- **Live analytics:** net WPM, accuracy, elapsed time and errors.
- **Editor controls:** indentation, automatic indentation and newline support.
- **Round analysis:** correct character counts and frequently missed characters.
- **Personal records:** browser-local best scores, recent races and preferences.
- **Sound controls:** toggle audio feedback.

## Game modes

| Mode | Challenge |
| --- | --- |
| Quick | Complete one snippet |
| Sprint | Complete three snippets |
| Timed | Type for 60 seconds |
| Easy sentences | 60-second sentence practice |
| Word rush | 15-second word challenge |
| Word sprint | 60-second word challenge |

## Ghost opponents

| Opponent | Speed |
| --- | ---: |
| Solo practice | No opponent |
| Beginner | 35 WPM |
| Developer | 65 WPM |
| 10x Engineer | 100 WPM |

## Getting started

1. Open [SyntaxSprint](https://syntaxsprint.vercel.app/).
2. Choose Code, Writing or Words and select a challenge.
3. Pick an opponent or solo practice.
4. Start typing to begin the timer and race.
5. Review your results and try to improve your record.

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| `Tab` | Indent code |
| `Enter` | Insert a newline while typing code |
| `Space` | Advance to the next word in word practice |
| `Enter` (results) | Start a fresh round |
| `Tab` + `Enter` (results) | Retry the same round |

## Run locally

Clone the repository:

```bash
git clone https://github.com/yuviacc/SyntaxSprint-.git
cd SyntaxSprint-
```

Open `index.html` in your browser, or serve the directory using VS Code Live Server or Python:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000` when using the Python server. No npm installation or build step is required.

## Project structure

```text
SyntaxSprint-/
├── index.html    # Interface and page structure
├── style.css     # Visual styling and layout
├── app.js        # Typing engine, content, racing and records
├── LICENSE       # MIT license
└── README.md     # Project documentation
```

## Technology

| Technology | Purpose |
| --- | --- |
| HTML5 | Application structure |
| CSS3 | Interface styling |
| Vanilla JavaScript | Game logic and performance tracking |
| localStorage | Local records and preferences |
| Vercel | Static hosting |

The application runs client-side. Ghost opponents are simulated rather than live multiplayer users. Code snippets are typing exercises, not an integrated code execution environment. Records are stored in the current browser, not synchronized through an account.

## Deployment

Import the repository into [Vercel](https://vercel.com/new), choose the Other framework preset if needed, and deploy as a static site without a build command.

## Contributing

Suggestions, bug reports and improvements are welcome. Fork the repository, create a feature branch and submit a pull request describing your changes.

## License

Distributed under the [MIT License](LICENSE).

## Author

Developed by [yuviacc](https://github.com/yuviacc).

---

<div align="center">

**Every keystroke counts.**

If you enjoy SyntaxSprint, consider giving the repository a star.

[Play now](https://syntaxsprint.vercel.app/)

</div>
