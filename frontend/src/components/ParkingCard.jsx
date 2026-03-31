import React, { useState } from 'react';
import { MapPin, ArrowRight, X, Activity, Clock, ShieldCheck } from 'lucide-react';

export default function ParkingCard({ location, video, status, index }) {
  const [showModal, setShowModal] = useState(false);
  
  const isFree = status === 'free';
  const displayLocation = location.toUpperCase().replace(/\s+/g, '_');
  const subLocation = `${location.toUpperCase()} // DISTRICT 0${index + 1}`;
  
  // Fake metrics for UI realism, kept consistent between renders
  const temp = (25 + (index % 3) * 2.1).toFixed(1);
  const humid = [45, 78, 62, 55][index % 4];
  const sensorReady = [100, 50, 100, 80][index % 4];

  return (
    <div className="bg-white rounded-[32px] shadow-[0_4px_24px_rgb(0,0,0,0.03)] overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-[0_12px_40px_rgb(0,0,0,0.06)] border border-slate-100">
      
      {/* Video / Image Area */}
      <div className="relative aspect-[16/9] w-full bg-slate-900 overflow-hidden rounded-t-[32px]">
        <div className="absolute top-5 left-5 z-10">
          <div className="bg-white text-slate-800 text-[10px] font-extrabold tracking-widest px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm uppercase">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            LIVE_{String(index + 1).padStart(2, '0')}
          </div>
        </div>
        
        <video 
          src={video} 
          autoPlay 
          loop 
          muted 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        <div className="absolute bottom-4 right-4 z-10">
          <div className="bg-[#1a1a24]/80 backdrop-blur-md text-white/90 font-mono text-[9px] px-2.5 py-1.5 rounded-md tracking-widest font-medium">
            LAT: 18.9220 // LON: 72.8347
          </div>
        </div>
      </div>

      {/* Details Area */}
      <div className="p-8 flex-1 flex flex-col">
        {/* Title and Badge */}
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-black text-slate-800 tracking-tight">{displayLocation}</h3>
          <div className={`text-[12px] font-extrabold px-6 py-2.5 rounded-full uppercase tracking-[0.15em] ${isFree ? 'bg-green-50 text-green-500' : 'bg-red-50 text-red-500'}`}>
            {isFree ? 'Available' : 'Occupied'}
          </div>
        </div>
        
        {/* Location subline */}
        <div className="flex items-center gap-2 text-slate-500 text-xs font-bold mb-10 uppercase tracking-widest">
          <MapPin size={15} className="text-slate-400 stroke-[2.5]" />
          {subLocation}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-4 gap-5 mb-8 items-end">
          <div className="col-span-2 pr-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Sensors Ready</span>
              <span className="text-xs font-extrabold text-blue-500">{sensorReady}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full transition-all duration-1000" style={{ width: `${sensorReady}%` }}></div>
            </div>
          </div>
          
          <div className="flex flex-col">
            <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Temp</span>
            <span className="text-base font-black text-slate-800">{temp}°C</span>
          </div>
          
          <div className="flex flex-col">
            <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Humid</span>
            <span className="text-base font-black text-slate-800">{humid}%</span>
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={() => setShowModal(true)}
          className="w-full mt-auto bg-slate-50/80 hover:bg-slate-100 text-[#1a1a24] text-xs font-black uppercase tracking-widest py-5 rounded-3xl transition-colors flex justify-center items-center gap-3"
        >
          Full Telemetry Stream <ArrowRight size={16} className="text-slate-400" />
        </button>
      </div>

      {/* MODAL / POPUP FOR FULL TELEMETRY STREAM */}
      {showModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 text-slate-800">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={() => setShowModal(false)}></div>
          
          <div className="relative w-[95vw] max-w-[1600px] bg-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col lg:flex-row h-[92vh] lg:h-[800px] animate-in fade-in zoom-in-95 duration-300">
            
            {/* Left Side: Video & Stream Info */}
            <div className="w-full lg:w-[55%] bg-[#0B1120] relative h-64 lg:h-full flex-shrink-0 lg:border-r border-slate-800">
              <video src={video} autoPlay loop muted className="w-full h-full object-cover" />
              
              {/* Overlays on Video */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-[#0B1120]/60 pointer-events-none"></div>
              
              <div className="absolute top-6 left-6 flex flex-col gap-3">
                 <div className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-black tracking-widest px-4 py-2.5 rounded-full flex items-center gap-3 shadow-2xl uppercase">
                   <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></span>
                   LIVE TELEMETRY // STREAM 0{index + 1}
                 </div>
                 <div className="bg-[#101828]/90 backdrop-blur-xl text-indigo-300 font-mono text-[10px] px-4 py-2 rounded-full tracking-widest uppercase shadow-xl w-fit border border-indigo-500/20">
                   NODE: {displayLocation}
                 </div>
              </div>
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center justify-between text-white/70 font-mono text-[10px] mb-3 uppercase tracking-widest">
                   <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div> FPS: 60.00</span>
                   <span>LAT: 12ms</span>
                   <span>UPLINK: SECURE</span>
                </div>
                {/* Decorative timeline bar */}
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden flex">
                   <div className="w-1/3 bg-indigo-500/80"></div>
                   <div className="w-10 bg-white shadow-[0_0_10px_white] animate-[bounce_2s_infinite_horizontal]"></div>
                </div>
              </div>
            </div>
            
            {/* Right Side: Data Analytics */}
            <div className="w-full lg:w-[45%] flex flex-col h-full bg-[#f8fafc]">
              
              {/* Header */}
              <div className="px-8 py-6 bg-white flex justify-between items-center shadow-sm z-10 sticky top-0">
                <div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Analytics Engine</h2>
                  <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest flex items-center gap-1.5">
                    <Activity size={12} className="text-indigo-500" /> Real-time forecasting
                  </p>
                </div>
                <button 
                  onClick={() => setShowModal(false)} 
                  className="w-10 h-10 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors flex items-center justify-center"
                >
                  <X size={18} strokeWidth={3} />
                </button>
              </div>
              
              {/* Content Scrollable Area */}
              <div className="p-8 lg:p-10 flex-1 overflow-y-auto space-y-10 pb-12 flex flex-col">
                
                {/* Status Cards Grid */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
                     <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4">Parking Status</span>
                     <div className="flex items-end justify-between">
                       <span className={`text-[28px] leading-none font-black uppercase tracking-tight ${isFree ? 'text-emerald-500' : 'text-red-500'}`}>
                         {isFree ? 'Available' : 'Full'}
                       </span>
                       <span className={`text-sm font-bold mb-1 ${isFree ? 'text-emerald-600' : 'text-red-600'} bg-slate-50 px-3 py-1.5 rounded-md`}>
                         {isFree ? '100%' : '99.9%'}
                       </span>
                     </div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
                     <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4">Real-Time Availability</span>
                     <div className="flex items-end justify-between">
                       <span className={`text-[28px] leading-none font-black uppercase tracking-tight ${isFree ? 'text-indigo-600' : 'text-slate-400'}`}>
                         {isFree ? (index % 3) + 1 : 0} <span className="text-[18px]">Spots Left</span>
                       </span>
                     </div>
                  </div>
                </div>
                
                {/* Hourly Graph */}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-[0_4px_24px_rgb(0,0,0,0.02)] flex-1 flex flex-col justify-center">
                   <div className="flex items-center justify-between mb-10">
                     <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">
                        Hourly Pattern
                     </h3>
                     <span className="text-[10px] font-extrabold text-blue-500 bg-blue-50 px-3 py-1.5 rounded-full uppercase tracking-widest">AI Prediction</span>
                   </div>
                   
                   <div className="flex items-end gap-2 h-44 lg:h-56 w-full px-2">
                     {[15, 10, 5, 20, 50, 75, 95, 100, 85, 60, 45, 30, 25, 20, 15, 10, 5, 5].map((val, i) => (
                       <div key={i} className="flex-1 rounded-t-md relative group cursor-pointer transition-all h-full flex flex-col justify-end">
                         <div 
                           className={`w-full rounded-t-md transition-all duration-300 group-hover:opacity-80 group-hover:-translate-y-1 ${val >= 85 ? 'bg-red-400' : val >= 50 ? 'bg-orange-300' : 'bg-indigo-400'}`} 
                           style={{ height: `${val}%` }}
                         ></div>
                         
                         <div className="opacity-0 group-hover:opacity-100 absolute -top-12 left-1/2 -translate-x-1/2 bg-[#101828] text-white text-[10px] py-1.5 px-3 rounded-lg shadow-xl whitespace-nowrap z-10 transition-all font-black uppercase tracking-wider flex flex-col items-center pointer-events-none">
                           <span className="text-slate-400 text-[8px] mb-0.5">{`${String(i + 6).padStart(2, '0')}:00`}</span>
                           <span className={val >= 85 ? 'text-red-400' : 'text-indigo-300'}>{val}% Full</span>
                           <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#101828] rotate-45"></div>
                         </div>
                       </div>
                     ))}
                   </div>
                   <div className="flex justify-between items-center mt-4 text-[10px] text-slate-400 font-black uppercase tracking-widest border-t border-slate-100 pt-4">
                     <span>06:00</span>
                     <span>12:00</span>
                     <span>18:00</span>
                     <span>23:00</span>
                   </div>
                </div>
                
                {/* System Integrity footer card */}
                <div className="bg-[#101828] rounded-[24px] p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
                   <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500 via-transparent to-transparent"></div>
                   <div className="relative flex items-center gap-4 z-10">
                      <div className="p-3 bg-emerald-500/20 rounded-xl border border-emerald-500/30">
                         <ShieldCheck size={24} className="text-emerald-400" />
                      </div>
                      <div>
                         <h4 className="text-xs font-black uppercase tracking-widest text-emerald-400 mb-1">Secure Uplink</h4>
                         <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">End-to-End Encrypted</p>
                      </div>
                   </div>
                   <button className="relative z-10 bg-white/5 hover:bg-white/10 px-5 py-2.5 font-black text-[10px] uppercase tracking-widest text-slate-300 rounded-xl transition-colors border border-white/10 w-full sm:w-auto text-center">
                      View Logs
                   </button>
                </div>
                
              </div>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}
