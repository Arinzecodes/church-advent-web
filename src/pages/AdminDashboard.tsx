import React, { useEffect, useState } from 'react';

// --- Firebase Imports ---
import { 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  setPersistence,
  browserSessionPersistence 
} from 'firebase/auth';
import { collection, addDoc, onSnapshot, deleteDoc, doc, query, orderBy, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

// --- Toast Notifications ---
import toast, { Toaster } from 'react-hot-toast';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('word');
  const [isUploading, setIsUploading] = useState(false);

  // --- Real Database States ---
  const [notices, setNotices] = useState<any[]>([]);
  const [prayers, setPrayers] = useState<any[]>([]);
  const [words, setWords] = useState<any[]>([]);
  const [calendar, setCalendar] = useState<any[]>([]);
  const [needs, setNeeds] = useState<any[]>([]);
  const [accounts, setAccounts] = useState<any[]>([]);
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);

  // --- Form Input States ---
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeDetails, setNoticeDetails] = useState('');
  const [wordTitle, setWordTitle] = useState('');
  const [wordContent, setWordContent] = useState('');
  const [calDate, setCalDate] = useState('');
  const [calEvent, setCalEvent] = useState('');
  const [needItem, setNeedItem] = useState('');
  const [accType, setAccType] = useState('');
  const [accBank, setAccBank] = useState('');
  const [accName, setAccName] = useState('');
  const [accNum, setAccNum] = useState('');
  const [bizName, setBizName] = useState('');
  const [bizContact, setBizContact] = useState('');
  const [bizFile, setBizFile] = useState<File | null>(null);
  const [bulletinFile, setBulletinFile] = useState<File | null>(null);
  
  // Member Form States
  const [memberName, setMemberName] = useState('');
  const [memberDob, setMemberDob] = useState('');
  const [memberAnniversary, setMemberAnniversary] = useState('');

  // --- Firebase Listeners ---
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setIsAuthenticated(!!user);
      setIsCheckingAuth(false);
    });

    const unsubNotices = onSnapshot(query(collection(db, 'notices'), orderBy('createdAt', 'desc')), snap => setNotices(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
    const unsubPrayers = onSnapshot(query(collection(db, 'prayers'), orderBy('createdAt', 'desc')), snap => setPrayers(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
    const unsubWords = onSnapshot(
      query(collection(db, 'wordOfTheWeek'), orderBy('createdAt', 'desc')),
      snap => setWords(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
      error => {
        console.error('wordOfTheWeek listener error:', error);
        toast.error('Could not load Word of the Week: ' + error.message);
      }
    );
    const unsubCal = onSnapshot(query(collection(db, 'calendar'), orderBy('createdAt', 'asc')), snap => setCalendar(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
    const unsubNeeds = onSnapshot(query(collection(db, 'needs'), orderBy('createdAt', 'desc')), snap => setNeeds(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
    const unsubAcc = onSnapshot(query(collection(db, 'accounts'), orderBy('createdAt', 'asc')), snap => setAccounts(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
    const unsubBiz = onSnapshot(query(collection(db, 'adverts'), orderBy('createdAt', 'desc')), snap => setBusinesses(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
    const unsubMembers = onSnapshot(query(collection(db, 'members'), orderBy('createdAt', 'desc')), snap => setMembers(snap.docs.map(d => ({ id: d.id, ...d.data() }))));

    return () => {
      unsubscribeAuth(); unsubNotices(); unsubPrayers(); unsubWords(); unsubCal(); unsubNeeds(); unsubAcc(); unsubBiz(); unsubMembers();
    };
  }, []);

  // --- Auth Functions ---
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try { 
      // Force the session to clear when the tab closes
      await setPersistence(auth, browserSessionPersistence);
      
      // Proceed with normal login
      await signInWithEmailAndPassword(auth, email, password); 
      toast.success('Logged in successfully!'); 
    } 
    catch { 
      setLoginError("Invalid email or password."); 
    }
  };
  
  const handleLogout = async () => { await signOut(auth); toast.success('Logged out.'); };

  // --- Delete Global Function ---
  const handleDeleteDoc = async (colName: string, id: string, name: string) => {
    if(window.confirm(`Are you sure you want to delete this ${name}?`)) {
      await deleteDoc(doc(db, colName, id));
      toast.success(`${name} deleted!`);
    }
  };

  // --- Cloudinary Upload Functions ---
  const CLOUDINARY_CLOUD_NAME = 'vbhdgacb'; 
  const CLOUDINARY_UPLOAD_PRESET = 'cota_uploads'; 

  const handleUploadAdvert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bizFile) return toast.error('Please select an image file first.');
    setIsUploading(true);
    
    const formData = new FormData();
    formData.append('file', bizFile);
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (data.secure_url) {
        await addDoc(collection(db, 'adverts'), { name: bizName, contact: bizContact, imageUrl: data.secure_url, createdAt: serverTimestamp() });
        setBizName(''); setBizContact(''); setBizFile(null);
        toast.success('Advert uploaded successfully!');
      } else {
        throw new Error('Cloudinary error');
      }
    } catch (err) { toast.error('Upload failed. Check your Cloudinary settings.'); }
    setIsUploading(false);
  };

  const handleUploadBulletin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulletinFile) return toast.error('Please select a PDF first.');
    setIsUploading(true);
    
    const formData = new FormData();
    formData.append('file', bulletinFile);
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (data.secure_url) {
        await setDoc(doc(db, 'settings', 'bulletin'), { url: data.secure_url, updatedAt: serverTimestamp() });
        setBulletinFile(null);
        toast.success('Weekly Bulletin updated successfully!');
      } else {
        throw new Error('Cloudinary error');
      }
    } catch (err) { toast.error('Upload failed. Check your Cloudinary settings.'); }
    setIsUploading(false);
  };

  // --- Standard Submit Handlers ---
  const handleAddNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDoc(collection(db, 'notices'), { title: noticeTitle, details: noticeDetails, createdAt: serverTimestamp() });
    setNoticeTitle(''); setNoticeDetails(''); toast.success('Notice posted!');
  };

  const handleAddWord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (words.length > 0) {
      toast.error('A Word of the Week is already posted. Delete it before posting a new one.');
      return;
    }
    try {
      await addDoc(collection(db, 'wordOfTheWeek'), { title: wordTitle, content: wordContent, createdAt: serverTimestamp() });
      setWordTitle(''); setWordContent(''); toast.success('Word of the week posted!');
    } catch (err) {
      console.error(err);
      toast.error('Failed to post Word of the Week.');
    }
  };

  const handleAddCalendar = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDoc(collection(db, 'calendar'), { date: calDate, event: calEvent, createdAt: serverTimestamp() });
    setCalDate(''); setCalEvent(''); toast.success('Event added to calendar!');
  };

  const handleAddNeed = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDoc(collection(db, 'needs'), { item: needItem, createdAt: serverTimestamp() });
    setNeedItem(''); toast.success('Church need added!');
  };

  const handleAddAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDoc(collection(db, 'accounts'), { type: accType, bank: accBank, name: accName, number: accNum, createdAt: serverTimestamp() });
    setAccType(''); setAccBank(''); setAccName(''); setAccNum(''); toast.success('Bank account added!');
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDoc(collection(db, 'members'), { name: memberName, birthday: memberDob, anniversary: memberAnniversary, createdAt: serverTimestamp() });
    setMemberName(''); setMemberDob(''); setMemberAnniversary(''); toast.success('Church Member added!');
  };

  // --- Screens ---
  if (isCheckingAuth) return <div className="min-h-screen bg-neutral-100 flex items-center justify-center font-bold text-emerald-900">Loading Secure Portal...</div>;
  
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-4">
        <Toaster position="top-center" />
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-neutral-200">
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-emerald-950 leading-tight">Church of the Advent <br /><span className="text-emerald-700 text-xl md:text-2xl mt-1 block">Admin Portal</span></h1>
          </div>
          {loginError && <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg text-center font-medium">{loginError}</div>}
          <form onSubmit={handleLogin} className="space-y-5">
            <div><label className="block text-sm font-medium text-neutral-700 mb-1">Admin Email</label><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 rounded-lg" placeholder="admin@churchoftheadvent.com" /></div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Password</label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 pr-12 bg-neutral-50 border border-neutral-300 rounded-lg" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500">
                  {showPassword ? <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg> : <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>}
                </button>
              </div>
            </div>
            <button type="submit" className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-lg transition shadow-md">Secure Login</button>
          </form>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'word', label: 'Word for the Week' },
    { id: 'notices', label: 'Notices & Announcements' },
    { id: 'prayers', label: 'Prayer Requests' },
    { id: 'calendar', label: 'Church Calendar' },
    { id: 'needs', label: 'Church Needs' },
    { id: 'accounts', label: 'Bank Accounts' },
    { id: 'members', label: 'Church Membership' },
    { id: 'businesses', label: 'Parishioner Adverts' },
    { id: 'bulletin', label: 'Upload Bulletin' },
  ];

  return (
    <div className="min-h-screen flex bg-neutral-50 font-sans text-neutral-800">
      <Toaster position="top-right" />
      
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-emerald-950 text-white flex items-center justify-between px-4 z-40 shadow-md">
        <div className="flex flex-col"><span className="font-serif font-bold text-base">Church of the Advent</span><span className="text-emerald-300 text-xs">Admin</span></div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">{isSidebarOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}</svg></button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 w-64 bg-emerald-950 text-white flex flex-col shadow-2xl z-30 transition-transform duration-300 pt-16 md:pt-0`}>
        <div className="hidden md:flex h-20 items-center justify-center border-b border-emerald-800 text-center px-4"><h1 className="font-serif font-bold tracking-wider text-amber-400">COTA ADMIN</h1></div>
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button key={item.id} onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }} className={`w-full text-left px-4 py-3 rounded-lg font-medium text-sm ${activeTab === item.id ? 'bg-amber-500 text-emerald-950 shadow-md' : 'hover:bg-emerald-900 text-emerald-100'}`}>{item.label}</button>
          ))}
        </nav>
        <div className="p-4 border-t border-emerald-800 space-y-3">
          <a href="/" className="block w-full text-center px-4 py-2 bg-emerald-800 hover:bg-emerald-700 rounded-lg text-sm font-medium">View Live Site</a>
          <button onClick={handleLogout} className="block w-full text-center px-4 py-2 text-emerald-200 hover:text-white text-sm">Sign Out</button>
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-8 pt-20 md:pt-8 overflow-y-auto w-full">
        
        {/* Word for the Week */}
        {activeTab === 'word' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header>
              <h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Word for the Week</h2>
              <p className="text-neutral-500">Post the weekly spiritual message for the congregation. Only one can be active at a time.</p>
            </header>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">

              {words.length > 0 ? (
                <div className="mb-8 border-b border-neutral-100 pb-8">
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-sm font-medium mb-4">
                    A Word of the Week is already active. Delete it below before posting a new one.
                  </div>
                </div>
              ) : (
                <form className="flex flex-col gap-4 mb-8 border-b border-neutral-100 pb-8" onSubmit={handleAddWord}>
                  <input 
                    type="text" 
                    value={wordTitle} 
                    onChange={(e) => setWordTitle(e.target.value)} 
                    placeholder="Bible Verse (e.g., Philippians 4:6-7)" 
                    className="w-full px-4 py-2 border rounded-lg" 
                    required 
                  />
                  <textarea 
                    value={wordContent} 
                    onChange={(e) => setWordContent(e.target.value)} 
                    placeholder="Enter your message here..." 
                    rows={5} 
                    className="w-full px-4 py-2 border rounded-lg" 
                    required
                  ></textarea>
                  <button type="submit" className="self-end bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium">Post Message</button>
                </form>
              )}

              <div className="space-y-4">
                {words.map(word => (
                  <div key={word.id} className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-emerald-900 italic">"{word.title}"</h4>
                      <button onClick={() => handleDeleteDoc('wordOfTheWeek', word.id, 'Word')} className="text-red-500 hover:text-red-700 font-medium text-sm">Delete</button>
                    </div>
                    <p className="text-sm text-neutral-600 whitespace-pre-wrap">{word.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Notices */}
        {activeTab === 'notices' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header><h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Manage Notices</h2></header>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <form className="flex flex-col gap-4 mb-8 border-b border-neutral-100 pb-8" onSubmit={handleAddNotice}>
                <input type="text" value={noticeTitle} onChange={(e) => setNoticeTitle(e.target.value)} placeholder="Notice Title" className="w-full px-4 py-2 border rounded-lg" required />
                <textarea value={noticeDetails} onChange={(e) => setNoticeDetails(e.target.value)} placeholder="Notice Details" rows={3} className="w-full px-4 py-2 border rounded-lg" required></textarea>
                <button type="submit" className="self-end bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium">Post Notice</button>
              </form>
              <div className="space-y-4">
                {notices.map(notice => (
                  <div key={notice.id} className="flex justify-between p-4 bg-neutral-50 rounded-lg border">
                    <div><h4 className="font-bold text-emerald-900">{notice.title}</h4><p className="text-sm text-neutral-600 mt-1">{notice.details}</p></div>
                    <button onClick={() => handleDeleteDoc('notices', notice.id, 'Notice')} className="text-red-500 font-medium text-sm">Delete</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Prayer Requests */}
        {activeTab === 'prayers' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header><h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Prayer Requests</h2></header>
            <div className="space-y-4">
              {prayers.length === 0 ? <p className="p-8 text-center text-neutral-500 bg-white rounded-2xl border">No pending prayer requests.</p> : prayers.map(prayer => (
                <div key={prayer.id} className="bg-white p-6 rounded-2xl border border-l-4 border-l-amber-500">
                  <div className="flex justify-between mb-3">
                    <div><h4 className="font-bold text-emerald-950">{prayer.name}</h4><p className="text-xs text-neutral-500">{prayer.email}</p></div>
                    <span className="text-xs text-neutral-400">{prayer.createdAt?.toDate().toLocaleDateString() || 'Just now'}</span>
                  </div>
                  <p className="text-neutral-700 italic bg-neutral-50 p-4 rounded-lg">"{prayer.request}"</p>
                  <div className="mt-4 text-right">
                    <button onClick={() => handleDeleteDoc('prayers', prayer.id, 'Prayer Request')} className="text-emerald-600 font-medium text-sm px-3 py-1 bg-emerald-50 rounded">Mark as Prayed For (Delete)</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Calendar */}
        {activeTab === 'calendar' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header><h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Church Calendar</h2></header>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <form className="flex flex-col md:flex-row gap-4 mb-8 border-b border-neutral-100 pb-8" onSubmit={handleAddCalendar}>
                <input type="text" value={calDate} onChange={(e) => setCalDate(e.target.value)} placeholder="Date (e.g. DEC. 25)" className="md:w-1/3 px-4 py-2 border rounded-lg" required />
                <input type="text" value={calEvent} onChange={(e) => setCalEvent(e.target.value)} placeholder="Event Name" className="flex-1 px-4 py-2 border rounded-lg" required />
                <button type="submit" className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium">Add Event</button>
              </form>
              <table className="w-full text-left"><tbody className="divide-y text-sm">
                {calendar.map((cal) => (
                  <tr key={cal.id} className="hover:bg-neutral-50"><td className="p-3 font-bold text-emerald-800 w-1/3">{cal.date}</td><td className="p-3 text-neutral-700">{cal.event}</td><td className="p-3 text-right"><button onClick={() => handleDeleteDoc('calendar', cal.id, 'Event')} className="text-red-500 font-medium">Remove</button></td></tr>
                ))}
              </tbody></table>
            </div>
          </div>
        )}

        {/* Needs */}
        {activeTab === 'needs' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header><h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Church Needs</h2></header>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <form className="flex flex-col md:flex-row gap-4 mb-8 border-b border-neutral-100 pb-8" onSubmit={handleAddNeed}>
                <input type="text" value={needItem} onChange={(e) => setNeedItem(e.target.value)} placeholder="E.g. Doors x 12 @ N170,000" className="flex-1 px-4 py-2 border rounded-lg" required />
                <button type="submit" className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium">Add Need</button>
              </form>
              <ul className="space-y-3">
                {needs.map(need => (
                  <li key={need.id} className="flex justify-between p-3 bg-neutral-50 rounded-lg border"><span className="font-medium text-neutral-700">{need.item}</span><button onClick={() => handleDeleteDoc('needs', need.id, 'Need')} className="text-red-500 text-sm font-medium">Delete</button></li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Accounts */}
        {activeTab === 'accounts' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header><h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Bank Accounts</h2></header>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 border-b border-neutral-100 pb-8" onSubmit={handleAddAccount}>
                <input type="text" value={accType} onChange={(e) => setAccType(e.target.value)} placeholder="Account Type (e.g. Project)" className="px-4 py-2 border rounded-lg" required />
                <input type="text" value={accBank} onChange={(e) => setAccBank(e.target.value)} placeholder="Bank Name" className="px-4 py-2 border rounded-lg" required />
                <input type="text" value={accName} onChange={(e) => setAccName(e.target.value)} placeholder="Account Name" className="px-4 py-2 border rounded-lg" required />
                <input type="text" value={accNum} onChange={(e) => setAccNum(e.target.value)} placeholder="Account Number" className="px-4 py-2 border rounded-lg" required />
                <button type="submit" className="md:col-span-2 bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium">Add Bank Account</button>
              </form>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {accounts.map(acc => (
                  <div key={acc.id} className="p-4 bg-neutral-50 rounded-lg border relative">
                    <button onClick={() => handleDeleteDoc('accounts', acc.id, 'Account')} className="absolute top-4 right-4 text-red-500 font-bold">X</button>
                    <p className="text-xs font-semibold text-neutral-500 uppercase">{acc.type}</p><p className="font-bold text-emerald-900 mt-1">{acc.name}</p><p className="font-mono text-lg text-amber-600">{acc.number}</p><p className="text-sm text-neutral-600">{acc.bank}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Members */}
        {activeTab === 'members' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header><h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Church Membership</h2></header>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <form className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 border-b border-neutral-100 pb-8" onSubmit={handleAddMember}>
                <input type="text" value={memberName} onChange={(e) => setMemberName(e.target.value)} placeholder="Member Name(s)" className="px-4 py-2 border rounded-lg" required />
                <input type="text" value={memberDob} onChange={(e) => setMemberDob(e.target.value)} placeholder="Birthday (e.g. March 15)" className="px-4 py-2 border rounded-lg" />
                <input type="text" value={memberAnniversary} onChange={(e) => setMemberAnniversary(e.target.value)} placeholder="Anniversary (e.g. June 20)" className="px-4 py-2 border rounded-lg" />
                <button type="submit" className="md:col-span-3 bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium">Add Member</button>
              </form>
              <table className="w-full text-left"><tbody className="divide-y text-sm">
                <tr className="text-emerald-900 font-semibold text-sm">
                  <th className="pb-3 pl-3">Name</th>
                  <th className="pb-3 pl-3">Birthday</th>
                  <th className="pb-3 pl-3">Anniversary</th>
                  <th className="pb-3 pr-3 text-right">Action</th>
                </tr>
                {members.map((m) => (
                  <tr key={m.id} className="hover:bg-neutral-50">
                    <td className="p-3 font-bold text-emerald-800">{m.name}</td>
                    <td className="p-3 text-neutral-700">{m.birthday || '-'}</td>
                    <td className="p-3 text-neutral-700">{m.anniversary || '-'}</td>
                    <td className="p-3 text-right">
                      <button onClick={() => handleDeleteDoc('members', m.id, 'Member')} className="text-red-500 font-medium">Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody></table>
            </div>
          </div>
        )}

        {/* Businesses / Adverts */}
        {activeTab === 'businesses' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header><h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Parishioner Adverts</h2></header>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 border-b border-neutral-100 pb-8" onSubmit={handleUploadAdvert}>
                <input type="text" value={bizName} onChange={(e) => setBizName(e.target.value)} placeholder="Business Name" className="px-4 py-2 border rounded-lg" required />
                <input type="text" value={bizContact} onChange={(e) => setBizContact(e.target.value)} placeholder="Contact (Phone or Email)" className="px-4 py-2 border rounded-lg" required />
                <input type="file" accept="image/*" onChange={(e) => setBizFile(e.target.files ? e.target.files[0] : null)} className="md:col-span-2 px-4 py-2 border rounded-lg bg-neutral-50" required />
                <button type="submit" disabled={isUploading} className="md:col-span-2 bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50">
                  {isUploading ? 'Uploading...' : 'Upload Advert'}
                </button>
              </form>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {businesses.map(b => (
                  <div key={b.id} className="bg-neutral-50 rounded-lg border overflow-hidden relative group flex flex-col">
                    <img src={b.imageUrl} alt={b.name} className="w-full h-24 object-cover" />
                    <button onClick={() => handleDeleteDoc('adverts', b.id, 'Advert')} className="absolute top-1 right-1 bg-red-600 text-white w-6 h-6 rounded-full text-xs font-bold">X</button>
                    <div className="p-2 text-center">
                      <p className="text-xs font-bold text-emerald-900 truncate">{b.name}</p>
                      {b.contact && <p className="text-[10px] text-neutral-500 mt-1 truncate">{b.contact}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Upload Bulletin */}
        {activeTab === 'bulletin' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <header><h2 className="text-2xl md:text-3xl font-bold text-emerald-950">Weekly Bulletin</h2></header>
            <div className="bg-white p-12 rounded-2xl shadow-sm border border-neutral-200 text-center border-dashed border-2">
              <form onSubmit={handleUploadBulletin}>
                <input type="file" accept="application/pdf" onChange={(e) => setBulletinFile(e.target.files ? e.target.files[0] : null)} className="mb-4 text-center block mx-auto" required />
                <button type="submit" disabled={isUploading} className="bg-emerald-700 text-white px-8 py-3 rounded-lg font-bold transition shadow-md disabled:opacity-50">
                  {isUploading ? 'Uploading PDF...' : 'Upload New Bulletin'}
                </button>
              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}