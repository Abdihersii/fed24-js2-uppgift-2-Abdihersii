import { useParams, Link } from 'react-router-dom';
import { useActorDetails } from '../hooks/UseActorDetails';
import { useActorCredits } from '../hooks/UseActorCredits';

export default function ActorPage() {
  const { id } = useParams<{ id: string }>();
  const actorId = Number(id);

  const {
    data: actor,
    isLoading: loadingActor,
    isError: actorError,
  } = useActorDetails(actorId);

  const {
    data: credits = [],
    isLoading: loadingCredits,
    isError: creditsError,
  } = useActorCredits(actorId);

  if (loadingActor) return <p className="text-center my-5">Loading actor details...</p>;
  if (actorError || !actor)
    return <div className="text-danger my-5 text-center">Failed to fetch actor details.</div>;

  return (
    <main className="container py-5 text-light">
      <div className="row mb-5 align-items-center">
        <div className="col-md-4 text-center">
          {actor.profile_path ? (
            <img
              src={`https://image.tmdb.org/t/p/w300${actor.profile_path}`}
              alt={actor.name}
              className="img-fluid rounded shadow"
            />
          ) : (
            <div className="bg-secondary rounded d-flex align-items-center justify-content-center no-image-placeholder">
              <span className="text-white">No image</span>
            </div>
          )}
        </div>
        <div className="col-md-8">
          <h1 className="display-4 fw-bold">{actor.name}</h1>
          <p><strong>Popularity:</strong> {actor.popularity?.toFixed(0)}</p>
          <p><strong>Birthday:</strong> {actor.birthday || 'Unknown'}</p>
          <p><strong>Place of birth:</strong> {actor.place_of_birth || 'Unknown'}</p>
          {actor.biography && (
            <>
              <h5 className="mt-4">Biography</h5>
              <p className="actor-biography">{actor.biography}</p>
            </>
          )}
        </div>
      </div>

      <section>
        <h2 className="h3 mb-3">Movies</h2>

        {loadingCredits && <p className="text-center">Loading movies...</p>}
        {creditsError && <p className="text-danger">Failed to fetch movies.</p>}

        {!loadingCredits && !creditsError && (
          credits.filter(c => c.media_type === 'movie' && c.poster_path).length === 0 ? (
            <p>No movies found for this actor.</p>
          ) : (
            <div className="movie-row">
              {credits
                .filter(c => c.media_type === 'movie' && c.poster_path)
                .map(c => (
                  <Link
                    to={`/movie/${c.id}`}
                    key={`movie-${c.id}-${c.character}`}
                    className="card movie-card text-decoration-none"
                  >
                    <img
                      src={`https://image.tmdb.org/t/p/w300${c.poster_path}`}
                      alt={c.title || 'Movie'}
                    />
                    <div className="card-title">{c.title}</div>
                  </Link>
                ))}
            </div>
          )
        )}
      </section>
    </main>
  );
}