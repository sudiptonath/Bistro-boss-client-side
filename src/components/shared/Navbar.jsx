import { NavLink } from 'react-router';
import image from '../../assets/icon/151-1511569_cart-notifications-free-shopping-cart-favicon-hd-png-removebg-preview.png'
import { IoCartOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { CartContext } from "../../context/CartContext";
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthProvider';

const navLinkArr = [
    {
        label: "Home",
        redirectLink: "/",
    },
    {
        label: "contact",
        redirectLink: "/contact",
    },
    {
        label: 'dashboard',
        redirectLink: '/dashboard'
    },
    {
        label: 'our menu',
        redirectLink: '/menu'
    }
]

const Navbar = () => {
    const { user, logOut } = useContext(AuthContext);
    const { cart } = useContext(CartContext);
    

    const HandleLogOut = () => {
        logOut()
        .then(()  => {})
        .catch(error => console.log(error)
        )
    }
    return (
        <div className='fixed top-0 left-0 z-50 bg-black/50 backdrop-blur-lg  w-full text-white'>
            <div className="flex justify-between items-center max-w-[1800px] px-4 lg:px-10 mx-auto ">
                <div className="flex flex-row">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3  p-2 shadow text-black">
                            <li className='uppercase flex flex-row text-black'>
                                {
                                    navLinkArr.map((item) =>
                                        <NavLink to={item.redirectLink}
                                            className={({ isActive }) => `${isActive ? 'text-lime-400' : ''}`}
                                        >
                                            {item.label}
                                        </NavLink>
                                    )
                                }
                            </li>
                            <li>
                                <NavLink to='/shop' className={({ isActive }) => `${isActive ? 'text-lime-400' : ''}`}>
                                    <div className='flex flex-row items-center'>
                                        <p >OUE SHOP</p>
                                        <img src={image} alt="" className='w-10' />
                                    </div>
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to='/cart' className={({ isActive }) => `${isActive ? 'text-lime-400' : ''}`}>
                                    <div className='flex flex-row items-center gap-2'>
                                        <IoCartOutline className='text-2xl font-bold' /> <div className="badge bg-green-300">+{cart.length}</div>
                                    </div>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                    <div className="flex flex-col items-start leading-tight">
                        <h1 className="text-xl font-bold tracking-[0.1em]">
                            BISTRO BOSS
                        </h1>
                        <span className="text-sm tracking-[0.4em] text-gray-300">
                            RESTAURANT
                        </span>
                    </div>
                </div>

                <div className="flex flex-row ">
                    <div className=" hidden lg:flex items-center">
                        <ul className="menu menu-horizontal px-1 flex items-center font-bold " >
                            <ul className="flex gap-6">
                                <li className='uppercase flex flex-row'>
                                    {
                                        navLinkArr.map((item) =>
                                            <NavLink to={item.redirectLink}
                                                className={({ isActive }) => `${isActive ? 'text-lime-400' : ''}`}
                                            >
                                                {item.label}
                                            </NavLink>
                                        )
                                    }
                                </li>
                            </ul>
                            <li>
                                <NavLink to='/shop' className={({ isActive }) => `${isActive ? 'text-lime-400' : ''}`}>
                                    <div className='flex flex-row items-center'>
                                        <p >OUE SHOP</p>
                                        <img src={image} alt="" className='w-10' />
                                    </div>
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to='/cart' className={({ isActive }) => `${isActive ? 'text-lime-400' : ''}`}>
                                    <div className='flex flex-row items-center gap-2'>
                                        <IoCartOutline className='text-2xl font-bold' /> <div className="badge bg-green-300">+{cart.length}</div>
                                    </div>
                                </NavLink>
                            </li>


                        </ul>
                    </div>
                    {
                        user ? <>
                            <button onClick={HandleLogOut} className=' font-bold'>
                                <div className='flex flex-row items-center  gap-1'><span>SIGN OUT</span>
                                    <CgProfile className=' text-3xl' /></div>
                            </button>
                        </> : <>
                            <button className=' font-bold'>
                                <NavLink to='/login'>
                                    <div className='flex flex-row items-center  gap-1'><span>SIGN IN</span>
                                        <CgProfile className=' text-3xl' /></div>
                                </NavLink>
                            </button>
                        </>
                    }

                </div>
            </div>
        </div>
    );
};

export default Navbar;