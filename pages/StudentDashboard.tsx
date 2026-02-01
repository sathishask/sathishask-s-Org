
import React, { useEffect, useState } from 'react';
import { useStore } from '../store';
import { geminiService } from '../services/geminiService';

const StudentDashboard: React.FC = () => {
  const { currentUser, homework, hwAssignments, notifications, fees } = useStore();
  const [inspiration, setInspiration] = useState('Learning is your superpower.');

  useEffect(() => {
    geminiService.getDailyInspiration().then(setInspiration);
  }, []);

  const studentHwIds = hwAssignments
    .filter(a => a.studentId === currentUser?.id)
    .map(a => a.homeworkId);
  
  const myHomework = homework.filter(hw => studentHwIds.includes(hw.id));
  const myNotifications = notifications.filter(n => n.studentId === currentUser?.id);
  const myFeeStatus = fees.find(f => f.studentId === currentUser?.id);

  return (
    <div className="space-y-10">
      <header className="relative py-8">
        <div className="relative z-10">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">
            Hey {currentUser?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-500 mt-2 font-medium max-w-md italic">
            "{inspiration}"
          </p>
        </div>
        <div className="absolute top-0 right-0 -mr-4 md:mr-0">
           <div className="w-24 h-24 bg-indigo-100/50 rounded-full blur-3xl"></div>
        </div>
      </header>

      {/* Encouragement Card */}
      {myFeeStatus?.status === 'pending' && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-[32px] p-6 border border-amber-100 flex items-start gap-5 shadow-sm">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-amber-500 shadow-sm shrink-0">
            <i className="fas fa-heart"></i>
          </div>
          <div>
            <p className="text-amber-900 font-bold text-lg leading-tight">A small reminder...</p>
            <p className="text-amber-700/80 text-sm mt-1">Your monthly learning fee is pending. We'd love to keep growing with you without interruption!</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Journey List */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-gray-800 tracking-tight flex items-center gap-3">
              <span className="w-8 h-8 bg-indigo-600 text-white rounded-xl flex items-center justify-center text-xs">
                <i className="fas fa-star"></i>
              </span>
              Your Learning Journey
            </h2>
          </div>
          <div className="space-y-5">
            {myHomework.length > 0 ? (
              myHomework.map(hw => (
                <div key={hw.id} className="bg-white p-7 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <h3 className="font-bold text-xl text-gray-900 mb-3">{hw.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 whitespace-pre-wrap">{hw.desc}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                       <i className="far fa-calendar-alt"></i>
                       {new Date(hw.createdAt).toLocaleDateString()}
                    </div>
                    <button className="bg-indigo-50 text-indigo-600 px-5 py-2 rounded-2xl text-xs font-black hover:bg-indigo-600 hover:text-white transition-colors">
                       Open Journey
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white p-12 rounded-[40px] border border-dashed border-gray-200 text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                   <i className="fas fa-sun text-amber-400 text-2xl"></i>
                </div>
                <p className="text-gray-500 font-bold">You're all clear today!</p>
                <p className="text-gray-400 text-sm mt-1">Enjoy your free time or explore a new hobby.</p>
              </div>
            )}
          </div>
        </section>

        {/* Updates */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black text-gray-800 tracking-tight flex items-center gap-3">
            <span className="w-8 h-8 bg-rose-500 text-white rounded-xl flex items-center justify-center text-xs">
              <i className="fas fa-bell"></i>
            </span>
            Latest Updates
          </h2>
          <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
            {myNotifications.length > 0 ? (
              myNotifications.map(notif => (
                <div key={notif.id} className="p-5 border-b border-gray-50 last:border-0 hover:bg-indigo-50/20 flex gap-4 transition-colors">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                    notif.type === 'homework' ? 'bg-indigo-100 text-indigo-600' : 
                    notif.type === 'fee' ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-600'
                  }`}>
                    <i className={`fas ${
                      notif.type === 'homework' ? 'fa-book-open' : 
                      notif.type === 'fee' ? 'fa-heart' : 'fa-info'
                    }`}></i>
                  </div>
                  <div className="flex-grow pt-1">
                    <p className="text-gray-800 text-sm font-bold leading-tight">{notif.message}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-2">
                       {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-16 text-center">
                 <p className="text-gray-400 font-medium italic">Quiet day in the portal.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default StudentDashboard;
