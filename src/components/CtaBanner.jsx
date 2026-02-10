const CtaBanner = () => {
  return (
    <section className="w-full bg-white dark:bg-black py-10 transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-6">

          {/* DECOR SHAPES */}
          <div className="absolute -left-10 -top-10 w-40 h-40 border border-white/30 rotate-12"></div>
          <div className="absolute left-32 top-8 w-20 h-20 border border-white/20 rotate-45"></div>
          <div className="absolute right-10 -top-8 w-24 h-24 border border-white/20 rotate-12"></div>

          {/* LEFT CONTENT */}
          <div className="text-white max-w-2xl">
            <h3 className="text-2xl md:text-3xl font-semibold">
              Earn up to $25 worth of crypto
            </h3>
            <p className="mt-2 text-sm md:text-base text-white/90">
              Discover how specific cryptocurrencies work — and get a bit of
              each crypto to try out for yourself.
            </p>
          </div>

          {/* RIGHT BUTTON */}
          <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition">
            Create Account
          </button>

        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
