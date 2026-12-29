import React, { useState } from 'react';
import { Doctor } from '../../types';
import { useAppStore } from '../../store';
import { 
  UserCheck, UserX, Clock, Stethoscope, Building2, 
  CheckCircle2, AlertCircle, Edit3
} from 'lucide-react';
import { Button } from '../ui/Button';

interface DoctorAvailabilityProps {
  hospitalId: string;
}

export function DoctorAvailability({ hospitalId }: DoctorAvailabilityProps) {
  const { hospitalOperations, updateDoctorStatus } = useAppStore();
  const hospital = hospitalOperations[hospitalId] || hospitalOperations['hosp_1'];

  const doctors = hospital?.doctors || [];

  const availableCount = doctors.filter(d => d.availability === 'available').length;
  const inConsultationCount = doctors.filter(d => d.availability === 'in_consultation').length;
  const onLeaveCount = doctors.filter(d => d.availability === 'on_leave').length;

  const handleToggleStatus = (doctorId: string, current: Doctor['availability']) => {
    const next: Doctor['availability'] = 
      current === 'available' ? 'in_consultation' : 
      current === 'in_consultation' ? 'on_leave' : 'available';
    updateDoctorStatus(hospitalId, doctorId, next);
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-[#DCEAF0] shadow-xs p-6 sm:p-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#047857]/10 text-[#047857] rounded-xl">
              <Stethoscope size={20} />
            </div>
            <h2 className="text-xl font-heading font-extrabold text-[#183B56]">
              Duty Doctors & Clinical Specialist Roster
            </h2>
          </div>
          <p className="text-xs text-[#688091] mt-1">
            Real-time OPD availability, specialist departments, emergency response coverage, and shift statuses.
          </p>
        </div>

        {/* Quick summary badges */}
        <div className="flex items-center gap-2">
          <span className="bg-[#ECFDF5] text-[#047857] text-xs font-extrabold px-3 py-1 rounded-full border border-[#A7F3D0]">
            {availableCount} Active on Floor
          </span>
        </div>
      </div>

      {/* Overview Stat Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-[#ECFDF5] p-3.5 rounded-2xl border border-[#A7F3D0] text-center">
          <span className="text-[10px] text-[#047857] font-extrabold uppercase tracking-wider block">Available Now</span>
          <span className="text-2xl font-extrabold text-[#047857]">{availableCount}</span>
        </div>
        <div className="bg-[#FEF3C7] p-3.5 rounded-2xl border border-[#FDE68A] text-center">
          <span className="text-[10px] text-[#D97706] font-extrabold uppercase tracking-wider block">In Consultation</span>
          <span className="text-2xl font-extrabold text-[#D97706]">{inConsultationCount}</span>
        </div>
        <div className="bg-[#F0F9FF] p-3.5 rounded-2xl border border-[#DCEAF0] text-center">
          <span className="text-[10px] text-[#688091] font-extrabold uppercase tracking-wider block">On Leave</span>
          <span className="text-2xl font-extrabold text-[#688091]">{onLeaveCount}</span>
        </div>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map(doc => {
          const isAvailable = doc.availability === 'available';
          const isInConsult = doc.availability === 'in_consultation';
          const isOnLeave = doc.availability === 'on_leave';

          return (
            <div 
              key={doc.id}
              className="p-5 rounded-2xl border-2 border-[#DCEAF0] bg-white shadow-2xs hover:border-[#183B56]/40 transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-[#183B56]">{doc.name}</h3>
                    <p className="text-xs text-[#0D9488] font-extrabold mt-0.5">{doc.speciality}</p>
                  </div>

                  {isAvailable && (
                    <span className="inline-flex items-center gap-1 bg-[#ECFDF5] text-[#047857] text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-[#A7F3D0] shrink-0">
                      <CheckCircle2 size={11} /> ● Available
                    </span>
                  )}
                  {isInConsult && (
                    <span className="inline-flex items-center gap-1 bg-[#FEF3C7] text-[#D97706] text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-[#FDE68A] shrink-0">
                      <Clock size={11} /> ● In Consultation
                    </span>
                  )}
                  {isOnLeave && (
                    <span className="inline-flex items-center gap-1 bg-[#F0F9FF] text-[#688091] text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-[#DCEAF0] shrink-0">
                      <UserX size={11} /> ● On Leave
                    </span>
                  )}
                </div>

                <div className="text-[11px] text-[#688091] space-y-1 pt-1">
                  <div className="flex items-center justify-between">
                    <span>Department:</span>
                    <strong className="text-[#183B56]">{doc.department}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Room Number:</span>
                    <span className="font-mono font-bold text-[#183B56]">{doc.roomNumber}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Duty Shift:</span>
                    <span className="text-[#688091]">{doc.timing}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#DCEAF0] flex items-center justify-between">
                <span className="text-[10px] text-[#8399A8] font-bold">Quick Toggle:</span>
                <button
                  onClick={() => handleToggleStatus(doc.id, doc.availability)}
                  className="px-3 py-1 bg-[#F0F9FF] hover:bg-[#183B56] hover:text-white text-[#183B56] text-xs font-extrabold rounded-lg border border-[#DCEAF0] transition-all cursor-pointer flex items-center gap-1"
                >
                  <Edit3 size={11} /> Change Status
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
