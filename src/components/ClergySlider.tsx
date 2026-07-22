import { useState, useEffect } from 'react';
import type { Clergy } from '../types';

interface ClergySliderProps {
  clergy: Clergy[];
}

export default function ClergySlider({ clergy }: ClergySliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-sliding effect every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % clergy.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [clergy.length]);

  // Helper to get 3 items wrapping around the array
  const visibleClergy = [
    clergy[activeIndex % clergy.length],
    clergy[(activeIndex + 1) % clergy.length],
    clergy[(activeIndex + 2) % clergy.length],
  ];

  return (
    <section id="clergy" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-serif font-bold text-emerald-950 mb-2">Our Leadership</h2>
        <p className="text-emerald-700 font-medium mb-12 italic">Diocese of Lagos (Anglican Communion)</p>
        
        {/* We use flex and md:grid here so that we only show the 1st sliding item on Mobile, but all 3 on Desktop */}
        <div className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {visibleClergy.map((person, idx) => (
            <div 
              key={`${person.id}-${idx}`} 
              className={`bg-emerald-900/5 rounded-2xl p-6 md:p-8 border border-emerald-900/10 w-full max-w-sm transition-all duration-500 transform shadow-sm hover:-translate-y-1 hover:shadow-md ${
                idx !== 0 ? 'hidden md:block' : 'block'
              }`}
            >
              <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-emerald-800 shadow-md mb-6">
                <img src={person.imageUrl} alt={person.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-emerald-950">{person.name}</h3>
              <p className="text-amber-600 font-semibold tracking-wide uppercase text-sm mt-1">{person.role}</p>
              <div className="mt-6 pt-4 border-t border-emerald-900/10">
                <p className="text-sm text-gray-500">Contact / WhatsApp</p>
                <p className="text-emerald-900 font-medium mt-0.5">{person.phone}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}