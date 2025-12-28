import React, { useState } from 'react'
import logo from "../../assets/logo.png"
import Container from '../container/Container'

const Navber = () => {
    const [open, setOpen] = useState(false)

    return (
        <nav className="bg-white shadow">
            <Container>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center">
                        <a href="/" className="flex items-center gap-3">
                            <h1 className='font-bold'>Navber</h1>

                        </a>
                    </div>

                    <div className="hidden md:flex md:items-center md:gap-6">
                        <ul className="flex gap-6 text-sm">
                            <li><a href="/" className="text-gray-700 hover:text-blue-600 font-primary text-[16px] font-medium">Home</a></li>
                            <li><a href="/about" className="text-gray-700 hover:text-blue-600 font-primary text-[16px] font-medium   ">About</a></li>
                            <li><a href="/products" className="text-gray-700 hover:text-blue-600 font-primary text-[16px] font-medium   ">Products</a></li>
                            <li><a href="/contact" className="text-gray-700 hover:text-blue-600 font-primary text-[16px] font-medium   ">Contact</a></li>
                        </ul>

                        <div className="flex items-center gap-3">
                            <button className="px-4 py-1 rounded-md text-sm text-gray-700 hover:bg-gray-100 font-primary text-[16px] font-medium">Login</button>
                            <button className="px-4 py-1 rounded-md text-sm bg-blue-600 text-white hover:bg-blue-700 font-primary text-[16px] font-medium">Sign up</button>
                        </div>
                    </div>

                    <div className="md:hidden">
                        <button
                            onClick={() => setOpen(!open)}
                            aria-expanded={open}
                            aria-label="Toggle menu"
                            className="p-2 rounded-md inline-flex items-center justify-center text-gray-700 hover:bg-gray-100"
                        >
                            {!open ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <div className={`md:hidden ${open ? 'block' : 'hidden'}`}>
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    <a href="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Home</a>
                    <a href="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">About</a>
                    <a href="/products" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Products</a>
                    <a href="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Contact</a>

                    <div className="mt-2 px-3 flex flex-col gap-2">
                        <button className="w-full px-4 py-2 rounded-md text-sm text-gray-700 border border-gray-200">Login</button>
                        <button className="w-full px-4 py-2 rounded-md text-sm bg-blue-600 text-white">Sign up</button>
                    </div>
                </div>
            </div>
            </Container>
        </nav>
    )
}

export default Navber