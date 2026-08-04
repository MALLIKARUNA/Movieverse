import { useState } from "react"
import MovieCard from "../Components/MovieCard"
import Search from "../Components/Search"

const Movies = () => {

    const [search, setSearch] = useState("")

    return (
        <div>
            <Search
                search={search}
                setSearch={setSearch}
            />

            <MovieCard search={search} />
        </div>
    )
}

export default Movies