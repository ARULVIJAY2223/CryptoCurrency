import MiniChart from "./MiniChart";

const tabs = [
  "Crypto",
  "DeFi",
  "BSC",
  "NFT",
  "Metaverse",
  "Polkadot",
  "Solana",
  "Opensea",
  "Makersplace",
];

const coins = [
  {
    name: "Bitcoin",
    symbol: "BTC/USD",
    price: "USD 46,168.95",
    volume: "36,641.20",
    change: "-0.79%",
    down: true,
    chart: [20, 22, 21, 23, 24, 23, 25],
  },
  {
    name: "Ethereum",
    symbol: "ETH/USD",
    price: "USD 3,480.04",
    volume: "36,641.20",
    change: "+10.55%",
    down: false,
    active: true,
    chart: [18, 20, 22, 25, 27, 29, 30],
  },
  {
    name: "Tether",
    symbol: "USDT/USD",
    price: "USD 1.00",
    volume: "36,641.20",
    change: "-0.01%",
    down: true,
    chart: [10, 10, 10, 10, 10, 10, 10],
  },
  {
    name: "BNB",
    symbol: "BNB/USD",
    price: "USD 443.56",
    volume: "36,641.20",
    change: "-1.24%",
    down: true,
    chart: [30, 29, 28, 27, 26, 25, 24],
  },
];

const CryptoCards = () => {
  return (
    <section className="w-full -mt-20 relative z-10">
      <div className="max-w-[1300px] mx-auto px-6">

        {/* MAIN CONTAINER */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 transition-colors duration-300">

          {/* TABS */}
          <div className="flex flex-wrap gap-3 border-b dark:border-gray-800 pb-4">
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`px-4 py-1.5 text-sm rounded-full font-medium transition
                  ${tab === "Crypto"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {coins.map((coin, index) => (
              <div
                key={index}
                className={`rounded-2xl p-6 transition overflow-visible
                  ${coin.active
                    ? "bg-white dark:bg-gray-800 shadow-xl scale-105"
                    : "bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
              >
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                  {coin.name}
                  <span className="ml-2 text-xs text-gray-400">
                    {coin.symbol}
                  </span>
                </p>

                <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                  {coin.price}
                </h3>

                <div className="mt-3 flex items-center gap-3">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {coin.volume}
                  </span>

                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full
                      ${coin.down
                        ? "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
                        : "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
                      }`}
                  >
                    {coin.change}
                  </span>
                </div>

                {/* MINI CHART */}
                <div className="mt-4">
                  <MiniChart
                    data={coin.chart}
                    positive={!coin.down}
                  />
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default CryptoCards;
