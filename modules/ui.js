
export async function movieCard(movies){
    let container = document.getElementById("movieCards")
    let favoriteContainer = document.getElementById("favoriteMovie")

    container.innerHTML = "<h1>Search Movies Collection</h1>"
    favoriteContainer.innerHTML = localStorage.getItem("favorites") || "<h1>Favorite Movies Collection</h1>"

    favoriteContainer.querySelectorAll("button").forEach(button => {
    if (button.textContent === "Remove from Favorite") {
        button.addEventListener("click", (e) => {
            e.target.parentElement.remove()
            console.log("Successfully Remove from Favorite")
            localStorage.setItem("favorites", favoriteContainer.innerHTML)
        })
    }
    })
    movies.forEach(movie => {
        let card = document.createElement("div")
        card.classList.add("movie-card")
        card.innerHTML = `
            <br/>
            <img src="https://image.tmdb.org/t/p/w200${movie.poster_path}" alt="{movie.title} Poster"> <br>
            <h2>${movie.title}</h2>
            <p><strong>Rate:</strong> ${movie.vote_average}</p>
            <p><strong>Release Date:</strong> ${movie.release_date}</p>
            <button class = "add-bttn">Add to Favorite</button>
            `
        container.append(card)
        card.querySelector(".add-bttn").addEventListener("click",()=>{
            let favCard = card.cloneNode(true)
            let addNotes = document.createElement("input")
            addNotes.type = "text"
            addNotes.placeholder = "Notes"
            let br1 = document.createElement("br")
            let br2 = document.createElement("br")
            favCard.append(addNotes, br1, br2)
            favoriteContainer.append(favCard)
            favCard.querySelector(".add-bttn").remove()
            let removeButton = document.createElement("button")
            removeButton.textContent = "Remove from Favorite"
            removeButton.addEventListener("click",()=>{
                favCard.remove()
                console.log("Successfully Remove from Favorite")
                localStorage.setItem("favorites", favoriteContainer.innerHTML)
            })
            favCard.append(removeButton)
            favoriteContainer.append(favCard)
            console.log("Successfully Added to Favorite")
            localStorage.setItem("favorites", favoriteContainer.innerHTML)
        });
    });
}
