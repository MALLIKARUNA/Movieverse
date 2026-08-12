
import { useEffect, useState } from "react"

interface SearchProps {
    search: string
    setSearch: React.Dispatch<React.SetStateAction<string>>
    setSearched: React.Dispatch<React.SetStateAction<string>>
}

const Search = ({ search, setSearch, setSearched }: SearchProps) => {
    const placeholders = [
        "Search movies....",
        "Search show...",
        "Search animes..."
    ]

    const [Index, setIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % placeholders.length)
        }, 2000)

        return () => clearInterval(interval)
    }, [])

    function handle() {
        setSearched(search)
    }

    function clear() {
        setSearch("")
        setSearched("")
    }

    return (
        <div className="mt-9 flex justify-center">
            <div className="flex w-full max-w-xl text-black overflow-hidden rounded-lg border border-gray-300 bg-white">

                <input
                    type="text"
                    placeholder={placeholders[Index]}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full font-bold px-4 py-3"
                />

                <button
                    onClick={handle}
                    className="bg-red-500 px-4 py-3 cursor-pointer font-semibold text-white hover:bg-red-600"
                >
                    Search
                </button>

                <button
                    onClick={clear}
                    className="bg-yellow-500 px-4 py-3 cursor-pointer font-semibold text-white hover:bg-amber-600"
                >
                    Clear
                </button>

            </div>
        </div>
    )
}

export default Search

