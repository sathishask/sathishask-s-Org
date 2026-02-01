
import React from 'react';
import { useStore } from '../store';
import * as ReactRouterDOM from 'react-router-dom';

const { Link } = ReactRouterDOM;

const AdminDashboard: React.FC = () => {
  const { students, homework, fees } = useStore();

  const pendingFees = fees.filter(f => f.status === 'pending').length;
  const recentHomework = homework.slice(0, 5);

  return (
    <div className="space-y-10">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Success Hub</h1>
          <p className="text-gray-500 font-medium mt-1">
            Empowering <span className="text-indigo-600 font-black">{students.length}</span> bright minds today.
          </p>
        </div>
      </header>

      {/* Stats Grid - Focused on Growth */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-7 rounded-[40px] shadow-sm border border-gray-100 group hover:shadow-lg transition-all duration-300">
          <div className="flex items-center gap-5">
            <div className="bg-indigo-50 text-indigo-600 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-inner">
              <i className="fas fa-seedling"></i>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Active Minds</p>
              <p className="text-3xl font-black text-gray-900">{students.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-7 rounded-[40px] shadow-sm border border-gray-100 group hover:shadow-lg transition-all duration-300">
          <div className="flex items-center gap-5">
            <div className="bg-rose-50 text-rose-500 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-inner">
              <i className="fas fa-heart"></i>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Support Needed</p>
              <p className="text-3xl font-black text-gray-900">{pendingFees}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-7 rounded-[40px] shadow-sm border border-gray-100 group hover:shadow-lg transition-all duration-300">
          <div className="flex items-center gap-5">
            <div className="bg-emerald-50 text-emerald-600 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-inner">
              <i className="fas fa-mountain"></i>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Pathways Created</p>
              <p className="text-3xl font-black text-gray-900">{homework.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Quick Links */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
          <h2 className="text-xl font-black mb-6 text-gray-900 tracking-tight">Mentorship Tools</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/homework" className="p-5 bg-indigo-600 text-white rounded-3xl text-center font-bold transition-all shadow-lg shadow-indigo-100 hover:scale-[1.02] active:scale-95 flex flex-col items-center gap-2">
              <i className="fas fa-feather-pointed text-xl"></i>
              Create Journey
            </Link>
            <Link to="/attendance" className="p-5 bg-emerald-50 text-emerald-700 rounded-3xl text-center font-bold transition-all hover:bg-emerald-100 active:scale-95 flex flex-col items-center gap-2">
              <i className="fas fa-calendar-check text-xl"></i>
              Daily Check-in
            </Link>
            <Link to="/students" className="p-5 bg-sky-50 text-sky-700 rounded-3xl text-center font-bold transition-all hover:bg-sky-100 active:scale-95 flex flex-col items-center gap-2">
              <i className="fas fa-users-viewfinder text-xl"></i>
              Directory
            </Link>
            <Link to="/chat" className="p-5 bg-rose-50 text-rose-700 rounded-3xl text-center font-bold transition-all hover:bg-rose-100 active:scale-95 flex flex-col items-center gap-2">
              <i className="fas fa-comment-heart text-xl"></i>
              Reach Out
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-3 bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
          <h2 className="text-xl font-black mb-6 text-gray-900 tracking-tight">Learning Feed</h2>
          <div className="space-y-4">
            {recentHomework.length > 0 ? (
              recentHomework.map(hw => (
                <div key={hw.id} className="flex justify-between items-center p-4 hover:bg-indigo-50/30 rounded-3xl border border-transparent hover:border-indigo-100 transition-all">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black">
                        {hw.title.charAt(0)}
                     </div>
                     <div>
                       <p className="font-bold text-gray-800 text-sm">{hw.title}</p>
                       <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Assigned {new Date(hw.createdAt).toLocaleDateString()}</p>
                     </div>
                  </div>
                  <div className="text-indigo-400">
                     <i className="fas fa-chevron-right text-xs"></i>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-16 text-center text-gray-300">
                 <p className="text-sm font-medium italic">No recent activity yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
