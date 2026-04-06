const movies = [
  {
    title: "Titanic",
    year: 1997,
    genre: ["Romance", "Drama"],
    poster: "images/titanic.jpg",
    desc: "Câu chuyện tình yêu bi thương trên con tàu Titanic.",
    director: "James Cameron",
    actors: "Leonardo DiCaprio, Kate Winslet"
  },
  {
    title: "Avengers",
    year: 2012,
    genre: ["Action", "Sci-Fi"],
    poster: "images/avengers.jpg",
    desc: "Biệt đội siêu anh hùng bảo vệ Trái Đất.",
    director: "Joss Whedon",
    actors: "Robert Downey Jr., Chris Evans"
  },
  {
    title: "Transformers",
    year: 2007,
    genre: ["Action", "Sci-Fi"],
    poster: "images/transformers.jpg",
    desc: "Cuộc chiến giữa các robot ngoài hành tinh.",
    director: "Michael Bay",
    actors: "Shia LaBeouf, Megan Fox"
  }
];

const movieList = document.getElementById("movieList");
const genreFilters = document.getElementById("genreFilters");
const searchInput = document.getElementById("searchInput");

let selectedGenres = [];
let searchText = "";

/* RENDER */
function renderMovies(data){
  movieList.innerHTML = "";
  data.forEach(movie=>{
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${movie.poster}">
      <h4>${movie.title}</h4>
      <p>${movie.year}</p>
    `;
    div.onclick = ()=>openModal(movie);
    movieList.appendChild(div);
  });
}

/* FILTER */
function filterMovies(){
  let result = movies.filter(m=>{
    let matchGenre = selectedGenres.length === 0 || 
      selectedGenres.some(g => m.genre.includes(g));

    let matchSearch = m.title.toLowerCase().includes(searchText);

    return matchGenre && matchSearch;
  });

  renderMovies(result);
}

/* GENRE */
function initGenres(){
  let genres = new Set();
  movies.forEach(m=> m.genre.forEach(g=>genres.add(g)));

  genres.forEach(g=>{
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.value = g;

    cb.onchange = ()=>{
      if(cb.checked) selectedGenres.push(g);
      else selectedGenres = selectedGenres.filter(x=>x!==g);
      filterMovies();
    };

    genreFilters.append(cb, document.createTextNode(g), document.createElement("br"));
  });
}

/* DEBOUNCE */
function debounce(fn, delay){
  let timeout;
  return (...args)=>{
    clearTimeout(timeout);
    timeout = setTimeout(()=>fn(...args), delay);
  }
}

searchInput.addEventListener("input",
  debounce((e)=>{
    searchText = e.target.value.toLowerCase();
    filterMovies();
  }, 400)
);

/* MODAL */
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");

function openModal(movie){
  modal.classList.remove("hidden");

  modalBody.innerHTML = `
    <h2>${movie.title} (${movie.year})</h2>
    <img src="${movie.poster}">
    <p><b>Thể loại:</b> ${movie.genre.join(", ")}</p>
    <p><b>Đạo diễn:</b> ${movie.director}</p>
    <p><b>Diễn viên:</b> ${movie.actors}</p>
    <p><b>Nội dung:</b> ${movie.desc}</p>
  `;
}

document.getElementById("closeModal").onclick = ()=>{
  modal.classList.add("hidden");
}

/* DARK MODE */
const toggle = document.getElementById("darkToggle");

if(localStorage.getItem("dark")){
  document.body.classList.add("dark");
  toggle.checked = true;
}

toggle.onchange = ()=>{
  document.body.classList.toggle("dark");
  localStorage.setItem("dark", toggle.checked);
}

/* INIT */
initGenres();
renderMovies(movies);