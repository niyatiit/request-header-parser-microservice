# 🧾 Request Header Parser Microservice

This is a **backend-only API project** built as part of the **freeCodeCamp Backend Development and APIs Certification**.

The project provides information about the client making the request, including:

* IP Address
* Preferred Language
* Software / Browser Information

This project demonstrates how to access and process HTTP request headers using Node.js and Express.js.

---

## 🚀 Live Demo

Base URL:

https://request-header-parser-microservice-7rro.onrender.com

API Endpoint:

https://request-header-parser-microservice-7rro.onrender.com/api/whoami

---

## 🎯 Features

* Returns the client's IP address
* Returns the client's preferred language
* Returns the client's software/browser information
* Simple REST API built with Express.js

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* JavaScript
* CORS

---

## 📡 API Endpoint

### Get Client Information

GET /api/whoami

---

## 📊 Example Response

```json
{
  "ipaddress": "192.168.1.1",
  "language": "en-US,en;q=0.9",
  "software": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
}
```

---

## ▶️ How to Run Locally

### Install Dependencies

```bash
npm install
```

### Start Server

```bash
npm start
```

or

```bash
npm run dev
```

---

## 📚 What I Learned

* Working with HTTP request headers
* Building REST APIs with Express.js
* Accessing client information from requests
* Deploying Node.js applications using Render

---

## 🏆 Certification Context

This project is part of the **freeCodeCamp Backend Development and APIs Certification**.

It is one of the required backend API projects in the certification path.

---

## 📌 Status

✔ Project Completed
✔ Backend API Only
✔ Deployed on Render
✔ GitHub Ready
✔ freeCodeCamp Ready
