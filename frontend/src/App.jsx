import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import ParkingCard from './components/ParkingCard';
import { LayoutDashboard, Map, BarChart3, Presentation, Wind, Settings, Bell, Search, Menu, Server, ArrowRight } from 'lucide-react';

function App() {
  const [parkingData, setParkingData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [datasetInitialized, setDatasetInitialized] = useState(false);
  const [showAnalyticsPopup, setShowAnalyticsPopup] = useState(false);
  const [showVisualNetworkPopup, setShowVisualNetworkPopup] = useState(false);
  const analyticsPopupRef = useRef(null);
  const visualNetworkPopupRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (analyticsPopupRef.current && !analyticsPopupRef.current.contains(event.target)) {
        setShowAnalyticsPopup(false);
      }
      if (visualNetworkPopupRef.current && !visualNetworkPopupRef.current.contains(event.target)) {
        setShowVisualNetworkPopup(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDatasetInitialized(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/parking-status');
        setParkingData(response.data);
      } catch (error) {
        console.error('Error fetching parking data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex bg-[#f5f7f9] min-h-screen text-slate-800 font-sans">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col hidden md:flex fixed h-full z-50">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <LayoutDashboard size={20} />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-wide text-slate-900 leading-tight">SMART <span className="text-blue-600 font-bold">PARKING</span></h1>
            <div className="text-[10px] text-slate-400 font-medium tracking-widest uppercase mt-1 leading-[1.3]">
              <div>Urban Intelligence</div>
              <div>V4.2.0</div>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <a href="#" className="flex items-center gap-3 bg-blue-500 text-white px-4 py-3 rounded-xl shadow-sm shadow-blue-500/30 text-sm font-semibold mb-2">
            <LayoutDashboard size={18} />
            Dashboard
          </a>
          <a 
            href="https://www.google.com/maps/dir/?api=1&destination=19.0760,72.8777"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-3 text-slate-500 hover:text-slate-700 hover:bg-slate-50 px-4 py-3 rounded-xl text-sm font-medium transition-all"
          >
            <Map size={18} className="group-hover:text-blue-500 transition-colors" />
            Geo-Spatial
            
            {/* Tooltip */}
            <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 px-3 py-2 bg-[#101828] text-white rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-all whitespace-nowrap z-[100] shadow-xl border border-slate-700 translate-x-1 group-hover:translate-x-0">
              <div className="font-bold text-blue-400 uppercase tracking-widest mb-1 text-[9px]">Route Guidance</div>
              <div className="text-xs font-semibold">Navigate to nearest free spot</div>
              {/* Arrow */}
              <div className="absolute top-1/2 -translate-y-1/2 -left-1 w-2 h-2 bg-[#101828] rotate-45 border-l border-b border-slate-700"></div>
            </div>
          </a>
          <div className="relative" ref={analyticsPopupRef}>
            <button 
              onClick={(e) => { e.preventDefault(); setShowAnalyticsPopup(!showAnalyticsPopup); }}
              className={`w-full flex items-center justify-start gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${showAnalyticsPopup ? 'bg-[#101828] text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'}`}
            >
              <BarChart3 size={18} className={showAnalyticsPopup ? 'text-blue-400' : ''} />
              Analytics Core
            </button>
            
            {/* AI Predictions Popup */}
            {showAnalyticsPopup && (
              <div className="absolute left-full ml-4 top-0 w-[280px] bg-[#101828] text-white rounded-2xl shadow-xl border border-slate-700 z-[100] animate-in fade-in slide-in-from-left-4 duration-200">
                {/* Arrow */}
                <div className="absolute top-5 -left-1.5 w-3 h-3 bg-[#101828] rotate-45 border-l border-b border-slate-700"></div>
                
                <div className="p-5 text-left">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-bold tracking-wider flex items-center gap-2 text-blue-400 uppercase">
                      <BarChart3 size={14} />
                      AI Predictions
                    </h3>
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                  </div>
                  
                  <div className="mt-4 space-y-4">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Next 1 Hour Forecast</p>
                      <div className="flex items-end gap-2">
                        <span className="text-3xl font-black text-white tracking-tight leading-none">85%</span>
                        <span className="text-xs font-bold text-red-400 mb-0.5 flex items-center">
                          <ArrowRight size={12} className="-rotate-45 mr-0.5" /> High Demand
                        </span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-1.5 mt-2.5 overflow-hidden">
                        <div className="bg-red-500 h-1.5 rounded-full w-[85%]"></div>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-slate-700/50">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Best Time To Find Parking</p>
                      <div className="flex flex-col gap-1.5 w-full">
                        <div className="bg-emerald-500/10 text-emerald-400 px-3 py-2 rounded-lg text-xs font-extrabold tracking-wide border border-emerald-500/20 w-fit">
                          14:45 - 15:15
                        </div>
                        <p className="text-[11px] text-slate-400 font-medium">Expected <span className="text-white font-bold">12+ spots</span> opening soon</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="relative mb-6 pb-2 border-b border-slate-100" ref={visualNetworkPopupRef}>
            <button 
              onClick={(e) => { e.preventDefault(); setShowVisualNetworkPopup(!showVisualNetworkPopup); }}
              className={`w-full flex items-center justify-start gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${showVisualNetworkPopup ? 'bg-[#101828] text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'}`}
            >
              <Presentation size={18} className={showVisualNetworkPopup ? 'text-indigo-400' : ''} />
              Visual Network
            </button>
            
            {/* Visual Network Popup */}
            {showVisualNetworkPopup && (
              <div className="absolute left-full ml-4 top-0 w-[300px] bg-[#101828] rounded-2xl shadow-xl border border-slate-700 z-[100] animate-in fade-in slide-in-from-left-4 duration-200 overflow-hidden">
                <div className="absolute top-5 -left-1.5 w-3 h-3 bg-[#101828] rotate-45 border-l border-b border-slate-700 z-10"></div>
                
                <div className="p-4 bg-gradient-to-br from-slate-800 to-[#101828] border-b border-slate-700 text-left">
                  <h3 className="text-sm font-bold tracking-wider flex items-center gap-2 text-indigo-400 uppercase">
                    <Presentation size={14} />
                    Node Topology
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1 font-medium">Live mapping of nearby smart spots</p>
                </div>
                
                <div className="h-[220px] relative bg-[#0B1120] overflow-hidden">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                  
                  <div className="absolute top-1/2 left-1/2 w-48 h-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-500/20 z-0 overflow-hidden">
                    <div className="w-full h-1/2 origin-bottom bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent animate-[spin_3s_linear_infinite]"></div>
                  </div>
                  
                  <div className="absolute top-1/2 left-1/2 w-32 h-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-500/10 z-0"></div>

                  {/* Central Hub */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-20">
                    <span className="absolute animate-ping h-8 w-8 rounded-full bg-indigo-500 opacity-40"></span>
                    <div className="h-3 w-3 bg-indigo-500 rounded-full border-2 border-[#0B1120]"></div>
                  </div>
                  
                  {/* Node 1 (Available) */}
                  <div className="absolute top-[25%] left-[25%] flex items-center justify-center z-10">
                    <span className="absolute animate-pulse h-6 w-6 rounded-full bg-emerald-500 opacity-40"></span>
                    <div className="h-2 w-2 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(52,211,153,1)]"></div>
                  </div>
                  
                  {/* Node 2 (Occupied) */}
                  <div className="absolute top-[65%] left-[18%] flex items-center justify-center z-10">
                    <div className="h-1.5 w-1.5 bg-slate-600 rounded-full"></div>
                  </div>

                  {/* Node 3 (Available) */}
                  <div className="absolute top-[35%] right-[22%] flex items-center justify-center z-10">
                    <span className="absolute animate-pulse h-5 w-5 rounded-full bg-emerald-500 opacity-40" style={{ animationDelay: '0.5s' }}></span>
                    <div className="h-1.5 w-1.5 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(52,211,153,1)]"></div>
                  </div>

                  {/* Node 4 (Occupied) */}
                  <div className="absolute bottom-[25%] right-[32%] flex items-center justify-center z-10">
                    <div className="h-1.5 w-1.5 bg-slate-600 rounded-full"></div>
                  </div>

                  {/* Node 5 (Occupied) */}
                  <div className="absolute top-[15%] right-[40%] flex items-center justify-center z-10">
                    <div className="h-1.5 w-1.5 bg-slate-600 rounded-full"></div>
                  </div>

                  {/* Node 6 (Available) */}
                  <div className="absolute bottom-[15%] left-[45%] flex items-center justify-center z-10">
                     <span className="absolute animate-pulse h-4 w-4 rounded-full bg-emerald-500 opacity-30" style={{ animationDelay: '1s' }}></span>
                    <div className="h-1 w-1 bg-emerald-500 rounded-full shadow-[0_0_6px_rgba(52,211,153,0.8)]"></div>
                  </div>
                </div>
                
                <div className="p-3 bg-[#101828] border-t border-slate-700 flex justify-between items-center text-[10px] font-bold tracking-widest uppercase">
                  <div className="flex items-center gap-1.5 flex-1">
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-[0_0_5px_rgba(52,211,153,0.8)]"></div>
                    <span className="text-slate-400">Available ({3})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-slate-600 rounded-full"></div>
                    <span className="text-slate-500">Occupied ({3})</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="px-4 mt-6 mb-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Management</p>
          </div>
          <a href="#" className="flex items-center gap-3 text-slate-500 hover:bg-slate-50 px-4 py-3 rounded-xl text-sm font-medium transition-colors">
            <Wind size={18} />
            Environment
          </a>
          <a href="#" className="flex items-center gap-3 text-slate-500 hover:bg-slate-50 px-4 py-3 rounded-xl text-sm font-medium transition-colors">
            <Server size={18} />
            System Logs
          </a>
        </nav>
        
        <div className="p-6 border-t border-slate-100">
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Cloud Connectivity</p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs font-semibold text-slate-700">Connected</span>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* TOP HEADER */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10 transition-shadow">
          <div className="flex items-center flex-1">
            <Menu className="md:hidden text-slate-400 mr-4 cursor-pointer" size={24} />
            <div className="relative w-64 md:w-96 hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search anything here..." 
                className="w-full bg-slate-100 text-sm border-none rounded-full py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-blue-100 outline-none placeholder:text-slate-400 transition-all font-medium"
              />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-800">14:22:05 IST</p>
              <p className="text-[10px] text-slate-400 font-mono tracking-wider">NODE_MUM_07 // STABLE</p>
            </div>
            <div className="relative cursor-pointer hover:bg-slate-50 p-2 rounded-full transition-colors">
              <Bell className="text-slate-500" size={20} />
              <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div>
            </div>
            <Settings className="text-slate-500 hover:bg-slate-50 p-2 rounded-full cursor-pointer hidden sm:block transition-colors" size={36} />
            <div className="w-9 h-9 rounded-full bg-slate-100 overflow-hidden border border-slate-200 cursor-pointer hover:ring-2 hover:ring-blue-100 transition-all flex items-center justify-center">
              <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* CONTENT AREA */}
        <div className="p-6 md:p-8 flex-1 overflow-auto">
          {/* TABS */}
          <div className="flex mb-8">
            <div className="inline-flex bg-white rounded-full p-1 shadow-sm border border-slate-100 gap-1">
              <button className="px-6 py-2 bg-[#101828] text-white rounded-full text-sm font-semibold shadow-md">Today</button>
              <button className="px-6 py-2 text-slate-500 hover:bg-slate-50 rounded-full text-sm font-semibold transition-colors">This Week</button>
              <button className="px-6 py-2 text-slate-500 hover:bg-slate-50 rounded-full text-sm font-semibold transition-colors">This Month</button>
            </div>
          </div>

          {/* STATS & SPOTLIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {/* Spotlight Card (Now on Left) */}
            <div className="bg-white rounded-[24px] shadow-sm border border-slate-100 relative overflow-hidden flex flex-col justify-between min-h-[220px]">
              {/* Map Background */}
              <div className="absolute inset-0 w-full h-full">
                <iframe 
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  scrolling="no" 
                  marginHeight="0" 
                  marginWidth="0" 
                  src="https://www.openstreetmap.org/export/embed.html?bbox=72.78,18.88,72.95,19.15&amp;layer=mapnik&amp;marker=19.0760,72.8777" 
                  style={{ border: 0, filter: 'grayscale(0.2) contrast(1.1) opacity(0.8)' }}
                ></iframe>
              </div>

              {/* Gradient overlay to make text readable */}
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none"></div>
              
              <div className="relative z-10 p-6 pointer-events-none w-2/3">
                <span className="inline-block bg-blue-50/90 backdrop-blur-sm text-blue-600 text-[9px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">Current Location</span>
                <h3 className="text-2xl font-bold text-slate-800 tracking-tight mb-1">Mumbai</h3>
                <p className="text-xs font-semibold text-slate-500">Regional Overview</p>
              </div>

              <button className="absolute bottom-6 right-6 w-12 h-12 bg-[#101828] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform z-10">
                <Map size={18} />
              </button>
            </div>

            {/* 4 Stats Cards (Now on Right, maxing out grid columns correctly) */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Available Spaces (Swapped positions with Area Name) */}
              <div className="bg-white p-6 rounded-[24px] shadow-sm border border-slate-100">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Available Spaces</p>
                <div className="flex items-baseline gap-3">
                  <h3 className="text-3xl font-extrabold text-slate-800 tracking-tight">2</h3>
                  <span className="text-red-500 text-[11px] font-bold tracking-wider">(-2)</span>
                </div>
              </div>
              <div className="bg-white p-6 rounded-[24px] shadow-sm border border-slate-100">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Active Users</p>
                <div className="flex items-baseline gap-3">
                  <h3 className="text-3xl font-extrabold text-slate-800 tracking-tight">180</h3>
                </div>
              </div>
              <a href="https://www.kaggle.com/datasets/blanderbuss/parking-lot-dataset/data" target="_blank" rel="noopener noreferrer" className="bg-white p-6 rounded-[24px] shadow-sm border border-slate-100 block hover:border-blue-200 hover:shadow-md transition-all cursor-pointer">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Dataset Used</p>
                <div className="flex items-baseline gap-3 h-8 items-center">
                  {!datasetInitialized ? (
                    <div className="flex items-center gap-2 mt-1">
                      <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-blue-600"></div>
                      <h3 className="text-sm font-semibold text-slate-500 tracking-tight whitespace-nowrap">Initializing dataset...</h3>
                    </div>
                  ) : (
                    <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">Kaggle : Parking Lot Dataset</h3>
                  )}
                </div>
              </a>
              {/* AQI (Replaced Area Name) */}
              <div className="bg-white p-6 rounded-[24px] shadow-sm border border-slate-100">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">AQI</p>
                <div className="flex items-baseline gap-3">
                  <h3 className="text-3xl font-extrabold text-slate-800 tracking-tight">136</h3>
                </div>
              </div>
            </div>
          </div>

          {/* TELEMETRY FEED SECTION */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h2 className="text-[22px] font-bold text-slate-800 tracking-tight mb-1">Live Telemetry & Feeds</h2>
              <p className="text-[13px] text-slate-500 font-medium">Real-time sensor data from active parking nodes.</p>
            </div>
            <div className="flex gap-3">
              <button className="bg-white border text-[13px] border-slate-200/60 text-slate-700 px-5 py-2.5 rounded-full font-semibold hover:bg-slate-50 shadow-sm transition-colors">
                Standard Atmospheric
              </button>
              <button className="bg-white border border-slate-200/60 text-slate-600 p-2.5 rounded-full hover:bg-slate-50 shadow-sm transition-colors flex items-center justify-center">
                <Menu size={18} />
              </button>
            </div>
          </div>

          {/* PARKING CARDS GRID */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {loading ? (
              <div className="col-span-full flex justify-center py-20">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#101828]"></div>
              </div>
            ) : (
              parkingData.map((item, index) => (
                <ParkingCard 
                  key={index}
                  index={index}
                  location={item.location}
                  video={`http://localhost:5000/parking_footages/${item.video}`}
                  status={item.status}
                />
              ))
            )}
          </div>
        </div>

        {/* FOOTER STRIP */}
        <footer className="h-11 bg-white border-t border-slate-200 flex items-center justify-between px-6 sticky bottom-0 z-10 text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-blue-600 font-extrabold tracking-widest"><div className="w-2 h-2 rounded-full bg-green-500"></div> SYSTEM READY</span>
            <span className="hidden sm:inline border-l border-slate-200 pl-6 h-3 flex items-center">Latency: 14ms</span>
            <span className="hidden sm:inline">Node_ID: MUM_HUB_07</span>
          </div>
          <div>© Astraea Parkora 2024</div>
        </footer>
      </main>
    </div>
  );
}

export default App;
