import React, { useState, useEffect } from "react";

// Animated Background Component
const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900 to-black"></div>
      
      {/* Animated Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      
      {/* Moving Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/5 to-transparent bg-[size:100px_100px] opacity-20"
           style={{
             backgroundImage: 'linear-gradient(rgba(147, 51, 234, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(147, 51, 234, 0.1) 1px, transparent 1px)'
           }}>
      </div>
    </div>
  );
};

// Custom 3D Pin Container Component
const PinContainer = ({ title, href, children }) => {
  const [transform, setTransform] = useState("");

  const handleMouseEnter = (e) => {
    setTransform("perspective(1000px) rotateX(-10deg) rotateY(0deg) translateZ(50px)");
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const rotateX = (e.clientY - centerY) / 10;
    const rotateY = (centerX - e.clientX) / 10;
    
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(50px)`);
  };

  const handleMouseLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
  };

  const handleClick = () => {
    if (href) {
      window.open(href, '_blank');
    }
  };

  return (
    <div className="relative group">
      {/* Pin */}
      <div className="absolute -top-4 sm:-top-6 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full shadow-lg group-hover:shadow-xl transition-shadow duration-300">
          <div className="w-full h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 animate-pulse"></div>
        </div>
        <div className="w-0.5 h-4 sm:h-6 bg-gradient-to-b from-purple-400 to-transparent mx-auto"></div>
      </div>
      
      {/* Card */}
      <div
        className="relative cursor-pointer transition-all duration-300 ease-out hover:scale-105"
        style={{ transform }}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {/* Floating title */}
        <div className="absolute -top-2 -right-2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 whitespace-nowrap">
          {title}
        </div>
        
        {/* Card shadow */}
        <div className="absolute inset-0 bg-black/20 rounded-2xl transform translate-y-2 sm:translate-y-4 group-hover:translate-y-4 sm:group-hover:translate-y-8 transition-transform duration-300"></div>
        
        {children}
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* Header */}
        <header className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent animate-pulse">
            campXgram
          </h1>
          <p className="mt-2 sm:mt-4 text-sm sm:text-base lg:text-lg text-gray-400 max-w-2xl mx-auto">
            One App | One Campus | One Network
          </p>
        </header>
        
        {/* Cards Container */}
        <div className="flex items-center justify-center min-h-[60vh] sm:min-h-[70vh]">
          <div className="flex flex-col xl:flex-row gap-8 sm:gap-12 lg:gap-16 items-center justify-center w-full max-w-7xl mx-auto">
            
            {/* Hall of Fame Card */}
            <div className="w-full max-w-sm">
              <PinContainer
                title="Hall of Fame"
                href="https://example.com/hall-of-fame"
              >
                <div className="flex basis-full flex-col p-4 sm:p-6 tracking-tight text-slate-100/50 w-full h-64 sm:h-72 lg:h-80 bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-gray-600/80 transition-all duration-300 shadow-2xl">
                  <h3 className="max-w-xs !pb-2 !m-0 font-bold text-lg sm:text-xl lg:text-2xl text-slate-100">
                    Hall of Fame
                  </h3>
                  <div className="text-sm sm:text-base !m-0 !p-0 font-normal mb-3 sm:mb-4 flex-shrink-0">
                    <span className="text-slate-400">
                      Celebrating excellence and outstanding achievements in our campus.
                    </span>
                  </div>
                  <div className="flex flex-1 w-full rounded-lg bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 relative overflow-hidden shadow-inner">
                    {/* Sparkle animations */}
                    <div className="absolute top-3 sm:top-4 right-3 sm:right-4 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full animate-ping"></div>
                    <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 w-1 h-1 bg-white rounded-full animate-pulse"></div>
                    <div className="absolute top-1/2 right-6 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                  </div>
                </div>
              </PinContainer>
            </div>

            {/* CampXClub Card */}
            <div className="w-full max-w-sm">
              <PinContainer
                title="CampXClub"
                href="https://example.com/campxclub"
              >
                <div className="flex basis-full flex-col p-4 sm:p-6 tracking-tight text-slate-100/50 w-full h-64 sm:h-72 lg:h-80 bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-gray-600/80 transition-all duration-300 shadow-2xl">
                  <h3 className="max-w-xs !pb-2 !m-0 font-bold text-lg sm:text-xl lg:text-2xl text-slate-100">
                    CampXClub
                  </h3>
                  <div className="text-sm sm:text-base !m-0 !p-0 font-normal mb-3 sm:mb-4 flex-shrink-0">
                    <span className="text-slate-400">
                      Join your favourite club, connect with new friends in your campus
                    </span>
                  </div>
                  <div className="flex flex-1 w-full rounded-lg bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 relative overflow-hidden shadow-inner">
                    {/* Animated elements */}
                    <div className="absolute top-2 sm:top-3 left-2 sm:left-3 w-2 h-2 sm:w-3 sm:h-3 bg-white/60 rounded-full animate-bounce"></div>
                    <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white/80 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
                    <div className="absolute top-1/2 left-3 sm:left-4 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                  </div>
                </div>
              </PinContainer>
            </div>

            {/* CampXhelp Card */}
            <div className="w-full max-w-sm">
              <PinContainer
                title="campXhelp"
                href="https://example.com/campxhelp"
              >
                <div className="flex basis-full flex-col p-4 sm:p-6 tracking-tight text-slate-100/50 w-full h-64 sm:h-72 lg:h-80 bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-gray-600/80 transition-all duration-300 shadow-2xl">
                  <h3 className="max-w-xs !pb-2 !m-0 font-bold text-lg sm:text-xl lg:text-2xl text-slate-100">
                    CampXhelp
                  </h3>
                  <div className="text-sm sm:text-base !m-0 !p-0 font-normal mb-3 sm:mb-4 flex-shrink-0">
                    <span className="text-slate-400">
                      Post a help request or feedback to your campus admin
                    </span>
                  </div>
                  <div className="flex flex-1 w-full rounded-lg bg-gradient-to-br from-red-400 via-pink-500 to-orange-500 relative overflow-hidden shadow-inner">
                    {/* Animated elements */}
                    <div className="absolute top-2 sm:top-3 left-2 sm:left-3 w-2 h-2 sm:w-3 sm:h-3 bg-white/60 rounded-full animate-bounce"></div>
                    <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white/80 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
                    <div className="absolute top-1/2 left-3 sm:left-4 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                  </div>
                </div>
              </PinContainer>
            </div>
            
          </div>
        </div>
      </div>
      
      {/* Custom Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(120deg); }
          66% { transform: translateY(5px) rotate(240deg); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default App;