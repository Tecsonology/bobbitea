import { useState, useMemo } from 'react';
import bg from './assets/backgrounds/leafbg.png';
import { menuItems } from './data/menuItems';

type MenuItem = {
  name: string;
  price?: string | number;
  details: string;
  image: string;
};

// Helper to format object keys like "silog_meals" or "fruitSoda" into "Silog Meals" / "Fruit Soda"
const formatCategoryLabel = (key: string) => {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim();
};

function Menu() {
  const categoryKeys = Object.keys(menuItems) as Array<keyof typeof menuItems>;
  const [activeKey, setActiveKey] = useState<keyof typeof menuItems>(
    categoryKeys[0]
  );
  const [searchQuery, setSearchQuery] = useState('');

  const currentItems: MenuItem[] = useMemo(() => {
    const items = (menuItems[activeKey] as MenuItem[]) || [];
    if (!searchQuery.trim()) return items;

    const q = searchQuery.toLowerCase();
    return items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q)
    );
  }, [activeKey, searchQuery]);

  const handleCategoryChange = (key: keyof typeof menuItems) => {
    setActiveKey(key);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen w-full bg-stone-50 pb-24">
      {/* Hero Banner */}
      <div className="relative w-full h-64 sm:h-72 bg-emerald-950 overflow-hidden">
        <img
          src={bg}
          alt="Leaf background"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/60 to-black/40" />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-10">
          <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 mb-3">
            🍃 Bobbi Tea Milk Tea House
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our Full Menu
          </h1>
          <p className="mt-2 text-stone-200 text-sm sm:text-base max-w-xl">
            Explore our handcrafted milk teas, freshly brewed coffee, crispy snacks,
            pizza, and hearty silog meals.
          </p>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Navigation (Horizontal scroll on mobile, Sticky sidebar on desktop) */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-stone-200/80">
            <h2 className="text-xs font-bold uppercase tracking-wider text-stone-400 px-3 mb-3 hidden lg:block">
              Categories
            </h2>

            <ul className="flex lg:flex-col gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
              {categoryKeys.map((key) => {
                const isActive = activeKey === key;
                const count = (menuItems[key] as MenuItem[])?.length ?? 0;

                return (
                  <CategoryButton
                    key={String(key)}
                    title={formatCategoryLabel(String(key))}
                    count={count}
                    isActive={isActive}
                    onClick={() => handleCategoryChange(key)}
                  />
                );
              })}
            </ul>
          </aside>

          {/* Items Display Panel */}
          <main className="lg:col-span-9">
            {/* Category Header & Search */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-stone-200/80 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                  {formatCategoryLabel(String(activeKey))}
                </h2>
                <p className="text-sm text-stone-500 mt-0.5">
                  Showing {currentItems.length}{' '}
                  {currentItems.length === 1 ? 'item' : 'items'}
                </p>
              </div>

              {/* Search Input */}
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search ${formatCategoryLabel(String(activeKey)).toLowerCase()}...`}
                  className="w-full pl-9 pr-4 py-2 text-sm bg-stone-100 border border-transparent focus:border-emerald-500 focus:bg-white rounded-xl text-stone-800 placeholder-stone-400 focus:outline-none transition-all"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm">
                  🔍
                </span>
              </div>
            </div>

            {/* Grid of Menu Items */}
            <ItemCards
              items={currentItems}
              onClearSearch={() => setSearchQuery('')}
              hasSearch={searchQuery.trim().length > 0}
            />
          </main>
        </div>
      </div>
    </div>
  );
}

export default Menu;

/* -------------------------------------------------------------------------- */
/*                               SUB-COMPONENTS                               */
/* -------------------------------------------------------------------------- */

type CategoryButtonProps = {
  title: string;
  count: number;
  isActive: boolean;
  onClick: () => void;
};

const CategoryButton = ({
  title,
  count,
  isActive,
  onClick,
}: CategoryButtonProps) => {
  return (
    <li className="shrink-0">
      <button
        type="button"
        onClick={onClick}
        className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
          isActive
            ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20'
            : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
        }`}
      >
        <span className="whitespace-nowrap">{title}</span>
        <span
          className={`text-xs px-2 py-0.5 rounded-full ${
            isActive
              ? 'bg-emerald-800 text-emerald-100'
              : 'bg-stone-100 text-stone-500'
          }`}
        >
          {count}
        </span>
      </button>
    </li>
  );
};

type ItemCardsProps = {
  items: MenuItem[];
  hasSearch: boolean;
  onClearSearch: () => void;
};

const ItemCards = ({ items, hasSearch, onClearSearch }: ItemCardsProps) => {
  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-stone-200/80 p-12 text-center">
        <p className="text-lg font-semibold text-stone-700">
          No menu items found
        </p>
        <p className="text-sm text-stone-500 mt-1">
          {hasSearch
            ? 'Try adjusting your search term or browse another category.'
            : 'Items for this category will be added soon.'}
        </p>
        {hasSearch && (
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-4 px-4 py-2 text-sm font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors cursor-pointer"
          >
            Clear search
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {items.map((item, index) => (
        <div
          key={`${item.name}-${index}`}
          className="group flex flex-col bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
        >
          {/* Image */}
          <div className="relative h-48 w-full overflow-hidden bg-stone-100">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <h3 className="text-lg font-bold text-stone-900 group-hover:text-emerald-700 transition-colors">
                {item.name}
              </h3>
              <p className="text-stone-500 text-sm mt-1.5 line-clamp-2 leading-relaxed">
                {item.details}
              </p>
            </div>

            {item.price !== undefined && item.price !== '' && (
              <div className="mt-4 pt-3.5 border-t border-stone-100 flex items-center justify-between">
                <span className="text-lg font-extrabold text-emerald-700">
                  {typeof item.price === 'number'
                    ? `₱${item.price.toFixed(2)}`
                    : item.price}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                  Available
                </span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
