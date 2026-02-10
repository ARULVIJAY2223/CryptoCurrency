import download from "../assets/how/download.png";
import wallet from "../assets/how/wallet.png";
import trading from "../assets/how/trading.png";
import earn from "../assets/how/earn.png";

const steps = [
  {
    step: "STEP 1",
    title: "Download",
    desc: "Stacks is a production-ready library of stackable content blocks built in React Native.",
    icon: download,
  },
  {
    step: "STEP 2",
    title: "Connect Wallet",
    desc: "Stacks is a production-ready library of stackable content blocks built in React Native.",
    icon: wallet,
  },
  {
    step: "STEP 3",
    title: "Start Trading",
    desc: "Stacks is a production-ready library of stackable content blocks built in React Native.",
    icon: trading,
  },
  {
    step: "STEP 4",
    title: "Earn Money",
    desc: "Stacks is a production-ready library of stackable content blocks built in React Native.",
    icon: earn,
  },
];

const HowItWork = () => {
  return (
    <section id="how" className="w-full bg-white dark:bg-black py-24 transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-6">

        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
            How It Work
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400">
            Stacks is a production-ready library of stackable
            content blocks built in React Native.
          </p>
        </div>

        {/* STEPS */}
        <div className="relative mt-20">

          {/* DOTTED LINE (DESKTOP ONLY) */}
          <div className="hidden lg:block absolute top-[55px] left-0 right-0">
            <div className="flex justify-between items-center px-32">
              {[1, 2, 3].map((_, i) => (
                <div
                  key={i}
                  className="flex-1 border-t border-dashed border-blue-300 mx-6"
                ></div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 text-center">
            {steps.map((item, index) => (
              <div key={index} className="relative">

                {/* ICON */}
                <div className="w-24 h-24 mx-auto flex items-center justify-center">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-20 h-20 object-contain"
                  />
                </div>

                {/* TEXT */}
                <p className="mt-6 text-xs tracking-widest text-gray-400 font-semibold">
                  {item.step}
                </p>

                <h3 className="mt-2 text-lg font-semibold text-gray-900 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {item.desc}
                </p>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default HowItWork;
