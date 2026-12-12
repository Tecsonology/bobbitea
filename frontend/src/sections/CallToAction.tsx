
function CallToAction() {
  return (
    <div className="w-full flex justify-center items-center py-20">
      <div className="w-[70%] bg-green-600 flex flex-col items-center justify-center rounded-2xl py-20 px-6 text-center shadow-lg">
        
        <h1 className="text-5xl font-bold text-white">
          Hungry?
        </h1>

        <p className="text-lg text-white/90 mt-4 max-w-xl">
          Visit us today and discover your next favorite meal — from milk tea,
          coffee, pizza, snacks, silog meals, and more.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mt-10">
          <button className="bg-white text-green-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition">
            View Menu
          </button>

          <button className="bg-black/20 backdrop-blur-lg border border-white/20 text-white font-semibold px-6 py-3 rounded-lg hover:bg-black/30 transition">
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default CallToAction;