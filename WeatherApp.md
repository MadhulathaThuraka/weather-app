# 🌤️ Weather App

A full-stack Weather Application that allows users to search for cities and view real-time weather information along with a 5-day forecast.

## 🚀 Features

- Search weather by city name.
- View current temperature.
- Check feels-like temperature.
- View humidity and wind speed.
- Get a 5-day weather forecast.
- Weather descriptions and icons.
- Loading and error handling.
- Responsive user interface.

## 🛠️ Technologies Used

**Frontend**
- React
- TypeScript
- HTML
- CSS
- Vite

**Backend**
- Java
- Spring Boot
- Maven
- REST API

**External API**
- Open-Meteo Weather API
- Open-Meteo Geocoding API

## 📁 Project Structure

```text
WeatherApp/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── mvnw
│
└── README.md
```

## ⚙️ How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/MadhulathaThuraka/weather-app.git
cd weather-app
```

### 2. Start the Backend

Open a terminal:

```bash
cd backend
```

Run:

```bash
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

`http://localhost:5173`

## 🔗 API Endpoint

**Weather API**

```http
GET /api/weather?city=Hyderabad
```

The Spring Boot backend fetches location details and weather information from Open-Meteo and returns the data to the React frontend.

## 🎯 Project Objective

The objective of this project is to understand full-stack application development, REST API integration, frontend-backend communication, and real-time data fetching.

## 👩‍💻 Author

**Madhulatha Thuraka**

GitHub: [MadhulathaThuraka](https://github.com/MadhulathaThuraka)

---

⭐ If you find this project useful, feel free to explore the repository!