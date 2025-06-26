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

  if (loadingActor) return <p className="text-center my-5">Laddar skådespelarinformation...</p>;
  if (actorError || !actor) return <div className="text-danger my-5 text-center">Det gick inte att hämta skådespelarinformation.</div>;

  return (
    <main className="container py-5">
      <div className="row mb-4">
        <div className="col-md-4 text-center">
          {actor.profile_path && (
            <img
              src={`https://image.tmdb.org/t/p/w300${actor.profile_path}`}
              alt={actor.name}
              className="img-fluid rounded shadow"
            />
          )}
        </div>
        <div className="col-md-8">
          <h1 className="display-4">{actor.name}</h1>
          <p><strong>Popularitet:</strong> {actor.popularity?.toFixed(0)}</p>
          <p><strong>Födelsedatum:</strong> {actor.birthday || 'Okänt'}</p>
          <p><strong>Födelseplats:</strong> {actor.place_of_birth || 'Okänt'}</p>
          <p className="mt-3">{actor.biography || ''}</p>
        </div>
      </div>

      <section>
        <h2 className="h3 mb-4">Filmer</h2>

        {loadingCredits && <p className="text-center">Laddar filmer...</p>}
        {creditsError && <p className="text-danger">Det gick inte att hämta skådespelarens filmer.</p>}

        {!loadingCredits && !creditsError && (
          credits.filter(c => c.media_type === 'movie' && c.poster_path).length === 0 ? (
            <p>Inga filmer hittades för denna skådespelare.</p>
          ) : (
            <div className="row">
              {credits
                .filter(c => c.media_type === 'movie' && c.poster_path)
                .map(c => (
                  <div className="col-6 col-sm-4 col-md-3 mb-4" key={`movie-${c.id}-${c.character}`}>
                    <Link to={`/movie/${c.id}`} className="text-decoration-none text-dark">
                      <div className="card h-100 shadow-sm">
                        <img
                          src={`https://image.tmdb.org/t/p/w300${c.poster_path}`}
                          alt={c.title || 'Film'}
                          className="card-img-top"
                        />
                        <div className="card-body">
                          <h6 className="card-title mb-1">{c.title}</h6>
                          {c.character && (
                            <p className="card-text text-muted small mb-0">som {c.character}</p>
                          )}
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
            </div>
          )
        )}
      </section>
    </main>
  );
}