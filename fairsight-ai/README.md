# FairSight AI — Bias Detection & Explainability Platform

FairSight AI is a full-stack platform designed to detect salary bias based on gender in a given dataset. It uses a modern, dark-themed UI to upload datasets, performs data analysis via a Python Flask backend, and leverages the Google Gemini AI to explain the bias and suggest potential fixes.

## 🧱 Tech Stack
- **Frontend**: HTML, CSS (Vanilla), JavaScript, Chart.js
- **Backend**: Python, Flask, Pandas, Flask-CORS
- **AI Integration**: Google Generative AI (Gemini Pro)

## 📁 Project Structure
```
fairsight-ai/
├── backend/
│   ├── server.py
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── sample-data/
│   └── sample.csv
└── README.md
```

## 🚀 Setup Steps

### 1. Install Dependencies
Make sure you have Python 3 installed. Run the following command from the root directory to install required libraries:
```bash
pip install -r backend/requirements.txt
```

### 2. Add Gemini API Key
Open `backend/server.py` and replace `YOUR_API_KEY` with your actual Google Gemini API key:
```python
genai.configure(api_key="YOUR_API_KEY")
```

### 3. Run Backend
Start the Flask server by running:
```bash
python backend/server.py
```
The server will start on `http://127.0.0.1:5000/`.

### 4. Open Frontend
You don't need a build step for the frontend. Simply open `frontend/index.html` in your web browser, or use a local development server like Live Server (VS Code).

### 5. Test with Sample Data
Upload the provided `sample-data/sample.csv` via the web interface to see the bias detection, charts, and AI-generated explanations in action.
