import React from "react";

const promos = [
  {
    title: "2 Medium Milk Teas",
    description: "Get 2 Medium Milk Teas for only ₱89.",
    tag: "PROMO ALERT",
    color: "bg-red-500",
  },
  {
    title: "2 Large Milk Teas",
    description: "Get 2 Large Milk Teas for only ₱100.",
    tag: "BEST SELLER",
    color: "bg-green-500",
  },
];

function Promotions() {
  return (
    <div className="w-full flex justify-center items-center py-20 bg-gray-50">
      <div className="w-[70%]">
        <h1 className="text-5xl font-bold text-green-600 text-center">
          Promos
        </h1>

        <p className="text-center text-gray-500 mt-3">
          Enjoy special deals and limited-time offers.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {promos.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition relative overflow-hidden"
            >
              {/* Tag */}
              <span
                className={`text-white text-xs px-3 py-1 rounded-full ${item.color}`}
              >
                {item.tag}
              </span>

              <h2 className="text-xl font-bold mt-4">
                {item.title}
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                {item.description}
              </p>

              <button className="mt-5 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                Order Now
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-green-600 rounded-2xl p-10 text-center text-white">
          <h2 className="text-3xl font-bold">
            Don’t Miss Out on These Deals!
          </h2>

          <p className="mt-3 text-white/80">
            Limited-time promos available while supplies last.
          </p>

          <button className="mt-6 bg-white text-green-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition">
            View Full Menu
          </button>
        </div>
      </div>
    </div>
  );
}

export default Promotions;