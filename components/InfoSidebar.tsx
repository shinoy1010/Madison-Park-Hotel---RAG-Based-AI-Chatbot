
import React from 'react';

const InfoSidebar: React.FC = () => {
  return (
    <div className="hidden lg:flex flex-col w-80 bg-[#f9f8f4] border-r border-slate-200 p-8 shrink-0">
      <div className="mb-10">
        <h3 className="serif-font text-xl text-[#2c3e2d] mb-4 border-b border-[#2c3e2d]/20 pb-2">Location</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          11 Madison Avenue<br />
          New York, NY 10010<br />
          At 24th Street
        </p>
      </div>

      <div className="mb-10">
        <h3 className="serif-font text-xl text-[#2c3e2d] mb-4 border-b border-[#2c3e2d]/20 pb-2">Reservations</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Released on the 1st of each month at 9:00 AM ET for the following month via Tock.
        </p>
      </div>

      <div className="mb-10">
        <h3 className="serif-font text-xl text-[#2c3e2d] mb-4 border-b border-[#2c3e2d]/20 pb-2">Experience</h3>
        <ul className="text-sm text-slate-600 space-y-2">
          <li>• Entirely Plant-Based</li>
          <li>• Three Michelin Stars</li>
          <li>• Elegant Dining</li>
        </ul>
      </div>

      <div className="mt-auto pt-8 border-t border-slate-200">
        <p className="text-[10px] uppercase tracking-widest text-slate-400">
          Inquiries: info@elevenmadisonpark.com
        </p>
      </div>
    </div>
  );
};

export default InfoSidebar;
