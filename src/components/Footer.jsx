import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-white dark:bg-black pt-24 transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* BRAND */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src="/logo/rocket-logo.png"
                alt="Rocket Logo"
                className="w-10 h-10"
              />
              <span className="text-2xl font-bold text-gray-900 dark:text-white">Rocket</span>
            </div>

            <h4 className="mt-8 text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
              Let's talk! <span className="text-xl">🤙</span>
            </h4>

            <p className="mt-6 text-gray-600 dark:text-gray-400 font-medium">+98 902 353 2926</p>
            <p className="mt-2 text-gray-600 dark:text-gray-400 font-medium">
              Sinahosseini379@Gmail.Com
            </p>

            <p className="mt-8 text-sm text-gray-500 dark:text-gray-500">
              Copyright © 2023 Free For Earth's People
            </p>
          </div>

          {/* PRODUCTS */}
          <div>
            <h5 className="font-bold text-gray-700 dark:text-gray-300 text-xs mb-6 tracking-wide uppercase">
              PRODUCTS
            </h5>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
              <li>Spot</li>
              <li>Inverse Perpetual</li>
              <li>USDT Perpetual</li>
              <li>Exchange</li>
              <li>Launchpad</li>
              <li>Binance Pay</li>
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h5 className="font-bold text-gray-700 dark:text-gray-300 text-xs mb-6 tracking-wide uppercase">
              SERVICES
            </h5>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
              <li>Buy Crypto</li>
              <li>Markets</li>
              <li>Trading Fee</li>
              <li>Affiliate Program</li>
              <li>Referral Program</li>
              <li>API</li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h5 className="font-bold text-gray-700 dark:text-gray-300 text-xs mb-6 tracking-wide uppercase">
              SUPPORT
            </h5>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
              <li>Bybit Learn</li>
              <li>Help Center</li>
              <li>User Feedback</li>
              <li>Submit A Request</li>
              <li>API Documentation</li>
              <li>Trading Rules</li>
            </ul>
          </div>

          {/* ABOUT US */}
          <div>
            <h5 className="font-bold text-gray-700 dark:text-gray-300 text-xs mb-6 tracking-wide uppercase">
              ABOUT US
            </h5>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
              <li>About Bybit</li>
              <li>Authenticity Check</li>
              <li>Careers</li>
              <li>Business Contacts</li>
              <li>Blog</li>
            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="w-full bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-300">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
            Copyright © 2023 Free For Earth's People
          </p>

          <div className="flex gap-6 text-gray-400 dark:text-gray-500">
            <Facebook className="w-5 h-5 cursor-pointer hover:text-gray-600 dark:hover:text-gray-300 transition" />
            <Twitter className="w-5 h-5 cursor-pointer hover:text-gray-600 dark:hover:text-gray-300 transition" />
            <Instagram className="w-5 h-5 cursor-pointer hover:text-gray-600 dark:hover:text-gray-300 transition" />
            <Linkedin className="w-5 h-5 cursor-pointer hover:text-gray-600 dark:hover:text-gray-300 transition" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
