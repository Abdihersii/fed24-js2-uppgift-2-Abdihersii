import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation.tsx';
import Footer from './components/Footer.tsx';
import Homepage from './pages/Homepage';
import Moviepage from './pages/Moviepage.tsx';
import NotFound from './pages/NotFound.tsx';
import ActorsPage from './pages/Actorspage.tsx';
import Actor from './pages/Actordetailspage.tsx';
import GenrePage from './pages/Genrepage.tsx';

function App() {
  return (
    <>
      <Navigation />
      <main className="container my-4">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/movie/:id" element={<Moviepage />} />
          <Route path="/actors" element={<ActorsPage />} />
          <Route path="/actor/:id" element={<Actor />} />
          <Route path="/genre/:genreId" element={<GenrePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;