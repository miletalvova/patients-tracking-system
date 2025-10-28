# Patients Tracking System

## About the Project

This project is a queue management system that allows patients to join a line for doctor appointments while enabling receptionists to track and call the next patient in line. It uses a microservices architecture and real-time communication through WebSockets.

- The Server microservice manages WebSocket connections and handles the queue logic using a FIFO (First-In-First-Out) approach via a custom Queue data structure.
- The Gateway microservice handles routing between services. It uses "http-proxy-middleware" to forward requests, including WebSocket connections, to the appropriate microservices. The **upgrade** event is used to support the WebSocket handshake. CORS is enabled to allow secure cross-origin requests.
- The Patient and Receptionist microservices are standard Express applications. They use EJS for templating and Bootstrap for styling. WebSocket client-side logic is placed in the public/javascripts directory of each service.

## Architecture

The repository consisits of 4 folders:

- "gateway" - handles routing to different microservices
- "patient" - allows patients to take a queue number
- "receptionist" - allows the receptionist to call the next patient
- "server" - manages server-side WebSocket connections and queue logic

Each service runs on a separate port and communicates via WebSockets and HTTP routes managed by the gateway.

## Technologies Used

- Node.js / Express
- JavaScript (ES6)
- Websockets
- Bootstrap
- EJS Template Engine

## How to Run the Project

1. Install dependencies in each folder:

```
npm install
```

2. Start each microservice by navigating into its folder and running the appropriate command:

```
cd gateway
node index.js

```

```
cd server
node index.js

```

```
cd patient
npm start

```

```
cd receptionist
npm start

```

Make sure all four services are running simultaneously.

## Future Improvements

To enhance the functionality and security of the project, consider the following improvements:

- **_Database Integration:_** Implement a database to persistently and securely store patient data, enabling scalability and data recovery.

- **_Security Measures:_** Add input validation and sanitization to protect the application from malicious input and potential vulnerabilities such as DDoS or injection attacks.

- **_Authentication:_** Introduce authentication and authorization for the receptionist interface to ensure that sensitive patient data is protected and cannot be accessed or modified by unauthorized users.

## Learning Highlights

- Applied microservices principles and event-driven design
- Implemented real-time comminucation using WebSockets
- Strengthened understanding of server-client synchronization
- Practiced mudular architecture and service separation
