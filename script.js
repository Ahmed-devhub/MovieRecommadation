import {movieTitle} from "./modules/api.js"
import { movieCard } from "./modules/ui.js";


document.getElementById("searchButton").addEventListener("click", async()=>{
    const input = document.getElementById("searchMovie");

    if (!input.value.trim()) {
        input.focus();
        input.reportValidity();
        return;
    }
    const movies = await movieTitle();
    if (movies && movies.length > 0) {
        movieCard(movies);
    }
    else if (!movies || movies.length === 0){
        document.getElementById("movieCards").innerHTML = "<p>No results found.</p>";
        return;
    }           
})
