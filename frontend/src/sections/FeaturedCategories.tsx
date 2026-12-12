import { useState } from 'react';

import Pizza from '../assets/categories/pizza.png';
import Coffee from '../assets/categories/coffee.png';
import FruitSoda from '../assets/categories/fruitsoda.png';
import Silog from '../assets/categories/sillog.png';
import Snacks from '../assets/categories/snacks.png';

import { menuItems } from '../data/menuItems';
import type { MenuItem, Category } from '../types/menu';

const categories: Category[] = [
  {
    title: 'Pizza',
    image: Pizza,
    menuCode: menuItems.pizza,
  },
  {
    title: 'Coffee',
    image: Coffee,
    menuCode: menuItems.coffee_bob,
  },
  {
    title: 'Silog',
    image: Silog,
    menuCode: menuItems.silog_meals,
  },
  {
    title: 'Fruit Soda',
    image: FruitSoda,
    menuCode: menuItems.fruitSoda,
  },
  {
    title: 'Snacks',
    image: Snacks,
    menuCode: menuItems.snacks,
  },
  // Note: Remove or replace these duplicates with real categories when ready
  {
    title: 'Snacks 2',
    image: Snacks,
    menuCode: menuItems.snacks,
  },
  {
    title: 'Snacks 3',
    image: Snacks,
    menuCode: menuItems.snacks,
  },
  {
    title: 'Snacks 4',
    image: Snacks,
    menuCode: menuItems.snacks,
  },
];

function FeaturedCategories() {
  const [activeTitle, setActiveTitle] = useState<string | null>(null);

  const selectedCategory = categories.find((cat) => cat.title === activeTitle);

  const handleSelectCategory = (title: string) => {
    // Toggle off if clicking the already active category
    setActiveTitle((prev) => (prev === title ? null : title));
  };

  return (
    <section className="w-full bg-stone-50 py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-800 mb-3">
            🍃 Fresh &amp; Delicious
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight">
            Featured Categories
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600">
            Tap a category below to explore our freshly prepared menu items.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((item, index) => (
            <CategoryCard
              key={`${item.title}-${index}`}
              title={item.title}
              image={item.image}
              isActive={activeTitle === item.title}
              hasAnyActive={activeTitle !== null}
              onClick={() => handleSelectCategory(item.title)}
            />
          ))}
        </div>

        {/* Expanded Menu Items Drawer */}
        {selectedCategory && (
          <div className="mt-10 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-stone-200/80 transition-all">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4 mb-6">
              <div>
                <h3 className="text-2xl font-bold text-stone-900">
                  {selectedCategory.title} Menu
                </h3>
                <p className="text-sm text-stone-500">
                  Showing {selectedCategory.menuCode.length} items
                </p>
              </div>
              <button
                onClick={() => setActiveTitle(null)}
                className="text-sm font-medium text-stone-500 hover:text-stone-800 bg-stone-100 hover:bg-stone-200 px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                Close ✕
              </button>
            </div>

            <ItemCards items={selectedCategory.menuCode} />
          </div>
        )}

        {/* Primary Call to Action */}
        <div className="mt-14 flex justify-center">
          <button className="group inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg shadow-emerald-600/25 transition-all duration-200 cursor-pointer">
            <span>ORDER NOW</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default FeaturedCategories;

/* -------------------------------------------------------------------------- */
/*                               SUB-COMPONENTS                               */
/* -------------------------------------------------------------------------- */

type CategoryCardProps = {
  title: string;
  image: string;
  isActive: boolean;
  hasAnyActive: boolean;
  onClick: () => void;
};

const CategoryCard = ({
  title,
  image,
  isActive,
  hasAnyActive,
  onClick,
}: CategoryCardProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative w-full overflow-hidden rounded-2xl text-left transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/50 ${
        hasAnyActive ? 'h-24 sm:h-28' : 'h-40 sm:h-48'
      } ${
        isActive
          ? 'ring-4 ring-emerald-500 shadow-lg scale-[1.02]'
          : 'shadow-md hover:shadow-xl hover:-translate-y-1'
      }`}
    >
      {/* Background Image with Smooth Zoom */}
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
      />

      {/* Gradient Overlay */}
      <div
        className={`absolute inset-0 transition-colors duration-300 ${
          isActive
            ? 'bg-emerald-900/75'
            : 'bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:from-emerald-950/85 group-hover:via-emerald-900/50'
        }`}
      />

      {/* Card Label */}
      <div className="relative z-10 flex h-full flex-col justify-end p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide drop-shadow-sm">
            {title}
          </h3>
          {isActive && (
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          )}
        </div>
      </div>
    </button>
  );
};

type ItemCardsProps = {
  items: MenuItem[];
};

const ItemCards = ({ items }: ItemCardsProps) => {
  if (!items || items.length === 0) {
    return (
      <p className="text-center text-stone-500 py-8">
        No items available in this category right now.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item, idx) => (
        <div
          key={`${item.name}-${idx}`}
          className="group flex flex-col bg-white rounded-xl border border-stone-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
        >
          <div className="relative h-44 w-full overflow-hidden bg-stone-100">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between p-4">
            <div>
              <h4 className="text-lg font-bold text-stone-900 group-hover:text-emerald-700 transition-colors">
                {item.name}
              </h4>
              <p className="text-stone-500 text-sm mt-1 line-clamp-2">
                {item.details}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
              <span className="text-lg font-extrabold text-emerald-700">
                {typeof item.price === 'number' ? `₱${item.price}` : item.price}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                Available
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
