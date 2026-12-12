function CallToAction() {
  return (
    <section className="w-full px-6 mb-25">
      <div className="w-full max-w-5xl mx-auto bg-green-600 flex flex-col items-center justify-center rounded-2xl py-16 sm:py-20 px-6 text-center shadow-lg">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          Hungry?
        </h2>

        <p className="text-base sm:text-lg text-white/90 mt-4 max-w-xl leading-relaxed">
          Visit us today and discover your next favorite meal — from milk tea,
          coffee, pizza, snacks, silog meals, and more.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8 sm:mt-10">
          <button
            type="button"
            className="bg-white text-green-600 font-semibold px-6 py-3 rounded-xl shadow-sm hover:bg-gray-50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            View Menu
          </button>

          <button
            type="button"
            className="bg-black/20 backdrop-blur-lg border border-white/25 text-white font-semibold px-6 py-3 rounded-xl hover:bg-black/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            Order Now
          </button>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
