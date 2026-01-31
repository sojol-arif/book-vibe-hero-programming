import React, { memo } from 'react';
import { Link } from 'react-router';

const Navbar = memo(() => {
    const Links = <div className='flex gap-4'>
        <Link to={'/'}><li>Home</li></Link>
        <Link to={'/about'}><li>About</li></Link>
        <Link to={'/readList'}><li>ReadList</li></Link>
    </div>;

    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {Links}
                    </ul>
                </div>
                <Link to={'/'}><span className="btn btn-ghost text-xl">BoiPoka</span></Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {Links}
                </ul>
            </div>
            <div className="navbar-end">
                <a className="btn">Button</a>
            </div>
        </div>
    );
});

export default Navbar;