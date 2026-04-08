import React, { useState } from 'react';
import { Search, GraduationCap, User, BookOpen, CheckCircle2, XCircle, Download, Printer } from 'lucide-react';
import { MOCK_RESULTS, StudentResult } from '../data/results';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function ResultPortal() {
  const [rollNo, setRollNo] = useState('');
  const [result, setResult] = useState<StudentResult | null>(null);
  const [error, setError] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setIsSearching(true);

    // Simulate API delay
    setTimeout(() => {
      const foundResult = MOCK_RESULTS[rollNo];
      if (foundResult) {
        setResult(foundResult);
      } else {
        setError('No result found for this Roll Number. Please check and try again.');
      }
      setIsSearching(false);
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <header className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-portal-primary text-white rounded-2xl mb-4 shadow-lg">
          <GraduationCap size={40} />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Academic Result Portal</h1>
        <p className="text-slate-500">Enter your roll number to view your performance report</p>
      </header>

      <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 mb-8 border border-slate-100">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              value={rollNo}
              onChange={(e) => setRollNo(e.target.value)}
              placeholder="Enter Roll Number (e.g., 101, 102)"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-portal-primary focus:border-transparent outline-none transition-all text-lg"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isSearching}
            className="bg-portal-primary hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all shadow-md active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {isSearching ? 'Searching...' : 'Check Result'}
          </button>
        </form>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-2 border border-red-100"
            >
              <XCircle size={20} />
              <p>{error}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100"
          >
            {/* Result Header */}
            <div className="bg-slate-900 text-white p-6 md:p-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold mb-1">{result.name}</h2>
                  <div className="flex flex-wrap gap-4 text-slate-400 text-sm">
                    <span className="flex items-center gap-1"><User size={14} /> Roll No: {result.rollNo}</span>
                    <span className="flex items-center gap-1"><BookOpen size={14} /> Class: {result.class} - {result.section}</span>
                  </div>
                </div>
                <div className={cn(
                  "px-6 py-2 rounded-full font-bold text-lg flex items-center gap-2",
                  result.status === 'Pass' ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                )}>
                  {result.status === 'Pass' ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                  {result.status.toUpperCase()}
                </div>
              </div>
            </div>

            {/* Result Body */}
            <div className="p-6 md:p-8">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="py-4 font-semibold text-slate-600">Subject</th>
                      <th className="py-4 font-semibold text-slate-600">Marks Obtained</th>
                      <th className="py-4 font-semibold text-slate-600">Max Marks</th>
                      <th className="py-4 font-semibold text-slate-600">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.results.map((sub, idx) => (
                      <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                        <td className="py-4 font-medium text-slate-800">{sub.name}</td>
                        <td className="py-4 text-slate-600">{sub.marks}</td>
                        <td className="py-4 text-slate-600">{sub.maxMarks}</td>
                        <td className="py-4">
                          <span className={cn(
                            "px-3 py-1 rounded-lg font-bold text-sm",
                            sub.grade.startsWith('A') ? "bg-green-100 text-green-700" :
                            sub.grade.startsWith('B') ? "bg-blue-100 text-blue-700" :
                            sub.grade.startsWith('C') ? "bg-yellow-100 text-yellow-700" :
                            "bg-red-100 text-red-700"
                          )}>
                            {sub.grade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <p className="text-slate-500 text-sm mb-1">Total Marks</p>
                  <p className="text-3xl font-bold text-slate-900">{result.totalMarks} <span className="text-lg text-slate-400 font-normal">/ 500</span></p>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <p className="text-slate-500 text-sm mb-1">Percentage</p>
                  <p className="text-3xl font-bold text-portal-primary">{result.percentage}%</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <p className="text-slate-500 text-sm mb-1">Overall Grade</p>
                  <p className="text-3xl font-bold text-slate-900">
                    {result.percentage >= 90 ? 'A+' : result.percentage >= 80 ? 'A' : result.percentage >= 70 ? 'B' : 'C'}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4 mt-8 pt-8 border-t border-slate-100">
                <button className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium transition-all">
                  <Download size={18} /> Download PDF
                </button>
                <button className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium transition-all">
                  <Printer size={18} /> Print Result
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mt-12 text-center text-slate-400 text-sm">
        <p>© 2026 Academic Examination Board. All rights reserved.</p>
        <p className="mt-1">For any discrepancies, please contact the administration office.</p>
      </footer>
    </div>
  );
}
