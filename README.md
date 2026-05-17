# IBM Watson NLU Sentiment Analyzer

A full-stack AI-powered website sentiment analysis application using IBM Watson Natural Language Understanding (NLU), Node.js, Docker, and Docker Hub.

---

# Features

* Website URL sentiment analysis
* Emotion detection
* Keyword extraction
* Entity recognition
* IBM Watson NLU integration
* Docker containerization
* Docker Hub deployment
* Responsive frontend UI

---

# Technologies Used

* HTML
* CSS
* JavaScript
* Node.js
* Express.js
* IBM Watson NLU API
* Docker
* Docker Hub

---

# Project Structure

```text
sentiment/
│
├── server.js
├── index.html
├── style.css
├── script.js
├── Dockerfile
├── .dockerignore
├── .gitignore
├── package.json
├── package-lock.json
└── .env
```

---

# IBM Watson NLU Setup

## 1. Create IBM Watson NLU Service

Go to:

[https://cloud.ibm.com/](https://cloud.ibm.com/)

Create:

```text
Natural Language Understanding Service
```

---

## 2. Copy Credentials

You need:

* API Key
* Service URL

---

## 3. Create .env File

```env
IBM_API_KEY=YOUR_API_KEY

IBM_URL=https://api.au-syd.natural-language-understanding.watson.cloud.ibm.com/instances/YOUR_INSTANCE_ID/v1/analyze?version=2019-07-12
```

---

# Install Dependencies

Run:

```bash
npm install
```

---

# Run Project Locally

Run:

```bash
node server.js
```

Open browser:

```text
http://localhost:3000
```

---

# Docker Setup

## Build Docker Image

```bash
docker build -t sentiment .
```

---

## Run Docker Container

```bash
docker run --env-file .env -p 3000:3000 sentiment
```

---

# Docker Hub

## Build Docker Hub Image

```bash
docker build -t dhruba4114/sentiment .
```

---

## Push Image

```bash
docker push dhruba4114/sentiment
```

---

## Pull Image

```bash
docker pull dhruba4114/sentiment
```

---

# Test URLs

```text
https://www.ibm.com

https://www.bbc.com

https://en.wikipedia.org/wiki/Artificial_intelligence
```

---

# Common Errors

## Port Already Allocated

Run:

```bash
docker run --env-file .env -p 3001:3000 sentiment
```

---

## Docker Not Running

Open Docker Desktop and ensure:

```text
Engine Running
```

---

## IBM API Error

Verify:

* API key
* IBM URL
* .env configuration

---

# Author

Dhrubajyoti Das

---

# Project Highlights

* Full Stack Development
* AI API Integration
* Docker Containerization
* Docker Hub Deployment
* IBM Watson NLU
* DevOps Basics
