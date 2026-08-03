

import { useEffect, useState } from "react"

const Search = () => {
    const placeholders = ["Search movies....", "Search show...", "Search animes..."]
    const [Index, setIndex] = useState(0)
    const [search, setSearch] = useState("")
    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % placeholders.length);
        }, 2000)
        return () => clearInterval(interval)
    }, [])
    const handle = () => {
        const m = [
            "KD"
        ]
    }
    return (
        <div className="mt-9 flex justify-center ">
            <div className="flex w-full max-w-xl overflow-hidden rounded-lg border border-gray-300 bg-white">
                <input type="text" placeholder={placeholders[Index]} value={search} onChange={(e) => setSearch(e.target.value)}
                    className=" w-full font-bold  px-4 py-3 " />

                <button onClick={handle} className="bg-red-500 px-4 py-3 cursor-pointer font-semibold text-white hover:bg-red-600">
                    Search
                </button>

            </div>

        </div>
    )
}

export default Search