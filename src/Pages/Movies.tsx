import { useState } from "react"
import MovieCard from "../Components/MovieCard"
import Search from "../Components/Search"

const Movies = () => {

    const [search, setSearch] = useState("")
    const [searched, setsearched] = useState("")
    return (
        <div>
            <Search
                search={search}
                setSearch={setSearch}
                setSearched={setsearched}
            />

            <MovieCard search={searched} />
        </div>
    )
}

export default Movies