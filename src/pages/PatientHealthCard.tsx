import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowRight, Download, FileHeart, HeartPulse, LockKeyhole, MapPin, Printer, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../store';
import { Button } from '../components/ui/Button';

export function PatientHealthCard() {
  const { currentUser, currentPatientId, patients } = useAppStore();
  const qrRef = useRef<SVGSVGElement>(null);
  const patientId = currentPatientId || currentUser?.patientId || 'p_demo_1';
  const patient = patients[patientId];
  const patientName = currentUser?.name || patient?.name || 'Demo Patient';
  const publicRequestUrl = `${window.location.origin}/verify/patient/${encodeURIComponent(patientId)}`;
  const cardNumber = `VT-${patientId.replace(/[^a-z0-9]/gi, '').toUpperCase()}`;

  const downloadQr = () => {
    if (!qrRef.current) return;
    const svg = new XMLSerializer().serializeToString(qrRef.current);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${cardNumber}-qr.svg`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#DCEAF0] bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0D9488]">
            <FileHeart size={14} /> Patient identity card
          </div>
          <h1 className="font-heading text-3xl font-extrabold text-[#183B56]">My Health Card</h1>
          <p className="mt-1 max-w-2xl text-sm text-[#496477]">A simple way to identify your VacTrack record and start a consent request.</p>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <Button type="button" variant="outline" onClick={downloadQr} className="gap-2">
            <Download size={16} /> Download QR
          </Button>
          <Button type="button" onClick={() => window.print()} className="gap-2">
            <Printer size={16} /> Print card
          </Button>
        </div>
      </header>

      <section id="printable-health-card" className="health-card-print-area overflow-hidden rounded-[28px] border border-[#DCEAF0] bg-white shadow-md">
        <div className="grid md:grid-cols-[1fr_260px]">
          <div className="relative overflow-hidden bg-[#183B56] p-6 text-white sm:p-9">
            <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border-[30px] border-white/5" />
            <div className="relative flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0D9488] ring-1 ring-white/20">
                <HeartPulse size={22} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/65">VacTrack</p>
                <p className="font-heading text-lg font-extrabold">Digital Health Card</p>
              </div>
            </div>

            <div className="relative mt-10 sm:mt-14">
              <p className="text-xs font-bold uppercase tracking-widest text-white/60">Patient</p>
              <h2 className="mt-1 break-words font-heading text-3xl font-extrabold sm:text-4xl">{patientName}</h2>
              <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/60">Patient ID</span>
                <span className="font-mono text-sm font-extrabold tracking-wide">{cardNumber}</span>
              </div>
            </div>

            <div className="relative mt-8 flex items-center gap-2 text-xs text-white/75">
              <ShieldCheck size={15} className="text-[#38BDF8]" />
              <span>Show this card to help a verified care team start an access request.</span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 bg-[#F0F9FF] p-6 text-center sm:p-8">
            <div className="rounded-2xl border border-[#DCEAF0] bg-white p-3 shadow-sm">
              <QRCodeSVG ref={qrRef} value={publicRequestUrl} size={176} level="M" includeMargin />
            </div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#183B56]">Scan to request access</p>
            <p className="max-w-[210px] text-[11px] leading-relaxed text-[#688091]">This QR contains a card link only. It does not contain or reveal medical information.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 print:hidden">
        <div className="rounded-2xl border border-[#DCEAF0] bg-white p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#E0F2FE] p-2 text-[#0D9488]"><LockKeyhole size={18} /></div>
            <div>
              <h3 className="font-heading text-base font-extrabold text-[#183B56]">You stay in control</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#496477]">A scan alone never grants access. A patient must approve the request and choose which records to share.</p>
              <p className="mt-2 text-[11px] font-bold text-[#9A5A16]">Prototype notice: the protected sharing service is not connected, so scans cannot access records.</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-[#DCEAF0] bg-white p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#FEF3F2] p-2 text-[#0D9488]"><MapPin size={18} /></div>
            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-base font-extrabold text-[#183B56]">Need care nearby?</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#496477]">Find hospitals and emergency resources. Availability shown in this demo may be sample data.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link to="/patient/hospitals" className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0D9488] hover:underline">Nearby hospitals <ArrowRight size={13} /></Link>
                <Link to="/patient/emergency" className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0D9488] hover:underline">Emergency care <ArrowRight size={13} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <p className="print:hidden text-center text-[11px] text-[#8399A8]">Health card demo uses synthetic sample data. Do not use it to share real medical records.</p>
    </div>
  );
}
