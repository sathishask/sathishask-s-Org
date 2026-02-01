
import React, { useState } from 'react';
import { useStore } from '../store';

const StudentManager: React.FC = () => {
  const { students, fees, addStudent, deleteStudent, updateStudent, toggleFee } = useStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<string | null>(null);
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const resetForm = () => {
    setName('');
    setPhone('');
    setEditingStudent(null);
    setShowAddModal(false);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStudent) {
      updateStudent(editingStudent, name, phone);
    } else {
      addStudent(name, phone);
    }
    resetForm();
  };

  const startEdit = (s: any) => {
    setEditingStudent(s.id);
    setName(s.name);
    setPhone(s.phone);
    setShowAddModal(true);
  };

  const confirmDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete ${name}? This action cannot be undone.`)) {
      deleteStudent(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 md:p-0 md:bg-transparent rounded-2xl md:rounded-none shadow-sm md:shadow-none border md:border-none border-gray-100">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">Student Directory</h1>
          <p className="text-xs md:text-sm text-gray-500 font-medium">{students.length} Registered Members</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white w-12 h-12 md:w-auto md:px-5 md:py-2.5 rounded-2xl flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-100 active:scale-95"
        >
          <i className="fas fa-plus"></i> 
          <span className="hidden md:inline font-bold">Add Student</span>
        </button>
      </div>

      {/* Desktop View: Table */}
      <div className="hidden md:block bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Student</th>
              <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Contact</th>
              <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Fee Status</th>
              <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Manage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {students.length > 0 ? (
              students.map(student => {
                const feeStatus = fees.find(f => f.studentId === student.id)?.status || 'pending';
                return (
                  <tr key={student.id} className="hover:bg-indigo-50/30 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-black text-lg shadow-inner">
                          {student.name.charAt(0)}
                        </div>
                        <span className="font-bold text-gray-800 tracking-tight">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 font-medium text-gray-500">{student.phone}</td>
                    <td className="px-6 py-5">
                      <button 
                        onClick={() => toggleFee(student.id)}
                        className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                          feeStatus === 'paid' 
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                            : 'bg-rose-50 text-rose-600 border-rose-100'
                        }`}
                      >
                        {feeStatus}
                      </button>
                    </td>
                    <td className="px-6 py-5 text-right space-x-2">
                      <button 
                        onClick={() => startEdit(student)}
                        className="w-9 h-9 rounded-xl text-indigo-600 hover:bg-indigo-600 hover:text-white transition flex items-center justify-center inline-flex"
                        title="Edit"
                      >
                        <i className="fas fa-edit text-sm"></i>
                      </button>
                      <button 
                        onClick={() => confirmDelete(student.id, student.name)}
                        className="w-9 h-9 rounded-xl text-rose-600 hover:bg-rose-600 hover:text-white transition flex items-center justify-center inline-flex"
                        title="Delete"
                      >
                        <i className="fas fa-trash-alt text-sm"></i>
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-20 text-center text-gray-400 font-medium">
                  <i className="fas fa-users-slash text-4xl mb-4 opacity-20 block"></i>
                  No students registered yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile View: Cards */}
      <div className="md:hidden space-y-4">
        {students.length > 0 ? (
          students.map(student => {
            const feeStatus = fees.find(f => f.studentId === student.id)?.status || 'pending';
            return (
              <div key={student.id} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-xl">
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 leading-none">{student.name}</h3>
                      <p className="text-xs text-gray-400 mt-1.5">{student.phone}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => toggleFee(student.id)}
                    className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-colors ${
                      feeStatus === 'paid' 
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                        : 'bg-rose-50 text-rose-600 border-rose-100'
                    }`}
                  >
                    {feeStatus}
                  </button>
                </div>
                
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-50">
                  <button 
                    onClick={() => startEdit(student)}
                    className="flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-indigo-50 text-gray-600 hover:text-indigo-600 rounded-2xl font-bold text-sm transition-colors"
                  >
                    <i className="fas fa-edit"></i>
                    Edit
                  </button>
                  <button 
                    onClick={() => confirmDelete(student.id, student.name)}
                    className="flex items-center justify-center gap-2 py-3 bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white rounded-2xl font-bold text-sm transition-colors"
                  >
                    <i className="fas fa-trash-alt"></i>
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center text-gray-400 font-medium border border-dashed border-gray-200">
             No students found
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end md:items-center justify-center p-4 z-[100]">
          <div className="bg-white rounded-t-[40px] md:rounded-[40px] w-full max-w-md p-8 shadow-2xl animate-slide-up">
            <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6 md:hidden"></div>
            <h2 className="text-2xl font-black mb-6 text-gray-900 tracking-tight">
              {editingStudent ? 'Update Member' : 'New Member'}
            </h2>
            <form onSubmit={handleAdd} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Full Name</label>
                <input 
                  autoFocus
                  required
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-5 py-4 bg-gray-50 border-none rounded-3xl focus:ring-2 focus:ring-indigo-500 outline-none text-gray-800 font-medium"
                  placeholder="Student Name"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-5 py-4 bg-gray-50 border-none rounded-3xl focus:ring-2 focus:ring-indigo-500 outline-none text-gray-800 font-medium"
                  placeholder="Contact Number"
                />
              </div>
              <div className="flex flex-col md:flex-row gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={resetForm}
                  className="order-2 md:order-1 flex-1 py-4 bg-gray-100 text-gray-500 rounded-3xl font-bold hover:bg-gray-200 transition active:scale-95"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="order-1 md:order-2 flex-1 py-4 bg-indigo-600 text-white rounded-3xl font-black shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition active:scale-95"
                >
                  {editingStudent ? 'Save Changes' : 'Register Now'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Tailwind animation for mobile slide-up */}
      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
};

export default StudentManager;
