# Movie Recommender App

## Overview
The **Movie Recommender App** allows users to search movies using The Movie Database (TMDB) API, browse results, and save their favorites. Users can also add personal notes to their saved movies and remove them when no longer needed. The app demonstrates modern JavaScript practices including **API integration, asynchronous functions, modular code organization, and localStorage persistence**.

---

## Features
- **Search Movies** by title using TMDB API (GET request).
- **Display Movie Results** as interactive cards (poster, title, rating, release date).
- **Add to Favorites** (simulates POST).
- **Update Favorites** with personal notes (simulates PUT/PATCH).
- **Remove from Favorites** (simulates DELETE).
- **Persistence** via localStorage - favorites remain after page refresh.
- **Async/Await** used for clean API calls.
- **Organized into Modules** (`api.js`, `ui.js`, `script.js`).

---

## Technologies Used
- HTML5, CSS3
- JavaScript (ES6+)
- The Movie Database (TMDB) API
- LocalStorage for persistence

---

## How to Run
1. Clone this repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/movie-recommender-app.git  
2. 
   ```
   cd movie-recommender-app
3. Open `index.html` in your browser.
4. Enter a movie title in the search bar and explore the results.

## File Structure
```
modules
   api.js               # Handles API fetch calls
   ui.js                # UI rendering and favorites logic
index.css               # Styling
index.html              # Main HTML structure
script.js               # Entry point, event listeners
README.md               # Project documentation
