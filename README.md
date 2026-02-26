# Tarot AI (OpenAI Web App)

## Project Goal
Build a simple browser-based AI fortune teller using the OpenAI API.
The app generates tarot-style responses to user questions.

## Description
This is a frontend-only web application.
Users enter their own OpenAI API key on first launch.
The key is stored locally in the browser (localStorage).

⚠️ No API key is stored in this repository.

## Features
- AI-generated tarot responses
- Interactive chat interface
- Loading animation
- Local API key storage
- Responsive UI

## Tech Stack
- HTML
- CSS
- Vanilla JavaScript
- OpenAI API

## Project Structure

tarot-ai/
│
├── index.html
├── style.css
├── script.js
└── README.md

## How to Run

1. Clone the repository:
   git clone https://github.com/your-username/tarot-ai.git

2. Open the project folder.

3. Open index.html in your browser.

4. Enter your OpenAI API key when prompted.

## Getting an OpenAI API Key

1. Go to: https://platform.openai.com/
2. Create a new API key
3. Paste it into the application when requested

⚠️ It is recommended to create a separate API key for this project.

## Security Notice

- The API key is NOT stored in the repository.
- The key is stored only in the user's browser.
- Do not share your API key.
- Revoke any key that was previously committed.

## Future Improvements
- Add backend proxy for better security
- Add request history
- Add card animations
- Deploy to GitHub Pages

## License
MIT License