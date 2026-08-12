import { useNavigate } from "react-router-dom";
import { shows } from "../data/mockData";

interface ShowsProps {
    search?: string;
}

const Shows = ({ search = "" }: ShowsProps) => {
    const navigate = useNavigate();

    const filteredShows = shows.filter((show) =>
        show.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-4">
            <h1 className="font-bold text-xl mb-4 text-slate-100">
                Popular TV & Web Series
            </h1>

            {filteredShows.length === 0 ? (
                <p className="m-3 font-bold text-red-500">
                    Shows not found
                </p>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                    {filteredShows.map((show) => (
                        <div
                            key={show.name}
                            onClick={() => navigate(`/movie/${show.name}`)}
                            className="relative overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105 bg-slate-900 rounded-lg pb-2 border border-slate-800 hover:border-red-500/50 shadow-md"
                        >
                            <img
                                src={show.image}
                                className="rounded-t-lg w-full h-64 object-cover"
                                alt={show.name}
                            />
                            <p className="absolute bg-black/80 backdrop-blur-sm font-semibold text-yellow-400 top-2 right-2 rounded px-1.5 py-0.5 text-sm">
                                ⭐ {show.rating}
                            </p>

                            <p className="px-3 mt-2 font-medium text-slate-200 truncate">
                                {show.name}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Shows;