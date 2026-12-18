
import { useState, useEffect } from "react";
import {
  Search, Menu, Play, Film, Home,
  TrendingUp, Star, X, Calendar, Info
} from "lucide-react";
import "./App.css";

const movies = [
  {
    title: "Interstellar",
    genre: "Sci-Fi",
    year: "2014",
    rating: "8.7",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description: "A team of explorers travels beyond this galaxy to discover a new home for humanity.",
    featured: true
  },
  {
    title: "Inception",
    genre: "Thriller",
    year: "2010",
    rating: "8.8",
    image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    description: "A skilled thief enters people's dreams to steal valuable secrets.",
    featured: true
  },
  {
    title: "Dune: Part Two",
    genre: "Sci-Fi",
    year: "2024",
    rating: "8.5",
    image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    description: "Paul Atreides joins the Fremen on an epic journey across Arrakis.",
    featured: true
  },
  {
    title: "The Batman",
    genre: "Action",
    year: "2022",
    rating: "7.8",
    image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    description: "Batman investigates corruption and a mysterious criminal in Gotham City."
  },
  {
    title: "Joker",
    genre: "Drama",
    year: "2019",
    rating: "8.4",
    image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    description: "A character study of a troubled comedian in Gotham City."
  },
  {
    title: "Avatar",
    genre: "Fantasy",
    year: "2009",
    rating: "7.9",
    image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    description: "A former marine discovers the extraordinary world of Pandora."
  },
  {
    title: "Avengers: Endgame",
    genre: "Action",
    year: "2019",
    rating: "8.4",
    image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    description: "The Avengers unite for a final mission to restore the universe."
  },
  {
    title: "Spider-Man: No Way Home",
    genre: "Action",
    year: "2021",
    rating: "8.2",
    image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    description: "Peter Parker faces unexpected challenges when the multiverse opens."
  },
  {
    title: "Oppenheimer",
    genre: "Drama",
    year: "2023",
    rating: "8.3",
    image: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    description: "The story of scientist J. Robert Oppenheimer and the Manhattan Project."
  },
  {
    title: "The Dark Knight",
    genre: "Action",
    year: "2008",
    rating: "9.0",
    image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description: "Batman faces a dangerous criminal mastermind in Gotham City."
  },
  {
    title: "Avengers: Infinity War",
    genre: "Action",
    year: "2018",
    rating: "8.4",
    image: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
    description: "The Avengers battle to stop a powerful threat to the universe."
  },
  {
    title: "Doctor Strange",
    genre: "Fantasy",
    year: "2016",
    rating: "7.5",
    image: "https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg",
    description: "A surgeon discovers the mystical arts and a hidden universe."
  },
  {
    title: "The Matrix",
    genre: "Sci-Fi",
    year: "1999",
    rating: "8.7",
    image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    description: "A computer programmer discovers the truth about reality."
  },
  {
    title: "The Martian",
    genre: "Sci-Fi",
    year: "2015",
    rating: "8.0",
    image: "https://image.tmdb.org/t/p/w500/5aGhaIHYuQbqlHWvWYqMCnj40y2.jpg",
    description: "An astronaut must survive alone on Mars after being left behind."
  },
  {
    title: "John Wick",
    genre: "Action",
    year: "2014",
    rating: "7.4",
    image: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    description: "A retired hitman returns to a dangerous world from his past."
  },
  {
    title: "Titanic",
    genre: "Drama",
    year: "1997",
    rating: "7.9",
    image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    description: "A romantic drama unfolds aboard the legendary ocean liner."
  },
  {
    title: "The Conjuring",
    genre: "Horror",
    year: "2013",
    rating: "7.5",
    image: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    description: "Paranormal investigators explore a mysterious family haunting."
  },
  {
    title: "A Quiet Place",
    genre: "Horror",
    year: "2018",
    rating: "7.5",
    image: "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
    description: "A family tries to survive in a world where sound brings danger."
  },
  {
    title: "Coco",
    genre: "Animation",
    year: "2017",
    rating: "8.4",
    image: "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
    description: "A young musician discovers the meaning of family and music."
  },
  {
    title: "Inside Out",
    genre: "Animation",
    year: "2015",
    rating: "8.1",
    image: "https://image.tmdb.org/t/p/w500/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg",
    description: "A young girl's emotions navigate the challenges of growing up."
  },
  {
    title: "Your Name",
    genre: "Animation",
    year: "2016",
    rating: "8.4",
    image: "https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg",
    description: "Two teenagers mysteriously begin switching bodies across distances."
  },
  {
    title: "The Super Mario Bros. Movie",
    genre: "Animation",
    year: "2023",
    rating: "7.0",
    image: "https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg",
    description: "Mario and Luigi embark on an adventure in a colorful world."
  },
  {
    title: "Guardians of the Galaxy",
    genre: "Sci-Fi",
    year: "2014",
    rating: "8.0",
    image: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",
    description: "A group of unlikely heroes joins forces to protect the galaxy."
  },
  {
    title: "Iron Man",
    genre: "Action",
    year: "2008",
    rating: "7.9",
    image: "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg",
    description: "A brilliant inventor builds an advanced suit and becomes a hero."
  }
];

const categories = [
  "All",
  "Action",
  "Sci-Fi",
  "Thriller",
  "Drama",
  "Fantasy",
  "Horror",
  "Animation"
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedMovie(null);
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || movie.genre === category;

    return matchesSearch && matchesCategory;
  });

  const displayedMovies = filteredMovies.slice(0, visibleCount);

  const handleSearch = (value) => {
    setSearch(value);
    setVisibleCount(9);
  };

  const handleCategory = (value) => {
    setCategory(value);
    setVisibleCount(9);
  };

  const openTrailer = () => {
    if (!selectedMovie) return;

    const url =
      "https://www.google.com/search?q=" +
      encodeURIComponent(selectedMovie.title + " official trailer");

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="app">

      <nav className="navbar glass">
        <a
          className="logo"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
        >
          <Film /> NOVA<span>CINEMA</span>
        </a>

        <div className="nav-links">
          <a href="#home" onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}>
            <Home size={17} /> Home
          </a>

          <a href="#trending" onClick={(e) => {
            e.preventDefault();
            scrollToSection("trending");
          }}>
            <TrendingUp size={17} /> Trending
          </a>

          <a href="#movies" onClick={(e) => {
            e.preventDefault();
            scrollToSection("movies");
          }}>
            <Film size={17} /> Movies
          </a>
        </div>

        <div className="nav-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") scrollToSection("movies");
            }}
          />

          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() => handleSearch("")}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <button
          type="button"
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        {menuOpen && (
          <div className="mobile-menu">
            <button onClick={() => scrollToSection("home")}>
              <Home size={17} /> Home
            </button>
            <button onClick={() => scrollToSection("trending")}>
              <TrendingUp size={17} /> Trending
            </button>
            <button onClick={() => scrollToSection("movies")}>
              <Film size={17} /> Movies
            </button>
          </div>
        )}
      </nav>

      <main>

        <section className="hero" id="home">
          <div className="hero-content">
            <span className="tag">YOUR CINEMATIC UNIVERSE</span>

            <h1>
              Discover Your Next
              <span> Adventure.</span>
            </h1>

            <p>
              Explore movies, discover cinematic masterpieces,
              and find your next favourite film.
            </p>

            <button
              type="button"
              className="explore-btn"
              onClick={() => scrollToSection("movies")}
            >
              <Play size={18} fill="currentColor" />
              Explore Movies
            </button>
          </div>

          <div className="hero-glow"></div>
        </section>

        <section className="movie-section" id="trending">
          <div className="section-heading">
            <div>
              <span className="tag">POPULAR COLLECTION</span>
              <h2>Trending Movies</h2>
            </div>
            <TrendingUp color="#a78bfa" />
          </div>

          <div className="trending-row">
            {movies.filter(movie => movie.featured).map(movie => (
              <button
                type="button"
                className="trending-card"
                key={movie.title}
                onClick={() => setSelectedMovie(movie)}
              >
                <img src={movie.image} alt={movie.title} />
                <div className="trending-overlay">
                  <span>FEATURED</span>
                  <h3>{movie.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="movie-section" id="movies">
          <div className="section-heading">
            <div>
              <span className="tag">EXPLORE COLLECTION</span>
              <h2>Explore Movies</h2>
            </div>

            <span className="movie-count">
              {filteredMovies.length} Movies
            </span>
          </div>

          <div className="category-list">
            {categories.map(item => (
              <button
                type="button"
                key={item}
                className={category === item ? "category active" : "category"}
                onClick={() => handleCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="movie-grid">
            {displayedMovies.map(movie => (
              <article className="movie-card glass" key={movie.title}>
                <div className="poster">
                  <img src={movie.image} alt={movie.title} />

                  <span className="rating">
                    <Star size={13} fill="currentColor" />
                    {movie.rating}
                  </span>

                  <button
                    type="button"
                    className="poster-overlay"
                    onClick={() => setSelectedMovie(movie)}
                    aria-label={`View ${movie.title} details`}
                  >
                    <Info size={30} />
                    <span>View Details</span>
                  </button>
                </div>

                <div className="movie-info">
                  <h3>{movie.title}</h3>
                  <p>{movie.genre} <span>•</span> {movie.year}</p>
                </div>
              </article>
            ))}

            {filteredMovies.length === 0 && (
              <p className="empty">
                No movies found. Try another search.
              </p>
            )}
          </div>

          {filteredMovies.length > visibleCount && (
            <div className="load-more-container">
              <button
                type="button"
                className="explore-btn load-more"
                onClick={() => setVisibleCount(count => count + 9)}
              >
                Load More Movies
              </button>
            </div>
          )}

          {visibleCount > 9 && filteredMovies.length > 0 && (
            <div className="load-more-container">
              <button
                type="button"
                className="show-less-btn"
                onClick={() => {
                  setVisibleCount(9);
                  scrollToSection("movies");
                }}
              >
                Show Less
              </button>
            </div>
          )}
        </section>
      </main>

      {selectedMovie && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedMovie(null)}
        >
          <div
            className="movie-modal glass"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              className="close-btn"
              onClick={() => setSelectedMovie(null)}
              aria-label="Close modal"
            >
              <X />
            </button>

            <img
              className="modal-poster"
              src={selectedMovie.image}
              alt={selectedMovie.title}
            />

            <div className="modal-content">
              <span className="tag">MOVIE DETAILS</span>

              <h2>{selectedMovie.title}</h2>

              <div className="modal-meta">
                <span>
                  <Calendar size={15} />
                  {selectedMovie.year}
                </span>

                <span>
                  <Star size={15} />
                  {selectedMovie.rating}
                </span>

                <span>{selectedMovie.genre}</span>
              </div>

              <p>{selectedMovie.description}</p>

              <button
                type="button"
                className="explore-btn"
                onClick={openTrailer}
              >
                <Play size={17} />
                Find Official Trailer
              </button>
            </div>
          </div>
        </div>
      )}

      <footer>
        <h3>NOVA CINEMA</h3>
        <p>Discover cinema. Explore stories.</p>
        <small>
          Movie information and posters are for discovery purposes.
        </small>
      </footer>
    </div>
  );
}

export default App;
