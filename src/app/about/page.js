"use client"

import React from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";
import { motion } from "framer-motion";
import Image from "next/image";
import Footer from '@/components/Footer';

function page() {
    return (

        <div className="relative overflow-hidden">

            {/* 🔵 Floating Circle */}
            <motion.div
                className="absolute top-40 left-10 w-20 h-20 bg-blue-400 rounded-full opacity-40 pointer-events-none"
                animate={{ y: [0, -40, 0], x: [0, 30, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
            />

            {/* 🔺 Floating Triangle */}
            <motion.div
                className="absolute top-40 right-20 w-0 h-0  border-l-transparent border-r-[25px] border-r-transparent border-b-[40px] border-b-pink-400 opacity-40 pointer-events-none"
                animate={{ y: [0, 50, 0], rotate: [0, 180, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />

            {/* 🟡 Floating Circle */}
            <motion.div
                className="absolute top-60 left-1/4 w-12 h-12 bg-yellow-400 rounded-full opacity-40 pointer-events-none"
                animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
            />

            <div>
                <h1 className="text-4xl font-extrabold text-center mt-20 mb-20">
                    About Us
                </h1>

                <div className=" flex bg-white text-gray-800">
                    <img src='/contact.png'
                        alt='contact'
                        className='ml-17 w-160 h-110'
                    >
                    </img>

                    <div className="ml-10 mt-30">
                        <p className='font-extrabold text-3xl'>Delivering Excellence in Digital Solutions</p>

                        <h3 className='font-extrabold p-2 text-gray-400'>At Karva Technologies, we are passionate about crafting innovative and effective<br /> digital solutions.</h3>
                        <h3 className='font-extrabold p-2 text-gray-400'>Our journey began with a clear vision: to become a leading provider of high-quality<br /> development & marketing.</h3>
                        <h3 className='font-extrabold p-2 text-gray-400'>We pride ourselves on our client-centric approach, delivering tailor-made solutions<br /> that exceed expectations.</h3>
                    </div>
                </div>


                <div className="flex justify-center py-20 bg-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16">

                        {/* Card 1 */}
                        <div className="shadow-2xl p-9 flex flex-col justify-center items-center text-center px-4">
                            <h2 className="font-bold">Our Mission</h2>
                            <p className="text-sm mt-2">
                                To empower businesses with digital solutions that foster growth.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="shadow-2xl p-9 flex flex-col justify-center items-center text-center px-4">
                            <h2 className="font-bold">Our Vision</h2>
                            <p className="text-sm mt-2">
                                To be a globally recognized leader in technology solutions.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="shadow-2xl flex p-9 flex-col justify-center items-center text-center px-4">
                            <h2 className="font-bold">Our Values</h2>
                            <p className="text-sm mt-2">
                                Integrity, innovation, collaboration, excellence, and satisfaction.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="shadow-2xl flex p-10 flex-col justify-center items-center text-center px-4">
                            <h2 className="font-bold">Expertise</h2>
                            <p className="text-sm mt-2">
                                Delivering scalable solutions across platforms.
                            </p>
                        </div>

                        {/* Card 5 */}
                        <div className="shadow-2xl p-10 flex flex-col justify-center items-center text-center px-4">
                            <h2 className="font-bold">Approach</h2>
                            <p className="text-sm mt-2">
                                Agile development methodology ensures flexibility & quality.
                            </p>
                        </div>

                        {/* Card 6 */}
                        <div className="shadow-2xl p-10 flex-col flex justify-center items-center text-center px-4">
                            <h2 className="font-bold">Commitment</h2>
                            <p className="text-sm mt-2">
                                We provide long-term support and evolving solutions.
                            </p>
                        </div>

                    </div>
                </div>

            </div>
            <h5 className="text-center font-extrabold mb-4 text-3xl">
                Meet Our Dedicated Team </h5>
            <h3 className='text-center text-2xl mb-8'>Behind every successful project is a team of passionate experts.</h3>


            <div className="flex gap-20 mr-20 ml-20 py-15 justify-between">


                <div className="text-center shadow-2xl p-3">
                    <img src="/1.jpeg" className="w-32 h-32 mx-auto rounded-full mb-4" />
                    <h3 className="font-bold text-xl">manoj</h3>
                    <p className="text-sm text-gray-600">Frontend Developer</p>
                    <p className="mt-2 text-sm">
                        We believe in the power of innovation and collaboration to drive success.
                    </p>
                </div>

                <div className="text-center shadow-2xl">
                    <img src="/1.jpeg" className="w-32 h-32 mx-auto rounded-full mb-4" />
                    <h3 className="font-bold text-xl">Ramki</h3>
                    <p className="text-sm text-gray-600">Frontend Developer</p>
                    <p className="mt-2 text-sm">
                        We believe in the power of innovation and collaboration to drive success.
                    </p>
                </div>

                <div className="text-center shadow-2xl">
                    <img src="/1.jpeg" className="w-32 h-32 mx-auto rounded-full mb-4" />
                    <h3 className="font-bold text-xl">mohan</h3>
                    <p className="text-sm text-gray-600">Frontend Developer</p>
                    <p className="mt-2 text-sm">
                        We believe in the power of innovation and collaboration to drive success.
                    </p>
                </div>

            </div>

            <div className="bg-green-500 text-white text-center py-16">

                <h2 className="text-6xl">
                    Ready to Transform Your Business?
                </h2>

                <p className="mb-6 text-lg">
                    Let’s discuss how Karva can help achieve your digital goals.
                </p>

                <button className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg shadow-lg font-semibold">
                    GET IN TOUCH
                </button>

            </div>

<Footer />

        </div>

    )
}

export default page