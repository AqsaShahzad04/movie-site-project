import { renderMovies } from "./index.js";

const moviesContainer = document.querySelector('.movie-display-container')
let watchList = JSON.parse(localStorage.getItem('watchList')); 

document.addEventListener('click', (e) => {
    if (e.target.dataset.removeId) {
        removeMovieFromWatchList(e.target.dataset.removeId)
    }     
})

function removeMovieFromWatchList(movieId) {
    let currentWatchList = JSON.parse(localStorage.getItem('watchList')); // Changed variable name to avoid conflict
    const removeToBe = currentWatchList.indexOf(currentWatchList.find((movie) => movie.imdbID === movieId));
    currentWatchList.splice(removeToBe,1)
    localStorage.setItem('watchList', JSON.stringify(currentWatchList))
    watchList = currentWatchList; 
    renderWatchList(currentWatchList) 
}

function renderWatchList(watchList) {
    if (watchList.length>0) {
        renderMovies(watchList)
        
        // Add small delay to ensure DOM is updated
        setTimeout(() => {
            const btns = document.querySelectorAll('.add-movie');
            btns.forEach((btn, index) => {
                const movieId = watchList[index].imdbID;
                console.log(movieId);
                btn.dataset.removeId = movieId
                btn.innerHTML = `<i class="fa-solid fa-minus remove" data-remove-id="${movieId}"></i>Remove`;             
            })
        }, 50);
    } else {
        moviesContainer.innerHTML =`<div class="starter">
            <p >Your Watchlist is looking little empty</p>
            <p>
            <a href="index.html"><i class="fa-solid fa-plus" id="add-icon"></i></a>
            lets add some movies
            </p>     
            </div> ` ; 
    }   
}

renderWatchList(watchList)