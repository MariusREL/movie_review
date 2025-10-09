# Movie Review API{

"title": "Movie Review API",

A RESTful API for managing movies and their reviews, built for Fjellfilm."description": "A RESTful API for managing movies and their reviews, built for Fjellfilm.",

"technology": [

## 🎬 Technology Stack"Node.js",

"Express.js",

- Node.js"Microsoft SQL Server",

- Express.js"Sequelize ORM",

- Microsoft SQL Server"dotenv for environment variables",

- Sequelize ORM"Postman for testing"

- dotenv for environment variables],

- Postman for testing"installation": [

"git clone <your-repo-url>",

## 📦 Installation"cd movie_review",

"npm install",

1. **Clone the repository:**"Create a .env file in the root directory with DB_SERVER, DB_NAME, DB_USER, DB_PASSWORD, DB_PORT, PORT",

   ````bash"node src/server.js"

   git clone <your-repo-url>],

   cd movie_review"server_url": "http://localhost:3000",

   ```"dependencies": [
   ````

{"package": "express", "version": "^4.18.2", "purpose": "Web framework for REST API"},

2. **Install dependencies:**{"package": "mssql", "version": "^10.0.1", "purpose": "Microsoft SQL Server client"},

   ````bash{"package": "sequelize", "version": "^6.35.0", "purpose": "ORM for database operations"},

   npm install{"package": "tedious", "version": "^16.6.1", "purpose": "TDS protocol driver (required by mssql)"},

   ```{"package": "dotenv", "version": "^16.3.1", "purpose": "Load environment variables"}
   ````

],

3. **Create a `.env` file in the root directory:**"database_schema": {

   ````env"movies": {

   DB_SERVER=localhost"id": "INT, PRIMARY KEY, IDENTITY",

   DB_NAME=your_database_name"title": "NVARCHAR(255), NOT NULL",

   DB_USER=sa"director": "NVARCHAR(255), NOT NULL",

   DB_PASSWORD=your_password"releaseYear": "INT, NOT NULL, 1888-2100",

   DB_PORT=1433"genre": "NVARCHAR(255), NOT NULL",

   PORT=3000"createdAt": "DATETIME2, NOT NULL",

   ```"updatedAt": "DATETIME2, NOT NULL"
   ````

},

4. **Start the server:**"reviews": {

   ````bash"id": "INT, PRIMARY KEY, IDENTITY",

   node src/server.js"movieId": "INT, FOREIGN KEY → Movies(id)",

   ```"reviewAuthor": "NVARCHAR(255), NOT NULL",
   ````

"reviewText": "NVARCHAR(MAX), NOT NULL, 10-2000 chars",

The server will run on `http://localhost:3000`"rating": "INT, NOT NULL, 1-5",

"createdAt": "DATETIME2, NOT NULL",

## 📚 Dependencies"updatedAt": "DATETIME2, NOT NULL"

},

| Package | Version | Purpose |"relationship": "One Movie can have many Reviews (CASCADE DELETE)"

|---------|---------|---------|},

| express | ^4.18.2 | Web framework for REST API |"api_endpoints": {

| mssql | ^10.0.1 | Microsoft SQL Server client |"movies": [

| sequelize | ^6.35.0 | ORM for database operations |{"method": "GET", "endpoint": "/movies", "description": "Get all movies"},

| tedious | ^16.6.1 | TDS protocol driver (required by mssql) |{"method": "GET", "endpoint": "/movies/:id", "description": "Get single movie by ID"},

| dotenv | ^16.3.1 | Load environment variables |{"method": "POST", "endpoint": "/movies", "description": "Create a new movie"},

{"method": "PUT", "endpoint": "/movies/:id", "description": "Update a movie"}

## 🗄️ Database Schema],

"reviews": [

### Movies Table{"method": "POST", "endpoint": "/movies/:id/reviews", "description": "Add a review to a movie"},

{"method": "GET", "endpoint": "/movies/:id/reviews", "description": "Get all reviews for a movie"}

| Column | Type | Constraints |]

|--------|------|-------------|},

| id | INT | PRIMARY KEY, IDENTITY |"status_codes": [

| title | NVARCHAR(255) | NOT NULL |{"code": 200, "meaning": "OK", "usage": "Successful GET/PUT request"},

| director | NVARCHAR(255) | NOT NULL |{"code": 201, "meaning": "Created", "usage": "Successful POST (resource created)"},

| releaseYear | INT | NOT NULL, 1888-2100 |{"code": 400, "meaning": "Bad Request", "usage": "Validation error, missing/invalid fields"},

| genre | NVARCHAR(255) | NOT NULL |{"code": 404, "meaning": "Not Found", "usage": "Resource doesn't exist"},

| createdAt | DATETIME2 | NOT NULL |{"code": 500, "meaning": "Internal Server Error", "usage": "Unexpected server error"}

| updatedAt | DATETIME2 | NOT NULL |],

"validation_rules": {

### Reviews Table"movies": {

"title": "Required, string",

| Column | Type | Constraints |"director": "Required, string",

|--------|------|-------------|"releaseYear": "Required, integer, 1888-2100",

| id | INT | PRIMARY KEY, IDENTITY |"genre": "Required, string"

| movieId | INT | FOREIGN KEY → Movies(id) |},

| reviewAuthor | NVARCHAR(255) | NOT NULL |"reviews": {

| reviewText | NVARCHAR(MAX) | NOT NULL, 10-2000 chars |"reviewAuthor": "Required, string",

| rating | INT | NOT NULL, 1-5 |"reviewText": "Required, 10-2000 characters",

| createdAt | DATETIME2 | NOT NULL |"rating": "Required, integer, 1-5",

| updatedAt | DATETIME2 | NOT NULL |"movieId": "Must reference existing movie (foreign key)"

}

**Relationship:** One Movie can have many Reviews (CASCADE DELETE)},

"testing": {

## 🚀 API Endpoints"tool": "Postman",

"collection": "Movie_Review_API.postman_collection.json",

### Movies"test_sequence": [

"Create movies - POST /movies",

| Method | Endpoint | Description |"Get all movies - GET /movies",

|--------|----------|-------------|"Get single movie - GET /movies/1",

| GET | `/movies` | Get all movies |"Create reviews - POST /movies/1/reviews",

| GET | `/movies/:id` | Get single movie by ID |"Get reviews - GET /movies/1/reviews",

| POST | `/movies` | Create a new movie |"Update movie - PUT /movies/1",

| PUT | `/movies/:id` | Update a movie |"Test error handling - Try invalid requests"

],

### Reviews"example_cases": [

"Create movie with all fields → 201 Created",

| Method | Endpoint | Description |"Create movie without title → 400 Bad Request",

|--------|----------|-------------|"Get non-existent movie → 404 Not Found",

| POST | `/movies/:id/reviews` | Add a review to a movie |"Add review with rating 1-5 → 201 Created",

| GET | `/movies/:id/reviews` | Get all reviews for a movie |"Add review with rating 10 → 400 Bad Request",

"Review for non-existent movie → 404 Not Found"

## 📊 Status Codes]

},

| Code | Meaning | Usage |"file_structure": [

|------|---------|-------|"movie_review/",

| 200 | OK | Successful GET/PUT request |"├── .env",

| 201 | Created | Successful POST (resource created) |"├── .gitignore",

| 400 | Bad Request | Validation error, missing/invalid fields |"├── database.js",

| 404 | Not Found | Resource doesn't exist |"├── package.json",

| 500 | Internal Server Error | Unexpected server error |"├── README.md",

"├── Movie_Review_API.postman_collection.json",

## ✅ Validation Rules"└── src/",

" ├── main.js",

### Movies" ├── server.js",

- **title:** Required, string" ├── controllers/",

- **director:** Required, string" │ ├── movieController.js",

- **releaseYear:** Required, integer, 1888-2100" │ └── reviewController.js",

- **genre:** Required, string" ├── models/",

" │ ├── Movie.js",

### Reviews" │ ├── Review.js",

- **reviewAuthor:** Required, string" │ └── index.js",

- **reviewText:** Required, 10-2000 characters" └── routes/",

- **rating:** Required, integer, 1-5" ├── movieRoutes.js",

- **movieId:** Must reference existing movie (foreign key)" └── reviewRoutes.js"

],

## 🧪 Testing"error_handling": {

"format": {

**Tool:** Postman "success": false,

**Collection:** `Movie_Review_API.postman_collection.json`"message": "Error description"

},

### Test Sequence:"common_errors": [

1. Create movies - `POST /movies`{"code": 400, "example": "All fields are required: title, director, releaseYear, genre"},

2. Get all movies - `GET /movies`{"code": 404, "example": "Movie with id 5 not found"},

3. Get single movie - `GET /movies/1`{"code": 500, "example": "Failed to fetch movies"}

4. Create reviews - `POST /movies/1/reviews`]

5. Get reviews - `GET /movies/1/reviews`},

6. Update movie - `PUT /movies/1`"important_notes": [

7. Test error handling - Try invalid requests"All timestamps are in UTC format (ISO 8601)",

"Reviews are sorted by newest first",

### Example Test Cases:"Deleting a movie also deletes all its reviews (CASCADE)",

- ✅ Create movie with all fields → 201 Created"Partial updates are supported (PUT only updates provided fields)",

- ❌ Create movie without title → 400 Bad Request"All text fields use NVARCHAR (supports international characters)"

- ❌ Get non-existent movie → 404 Not Found],

- ✅ Add review with rating 1-5 → 201 Created"author": "Developed for Fjellfilm as part of backend development course.",

- ❌ Add review with rating 10 → 400 Bad Request"assignment": "Movie Review API",

- ❌ Review for non-existent movie → 404 Not Found"duration": "2 days",

"license": "ISC",

## 📁 File Structure"contributing": "This is a school project and not open for contributions."

}

```
movie_review/
├── .env
├── .gitignore
├── database.js
├── package.json
├── README.md
├── Movie_Review_API.postman_collection.json
└── src/
    ├── main.js
    ├── server.js
    ├── controllers/
    │   ├── movieController.js
    │   └── reviewController.js
    ├── models/
    │   ├── Movie.js
    │   ├── Review.js
    │   └── index.js
    └── routes/
        ├── movieRoutes.js
        └── reviewRoutes.js
```

## 🔧 Error Handling

All errors return JSON in this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

### Common Errors:

- **400:** "All fields are required: title, director, releaseYear, genre"
- **404:** "Movie with id 5 not found"
- **500:** "Failed to fetch movies"

## 📝 Important Notes

- All timestamps are in UTC format (ISO 8601)
- Reviews are sorted by newest first
- Deleting a movie also deletes all its reviews (CASCADE)
- Partial updates are supported (PUT only updates provided fields)
- All text fields use NVARCHAR (supports international characters)

## 👨‍💻 Author

Developed for **Fjellfilm** as part of backend development course.

**Assignment:** Movie Review API  
**Duration:** 2 days  
**License:** ISC

## 🤝 Contributing

This is a school project and not open for contributions.
