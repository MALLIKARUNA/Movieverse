

const MovieDetails = () => {
    return (
        <div className="p-5">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzPO1uomnK-u3F6f4v2MrBkTDPRq-371ZLjaicxWXuRQ&s=10" className="w-full max-w-md mx-auto rounded-lg"

                alt="Movie" />
            <button className="w-full max-w-md mx-auto mt-5 block rounded-lg bg-red-500 py-3 font-bold text-white">
                Watch a movie
            </button>
            <div className="mt-5 flex justify-center gap-2">
                <span className="rounded bg-gray-700 px-3 py-2 text-white">English</span>
                <span className="rounded bg-gray-700 px-3 py-2 text-white">Hindi</span>
                <span className="rounded bg-gray-700 px-3 py-2 text-white">Kannada</span>
            </div>
        </div>
    )
}

export default MovieDetails