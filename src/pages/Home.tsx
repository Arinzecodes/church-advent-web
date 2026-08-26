import React, { useEffect, useState } from "react";
import churchLogo from "../assets/lagosdioceselogo.png";
import heroBg from "../assets/churchbkg.jpg";

import ClergySlider from "../components/ClergySlider";
import { activitiesData, clergyData } from "../data/churchDate";

// --- Firebase Imports ---
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  doc,
  getDoc,
} from "firebase/firestore";
import { db } from "../firebase";

// --- Toast Notifications ---
import toast, { Toaster } from "react-hot-toast";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // --- Live data from Firestore ---
  const [notices, setNotices] = useState<any[]>([]);
  const [words, setWords] = useState<any[]>([]);
  const [calendarData, setCalendarData] = useState<any[]>([]);
  const [needsData, setNeedsData] = useState<any[]>([]);
  const [accounts, setAccounts] = useState<any[]>([]);
  const [businessesData, setBusinessesData] = useState<any[]>([]);
  const [bulletinUrl, setBulletinUrl] = useState<string | null>(null);
  
  // Membership States
  const [membersData, setMembersData] = useState<any[]>([]);
  const [currentMemberPage, setCurrentMemberPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState(""); 

  // --- Prayer form state ---
  const [prayerName, setPrayerName] = useState("");
  const [prayerEmail, setPrayerEmail] = useState("");
  const [prayerRequest, setPrayerRequest] = useState("");
  const [isSubmittingPrayer, setIsSubmittingPrayer] = useState(false);

  // --- Advert Features States ---
  const [selectedAdvertImage, setSelectedAdvertImage] = useState<string | null>(null);
  const [currentAdvertIndex, setCurrentAdvertIndex] = useState(0);

  // --- Mobile Swipe States ---
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50; // Minimum distance to be considered a swipe

  // Firestore Data Listener
  useEffect(() => {
    const unsubNotices = onSnapshot(
      query(collection(db, "notices"), orderBy("createdAt", "desc")),
      (snap) => setNotices(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );

    const unsubWords = onSnapshot(
      query(collection(db, "wordOfTheWeek"), orderBy("createdAt", "desc")),
      (snap) => {
        const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setWords(data);
      },
      (error) => {
        console.error("wordOfTheWeek listener error:", error);
        toast.error("Could not load Word of the Week: " + error.message);
      }
    );

    const unsubCalendar = onSnapshot(
      query(collection(db, "calendar"), orderBy("createdAt", "asc")),
      (snap) => setCalendarData(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );

    const unsubNeeds = onSnapshot(
      query(collection(db, "needs"), orderBy("createdAt", "desc")),
      (snap) => setNeedsData(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );

    const unsubAccounts = onSnapshot(
      query(collection(db, "accounts"), orderBy("createdAt", "asc")),
      (snap) => setAccounts(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );

    const unsubBusinesses = onSnapshot(
      query(collection(db, "adverts"), orderBy("createdAt", "desc")),
      (snap) => setBusinessesData(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );

    const unsubMembers = onSnapshot(
      query(collection(db, "members"), orderBy("createdAt", "desc")),
      (snap) => setMembersData(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );

    (async () => {
      try {
        const snap = await getDoc(doc(db, "settings", "bulletin"));
        if (snap.exists()) setBulletinUrl(snap.data().url);
      } catch (err) {
        console.error("Failed to load bulletin:", err);
      }
    })();

    return () => {
      unsubNotices(); unsubWords(); unsubCalendar(); unsubNeeds(); unsubAccounts(); unsubBusinesses(); unsubMembers();
    };
  }, []);

  // Advert Auto-Slider Logic 
  // By adding currentAdvertIndex to the dependency array, a manual swipe will reset the 3-second timer!
  useEffect(() => {
    if (businessesData.length > 1) {
      const timer = setInterval(() => {
        setCurrentAdvertIndex((prev) => (prev + 1) % businessesData.length);
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [businessesData.length, currentAdvertIndex]);

  // --- Mobile Swipe Handlers ---
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null); // Reset on new touch
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      // Swipe left -> go to next advert
      setCurrentAdvertIndex((prev) => (prev + 1) % businessesData.length);
    } else if (isRightSwipe) {
      // Swipe right -> go to previous advert
      setCurrentAdvertIndex((prev) => (prev - 1 + businessesData.length) % businessesData.length);
    }
  };

  const handleDownloadBulletin = () => {
    if (bulletinUrl) {
      window.open(bulletinUrl, "_blank");
    } else {
      toast.error("No bulletin has been uploaded yet.");
    }
  };

  const handlePrayerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayerRequest.trim()) return;
    setIsSubmittingPrayer(true);
    try {
      await addDoc(collection(db, "prayers"), {
        name: prayerName || "Anonymous",
        email: prayerEmail || "",
        request: prayerRequest,
        createdAt: serverTimestamp(),
      });
      setPrayerName(""); setPrayerEmail(""); setPrayerRequest("");
      toast.success("Prayer request sent securely.");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    }
    setIsSubmittingPrayer(false);
  };

  const latestWord = words[0];

  // --- Filtering & Pagination Logic for Members ---
  const filteredMembers = membersData.filter((member) => 
    member.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const indexOfLastMember = currentMemberPage * 10;
  const indexOfFirstMember = indexOfLastMember - 10;
  const currentMembers = filteredMembers.slice(indexOfFirstMember, indexOfLastMember);
  const totalPages = Math.ceil(filteredMembers.length / 10);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800 antialiased selection:bg-emerald-800 selection:text-white">
      <Toaster position="top-center" />

      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur sticky top-0 z-50 border-b border-neutral-100 shadow-sm relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          <div className="flex items-center">
            <img
              src={churchLogo}
              alt="Church Logo"
              className="w-12 h-12 md:w-14 md:h-14 mr-3 md:mr-4 flex-shrink-0 object-contain drop-shadow-md"
            />
            <div className="flex flex-col">
              <span className="font-serif font-bold text-sm md:text-xl text-emerald-950 tracking-wide">
                CHURCH OF THE ADVENT ANGLICAN CHURCH
              </span>
              <span className="text-xs text-emerald-700 font-medium italic mt-0.5 hidden sm:block">
                ...where Jesus makes the difference
              </span>
            </div>
          </div>

          <div className="hidden md:flex space-x-6 lg:space-x-8 text-sm md:text-base font-medium">
            <a href="#activities" className="text-neutral-600 hover:text-emerald-900 transition">Activities</a>
            <a href="#calendar" className="text-neutral-600 hover:text-emerald-900 transition">Calendar</a>
            <a href="#needs" className="text-neutral-600 hover:text-emerald-900 transition">Giving</a>
            {/* <a href="#membership" className="text-neutral-600 hover:text-emerald-900 transition">Membership</a> */}
            <a href="#prayer" className="text-neutral-600 hover:text-emerald-900 transition">Prayer</a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-emerald-950 hover:text-emerald-700 focus:outline-none p-2"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white border-t border-neutral-100 shadow-xl z-50">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#activities" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-neutral-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg">Activities</a>
              <a href="#calendar" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-neutral-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg">Calendar</a>
              <a href="#needs" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-neutral-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg">Giving</a>
              {/* <a href="#membership" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-neutral-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg">Membership</a> */}
              <a href="#prayer" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-neutral-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg">Prayer</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Header & Word for the Week */}
      <header className="relative py-28 md:py-36 px-6 border-b-4 border-amber-500 overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-700"
          style={{ backgroundImage: `url(${heroBg})` }}
        ></div>
        <div className="absolute inset-0 z-0 bg-emerald-950/85 mix-blend-multiply"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 text-white">
          <span className="inline-block bg-emerald-800/80 text-amber-400 text-xs uppercase tracking-widest font-bold px-4 py-1.5 rounded-full border border-emerald-700/50 shadow-sm">
            Welcome to Church of the Advent
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-neutral-50 tracking-tight drop-shadow-lg">
            Word for the Week
          </h1>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 max-w-3xl mx-auto shadow-xl">
            {latestWord ? (
              <>
                <p className="text-lg md:text-xl font-light italic text-emerald-50 leading-relaxed whitespace-pre-wrap">
                  {latestWord.content}
                </p>
                <p className="text-amber-400 font-semibold text-sm mt-4 tracking-wider uppercase drop-shadow-md">
                  — {latestWord.title}
                </p>
              </>
            ) : (
              <p className="text-base md:text-lg font-light italic text-emerald-100/70 leading-relaxed">
                No word has been posted yet. Check back soon.
              </p>
            )}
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
      <section id="activities" className="py-20 bg-neutral-100/60 border-t border-b border-neutral-200/50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Schedule */}
          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-emerald-950 mb-6 flex items-center gap-3">
              <span className="w-2 h-6 bg-amber-500 rounded-full"></span> Weekly Activities
            </h2>
            {activitiesData.map((activity, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200/60">
                <h3 className="text-lg font-bold text-emerald-900 mb-3">{activity.day}</h3>
                <div className="divide-y divide-neutral-100">
                  {activity.events.map((evt, i) => (
                    <div key={i} className="flex justify-between items-center py-2.5">
                      <span className="font-medium text-neutral-700">{evt.name}</span>
                      <span className="text-xs font-bold bg-neutral-100 text-neutral-600 px-2.5 py-1 rounded-md">{evt.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Notices */}
          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-emerald-950 mb-6 flex items-center gap-3">
              <span className="w-2 h-6 bg-amber-500 rounded-full"></span> Important Notices
            </h2>
            <div className="space-y-4">
              {notices.length === 0 && (
                <p className="text-sm text-neutral-500">No notices posted yet.</p>
              )}
              {notices.map((notice) => (
                <div key={notice.id} className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200/60">
                  <h4 className="font-bold text-emerald-900 text-base">{notice.title}</h4>
                  <p className="text-neutral-600 text-sm mt-2 leading-relaxed">{notice.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Church Calendar Section */}
      <section id="calendar" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-serif font-bold text-center text-emerald-950 mb-12">
            Church Calendar 2026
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
                {calendarData.length === 0 && (
                  <tr><td colSpan={2} className="p-4 text-center text-neutral-500">No events scheduled yet.</td></tr>
                )}
                {calendarData.map((cal) => (
                  <tr key={cal.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="p-4 font-bold text-emerald-800 tracking-wide">{cal.date}</td>
                    <td className="p-4 text-neutral-700 font-medium">{cal.event}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Needs & Bank Accounts */}
      <section id="needs" className="py-20 bg-gradient-to-br from-emerald-950 to-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-amber-400">Church Needs</h2>
            <p className="text-emerald-100/80 text-sm leading-relaxed max-w-md">
              We bless the Lord God of Host who has been our provider. If you
              wish to offer support for thanksgiving or special anniversaries,
              kindly look through these urgent needs.
            </p>
            <div className="space-y-3 pt-2">
              {needsData.length === 0 && (
                <p className="text-emerald-100/70 text-sm">No current needs listed.</p>
              )}
              {needsData.map((need) => (
                <div key={need.id} className="flex items-start space-x-3 text-base bg-white/5 p-3 rounded-lg border border-white/5">
                  <span className="text-amber-400 font-bold">✔</span>
                  <span className="text-emerald-50">{need.item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white text-neutral-800 p-6 md:p-8 rounded-2xl shadow-xl space-y-6 border border-neutral-100">
            <div className="border-b border-neutral-200 pb-4">
              <h3 className="text-xl font-bold text-emerald-950">Bank Account Support</h3>
              <p className="text-xs text-neutral-500 mt-1">
                Official bank transfers for tithes, offerings, and projects.
              </p>
            </div>
            <div className="space-y-5">
              {accounts.length === 0 && (
                <p className="text-sm text-neutral-500">No bank accounts published yet.</p>
              )}
              {accounts.map((acc) => (
                <div key={acc.id} className="bg-neutral-50 p-4 rounded-lg border border-neutral-200/60">
                  <p className="text-xs font-semibold uppercase text-neutral-400 tracking-wider">{acc.type}</p>
                  <p className="font-bold text-emerald-900 mt-0.5">{acc.name}</p>
                  <p className="font-mono font-bold text-lg text-amber-600 mt-1 tracking-widest">{acc.number}</p>
                  <p className="text-xs text-neutral-500 mt-1">{acc.bank}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Church Membership Table 
      <section id="membership" className="py-20 bg-white border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-serif font-bold text-emerald-950">Church Membership</h2>
            <p className="text-neutral-500 mt-2">Connecting and celebrating our parish family.</p>
          </div>
          
          <div className="flex justify-center mb-8">
            <div className="relative w-full max-w-md">
              <input
                type="text"
                placeholder="Search members by name..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentMemberPage(1); 
                }}
                className="w-full pl-10 pr-4 py-3 border border-neutral-200 bg-neutral-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all shadow-sm"
              />
              <svg 
                className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          
          <div className="overflow-x-auto rounded-xl border border-neutral-200 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-emerald-900 text-white text-sm font-semibold">
                  <th className="p-4 w-1/2">Names</th>
                  <th className="p-4 w-1/4">Birthday</th>
                  <th className="p-4 w-1/4">Anniversary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-sm">
                {currentMembers.length === 0 && (
                  <tr>
                    <td colSpan={3} className="p-8 text-center text-neutral-500">
                      {searchQuery ? "No members found matching your search." : "No members listed yet."}
                    </td>
                  </tr>
                )}
                {currentMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="p-4 font-bold text-emerald-800">{member.name}</td>
                    <td className="p-4 text-neutral-700">{member.birthday || "-"}</td>
                    <td className="p-4 text-neutral-700">{member.anniversary || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center mt-8 space-x-4 items-center">
              <button
                onClick={() => setCurrentMemberPage(prev => Math.max(prev - 1, 1))}
                disabled={currentMemberPage === 1}
                className="px-4 py-2 bg-neutral-100 text-neutral-600 font-medium rounded-lg disabled:opacity-50 hover:bg-neutral-200 transition"
              >
                Prev
              </button>
              
              <span className="font-medium text-neutral-600">
                Page {currentMemberPage} of {totalPages}
              </span>

              <button
                onClick={() => setCurrentMemberPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentMemberPage === totalPages}
                className="px-4 py-2 bg-neutral-100 text-neutral-600 font-medium rounded-lg disabled:opacity-50 hover:bg-neutral-200 transition"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>
      */}

      {/* Advertised Businesses */}
      <section className="py-20 bg-neutral-100 border-b border-neutral-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif font-bold text-emerald-950">Parishioners' Businesses</h2>
            <p className="text-neutral-500 mt-2">
              Support the enterprises and synergy within our church community.
            </p>
          </div>
          
          {businessesData.length === 0 ? (
            <p className="w-full text-center text-neutral-500 text-sm">No adverts posted yet.</p>
          ) : (
            <>
              {/* Desktop View (Grid Layout) */}
              <div className="hidden md:flex flex-wrap justify-center gap-6">
                {businessesData.map((b) => (
                  <div 
                    key={b.id} 
                    onClick={() => setSelectedAdvertImage(b.imageUrl)}
                    className="w-full sm:w-64 lg:w-72 bg-white rounded-xl shadow-sm border border-neutral-200/70 overflow-hidden hover:shadow-lg transition-all group flex flex-col cursor-pointer relative"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={b.imageUrl}
                        alt={b.name}
                        className="w-full h-56 lg:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Hover Overlay Hint */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 text-white font-medium bg-black/70 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm transition-opacity duration-300">
                          Click to expand
                        </span>
                      </div>
                    </div>
                    <div className="p-5 text-center flex flex-col flex-grow justify-center">
                      <h4 className="font-bold text-base text-emerald-900">{b.name}</h4>
                      {b.contact && (
                        <p className="text-xs text-neutral-500 mt-2 font-medium">{b.contact}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile View (Auto-Slider Layout with Swipe Controls) */}
              <div 
                className="block md:hidden relative w-full max-w-sm mx-auto overflow-hidden"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
              >
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentAdvertIndex * 100}%)` }}
                >
                  {businessesData.map((b) => (
                    <div key={b.id} className="min-w-full px-2">
                      <div 
                        onClick={() => setSelectedAdvertImage(b.imageUrl)}
                        className="bg-white rounded-2xl shadow-md border border-neutral-200/70 overflow-hidden flex flex-col cursor-pointer relative"
                      >
                        <img
                          src={b.imageUrl}
                          alt={b.name}
                          className="w-full h-64 object-cover pointer-events-none" 
                        />
                        {/* Mobile Overlay Hint */}
                        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full font-medium">
                          Tap to expand
                        </div>
                        <div className="p-6 text-center flex flex-col flex-grow justify-center">
                          <h4 className="font-bold text-lg text-emerald-900">{b.name}</h4>
                          {b.contact && (
                            <p className="text-sm text-neutral-500 mt-2 font-medium">{b.contact}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Mobile Slider Indicators */}
                <div className="flex justify-center gap-2 mt-6">
                  {businessesData.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentAdvertIndex(idx)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        currentAdvertIndex === idx ? "bg-emerald-700 w-6" : "bg-neutral-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Prayer Points Form */}
      <section id="prayer" className="py-20 bg-emerald-950 text-emerald-50 border-t-4 border-amber-500">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif font-bold text-white mb-4">Submit a Prayer Request</h2>
          <p className="text-emerald-200 mb-10 text-lg">
            We would love to pray with you. Send your requests privately to the clergy.
          </p>

          <form className="space-y-5 text-left" onSubmit={handlePrayerSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input
                type="text"
                value={prayerName}
                onChange={(e) => setPrayerName(e.target.value)}
                placeholder="Your Name (Optional)"
                className="w-full px-5 py-3.5 bg-emerald-900/40 border border-emerald-700/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-white placeholder-emerald-300/60"
              />
              <input
                type="email"
                value={prayerEmail}
                onChange={(e) => setPrayerEmail(e.target.value)}
                placeholder="Email Address (Optional)"
                className="w-full px-5 py-3.5 bg-emerald-900/40 border border-emerald-700/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-white placeholder-emerald-300/60"
              />
            </div>
            <textarea
              rows={5}
              required
              value={prayerRequest}
              onChange={(e) => setPrayerRequest(e.target.value)}
              placeholder="Write your prayer points here..."
              className="w-full px-5 py-3.5 bg-emerald-900/40 border border-emerald-700/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-white placeholder-emerald-300/60 resize-none"
            ></textarea>
            <button
              type="submit"
              disabled={isSubmittingPrayer}
              className="w-full bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-lg py-4 rounded-xl transition shadow-lg transform hover:-translate-y-0.5 disabled:opacity-50"
            >
              {isSubmittingPrayer ? "Sending..." : "Send Prayer Request"}
            </button>
          </form>
        </div>
      </section>

      {/* Location & Socials */}
      <section id="location" className="py-20 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-serif font-bold text-emerald-950">Worship With Us</h2>

            <div className="flex items-start gap-4">
              <div className="bg-emerald-100 p-3 rounded-full text-emerald-700 shadow-sm flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-emerald-900 text-lg">Our Parish</h3>
                <p className="text-neutral-600 mt-1 leading-relaxed">
                  12, John Ejakita Street, Off Alpha Beach Road,
                  <br />
                  Igbo-Efon, Lekki, Lagos.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-full text-blue-700 shadow-sm flex-shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-blue-900 text-lg">Facebook Community</h3>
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

          <div className="bg-white p-2 rounded-2xl shadow-lg border border-neutral-200">
            <iframe
              src="https://maps.google.com/maps?q=Church%20of%20the%20Advent%20Igbo-Efon%20Lekki%20Lagos&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="350"
              style={{ border: 0, borderRadius: "0.75rem" }}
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
            12, John Ejakita Street, Off Alpha Beach Road, Igbo-Efon, Lekki, Lagos.
          </p>
          <div className="pt-6 border-t border-neutral-800 text-xs text-neutral-600">
            &copy; {new Date().getFullYear()} Church of the Advent. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Full-Screen Image Modal */}
      {selectedAdvertImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedAdvertImage(null)}
        >
          <div 
            className="relative max-w-4xl w-full flex justify-center animate-in fade-in zoom-in-95 duration-200" 
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedAdvertImage(null)} 
              className="absolute -top-12 right-0 text-neutral-300 hover:text-white flex items-center gap-2 font-medium text-sm md:text-base transition-colors bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Close
            </button>
            <img 
              src={selectedAdvertImage} 
              alt="Full Parishioner Advert" 
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl" 
            />
          </div>
        </div>
      )}
    </div>
  );
}