import React, { useState } from 'react';
import { MapPin, Globe2, ArrowRight } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

interface LocationsAndMaterialsProps {
  onBookTrial: (programLabel: string) => void;
}

const KERALA_DISTRICTS = [
  'Thiruvananthapuram',
  'Kollam',
  'Pathanamthitta',
  'Alappuzha',
  'Kottayam',
  'Idukki',
  'Ernakulam / Kochi',
  'Thrissur',
  'Palakkad',
  'Malappuram',
  'Kozhikode',
  'Wayanad',
  'Kannur',
  'Kasaragod',
];

const ABROAD_LOCATIONS = [
  { country: 'UAE', flag: '🇦🇪', detail: 'Dubai, Abu Dhabi, Sharjah' },
  { country: 'Saudi Arabia', flag: '🇸🇦', detail: 'Riyadh, Jeddah, Dammam' },
  { country: 'Qatar', flag: '🇶🇦', detail: 'Doha & Al Wakrah' },
  { country: 'Oman', flag: '🇴🇲', detail: 'Muscat, Salalah, Sohar' },
  { country: 'Kuwait', flag: '🇰🇼', detail: 'Kuwait City & Salmiya' },
  { country: 'Bahrain', flag: '🇧🇭', detail: 'Manama & Riffa' },
  { country: 'United Kingdom', flag: '🇬🇧', detail: 'GCSE, A-Level & 11+' },
  { country: 'United States', flag: '🇺🇸', detail: 'Common Core, AP & SAT' },
  { country: 'Australia', flag: '🇦🇺', detail: 'NAPLAN, VCE & HSC' },
];

export const LocationsSection: React.FC<LocationsAndMaterialsProps> = ({ onBookTrial }) => {
  const [activeRegion, setActiveRegion] = useState<'kerala' | 'abroad'>('kerala');
  const locCms = useSiteContent('landing_locations', {
    title: 'Live 1-on-1 Tuition Across Kerala & Worldwide',
    subtitle: 'Flexible IST, GST, GMT & EST batches matched with board-specialist mentors.',
    keralaCities: KERALA_DISTRICTS,
  });
  const displayedKeralaCities =
    Array.isArray(locCms.keralaCities) && locCms.keralaCities.length > 0
      ? locCms.keralaCities
      : KERALA_DISTRICTS;

  return (
    <section
      id="locations"
      className="min-h-fit lg:min-h-screen flex flex-col justify-center py-20 lg:py-28 bg-slate-50/80 dark:bg-slate-900/40 border-b border-slate-200/80 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              Online Tuition By Location
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              {locCms.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {locCms.subtitle}
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs self-start">
            <button
              type="button"
              onClick={() => setActiveRegion('kerala')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeRegion === 'kerala'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Kerala (14 Districts)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveRegion('abroad')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeRegion === 'abroad'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>Abroad (GCC &amp; Global)</span>
            </button>
          </div>
        </div>

        {activeRegion === 'kerala' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3.5">
            {KERALA_DISTRICTS.map((district) => (
              <button
                key={district}
                type="button"
                onClick={() => onBookTrial(`Online Tuition in ${district}, Kerala`)}
                className="group p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 text-left transition-all hover:shadow-sm cursor-pointer"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <MapPin className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-orange-500 transition-colors" />
                </div>
                <div className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                  {district}
                </div>
                <div className="text-[10px] font-semibold text-orange-600 dark:text-amber-400 mt-0.5">
                  Book Free Trial
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ABROAD_LOCATIONS.map((loc) => (
              <button
                key={loc.country}
                type="button"
                onClick={() => onBookTrial(`Online Tuition Abroad — ${loc.country}`)}
                className="group p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 flex items-center justify-between gap-3 text-left transition-all hover:shadow-sm cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-2xl shrink-0">{loc.flag}</span>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                      Online Tuition in {loc.country}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {loc.detail}
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-blue-950/60 text-blue-700 dark:text-sky-300 text-[11px] font-bold shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  Book Trial
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

interface StudyKitCard {
  title: string;
  desc: string;
  tag: string;
  bookLabel: string;
  pastelBg: string;
  bookGradient: string;
  spineColor: string;
}

const BookCoverGraphic: React.FC<{ label: string; gradient: string; spine: string }> = ({
  label,
  gradient,
  spine,
}) => (
  <div className="relative w-24 h-32 shrink-0 select-none">
    {/* Back page stack */}
    <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-r-xl rounded-l-sm bg-white/90 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
    {/* Main Book Cover */}
    <div
      className={`relative w-full h-full rounded-r-xl rounded-l-sm bg-gradient-to-br ${gradient} text-white p-3 flex flex-col justify-between shadow-lg overflow-hidden`}
    >
      <div className={`absolute left-0 top-0 bottom-0 w-2.5 ${spine}`} />
      <div className="pl-2 text-[9px] font-extrabold uppercase tracking-wider text-white/80">
        EduPye Kit
      </div>
      <div className="pl-2">
        <div className="text-xs font-black leading-tight">{label}</div>
        <div className="mt-1.5 w-8 h-1 rounded-full bg-amber-300" />
      </div>
    </div>
  </div>
);

export const StudyMaterialsSection: React.FC<LocationsAndMaterialsProps> = ({ onBookTrial }) => {
  const [activeTab, setActiveTab] = useState<'kerala' | 'abroad'>('kerala');

  const keralaMaterials: StudyKitCard[] = [
    {
      title: 'SCERT Kerala State Notes',
      desc: 'Malayalam & English medium summaries for SSLC & Plus Two.',
      tag: 'Classes 1–12',
      bookLabel: 'SCERT Notes',
      pastelBg: 'bg-sky-50 dark:bg-sky-950/30 border-sky-200/80 dark:border-sky-800/60',
      bookGradient: 'from-blue-600 to-sky-500',
      spineColor: 'bg-blue-900/50',
    },
    {
      title: 'CBSE & NCERT Capsules',
      desc: 'Crisp formula sheets, mind maps & sample papers.',
      tag: 'CBSE Boards',
      bookLabel: 'NCERT Pro',
      pastelBg: 'bg-amber-50 dark:bg-amber-950/30 border-amber-200/80 dark:border-amber-800/60',
      bookGradient: 'from-amber-500 to-orange-500',
      spineColor: 'bg-orange-800/40',
    },
    {
      title: 'Solved PYQs & Entrance Kits',
      desc: '15-year solved papers for KEAM, NEET & Board exams.',
      tag: 'PYQ Vault',
      bookLabel: '15-Yr PYQs',
      pastelBg: 'bg-indigo-50 dark:bg-indigo-950/30 border-indigo-200/80 dark:border-indigo-800/60',
      bookGradient: 'from-slate-900 to-blue-900',
      spineColor: 'bg-amber-400/80',
    },
  ];

  const abroadMaterials: StudyKitCard[] = [
    {
      title: 'GCC CBSE & ICSE Kits',
      desc: 'Synced with Indian schools across UAE, Saudi, Qatar & Oman.',
      tag: 'GCC Boards',
      bookLabel: 'GCC Study Kit',
      pastelBg: 'bg-sky-50 dark:bg-sky-950/30 border-sky-200/80 dark:border-sky-800/60',
      bookGradient: 'from-blue-600 to-sky-500',
      spineColor: 'bg-blue-900/50',
    },
    {
      title: 'IGCSE & IB Workbooks',
      desc: 'Extended/Core math drills, past papers & IA guides.',
      tag: 'Cambridge / IB',
      bookLabel: 'IGCSE & IB',
      pastelBg: 'bg-amber-50 dark:bg-amber-950/30 border-amber-200/80 dark:border-amber-800/60',
      bookGradient: 'from-amber-500 to-orange-500',
      spineColor: 'bg-orange-800/40',
    },
    {
      title: 'UK 11+, US & SAT Prep',
      desc: 'Timed reasoning packs & international exam workbooks.',
      tag: 'UK / US / AUS',
      bookLabel: 'Global Prep',
      pastelBg: 'bg-indigo-50 dark:bg-indigo-950/30 border-indigo-200/80 dark:border-indigo-800/60',
      bookGradient: 'from-slate-900 to-blue-900',
      spineColor: 'bg-amber-400/80',
    },
  ];

  const items = activeTab === 'kerala' ? keralaMaterials : abroadMaterials;

  return (
    <section
      id="study-materials"
      className="min-h-fit lg:min-h-screen flex flex-col justify-center py-20 lg:py-28 bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              Curated Study Materials
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Structured Notes &amp; Revision Kits
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Every student receives syllabus-synced notes, formula sheets, and solved PYQs.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start">
            <button
              type="button"
              onClick={() => setActiveTab('kerala')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'kerala'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Kerala Study Kits
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('abroad')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'abroad'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Abroad Study Kits
            </button>
          </div>
        </div>

        {/* Pastel-Tinted Study Kit Cards with Bold Book Cover Graphics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className={`rounded-3xl border p-6 flex items-center gap-5 transition-all hover:shadow-md ${item.pastelBg}`}
            >
              <BookCoverGraphic
                label={item.bookLabel}
                gradient={item.bookGradient}
                spine={item.spineColor}
              />

              <div className="flex-1 min-w-0 space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-slate-900 text-[10px] font-extrabold text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700">
                  {item.tag}
                </span>
                <h3 className="text-base font-extrabold text-slate-950 dark:text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
                <button
                  type="button"
                  onClick={() => onBookTrial(`Study Materials — ${item.title}`)}
                  className="pt-1 text-xs font-extrabold text-blue-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Request Sample</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
