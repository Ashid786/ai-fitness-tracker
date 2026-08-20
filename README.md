# 🏋️ AI Fitness Tracker

A full-stack AI-powered fitness management platform built using **Spring Boot Microservices** and **React**. The application provides a scalable architecture for managing users, fitness activities, AI-powered insights, and secure communication between distributed services.

## ✨ Features

- 👤 User registration and management
- 🔐 Secure authentication and authorization
- 🏃 Fitness activity tracking
- 🤖 AI-powered fitness insights and recommendations
- 🔄 Microservices-based architecture
- 🌐 API Gateway for centralized API access
- 📡 Service discovery using Eureka
- ⚙️ Centralized configuration using Config Server
- 📨 Asynchronous communication using RabbitMQ
- 📊 Fitness data management and analytics
- 🔑 OAuth2/OIDC authentication with Keycloak
- 📱 Modern React frontend

## 🛠️ Tech Stack

### Frontend

- React
- Material UI
- JavaScript

### Backend

- Java
- Spring Boot
- Spring Security
- Spring Cloud
- Spring Data JPA
- Hibernate
- REST APIs

### Microservices & Infrastructure

- API Gateway
- Eureka Server
- Spring Cloud Config Server
- RabbitMQ
- Keycloak
- JWT
- Docker

### Databases

- MySQL
- MongoDB

### AI

- AI-powered fitness recommendation service

## 🏗️ Architecture

```text
                         ┌─────────────────────┐
                         │    React Frontend   │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │     API Gateway     │
                         └──────────┬──────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              │                     │                     │
              ▼                     ▼                     ▼
      ┌──────────────┐      ┌──────────────┐      ┌──────────────┐
      │ User Service │      │   Activity   │      │  AI Service  │
      │              │      │   Service    │      │              │
      └──────┬───────┘      └──────┬───────┘      └──────┬───────┘
             │                     │                     │
             └─────────────────────┼─────────────────────┘
                                   │
                         ┌─────────▼─────────┐
                         │    RabbitMQ       │
                         └───────────────────┘

             ┌──────────────────┐    ┌──────────────────┐
             │   Eureka Server  │    │  Config Server   │
             │ Service Discovery│    │ Central Config   │
             └──────────────────┘    └──────────────────┘

                         ┌──────────────────┐
                         │     Keycloak     │
                         │ OAuth2 / OIDC    │
                         └──────────────────┘
```

## 📁 Project Structure

```text
FITNESS-MICROSERVICE/
│
├── activityservice/
├── aiservice/
├── configserver/
├── eureka/
├── fitness-app-frontend/
├── gateway/
├── userservice/
│
├── README.md
└── .gitignore
```

## 🔐 Security

The application uses **Keycloak with OAuth2/OIDC and JWT-based authentication** to secure communication and access to protected services.

Sensitive configuration such as database credentials, authentication secrets, and environment-specific values should be supplied through environment variables rather than committed to the repository.

## 🤖 AI Integration

The AI service is responsible for generating fitness-related insights and recommendations based on user activity and fitness data.

## 🚀 Highlights

- Full-stack microservices application
- Distributed Spring Boot architecture
- Service discovery with Eureka
- Centralized configuration
- API Gateway architecture
- Event-driven communication with RabbitMQ
- Secure authentication using Keycloak
- MySQL and MongoDB integration
- React-based frontend
- AI-powered fitness recommendations
- Docker-ready architecture

## 👨‍💻 Author

**Ashid K A**

Java Full Stack Developer
