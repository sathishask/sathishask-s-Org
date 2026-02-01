
import React, { useState } from 'react';
import { useStore } from '../store';
import { geminiService } from '../services/geminiService';

const HomeworkManager: React.FC = () => {
  const { students, createHomework } = useStore();
  
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [topicPrompt, setTopicPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !desc || selectedStudents.length === 0) {
      alert("Please choose a topic and select some students to inspire.");
      return;
    }
    createHomework(title, desc, selectedStudents);
    setTitle('');
    setDesc('');
    setSelectedStudents([]);
    setTopicPrompt('');
    alert("Learning Journey shared with your students!");
  };

  const handleGenerate = async () => {
    if (!topicPrompt) return;
    setIsGenerating(true);
    try {
      const result = await geminiService.generateHomework(topicPrompt, "Grade 10");
      setTitle(result.title);
      setDesc(`${result.description}\n\nMentor's Note: ${result.mentorNote}`);
    } catch (error) {
      console.error(error);
      alert("AI Mentor had a hiccup. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleSelectAll = () => {
    if (selectedStudents.length === students.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(students.map(s => s.id));
    }
  };

  const toggleStudent = (id: string) => {
    setSelectedStudents(prev => 
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <header>
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Create a Journey</h1>
        <p className="text-gray-500 font-medium">Draft meaningful tasks that spark curiosity.</p>
      </header>

      <div className="bg-white p-10 rounded-[48px] shadow-sm border border-gray-100">
        <div className="mb-10 bg-indigo-50/50 p-8 rounded-[40px] border border-indigo-100 relative overflow-hidden">
          <div className="relative z-10">
            <label className="block text-xs font-black text-indigo-700 uppercase tracking-widest mb-3 ml-1">
              <i className="fas fa-sparkles mr-2"></i> Mentor Assistant
            </label>
            <div className="flex gap-3">
              <input 
                type="text"
                placeholder="What topic should we explore today?"
                value={topicPrompt}
                onChange={(e) => setTopicPrompt(e.target.value)}
                className="flex-grow px-6 py-4 bg-white border-none rounded-3xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
              />
              <button 
                onClick={handleGenerate}
                disabled={isGenerating || !topicPrompt}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-3xl font-black transition flex items-center gap-2 disabled:opacity-50 shadow-lg shadow-indigo-100"
              >
                {isGenerating ? <i className="fas fa-feather fa-spin"></i> : <i className="fas fa-wand-magic-sparkles"></i>}
                {isGenerating ? 'Drafting...' : 'Draft Content'}
              </button>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Journey Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-3xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
                  placeholder="e.g. The Magic of Fractions"
                />
              </div>
              <div>
                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Details & Encouragement</label>
                <textarea 
                  rows={8}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-3xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none font-medium text-sm leading-relaxed"
                  placeholder="Guide them through the exploration..."
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3 ml-1">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Recipients</label>
                <button 
                  type="button"
                  onClick={toggleSelectAll}
                  className="text-[10px] text-indigo-600 font-black hover:underline uppercase tracking-widest"
                >
                  {selectedStudents.length === students.length ? 'Reset Selection' : 'Pick All Students'}
                </button>
              </div>
              <div className="bg-gray-50 rounded-[40px] overflow-y-auto max-h-[350px] p-4 space-y-2 border border-gray-100 shadow-inner">
                {students.length > 0 ? (
                  students.map(s => (
                    <label key={s.id} className={`flex items-center gap-4 p-4 rounded-3xl cursor-pointer transition-all ${selectedStudents.includes(s.id) ? 'bg-white shadow-sm ring-1 ring-indigo-100 scale-[1.02]' : 'hover:bg-indigo-50/50'}`}>
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black transition-colors ${selectedStudents.includes(s.id) ? 'bg-indigo-600 text-white' : 'bg-white text-gray-400 shadow-sm'}`}>
                         {s.name.charAt(0)}
                      </div>
                      <span className={`font-bold text-sm ${selectedStudents.includes(s.id) ? 'text-gray-900' : 'text-gray-500'}`}>{s.name}</span>
                      <input 
                        type="checkbox" 
                        hidden
                        checked={selectedStudents.includes(s.id)}
                        onChange={() => toggleStudent(s.id)}
                      />
                    </label>
                  ))
                ) : (
                  <p className="text-center text-gray-400 py-12 font-medium italic">No young minds to share with yet.</p>
                )}
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-50 flex justify-center md:justify-end">
            <button 
              type="submit"
              className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-12 py-5 rounded-[32px] font-black text-lg shadow-xl shadow-indigo-100 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3"
            >
              <i className="fas fa-heart"></i>
              Share Journey
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HomeworkManager;
