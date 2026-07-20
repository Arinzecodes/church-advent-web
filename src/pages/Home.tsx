import React, { useState } from "react";
// Change ./ to ../ for the images
import churchLogo from "../assets/lagosdioceselogo.png";
import heroBg from "../assets/churchbkg.jpg";

// Make sure your components and data imports also use ../
import ClergySlider from "../components/ClergySlider";
import { activitiesData, businessesData, calendarData, clergyData, needsData, noticesData } from '../data/churchDate';

export default function Home() {
  // Add this state to track if the mobile menu is open
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleDownloadBulletin = () => {
    alert('Downloading current weekly bulletin...');
    // Future link: window.open("YOUR_BACKEND_URL/bulletin.pdf", "_blank");
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800 antialiased selection:bg-emerald-800 selection:text-white">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur sticky top-0 z-50 border-b border-neutral-100 shadow-sm relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          {/* Logo and Title Group */}
          <div className="flex items-center">
            {/* Custom Church Logo */}
            <img
              src={churchLogo}
              alt="Church Logo"
              className="w-12 h-12 md:w-14 md:h-14 mr-3 md:mr-4 flex-shrink-0 object-contain drop-shadow-md"
            />
            {/* Text Column */}
            <div className="flex flex-col">
              <span className="font-serif font-bold text-sm md:text-xl text-emerald-950 tracking-wide">
                CHURCH OF THE ADVENT ANGLICAN CHURCH
              </span>
              <span className="text-xs text-emerald-700 font-medium italic mt-0.5 hidden sm:block">
                ...where Jesus makes the difference
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-6 lg:space-x-8 text-sm md:text-base font-medium">
            <a
              href="#activities"
              className="text-neutral-600 hover:text-emerald-900 transition"
            >
              Activities
            </a>
            <a
              href="#calendar"
              className="text-neutral-600 hover:text-emerald-900 transition"
            >
              Calendar
            </a>
            <a
              href="#needs"
              className="text-neutral-600 hover:text-emerald-900 transition"
            >
              Giving
            </a>
            <a
              href="#prayer"
              className="text-neutral-600 hover:text-emerald-900 transition"
            >
              Prayer
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-emerald-950 hover:text-emerald-700 focus:outline-none p-2"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  /> // X Icon
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  /> // Burger Icon
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white border-t border-neutral-100 shadow-xl z-50">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a
                href="#activities"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 text-base font-medium text-neutral-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg"
              >
                Activities
              </a>
              <a
                href="#calendar"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 text-base font-medium text-neutral-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg"
              >
                Calendar
              </a>
              <a
                href="#needs"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 text-base font-medium text-neutral-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg"
              >
                Giving
              </a>
              <a
                href="#prayer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 text-base font-medium text-neutral-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg"
              >
                Prayer
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Header & Word for the Week */}
      <header className="relative py-28 md:py-36 px-6 border-b-4 border-amber-500 overflow-hidden">
        {/* Updated high-availability heavenly clouds background */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-700"
          style={{
            backgroundImage: `url(${heroBg})`
          }}
        ></div>
        {/* Emerald Overlay to guarantee gorgeous text contrast */}
        <div className="absolute inset-0 z-0 bg-emerald-950/85 mix-blend-multiply"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 text-white">
          <span className="inline-block bg-emerald-800/80 text-amber-400 text-xs uppercase tracking-widest font-bold px-4 py-1.5 rounded-full border border-emerald-700/50 shadow-sm">
            Welcome to Church of the Advent
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-neutral-50 tracking-tight drop-shadow-lg">
            Word for the Week
          </h1>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 max-w-3xl mx-auto shadow-xl">
            <p className="text-lg md:text-xl font-light italic text-emerald-50 leading-relaxed">
              "Lead me, O LORD, in thy righteousness because of mine enemies;
              make thy way straight before my face."
            </p>
            <p className="text-amber-400 font-semibold text-sm mt-4 tracking-wider uppercase drop-shadow-md">
              — Psalm 5:8
            </p>
          </div>
          <div className="pt-4">
            <button
              onClick={handleDownloadBulletin}
              className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold py-3.5 px-8 rounded-full transition shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Download Weekly Bulletin
            </button>
          </div>
        </div>
      </header>

      {/* Clergy Section (Auto Sliding) */}
      <ClergySlider clergy={clergyData} />

      {/* Weekly Activities & Notices Grid */}
      <section
        id="activities"
        className="py-20 bg-neutral-100/60 border-t border-b border-neutral-200/50"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Schedule */}
          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-emerald-950 mb-6 flex items-center gap-3">
              <span className="w-2 h-6 bg-amber-500 rounded-full"></span> Weekly
              Activities
            </h2>
            {activitiesData.map((activity, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200/60"
              >
                <h3 className="text-lg font-bold text-emerald-900 mb-3">
                  {activity.day}
                </h3>
                <div className="divide-y divide-neutral-100">
                  {activity.events.map((evt, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center py-2.5"
                    >
                      <span className="font-medium text-neutral-700">
                        {evt.name}
                      </span>
                      <span className="text-xs font-bold bg-neutral-100 text-neutral-600 px-2.5 py-1 rounded-md">
                        {evt.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Notices */}
          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-emerald-950 mb-6 flex items-center gap-3">
              <span className="w-2 h-6 bg-amber-500 rounded-full"></span>{' '}
              Important Notices
            </h2>
            <div className="space-y-4">
              {noticesData.map((notice) => (
                <div
                  key={notice.id}
                  className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200/60"
                >
                  <h4 className="font-bold text-emerald-900 text-base">
                    {notice.title}
                  </h4>
                  <p className="text-neutral-600 text-sm mt-2 leading-relaxed">
                    {notice.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2026 Church Calendar Section */}
      <section id="calendar" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-serif font-bold text-center text-emerald-950 mb-12">
            2026 Church Calendar
          </h2>
          <div className="overflow-x-auto rounded-xl border border-neutral-200 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-emerald-900 text-white text-sm font-semibold">
                  <th className="p-4 w-1/3">Date</th>
                  <th className="p-4 w-2/3">Event</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-sm">
                {calendarData.map((cal, index) => (
                  <tr
                    key={index}
                    className="hover:bg-neutral-50 transition-colors"
                  >
                    <td className="p-4 font-bold text-emerald-800 tracking-wide">
                      {cal.date}
                    </td>
                    <td className="p-4 text-neutral-700 font-medium">
                      {cal.event}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Needs & Bank Accounts */}
      <section
        id="needs"
        className="py-20 bg-gradient-to-br from-emerald-950 to-emerald-900 text-white"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-amber-400">
              Church Needs
            </h2>
            <p className="text-emerald-100/80 text-sm leading-relaxed max-w-md">
              We bless the Lord God of Host who has been our provider. If you
              wish to offer support for thanksgiving or special anniversaries,
              kindly look through these urgent needs.
            </p>
            <div className="space-y-3 pt-2">
              {needsData.map((need) => (
                <div
                  key={need.id}
                  className="flex items-start space-x-3 text-base bg-white/5 p-3 rounded-lg border border-white/5"
                >
                  <span className="text-amber-400 font-bold">✔</span>
                  <span className="text-emerald-50">{need.item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white text-neutral-800 p-6 md:p-8 rounded-2xl shadow-xl space-y-6 border border-neutral-100">
            <div className="border-b border-neutral-200 pb-4">
              <h3 className="text-xl font-bold text-emerald-950">
                Zenith Bank Account Support
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Official bank transfers for tithes, offerings, and projects.
              </p>
            </div>
            <div className="space-y-5">
              <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200/60">
                <p className="text-xs font-semibold uppercase text-neutral-400 tracking-wider">
                  General Account
                </p>
                <p className="font-bold text-emerald-900 mt-0.5">
                  Church of the Advent
                </p>
                <p className="font-mono font-bold text-lg text-amber-600 mt-1 tracking-widest">
                  1013111240
                </p>
              </div>
              <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200/60">
                <p className="text-xs font-semibold uppercase text-neutral-400 tracking-wider">
                  Project Account
                </p>
                <p className="font-bold text-emerald-900 mt-0.5">
                  Church of the Advent, Project
                </p>
                <p className="font-mono font-bold text-lg text-amber-600 mt-1 tracking-widest">
                  1015903207
                </p>
              </div>
              <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200/60">
                <p className="text-xs font-semibold uppercase text-neutral-400 tracking-wider">
                  Dollar Account
                </p>
                <p className="font-bold text-emerald-900 mt-0.5">
                  Church of the Advent Dollar
                </p>
                <p className="font-mono font-bold text-lg text-amber-600 mt-1 tracking-widest">
                  5070971898
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advertised Businesses (Expanded Image Grid) */}
      <section className="py-20 bg-neutral-100 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif font-bold text-emerald-950">
              Parishioners' Businesses
            </h2>
            <p className="text-neutral-500 mt-2">
              Support the enterprises and synergy within our church community.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {businessesData.map((b) => (
              <div
                key={b.id}
                className="bg-white rounded-xl shadow-sm border border-neutral-200/70 overflow-hidden hover:shadow-md transition-shadow group"
              >
                <img
                  src={b.imageUrl}
                  alt={b.name}
                  className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-4 text-center">
                  <h4 className="font-bold text-sm text-emerald-900">
                    {b.name}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prayer Points Form */}
      <section
        id="prayer"
        className="py-20 bg-emerald-950 text-emerald-50 border-t-4 border-amber-500"
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif font-bold text-white mb-4">
            Submit a Prayer Request
          </h2>
          <p className="text-emerald-200 mb-10 text-lg">
            We would love to pray with you. Send your requests privately to the
            clergy.
          </p>

          <form
            className="space-y-5 text-left"
            onSubmit={(e) => {
              e.preventDefault();
              alert('Prayer request sent securely.');
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Your Name (Optional)"
                className="w-full px-5 py-3.5 bg-emerald-900/40 border border-emerald-700/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-white placeholder-emerald-300/60"
              />
              <input
                type="email"
                placeholder="Email Address (Optional)"
                className="w-full px-5 py-3.5 bg-emerald-900/40 border border-emerald-700/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-white placeholder-emerald-300/60"
              />
            </div>
            <textarea
              rows={5}
              required
              placeholder="Write your prayer points here..."
              className="w-full px-5 py-3.5 bg-emerald-900/40 border border-emerald-700/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-white placeholder-emerald-300/60 resize-none"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-lg py-4 rounded-xl transition shadow-lg transform hover:-translate-y-0.5"
            >
              Send Prayer Request
            </button>
          </form>
        </div>
      </section>

      {/* Location & Socials */}
      <section
        id="location"
        className="py-20 bg-neutral-50 border-t border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contact Info & Facebook */}
          <div className="space-y-8">
            <h2 className="text-3xl font-serif font-bold text-emerald-950">
              Worship With Us
            </h2>

            <div className="flex items-start gap-4">
              <div className="bg-emerald-100 p-3 rounded-full text-emerald-700 shadow-sm flex-shrink-0">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-emerald-900 text-lg">
                  Our Parish
                </h3>
                <p className="text-neutral-600 mt-1 leading-relaxed">
                  12, John Ejakita Street, Off Alpha Beach Road,
                  <br />
                  Igbo-Efon, Lekki, Lagos.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-full text-blue-700 shadow-sm flex-shrink-0">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-blue-900 text-lg">
                  Facebook Community
                </h3>
                <p className="text-neutral-600 mt-1 mb-4 leading-relaxed">
                  We post new photos here every Sunday after church! Follow our
                  page to stay connected with the latest events and memories.
                </p>
                <a
                  href="https://web.facebook.com/people/Church-of-the-Advent-Igbo-Efon-Lekki-Lagos/61564680342577/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition shadow-md"
                >
                  Visit Our Facebook Page
                </a>
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="bg-white p-2 rounded-2xl shadow-lg border border-neutral-200">
            <iframe
              src="https://maps.google.com/maps?q=Church%20of%20the%20Advent%20Igbo-Efon%20Lekki%20Lagos&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="350"
              style={{ border: 0, borderRadius: '0.75rem' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Church of the Advent Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-400 py-12 text-sm">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-4">
          <p className="font-serif font-bold tracking-widest text-white text-base">
            DIOCESE OF LAGOS • ANGLICAN COMMUNION
          </p>
          <p className="text-neutral-300 font-medium">Church of the Advent</p>
          <p className="text-xs text-neutral-500">
            12, John Ejakita Street, Off Alpha Beach Road, Igbo-Efon, Lekki,
            Lagos.
          </p>
          <div className="pt-6 border-t border-neutral-800 text-xs text-neutral-600">
            &copy; {new Date().getFullYear()} Church of the Advent. All rights
            reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
