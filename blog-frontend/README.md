# Blog Application

A full-stack blogging platform built with **Java Spring Boot** (backend), **React** (frontend), and **MySQL** database.

## Features

### Authentication
- User registration with username, email, and password
- Secure login with JWT token-based authentication
- Protected routes for authenticated users

### Posts Management
- Create new blog posts with title, content, and optional image URL
- View all posts on the home page with pagination
- View individual post details with comments
- Edit and delete your own posts
- View posts by specific users

### Comments System
- Add comments to any post
- Delete your own comments
- Real-time comment count updates

### User Features
- View all posts by a specific user
- Dashboard to manage your own posts

## Tech Stack

### Backend
- **Java 17** with Spring Boot 3.2
- **Spring Security** for authentication
- **Spring Data JPA** for database operations
- **JWT** for stateless authentication
- **MySQL** database
- **Lombok** for reducing boilerplate code

### Frontend
- **React 18** with React Router
- **Bootstrap 5** for responsive UI
- **Bootstrap Icons** for icons
- **Context API** for state management

## Project Structure

```
blog-backend/
├── src/main/java/com/blog/
│   ├── config/           # Security & JWT configuration
│   ├── controller/      # REST API endpoints
│   ├── dto/             # Data transfer objects
│   ├── entity/          # JPA entities
│   ├── repository/      # Data access layer
│   └── service/         # Business logic
├── pom.xml
└── application.properties

blog-frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/      # Reusable components
│   ├── context/         # Auth context
│   ├── pages/           # Page components
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Setup & Installation

### Prerequisites
- Java 17 or higher
- Node.js and npm
- MySQL Server (or use the built-in database)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd blog-backend
   ```

2. Update `src/main/resources/application.properties` with your MySQL credentials:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/blog_db
   spring.datasource.username=root
   spring.datasource.password=your_password
   ```

3. Build and run the application:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

   The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd blog-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The frontend will start on `http://localhost:3000`

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |

### Posts
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts` | Get all posts (paginated) |
| GET | `/api/posts/{id}` | Get post by ID |
| POST | `/api/posts` | Create a new post |
| PUT | `/api/posts/{id}` | Update a post |
| DELETE | `/api/posts/{id}` | Delete a post |
| GET | `/api/posts/user/{userId}` | Get posts by user |

### Comments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/comments/post/{postId}` | Get comments for a post |
| POST | `/api/comments/post/{postId}` | Add comment to post |
| DELETE | `/api/comments/{id}` | Delete a comment |

## Usage

1. Open the application in your browser at `http://localhost:3000`
2. Register a new account or login if you already have one
3. Create a new post using the "Create Post" button
4. View all posts on the home page
5. Click on any post to view details and add comments
6. Edit or delete your own posts from the post detail page
7. View all your posts in the "My Posts" section

## Database Schema

### Users Table
- id (PK)
- username (unique)
- email (unique)
- password (encrypted)
- bio

### Posts Table
- id (PK)
- title
- content (TEXT)
- image_url
- created_at
- updated_at
- user_id (FK)

### Comments Table
- id (PK)
- content (TEXT)
- created_at
- post_id (FK)
- user_id (FK)

## Screenshots

### Home Page
- Displays latest posts with title, excerpt, author, and comment count
- Pagination for loading more posts
- Responsive design with Bootstrap

### Post Detail Page
- Full post content
- Post metadata (author, date)
- Edit/Delete buttons for post author
- Comment section
- Add comment form (for logged-in users)

### Create/Edit Post
- Title input field
- Optional image URL input
- Content textarea
- Submit button

### Authentication
- Clean login and registration forms
- Error handling for invalid credentials
- Form validation

## License

This project is for educational purposes.