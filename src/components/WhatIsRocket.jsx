const points = [
  {
    title: "View real-time cryptocurrency prices",
    desc:
      "Experience a variety of trading on Bitcost. You can use various types of coin transactions such as Spot Trade, Futures Trade, P2P, Staking, Mining, and Margin.",
  },
  {
    title: "Buy and sell BTC, ETH, XRP, OKB, etc...",
    desc:
      "Experience a variety of trading on Bitcost. You can use various types of coin transactions such as Spot Trade, Futures Trade, P2P, Staking, Mining, and Margin.",
  },
];

const WhatIsRocket = () => {
  return (
    <section className="w-full bg-white dark:bg-black py-28">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-20">

          {/* LEFT – LAPTOP */}
          <div className="relative flex justify-center items-center min-h-[520px]">

            {/* RINGS (lighter for white bg) */}
            <div className="absolute w-[520px] h-[520px] rounded-full border border-gray-300/40 dark:border-white/30"></div>
            <div className="absolute w-[620px] h-[620px] rounded-full border border-gray-300/30 dark:border-white/20"></div>
            <div className="absolute w-[720px] h-[720px] rounded-full border border-gray-300/20 dark:border-white/10"></div>

            {/* SOFT GLOW */}
            <div className="absolute w-[760px] h-[380px] bg-blue-200/40 dark:bg-white/10 blur-3xl rounded-full"></div>

            {/* LAPTOP IMAGE */}
            <img
              src="/rocket/laptop.png"
              alt="Rocket dashboard"
              className="relative z-10 w-full max-w-[560px]"
            />

            {/* DOTS */}
            <div className="absolute -bottom-14 flex gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-gray-400"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-gray-400"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-gray-400"></span>
            </div>
          </div>

          {/* RIGHT – CONTENT */}
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
              What Is Rocket
            </h2>

            <p className="mt-6 text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
              Experience a variety of trading on Bitcost. You can use various
              types of coin transactions such as Spot Trade, Futures Trade,
              P2P, Staking, Mining, and margin.
            </p>

            <div className="mt-10 space-y-8 max-w-xl">
              {points.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center mt-1 text-white text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-12 w-fit bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-3 rounded-full text-sm font-medium">
              Explore More
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhatIsRocket;
