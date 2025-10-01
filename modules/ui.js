export async function movieCard(movies) {
  let container = document.getElementById("movieCards");
  container.innerHTML = "<h1>Search Movies Collection</h1>";

  movies.forEach(movie => {
    let card = document.createElement("div");
    card.classList.add("movie-card");
    card.innerHTML = `
      <br/>
      <img src="https://image.tmdb.org/t/p/w200${movie.poster_path}" alt="{movie.title} Poster"> <br>
      <h2>${movie.title}</h2>
      <p><strong>Rate:</strong> ${movie.vote_average}</p>
      <p><strong>Release Date:</strong> ${movie.release_date}</p>
      <button class="add-bttn">Add to Favorite</button>
    `;
    container.append(card);
  });
}
