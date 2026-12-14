import React, { useState } from 'react'
import icon from "../assets/logo.svg"
import { ArrowRight, Menu, X } from "lucide-react"
import { Link } from "react-router"

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className='relative flex items-center px-6 py-5 md:px-20 justify-between z-50 bg-white'>

            <img src={icon} alt="Logo" />

            <div className='hidden md:flex items-center gap-5'>
                <Link to="/" className='cursor-pointer relative after:content-[""] after:absolute after:w-0 after:h-[2px] after:bg-black after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full'>
                    Home
                </Link>

                <Link to="/services" className='cursor-pointer relative after:content-[""] after:absolute after:w-0 after:h-[2px] after:bg-black after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full'>
                    Services
                </Link>

                <Link to="/work" className='cursor-pointer relative after:content-[""] after:absolute after:w-0 after:h-[2px] after:bg-black after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full'>
                    Our Work
                </Link>
            </div>

            <div className='hidden md:flex bg-[#514eea] px-3 py-1 rounded-2xl text-white'>
                <Link to="/contact" className='flex items-center gap-1'>
                    Connect
                    <ArrowRight />
                </Link>
            </div>

            <button
                className='md:hidden'
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Open menu"
            >
                <Menu size={26} />
            </button>

            {isOpen && (
                <div className='md:hidden absolute top-full right-0 w-64 min-h-[300px] bg-white shadow-xl p-6 z-50 rounded-bl-xl'>

                    <div className='flex justify-end'>
                        <button
                            onClick={() => setIsOpen(false)}
                            aria-label="Close menu"
                        >
                            <X size={26} />
                        </button>
                    </div>

                    <div className='flex flex-col gap-7 mt-8'>

                        <Link to="/" onClick={() => setIsOpen(false)}>
                            Home
                        </Link>

                        <Link to="/services" onClick={() => setIsOpen(false)}>
                            Services
                        </Link>

                        <Link to="/work" onClick={() => setIsOpen(false)}>
                            Our Work
                        </Link>

                        <Link
                            to="/contact"
                            onClick={() => setIsOpen(false)}
                            className='bg-[#514eea] text-white px-4 py-2 rounded-xl w-fit'
                        >
                            Connect
                        </Link>

                    </div>
                </div>
            )}

        </div>
    )
}

export default Navbar