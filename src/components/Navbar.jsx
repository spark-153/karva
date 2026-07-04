import Link from 'next/link'
import Image from 'next/image'

export default function Nav() {
    return (
        <div className="flex sticky top-0 left-0 w-full bg-blue-300 justify-between items-center z-10">

            <div>
                <Image
                    src="/Karva.png"
                    alt="KARVA"
                    width={200}
                    height={60}
                    className="pt-4 ml-10"
                />
            </div>

            <div className="items-center font-sans font-extrabold flex gap-8">
                <p className="hover:text-blue-700">Home</p>
                <Link href="/intern" className="hover:text-blue-700">Intern</Link>
                <Link href="/about" className="hover:text-blue-700">About Us</Link>
                <Link href="/feature" className="hover:text-blue-700">Features</Link>
                <Link href="/services" className="hover:text-blue-700">Services</Link>
                <Link href="/faq" className="hover:text-blue-700">FAQ</Link>
                <Link href="/contact" className="hover:text-blue-700">Contact Us</Link>
            </div>

            <div>
                <Link
                    href="/contact"
                    className="hover:shadow-blue-100 cursor-pointer px-6 py-3 bg-blue-500 mr-5 rounded-md font-extrabold text-white m-5 inline-block"
                >
                    SUPPORT
                </Link>
            </div>

        </div>
    )
}
