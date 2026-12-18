import { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useGenres } from '../hooks/UseGenre'; 
import { ThemeContext } from '../theme/ThemeContext';

export default function Navigation() {
  const { data, isLoading, isError } = useGenres();
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className={`navbar navbar-expand-lg navbar-${theme === 'dark' ? 'dark' : 'light'} bg-${theme === 'dark' ? 'dark' : 'light'}`}>
      <div className="container d-flex justify-content-between align-items-center">
        <Link className="navbar-brand" to="/">Cinefy</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink to="/" className="nav-link" end>Hem</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/actors" className="nav-link">Actor</NavLink>
            </li>

            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="genresDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Genre
              </a>
              <ul className="dropdown-menu" aria-labelledby="genresDropdown">
                {isLoading && (
                  <li><span className="dropdown-item disabled">Laddar...</span></li>
                )}
                {isError && (
                  <li><span className="dropdown-item text-danger">Fel vid hämtning</span></li>
                )}
                {data?.genres.map((genre) => (
                  <li key={genre.id}>
                    <Link to={`/genre/${genre.id}`} className="dropdown-item">
                      {genre.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>

          {/* Tema-växlare */}
          <button
            type="button"
            className={`btn btn-sm ${theme === 'dark' ? 'btn-outline-light' : 'btn-outline-dark'}`}
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </div>
    </nav>
  );
}