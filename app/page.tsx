'use client';
import { useState } from 'react';
import { JitsiMeeting } from '@jitsi/react-sdk';
import { Video, Calendar, Share2, LogOut, ShieldCheck, TrendingUp, Landmark, Coins } from 'lucide-react';

export default function StemkenClientInvestorMeeting() {
  const [meetingActive, setMeetingActive] = useState(false);
  // Unique room name for investor privacy
  const [roomName] = useState(`Stemken-Investor-Session-${Math.floor(1000 + Math.random() * 9000)}`);

  const copyInvite = () => {
    const link = `https://meet.jit.si/${roomName}`;
    navigator.clipboard.writeText(link);
    alert("Investor Meeting Link Copied! Share this securely with your participants.");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 md:p-10 font-sans">
      {!meetingActive ? (
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 border-b border-white/5 pb-8 gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-yellow-500">
                Stemken Client/Investor Meetings
              </h1>
              <p className="text-gray-400 font-medium">CPA Fred Ogechi | Secure Financial Strategy Portal</p>
            </div>
            <div className="bg-yellow-500/10 border border-yellow-500/20 px-6 py-2 rounded-full flex items-center gap-3">
              <ShieldCheck className="text-yellow-500" size={20} />
              <span className="text-yellow-500 font-bold text-xs uppercase tracking-widest">Investor Grade Security</span>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* ANYTIME MEETING - SHARED LINK */}
            <div className="bg-[#111] p-10 rounded-[2rem] border border-white/5 hover:border-yellow-500/40 transition-all group overflow-hidden shadow-2xl">
              <Video className="text-yellow-500 mb-6 group-hover:scale-110 transition" size={48} />
              <h2 className="text-2xl font-bold mb-3">Anytime Meeting</h2>
              <p className="text-gray-500 mb-8 leading-relaxed text-sm">
                Launch an immediate session for investors or clients. No booking required.
              </p>
              <button 
                onClick={() => setMeetingActive(true)}
                className="w-full bg-yellow-500 text-black font-black py-5 rounded-2xl hover:bg-yellow-400 transition transform active:scale-95"
              >
                LAUNCH SESSION
              </button>
            </div>

            {/* SCHEDULED MEETINGS */}
            <div className="bg-[#111] p-10 rounded-[2rem] border border-white/5 hover:border-blue-500/40 transition-all group shadow-2xl">
              <Calendar className="text-blue-500 mb-6 group-hover:scale-110 transition" size={48} />
              <h2 className="text-2xl font-bold mb-3">Scheduled Strategy</h2>
              <p className="text-gray-500 mb-8 leading-relaxed text-sm">
                Book a formal slot for portfolio reviews, tax compliance, or audit reporting.
              </p>
              <a href="https://zcal.co/i/fred-ogechi" target="_blank" className="block w-full bg-blue-600 text-white text-center font-black py-5 rounded-2xl hover:bg-blue-500 transition">
                BOOK ON CALENDAR
              </a>
            </div>

            {/* INVESTOR SERVICES SIDEBAR */}
            <div className="bg-[#111] p-10 rounded-[2rem] border border-white/5 space-y-8">
              <h2 className="text-xl font-bold text-gray-300 border-b border-white/10 pb-4">Portfolio Services</h2>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-500/10 rounded-xl"><TrendingUp className="text-green-500" size={20}/></div>
                  <div><p className="text-sm font-bold">Stock Market</p><p className="text-xs text-gray-500">NSE / Global Equities</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-orange-500/10 rounded-xl"><Landmark className="text-orange-500" size={20}/></div>
                  <div><p className="text-sm font-bold">Government Bonds</p><p className="text-xs text-gray-500">Yield Curve Analysis</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-500/10 rounded-xl"><Coins className="text-purple-500" size={20}/></div>
                  <div><p className="text-sm font-bold">Cryptocurrency</p><p className="text-xs text-gray-500">Digital Asset Management</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* LIVE INVESTOR CONSOLE */
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
          <div className="p-5 bg-[#0a0a0a] flex justify-between items-center border-b border-white/10 shadow-2xl">
            <div className="flex items-center gap-4 font-black text-yellow-500 tracking-tighter">
              STEMKEN INVESTOR CONSOLE
            </div>
            <div className="flex gap-4">
              <button 
                onClick={copyInvite} 
                className="flex items-center gap-2 bg-white/5 border border-white/10 px-6 py-2 rounded-xl text-sm font-bold hover:bg-white/10 transition"
              >
                <Share2 size={18} /> Copy Invite Link
              </button>
              <button 
                onClick={() => setMeetingActive(false)} 
                className="flex items-center gap-2 bg-red-600 px-6 py-2 rounded-xl text-sm font-extrabold hover:bg-red-500 transition shadow-lg"
              >
                <LogOut size={18} /> LEAVE MEETING
              </button>
            </div>
          </div>
          <div className="flex-1 bg-black">
            <JitsiMeeting
              roomName={roomName}
              configOverwrite={{ 
                startWithAudioMuted: true, 
                darkBackground: true,
                prejoinPageEnabled: false
              }}
              getIFrameRef={(node) => (node.style.height = '100%')}
            />
          </div>
        </div>
      )}
    </div>
  );
}
