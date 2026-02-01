import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10">
        
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div>
            <h2 className="text-xl font-bold text-white">MyApp</h2>
            <p className="mt-3 text-sm">
              Building modern web apps with Next.js & Tailwind CSS.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About
                </Link>
              </li>
               <li>
                <Link href="/about" className="hover:text-white">
                  Know more
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Contact
            </h3>
            <p className="text-sm">Email: rudrahasan1111@gmail.com</p>
            <p className="text-sm mt-1">Phone: 01945387171</p>
            <p className="text-sm mt-1">Address: Cha-6, Middle Badda Bazaar, Badda, Link-road, Dhaka-1212</p>
          </div>
                    {/* Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Help
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Payment
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  Shipping
                </Link>
              </li>
               <li>
                <Link href="/about" className="hover:text-white">
                  Cancellation and return
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
          © {new Date().getFullYear()} MyApp. All rights reserved.
        </div>
      
      </div>
    </footer>
  );
}
