# React + Express Lab

A simple React application served through a Node.js web server using Express. Babel is used to compile JSX into plain JavaScript, and Nodemon is used for live reloading during development.

## Tech Stack

- React 18
- Node.js
- Express
- Babel
- Nodemon

## Project Structure

```
react-express-lab/
├── app.js
├── package.json
├── .babelrc
├── .gitignore
├── README.md
├── public/
│   ├── index.html
│   └── employees.js
└── src/
    └── employees.jsx
```

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the app

Open two terminal windows:

**Terminal 1 - Babel watcher:**

```bash
npm run babel
```

**Terminal 2 - Start server:**

```bash
npm start
```

Then open your browser and go to:

```
http://localhost:3000
```

## Features

- React components written in JSX
- Babel compiles JSX to plain JavaScript automatically
- Express serves static files from the public folder
- Nodemon watches for changes and restarts the server automatically
- Live updates by editing employees.jsx and refreshing the browser
