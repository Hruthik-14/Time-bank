# Time Bank MVP

A premium "Time Bank" platform where 1 hour of service equals 1 time credit. Built with FastAPI, SQLite, React, and TailwindCSS (Glassmorphism dark-theme).

## Architecture
- **Backend:** FastAPI, SQLAlchemy, PyJWT
- **Frontend:** React + Vite, TailwindCSS (Outfit font + Glassmorphism style)
- **Database:** SQLite `timebank.db`
- **Testing:** Selenium E2E scripts

## Security / Logic
- **The Ledger:** A secure transaction system where users can transfer time credits natively.
- **Credit Guard:** Users are restricted from transferring credits if it causes their balance to drop below `-5`.

## How to Run Locally

### 1. Backend Setup
1. Navigate to the `backend` directory in your terminal:
   ```bash
   cd backend
   ```
2. Activate the python virtual environment:
   ```bash
   # Windows
   .\venv\Scripts\activate
   ```
3. Run the FastAPI development server:
   ```bash
   uvicorn main:app --reload
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Start the Vite development server (which will use the internal Node.js packages):
   ```bash
   npm run dev
   ```
3. Open the browser to `http://localhost:5173`.

## Automated Tests
In the workspace root directory, there is a `test_selenium.py` file to test the Core Logic using automated UI interaction. To run it, ensure your backend and frontend are already running, then execute:

```bash
# In the project root, start your activated backend venv inside if necessary, then run:
python test_selenium.py
```
