const MobileApp = () => {
  return (
    <section className="w-full bg-white dark:text-white py-24">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 leading-tight">
              Free Your Money & Invest <br /> With Confident
            </h2>

            <p className="mt-4 text-gray-500 max-w-xl">
              With Crypto Trade, you can be sure your trading skills are matched
            </p>

            {/* POINTS */}
            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    Buy, Sell, And Trade On The Go
                  </h4>
                  <p className="mt-1 text-sm text-gray-500">
                    Manage your holdings from your mobile device
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    Take Control Of Your Wealth
                  </h4>
                  <p className="mt-1 text-sm text-gray-500">
                    Rest assured you (and only you) have access to your funds
                  </p>
                </div>
              </div>
            </div>

            {/* STORE BUTTONS */}
            <div className="mt-8 flex gap-4">
              <img
                src="/store/google-play.png"
                alt="Google Play"
                className="h-8 cursor-pointer"
              />
              <img
                src="/store/app-store.png"
                alt="App Store"
                className="h-8 cursor-pointer"
              />
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center items-center">
            <img
              src="/mobile/phone.png"
              alt="Mobile App"
              className="relative z-10 w-full max-w-[280px]"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default MobileApp;
