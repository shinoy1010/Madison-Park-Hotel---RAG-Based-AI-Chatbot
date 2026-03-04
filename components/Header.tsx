
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full bg-[#2c3e2d] text-[#fcfbf7] py-6 px-8 flex flex-col items-center justify-center shadow-lg sticky top-0 z-50">
      <h1 className="serif-font text-3xl md:text-4xl tracking-widest uppercase mb-1">
        Eleven Madison Park
      </h1>
      <p className="text-xs md:text-sm uppercase tracking-[0.3em] font-light opacity-80">
        Digital Concierge
      </p>
    </header>
  );
};

export default Header;
