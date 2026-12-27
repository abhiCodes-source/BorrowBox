# BorrowBox

### A Community Marketplace for Borrowing, Renting and Selling

BorrowBox is a full-stack web application that enables users
to borrow, rent and purchase useful items from other people
in their community.

The platform encourages resource sharing, reduces unnecessary
purchases and helps users make better use of available items.

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Protected API endpoints
- Password encryption

### Marketplace
- Create item listings
- Browse available items
- Search listings by keyword
- Support for three listing types:
  - Free Loan
  - Rent
  - Sale

### Request Management
- Send borrowing requests
- Send purchase requests
- View sent requests
- View received requests
- Approve or reject requests
- Track request status

### Listing Management
- View personally created listings
- Display item availability
- Manage marketplace requests

## Technology Stack

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- PostgreSQL
- Maven
- JWT

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router
- Lucide React

### Development Tools
- IntelliJ IDEA
- Visual Studio Code
- Git and GitHub
- Postman

## Project Architecture

BorrowBox follows a client-server architecture.

React Frontend
      |
      | REST API (HTTP/JSON)
      |
Spring Boot Backend
      |
      | Spring Data JPA
      |
PostgreSQL Database

## Project Structure

BorrowBox/
|
|-- backend/
|   |-- src/main/java/com/borrowbox/
|   |   |-- config/
|   |   |-- controller/
|   |   |-- dto/
|   |   |-- entity/
|   |   |-- repository/
|   |   |-- security/
|   |   |-- service/
|   |
|   |-- src/main/resources/
|   |-- pom.xml
|
|-- frontend/
|   |-- public/
|   |-- src/
|       |-- components/
|       |-- context/
|       |-- pages/
|       |-- services/
|       |-- App.jsx
|       |-- index.css
|
|-- .gitignore
|-- README.md

## Getting Started

### Prerequisites

Install the following:

- Java (Java 25 tested locally)
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the repository

git clone https://github.com/abhiCodes-source/BorrowBox.git

cd BorrowBox

### 2. Configure PostgreSQL

Create a database named:

borrowbox

### 3. Configure environment variables

Configure these environment variables:

DB_PASSWORD=your_postgresql_password

APP_JWT_SECRET=your_long_random_jwt_secret

Never commit actual passwords or secrets to GitHub.

### 4. Run the backend

Open a terminal:

cd backend

.\mvnw.cmd spring-boot:run

Backend URL:

http://localhost:8080

Health endpoint:

http://localhost:8080/api/health

### 5. Run the frontend

Open another terminal:

cd frontend

npm install

npm run dev

Frontend URL:

http://localhost:5173

## Main API Functionality

| Functionality | Endpoint |
|---|---|
| Health check | GET /api/health |
| Register | POST /api/auth/register |
| Login | POST /api/auth/login |
| View listings | GET /api/listings |
| Create listing | POST /api/listings |
| My listings | GET /api/listings/my |
| Search listings | GET /api/listings/search |
| Send borrow request | POST /api/requests/borrow/{id} |
| Send purchase request | POST /api/requests/purchase/{id} |
| Sent requests | GET /api/requests/my |
| Received requests | GET /api/requests/received |

Protected endpoints require JWT authentication.

## Build Commands

Backend production build:

cd backend

.\mvnw.cmd clean package

Frontend production build:

cd frontend

npm run build

## Future Improvements

- Online payment integration
- Item image uploads
- User reviews and ratings
- Notifications
- Advanced marketplace filters
- Deployment and cloud hosting

## Author

Abhay Kumar

GitHub:
https://github.com/abhiCodes-source

## License

This project is developed for educational and portfolio purposes.