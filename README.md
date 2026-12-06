# Just talk! — Your Language Friend

An AI-powered language companion that helps adults practice foreign languages through natural, relaxed voice conversations.

Speak freely, make mistakes and build confidence — one conversation at a time.

## Project Overview

**Just talk!** is an AI-powered voice conversation application designed to help adults practice speaking foreign languages in a comfortable and supportive environment.

The application uses Google's Gemini AI to generate natural conversational responses. Users can speak into their microphone and listen to the AI's spoken replies.

The main idea is simple: language practice should feel like a real conversation, not an exam. Users are encouraged to express themselves freely, make mistakes and build confidence at their own pace.

## Project Purpose

The purpose of this project is to develop an interactive web application that uses Generative AI as its central functionality.

The application aims to:

- Make language speaking practice more accessible.
- Help users become more confident when speaking a foreign language.
- Provide a friendly and non-judgmental conversation environment.
- Demonstrate how AI APIs can be integrated into a web application.

## Features

- **AI-powered conversations** — interact with a friendly AI language companion powered by Google Gemini.
- **Voice interaction** — speak using your microphone and listen to spoken AI responses.
- **Six practice languages** — English, Swedish, Ukrainian, German, French and Spanish.
- **Natural conversations** — discuss everyday topics and practice at your own pace.
- **Responsive interface** — designed for desktop, tablet and mobile screens.
- **Simple navigation** — Home, How it works and Start Conversation pages.

## Technologies Used

| Technology        | Purpose                                      |
| ----------------- | -------------------------------------------- |
| Python            | Main programming language                    |
| Flask             | Web application framework                    |
| Google Gemini API | AI-generated conversational responses        |
| HTML5             | Application structure                        |
| CSS3              | Styling and responsive design                |
| JavaScript        | Voice interaction and frontend functionality |
| Web Speech API    | Speech recognition and speech synthesis      |
| Git and GitHub    | Version control and source code hosting      |

## How the Application Works

The application combines a Flask backend, Google's Gemini AI and browser-based speech technologies.

1. The user selects a language to practice.
2. The browser requests access to the microphone.
3. Speech Recognition converts the user's speech into text.
4. JavaScript sends the recognized text to the Flask backend.
5. Flask sends the message to the Gemini API.
6. Gemini generates a conversational response.
7. Flask returns the response to the browser.
8. Speech Synthesis reads the response aloud.

The conversation follows three main states:

**Listening → Thinking → Speaking**

## Project Structure

```text
just-talk/
│
├── app.py
├── config.py
├── database.py
├── requirements.txt
├── .gitignore
│
├── services/
│   └── ai_service.py
│
├── templates/
│   ├── index.html
│   ├── how_it_works.html
│   └── voice.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   └── app.js
│   │
│   └── images/
│       └── screenshots/
│
└── docs/
    └── research.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/MarianaB-dev/just-talk.git
cd just-talk
```

### 2. Create a virtual environment

```bash
python3 -m venv .venv
```

### 3. Activate the virtual environment

```bash
source .venv/bin/activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure the Gemini API key

Create a `.env` file in the project's root directory and add your Google Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

Get an API key from [Google AI Studio](https://aistudio.google.com/).

**Important:** Never upload your `.env` file or API key to GitHub. The `.env` file is excluded through `.gitignore`.

## Running the Application

Start the Flask development server:

```bash
python app.py
```

Open the application in your browser:

```text
http://127.0.0.1:5000
```

To start a voice conversation, navigate to **Start Conversation**, select a language and allow microphone access when your browser requests permission.

**Note:** Voice functionality depends on browser support for the Web Speech API. Microphone access requires permission and a secure context, such as localhost or an HTTPS connection.

## Screenshots

### Home Page

![Just talk! Homepage](static/images/screenshots/homepage.png)

### How It Works

![How Just talk! works](static/images/screenshots/how-it-works.png)

### Voice Conversation

![Just talk! Voice Conversation](static/images/screenshots/voice-conversation.png)


## Future Improvements

Possible future improvements include:

- Deploying the application to AWS.
- Adding user registration and authentication.
- Saving conversation history.
- Adding more practice languages.
- Improving speech recognition and pronunciation feedback.
- Adding conversation topics and difficulty levels.

## Project Status

The core AI-powered voice conversation functionality has been implemented and tested locally.

AWS deployment and further improvements are planned as part of the project development.

## Author

**Mariana Baryliuk**

GitHub: [MarianaB-dev](https://github.com/MarianaB-dev)

---

*Just talk! — Your space to speak freely.*
