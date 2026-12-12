import bg from './assets/backgrounds/leafbg.png';

function ContactUs() {
  return (
    <div className="min-h-screen w-full bg-stone-50 pb-24">
      {/* Hero Banner (Matches Menu & OrderNow Pages) */}
      <div className="relative w-full h-64 sm:h-72 bg-emerald-950 overflow-hidden">
        <img
          src={bg}
          alt="Leaf background"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/60 to-black/40" />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-10">
          <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 mb-3">
            📍 Malibay, Pasay City
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Contact Us
          </h1>
          <p className="mt-2 text-stone-200 text-sm sm:text-base max-w-xl">
            Drop by for a fresh cup, call ahead for pickup, or reach out with
            any questions—we’d love to hear from you.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Top Grid: Storefront Image + Contact Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Storefront Image Card */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[320px] sm:min-h-[400px] rounded-2xl overflow-hidden shadow-md border border-stone-200/80 bg-emerald-950 group">
              <img
                src="/profile.png"
                alt="Bobbi Tea Milk Tea House Store"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300 bg-emerald-900/80 backdrop-blur-sm border border-emerald-700/60 px-3 py-1 rounded-full mb-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Open Daily • 8:00 AM – 10:00 PM
                </span>
                <p className="text-lg font-bold">Bobbi Tea Milk Tea House</p>
                <p className="text-sm text-stone-300">Malibay, Pasay City</p>
              </div>
            </div>
          </div>

          {/* Contact Info Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-stone-200/80 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Store Information
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-1">
                Bobbi Tea Milk Tea House
              </h2>
              <p className="text-stone-500 text-sm sm:text-base mt-2">
                Serving freshly brewed milk tea, coffee, snacks, pizza, and
                hearty silog meals in Pasay City.
              </p>

              {/* Details Grid */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 text-lg">
                    📍
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      Address
                    </p>
                    <p className="font-semibold text-stone-900 mt-0.5">
                      Malibay, Pasay City
                    </p>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Metro Manila, Philippines
                    </p>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 text-lg">
                    🕒
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      Opening Hours
                    </p>
                    <p className="font-semibold text-stone-900 mt-0.5">
                      Monday – Sunday
                    </p>
                    <p className="text-sm text-emerald-700 font-medium">
                      8:00 AM – 10:00 PM
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <a
                  href="tel:09451920091"
                  className="group flex items-start gap-3.5 rounded-xl p-2 -m-2 hover:bg-stone-50 transition-colors"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 group-hover:bg-emerald-600 group-hover:text-white text-emerald-700 text-lg transition-colors">
                    📞
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      Phone / Inquiries
                    </p>
                    <p className="font-semibold text-stone-900 group-hover:text-emerald-700 transition-colors mt-0.5">
                      0945-192-0091
                    </p>
                    <p className="text-xs text-stone-500">Tap to call or text</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:bobbitea@example.com"
                  className="group flex items-start gap-3.5 rounded-xl p-2 -m-2 hover:bg-stone-50 transition-colors"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 group-hover:bg-emerald-600 group-hover:text-white text-emerald-700 text-lg transition-colors">
                    📧
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      Email
                    </p>
                    <p className="font-semibold text-stone-900 group-hover:text-emerald-700 transition-colors mt-0.5 break-all">
                      bobbiteamilkteahouse@gmail.com
                    </p>
                    <p className="text-xs text-stone-500">Send us a message</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Bottom Facebook Bar */}
            <div className="mt-8 pt-6 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-lg">
                  📘
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                    Official Facebook Page
                  </p>
                  <p className="font-semibold text-stone-900">
                    Bobbi Tea Milk Tea House
                  </p>
                </div>
              </div>

              <a
                href="https://www.facebook.com/Bobbiteamilkteahouse"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-5 py-2.5 rounded-full transition-colors shadow-sm"
              >
                <span>Message on Facebook</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Google Map Card */}
        <div className="mt-10 bg-white rounded-2xl shadow-sm border border-stone-200/80 overflow-hidden">
          <div className="px-6 py-4 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-stone-900">
                Find Us on the Map
              </h3>
              <p className="text-xs sm:text-sm text-stone-500">
                BobbiTea Milktea House — Malibay, Pasay City
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=BobbiTea+Milktea+House+Pasay"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
            >
              <span>Open in Google Maps</span>
              <span>↗</span>
            </a>
          </div>

          <iframe
            title="Bobbi Tea Milk Tea House Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3862.089272809598!2d121.00632527484308!3d14.536885978633897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c961f2861ea7%3A0x44f4c16e93bd9485!2sBobbiTea%20Milktea%20House!5e0!3m2!1sen!2sus!4v1781994992470!5m2!1sen!2sus"
            className="w-full h-[380px] sm:h-[420px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
