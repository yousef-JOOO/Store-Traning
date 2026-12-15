import React from 'react'
import { useNavigate } from 'react-router-dom'

function PageNotFound() {
    const Navigate = useNavigate();
    return (
    <div>
        <h2 className="text-center text-4xl pt-10 ">Page Not Found</h2>
        <button onClick={Navigate("/home")} className='hover:pointer-coarse: bg-blue-600 px-2 py-4 m-auto rounded-xl font-bold'>Go To Home</button>
    </div>
    )
}

export default PageNotFound
