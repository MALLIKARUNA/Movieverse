import { useState } from "react"
import Showcard from "../Components/Showcard"
import Search from "../Components/Search"

const Shows = () => {
    const [search, setSearch] = useState("")
    const [searched, setsearched] = useState("")
    return (

        <div>

            <Search
                search={search} setSearch={setSearch}
                setSearched={setsearched} />
            <Showcard search={searched} />
        </div>
    )
}

export default Shows