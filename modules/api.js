
export async function movieTitle(){
    let movieName = document.getElementById("searchMovie").value
    let request = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=e21f09d96c1b8160bc0de2dcaa021dc8&query=${movieName}`)
    let response = await request.json();
    return response.results;
}

