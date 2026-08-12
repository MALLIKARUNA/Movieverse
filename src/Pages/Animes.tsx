import { useState } from 'react'
import AnimesCard from '../Components/Animes'
import Search from '../Components/Search'

function Animes() {
    const [search, setSearch] = useState("")
    const [searched, setSearched] = useState("")

    return (
        <div>
            <Search
                search={search}
                setSearch={setSearch}
                setSearched={setSearched}
            />

            <AnimesCard search={searched} />
        </div>
    )
}

export default Animes