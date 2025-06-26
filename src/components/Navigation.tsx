import { Link, NavLink } from 'react-router-dom';
import { useGenres } from '../hooks/UseGenre'; 

export default function Navigation() {
  const { data, isLoading, isError } = useGenres();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container d-flex justify-content-between align-items-center">
        <Link className="navbar-brand" to="/">Cinefy</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink to="/" className="nav-link" end>Hem</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/actors" className="nav-link">Skådespelare</NavLink>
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
                Genrer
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
        </div>
      </div>
    </nav>
  );
}