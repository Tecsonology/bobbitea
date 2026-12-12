import React from "react";

const experiences = [
  {
    title: "Chill with Friends",
    description:
      "A cozy space perfect for bonding, studying, or just hanging out.",
    icon: "🧋",
  },
  {
    title: "Food Cravings Solved",
    description:
      "From milk tea to pizza, silog meals, snacks, and coffee — everything in one place.",
    icon: "🍕",
  },
  {
    title: "Refreshing Drinks",
    description:
      "Handcrafted milk tea and fruit sodas made fresh for every order.",
    icon: "🥤",
  },
];

function SignatureExperience() {
  return (
    <div className="w-full flex justify-center items-center py-20 bg-gray-50">
      <div className="w-[70%]">
        <h1 className="text-5xl font-bold text-green-600 text-center">
          Experience
        </h1>

        <p className="text-center text-gray-500 mt-4">
          More than just food and drinks — it’s a lifestyle experience.
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {experiences.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition"
            >
              <div className="text-5xl">{item.icon}</div>

              <h2 className="text-xl font-bold mt-4">
                {item.title}
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Signature Highlight Section */}
        <div className="mt-16 bg-green-600 rounded-2xl p-10 text-center text-white">
          <h2 className="text-3xl font-bold">
            Your Favorite Spot for Every Craving
          </h2>

          <p className="mt-3 text-white/80">
            Whether you're here for milk tea, coffee, pizza, or a full meal —
            we’ve got something special waiting for you.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignatureExperience;