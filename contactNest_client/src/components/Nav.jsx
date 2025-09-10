import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
    return (
        <div className='shadow-md'>
            <div className="w-[90vw] mx-auto flex justify-between items-center py-3">
                <h1 className='font-bold text-xl'>Contact<span className='text-blue-400a'>Nest</span></h1>
                <ul className='flex gap-6 items-center'>
                    <Link to="/login">
                        <li>Log in</li>
                    </Link>
                    <Link to="/register">
                        <li>Create Account</li>
                    </Link>
                    <button className='bg-blue-400 px-3 py-2 rounded-md'>Try Demo</button>
                </ul>
            </div>

        </div>
    )
}

export default Nav