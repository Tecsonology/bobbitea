import { useNavigate } from 'react-router-dom';
import { menuItems } from '../data/menuItems';
import leafbg from '../assets/backgrounds/leafbg.png';

type MenuItem = {
  name: string;
  price?: string | number;
  details: string;
  image: string;
};

type BestSellerCardProps = MenuItem & {
  rank: number;
};

const BestSellerCard = ({
  name,
  price,
  details,
  image,
  rank,
}: BestSellerCardProps) => {
  const formattedPrice =
    price === undefined || price === ''
      ? null
      : typeof price === 'number'
        ? `₱${price.toFixed(2)}`
        : String(price).startsWith('₱')
          ? price
          : `₱${price}`;

  return (
    <div className="group flex flex-col bg-emerald-950/55 backdrop-blur-md border border-white/15 hover:border-emerald-400/50 rounded-2xl shadow-xl overflow-hidden hover:-translate-y-1.5 transition-all duration-300">
      {/* Image Container */}
      <div className="relative h-48 w-full overflow-hidden bg-emerald-950">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-transparent to-transparent" />

        {/* Top Rank / Favorite Badge */}
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-950/80 backdrop-blur-md text-emerald-300 border border-emerald-400/30 shadow-sm">
          <span>⭐</span>
          <span>#{rank} Best Seller</span>
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
            {name}
          </h3>
          <p className="text-stone-300/90 text-sm mt-1.5 line-clamp-2 leading-relaxed">
            {details}
          </p>
        </div>

        {formattedPrice && (
          <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between">
            <span className="text-lg sm:text-xl font-extrabold text-emerald-300">
              {formattedPrice}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200 bg-emerald-500/20 border border-emerald-400/20 px-2.5 py-1 rounded-md">
              Popular
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

function BestSeller() {
  const navigate = useNavigate();

  const bestSellers: MenuItem[] = [
    ...menuItems.coffee_bob.slice(0, 1),
    ...menuItems.coffee_bob.slice(0, 1),
    ...menuItems.pizza.slice(0, 1),
    ...menuItems.silog_meals.slice(0, 1),
  ];

  return (
    <section
      id="best-sellers"
      className="relative w-full bg-emerald-950 py-20 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Botanical Background */}
      <img
        src={leafbg}
        alt="Leaf background"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />

      {/* Rich Emerald Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/85 via-emerald-900/75 to-emerald-950/90" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 mb-3">
            🔥 Crowd Favorites
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Our Best Sellers
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-300">
            The top-ordered drinks and comfort meals our regulars keep coming
            back for.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((item, index) => (
            <BestSellerCard
              key={`${item.name}-${index}`}
              rank={index + 1}
              {...item}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => navigate('/menu')}
            className="group inline-flex items-center gap-2 bg-white hover:bg-emerald-50 active:scale-[0.98] text-emerald-950 px-8 py-4 rounded-full text-base sm:text-lg font-bold shadow-xl shadow-black/25 transition-all duration-200 cursor-pointer"
          >
            <span>See Full Menu</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default BestSeller;
