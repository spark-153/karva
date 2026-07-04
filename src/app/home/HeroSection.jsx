"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="bg-gray-900 text-white text-center py-20 px-6">
        <h1 className="text-4xl font-bold mb-4">
          A Digital Innovation Firm Built for the Future
        </h1>
        <p className="max-w-2xl mx-auto text-gray-300">
          We partner with businesses to reimagine possibilities through AI,
          cloud, automation, and smart digital solutions.
        </p>

        <Link href="/contact">
          <button className="mt-6 px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700">
            Contact Us
          </button>
        </Link>
      </section>

      {/* SERVICES */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="p-6 shadow-lg rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Web Development</h3>
            <p>
              Secure, scalable, and modern web applications with responsive design.
            </p>
          </div>

          <div className="p-6 shadow-lg rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Mobile App Development</h3>
            <p>
              High-performance Android & iOS apps with seamless user experience.
            </p>
          </div>

          <div className="p-6 shadow-lg rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Digital Marketing</h3>
            <p>
              SEO, social media, and targeted campaigns to grow your business.
            </p>
          </div>

          <div className="p-6 shadow-lg rounded-lg">
            <h3 className="text-xl font-semibold mb-2">E-Commerce Development</h3>
            <p>
              Build powerful online stores using Shopify, WooCommerce, and more.
            </p>
          </div>

          <div className="p-6 shadow-lg rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Full Stack Development</h3>
            <p>
              Complete end-to-end development for web, mobile, and backend systems.
            </p>
          </div>

          <div className="p-6 shadow-lg rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Cloud & VPS Hosting</h3>
            <p>
              Scalable cloud infrastructure with high performance and security.
            </p>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="bg-gray-100 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Engaging New Audiences Through Smart Approach
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600">
          We analyze your business goals and create tailored strategies aligned
          with your audience to deliver impactful results.
        </p>

        <Link href="/about">
          <button className="mt-6 px-6 py-3 bg-black text-white rounded-lg">
            Discover More
          </button>
        </Link>
      </section>

      {/* PROJECTS */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">
          Our Projects
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            "Karvaplacer",
            "Kovaideals",
            "HR Management System",
            "Qnekt",
          ].map((project, index) => (
            <div key={index} className="p-6 shadow rounded-lg">
              <h3 className="font-semibold">{project}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-gray-900 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">
          What Our Clients Say
        </h2>

        <div className="max-w-3xl mx-auto space-y-6">
          <p>"Professional team with excellent communication."</p>
          <p>"Outstanding mobile app development experience."</p>
          <p>"Delivered our project seamlessly and on time."</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Transform Your Digital Presence?
        </h2>

        <p className="text-gray-600 mb-6">
          Let's discuss your project and build something amazing together.
        </p>

        <Link href="/contact">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg">
            Get Started
          </button>
        </Link>
      </section>

    </div>
  );
}