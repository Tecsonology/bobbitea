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

function AboutUs() {
  const navigate = useNavigate();

  return (
    <section
      id="about"
      className="w-full bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-200/70"
    >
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
              🍃 About Us
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight">
              Welcome to Bobbi Tea Milk Tea House
            </h2>

            <div className="mt-6 space-y-4 text-stone-600 text-base sm:text-lg leading-relaxed">
              <p>
                <strong className="font-semibold text-stone-900">
                  Bobbi Tea Milk Tea House
                </strong>{' '}
                is your neighborhood destination for refreshing milk teas,
                flavorful coffees, crispy snacks, stone-baked pizzas, and
                satisfying silog meals. We are committed to serving quality food
                and drinks at affordable prices for students, families, and the
                local community.
              </p>

              <p>
                From our signature milk tea selections to our freshly prepared
                snacks and hearty meals, every item is made with care to give
                customers a memorable dining experience—whether you’re stopping
                by for a quick merienda or a full meal.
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
  );
}

export default AboutUs;
