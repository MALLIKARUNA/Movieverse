import { Link } from 'react-router-dom'
const Navbar = () => {
    return (


        <div className='bg-slate-900 p-3 flex justify-between  text-white '>
            <div className='flex gap-2 items-center font-bold'>
                <img src="https://img.magnific.com/free-vector/cinema-production-camera-deign-white-background_1017-59743.jpg?semt=ais_hybrid&w=740&q=80" className=' rounded-full  w-10 h-10 object-cover border-2 border-red-500' alt="" />
                <h1>MovieVerse</h1>
            </div>
            <div className='flex gap-8 justify-between'>
                <Link to="/" className='p-2 font-bold hover:bg-amber-800 rounded-md transition-colors'>Home</Link>
                <Link to="/movies" className='p-2 font-bold hover:bg-amber-800 rounded-md transition-colors'>Movies</Link>
                <Link to="/shows" className='p-2 font-bold hover:bg-amber-800 rounded-md transition-colors'>Shows</Link>
                <Link to="/animes" className='p-2 font-bold hover:bg-amber-800 rounded-md transition-colors'>Animes</Link>
            </div>

        </div>


    )
}

export default Navbar