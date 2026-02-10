const Testimonials = () => {
  return (
    <section className="w-full bg-white dark:bg-black py-28 transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-4xl font-bold text-black dark:text-white leading-tight">
              Our Customers Love <br /> What We Do
            </h2>

            <p className="mt-6 text-gray-400 max-w-md">
              Transform your idea into reality with Finsweet.
            </p>

            <p className="mt-4 text-sm text-gray-500 dark:text-gray-500 max-w-md leading-relaxed">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout.
            </p>

            {/* DOTS */}
            <div className="mt-10 flex gap-4">
              <span className="w-12 h-12 rounded-full bg-gray-300 dark:bg-gray-700"></span>
              <span className="w-12 h-12 rounded-full bg-gray-400 dark:bg-gray-600"></span>
              <span className="w-12 h-12 rounded-full bg-gray-500 dark:bg-gray-500"></span>
            </div>

            <p className="mt-6 text-blue-500 text-sm font-medium">
              30+ Customer Reviews
            </p>
          </div>

          {/* RIGHT CARD */}
          <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-10 transition-colors duration-300">

            {/* BLUE STRIP */}
            <div className="absolute left-0 top-0 bottom-0 w-2 bg-blue-600 rounded-l-2xl"></div>

            {/* QUOTE */}
            <p className="text-lg font-semibold text-gray-900 dark:text-gray-200 leading-relaxed">
              “Great course I really enjoyed it and the course was way easy to
              learn with very good explanations of the code, I could easily
              understand and develop applications with the knowledge gathered
              during the course.”
            </p>

            {/* USER */}
            <div className="mt-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-300"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Johnny Andro
                  </h4>
                  <p className="text-sm text-gray-500">
                    Director, Company
                  </p>
                </div>
              </div>

              {/* LOGO PLACEHOLDER */}
              <div className="text-gray-400 font-semibold">
                logipsum
              </div>
            </div>

            {/* QUOTE ICON */}
            <div className="absolute top-6 right-6 text-blue-600 text-5xl font-bold">
              “
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
