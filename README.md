# Advanced Sign-Up Form with Real-Time Validation

A modern, user-friendly sign-up form built with **vanilla JavaScript** on the frontend and **Node.js + Express** on the backend, featuring real-time availability checks for username and email, powered by **SQLite** for persistent storage.

This project prioritizes every detail for an exceptional user experience — from stunning visuals to instant feedback.

For now, run it locally to experience the full functionality!

## Features

-   **Stunning 2025-Style UI**  
    Glassmorphism design, animated shine effects, gradient backgrounds, and smooth transitions for a premium feel.

-   **Real-Time Validation**  
    Debounced checks instantly verify username and email availability as you type.

-   **Password Strength Indicator**  
    Color-coded feedback (weak, medium, strong) with visual progress bar.

-   **Secure & Persistent Storage**  
    Uses a single `database.db` SQLite file — automatically created if missing. Data persists across sessions.

-   **Pure Frontend**  
    No external frontend frameworks or dependencies — just vanilla HTML, CSS, and JavaScript.

-   **Full Backend Validation**  
    Prevents duplicate usernames or emails on submission.

## Tech Stack

-   **Frontend**: HTML5, CSS3 (Glassmorphism), Vanilla JavaScript
-   **Backend**: Node.js, Express.js
-   **Database**: SQLite (via `sqlite3` package)
-   **No frontend build tools required**

## Prerequisites

-   Node.js (v14 or higher recommended)
-   npm (comes with Node.js)

## How to Run

1. Clone the repository:

    ```bash
    git clone https://github.com/amirsafa2024/sign-up-form.git
    cd THE-REPO-FOLDER
    ```

2. Install dependencies:

    ```bash
    npm install
    ```

3. Start the server:

    ```bash
    node server.js
    ```

4. Open your browser and go to:  
   `http://localhost:3000/index.html`  
   (Or simply open `index.html` directly if the server is running — it serves the files.)

Enjoy signing up! Try registering multiple users to see the availability checks in action.

**Note**: The SQLite database file (`database.db`) will be created automatically in the project root on first signup.

## Contributing

Contributions are welcome! Feel free to open issues or pull requests.

1. Fork the repo
2. Create a feature branch
3. Commit your changes
4. Open a PR

---

Made with ❤️ by Amirreza

**Star the repo if you like it!** 🌟
