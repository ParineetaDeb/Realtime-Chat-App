# 💬 Real-Time Chat Application

A full-stack, responsive real-time chat application built with modern web technologies. This project enables users to communicate instantaneously through persistent websocket/event-driven connectivity, featuring a clean frontend interface and a robust backend server.

---

## 🚀 Features

* **Real-Time Messaging:** Instantaneous, low-latency communication between users.
* **Full-Stack Architecture:** Modular separation of concerns with dedicated `frontend` and `backend` directories.
* **Responsive UI:** Clean, intuitive user interface designed for smooth interaction across devices.
* **RESTful API / WebSockets:** Scalable backend routing and socket-based event handling.

---

## 🛠️ Tech Stack

**Frontend:**
* HTML5, CSS3, JavaScript (ES6+)
* Modern UI Framework / Library (e.g., React / Vue / Plain JS)

**Backend:**
* Node.js & Express.js
* Socket.io / WebSockets (for real-time bidirection messaging)

---

## 📁 Project Structure

```text
chat-app/
├── backend/          # Express server logic, routing, & socket events
├── frontend/         # Client-side UI components, styles, & state
├── .gitignore        # Version control exclusion configuration
└── README.md         # Project documentation

#Installation and Local Set Up

##Prerequisites
Make sure you have Node.js installed on your system.

##1. Clone the Repository
Bash
git clone [https://github.com/ParineetaDeb/Realtime-Chat-App.git](https://github.com/ParineetaDeb/Realtime-Chat-App.git)
cd Realtime-Chat-App

##2. Setup & Run Backend
Bash
cd backend
npm install
npm start
The server will start running on the designated local port (e.g., http://localhost:5173).

##3. Setup & Run Frontend
Open a new terminal window/tab and run:

##Bash
cd frontend
npm install
npm start
The client application will open in your default browser
