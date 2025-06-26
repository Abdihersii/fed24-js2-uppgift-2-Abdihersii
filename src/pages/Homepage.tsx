
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';

import { useNowPlayingMovies } from '../hooks/UseNowPlayingMovies';
import { usePopularMovies } from '../hooks/UsePopularMovies';
import { useTopRatedMovies } from '../hooks/UseTopRatedMovies';

export default function Homepage() {
    const { data: nowPlayingData, isLoading: nowLoading, isError: nowError } = useNowPlayingMovies();
    const { data: popularData, isLoading: popularLoading, isError: popularError } = usePopularMovies();
    const { data: topRatedData, isLoading: topLoading, isError: topError } = useTopRatedMovies();
  
    return (
      <main className="py-4 space-y-10">
  
        {nowPlayingData && <Hero movies={nowPlayingData.results} />}
  
        {/* Now Playing */}
        {nowLoading && <p>Laddar senaste biofilmer...</p>}
        {nowError && <p>Det gick inte att hämta senaste biofilmer.</p>}
        {nowPlayingData && (
          <MovieRow title="Senaste biofilmerna" movies={nowPlayingData.results} />
        )}
  
        {/* Popular */}
        {popularLoading && <p>Laddar populära filmer...</p>}
        {popularError && <p>Det gick inte att hämta populära filmer.</p>}
        {popularData && (
          <MovieRow title="Populära filmer" movies={popularData.results} />
        )}
  
        {/* Top Rated */}
        {topLoading && <p>Laddar topplistefilmer...</p>}
        {topError && <p>Det gick inte att hämta topplistefilmer.</p>}
        {topRatedData && (
          <MovieRow title="Topplistor" movies={topRatedData.results} />
        )}
      </main>
    );
  }