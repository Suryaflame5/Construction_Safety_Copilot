# Construction Safety Copilot & Hazard Monitor

[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/) [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)](https://react.dev/) [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/) [![Scikit-Learn](https://img.shields.io/badge/scikit_learn-F7931E?style=for-the-badge&logo=scikit-learn)](https://scikit-learn.org/)

## 📝 Overview

An AI assistant that monitors site conditions, weather forecasts, equipment logs, and safety violations to forecast safety risk levels and offer proactive safety recommendations.

---

## ✨ Features

- Safety risk prediction based on incident, violation, and site metrics
- Interactive hazard catalog and site incident log views
- Auto-generated PPE checks and safety recommendation engine

---

## 🏗️ System Architecture

FastAPI backend exposing endpoints for site inspections, safety audits, and risk assessment models. React frontend rendering site maps, real-time safety score gauges, and emergency incident reporting consoles.

```mermaid
graph TD
    A[React Single Page Application] -->|HTTP REST Requests| B[FastAPI Backend Server]
    B -->|Query / Insert| C[(SQLite Database)]
    B -->|Load Model Binary| D[Scikit-Learn Predictor Pipeline]
```

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, TypeScript, Framer Motion, Recharts, Zustand, Axios.
- **Backend**: Python 3.11, FastAPI, SQLAlchemy, SQLite, Pydantic, PyJWT.
- **ML Pipeline**: Pandas, NumPy, Scikit-Learn, Joblib, PyPDF.
- **DevOps**: Docker, multi-stage Dockerfile, docker-compose.
- **Testing**: pytest.

---

## 📁 Repository Structure

```
.
├── backend/            # FastAPI source modules
├── frontend/           # React single-page app
├── datasets/           # Synthetic dataset generator
├── models/             # ML pipeline training modules
├── saved_models/       # Serialized .joblib model files & metrics
├── tests/              # Pytest test cases
├── docs/               # API documentation
├── assets/             # Images & static assets
├── Dockerfile          # Multi-stage image build settings
├── docker-compose.yml  # Multi-container orchestration
├── requirements.txt    # Python requirements
├── .env.example        # Environment template settings
├── .gitignore          # Version control ignore lists
├── LICENSE             # MIT License file
└── README.md           # This document
```

---

## 🚀 Installation & Quickstart

### 1. Run Python Backend Locally
```bash
# Clone the repository
cd backend
python -m venv venv
source venv/bin/activate # or venv\Scripts\activate on Windows
pip install -r requirements.txt
```

Generate the dataset and train the ML models:
```bash
python ../datasets/generate_dataset.py
python ../models/train_model.py
```

Launch the uvicorn development server:
```bash
python -m uvicorn main:app --reload --port 8000
```

### 2. Run React Frontend Locally
```bash
cd ../frontend
npm install
npm run dev
```

The frontend will start at `http://localhost:5173`. Authentication defaults:
- **Username**: `admin`
- **Password**: `admin123`

---

## 🐳 Docker Deployment

To spin up the entire application containerized:
```bash
docker-compose up --build
```
This maps the application backend and frontend assets directly to `http://localhost:8000`.

---

## 🌐 API Reference

### Auth Endpoints
- `POST /auth/login`: Submits form-data login parameters and returns a JWT token.
- `GET /auth/me`: Decodes JWT token and returns current user details.

### Business Endpoints
POST `/predictions/predict-risk`: Forecasts hazard risk severity (Critical/High/Medium/Low).
GET `/analytics/stats`: Aggregates safety index trends.

---

## 📊 Usage Guide & Screenshots

1. **Dashboard View**: Tracks active telemetry metrics, category distributions, and real-time historical graphs.
2. **Prediction Console**: Form-based parameter input evaluating predictions and displaying visual feedback.
3. **CSV Batch Ingestion**: Upload custom spreadsheet logs to predict churn rates or utility usages.

---

## 🗺️ Future Roadmap
- [ ] Integration of real-time MQTT message brokers.
- [ ] Advanced LSTM/Neural Network prediction models.
- [ ] Role-based access control (RBAC).

---

## 📄 License
This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

## ✍️ Author & Contact
- **Developer**: Suryaflame5
- **Email**: development@github.com
