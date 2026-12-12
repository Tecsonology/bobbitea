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
    <section className="w-full py-20 px-6 bg-gray-50">
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-600">
            Experience
          </h2>

          <p className="text-gray-500 mt-4 leading-relaxed">
            More than just food and drinks — it’s a lifestyle experience.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">
          {experiences.map((item) => (
            <div
              key={item.title}
              className="group bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-green-50 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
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

        {/* Signature Highlight Section */}
        <div className="mt-14 bg-green-600 rounded-2xl p-8 sm:p-10 text-center text-white shadow-md">
          <h3 className="text-2xl sm:text-3xl font-bold">
            Your Favorite Spot for Every Craving
          </h3>

          <p className="mt-3 text-white/85 max-w-2xl mx-auto leading-relaxed">
            Whether you&apos;re here for milk tea, coffee, pizza, or a full meal —
            we&apos;ve got something special waiting for you.
          </p>
        </div>
      </div>
    </section>
  );
}

export default SignatureExperience;
