
const api_key = 'f2a13017';
// const searchBtn = document.getElementById('search-btn');
const moviesContainer = document.querySelector('.movie-display-container')
let moviesData = []
const watchList=[]
document.addEventListener('click', (e) => {
    if (e.target.dataset.addMovie) {
        AddMoviesToWatchlist(e.target.dataset.addMovie)
    }
    else if (e.target.id === 'search-btn') {
        searchMovies()
    }
})
 
function AddMoviesToWatchlist(movieId) {
    const movieToAdd = moviesData.find((item) => item.imdbID === movieId)
    const watchList = JSON.parse(localStorage.getItem('watchList')) || [];
    const alreadyExistedData = watchList.some(movie => movie.imdbID === movieId);
    if (!alreadyExistedData) {
        watchList.unshift(movieToAdd)
        localStorage.setItem('watchList',JSON.stringify(watchList))
    }

    
}
async function fetchMOviesInBatches(movies, batchSize = 5) {
    const results = []
    for (let i = 0; i < movies.length; i += batchSize){
        const batch = movies.slice(i, i + batchSize)
        const batchPromises = batch.map(async(movie) => {
             const movieId = movie.imdbID
            const res = await fetch(`http://www.omdbapi.com/?apikey=${api_key}&i=${movieId}&page=3`)
            const data = await res.json()
            return data;
        })
        const batchData = await Promise.all(batchPromises);
        results.push(...batchData)
       

    } 
     return results;
}
async function searchMovies() {
     const userInput = document.getElementById('search-movie').value;
    if (userInput === '') {
        moviesContainer.innerHTML = 'Please Enter the Movie Name First';
        return;
    }
    else {
        moviesContainer.innerHTML='<p>Searching Relevent Movies...</p>'
    }
    
    const res = await fetch(`http://www.omdbapi.com/?apikey=${api_key}&s=${userInput}&plot=full`)
    const data = await res.json()
    const movies = data.Search;
    if (!movies) {
        moviesContainer.innerHTML = '<p>oops! No Relevent Movies in our database...</p>'
        return
    }
    moviesData = await fetchMOviesInBatches(movies, 5);
    renderMovies(moviesData)
    
    
  
}
export function renderMovies(moviesData) {
    const moviesHTml = moviesData.map((movieData) => {
        const posterURL = movieData.Poster === 'N/A' ? 'imgs/no_poster.png' : movieData.Poster;
        const rating = movieData.imdbRating == 'N/A' ? '0' : movieData.imdbRating;
        const time = movieData.Runtime === 'N/A' ? '...' : movieData.Runtime;
        const plotText = movieData.Plot === 'N/A' ? 'a fun movie':movieData.Plot
           return ` <div class="movie-box">
                <img src="${posterURL}" alt="movie-poster" onerror='this.src="imgs/no_poster.png"' >
                <div class="movie-details">
                    <div class="title">
                        <h2>${movieData.Title} </h2>
                         <p>⭐${rating}</p>
                    </div>
                    <div class="desc">
                      <p class="time">${time}</p>
                      <p class="type">${movieData.Genre}</p>
                      <p class="add-movie"><i class="fa-solid fa-plus" id="add-icon" data-add-movie=${movieData.imdbID} ></i>Watchlist</p>
                    </div>
                       <p class="text">${plotText}</p> 
                   
                </div>
                 
             </div>`
     }).join('')
   
    moviesContainer.innerHTML = moviesHTml;
    
}

