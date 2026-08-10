
import { useNavigate } from "react-router-dom"

interface MovieCardProps {
    search?: string
}

interface Movie {
    name: string
    rating: string
    image: string
}

const MovieCard = ({ search = "" }: MovieCardProps) => {
    const navigate = useNavigate()

    const movies: Movie[] = [
        {
            name: "Avengers Endgame",
            rating: "8.9",
            image: "https://images.openai.com/static-rsc-4/W9-OE-aPGe4sjTIRrrp0QUPPJnkDBhD7Too7GDasHOgeJgPZLNA1sWufrn9kxXVKTvr2tGi3ZAuD65CiNRh1wqPrOVgSpN1MYW2gbBouitvd05vzRuFgqvysrRc3POd0q9wNHtAax_PtcmpvvcRfyYUFGuva9ivFdErvrRfyE0_xToe_YyQo3ztCQLtmrVIP?purpose=fullsize"
        },
        {
            name: "Jana Nayagan",
            rating: "9.2",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2s66dkvbu7a_XdUzleZwiFuqsF0U3mcVybKbuneHwKA&s=10"
        },
        {
            name: "Lucky Basker",
            rating: "8.8",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT42c-du5iVK7RklGe5jqG7Ja5d3l71QYDXbHrMtLZpCA&s"
        },
        {
            name: "King of Kotha",
            rating: "8.7",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREg7A-Vlx2TWbUvwDxRFygtuBEUNKoXU7Led-OvgTGVw&s=10"
        },
        {
            name: "KD",
            rating: "6.5",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzPO1uomnK-u3F6f4v2MrBkTDPRq-371ZLjaicxWXuRQ&s=10"
        },
        {
            name: "Kantara",
            rating: "9.9",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFv52jxZ_axPafvvOtg5JsxYCEx2JYsAgEZnUDusyf7w&s=10"
        },
        {
            name: "K G F 1",
            rating: "9.5",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQCNR6MjtD27B8CjTlIV8ztrSp83hGSbX0yFxDTPAMWg&s=10"
        },
        {
            name: "K G F 2",
            rating: "9.8",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMQKtVsNt-AD4k6jupKbgZu6k60EZsThDtMr5Wed36Zw&s=10"
        },
        {
            name: "Bahubali",
            rating: "9.3",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR44Ezq0U-iST9sep6il0tcWkexmGm32B5Gy2QORIr64Q&s"
        },
        {
            name: "RRR",
            rating: "9.4",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTodMRFmlBiSP0GKDpIOfVoUFYwr3qBvlcWxMDZ2QjCoQ&s=10"
        },
        {
            name: "Toxic",
            rating: "9.9",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgvnOYbe9ZQmI5vwyYavpEVoDCmd0iM-tuNB38MMo2KA&s=10"
        },
        {
            name: "Peddi",
            rating: "7.5",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgtlNF5cVWSJ5CxQ3UrNxx498e_Pae2J8CmlIt8ywPgg&s=10"
        },
        {
            name: "Nayak",
            rating: "7.0",
            image: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9680623_v_v7_aa.jpg"
        },
        {
            name: "Dhurandhar",
            rating: "9.0",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU1Xqn_Tw-5j4lg_Kiw9tyke4FBiHZFZqNpvl7kfY9gg&s=10"
        },
        {
            name: "Dhurandhar 2",
            rating: "9.5",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwq0eWrnC8MxuuiVT8D-OyicTlfPL0mPaPwMvle8tNXg&s"
        },
        {
            name: "DNA",
            rating: "7.4",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0dk1qxFS4cdWPvk3hVq2UZx0BaPTxQTAvtc9oX99Q-Q&s=10"
        }
    ]

    const filteredMovies = movies.filter((movie) =>
        movie.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div>
            <h1 className="font-bold m-1">
                Watch Popular Movies
            </h1>

            {filteredMovies.length === 0 ? (
                <p className="m-3 font-bold text-red-500">
                    Movie not found
                </p>
            ) : (
                <div className="flex flex-wrap gap-1">
                    {filteredMovies.map((movie) => (
                        <div
                            key={movie.name}
                            onClick={() => navigate(`/movie/${movie.name}`)}
                            className="relative overflow-hidden w-40 m-2 cursor-pointer transition-transform duration-300 hover:scale-105"
                        >
                            <img
                                src={movie.image}
                                className="rounded-lg w-40 h-50 px-2"
                                alt={movie.name}
                            />

                            <p className="absolute bg-black font-semibold text-yellow-400 bottom-6 right-3 rounded px-1">
                                {movie.rating}
                            </p>

                            <p className="px-2">
                                {movie.name}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default MovieCard

