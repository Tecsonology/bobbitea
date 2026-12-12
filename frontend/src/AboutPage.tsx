import { useNavigate } from 'react-router-dom';

const highlights = [
  {
    icon: '🧋',
    stat: '50+',
    title: 'Menu Choices',
    description:
      'From classic milk teas and fruit sodas to stone-baked pizzas and hearty silog meals.',
  },
  {
    icon: '🍃',
    stat: 'Fresh',
    title: 'Ingredients Daily',
    description:
      'Brewed and prepared fresh every single day so every cup and plate hits the spot.',
  },
  {
    icon: '💛',
    stat: '100%',
    title: 'Customer Focused',
    description:
      'Friendly neighborhood service and student- and family-friendly prices you can count on.',
  },
];

const values = [
  {
    icon: '🔥',
    title: 'Made Fresh to Order',
    description:
      'Every cup is shaken fresh and every pizza or silog plate is cooked upon order—never sitting under a heat lamp.',
  },
  {
    icon: '💸',
    title: 'Student & Family Friendly',
    description:
      'Generous servings priced fairly so barkadas, students, and families in Malibay can hang out without overspending.',
  },
  {
    icon: '🛋️',
    title: 'A True Neighborhood Hangout',
    description:
      'Built to be a welcoming spot whether you are cramming for exams, catching up with friends, or grabbing quick merienda.',
  },
];

const favorites = [
  {
    category: 'Handcrafted Drinks',
    items: 'Classic Milk Tea, Okinawa, Wintermelon, Fruit Sodas & Iced Coffee',
    icon: '🧋',
  },
  {
    category: 'All-Day Silog Meals',
    items: 'Tapsilog, Tocilog, Longsilog, Bangsilog & Crispy Chicken Meals',
    icon: '🍳',
  },
  {
    category: 'Stone-Baked Pizza & Snacks',
    items: 'Hawaiian, Pepperoni, All-Meat Pizza, Fries, Nachos & Mojos',
    icon: '🍕',
  },
];

function AboutPage() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen w-full bg-white text-stone-900">
      {/* Page Header Banner */}
      <section className="relative bg-emerald-950 text-white pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-emerald-950/80 to-emerald-950" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-300 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-5">
            <span>🍃</span>
            <span>Our Story</span>
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
            More Than Just a{' '}
            <span className="text-emerald-400">Milk Tea House</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg md:text-xl text-stone-200/90 max-w-2xl mx-auto leading-relaxed">
            Serving Malibay, Pasay City with freshly brewed drinks, stone-baked
            pizza, and comforting all-day meals made for every craving.
          </p>
        </div>
      </section>

      {/* Main Story & Highlights Section */}
      <section className="w-full bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/70">
        <div className="max-w-7xl mx-auto">
          {/* Story Split Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Image Column */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-stone-200/80 bg-emerald-950 group">
                <img
                  src="/profile.png"
                  alt="Bobbi Tea Milk Tea House"
                  className="w-full h-[360px] sm:h-[440px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-md border border-stone-200/60">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    📍 Malibay, Pasay City
                  </p>
                  <p className="text-sm font-bold text-stone-900 mt-0.5">
                    Your Everyday Hangout &amp; Comfort Food Spot
                  </p>
                </div>
              </div>
            </div>

            {/* Narrative Column */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-800 mb-4">
                🧋 Who We Are
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight">
                Welcome to Bobbi Tea Milk Tea House
              </h2>

              <div className="mt-6 space-y-4 text-stone-600 text-base sm:text-lg leading-relaxed">
                <p>
                  <strong className="font-semibold text-stone-900">
                    Bobbi Tea Milk Tea House
                  </strong>{' '}
                  started with a simple idea: create a cozy neighborhood spot
                  where you don’t have to choose between great drinks and a
                  satisfying meal.
                </p>

                <p>
                  Whether you are craving handcrafted milk tea, freshly brewed
                  coffee, crispy snacks, stone-baked pizzas, or hearty silog
                  meals, we serve quality favorites at prices designed for
                  students, families, and the local community.
                </p>

                <p>
                  From quick afternoon merienda runs to late-day barkada
                  hangouts, every order is prepared fresh so you leave full,
                  refreshed, and ready to come back.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-stone-100 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/menu')}
                  className="group inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white px-7 py-3.5 rounded-full text-base font-bold shadow-md shadow-emerald-600/20 transition-all duration-200 cursor-pointer"
                >
                  <span>Explore Full Menu</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center justify-center bg-stone-100 hover:bg-stone-200 text-stone-800 px-7 py-3.5 rounded-full text-base font-bold transition-colors cursor-pointer"
                >
                  Visit Our Store
                </button>
              </div>
            </div>
          </div>

          {/* Highlights / Stats Bar */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="bg-stone-50 rounded-2xl border border-stone-200/80 p-7 hover:bg-white hover:shadow-md transition-all duration-300 flex items-start gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100/80 text-2xl">
                  {item.icon}
                </span>
                <div>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-emerald-700 tracking-tight">
                      {item.stat}
                    </h3>
                    <span className="text-base font-bold text-stone-900">
                      {item.title}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-stone-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Stand For */}
      <section className="w-full bg-stone-50 py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/70">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-bold uppercase tracking-wider text-emerald-700">
              Our Promise
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mt-2">
              What Makes Bobbi Tea Special
            </h2>
            <p className="mt-3 text-stone-600 text-base sm:text-lg">
              Three simple commitments behind every cup we shake and every plate
              we serve.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val) => (
              <div
                key={val.title}
                className="bg-white rounded-2xl border border-stone-200/80 p-8 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-3xl">
                  {val.icon}
                </span>
                <h3 className="text-xl font-bold text-stone-900 mt-5">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-stone-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's on the Table */}
      <section className="w-full bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-emerald-700">
                All-in-One Cravings
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mt-2">
                Something for Every Appetite
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('/menu')}
              className="self-start md:self-auto text-emerald-700 hover:text-emerald-800 font-bold text-base inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Browse Full Menu</span>
              <span>→</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {favorites.map((fav) => (
              <div
                key={fav.category}
                className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-7 hover:bg-white hover:shadow-md transition-all duration-300"
              >
                <div className="text-4xl">{fav.icon}</div>
                <h3 className="text-xl font-bold text-stone-900 mt-4">
                  {fav.category}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-stone-600 leading-relaxed">
                  {fav.items}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Visit / Order Banner */}
          <div className="mt-16 bg-emerald-900 rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Drop By or Order Your Favorites Today
            </h2>
            <p className="mt-3 text-stone-200/90 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
              Visit us in Malibay, Pasay City or order online for fast local
              delivery straight to your door.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/delivery')}
                className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold px-7 py-3.5 rounded-full shadow-md transition cursor-pointer"
              >
                Order Delivery Now
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold px-7 py-3.5 rounded-full transition cursor-pointer"
              >
                Get Directions &amp; Hours
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
