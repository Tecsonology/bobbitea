const features = [
  {
    title: "Fresh Ingredients",
    description: "We use high-quality and freshly prepared ingredients daily.",
    icon: "🥤",
  },
  {
    title: "Affordable Prices",
    description: "Delicious food and drinks that won’t break the budget.",
    icon: "💸",
  },
  {
    title: "Wide Menu Variety",
    description: "From milk tea to pizza, silog meals, snacks, and more.",
    icon: "🍕",
  },
  {
    title: "Fast Service",
    description: "Quick preparation so you get your cravings faster.",
    icon: "⚡",
  },
  {
    title: "Cozy Ambience",
    description: "Perfect place to chill, study, or hang out with friends.",
    icon: "🪑",
  },
  {
    title: "Customer Favorite",
    description: "Loved by students, families, and food lovers alike.",
    icon: "⭐",
  },
];

function WhyChooseUs() {
  return (
    <section className="w-full py-20 px-6 bg-gray-50/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-wider text-green-600">
            Our Promise
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-2">
            Why <span className="text-green-600">Choose Us?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {features.map((item) => (
            <div
              key={item.title}
              className="group bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-green-50 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mt-5">
                {item.title}
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed mt-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
