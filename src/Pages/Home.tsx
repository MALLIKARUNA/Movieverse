import { useState } from "react"
import MovieCard from "../Components/MovieCard"
import Search from "../Components/Search"
import Showcard from "../Components/Showcard"
import Animes from "../Components/Animis"

const Home = () => {
    const [search, setSearch] = useState("")
    const [searched, setSearched] = useState("")

    return (
        <div>
            <Search
                search={search}
                setSearch={setSearch}
                setSearched={setSearched}
            />

            <MovieCard search={searched} />

            <Showcard search={searched} />
            <Animes search={searched} />

        </div>
    )
}

export default Home