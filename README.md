# Digital Calculator

A simple, stylish **digital calculator** built with **HTML, CSS, and vanilla JavaScript**.

## Features
- Basic arithmetic: `+`, `−`, `×`, `÷`
- Percentage support: `%` (interpreted as `/100`)
- Decimal input
- Buttons for:
  - **AC** (clear)
  - **DEL** (delete last character)
  - **=** (calculate)
- Keyboard support:
  - Number keys: `0-9`
  - Operators: `+ - * / %`
  - Decimal: `.`
  - **Enter**: calculate
  - **Backspace**: delete last
  - **Escape**: clear

## How it works
- `index.html` defines the calculator layout and buttons.
- `style.css` provides the neon-themed styling.
- `script.js` manages input and evaluation.
  - The `calculate()` function evaluates the current expression and shows **Error** on invalid input.

## Files
- `index.html`
- `style.css`
- `script.js`

## Run the project
1. Open `index.html` in your browser.

(There is no build step or additional dependency required.)

## Notes / Safety
- The calculator uses `eval()` to compute expressions. This is fine for the controlled input from the calculator UI/keyboard, but you should avoid using `eval()` if you later allow arbitrary user text input.

