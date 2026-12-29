import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, LockKeyhole, ShieldCheck } from 'lucide-react';
import { Logo } from '../components/ui/Logo';
import { Button } from '../components/ui/Button';

export function PatientPublicVerifyPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-3xl items-center justify-center px-4 py-12">
      <section className="w-full rounded-3xl border border-[#DCEAF0] bg-white p-6 text-center shadow-sm sm:p-10">
        <div className="mb-5 flex justify-center"><Logo theme="light" showText={false} /></div>
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0D9488]"><LockKeyhole size={25} /></div>
        <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#F0F9FF] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0D9488]"><ShieldCheck size={13} /> Patient consent required</p>
        <h1 className="font-heading text-2xl font-extrabold text-[#183B56] sm:text-3xl">Health information is private</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#496477]">Scanning a health card does not reveal a patient record. A verified care professional must sign in, request specific information, and receive the patient’s approval first.</p>
        <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-[#DCEAF0] bg-[#F0F9FF] p-4 text-left text-xs leading-relaxed text-[#496477]">
          <strong className="text-[#183B56]">Prototype notice:</strong> VacTrack’s protected sharing service is not connected yet. This scan has not created a request and no medical information has been shared.
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/login"><Button type="button">Hospital / clinician sign in</Button></Link>
          <Link to="/" className="inline-flex items-center gap-2 rounded-xl border border-[#DCEAF0] px-4 py-2 text-sm font-bold text-[#183B56] hover:bg-[#F0F9FF]"><ArrowLeft size={15} /> Back to VacTrack</Link>
        </div>
      </section>
    </main>
  );
}
