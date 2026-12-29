import React, { useState } from 'react';
import { 
  Building2, ShieldCheck, HeartPulse, Search, Sparkles, 
  ArrowRight, Phone, CheckCircle2, FileText, Hospital, 
  ExternalLink, Users, AlertCircle, HelpCircle, ChevronRight,
  Landmark, Info, Check, Filter
} from 'lucide-react';
import { Button } from '../ui/Button';
import { 
  GOVERNMENT_SCHEMES_DATA, 
  GovernmentScheme, 
  REQUIRED_DOCUMENTS_GUIDE 
} from '../../data/governmentSchemesData';
import { SchemeDidYouKnowCarousel } from './SchemeDidYouKnowCarousel';
import { SchemeDetailModal } from './SchemeDetailModal';
import { EmpanelledHospitalsModal } from './EmpanelledHospitalsModal';

interface GovernmentSchemesDiscoveryProps {
  onOpenEligibilityWizard: () => void;
}

export function GovernmentSchemesDiscovery({ onOpenEligibilityWizard }: GovernmentSchemesDiscoveryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSchemeForModal, setSelectedSchemeForModal] = useState<GovernmentScheme | null>(null);
  const [isHospitalModalOpen, setIsHospitalModalOpen] = useState(false);

  // Filter schemes
  const filteredSchemes = GOVERNMENT_SCHEMES_DATA.filter(scheme => {
    const matchesCategory = 
      selectedCategory === 'all' ||
      (selectedCategory === 'cashless_5l' && (scheme.id === 'ab-pmjay' || scheme.id === 'mjpjay-maharashtra')) ||
      (selectedCategory === 'seniors' && scheme.category === 'seniors') ||
      (selectedCategory === 'emergency_pep' && scheme.category === 'emergency_vaccine') ||
      (selectedCategory === 'mother_child' && scheme.category === 'mother_child') ||
      (selectedCategory === 'critical' && scheme.category === 'critical_grant') ||
      (selectedCategory === 'pharmacy' && scheme.category === 'pharmacy');

    const matchesSearch = 
      scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.coverageAmount.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.highlights.some(h => h.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const handleSelectSchemeFromCarousel = (schemeId: string) => {
    const target = GOVERNMENT_SCHEMES_DATA.find(s => s.id === schemeId);
    if (target) {
      setSelectedSchemeForModal(target);
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. PUBLIC BENEFIT HERO SECTION */}
      <section className="bg-gradient-to-br from-[#183B56] via-[#24204D] to-[#122D44] text-white rounded-3xl p-6 sm:p-10 border border-[#122D44] shadow-md relative overflow-hidden">
        {/* Ambient Decorative Light Orbs */}
        <div className="absolute right-0 top-0 w-80 h-80 bg-[#0D9488]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 w-64 h-64 bg-[#38BDF8]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-[#0D9488] text-white text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-2xs inline-flex items-center gap-1.5">
              <Landmark size={13} /> Official Public Health Missions
            </span>
            <span className="bg-white/10 text-[#F0F9FF] text-[11px] font-medium px-3 py-1 rounded-full backdrop-blur-xs">
              100% Free • No Intermediaries • Citizen Rights
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-heading font-black text-white tracking-tight leading-tight">
            Government Health Schemes & <span className="text-[#38BDF8]">Public Healthcare Support</span>
          </h1>

          <p className="text-sm sm:text-base text-[#DCEAF0] leading-relaxed">
            Quality healthcare is a fundamental citizen right. Discover up to <strong>₹5,00,000</strong> in free cashless hospitalization, 100% free rabies post-exposure vaccines, zero-cost childbirth, and heavily subsidized generic medications guaranteed by National and Maharashtra state programs.
          </p>

          {/* Quick Value Pillars */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
            <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/15">
              <span className="text-[10px] font-extrabold uppercase text-[#38BDF8] block">Cashless Cover</span>
              <span className="text-lg font-black text-white">₹5 Lakh</span>
              <span className="text-[10px] text-[#DCEAF0] block mt-0.5">Under PM-JAY & MJPJAY</span>
            </div>

            <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/15">
              <span className="text-[10px] font-extrabold uppercase text-[#86EFAC] block">Rabies PEP</span>
              <span className="text-lg font-black text-white">100% Free</span>
              <span className="text-[10px] text-[#DCEAF0] block mt-0.5">All 5 doses at Civil units</span>
            </div>

            <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/15">
              <span className="text-[10px] font-extrabold uppercase text-[#38BDF8] block">Seniors 70+</span>
              <span className="text-lg font-black text-white">Universal</span>
              <span className="text-[10px] text-[#DCEAF0] block mt-0.5">Zero income restrictions</span>
            </div>

            <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/15">
              <span className="text-[10px] font-extrabold uppercase text-[#86EFAC] block">Hospital Network</span>
              <span className="text-lg font-black text-white">28,000+</span>
              <span className="text-[10px] text-[#DCEAF0] block mt-0.5">120+ in Pune & PCMC</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <Button
              onClick={onOpenEligibilityWizard}
              className="bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-extrabold px-6 py-3 rounded-2xl shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <Sparkles size={16} className="text-[#38BDF8]" />
              <span>Check What You Qualify For</span>
              <ArrowRight size={15} />
            </Button>

            <Button
              onClick={() => setIsHospitalModalOpen(true)}
              variant="outline"
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 text-xs sm:text-sm font-bold px-5 py-3 rounded-2xl flex items-center gap-2 cursor-pointer"
            >
              <Hospital size={16} className="text-[#38BDF8]" />
              <span>Find Pune Empanelled Hospitals</span>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. AUTOMATIC "DID YOU KNOW?" CAROUSEL */}
      <section className="space-y-2">
        <SchemeDidYouKnowCarousel onSelectScheme={handleSelectSchemeFromCarousel} />
      </section>

      {/* 3. SEARCH & CATEGORY FILTER BAR */}
      <section className="bg-white rounded-3xl border-2 border-[#DCEAF0] p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-heading font-extrabold text-[#183B56]">
              Explore Available Government Schemes
            </h3>
            <p className="text-xs text-[#688091]">
              Browse verified public health programs and emergency patient welfare initiatives
            </p>
          </div>

          {/* Search bar */}
          <div className="relative md:w-80">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8399A8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search schemes, benefits, ₹ amount..."
              className="w-full pl-10 pr-4 py-2 bg-[#F0F9FF] border border-[#DCEAF0] rounded-2xl text-xs text-[#183B56] focus:outline-none focus:border-[#0D9488] focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {[
            { id: 'all', label: `All Schemes (${GOVERNMENT_SCHEMES_DATA.length})` },
            { id: 'cashless_5l', label: '₹5 Lakh Cashless Cover' },
            { id: 'seniors', label: 'Senior Citizens (70+)' },
            { id: 'emergency_pep', label: 'Free Rabies PEP & Vaccines' },
            { id: 'mother_child', label: 'Mother & Child Care' },
            { id: 'critical', label: 'Critical Surgery Grants' },
            { id: 'pharmacy', label: 'Discounted Generic Medicines' },
          ].map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer text-xs ${
                selectedCategory === cat.id
                  ? 'bg-[#183B56] text-white shadow-2xs'
                  : 'bg-[#F0F9FF] text-[#688091] hover:bg-[#DCEAF0] hover:text-[#183B56]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* 4. SCHEME CARDS GRID */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#183B56]">
            Verified Government Health Programs ({filteredSchemes.length})
          </span>
          <button
            type="button"
            onClick={onOpenEligibilityWizard}
            className="text-xs font-bold text-[#0D9488] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Need guidance? Take the 1-minute checker</span>
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSchemes.map(scheme => (
            <div 
              key={scheme.id}
              className="bg-white rounded-3xl border-2 border-[#DCEAF0] hover:border-[#0D9488] p-6 sm:p-7 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-5 group"
            >
              {/* Header & Badges */}
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                    scheme.badgeType === 'flagship'
                      ? 'bg-[#FEF3F2] text-[#0D9488] border border-[#FECDCA]'
                      : scheme.badgeType === 'state'
                      ? 'bg-[#FEF7EC] text-[#D97706] border border-[#FDE68A]'
                      : scheme.badgeType === 'senior'
                      ? 'bg-[#E0F2FE] text-[#4F46E5] border border-[#C7D2FE]'
                      : scheme.badgeType === 'free'
                      ? 'bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]'
                      : scheme.badgeType === 'maternity'
                      ? 'bg-[#FDF2F8] text-[#DB2777] border border-[#FBCFE8]'
                      : 'bg-[#F0FDF4] text-[#16A34A] border border-[#BBF7D0]'
                  }`}>
                    {scheme.badge}
                  </span>

                  <span className="text-[10px] font-extrabold text-[#8399A8] uppercase tracking-wider">
                    {scheme.categoryLabel}
                  </span>
                </div>

                <div>
                  <h4 className="text-xl font-heading font-black text-[#183B56] group-hover:text-[#0D9488] transition-colors leading-snug">
                    {scheme.name}
                  </h4>
                  <p className="text-xs text-[#8399A8] font-semibold mt-0.5">
                    {scheme.fullName}
                  </p>
                </div>

                {/* Primary Benefit Display */}
                <div className="bg-[#F0F9FF] p-4 rounded-2xl border border-[#DCEAF0] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase text-[#8399A8] block">
                      Total Coverage Benefit
                    </span>
                    <span className="text-2xl font-black text-[#0D9488]">
                      {scheme.coverageAmount}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] font-bold text-[#688091] block max-w-[150px] leading-tight">
                      {scheme.coverageSubtext}
                    </span>
                  </div>
                </div>

                {/* Tagline */}
                <p className="text-xs sm:text-sm text-[#496477] leading-relaxed">
                  {scheme.tagline}
                </p>

                {/* Highlights */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8399A8] block">
                    Key Entitlements:
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#496477]">
                    {scheme.highlights.slice(0, 3).map((hl, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-[#047857] shrink-0 mt-0.5" />
                        <span className="leading-snug">{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hospital Preview */}
                <div className="p-3 bg-white rounded-xl border border-[#DCEAF0] text-[11px] text-[#688091] flex items-center gap-2">
                  <Hospital size={14} className="text-[#0D9488] shrink-0" />
                  <span className="truncate">
                    <strong>Pune network:</strong> {scheme.puneHospitals[0]} & more
                  </span>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-3 border-t border-[#DCEAF0] flex items-center justify-between gap-3">
                <Button
                  onClick={() => setSelectedSchemeForModal(scheme)}
                  className="bg-[#183B56] hover:bg-[#201C45] text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-2xs flex items-center gap-1.5 cursor-pointer"
                >
                  <FileText size={13} className="text-[#38BDF8]" />
                  <span>How to Claim & Details</span>
                </Button>

                <a
                  href={scheme.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#688091] hover:text-[#0D9488] flex items-center gap-1 transition-colors"
                >
                  <span>Govt Portal</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. STEP-BY-STEP HOSPITAL TREATMENT GUIDE */}
      <section className="bg-white rounded-3xl border-2 border-[#DCEAF0] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-[#DCEAF0] pb-4">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0D9488] bg-[#FEF3F2] px-2.5 py-0.5 rounded-full border border-[#FECDCA]">
            Citizen Hospital Process
          </span>
          <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-[#183B56] mt-1.5">
            How to Avail 100% Cashless Treatment at Empanelled Hospitals
          </h3>
          <p className="text-xs sm:text-sm text-[#496477] mt-0.5">
            You do not need to pay any upfront deposit or cash advances for covered procedures.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 bg-[#F0F9FF] rounded-2xl border border-[#DCEAF0] space-y-2">
            <span className="w-7 h-7 rounded-xl bg-[#183B56] text-white font-extrabold text-xs flex items-center justify-center">
              1
            </span>
            <h4 className="font-extrabold text-sm text-[#183B56]">
              Visit Hospital Desk
            </h4>
            <p className="text-xs text-[#496477] leading-relaxed">
              Walk into any empanelled public, municipal, or private hospital and ask for the dedicated <strong>Ayushman Mitra</strong> or <strong>Arogyamitra</strong> kiosk.
            </p>
          </div>

          <div className="p-5 bg-[#F0F9FF] rounded-2xl border border-[#DCEAF0] space-y-2">
            <span className="w-7 h-7 rounded-xl bg-[#183B56] text-white font-extrabold text-xs flex items-center justify-center">
              2
            </span>
            <h4 className="font-extrabold text-sm text-[#183B56]">
              Present Identity
            </h4>
            <p className="text-xs text-[#496477] leading-relaxed">
              Show your <strong>Aadhaar Card</strong> or <strong>Maharashtra Ration Card</strong>. For emergency animal bites, treatment starts immediately before formalities.
            </p>
          </div>

          <div className="p-5 bg-[#F0F9FF] rounded-2xl border border-[#DCEAF0] space-y-2">
            <span className="w-7 h-7 rounded-xl bg-[#183B56] text-white font-extrabold text-xs flex items-center justify-center">
              3
            </span>
            <h4 className="font-extrabold text-sm text-[#183B56]">
              Electronic Pre-Auth
            </h4>
            <p className="text-xs text-[#496477] leading-relaxed">
              The Ayushman Mitra validates your card online and triggers instant electronic authorization from the National or State Health Authority.
            </p>
          </div>

          <div className="p-5 bg-[#F0F9FF] rounded-2xl border border-[#DCEAF0] space-y-2">
            <span className="w-7 h-7 rounded-xl bg-[#047857] text-white font-extrabold text-xs flex items-center justify-center">
              4
            </span>
            <h4 className="font-extrabold text-sm text-[#183B56]">
              Cashless Care
            </h4>
            <p className="text-xs text-[#496477] leading-relaxed">
              Receive full consultation, surgery, medications, nursing care, and meals. Post-discharge medications are also provided free.
            </p>
          </div>
        </div>
      </section>

      {/* 6. REQUIRED DOCUMENTS CHECKLIST */}
      <section className="bg-[#F0F9FF] rounded-3xl border border-[#DCEAF0] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg sm:text-xl font-heading font-extrabold text-[#183B56]">
              Document Checklist for Hospital Admissions
            </h3>
            <p className="text-xs text-[#688091]">
              Keep digital copies or physical prints ready in your family emergency file
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="text-xs font-bold text-[#183B56] bg-white hover:bg-[#DCEAF0] px-4 py-2 rounded-xl border border-[#DCEAF0] flex items-center gap-1.5 shadow-2xs self-start cursor-pointer"
          >
            <FileText size={13} className="text-[#0D9488]" />
            <span>Print Checklist</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {REQUIRED_DOCUMENTS_GUIDE.map((item, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl border border-[#DCEAF0] space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs text-[#183B56]">
                  {item.document}
                </span>
                <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                  item.importance.includes('Mandatory')
                    ? 'bg-[#FEF3F2] text-[#0D9488] border border-[#FECDCA]'
                    : 'bg-[#F0F9FF] text-[#688091]'
                }`}>
                  {item.importance}
                </span>
              </div>
              <p className="text-xs text-[#496477]">
                {item.purpose}
              </p>
              <p className="text-[10px] text-[#8399A8] italic pt-1 border-t border-[#DCEAF0]">
                Where to get: {item.howToGet}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. 24x7 EMERGENCY SUPPORT & OFFICIAL HELPLINES */}
      <section className="bg-gradient-to-r from-[#183B56] to-[#122D44] text-white rounded-3xl p-6 sm:p-8 border border-[#122D44] shadow-md space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="bg-[#047857]/40 text-[#86EFAC] border border-[#86EFAC]/30 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-md">
              24/7 Citizen Emergency Support
            </span>
            <h3 className="text-xl font-heading font-extrabold text-white">
              Official Government Healthcare Helplines
            </h3>
            <p className="text-xs text-[#DCEAF0]">
              Call directly for free guidance on empanelled beds, application status, or urgent medical transport
            </p>
          </div>

          <Button
            onClick={() => setIsHospitalModalOpen(true)}
            className="bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-extrabold px-5 py-2.5 rounded-xl shadow-xs shrink-0 cursor-pointer"
          >
            Open Pune Hospital Finder →
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <a
            href="tel:14555"
            className="bg-white/10 hover:bg-white/15 p-3.5 rounded-2xl border border-white/10 transition-colors block text-left"
          >
            <span className="text-[10px] font-extrabold uppercase text-[#38BDF8] block">National Ayushman</span>
            <span className="text-xl font-black text-white">14555</span>
            <span className="text-[10px] text-[#DCEAF0] block mt-0.5">PM-JAY Scheme Toll-Free</span>
          </a>

          <a
            href="tel:108"
            className="bg-white/10 hover:bg-white/15 p-3.5 rounded-2xl border border-white/10 transition-colors block text-left"
          >
            <span className="text-[10px] font-extrabold uppercase text-[#EF4444] block">Emergency Ambulance</span>
            <span className="text-xl font-black text-white">108</span>
            <span className="text-[10px] text-[#DCEAF0] block mt-0.5">Urgent ICU dispatch</span>
          </a>

          <a
            href="tel:104"
            className="bg-white/10 hover:bg-white/15 p-3.5 rounded-2xl border border-white/10 transition-colors block text-left"
          >
            <span className="text-[10px] font-extrabold uppercase text-[#86EFAC] block">Maharashtra Health</span>
            <span className="text-xl font-black text-white">104</span>
            <span className="text-[10px] text-[#DCEAF0] block mt-0.5">Free Medical Advice</span>
          </a>

          <a
            href="tel:02025508500"
            className="bg-white/10 hover:bg-white/15 p-3.5 rounded-2xl border border-white/10 transition-colors block text-left"
          >
            <span className="text-[10px] font-extrabold uppercase text-[#38BDF8] block">Pune PMC Health</span>
            <span className="text-xl font-black text-white">020-2550</span>
            <span className="text-[10px] text-[#DCEAF0] block mt-0.5">City Health Dept Desk</span>
          </a>
        </div>
      </section>

      {/* Modals */}
      <SchemeDetailModal
        scheme={selectedSchemeForModal}
        onClose={() => setSelectedSchemeForModal(null)}
        onOpenHospitalDirectory={() => setIsHospitalModalOpen(true)}
      />

      <EmpanelledHospitalsModal
        isOpen={isHospitalModalOpen}
        onClose={() => setIsHospitalModalOpen(false)}
      />
    </div>
  );
}
