import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Header />

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-8">
        <MovieInfo />
        <Synopsis />
        <CastList />
        <ReviewList />
        <RecommendedMovies />
      </main>
    </div>
  );
}
