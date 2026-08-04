
import { useState } from "react"
import MovieCard from "../Components/MovieCard"
import Search from "../Components/Search"
import Showcard from "../Components/Showcard"

const Home = () => {
    const [search, setSearch] = useState("")
    return (
        <div>
            <Search search={search} setSearch={setSearch} />
            <MovieCard search={search} />
            <Showcard search={search} />
        </div>
    )
}

export default Home