function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Menu', href: '/menu' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Contact Us', href: '/contacts' },
  ];

  return (
    <footer className="w-full bg-emerald-950 text-stone-200 border-t-4 border-emerald-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand & Description (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-800/80 text-lg shadow-inner">
                🍃
              </span>
              <h2 className="text-2xl font-extrabold text-white tracking-tight">
                Bobbi Tea Milk Tea House
              </h2>
            </div>

            <p className="text-stone-300/90 text-sm sm:text-base leading-relaxed max-w-md">
              Serving freshly brewed milk tea, handcrafted coffee, crispy snacks,
              stone-baked pizza, and hearty silog meals made to brighten your day.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300 bg-emerald-900/60 border border-emerald-800 px-3 py-1.5 rounded-full">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Open Daily • Dine-in &amp; Takeout
              </span>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex items-center text-stone-300 hover:text-white hover:translate-x-1 transition-all duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social (4 cols) */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm sm:text-base">
              <li>
                <a
                  href="tel:09451920091"
                  className="group flex items-center gap-3 text-stone-300 hover:text-white transition-colors"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-900/80 group-hover:bg-emerald-700 transition-colors">
                    📞
                  </span>
                  <div>
                    <p className="text-xs text-stone-400">Call or Text to Order</p>
                    <p className="font-semibold text-white">0945-192-0091</p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href="https://www.facebook.com/Bobbiteamilkteahouse"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-stone-300 hover:text-white transition-colors"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-900/80 group-hover:bg-emerald-700 transition-colors">
                    📘
                  </span>
                  <div>
                    <p className="text-xs text-stone-400">Follow us on Facebook</p>
                    <p className="font-semibold text-white">
                      Bobbi Tea Milk Tea House
                    </p>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-emerald-900/90 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-stone-400">
          <p>
            © {currentYear} <span className="text-stone-200 font-medium">Bobbi Tea Milk Tea House</span>. All Rights Reserved.
          </p>
          <p className="text-stone-400">
            Crafted with 🍃 &amp; fresh ingredients
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
