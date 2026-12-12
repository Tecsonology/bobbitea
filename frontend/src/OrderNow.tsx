import bg from './assets/backgrounds/leafbg.png';
import { useNavigate } from 'react-router-dom';

const deliveryPartners = [
  {
    name: 'foodpanda',
    href: 'https://foodpanda.ph',
    logo: '/foodpandalogo.png',
    tagline: 'Fast doorstep delivery via foodpanda',
    accentHover: 'hover:border-pink-400/70 hover:shadow-pink-500/10',
    badgeClass: 'bg-pink-50 text-pink-700 group-hover:bg-pink-600 group-hover:text-white',
  },
  {
    name: 'GrabFood',
    href: 'https://food.grab.com',
    logo: '/grabfoodlogo.png',
    tagline: 'Quick & reliable delivery via GrabFood',
    accentHover: 'hover:border-emerald-400/70 hover:shadow-emerald-500/10',
    badgeClass: 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white',
  },
];

function OrderNow() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-stone-50 flex flex-col items-center pb-24">
      {/* Hero Banner (Matches Menu Page) */}
      <div className="relative w-full h-64 sm:h-72 bg-emerald-950 overflow-hidden">
        <img
          src={bg}
          alt="Leaf background"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/60 to-black/40" />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-10">
          <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 mb-3">
            🛵 Fast &amp; Fresh Delivery
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Order Delivery
          </h1>
          <p className="mt-2 text-stone-200 text-sm sm:text-base max-w-xl">
            Craving milk tea, coffee, pizza, or silog meals? Get your Bobbi Tea
            favorites delivered straight to your door.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-800 mb-3">
            🍃 Choose Your Platform
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Order Now
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600">
            Select your preferred delivery partner below to browse our menu and
            place your order.
          </p>
        </div>

        {/* Delivery Partner Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {deliveryPartners.map((partner) => (
            <a
              key={partner.name}
              href={partner.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col items-center justify-between bg-white rounded-2xl border border-stone-200/80 p-8 sm:p-10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${partner.accentHover}`}
            >
              {/* Logo Container */}
              <div className="h-32 sm:h-40 w-full flex items-center justify-center p-4">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-full max-w-[240px] sm:max-w-[280px] object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Card Footer */}
              <div className="w-full pt-6 mt-4 border-t border-stone-100 flex flex-col items-center text-center gap-3">
                <p className="text-sm text-stone-500">{partner.tagline}</p>
                <span
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-colors duration-200 ${partner.badgeClass}`}
                >
                  <span>Order on {partner.name}</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Direct Call / Pickup Callout */}
        <div className="mt-10 bg-emerald-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="text-center sm:text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Prefer Pickup or Direct Order?
            </p>
            <h3 className="text-xl sm:text-2xl font-bold mt-1">
              Call or Text Us Directly
            </h3>
            <p className="text-sm text-stone-300 mt-1">
              Advance orders for store pickup or local inquiries are always welcome.
            </p>
          </div>

          <a
            href="tel:09451920091"
            className="shrink-0 inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3.5 rounded-full transition-colors shadow-lg shadow-emerald-950/50"
          >
            <span>📞</span>
            <span>0945-192-0091</span>
          </a>
        </div>

        {/* Back to Menu CTA */}
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => navigate('/menu')}
            className="group inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 px-7 py-3.5 rounded-full text-base font-bold shadow-sm transition-all duration-200 cursor-pointer"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-1">
              ←
            </span>
            <span>Back to Full Menu</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderNow;
