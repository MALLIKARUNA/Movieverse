
const Shows = ({ search = "" }) => {

    const shows = [
        {
            name: "Musafir",
            rating: "8.9",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlNd_H7YRo04SL2fBLYrPvfykmfhQYy1-zXcZIFGEZXw&s=10"
        },
        {
            name: "Adarsh Baal Vidyalaya",
            rating: "8.5",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFSy2bnCWzevAaQLxELtFTzvG-i0y4hRIVSdHWorOsgw&s=10"
        },
        {
            name: "Thukra Ke Mera Pyaar",
            rating: "6.5",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxYtl2ZlrNLwif75LMMVetPMxn-Fwtlbbyuf_RjlzYZQ&s=10"
        },
        {
            name: "Pritam and Pedro",
            rating: "7.5",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQODkN92mFfza9REzDs1zXHW5EU37uKAWaug1WD-fzmGw&s=10"
        },
        {
            name: "Isakapatnam",
            rating: "8.2",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8Jtr1hOEbQOGfNPaLhCoKGxP82p_CFcnUNUxkqHNE4A&s=10"
        },
        {
            name: "Raktanchal",
            rating: "6.8",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg_ZXx_S681hip4PkVgjWTkUlPlRC_5vGqQws48frDUQ&s=10"
        },
        {
            name: "Gram Chikitsalay",
            rating: "7.2",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjYLtZLOct6YNCoBlocxv3PcM29A5k60UIboYzdtvTsg&s=10"
        },
        {
            name: "Raakh",
            rating: "7.5",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQO97W0qhlxxG3zSCFzlrsUfrj31tlJV1TdU_tOnrGMg&s=10"
        }
    ]
    const filtershow = shows.filter((show) =>
        show.name.toLowerCase().includes(search.toLowerCase())
    )
    return (
        <div>
            <h1 className="font-bold m-1">Popular TV & Web Series</h1>
            {filtershow.length === 0 ? (
                <p className="m-3   font-bold text-red-500">
                    shows not found
                </p>
            ) : (
                <div className="flex flex-wrap gap-1">
                    {filtershow.map((shows) => (
                        <div
                            key={shows.name}
                            className="relative overflow-hidden w-40 m-2 cursor-pointer transition-transform duration-300 hover:scale-105"
                        >
                            <img
                                src={shows.image}
                                className="rounded-lg w-40 h-50 px-2"
                                alt={shows.name}
                            />
                            <p className="absolute bg-black font-semibold text-yellow-400 bottom-12 right-3 rounded px-1">
                                {shows.rating}
                            </p>

                            <p className="px-2">
                                {shows.name}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Shows