# Mini URL Shortener

A simple full stack URL shortener assignment built with React, Express, and MongoDB Atlas.

## Tech Stack

- React with Vite
- Axios
- Modern CSS
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

## Why This Stack

React and Vite keep the frontend fast and simple for a single-page application. Express provides a lightweight backend API, while MongoDB Atlas and Mongoose make it easy to persist URL records without adding unnecessary infrastructure.

## Features

- Shorten a valid long URL
- Generate a unique 6-character alphanumeric short code
- Store original URL, short code, and creation date in MongoDB
- Redirect short URLs with HTTP 302
- Validate empty, missing, and invalid URLs
- Return meaningful backend errors with proper status codes
- Show friendly frontend error messages
- Loading state during API requests
- Save and display the last 5 shortened URLs in localStorage
- Responsive modern UI

## Installation

### Server Setup

```bash
cd server
npm install
```

Create a `.env` file from `.env.example`:

```bash
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
BASE_URL=http://localhost:5000
```

Run the backend:

```bash
npm run server
```

### Client Setup

```bash
cd client
npm install
```

Create a `.env` file from `.env.example`:

```bash
VITE_API_URL=http://localhost:5000
```

Run the frontend:

```bash
npm run dev
```

## MongoDB Setup

1. Create a MongoDB Atlas account.
2. Create a cluster.
3. Create a database user.
4. Add your IP address to Network Access.
5. Copy the connection string.
6. Paste it into `server/.env` as `MONGODB_URI`.

Mongoose automatically creates the URL collection when the first URL is saved.

## API Endpoints

### POST `/api/shorten`

Creates a short URL.

Request:

```json
{
  "url": "https://example.com"
}
```

Success response:

```json
{
  "success": true,
  "shortCode": "abc123",
  "shortUrl": "http://localhost:5000/abc123"
}
```

Validation error response:

```json
{
  "success": false,
  "message": "Please enter a valid URL starting with http:// or https://."
}
```

### GET `/:code`

Redirects to the original URL if the short code exists.

If the code is not found:

```json
{
  "success": false,
  "message": "Short URL not found."
}
```

## Project Structure

```text
server/
  src/
    config/          MongoDB connection
    controllers/     API and redirect logic
    middleware/      Error handling middleware
    models/          Mongoose URL model
    routes/          Express route definitions
    utils/           Short code generation and URL validation
  server.js          Server entry point

client/
  src/
    api/             Axios API calls
    components/      Reusable UI components
    pages/           Page-level React component
    styles/          CSS styles
    App.jsx          App component
    main.jsx         React entry point
```

## What I'd Do With Another 4 Hours

- Add QR codes for each short URL
- Add expiring links
- Build a dashboard for managing generated links
- Add better analytics for link usage
