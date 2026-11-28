# AI Personal Assistant

A Flask web app that works as an AI personal assistant. Ask questions and summarize emails in 2–3 sentences, using the OpenAI API.

## Features

- **Ask Anything** – get answers to your questions from an AI assistant.
- **Summarize Email** – paste an email and get a short summary.

## Tech Stack

Python, Flask, OpenAI API, HTML, CSS, JavaScript

## Project Structure

```
AIAssistant/
├── main.py
├── templates/
│   └── index.html
├── static/
│   ├── script.js
│   └── style.css
└── .gitignore
```

## Setup

1. Clone the repository:

   ```bash
   git clone <your-repo-url>
   cd AIAssistant
   ```

2. Install dependencies:

   ```bash
   pip install flask python-dotenv openai
   ```

3. Create a `.env` file in the project root:

   ```
   OPEN_API_KEY=your_api_key_here
   ```

4. Run the app:

   ```bash
   python main.py
   ```

5. Open <http://127.0.0.1:5000> in your browser.

## API Endpoints

| Method | Route        | Form field | Description                 |
| ------ | ------------ | ---------- | --------------------------- |
| GET    | `/`          | –          | Web interface               |
| POST   | `/ask`       | `question` | Answers a question          |
| POST   | `/summarize` | `email`    | Summarizes an email         |
