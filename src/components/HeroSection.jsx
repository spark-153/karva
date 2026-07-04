"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "./Footer";

export default function Home() {
  return (
    <div>
      <div className="flex ml-38 mt-10">
        <Image
          src="/home.png"
          alt="KARVA"
          width={450}
          height={100}
          className="pt-4 ml-10"
        />

        <div className="ml-10">
          <h1 className="text-6xl ml-30 font-bold mb-4 leading-18">A Digital Innovation<br /> Firm <span className="text-violet-950">Built for the<br /></span><span className="text-blue-500">Future</span> </h1>

          <p className="text-lg ml-30 text-blue-400 mb-4">We partner with businesses to reimagine possibilities through <span className="text-blue-500">AI,<br /> cloud, automation, and smart digital solutions.</span><br />
            From strategy to execution, we transform your vision into seamless,<br /> scalable innovations that create real impact.</p>
          <Link href="/contact">
            <button className="mt-6 ml-30 px-6 py-3 bg-blue-400 text-white font-bold rounded-lg hover:bg-blue-700">
              Get Quotes
            </button>
          </Link></div>
      </div>

      <div>
        <h1 className="text-4xl font-bold mt-20 text-center">Our Trusted Clients</h1>
        <h3 className="text-center">We’ve proudly partnered with leading brands and innovative companies<br /> worldwide.</h3>
        <div className="flex w-52">
          <Image
            src="/ai_versity.png"
            alt="KARVA"
            width={450}
            height={100}
            className="pt-4 ml-10"
          />
          <Image
            src="/karva_placer.png"
            alt="KARVA"
            width={450}
            height={100}
            className="pt-4 ml-10"
          />
          <Image
            src="/karva-digital-hub.png"
            alt="KARVA"
            width={450}
            height={100}
            className="pt-4 ml-10"
          />
          <Image
            src="/kin_hrms.png"
            alt="KARVA"
            width={450}
            height={100}
            className="pt-4 ml-10"
          />
          <Image
            src="/kovaideals.png"
            alt="KARVA"
            width={450}
            height={100}
            className="pt-4 ml-10"
          />
          <Image
            src="/qnek.png"
            alt="KARVA"
            width={450}
            height={100}
            className="pt-4 ml-10"
          />

        </div>
      </div>

      <div className="flex justify-center mt-20">
        <button className="px-6 py-3 bg-gray-400 text-blue-600  font-bold rounded-full">
          What We Offer
        </button>
      </div>
      <div>

        <h3 className="text-4xl justify-center text-center mt-10 font-bold mb-10">Our Featured Solutions</h3>

        <h3 className="text-lg text-gray-500 text-center mb-10">We transform your business goals into reality. Our integrated and flexible approach ensures<br /> that our strategies are perfectly aligned with your target audience, driving meaningful<br /> engagement and exceptional results.</h3>
        <div className="grid md:grid-cols-3 gap-8 ml-15 mr-15">

          <div className="shadow-2xl p-9 flex flex-col justify-center items-center text-center px-6 rounded-2xl b bg-blue-200">

            <Image
              src="/mobileapplication.png"
              alt="KARVA"
              width={70}
              height={100}
              className="pt-4 ml-10"
            />
            <h2 className="font-bold"> Mobile Application</h2>
            <p className="text-sm mt-2">
              From concept to app store launch, we build high-performance hybrid and native mobile apps tailored to your business goals. Trusted by clients across industries, we deliver scalable mobile solutions with clean UI and reliable performance.                            </p>
          </div>


          <div className="shadow-2xl p-9 flex flex-col justify-center items-center text-center px-6">

            <Image
              src="/mobileapplication.png"
              alt="KARVA"
              width={70}
              height={100}
              className="pt-4 ml-10"
            />
            <h2 className="font-bold">Web Application</h2>
            <p className="text-sm mt-2">
              LWe craft secure, scalable, and modern web applications using the latest frameworks and technologies. Our expert developers ensure seamless performance, responsive design, and strong security to support your digital strategy.</p>         </div>

          <div className="shadow-2xl p-9 flex flex-col justify-center items-center text-center px-6">

            <Image
              src="/mobileapplication.png"
              alt="KARVA"
              width={70}
              height={100}
              className="pt-4 ml-10"
            />
            <h2 className="font-bold">Digital Marketing</h2>
            <p className="text-sm mt-2">
              Boost your brand reach with targeted digital marketing campaigns. Our Coimbatore-based team drives 5,000+ daily user views, offering affordable weekly/monthly promotions and tailored ad strategies that convert.                            </p>
          </div>

          <div className="shadow-2xl p-9 flex flex-col justify-center items-center text-center px-6">

            <Image
              src="/mobileapplication.png"
              alt="KARVA"
              width={70}
              height={100}
              className="pt-4 ml-10"
            />
            <h2 className="font-bold">E-commerce Development</h2>
            <p className="text-sm mt-2">
              Take your business online with robust, user-friendly e-commerce platforms. We build custom online stores using Shopify, WooCommerce, WordPress, and more—ensuring great UX, payment integration, and performance.. </p>
          </div>

          <div className="shadow-2xl p-9 flex flex-col justify-center items-center text-center px-6">

            <Image
              src="/mobileapplication.png"
              alt="KARVA"
              width={70}
              height={100}
              className="pt-4 ml-10"
            />
            <h2 className="font-bold">Full Stack Development</h2>
            <p className="text-sm mt-2">
              Need everything from web to mobile to admin panels? Our full-stack development team builds complete digital ecosystems—fast, secure, and scalable—so your business operates at peak efficiency..                      </p>
          </div>

          <div className="shadow-2xl p-9 flex flex-col justify-center items-center text-center px-6">

            <Image
              src="/mobileapplication.png"
              alt="KARVA"
              width={70}
              height={100}
              className="pt-4 ml-10"
            />
            <h2 className="font-bold"> VPS Hosting</h2>
            <p className="text-sm mt-2">
              Unlock performance and flexibility with secure VPS hosting. Whether you’re scaling, optimizing costs, or preparing for innovation, we offer reliable cloud solutions backed by expert consulting and support..</p>
          </div>

        </div>

        {/* ABOUT SECTION */}
        <div className="flex ml-38 mt-10">
          <Image
            src="/aboutcontent.png"
            alt="KARVA"
            width={450}
            height={100}
            className="pt-4 ml-10"
          />

          <div className="ml-10">
            <button className="ml-30 px-4 py-1 bg-gray-400 text-violet-950 font-bold rounded-full">
              About us
            </button>
            <h1 className="text-4xl ml-30 font-bold mb-4 leading-12">Engaging New Audiences Through<br />Smart Approach</h1>

            <h5 className="ml-30 text-blue-400 mb-4">We transform your business goals into reality. Our integrated and flexible approach<br /> ensures that our strategies are perfectly aligned with your target audience, driving<br /> meaningful engagement and exceptional results.<br /></h5>

            <h5 className="ml-30 text-blue-400 mb-4">Our approach is rooted in understanding your unique needs and crafting tailored<br /> solutions. We begin by thoroughly analyzing your business objectives and target<br /> audience.</h5>

            <button className="mt-6 ml-30 px-6 py-3 bg-blue-400 text-white font-bold hover:bg-blue-700">Discover more</button>
          </div>
        </div>


        {/* PROJECTS */}
        <div className="text-center">
          <button className="mb-5 px-4 py-1 bg-gray-400 text-violet-950 font-bold rounded-full">
            Our Solutions
          </button>
          <h5 className="text-4xl mb-10">
            Our Services
          </h5>
          <h5>At Karva Technologies, we offer a wide range of innovative services designed to elevate your<br/> business in the digital landscape. From cutting-edge development to strategic digital growth,<br/> we've got you covered.</h5>
        </div>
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
<Footer />
      </div></div>
  );
}

