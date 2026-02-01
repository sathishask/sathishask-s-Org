
import React, { useState } from 'react';
import { useStore } from '../store';
import { Attendance } from '../types';

const AttendancePage: React.FC = () => {
  const { students, attendance, saveAttendance } = useStore();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [presentMap, setPresentMap] = useState<Record<string, boolean>>(() => {
    const existing = attendance.filter(a => a.date === new Date().toISOString().split('T')[0]);
    const map: Record<string, boolean> = {};
    existing.forEach(a => map[a.studentId] = a.present);
    return map;
  });

  const toggleAttendance = (studentId: string) => {
    setPresentMap(prev => ({ ...prev, [studentId]: !prev[studentId] }));
  };

  const handleSave = () => {
    const batch: Attendance[] = students.map(s => ({
      studentId: s.id,
      date: selectedDate,
      present: !!presentMap[s.id]
    }));
    saveAttendance(batch);
    alert(`Attendance saved for ${selectedDate}`);
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = e.target.value;
    setSelectedDate(date);
    const existing = attendance.filter(a => a.date === date);
    const map: Record<string, boolean> = {};
    existing.forEach(a => map[a.studentId] = a.present);
    setPresentMap(map);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Attendance Log</h1>
          <p className="text-gray-500">Track student presence daily.</p>
        </div>
        <input 
          type="date" 
          value={selectedDate}
          onChange={handleDateChange}
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white shadow-sm"
        />
      </header>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b flex justify-between items-center text-sm text-gray-500 font-medium">
          <span>{students.length} Students Total</span>
          <span>{Object.values(presentMap).filter(Boolean).length} Present</span>
        </div>
        <div className="divide-y divide-gray-100">
          {students.length > 0 ? (
            students.map(s => (
              <div 
                key={s.id} 
                onClick={() => toggleAttendance(s.id)}
                className="flex items-center justify-between p-6 hover:bg-gray-50 cursor-pointer transition"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full ${presentMap[s.id] ? 'bg-emerald-500' : 'bg-gray-300'}`}></div>
                  <span className="font-semibold text-gray-800">{s.name}</span>
                </div>
                <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase ${
                  presentMap[s.id] ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                }`}>
                  {presentMap[s.id] ? 'Present' : 'Absent'}
                </div>
              </div>
            ))
          ) : (
            <p className="p-12 text-center text-gray-400">No students to track.</p>
          )}
        </div>
        <div className="p-6 bg-gray-50 border-t flex justify-end">
          <button 
            onClick={handleSave}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-2 rounded-lg font-bold transition shadow-lg shadow-indigo-100"
          >
            Submit Attendance
          </button>
        </div>
      </div>
    </div>
  );
};

export default AttendancePage;
