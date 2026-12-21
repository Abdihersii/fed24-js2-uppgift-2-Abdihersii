import { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useGenres } from '../hooks/UseGenre'; 
import { ThemeContext } from '../theme/ThemeContext';

function ThemeIcon({ theme }: { theme: 'light' | 'dark' }) {
  return theme === 'dark' ? (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6m12 12 1.4 1.4M2.5 12h2m15 0h2M4.6 19.4 6 18m12-12 1.4-1.4" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
    </svg>
  );
}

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
              <button
                type="button"
                className="nav-link dropdown-toggle"
                id="genresDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Genre
              </button>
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

          <button
            type="button"
            className={`btn btn-sm ${theme === 'dark' ? 'btn-outline-light' : 'btn-outline-dark'}`}
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Byt till ljust tema' : 'Byt till mörkt tema'}
            aria-pressed={theme === 'dark'}
          >
            <ThemeIcon theme={theme} />
          </button>
        </div>
      </div>
    </nav>
  );
}
