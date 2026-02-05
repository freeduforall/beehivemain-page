import React from 'react';
import { TARIFFS, SPECIAL_PACKAGES } from '../constants';
import { Check, Star } from 'lucide-react';

const Tariff: React.FC = () => {
  return (
    <div className="bg-[#FFF9F0] pt-20 md:pt-28 lg:pt-32 pb-20 md:pb-32 lg:pb-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12 md:mb-20 lg:mb-24">
          <h3 className="text-amber-500 font-script text-xl sm:text-2xl md:text-3xl mb-1 sm:mb-2">
            Price For
          </h3>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-[#0F4C45]">
            Travel The World
          </h1>
        </div>

        {/* Vertical Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12 mb-20 md:mb-32 lg:mb-40">
          {TARIFFS.map((t) => (
            <div key={t.id} className="group bg-white rounded-2xl md:rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-sm hover:shadow-xl md:hover:shadow-2xl transition-all duration-300 border border-stone-100">
              <div className="h-48 sm:h-56 md:h-60 lg:h-64 overflow-hidden relative">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 bg-gradient-to-t from-black/60 to-transparent">
                  <div className="text-amber-400 flex mb-1 md:mb-2">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} size={12} sm:size={14} fill="currentColor" />
                    ))}
                  </div>
                  <h3 className="text-white text-lg sm:text-xl font-black uppercase tracking-wider md:tracking-widest">
                    {t.name}
                  </h3>
                </div>
              </div>
              
              <div className="p-6 md:p-8 lg:p-10">
                <div className="flex items-end gap-2 mb-6 md:mb-8">
                  <span className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0F4C45]">
                    ₹{t.price.replace('/-', '')}
                  </span>
                  <span className="text-stone-400 text-xs font-bold uppercase mb-0.5 md:mb-1 tracking-wider md:tracking-widest">
                    / Night
                  </span>
                </div>
                
                <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8 lg:mb-10">
                  {t.details.split('. ').map((detail, i) => (
                    <li key={i} className="flex items-start gap-3 md:gap-4 text-stone-500 text-xs md:text-sm">
                      <div className="w-4 h-4 md:w-5 md:h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={10} md:size={12} strokeWidth={3} />
                      </div>
                      <span>{detail}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-3 md:gap-4 text-stone-500 text-xs md:text-sm">
                    <div className="w-4 h-4 md:w-5 md:h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={10} md:size={12} strokeWidth={3} />
                    </div>
                    <span>{t.capacity}</span>
                  </li>
                </ul>

                <button className="w-full py-3 md:py-4 rounded-full font-black text-xs md:text-[10px] tracking-[0.2em] md:tracking-[0.3em] uppercase border-2 border-[#0F4C45] text-[#0F4C45] hover:bg-[#0F4C45] hover:text-white transition-all duration-300">
                  BOOK THIS PLAN
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Special Packages Table - Responsive Fix */}
        <div className="bg-[#0F4C45] rounded-2xl md:rounded-[2rem] lg:rounded-[3rem] p-6 md:p-10 lg:p-16 xl:p-20 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-8 md:mb-12 lg:mb-16 text-center">
              Holiday <span className="text-amber-400 italic">Packages</span>
            </h2>
            
            <div className="space-y-4 sm:space-y-6 md:space-y-8">
              {SPECIAL_PACKAGES.map((pkg, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 hover:bg-white/10 transition-all duration-300">
                  <div className="flex flex-col lg:flex-row justify-between items-start gap-4 sm:gap-6 md:gap-8">
                    <div className="w-full lg:w-auto lg:flex-1">
                      <h4 className="text-lg sm:text-xl md:text-2xl font-black text-amber-400 mb-1 sm:mb-2">
                        {pkg.type}
                      </h4>
                      <p className="text-white/60 text-xs sm:text-sm md:text-base max-w-xl">
                        {pkg.inclusions}
                      </p>
                    </div>
                    
                    <div className="flex justify-between sm:justify-start gap-4 md:gap-6 lg:gap-8 w-full lg:w-auto lg:flex-shrink-0">
                      <div className="text-center flex-1 sm:flex-none">
                        <p className="text-[9px] xs:text-[10px] uppercase tracking-wider md:tracking-widest text-white/40 font-bold mb-1">
                          2N / 3D
                        </p>
                        <p className="text-lg sm:text-xl md:text-2xl font-black">
                          ₹{pkg.price2n3d.replace('/-', '')}
                        </p>
                      </div>
                      
                      <div className="text-center flex-1 sm:flex-none">
                        <p className="text-[9px] xs:text-[10px] uppercase tracking-wider md:tracking-widest text-white/40 font-bold mb-1">
                          3N / 4D
                        </p>
                        <p className="text-lg sm:text-xl md:text-2xl font-black">
                          ₹{pkg.price3n4d.replace('/-', '')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="absolute -bottom-10 -left-10 sm:-bottom-16 sm:-left-16 md:-bottom-20 md:-left-20 w-40 h-40 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-white/5 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Tariff;