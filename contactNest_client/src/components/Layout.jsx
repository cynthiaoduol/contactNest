import React from 'react'

const Layout = () => {
    return (
        <div className='flex flex-col'>
            <Nav />
            <main className='mt-[8vh]'>{children}</main>
            <Footer />

        </div>
    )
}

export default Layout