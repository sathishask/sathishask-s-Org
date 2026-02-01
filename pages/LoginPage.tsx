
import React, { useState } from 'react';
import { useStore } from '../store';

const LoginPage: React.FC = () => {
  const [isStudentLogin, setIsStudentLogin] = useState(true);
  const [adminUser, setAdminUser] = useState('');
  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [error, setError] = useState('');

  const { loginAdmin, loginStudent } = useStore();

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginAdmin(adminUser)) {
      setError('');
    } else {
      setError('Invalid admin credentials.');
    }
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentName && studentPhone) {
      loginStudent(studentName, studentPhone);
      setError('');
    } else {
      setError('Please enter both name and phone.');
    }
  };

  return (
    <div className="min-h-screen bg-indigo-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="bg-indigo-600 p-8 text-white text-center">
          <div className="text-4xl mb-2"><i className="fas fa-graduation-cap"></i></div>
          <h1 className="text-2xl font-black tracking-tight uppercase">Nermarai Tuition</h1>
          <p className="text-indigo-100 text-sm">Management & Learning Portal</p>
        </div>
        
        <div className="p-8">
          <div className="flex mb-8 bg-gray-100 p-1.5 rounded-2xl">
            <button 
              className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${isStudentLogin ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => { setIsStudentLogin(true); setError(''); }}
            >
              Student
            </button>
            <button 
              className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${!isStudentLogin ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => { setIsStudentLogin(false); setError(''); }}
            >
              Admin
            </button>
          </div>

          {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg text-red-700 text-sm animate-pulse">
              <i className="fas fa-exclamation-circle mr-2"></i>
              {error}
            </div>
          )}

          {isStudentLogin ? (
            <form onSubmit={handleStudentSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Full Name</label>
                <input 
                  type="text" 
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full px-5 py-3 bg-gray-50 border-transparent border-2 focus:border-indigo-500 rounded-2xl focus:ring-0 outline-none transition-all"
                  placeholder="e.g. John Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Phone Number</label>
                <input 
                  type="tel" 
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  className="w-full px-5 py-3 bg-gray-50 border-transparent border-2 focus:border-indigo-500 rounded-2xl focus:ring-0 outline-none transition-all"
                  placeholder="e.g. 1234567890"
                />
              </div>
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-indigo-100 transition duration-300 active:scale-95">
                Join Classroom
              </button>
            </form>
          ) : (
            <form onSubmit={handleAdminSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Admin Access Code</label>
                <input 
                  type="password" 
                  value={adminUser}
                  onChange={(e) => setAdminUser(e.target.value)}
                  className="w-full px-5 py-3 bg-gray-50 border-transparent border-2 focus:border-indigo-500 rounded-2xl focus:ring-0 outline-none transition-all"
                  placeholder="Enter code"
                />
              </div>
              <button className="w-full bg-indigo-900 hover:bg-black text-white font-black py-4 rounded-2xl shadow-lg shadow-indigo-100 transition duration-300 active:scale-95">
                Secure Login
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
