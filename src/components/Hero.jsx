import heroImg from "../assets/hero.png";

const Hero = () => {
  return (
    <section className="w-full bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-6 py-20 flex flex-col lg:flex-row items-center justify-between gap-10">

        {/* LEFT */}
        <div className="max-w-xl">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
            Buy & Sell Digital <br /> Assets In The Rocket
          </h1>

          <p className="mt-5 text-gray-600 dark:text-gray-400">
            Coin rocket is the easiest, safest, and fastest way to buy & sell
            crypto asset exchange.
          </p>

          <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-blue-700 transition">
            Get started now
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full lg:w-[500px] flex justify-center">
          <img
            src={heroImg}
            alt="hero"
            className="w-full max-w-[450px] object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
