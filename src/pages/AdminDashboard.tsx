import React, { useState } from 'react';
import { businessesData, calendarData, needsData, noticesData } from '../data/churchDate';

export default function AdminDashboard() {
  // --- Authentication State ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // --- Mobile Sidebar State ---
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // --- Active Tab State ---
  const [activeTab, setActiveTab] = useState('notices');

  // --- Simulated Database States (To be replaced by Backend API later) ---
  const [notices, setNotices] = useState(noticesData);
  const [calendar, setCalendar] = useState(calendarData);
  const [needs, setNeeds] = useState(needsData);
  const [businesses, setBusinesses] = useState(businessesData);
  const [accounts, setAccounts] = useState([
    { id: 1, bank: 'Zenith Bank', name: 'Church of the Advent', number: '1013111240', type: 'General Account' },
    { id: 2, bank: 'Zenith Bank', name: 'Church of the Advent, Project', number: '1015903207', type: 'Project Account' },
    { id: 3, bank: 'Zenith Bank', name: 'Church of the Advent Dollar', number: '5070971898', type: 'Dollar Account' }
  ]);
  const [prayers, setPrayers] = useState([
    { id: 1, name: 'Anonymous', email: '', request: 'Please pray for my upcoming medical exams and for peace in my family.', date: '2026-07-18' },
    { id: 2, name: 'John Doe', email: 'john@example.com', request: 'Praying for financial breakthrough regarding my new business.', date: '2026-07-19' }
  ]);

  // --- Simulated Login Form ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-neutral-200">
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-emerald-950 leading-tight">
              Church of the Advent <br />
              <span className="text-emerald-700 text-xl md:text-2xl mt-1 block">Admin Portal</span>
            </h1>
            <p className="text-neutral-500 text-sm mt-3">Sign in to manage Church of the Advent data</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setIsAuthenticated(true); }} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Admin Username</label>
              <input type="text" required className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600" placeholder="admin" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Password</label>
              <input type="password" required className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600" placeholder="••••••••" />
            </div>
            <button type="submit" className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-lg transition shadow-md">
              Secure Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- Tab Navigation Helper ---
  const navItems = [
    { id: 'notices', label: 'Notices & Announcements' },
    { id: 'calendar', label: 'Church of the Advent Calendar' },
    { id: 'needs', label: 'Church of the Advent Needs' },
    { id: 'accounts', label: 'Bank Accounts' },
    { id: 'businesses', label: 'Parishioner Adverts' },
    { id: 'prayers', label: 'Prayer Requests' },
    { id: 'bulletin', label: 'Upload Bulletin' },
  ];

  return (
    <div className="min-h-screen flex bg-neutral-50 font-sans text-neutral-800">
      
      {/* Mobile Header & Hamburger (Visible only on small screens) */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-emerald-950 text-white flex items-center justify-between px-4 z-40 shadow-md">
        <div className="flex flex-col">
          <span className="font-serif font-bold text-base leading-tight">Church of the Advent</span>
          <span className="text-emerald-300 text-xs font-medium">Admin Portal</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 focus:outline-none">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isSidebarOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 w-64 bg-emerald-950 text-white flex flex-col shadow-2xl z-30 transition-transform duration-300 pt-16 md:pt-0`}>
        <div className="hidden md:flex h-20 items-center justify-center border-b border-emerald-800 text-center px-4">
          <h1 className="font-serif font-bold text-sm md:text-base tracking-wider text-amber-400">CHURCH OF THE ADVENT</h1>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition text-sm ${activeTab === item.id ? 'bg-amber-500 text-emerald-950 shadow-md' : 'hover:bg-emerald-900 text-emerald-100'}`}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-emerald-800 space-y-3">
          <a href="/" className="block w-full text-center px-4 py-2 bg-emerald-800 hover:bg-emerald-700 rounded-lg text-sm transition font-medium">View Live Site</a>
          <button onClick={() => setIsAuthenticated(false)} className="block w-full text-center px-4 py-2 text-emerald-200 hover:text-white text-sm transition">Sign Out</button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 pt-20 md:pt-8 overflow-y-auto w-full">
        
        {/* Notices Manager */}
        {activeTab === 'notices' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header>
              <h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Manage Notices</h2>
              <p className="text-neutral-500">Add or remove general Church of the Advent announcements.</p>
            </header>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <form className="flex flex-col gap-4 mb-8 border-b border-neutral-100 pb-8" onSubmit={(e) => { e.preventDefault(); alert("Will add notice to database."); }}>
                <input type="text" placeholder="Notice Title" className="w-full px-4 py-2 border rounded-lg" required />
                <textarea placeholder="Notice Details" rows={3} className="w-full px-4 py-2 border rounded-lg" required></textarea>
                <button type="submit" className="self-end bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium">Post Notice</button>
              </form>
              <div className="space-y-4">
                {notices.map(notice => (
                  <div key={notice.id} className="flex justify-between items-start p-4 bg-neutral-50 rounded-lg border border-neutral-200">
                    <div>
                      <h4 className="font-bold text-emerald-900">{notice.title}</h4>
                      <p className="text-sm text-neutral-600 mt-1">{notice.details}</p>
                    </div>
                    <button className="text-red-500 hover:text-red-700 font-medium text-sm px-3 py-1 bg-red-50 rounded-md">Delete</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Calendar Manager */}
        {activeTab === 'calendar' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header>
              <h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Church of the Advent Calendar</h2>
              <p className="text-neutral-500">Update upcoming dates and events.</p>
            </header>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <form className="flex flex-col md:flex-row gap-4 mb-8 border-b border-neutral-100 pb-8" onSubmit={(e) => { e.preventDefault(); alert("Will add event to database."); }}>
                <input type="text" placeholder="Date (e.g. DEC. 25)" className="md:w-1/3 px-4 py-2 border rounded-lg" required />
                <input type="text" placeholder="Event Name" className="flex-1 px-4 py-2 border rounded-lg" required />
                <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium">Add Event</button>
              </form>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <tbody className="divide-y divide-neutral-200 text-sm">
                    {calendar.map((cal, idx) => (
                      <tr key={idx} className="hover:bg-neutral-50">
                        <td className="p-3 font-bold text-emerald-800 w-1/3">{cal.date}</td>
                        <td className="p-3 text-neutral-700">{cal.event}</td>
                        <td className="p-3 text-right">
                          <button className="text-red-500 hover:text-red-700 text-sm font-medium">Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Bank Accounts Manager */}
        {activeTab === 'accounts' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header>
              <h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Bank Accounts</h2>
              <p className="text-neutral-500">Manage Church of the Advent donation and project accounts.</p>
            </header>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 border-b border-neutral-100 pb-8" onSubmit={(e) => { e.preventDefault(); alert("Will add account to database."); }}>
                <input type="text" placeholder="Account Type (e.g. Project)" className="px-4 py-2 border rounded-lg" required />
                <input type="text" placeholder="Bank Name" className="px-4 py-2 border rounded-lg" required />
                <input type="text" placeholder="Account Name" className="px-4 py-2 border rounded-lg" required />
                <input type="text" placeholder="Account Number" className="px-4 py-2 border rounded-lg" required />
                <button type="submit" className="md:col-span-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium">Add Bank Account</button>
              </form>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {accounts.map(acc => (
                  <div key={acc.id} className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 relative">
                    <button className="absolute top-4 right-4 text-red-500 hover:text-red-700 text-sm font-bold">X</button>
                    <p className="text-xs font-semibold text-neutral-500 uppercase">{acc.type}</p>
                    <p className="font-bold text-emerald-900 mt-1">{acc.name}</p>
                    <p className="font-mono text-lg text-amber-600">{acc.number}</p>
                    <p className="text-sm text-neutral-600">{acc.bank}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Needs Manager */}
        {activeTab === 'needs' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header>
              <h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Church of the Advent Needs</h2>
              <p className="text-neutral-500">List items required for Church of the Advent projects.</p>
            </header>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <form className="flex flex-col md:flex-row gap-4 mb-8 border-b border-neutral-100 pb-8" onSubmit={(e) => { e.preventDefault(); alert("Will add need to database."); }}>
                <input type="text" placeholder="E.g. Doors x 12 @ N170,000" className="flex-1 px-4 py-2 border rounded-lg" required />
                <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium">Add Need</button>
              </form>
              <ul className="space-y-3">
                {needs.map(need => (
                  <li key={need.id} className="flex justify-between items-center p-3 bg-neutral-50 rounded-lg border border-neutral-200">
                    <span className="font-medium text-neutral-700">{need.item}</span>
                    <button className="text-red-500 hover:text-red-700 text-sm font-medium">Delete</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Businesses Manager */}
        {activeTab === 'businesses' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header>
              <h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Parishioner Adverts</h2>
              <p className="text-neutral-500">Upload business photos and names for the Church of the Advent community board.</p>
            </header>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 border-b border-neutral-100 pb-8" onSubmit={(e) => { e.preventDefault(); alert("Will upload photo and add to database."); }}>
                <input type="text" placeholder="Business Name" className="px-4 py-2 border rounded-lg" required />
                <input type="file" accept="image/*" className="px-4 py-2 border rounded-lg bg-neutral-50" required />
                <button type="submit" className="md:col-span-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium">Upload Advert</button>
              </form>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {businesses.map(b => (
                  <div key={b.id} className="bg-neutral-50 rounded-lg border border-neutral-200 overflow-hidden relative group">
                    <img src={b.imageUrl} alt={b.name} className="w-full h-24 object-cover opacity-90 group-hover:opacity-100 transition" />
                    <button className="absolute top-1 right-1 bg-red-600 text-white w-6 h-6 rounded-full text-xs font-bold shadow-md">X</button>
                    <div className="p-2 text-center">
                      <p className="text-xs font-bold text-emerald-900 truncate">{b.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Prayer Requests Manager */}
        {activeTab === 'prayers' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header>
              <h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Prayer Requests</h2>
              <p className="text-neutral-500">Privately view submissions from the congregation.</p>
            </header>
            <div className="space-y-4">
              {prayers.length === 0 ? (
                <div className="bg-white p-8 text-center rounded-2xl border border-neutral-200">
                  <p className="text-neutral-500">No pending prayer requests.</p>
                </div>
              ) : (
                prayers.map(prayer => (
                  <div key={prayer.id} className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200 border-l-4 border-l-amber-500">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-emerald-950">{prayer.name}</h4>
                        {prayer.email && <p className="text-xs text-neutral-500">{prayer.email}</p>}
                      </div>
                      <span className="text-xs font-medium text-neutral-400 bg-neutral-100 px-2 py-1 rounded">{prayer.date}</span>
                    </div>
                    <p className="text-neutral-700 italic bg-neutral-50 p-4 rounded-lg border border-neutral-100">"{prayer.request}"</p>
                    <div className="mt-4 text-right">
                      <button className="text-emerald-600 hover:text-emerald-800 text-sm font-medium px-3 py-1 bg-emerald-50 rounded">Mark as Prayed For</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Upload Bulletin */}
        {activeTab === 'bulletin' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header>
              <h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Weekly Bulletin</h2>
              <p className="text-neutral-500">Upload the PDF bulletin for the congregation to download.</p>
            </header>
            <div className="bg-white p-12 rounded-2xl shadow-sm border border-neutral-200 text-center border-dashed border-2 hover:bg-neutral-50 transition cursor-pointer">
              <svg className="w-12 h-12 mx-auto text-neutral-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
              <p className="text-neutral-600 font-medium text-lg">Click to browse or drag PDF file here</p>
              <p className="text-neutral-400 text-sm mt-1">Replaces the current active bulletin automatically.</p>
              <button className="mt-6 bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-3 rounded-lg font-bold transition shadow-md">
                Select File
              </button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}