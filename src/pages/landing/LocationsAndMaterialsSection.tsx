import React, { useState } from 'react';
import {
  MapPin,
  Globe2,
  ArrowRight,
  BookMarked,
  FileText,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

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

  return (
    <section
      id="locations"
      className="py-16 bg-slate-50/80 dark:bg-slate-900/40 border-b border-slate-200/80 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>Online Tuition By Location</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Live 1-on-1 Tuition Across Kerala &amp; Worldwide
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Flexible IST, GST, GMT &amp; EST time-zone batches matched with native-language and board-specialist mentors.
            </p>
          </div>

          {/* Clean Region Switcher Tabs (No Dropdown) */}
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
              <span>Online Tuition in Kerala (14 Districts)</span>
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
              <span>Online Tuition Abroad (GCC &amp; Global)</span>
            </button>
          </div>
        </div>

        {activeRegion === 'kerala' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {KERALA_DISTRICTS.map((district) => (
              <button
                key={district}
                type="button"
                onClick={() => onBookTrial(`Online Tuition in ${district}, Kerala`)}
                className="group p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 text-left transition-all hover:shadow-sm cursor-pointer"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-amber-500 transition-colors" />
                </div>
                <div className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                  {district}
                </div>
                <div className="text-[10px] font-semibold text-amber-600 dark:text-amber-400 mt-0.5">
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
                <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[11px] font-bold shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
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

export const StudyMaterialsSection: React.FC<LocationsAndMaterialsProps> = ({ onBookTrial }) => {
  const [activeTab, setActiveTab] = useState<'kerala' | 'abroad'>('kerala');

  const keralaMaterials = [
    {
      title: 'SCERT Kerala State Notes (Classes 1–12)',
      desc: 'Chapter-wise Malayalam & English medium summaries, textbook solutions & SSLC/Plus Two focus guides.',
      tag: 'SCERT & SSLC / Plus Two',
    },
    {
      title: 'CBSE / NCERT Concept Capsules',
      desc: 'Crisp formula sheets, assertion-reason banks & competency-based sample papers.',
      tag: 'CBSE Grades 1–12',
    },
    {
      title: 'Solved PYQs & KEAM / NEET Toolkits',
      desc: 'Last 15 years solved question papers with step-marking keys and video walkthroughs.',
      tag: 'Board & Entrance PYQs',
    },
  ];

  const abroadMaterials = [
    {
      title: 'GCC CBSE & ICSE International Kits',
      desc: 'Aligned with Indian schools across UAE, Saudi Arabia, Qatar, Oman, Kuwait & Bahrain.',
      tag: 'GCC CBSE / ICSE',
    },
    {
      title: 'IGCSE, Cambridge & IB Worksheets',
      desc: 'Topic-wise past paper packs, Extended/Core math drills & Lab IA templates.',
      tag: 'IGCSE / IB',
    },
    {
      title: 'UK 11+, US Common Core & SAT Prep',
      desc: 'Diagnostic workbooks, timed reasoning drills & international curriculum revision packs.',
      tag: 'UK / USA / Australia',
    },
  ];

  const items = activeTab === 'kerala' ? keralaMaterials : abroadMaterials;

  return (
    <section
      id="study-materials"
      className="py-16 bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-bold uppercase tracking-wider">
              <BookMarked className="w-3.5 h-3.5 text-amber-500" />
              <span>Curated Study Materials</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Structured Notes, Solved PYQs &amp; Revision Kits
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Every enrolled student receives syllabus-synced digital notes, formula sheets, and exam worksheets.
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
              Study Materials in Kerala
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
              Study Materials Abroad
            </button>
          </div>
        </div>

        {/* Curriculum Pills */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {['CBSE', 'ICSE', 'Kerala State SCERT', 'IGCSE', 'IB', 'GCC Boards'].map((board) => (
            <span
              key={board}
              className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-[11px] font-bold text-blue-800 dark:text-blue-300"
            >
              {board}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-slate-50/80 dark:bg-slate-900/70 border border-slate-200/90 dark:border-slate-800 p-6 flex flex-col justify-between hover:border-amber-400 dark:hover:border-amber-600 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[11px] font-bold">
                    {item.tag}
                  </span>
                  <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  Included with Tuition
                </span>
                <button
                  type="button"
                  onClick={() => onBookTrial(`Study Materials — ${item.title}`)}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  Request Sample
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
