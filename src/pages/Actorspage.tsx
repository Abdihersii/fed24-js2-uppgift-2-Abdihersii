import { useQuery, keepPreviousData } from '@tanstack/react-query';
import ActorCard from '../components/ActorsCard';

type Actor = {
  id: number;
  name: string;
  profile_path: string | null;
  known_for_department: string;
};

type Response = {
  results: Actor[];
  total_pages: number;
};

async function fetchActors(page: number): Promise<Response> {
  const res = await fetch(
    `https://api.themoviedb.org/3/person/popular?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=sv-SE&page=${page}`
  );
  if (!res.ok) {
    throw new Error('Kunde inte hämta skådespelare');
  }
  return res.json();
}

export default function ActorsPage() {
  const { data, isPending, isError } = useQuery<Response, Error>({
    queryKey: ['actors', 1],
    queryFn: () => fetchActors(1),
    placeholderData: keepPreviousData,
  });

  if (isPending) return null;
  if (isError || !data) return <p className="text-danger text-center">Något gick fel</p>;

  return (
    <main className="container py-4">
      <h1 className="display-4 mb-4">Populära skådespelare</h1>
      <div className="row">
        {data.results.map((actor) => (
          <div key={actor.id} className="col-6 col-sm-4 col-md-3 mb-4">
            <ActorCard popularity={0} {...actor} />
          </div>
        ))}
      </div>
    </main>
  );
}