# Words App

This is a full-stack web application for learning new words.

## Project Structure

- `frontend/`: Contains the Next.js frontend application.
- `backend/`: Contains the Node.js/Express backend application and the SQLite database.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation and Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-name>
    ```

2.  **Install backend dependencies:**
    ```bash
    npm install --prefix backend
    ```

3.  **Install frontend dependencies:**
    ```bash
    npm install --prefix frontend
    ```

4.  **Initialize the database:**
    This will create the `words.db` file in the `backend` directory and populate it with sample data.
    ```bash
    node backend/db-init.js
    ```

5.  **Set up environment variables:**
    Copy the `.env.example` file in the `backend` directory to a new file named `.env` and provide a value for `JWT_SECRET`.
    ```bash
    cp backend/.env.example backend/.env
    ```

### Running the Application

1.  **Start the backend server:**
    The backend server will run on `http://localhost:5000`.
    ```bash
    npm start --prefix backend
    ```

2.  **Start the frontend server:**
    The frontend server will run on `http://localhost:3000`.
    ```bash
    npm start --prefix frontend
    ```

Now you can open your browser and navigate to `http://localhost:3000` to use the application.
