import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight, ArrowLeft, Home, Compass } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
  onClick?: () => void;
}

interface PortalBreadcrumbHeaderProps {
  portalType?: 'patient' | 'clinic';
  customCrumbs?: BreadcrumbItem[];
  backFallbackUrl?: string;
  onBack?: () => void;
  title?: string;
  subtitle?: string;
}

const ROUTE_LABELS: Record<string, string> = {
  // Patient routes
  '/patient': 'Patient Portal',
  '/patient/dashboard': 'Dashboard',
  '/patient/vaccinations': 'My Vaccination',
  '/patient/record': 'My Health Record',
  '/patient/appointments': 'Appointments',
  '/patient/qr': 'My Health Card',
  '/patient/verification': 'Medicine & Vaccine Verification',
  '/patient/insurance': 'Insurance & Protection',
  '/patient/emergency': 'Emergency Care',
  '/patient/hospitals': 'Nearby Hospitals',
  '/patient/notifications': 'Notifications',
  '/patient/profile': 'Profile',
  '/patient/settings': 'Settings',

  // Clinic routes
  '/clinic': 'Hospital Portal',
  '/clinic/dashboard': 'Dashboard',
  '/clinic/patients': 'Patients',
  '/clinic/record-dose': 'Record Dose',
  '/clinic/batch-verify': 'Batch Verification',
  '/clinic/alerts': 'Alerts',
  '/clinic/appointments': 'Appointments',
  '/clinic/profile': 'Hospital Profile',
  '/clinic/settings': 'Settings'
};

export function PortalBreadcrumbHeader({
  portalType = 'patient',
  customCrumbs,
  backFallbackUrl,
  onBack,
  title,
  subtitle
}: PortalBreadcrumbHeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(backFallbackUrl || (portalType === 'patient' ? '/patient/dashboard' : '/clinic/dashboard'));
    }
  };

  // Build default breadcrumbs if custom ones aren't supplied
  const crumbs: BreadcrumbItem[] = [{ label: 'Home', to: '/' }];

  if (portalType === 'patient') {
    crumbs.push({ label: 'Patient Portal', to: '/patient/dashboard' });
  } else {
    crumbs.push({ label: 'Hospital Portal', to: '/clinic/dashboard' });
  }

  if (customCrumbs && customCrumbs.length > 0) {
    crumbs.push(...customCrumbs);
  } else {
    // Determine from path
    const currentPath = location.pathname;
    const isDashboard = currentPath === '/patient/dashboard' || currentPath === '/clinic/dashboard';

    if (!isDashboard) {
      if (currentPath.startsWith('/clinic/patient/')) {
        crumbs.push({ label: 'Patients', to: '/clinic/patients' });
        crumbs.push({ label: 'Patient Record' });
      } else {
        const matchingLabel = ROUTE_LABELS[currentPath];
        if (matchingLabel) {
          crumbs.push({ label: matchingLabel });
        } else {
          // Fallback parsing
          const segments = currentPath.split('/').filter(Boolean);
          const lastSegment = segments[segments.length - 1];
          if (lastSegment) {
            const formatted = lastSegment
              .split('-')
              .map(w => w.charAt(0).toUpperCase() + w.slice(1))
              .join(' ');
            crumbs.push({ label: formatted });
          }
        }
      }
    }
  }

  const isAtPortalRoot = location.pathname === '/patient/dashboard' || location.pathname === '/clinic/dashboard';

  return (
    <div className="bg-white border-b border-[#DCEAF0] px-4 sm:px-6 py-3 shrink-0 shadow-2xs">
      <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        
        {/* Left Side: Back button + Breadcrumb Chain */}
        <div className="flex items-center flex-wrap gap-2 sm:gap-3 text-xs">
          
          {/* Back Button (shown whenever user can go back) */}
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold bg-[#F0F9FF] hover:bg-[#DCEAF0] text-[#183B56] hover:text-[#0D9488] border border-[#DCEAF0] transition-all cursor-pointer shadow-2xs group"
            title="Go to previous page"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform text-[#0D9488]" />
            <span>Back</span>
          </button>

          <div className="h-4 w-px bg-[#DCEAF0] hidden sm:block" />

          {/* Breadcrumb Hierarchy */}
          <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs">
            {crumbs.map((crumb, idx) => {
              const isLast = idx === crumbs.length - 1;
              return (
                <React.Fragment key={idx}>
                  {idx > 0 && <ChevronRight size={13} className="text-[#8399A8] shrink-0" />}
                  {isLast ? (
                    <span className="font-extrabold text-[#183B56] bg-[#F0F9FF] px-2 py-0.5 rounded-md border border-[#DCEAF0]/80">
                      {crumb.label}
                    </span>
                  ) : crumb.onClick ? (
                    <button
                      type="button"
                      onClick={crumb.onClick}
                      className="font-bold text-[#688091] hover:text-[#0D9488] transition-colors cursor-pointer hover:underline"
                    >
                      {idx === 0 && <span className="inline mr-1">⌂</span>}
                      {crumb.label}
                    </button>
                  ) : crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="font-bold text-[#688091] hover:text-[#0D9488] transition-colors hover:underline flex items-center gap-1"
                    >
                      {idx === 0 && <Home size={12} className="inline text-[#0D9488]" />}
                      <span>{crumb.label}</span>
                    </Link>
                  ) : (
                    <span className="font-medium text-[#688091]">{crumb.label}</span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
