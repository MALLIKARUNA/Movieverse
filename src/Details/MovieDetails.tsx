import { useParams } from "react-router-dom"
import { useNavigate } from "react-router-dom"
const MovieDetails = () => {
    const { name } = useParams()
    const navigate = useNavigate()
    const movies = [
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
    const movie = movies.find(
        (movie) => movie.name === name
    )
    return (
        <div className="p-5">
            <img
                src={movie?.image}
                className="w-full max-w-md mx-auto rounded-lg"
                alt={movie?.name}
            />
            <p className="text-center text-yellow-500 font-bold mt-2">
                {movie?.rating}
            </p>
            <button
                onClick={() => navigate(`/watch/${movie?.name}`)}
                className="w-full max-w-md mx-auto cursor-pointer mt-5 block rounded-lg bg-red-500 py-3 font-bold text-white"
            >
                Watch a movie
            </button>
            <div className="mt-5 flex justify-center gap-2">
                <span className="rounded bg-gray-700 px-3 py-2 text-white">
                    English
                </span>
                <span className="rounded bg-gray-700 px-3 py-2 text-white">
                    Hindi
                </span>
                <span className="rounded bg-gray-700 px-3 py-2 text-white">
                    Kannada
                </span>
            </div>

        </div>
    )
}
export default MovieDetails