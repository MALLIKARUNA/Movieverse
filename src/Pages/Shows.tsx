import { useState } from "react"
import Showcard from "../Components/Showcard"
import Search from "../Components/Search"

const Shows = () => {
    const [search, setSearch] = useState("")
    return (

        <div>

            <Search search={search} setSearch={setSearch} />
            <Showcard search={search} />
        </div>
    )
}

export default Shows