
const Animes = ({ search = "" }) => {
    const Animess = [
        {
            name: "clevatess",
            rating: 8.6,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWPwoz5IzHqS1wWSfxC1sdXYnfmc_HBsGPONs3SS9biw&s=10"
        },
        {
            name: "re zero",
            rating: 8.6,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4QUBedG5k-zWLmBAK5qQ8Q6Wx9UtcT5e50bTbCNCW_A&s=10"

        },
        {
            name: "grand blue dreaming",
            rating: 8.1,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBqOv58PVLC_0ldQ7w1kCBLb9pZ-7CHMe6pR6MZ0qpNw&s=10"
        },
        {
            name: "sparks of tomorrow",
            rating: 8.9,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW4GYGLK7SGAL2VTj1pOiez-zpQNEG2ocWEGM8Y7QIeg&s=10"
        },
        {
            name: "mushoku tensei",
            rating: 8.2,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlQdc_49aJnXDUyEFLTZoATZYqnmXxfRmcE2bDexYobQ&s=10"
        },
        {
            name: "tomb raider king",
            rating: 9.1,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdPUZikwuOqMWFb27aF50pXGL0su_eGDVkB1I_qOXnnQ&s"
        },
        {
            name: "that time i got reincarnated as a slime",
            rating: 9.9,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwqVJSnK8Tc8tG4ATT6dI80r826BSAqdhLG6XU3xd6mg&s=10"
        },
        {
            name: "daemons of the shadow realm",
            rating: 8.7,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi2DR9iQSTLjGYN9gBirHhvJMZ11d1dtZpXqHmnTCYPQ&s"
        },
        {
            name: "trapped in a dating sim",
            rating: 7.3,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8frL08lNceTmS3GtCgmI_I89GvwEwx1YGgkWIirp3fw&s=10"

        },
        {
            name: "you and i are polar opposites",
            rating: 9.3,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsOkS55MCFBJ7IjjaW2vso75ysrAlInVnJSafmtOD7sQ&s=10"

        },
        {
            name: "from old country bumpkin",
            rating: 6.7,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuY5Ot-NynqdR3B1KNjEbkknOThHAeu6sLr8daKlElWA&s=10"
        },
        {
            name: "smoking behind the supermarket with you",
            rating: 8.5,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMVvl7flvibillNUeQATmb_0Dh4rrr88lmn1UFIegb9A&s=10"
        },
        {
            name: "the exiled heavy knight knows how to game the system",
            rating: 8.4,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3EYIkAU-S7N5X9_wsJuSAx4gKZNrHEqeevoM5XOcsJA&s=10"
        }

    ]
    const filteredanims = Animess.filter((Animes) => // movies matching the card
        Animes.name.toLowerCase().includes(search.toLowerCase())
    )
    return (
        <div>
            <h1 className="font-bold m-1">
                Watch Popular Animes
            </h1>

            {filteredanims.length === 0 ? ( // it is used ternary opater
                <p className="m-3 font-bold text-red-500">
                    Animes not found
                </p>
            ) : (
                <div className="flex flex-wrap gap-1">
                    {filteredanims.map((movie) => ( //map it is used created the every filter card
                        <div
                            key={movie.name}
                            // onClick={() => navigate("/MovieDetails")}
                            className="relative overflow-hidden w-40 m-2 cursor-pointer transition-transform duration-300 hover:scale-105"
                        >
                            <img
                                src={movie.image}
                                className="rounded-lg w-40 h-50 px-2"
                                alt={movie.name}
                            />

                            <p className="absolute bg-black font-semibold text-yellow-400 bottom-18 right-3 rounded px-1">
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

export default Animes