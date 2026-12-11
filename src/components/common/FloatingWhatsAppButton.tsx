import React from 'react';
import { publicLinksConfig } from '../../config/publicLinks';
import { useSiteContent } from '../../context/SiteContentContext';

export const FloatingWhatsAppButton: React.FC = () => {
  const globalCms = useSiteContent('global_settings', {
    whatsappNumber: publicLinksConfig.whatsappNumber,
  });
  const message = encodeURIComponent(
    'Hi EduPye! I would like to know more about your programs and online tuition.'
  );
  const whatsappUrl = `https://wa.me/${globalCms.whatsappNumber || publicLinksConfig.whatsappNumber}?text=${message}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 group">
      {/* Hover Tooltip */}
      <div className="pointer-events-none absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-bold px-3 py-1.5 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 border border-slate-700">
        Chat with us on WhatsApp
      </div>

      {/* Soft Pulse Ring */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping pointer-events-none"
      />

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-xl shadow-[#25D366]/35 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.67 8.636 2.67 16c0 2.35.614 4.644 1.78 6.666L2.667 29.333l6.835-1.792A13.27 13.27 0 0 0 16.004 29.333C23.368 29.333 29.337 23.364 29.337 16S23.368 2.667 16.004 2.667zm7.772 18.88c-.325.915-1.9 1.75-2.625 1.856-.67.1-1.518.142-2.448-.154-.564-.18-1.288-.418-2.212-.817-3.892-1.68-6.433-5.6-6.628-5.86-.195-.26-1.584-2.106-1.584-4.018s1.002-2.852 1.358-3.242c.356-.39.776-.488 1.035-.488.258 0 .517.002.743.013.238.012.558-.09.873.666.325.78 1.102 2.692 1.199 2.887.097.195.162.422.032.682-.13.26-.195.422-.39.65-.195.228-.41.51-.585.684-.195.195-.398.406-.17.796.227.39 1.01 1.666 2.168 2.698 1.49 1.328 2.746 1.74 3.136 1.935.39.195.617.162.844-.098.227-.26.974-1.136 1.233-1.526.26-.39.519-.325.875-.195.357.13 2.268 1.07 2.658 1.265.39.195.649.292.746.454.098.163.098.943-.227 1.858z" />
        </svg>
      </a>
    </div>
  );
};
