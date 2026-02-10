import MiniChart from "./MiniChart";

const coins = [
  {
    id: 1,
    name: "Bitcoin",
    symbol: "BTC",
    price: "$56,623.54",
    change: "+1.45%",
    positive: true,
    active: false,
    chart: [20, 22, 21, 23, 25, 24, 27],
  },
  {
    id: 2,
    name: "Ethereum",
    symbol: "ETH",
    price: "$56,623.54",
    change: "-5.12%",
    positive: false,
    active: true,
    chart: [30, 28, 27, 26, 15, 24, 3],
  },
  {
    id: 3,
    name: "Binance",
    symbol: "BNB",
    price: "$56,623.54",
    change: "-3.75%",
    positive: false,
    active: false,
    chart: [24, 23, 22, 21, 12, 20, 9],
  },
  {
    id: 4,
    name: "Tether",
    symbol: "USDT",
    price: "$56,623.54",
    change: "+1.45%",
    positive: true,
    active: false,
    chart: [10, 10, 3, 10, 70, 10, 10],
  },
  {
    id: 5,
    name: "Solana",
    symbol: "SQL",
    price: "$56,623.54",
    change: "+1.45%",
    positive: true,
    active: false,
    chart: [10, 20, 10, 10, 10, 7, 10],
  },
  {
    id: 6,
    name: "XRP",
    symbol: "XRP",
    price: "$56,623.54",
    change: "+1.45%",
    positive: false,
    active: false,
    chart: [15, 10, 8, 6, 10, 5, 3],
  },
  {
    id: 7,
    name: "Cardano",
    symbol: "ADA",
    price: "$56,623.54",
    change: "+1.45%",
    positive: true,
    active: false,
    chart: [10, 20, 30, 10, 50, 10, 80],
  },{
    id: 8,
    name: "Avalanche",
    symbol: "AVAX",
    price: "$56,623.54",
    change: "+1.45%",
    positive: true,
    active: false,
    chart: [10, 30, 10, 70, 10, 40, 100],
  },
];

const MarketUpdate = () => {
  return (
    <section id="market" className="w-full bg-white dark:bg-black py-16 transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-6">

        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Market Update
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="text-left text-sm text-gray-500 dark:text-gray-400 border-b dark:border-gray-800">
                <th className="py-4">#</th>
                <th>Name</th>
                <th>Last Price</th>
                <th>24h %</th>
                <th>Market Cap</th>
                <th>Last 7 Days</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {coins.map((coin) => (
                <tr
                  key={coin.id}
                  className={`border-b dark:border-gray-800 text-sm overflow-visible transition-colors
                    ${coin.active
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-900 dark:text-gray-200"
                    }`}
                >
                  <td className="py-6">{coin.id}</td>

                  <td className="font-medium">
                    {coin.name}
                    <span
                      className={`ml-2 text-xs ${coin.active ? "text-blue-200" : "text-gray-400"
                        }`}
                    >
                      {coin.symbol}
                    </span>
                  </td>

                  <td>{coin.price}</td>

                  <td
                    className={`font-medium ${coin.positive
                      ? "text-green-500"
                      : "text-red-500"
                      }`}
                  >
                    {coin.change}
                  </td>

                  <td>$880,423,640,582</td>

                  <td className="py-4">
                    <MiniChart
                      data={coin.chart}
                      positive={coin.positive}
                    />
                  </td>

                  <td>
                    <button
                      className={`px-4 py-1.5 rounded-full border text-sm transition
                        ${coin.active
                          ? "border-white text-white"
                          : "border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800"
                        }`}
                    >
                      Trade
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </section>
  );
};

export default MarketUpdate;
