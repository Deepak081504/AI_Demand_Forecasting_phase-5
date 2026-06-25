# Advanced AI Demand Forecasting System (Phase 5)

An advanced, AI-powered demand forecasting platform built with **FastAPI (Backend)**, **React + Vite + Tailwind CSS (Frontend)**, and **PostgreSQL** for data management. This platform leverages Machine Learning models to predict inventory and sales demand, featuring complex analytical dashboards, automated alerts, role management, and real-time monitoring.

---

## 🚀 Features

- **AI-Powered Forecasting:** Preprocessing, training, and predicting demand using Python ML libraries.
- **Dynamic Analytics Dashboard:** Interactive charts for Executive Reporting, Scenario Planning, and Advanced Analytics.
- **Enterprise Integrations & MLOps:** Automated pipelines, health checks, and model performance metrics.
- **Secure Authentication & RBAC:** Role-Based Access Control for Admin, Executives, and General Users.
- **Modern UI:** Built using Tailwind CSS, optimized for fast rendering and customizable theme elements.

---

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite, Tailwind CSS, Axios, Context API
- **Backend:** Python 3.14, FastAPI, SQLAlchemy, Uvicorn, Pydantic
- **Database:** PostgreSQL (PgSQL)
- **Machine Learning:** Pandas, NumPy, Scikit-Learn

---

## 📦 Installation & Setup Guide

Follow these steps to set up the project locally on your system.

### 1. Prerequisites
Make sure you have the following installed:
- [Python (v3.10+)](https://www.python.org/)
- [Node.js (v16+)](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/) & pgAdmin

---

### 🔑 2. Database Setup (PostgreSQL)

1. Open **pgAdmin** or PostgreSQL CLI.
2. Create a new database named `demand_forecasting`:
   ```sql
   CREATE DATABASE demand_forecasting;
