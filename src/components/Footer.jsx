"use client";

import React from "react";
import Image from "next/image";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#aab7c7] px-14 py-10">
      <div className="flex flex-wrap justify-between gap-10">

        {/* LEFT SECTION */}
        <div className="w-full md:w-[18%]">
          <Image
            src="/karva.png"
            alt="Karva Technologies"
            width={180}
            height={60}
          />
          <p className="text-sm mt-4 leading-6">
            Karva Technologies is a leading IT solutions provider,
            specializing in web development, mobile app development,
            and digital marketing, empowering businesses with
            innovative technology solutions.
          </p>
        </div>

        {/* COMPANY */}
        <div>
          <h4 className="font-bold mb-3">Company</h4>
          <ul className="space-y-1 text-sm">
            <li className="cursor-pointer hover:text-blue-700">About Us</li>
            <li className="cursor-pointer hover:text-blue-700">Services</li>
            <li className="cursor-pointer hover:text-blue-700">Features</li>
          </ul>
        </div>

        
        <div>
          <h4 className="font-bold mb-3">Support</h4>
          <ul className="space-y-1 text-sm">
            <li className="cursor-pointer hover:text-blue-700">Help Center</li>
            <li className="cursor-pointer hover:text-blue-700">Contact</li>
            <li className="cursor-pointer hover:text-blue-700">Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-3">Our Services</h4>
          <ul className="space-y-1 text-sm">
            <li>Mobile App Development</li>
            <li>Web App Development</li>
            <li>Digital Marketing</li>
            <li>E-Commerce Development</li>
            <li>Full Stack Development</li>
            <li>VPS Hosting</li>
          </ul>
        </div>

        {/* ADDRESS */}
        <div className="w-full md:w-[18%]">
          <h4 className="font-bold mb-3">Address</h4>

          <p className="flex items-start text-sm my-2">
            <FaMapMarkerAlt className="mr-2 text-blue-700 mt-1" />
            G-14, Ground Floor, COXBIT, TNAU Campus, Coimbatore - 641003
          </p>

          <p className="flex items-center text-sm my-2">
            <FaEnvelope className="mr-2 text-blue-700" />
            admin@karva.com
          </p>

          <p className="flex items-center text-sm my-2">
            <FaPhone className="mr-2 text-blue-700" />
            +91 9876543210
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;