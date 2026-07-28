import React from 'react'

const MovieCard = () => {
    return (
        <div>
            <h1 className='font-bold m-1'>Watch Popular Movies</h1>

            <div className='flex '>

                <div className='relative overflow-hidden w-40 m-2'>
                    <img
                        src="https://images.openai.com/static-rsc-4/W9-OE-aPGe4sjTIRrrp0QUPPJnkDBhD7Too7GDasHOgeJgPZLNA1sWufrn9kxXVKTvr2tGi3ZAuD65CiNRh1wqPrOVgSpN1MYW2gbBouitvd05vzRuFgqvysrRc3POd0q9wNHtAax_PtcmpvvcRfyYUFGuva9ivFdErvrRfyE0_xToe_YyQo3ztCQLtmrVIP?purpose=fullsize"
                        className='w-40 h-50 px-2'
                        alt=""
                    />
                    <p className='absolute bg-black font-semibold text-yellow-400 bottom-6 right-3 rounded px-1'>
                        8.9
                    </p>
                    <p className='px-2'>Avengers Endgame</p>
                </div>
                <div className='relative overflow-hidden w-40 m-2'>
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2s66dkvbu7a_XdUzleZwiFuqsF0U3mcVybKbuneHwKA&s=10"
                        className='w-40 h-50 px-2'
                        alt=""
                    />

                    <p className='absolute bg-black font-semibold text-yellow-400 bottom-6 right-3 rounded px-1'>
                        9.2
                    </p>

                    <p className='px-2'>Jana Nayagan</p>
                </div>

            </div>
        </div>
    )
}

export default MovieCard