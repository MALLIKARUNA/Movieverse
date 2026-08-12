import { useNavigate } from "react-router-dom";
import { movies } from "../data/mockData";

interface MovieCardProps {
    search?: string;
}

const MovieCard = ({ search = "" }: MovieCardProps) => {
    const navigate = useNavigate();

    const filteredMovies = movies.filter((movie) =>
        movie.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-4">
            <h1 className="font-bold text-xl mb-4 text-slate-100">
                Watch Popular Movies
            </h1>

            {filteredMovies.length === 0 ? (
                <p className="m-3 font-bold text-red-500">
                    Movie not found
                </p>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                    {filteredMovies.map((movie) => (
                        <div
                            key={movie.name}
                            onClick={() => navigate(`/movie/${movie.name}`)}
                            className="relative overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105 bg-slate-900 rounded-lg pb-2 border border-slate-800 hover:border-red-500/50 shadow-md"
                        >
                            <img
                                src={movie.image}
                                className="rounded-t-lg w-full h-64 object-cover"
                                alt={movie.name}
                            />

                            <p className="absolute bg-black/80 backdrop-blur-sm font-semibold text-yellow-400 top-2 right-2 rounded px-1.5 py-0.5 text-sm">
                                {movie.rating}
                            </p>

                            <p className="px-3 mt-2 font-medium text-slate-200 truncate">
                                {movie.name}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MovieCard;
