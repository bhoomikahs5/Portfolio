import React, { useState } from 'react';
import { MdOutlineMenu } from "react-icons/md";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { Link } from 'react-scroll';

function Navbar() {
    const [menu, setMenu] = useState(false)
    const navItems = [
        {
            id: 1, text: "Home"
        },
        {
            id: 2, text: "About"
        },
        {
            id: 3, text: "Skills"
        },
        {
            id: 4, text: "Projects"
        },
        {
            id: 5, text: "Contact"
        }
    ]
    return (
        <>
            <div className='max-w-screen container mx-auto px-4 md:px-20 shadow-emerald-50 fixed top-0 left-0 right-0 z-50 bg-black text-white'>
                <div className='flex justify-between items-center h-16'>
                    <div className="flex space-x-2">
                        {/* <img src={pic} className='h-12 w-12 rounded-full' alt="profile" /> */}
                        <h1 className='font-semibold text-xl cursor-pointer'>bhoomika
                        </h1>
                    </div>
                    {/* desktop navbar */}
                    <div>
                        <ul className='hidden md:flex space-x-8'>
                            {
                                navItems.map(({ id, text }) => (
                                    <li className='space-x-1 cursor-pointer py-1 px-2 rounded-lg hover:bg-purple-200 hover:scale-110 transition-all duration-200' key={id}>
                                        <Link
                                            to={text}
                                            smooth={true}
                                            duration={500}
                                            offset={-70}
                                            activeClass='active' >
                                            {text}
                                        </Link>
                                    </li>
                                ))
                            }
                        </ul>
                        <div onClick={() => setMenu(!menu)} className='md:hidden'>
                            {menu ? <IoMdCloseCircleOutline size={24} /> : <MdOutlineMenu size={24} />}
                        </div>
                    </div>
                </div>
                {/* mobile navbar */}
                {
                    menu &&
                    (<div className='fixed right-0 bottom-auto w-[50%] h-screen bg-purple-50 flex justify-center items-center'>
                        <ul className='flex flex-col gap-4'>
                            {
                                navItems.map(({ id, text }) => (
                                    <li className='text-lg font-semibold cursor-pointer hover:scale-105 transition ' key={id}>
                                        <Link
                                            onClick={() => setMenu(!menu)}
                                            to={text}
                                            smooth={true}
                                            duration={500}
                                            offset={-70}
                                            activeClass='active' >
                                            {text}
                                        </Link>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>)
                }
            </div>
        </>
    )
}

export default Navbar
