import herobg from '/herobg.png';
import { useNavigate } from 'react-router-dom';

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center items-center text-center overflow-hidden bg-emerald-950">
      {/* Background Image with Subtle Scale */}
      <img
        src={herobg}
        alt="Bobbi Tea Milk Tea House spread"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />

      {/* Rich Atmospheric Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-emerald-950/60 to-emerald-950/90" />

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-16 pb-12 flex flex-col items-center">
        {/* Top Brand Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/70 backdrop-blur-md border border-emerald-400/30 text-emerald-200 text-xs sm:text-sm font-semibold tracking-wide mb-6 shadow-sm">
          <span>🍃</span>
          <span>Bobbi Tea Milk Tea House</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.12] drop-shadow-sm">
          More Than Milk Tea —{' '}
          <span className="text-emerald-400">Your Favorite Spot</span> for
          Coffee, Pizza &amp; Meals
        </h1>

        {/* Subheadline */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-stone-200/95 max-w-2xl leading-relaxed font-normal">
          Freshly brewed coffee, handcrafted milk tea, crispy snacks, hearty
          silog meals, stone-baked pizza, and refreshing fruit sodas.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => navigate('/delivery')}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white px-8 py-4 rounded-full text-base sm:text-lg font-bold shadow-xl shadow-emerald-950/50 transition-all duration-200 cursor-pointer"
          >
            <span>Order Now</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/menu')}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-base sm:text-lg font-bold text-white bg-white/10 hover:bg-white hover:text-emerald-950 backdrop-blur-md border border-white/30 transition-all duration-200 cursor-pointer"
          >
            View Full Menu
          </button>
        </div>

        {/* Quick Feature Pills */}
        <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-3 gap-4 sm:gap-10 text-stone-200 text-xs sm:text-sm">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5">
            <span className="text-emerald-400 text-base">🧋</span>
            <span className="font-medium">Handcrafted Drinks</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5">
            <span className="text-emerald-400 text-base">🍳</span>
            <span className="font-medium">All-Day Silog &amp; Pizza</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5">
            <span className="text-emerald-400 text-base">🛵</span>
            <span className="font-medium">Fast Local Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
