import { useState } from 'react';
import { workflowsData } from '../data/workflows';
import { Download, Filter, Search } from 'lucide-react';
import type { Difficulty } from '../types';

const Workflows = () => {
  const [filter, setFilter] = useState<Difficulty | 'الكل'>('الكل');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredWorkflows = workflowsData.filter((wf) => {
    const matchesFilter = filter === 'الكل' || wf.difficulty === filter;
    const matchesSearch = wf.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          wf.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="p-6 lg:p-12">
      <header className="mb-12">
        <h1 className="text-3xl font-bold mb-4">مكتبة Workflows</h1>
        <p className="text-gray-400">قوالب جاهزة للاستخدام في مشاريعك الخاصة أو لعملائك.</p>
      </header>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-6 mb-10">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          <input
            type="text"
            placeholder="ابحث عن workflow..."
            className="w-full bg-gray-800 border border-gray-700 rounded-xl py-3 pr-10 pl-4 focus:border-secondary outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
          <Filter className="text-gray-400" size={20} />
          <div className="flex bg-gray-800 p-1 rounded-lg">
            {(['الكل', 'مبتدئ', 'متوسط', 'متقدم'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setFilter(lvl)}
                className={`px-4 py-2 rounded-md text-sm transition-colors ${
                  filter === lvl ? 'bg-secondary text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Workflows Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorkflows.map((wf) => (
          <div key={wf.id} className="bg-primary bg-opacity-20 border border-gray-800 p-6 rounded-2xl flex flex-col justify-between hover:translate-y-[-4px] transition-all">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className={`text-xs px-2 py-1 rounded-md font-medium ${
                  wf.difficulty === 'مبتدئ' ? 'bg-green-500/10 text-green-500' :
                  wf.difficulty === 'متوسط' ? 'bg-blue-500/10 text-blue-500' :
                  'bg-purple-500/10 text-purple-500'
                }`}>
                  {wf.difficulty}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-3">{wf.title}</h3>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                {wf.description}
              </p>
            </div>
            <button className="flex items-center justify-center gap-2 w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl transition-colors">
              <Download size={18} />
              تحميل الـ JSON
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Workflows;
