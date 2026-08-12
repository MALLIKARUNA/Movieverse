import { useParams, useNavigate } from "react-router-dom";
import { movies, shows, animes } from "../data/mockData";

const MovieDetails = () => {
    const { name } = useParams();
    const navigate = useNavigate();

    // Combine all media types to look up by name
    const allMedia = [
        ...movies.map(m => ({ ...m, type: "movie" })),
        ...shows.map(s => ({ ...s, type: "show" })),
        ...animes.map(a => ({ ...a, type: "anime", rating: a.rating.toString() }))
    ];

    const media = allMedia.find(
        (item) => item.name === name
    );

    return (
        <div className="p-5 flex justify-center">
            {media ? (
                <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-2xl">
                    <img
                        src={media.image}
                        className="w-full h-96 object-cover rounded-lg shadow-lg"
                        alt={media.name}
                    />
                    
                    <h1 className="text-2xl font-bold text-center text-slate-100 mt-4">
                        {media.name}
                    </h1>

                    <p className="text-center text-yellow-400 font-bold mt-2 text-lg">
                        ⭐ {media.rating}
                    </p>

                    <button
                        onClick={() => navigate(`/watch/${media.name}`)}
                        className="w-full cursor-pointer mt-5 block rounded-lg bg-red-600 hover:bg-red-700 py-3 font-bold text-white text-center transition-colors shadow-md shadow-red-900/20"
                    >
                        Watch Now
                    </button>

                    <div className="mt-5 flex justify-center gap-2">
                        <span className="rounded bg-slate-800 px-3 py-1.5 text-xs text-slate-300 font-medium">
                            English
                        </span>
                        <span className="rounded bg-slate-800 px-3 py-1.5 text-xs text-slate-300 font-medium">
                            Hindi
                        </span>
                        <span className="rounded bg-slate-800 px-3 py-1.5 text-xs text-slate-300 font-medium">
                            Kannada
                        </span>
                    </div>
                </div>
            ) : (
                <div className="text-center text-red-500 font-bold mt-10">
                    Media details not found
                </div>
            )}
        </div>
    );
};

export default MovieDetails;