import React, { useEffect, useRef, useState } from 'react';
import { Plus, Coffee, Wind, Tv, Shield, Beer, Droplets, MapPin, Sparkles, Home, Bed, Users, Tent, Utensils, Music, Waves, CheckCircle2 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ImageErrorState {
  [key: string]: boolean;
}

const Facilities: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const revealSectionRef = useRef<HTMLDivElement>(null);
  
  const [imageErrors, setImageErrors] = useState<ImageErrorState>({});
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleImageError = (imageKey: string) => {
    setImageErrors(prev => ({ ...prev, [imageKey]: true }));
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation for content
      gsap.from(".reveal-header > *", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out"
      });

      // Sharp Parallax
      gsap.to(".fac-hero-img", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });

      // FIXED: Use section container as trigger instead of self-referencing
      gsap.from(".reveal-card", {
        scrollTrigger: {
          trigger: revealSectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
        y: 30,
        opacity: 0,
        stagger: 0.05,
        duration: 0.6,
        ease: "power2.out"
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  const facilityList = [
    "Hot Water / Filter Water",
    "Twin, Double or single beds",
    "En-suite bathrooms",
    "Air conditioning or fan cooling system",
    "Satellite Television",
    "In-room safes (*) or a safe system",
    "Tea and coffee making facilities (*)",
    "Campfire / Refreshment area",
    "Barbeque Dinner with music",
    "Play area",
    "Natural Pond",
    "Designed Rooms",
    "Kitchen and Homely food",
    "Close to Major Tourist Destinations",
    "Accommodation for Group and Family"
  ];

  // 🎯 Activities & Facilities categories
  const activitiesCategories = [
    {
      title: "👨‍👩‍👧‍👦 Family & Kids",
      items: [
        "Kids' Playground",
        "Rope Swing",
        "Carroms",
        "Shuttle (Badminton)",
        "Basketball",
        "Volleyball"
      ]
    },
    {
      title: "🌊 Water & Outdoor Fun",
      items: [
        "Swimming Pool (20 × 40 ft)",
        "Private Swimming Pool (Time-scheduled)",
        "Fishing",
        "Boating"
      ]
    },
    {
      title: "🌲 Nature & Experience",
      items: [
        "Horse Riding",
        "Campfire in Forest Ambience (3 Dedicated Sites)",
        "Fresh Air & Green Surroundings"
      ]
    },
    {
      title: "🕌 Nearby Attractions",
      items: [
        "Ancient Temples (Nearby)",
        "Mosque Nearby for Prayer"
      ]
    }
  ];

  const breakfastStandards = [
    "Freshly cooked every morning",
    "Ingredients sourced locally from farms",
    "Hygienic kitchen and food handling practices",
    "No overnight or reheated food",
    "Vegetarian and non-vegetarian options available (on request)",
    "Seasonal and traditional menu items",
    "Served within fixed breakfast timings",
    "Custom breakfast options for groups (with prior notice)"
  ];

  // FIXED: Unique image data with proper alt text
  const highlightImages = [
    {
      src: "https://beehivewayanad.com/images/f1.png",
      alt: "Traditional Kerala-style cottage exterior surrounded by coffee plants at Beehive Resort",
      fallback: "/placeholder-cottage.jpg",
      key: "f1"
    },
    {
      src: "https://beehivewayanad.com/images/f3.png",
      alt: "Stone pathway leading through lush greenery at Beehive Resort plantation",
      fallback: "/placeholder-pathway.jpg",
      key: "f3"
    },
    {
      src: "https://beehivewayanad.com/images/f4.png",
      alt: "Evening atmosphere with warm lighting at Beehive Resort common area",
      fallback: "/placeholder-evening.jpg",
      key: "f4"
    },
    {
      src: "https://beehivewayanad.com/images/f2.png",
      alt: "Serene natural pond reflecting sky surrounded by tropical plants at Beehive Resort",
      fallback: "/placeholder-pond.jpg",
      key: "f2"
    }
  ];

  return (
    <div ref={containerRef} className="bg-[#FFF9F0] overflow-x-hidden">
      {/* High-Contrast Hero */}
      <section 
        ref={heroRef} 
        className="relative h-[85vh] flex items-center bg-[#0F4C45] overflow-hidden"
        aria-label="Beehive Resort hero section"
      >
        <div className="absolute inset-0 z-0">
          <img 
            src={imageErrors.hero ? "/fallback-resort.jpg" : "https://beehivewayanad.com/images/resort.jpg"} 
            className="fac-hero-img w-full h-full object-cover opacity-60" 
            alt="Panoramic view of Beehive Resort nestled in Wayanad coffee plantations" 
            loading="lazy"
            onError={() => handleImageError("hero")}
            role="presentation"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F4C45] via-[#0F4C45]/80 to-[#0F4C45]/60"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 pt-24">
          <div className="reveal-header max-w-4xl">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="h-px w-8 sm:w-10 bg-amber-400" aria-hidden="true"></div>
              <span className="text-amber-400 font-black uppercase tracking-[0.3em] sm:tracking-[0.5em] text-[10px] sm:text-xs">Premium Sanctuaries</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[8rem] xl:text-[10rem] font-black text-white leading-[0.9] mb-6 sm:mb-10 tracking-tighter">
              LIVE IN <br/> <span className="text-amber-400 italic">STYLE</span>
            </h1>
            <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl font-light leading-relaxed max-w-2xl drop-shadow-xl opacity-90">
              Set on <span className="text-amber-400 font-black">six acres of coffee plantation</span>, Beehive provides the finest resort experiences with ultimate privacy and comfort.
            </p>
          </div>
        </div>
      </section>

      {/* In-Room Facilities Section */}
      <section 
        ref={revealSectionRef}
        className="py-24 md:py-40 px-4 sm:px-6"
        aria-label="In-room facilities and amenities"
      >
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 items-start">
            {/* Left: Interactive Image Group */}
            <div className="lg:col-span-6 relative reveal-card">
              <div className="relative z-10 rounded-[2.5rem] md:rounded-[4rem] overflow-hidden border-[12px] border-white shadow-2xl rotate-2">
                <img 
                  src={imageErrors.room1 ? "/fallback-room.jpg" : "https://beehivewayanad.com/images/Rooms1.png"} 
                  className="w-full h-auto" 
                  alt="Spacious room interior with wooden furniture and natural lighting at Beehive Resort" 
                  loading="lazy"
                  onError={() => handleImageError("room1")}
                />
              </div>
              <div className="absolute -bottom-10 -left-6 md:-bottom-16 md:-left-16 z-20 w-40 md:w-64 aspect-square rounded-[2rem] md:rounded-[3rem] overflow-hidden border-[8px] md:border-[15px] border-white shadow-2xl -rotate-6">
                <img 
                  src={imageErrors.f3 ? "/fallback-detail.jpg" : "https://beehivewayanad.com/images/f3.png"} 
                  className="w-full h-full object-cover" 
                  alt="Close-up view of resort amenities and decor details" 
                  loading="lazy"
                  onError={() => handleImageError("f3")}
                />
              </div>
              <div className="absolute -top-12 right-0 z-0 w-48 h-48 bg-amber-400/10 rounded-full blur-[80px]" aria-hidden="true"></div>
            </div>

            {/* Right: Detailed Amenities List */}
            <div className="lg:col-span-6 reveal-card pt-10 lg:pt-0">
              <h2 className="text-4xl md:text-7xl font-black text-[#0F4C45] mb-8 leading-tight tracking-tighter">
                In-Room <br/><span className="text-amber-400 italic font-script normal-case tracking-normal">Facilities</span>
              </h2>
              <p className="text-stone-500 text-lg md:text-xl mb-12 font-light leading-relaxed">
                Experience an authentic coffee plantation retreat where every detail is designed for your relaxation.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                {facilityList.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center gap-5 group p-2 hover:translate-x-2 transition-transform duration-300 focus-within:translate-x-2 focus-within:outline-none"
                    tabIndex={0}
                    role="listitem"
                  >
                    <div 
                      className="w-10 h-10 rounded-2xl bg-amber-400/10 flex items-center justify-center text-amber-500 shrink-0 group-hover:bg-amber-400 group-hover:text-white transition-all shadow-sm focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
                      aria-label="Checkmark icon"
                      role="img"
                    >
                      <CheckCircle2 size={18} />
                    </div>
                    <span className="text-[#0F4C45] text-xs font-black uppercase tracking-widest">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🎯 Activities & Facilities Section */}
      <section 
        className="py-24 md:py-40 bg-gradient-to-b from-white to-amber-50/30 px-4 sm:px-6"
        aria-label="Activities and facilities"
      >
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-20 reveal-card">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-10 bg-amber-400" aria-hidden="true"></div>
              <span className="text-amber-400 font-black uppercase tracking-[0.5em] text-[11px] md:text-xs">More Than Just a Stay</span>
              <div className="h-px w-10 bg-amber-400" aria-hidden="true"></div>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-8xl font-black text-[#0F4C45] mb-6 leading-tight tracking-tighter">
              🎯 Activities & <span className="text-amber-400">Facilities</span>
            </h2>
            <p className="text-stone-500 text-base sm:text-lg md:text-xl max-w-3xl mx-auto font-light px-2 sm:px-0">
              A complete experience for all ages - from thrilling adventures to peaceful moments in nature
            </p>
          </div>

          {/* Activities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-20">
            {activitiesCategories.map((category, index) => (
              <div 
                key={index} 
                className="reveal-card"
                role="region"
                aria-label={`${category.title} activities`}
              >
                <div className="bg-white rounded-2xl sm:rounded-[2rem] p-6 sm:p-8 h-full shadow-xl border border-amber-100 hover:shadow-2xl transition-shadow duration-300 focus-within:shadow-2xl">
                  <h3 className="text-lg sm:text-xl font-black text-[#0F4C45] mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-amber-100">
                    {category.title}
                  </h3>
                  <ul className="space-y-3 sm:space-y-4">
                    {category.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 sm:gap-3">
                        <div 
                          className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-400/10 flex items-center justify-center text-amber-500 mt-0.5 sm:mt-1 shrink-0"
                          aria-hidden="true"
                        >
                          <Plus size={10} className="sm:w-3 sm:h-3" />
                        </div>
                        <span className="text-stone-700 font-medium text-xs sm:text-sm leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* 🍽️ Breakfast Compliance Section */}
          <div className="bg-gradient-to-r from-[#0F4C45] to-[#1A6B62] rounded-2xl sm:rounded-3xl md:rounded-[3rem] p-6 sm:p-8 md:p-16 reveal-card shadow-2xl">
            <div className="flex flex-col lg:flex-row lg:items-center gap-8 md:gap-12">
              {/* Left Content */}
              <div className="lg:w-1/2">
                <div className="flex items-center gap-4 mb-6">
                  <div 
                    className="w-12 h-12 sm:w-16 sm:h-16 bg-amber-400/20 rounded-xl sm:rounded-2xl flex items-center justify-center text-amber-300 flex-shrink-0"
                    aria-label="Utensils icon representing breakfast"
                    role="img"
                  >
                    <Utensils size={24} className="sm:w-8 sm:h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-2 leading-tight">
                      Breakfast <span className="text-amber-300">Compliance</span>
                    </h3>
                    <p className="text-amber-100/80 text-sm sm:text-base md:text-lg font-light leading-relaxed">
                      Our breakfast is prepared and served under the highest standards
                    </p>
                  </div>
                </div>
                
                {/* FIXED: Removed hidden class, added responsive text */}
                <p className="text-amber-100/80 text-sm sm:text-base md:text-lg font-light leading-relaxed">
                  {isMobile 
                    ? "Fresh, quality meals prepared daily" 
                    : "Ensuring freshness, quality, and hygiene in every meal we serve to our guests."
                  }
                </p>
              </div>
              
              {/* Right Content - Grid layout */}
              <div className="lg:w-1/2 bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl md:rounded-[2rem] p-4 sm:p-6 md:p-8 border border-white/20">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {breakfastStandards.map((standard, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-white/5 rounded-lg sm:rounded-xl hover:bg-white/10 transition-colors"
                      role="listitem"
                    >
                      <div 
                        className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-amber-400 flex items-center justify-center text-white mt-0.5 sm:mt-1 flex-shrink-0"
                        aria-label="Compliance checkmark"
                        role="img"
                      >
                        <CheckCircle2 size={12} className="sm:w-4 sm:h-4" />
                      </div>
                      <span className="text-white text-xs sm:text-sm font-medium leading-snug sm:leading-normal">
                        {standard}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section 
        className="py-24 md:py-40 bg-[#0F4C45] text-white relative overflow-hidden px-4 sm:px-6"
        aria-label="Resort highlights gallery"
      >
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-24 gap-6 md:gap-10">
            <div className="reveal-card">
              <h3 className="text-amber-400 font-script text-2xl sm:text-3xl md:text-4xl mb-3 md:mb-4">The Atmosphere</h3>
              <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-black uppercase tracking-tighter leading-tight">
                Resort <br className="md:hidden"/><span className="text-amber-400 italic font-script normal-case tracking-normal">Highlights</span>
              </h2>
            </div>
            <p className="reveal-card text-white/40 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-md md:text-right">
              A curated collection of views from our six-acre coffee estate sanctuary in the heart of Wayanad highlands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 md:gap-10">
            {/* Main Feature */}
            <div className="md:col-span-2 md:row-span-2 reveal-card group relative aspect-[3/4] sm:aspect-[4/5] rounded-2xl sm:rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl border-4 border-white/5 focus-within:border-amber-400/50">
              <img 
                src={imageErrors.f1 ? "/fallback-cottage.jpg" : highlightImages[0].src}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                alt={highlightImages[0].alt}
                loading="lazy"
                onError={() => handleImageError("f1")}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F4C45] via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity" aria-hidden="true"></div>
            </div>
            
            {/* Secondary Image 1 */}
            <div className="reveal-card group relative aspect-square rounded-xl sm:rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-xl border-4 border-white/5 focus-within:border-amber-400/50">
              <img 
                src={imageErrors.f3Detail ? "/fallback-pathway.jpg" : highlightImages[1].src}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                alt={highlightImages[1].alt}
                loading="lazy"
                onError={() => handleImageError("f3Detail")}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-30 transition-opacity" aria-hidden="true"></div>
            </div>

            {/* Secondary Image 2 */}
            <div className="reveal-card group relative aspect-square rounded-xl sm:rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-xl border-4 border-white/5 focus-within:border-amber-400/50">
              <img 
                src={imageErrors.f4 ? "/fallback-evening.jpg" : highlightImages[2].src}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                alt={highlightImages[2].alt}
                loading="lazy"
                onError={() => handleImageError("f4")}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-30 transition-opacity" aria-hidden="true"></div>
            </div>

            {/* Wide Image */}
            <div className="md:col-span-2 reveal-card group relative h-[250px] sm:h-[300px] md:h-auto rounded-2xl sm:rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-xl border-4 border-white/5 focus-within:border-amber-400/50">
              <img 
                src={imageErrors.f2 ? "/fallback-pond.jpg" : highlightImages[3].src}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                alt={highlightImages[3].alt}
                loading="lazy"
                onError={() => handleImageError("f2")}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F4C45] via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity" aria-hidden="true"></div>
            </div>
          </div>
        </div>

        {/* Dynamic Background Elements */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-amber-400/5 rounded-full blur-[100px]" aria-hidden="true"></div>
      </section>

      {/* Extra Detail Section for Groups */}
      <section 
        className="py-24 md:py-40 px-4 sm:px-6 text-center bg-white relative"
        aria-label="Group accommodations information"
      >
        <div className="container mx-auto max-w-4xl relative z-10">
           <div 
             className="w-20 h-20 bg-amber-400/10 rounded-full flex items-center justify-center text-amber-500 mx-auto mb-10 shadow-sm"
             aria-label="Users icon representing group accommodations"
             role="img"
           >
             <Users size={40} />
           </div>
           <h2 className="text-3xl sm:text-4xl md:text-7xl font-black text-[#0F4C45] mb-10 leading-tight tracking-tighter">
             Space for the <br/><span className="text-amber-400">Whole Colony</span>
           </h2>
           <p className="text-stone-500 text-base sm:text-lg md:text-2xl font-light leading-relaxed mb-16 max-w-2xl mx-auto">
             Whether you're a couple looking for a <span className="text-[#0F4C45] font-bold">private cottage</span> or a group needing a <span className="text-[#0F4C45] font-bold">large villa</span>, our design caters to every traveler's heartbeat.
           </p>
           <div className="flex flex-wrap justify-center gap-4 md:gap-6" role="list">
              {["Groups", "Families", "Backpackers", "Couples"].map((tag) => (
                <span 
                  key={tag} 
                  className="px-8 sm:px-10 py-3 sm:py-4 bg-stone-50 border border-stone-100 rounded-full text-[10px] sm:text-xs font-black tracking-[0.3em] uppercase shadow-sm text-[#0F4C45] hover:bg-amber-400 hover:text-white transition-all duration-300 cursor-default focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
                  role="listitem"
                >
                  {tag}
                </span>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default Facilities;