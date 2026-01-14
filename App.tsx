
import React, { useState, useEffect } from 'react';
import { PathCategory, CareerNode, AIPivotResponse } from './types';
import { CAREER_NODES } from './constants';
import { getCareerPivotAdvice } from './services/geminiService';
import { 
  Briefcase, 
  Target, 
  Cpu, 
  BarChart3, 
  Users, 
  ArrowRight, 
  ChevronRight,
  Sparkles,
  Loader2,
  CheckCircle2,
  Bookmark
} from 'lucide-react';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<PathCategory | 'All'>('All');
  const [selectedNode, setSelectedNode] = useState<CareerNode | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<AIPivotResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const filteredNodes = selectedCategory === 'All' 
    ? CAREER_NODES 
    : CAREER_NODES.filter(node => node.category === selectedCategory);

  const handleNodeClick = (node: CareerNode) => {
    setSelectedNode(node);
    setAiAnalysis(null);
  };

  const getAiInsights = async () => {
    if (!selectedNode) return;
    setLoading(true);
    try {
      const advice = await getCareerPivotAdvice(
        'Senior Business Analyst',
        selectedNode.title,
        selectedNode.skills
      );
      setAiAnalysis(advice);
    } catch (error) {
      console.error("AI Insight Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <BarChart3 className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-700">
              BA Horizon
            </h1>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
            <a href="#" className="text-blue-600">Roadmap</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Skills Matrix</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Resources</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="bg-slate-100 p-2 rounded-full hover:bg-slate-200 transition-colors">
              <Bookmark className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Intro Section */}
        <section className="mb-12">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Where will your expertise take you?
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              As a Senior Business Analyst, you've mastered the art of requirements and stakeholder management. Now, choose your specialization and let AI help you map the transition.
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar: Categories */}
          <div className="lg:col-span-3 space-y-2">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Career Tracks
            </h3>
            <button
              onClick={() => setSelectedCategory('All')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                selectedCategory === 'All' 
                ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' 
                : 'hover:bg-white text-slate-600'
              }`}
            >
              <Briefcase className="w-5 h-5" />
              <span className="font-medium">All Pathways</span>
            </button>
            {Object.values(PathCategory).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  selectedCategory === cat 
                  ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' 
                  : 'hover:bg-white text-slate-600'
                }`}
              >
                {cat === PathCategory.MANAGEMENT && <Users className="w-5 h-5" />}
                {cat === PathCategory.PRODUCT && <Target className="w-5 h-5" />}
                {cat === PathCategory.TECHNICAL && <Cpu className="w-5 h-5" />}
                {cat === PathCategory.DOMAIN && <BarChart3 className="w-5 h-5" />}
                {cat === PathCategory.CONSULTING && <Briefcase className="w-5 h-5" />}
                <span className="font-medium">{cat}</span>
              </button>
            ))}
          </div>

          {/* Main Content: Path Cards */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredNodes.map((node) => (
                <div
                  key={node.id}
                  onClick={() => handleNodeClick(node)}
                  className={`cursor-pointer group relative bg-white p-6 rounded-2xl border-2 transition-all hover:shadow-lg ${
                    selectedNode?.id === node.id ? 'border-blue-500 ring-4 ring-blue-50' : 'border-slate-100 hover:border-slate-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                      node.category === PathCategory.MANAGEMENT ? 'bg-purple-100 text-purple-700' :
                      node.category === PathCategory.PRODUCT ? 'bg-orange-100 text-orange-700' :
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      {node.category}
                    </span>
                    <span className="text-slate-400 font-medium text-sm">{node.level}</span>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {node.title}
                  </h4>
                  <p className="mt-2 text-slate-600 text-sm line-clamp-2">
                    {node.description}
                  </p>
                  <div className="mt-4 flex items-center text-sm font-semibold text-slate-800">
                    <ArrowRight className="w-4 h-4 mr-2 text-blue-500" />
                    {node.salaryEstimate}
                  </div>
                </div>
              ))}
            </div>

            {/* Drill Down Section */}
            {selectedNode && (
              <div className="mt-12 bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-8 md:p-12">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                      <h3 className="text-3xl font-black text-slate-900 mb-2">{selectedNode.title}</h3>
                      <p className="text-lg text-slate-500 max-w-2xl">{selectedNode.description}</p>
                    </div>
                    <button 
                      onClick={getAiInsights}
                      disabled={loading}
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-200 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                    >
                      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                      Generate AI Pivot Plan
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Hard/Soft Skills */}
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">
                        <Target className="w-4 h-4" /> Required Mastery
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedNode.skills.map((skill, idx) => (
                          <div key={idx} className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-2 rounded-lg text-slate-700 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            {skill}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* AI Insights Display */}
                    <div className="relative">
                      {!aiAnalysis && !loading && (
                        <div className="h-full flex flex-col items-center justify-center p-8 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 text-center">
                          <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                            <Sparkles className="w-8 h-8 text-blue-500" />
                          </div>
                          <h5 className="font-bold text-slate-800">No Analysis Yet</h5>
                          <p className="text-sm text-slate-500 mt-2">Click the button above to generate a custom transition guide using Gemini AI.</p>
                        </div>
                      )}

                      {loading && (
                        <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
                          <p className="font-medium text-slate-600">Architecting your career path...</p>
                        </div>
                      )}

                      {aiAnalysis && (
                        <div className="space-y-8 animate-in zoom-in-95 duration-300">
                          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                            <h5 className="font-bold text-blue-900 mb-2">The Rationale</h5>
                            <p className="text-blue-800 text-sm leading-relaxed">{aiAnalysis.rationale}</p>
                          </div>

                          <div className="grid grid-cols-1 gap-6">
                            <div>
                              <h5 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                                <ChevronRight className="w-4 h-4 text-blue-500" /> 
                                Immediate Action Plan
                              </h5>
                              <ul className="space-y-3">
                                {aiAnalysis.actionPlan.map((item, idx) => (
                                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                                    <span className="bg-blue-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">
                                      {idx + 1}
                                    </span>
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                                <h5 className="font-bold text-slate-800 text-xs uppercase mb-3 text-red-500">Skill Gaps</h5>
                                <ul className="space-y-2">
                                  {aiAnalysis.skillGaps.map((gap, idx) => (
                                    <li key={idx} className="text-xs text-slate-600 font-medium">• {gap}</li>
                                  ))}
                                </ul>
                              </div>
                              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                                <h5 className="font-bold text-slate-800 text-xs uppercase mb-3 text-emerald-500">Certifications</h5>
                                <ul className="space-y-2">
                                  {aiAnalysis.suggestedCertifications.map((cert, idx) => (
                                    <li key={idx} className="text-xs text-slate-600 font-medium">• {cert}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-24 border-t border-slate-200 bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            © 2024 BA Horizon Career Intelligence. Powered by Gemini 3.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
