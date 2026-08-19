# 🔐 Spring Boot OAuth2 Implementation

A full-stack OAuth 2.0 authentication implementation using **Spring Boot, Spring Security, OAuth 2.0 Client, React, and Axios**.

This project demonstrates how to integrate third-party OAuth 2.0 providers such as **Google and GitHub** into a Spring Boot application and build a separate React-based frontend for the authentication experience.

## 🚀 Features

* 🔑 OAuth 2.0 Login with Google
* 🐙 OAuth 2.0 Login with GitHub
* 🔒 Spring Security-based authentication
* 👤 Retrieve authenticated OAuth2 user information
* 🔄 Automatic redirect after successful authentication
* ⚛️ React frontend
* 🌐 Spring Boot REST backend
* 🔗 React Router-based navigation
* 📡 Axios-based communication between frontend and backend
* 🍪 Credential-based requests between React and Spring Boot
* 🔐 Environment-variable based OAuth client credentials
* 🛡️ CSRF configuration for the authentication flow

## 🏗️ Architecture

The application consists of two separate applications:

```text
                 ┌──────────────────────┐
                 │      React UI        │
                 │    localhost:3000    │
                 └──────────┬───────────┘
                            │
                            │ Login
                            ▼
                 ┌──────────────────────┐
                 │   Spring Boot API    │
                 │    localhost:8080    │
                 │                      │
                 │  Spring Security     │
                 │      OAuth2 Client   │
                 └──────────┬───────────┘
                            │
                  ┌─────────┴─────────┐
                  │                   │
                  ▼                   ▼
          ┌───────────────┐   ┌───────────────┐
          │    Google     │   │    GitHub     │
          │ OAuth Provider│   │ OAuth Provider│
          └───────────────┘   └───────────────┘
```

## 🔄 Authentication Flow

The OAuth 2.0 authentication flow works as follows:

```text
User
 │
 │ Opens React application
 ▼
React UI
 │
 │ Clicks "Login with Google"
 │
 ▼
Spring Boot
 │
 │ /oauth2/authorization/google
 ▼
Google OAuth Server
 │
 │ User authenticates
 │
 ▼
Google redirects back to Spring Boot
 │
 ▼
Spring Security
 │
 │ Creates authenticated session
 │
 ▼
React Dashboard
 │
 │ GET /user-info
 ▼
Spring Boot
 │
 │ OAuth2User attributes
 ▼
React Dashboard
```

The same flow is supported for GitHub.

---

# 🛠️ Technology Stack

## Backend

| Technology                    | Purpose                         |
| ----------------------------- | ------------------------------- |
| Java 21                       | Programming language            |
| Spring Boot 4.1.0             | Backend framework               |
| Spring Security               | Application security            |
| Spring Security OAuth2 Client | OAuth 2.0 authentication        |
| Spring Web MVC                | REST API                        |
| Thymeleaf                     | Spring Boot web support         |
| Maven                         | Dependency management and build |
| dotenv-java                   | Environment variable support    |

The backend is configured for Java 21 and Spring Boot 4.1.0.

## Frontend

| Technology       | Purpose                |
| ---------------- | ---------------------- |
| React 19         | Frontend framework     |
| React Router     | Client-side routing    |
| Axios            | HTTP communication     |
| JavaScript       | Frontend development   |
| Create React App | Frontend build tooling |

The current frontend uses React 19, React Router, Axios, and `react-scripts`.

---

# 📁 Project Structure

```text
Spring-Boot-OAuth2-Impl/
│
├── OAuth2/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tek/
│   │       │           └── oauth2/
│   │       │               │
│   │       │               ├── config/
│   │       │               │   ├── SecurityConfig.java
│   │       │               │   └── WebConfig.java
│   │       │               │
│   │       │               ├── controller/
│   │       │               │   └── SimpleController.java
│   │       │               │
│   │       │               └── OAuth2Application.java
│   │       │
│   │       └── resources/
│   │           └── application.yaml
│   │
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
│
├── oauth2-ui/
│   ├── public/
│   │
│   ├── src/
│   │   ├── Components/
│   │   │   ├── Home.jsx
│   │   │   └── Dashboard.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.js
│   │
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

The repository currently follows this two-application structure, with the Spring Boot project in `OAuth2` and React application in `oauth2-ui`.

---

# 🔐 OAuth2 Providers

The backend is configured with two OAuth2 providers:

* Google
* GitHub

The required OAuth client credentials are loaded through environment variables rather than being hard-coded in `application.yaml`.

```yaml
spring:
  security:
    oauth2:
      client:
        registration:
          github:
            client-id: ${GITHUB_CLIENT_ID}
            client-secret: ${GITHUB_CLIENT_SECRET}
            scope: read:user, user:email

          google:
            client-id: ${GOOGLE_CLIENT_ID}
            client-secret: ${GOOGLE_CLIENT_SECRET}
```

> **Important:** Never commit real OAuth client IDs/secrets or other credentials to GitHub.

---

# ⚙️ Prerequisites

Before running the project, make sure you have:

* Java 21+
* Maven 3.9+
* Node.js
* npm
* A GitHub account
* A Google account
* OAuth applications registered with Google and GitHub

Verify Java:

```bash
java -version
```

Verify Maven:

```bash
mvn -version
```

Verify Node.js:

```bash
node -version
```

Verify npm:

```bash
npm -version
```

---

# 🔑 Configure GitHub OAuth2

Go to GitHub Developer Settings and create an OAuth application.

Configure the following:

```text
Application name:
Spring Boot OAuth2

Homepage URL:
http://localhost:3000

Authorization callback URL:
http://localhost:8080/login/oauth2/code/github
```

After creating the application, obtain:

```text
Client ID
Client Secret
```

Set them as environment variables.

### Windows PowerShell

```powershell
$env:GITHUB_CLIENT_ID="your-github-client-id"
$env:GITHUB_CLIENT_SECRET="your-github-client-secret"
```

### Linux/macOS

```bash
export GITHUB_CLIENT_ID="your-github-client-id"
export GITHUB_CLIENT_SECRET="your-github-client-secret"
```

---

# 🔑 Configure Google OAuth2

Create an OAuth 2.0 Client ID from Google Cloud Console.

Configure the authorized redirect URI:

```text
http://localhost:8080/login/oauth2/code/google
```

Then configure:

### Windows PowerShell

```powershell
$env:GOOGLE_CLIENT_ID="your-google-client-id"
$env:GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Linux/macOS

```bash
export GOOGLE_CLIENT_ID="your-google-client-id"
export GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

---

# ▶️ Running the Backend

Navigate to the backend:

```bash
cd OAuth2
```

### Using Maven

```bash
mvn spring-boot:run
```

### Windows Maven Wrapper

```bash
mvnw.cmd spring-boot:run
```

### Linux/macOS Maven Wrapper

```bash
./mvnw spring-boot:run
```

The backend will start on:

```text
http://localhost:8080
```

---

# ▶️ Running the Frontend

Open another terminal.

Navigate to the React application:

```bash
cd oauth2-ui
```

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

The frontend will be available at:

```text
http://localhost:3000
```

The React application currently defines routes for `/` and `/dashboard`.

---

# 🧪 Testing the Application

## 1. Open the application

Navigate to:

```text
http://localhost:3000
```

You should see:

```text
Welcome to the OAuth 2.0 UI

[ Login with Google ]

[ Login with GitHub ]
```

## 2. Login with Google

Click:

```text
Login with Google
```

The React application redirects the browser to:

```text
http://localhost:8080/oauth2/authorization/google
```

Spring Security then starts the Google OAuth2 authorization flow.

## 3. Login with GitHub

Click:

```text
Login with GitHub
```

The application redirects to:

```text
http://localhost:8080/oauth2/authorization/github
```

Spring Security handles the OAuth2 authorization flow.

## 4. Successful authentication

After successful authentication, Spring Security redirects the user to:

```text
http://localhost:3000/dashboard
```

This redirect is configured in `SecurityConfig`.

## 5. Fetch authenticated user information

The dashboard calls:

```http
GET http://localhost:8080/user-info
```

with credentials enabled:

```javascript
axios.get(
    "http://localhost:8080/user-info",
    { withCredentials: true }
);
```

The backend extracts the authenticated OAuth2 principal using:

```java
@AuthenticationPrincipal OAuth2User principal
```

and returns the user's OAuth2 attributes.

---

# 🔒 Spring Security Configuration

The security configuration requires authentication for every request:

```java
.authorizeHttpRequests(
    authorizeRequests ->
        authorizeRequests.anyRequest().authenticated()
)
```

OAuth2 login is enabled using:

```java
.oauth2Login(
    oauth ->
        oauth.defaultSuccessUrl(
            "http://localhost:3000/dashboard",
            true
        )
)
```

CSRF is disabled for this development implementation:

```java
.csrf(AbstractHttpConfigurer::disable)
```

The complete security configuration is available in `SecurityConfig.java`.

---

# 👤 User Information API

The project exposes:

```http
GET /user-info
```

The endpoint receives the authenticated OAuth2 user:

```java
@GetMapping("/user-info")
public Map<String, Object> userInfo(
        @AuthenticationPrincipal OAuth2User principal
) {
    return principal.getAttributes();
}
```

Depending on the OAuth2 provider, the returned attributes can contain information such as:

```json
{
  "name": "User Name",
  "email": "user@example.com",
  "picture": "https://...",
  "avatar_url": "https://..."
}
```

The React dashboard displays the user's name, email, and profile image when those attributes are available.

---

# 🧩 Important OAuth2 Concepts Demonstrated

## OAuth 2.0

OAuth 2.0 is an authorization framework that allows applications to obtain access to protected resources without directly handling the user's credentials.

In this project:

```text
React Application
       ↓
Spring Boot
       ↓
Google / GitHub
       ↓
User Authentication
       ↓
Spring Security
       ↓
Authenticated Session
```

## OAuth2 Client

The Spring Boot application acts as an OAuth2 Client.

It communicates with external OAuth2 providers such as:

```text
Google
GitHub
```

Spring Security manages the OAuth2 authorization flow.

## OAuth2User

After successful authentication, Spring Security provides the authenticated user through:

```java
OAuth2User
```

The application retrieves the user's attributes through:

```java
principal.getAttributes()
```

## Authorization Code Flow

The application uses the OAuth2 authorization-code based login flow:

```text
1. User requests login
        ↓
2. Application redirects to provider
        ↓
3. User authenticates
        ↓
4. Provider redirects back with authorization code
        ↓
5. Spring Security processes the code
        ↓
6. Access token is obtained
        ↓
7. User information is retrieved
        ↓
8. Authenticated session is established
```

---

# 🌐 Application Endpoints

| Endpoint                       | Method | Description                                  |
| ------------------------------ | ------ | -------------------------------------------- |
| `/`                            | GET    | Redirects to `/hello`                        |
| `/hello`                       | GET    | Returns a simple response                    |
| `/user-info`                   | GET    | Returns authenticated OAuth2 user attributes |
| `/oauth2/authorization/google` | GET    | Starts Google OAuth2 login                   |
| `/oauth2/authorization/github` | GET    | Starts GitHub OAuth2 login                   |

The `/` endpoint redirects to `/hello`, while `/user-info` exposes the authenticated `OAuth2User` attributes.

---

# 🧪 Build the Backend

To create the production JAR:

```bash
cd OAuth2
mvn clean package
```

Run the generated JAR:

```bash
java -jar target/OAuth2-0.0.1-SNAPSHOT.jar
```

---

# 📦 Build the Frontend

Navigate to:

```bash
cd oauth2-ui
```

Build the React application:

```bash
npm run build
```

The production files will be generated in:

```text
oauth2-ui/build/
```

The frontend uses Create React App scripts for development and production builds.

---

# 🔐 Security Considerations

For production environments, consider implementing the following:

* Never commit OAuth client secrets to Git.
* Store secrets in environment variables or a secrets manager.
* Use HTTPS instead of HTTP.
* Configure CORS explicitly.
* Use secure cookie configuration.
* Configure appropriate SameSite cookie policies.
* Enable CSRF protection where applicable.
* Restrict OAuth redirect URIs.
* Avoid exposing unnecessary OAuth2 user attributes.
* Use different OAuth applications for development and production.
* Rotate client secrets when necessary.
* Avoid logging access tokens or sensitive authentication information.

---

# 🛠️ Common Issues

## 1. `redirect_uri_mismatch`

If Google or GitHub reports:

```text
redirect_uri_mismatch
```

verify that the callback URL configured at the OAuth provider exactly matches:

### Google

```text
http://localhost:8080/login/oauth2/code/google
```

### GitHub

```text
http://localhost:8080/login/oauth2/code/github
```

---

## 2. `401 Unauthorized`

Make sure:

* Spring Boot is running.
* OAuth2 authentication completed successfully.
* The browser still has the authentication session.
* The request from React includes credentials.

The frontend currently uses:

```javascript
{ withCredentials: true }
```

when calling `/user-info`.

---

## 3. React cannot access `/user-info`

Check:

```text
Frontend
http://localhost:3000

Backend
http://localhost:8080
```

Since these are different origins, make sure the backend CORS configuration allows the frontend origin and credentials.

---

# 📚 Learning Objectives

This project is useful for understanding:

* OAuth 2.0
* Authorization Code Flow
* Spring Security
* Spring Security OAuth2 Client
* OAuth2 providers
* Authentication vs Authorization
* OAuth2User
* AuthenticationPrincipal
* Session-based authentication
* CORS
* Cross-origin requests
* React Router
* Axios
* Full-stack authentication architecture

---

# 🔮 Possible Future Enhancements

The project can be extended with:

* JWT-based authentication
* Refresh token handling
* Logout functionality
* Role-based authorization
* Method-level authorization
* Protected React routes
* Persistent user storage
* Database-backed user management
* Spring Security authorities
* Custom OAuth2 success/failure handlers
* Custom OAuth2 user service
* Production CORS configuration
* Docker deployment
* HTTPS configuration
* Redis-backed sessions
* OAuth2 Resource Server
* API Gateway integration

---

# 📖 Useful References

* [Spring Security OAuth2](https://docs.spring.io/spring-security/reference/servlet/oauth2/)
* [Spring Boot](https://spring.io/projects/spring-boot)
* [OAuth 2.0](https://oauth.net/2/)
* [GitHub OAuth Apps](https://docs.github.com/en/apps/oauth-apps)
* [Google OAuth 2.0](https://developers.google.com/identity/protocols/oauth2)

---

# 👨‍💻 Author

**Goutam Vankudre**

Java Backend Developer

GitHub: [@vankudregoutam](https://github.com/vankudregoutam)

---

# ⭐ If You Find This Useful

If this project helped you understand OAuth 2.0 and Spring Security, consider giving the repository a ⭐.

**Repository:**
https://github.com/vankudregoutam/Spring-Boot-OAuth2-Impl
