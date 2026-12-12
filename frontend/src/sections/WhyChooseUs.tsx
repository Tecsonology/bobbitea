import React from "react";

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
    <div className="w-full flex justify-center items-center py-20">
      <div className="w-[70%]">
        <h1 className="text-5xl font-bold text-green-600 text-center">
          Why Choose Us?
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
            >
              <div className="text-4xl">{item.icon}</div>

              <h2 className="text-xl font-bold mt-3">
                {item.title}
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default WhyChooseUs;