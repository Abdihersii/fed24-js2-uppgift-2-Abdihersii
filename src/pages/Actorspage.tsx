import { useState } from 'react';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import ActorCard from '../components/ActorsCard';
import Pagination from '../components/Pagination';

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
    `https://api.themoviedb.org/3/person/popular?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=en-US&page=${page}`
  );
  if (!res.ok) {
    throw new Error('Failed to fetch actors');
  }
  return res.json();
}

export default function ActorsPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data,
    isPending,
    isError,
  } = useQuery<Response, Error>({
    queryKey: ['actors', currentPage],
    queryFn: () => fetchActors(currentPage),
    placeholderData: keepPreviousData,
  });

  if (isPending) return <p className="text-center text-light">Loading actors...</p>;
  if (isError || !data) return <p className="text-danger text-center">Something went wrong.</p>;

  return (
    <main className="container py-5 text-light">
      <h1 className="display-4 mb-4">Popular Actors</h1>
      <div className="row">
        {data.results.map((actor) => (
          <div key={actor.id} className="col-6 col-sm-4 col-md-3 mb-4">
            <ActorCard popularity={0} {...actor} />
          </div>
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={data.total_pages}
        onPageChange={setCurrentPage}
      />
    </main>
  );
}