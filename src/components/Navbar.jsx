import { ChevronDown, Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto h-[70px] flex items-center justify-between px-6">

        {/* LEFT */}
        <div className="flex items-center gap-8">

          {/* LEFT – LOGO */}
          <div className="flex items-center gap-3">
            <img
              src="/logo/rocket-logo.png"
              alt="Rocket Logo"
              className="w-9 h-9"
            />
            <span className="font-bold text-lg text-gray-900 dark:text-white">Rocket</span>
          </div>

          {/* MENU */}
          <ul className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-700 dark:text-gray-300">
            <li className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
              Homepage <ChevronDown size={14} />
            </li>
            <li>Buy Crypto</li>
            <li>Markets</li>
            <li>Exchange</li>
            <li>Spot</li>
            <li className="flex items-center gap-1">
              BITUSDT <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            </li>
            <li className="flex items-center gap-1">
              Pages <ChevronDown size={14} />
            </li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4 text-sm font-medium text-gray-600 dark:text-gray-300">
          <div className="hidden lg:flex items-center gap-1 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400">
            Assets <ChevronDown size={14} />
          </div>

          <div className="hidden lg:flex items-center gap-1 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400">
            Orders & Trades <ChevronDown size={14} />
          </div>

          <div className="hidden lg:flex items-center gap-1 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400">
            EN/USD <ChevronDown size={14} />
          </div>

          {/* THEME TOGGLE */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-600 dark:text-gray-300"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className="border border-gray-300 dark:border-gray-600 px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition">
            Wallet
          </button>

          <img
            src="https://i.pravatar.cc/40"
            className="w-8 h-8 rounded-full"
            alt="User"
          />
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
