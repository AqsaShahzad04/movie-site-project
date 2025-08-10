import { renderMovies } from "./index.js";
const moviesContainer = document.querySelector('.movie-display-container')
const watchList = JSON.parse(localStorage.getItem('watchList'));
document.addEventListener('click', (e) => {
    if (e.target.dataset.removeId) {
        removeMovieFromWatchList(e.target.dataset.removeId)
    }
    
})
function removeMovieFromWatchList(movieId) {
    const watchList = JSON.parse(localStorage.getItem('watchList'));
    const removeToBe = watchList.indexOf(watchList.find((movie) => movie.imdbID === movieId));
    watchList.splice(removeToBe,1)
    localStorage.setItem('watchList', JSON.stringify(watchList))
    renderWatchList(watchList)
}




function renderWatchList(watchList) {
 if (watchList.length>0) {
    renderMovies(watchList)
    const btns = document.querySelectorAll('.add-movie');
    btns.forEach((btn, index) => {
        const movieId = watchList[index].imdbID;
        console.log(movieId);
        btn.dataset.removeId = movieId
        btn.innerHTML = `<i class="fa-solid fa-minus remove" data-remove-id="${movieId}"></i>Remove`;
        
    })
   
 }   
}

renderWatchList(watchList)
