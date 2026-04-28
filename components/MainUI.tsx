"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  FileText, 
  ShieldCheck, 
  Settings, 
  Search, 
  Bell, 
  User, 
  Upload, 
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Clock,
  Send,
  Loader2,
  Menu,
  X,
  ExternalLink
} from 'lucide-react';

/**
 * Types based on Data Schema provided
 */
interface ComplianceCase {
  id: string;
  user_id: string;
  status: 'Draft' | 'Analyzing' | 'Verified';
  case_type: 'FEMA' | 'Customs';
  summary: string;
  risk_score: number;
}

interface Document {
  id: string;
  case_id: string;
  storage_path: string;
  doc_type: 'Bill of Entry' | 'Invoice' | 'Shipping Bill';
  extracted_data: Record<string, any>;
}

interface Message {
  id: string;
  role: 'user' | 'agent';
  content: string;
  timestamp: Date;
  thought_process?: string;
}

const MainUI: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'chat' | 'docs'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [cases, setCases] = useState<ComplianceCase[]>([]);

  // Simulate initial data fetch
  useEffect(() => {
    // In production, these would be calls to /api/v1/cases/history
    setCases([
      {
        id: '1',
        user_id: 'u1',
        status: 'Verified',
        case_type: 'FEMA',
        summary: 'Inward Remittance - Form A2 Verification',
        risk_score: 15
      },
      {
        id: '2',
        user_id: 'u1',
        status: 'Analyzing',
        case_type: 'Customs',
        summary: 'HSN Classification for Solar Inverters',
        risk_score: 45
      }
    ]);
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isProcessing) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsProcessing(true);

    try {
      // API call to /api/v1/agent/query
      const response = await fetch('/api/v1/agent/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: inputMessage }),
      });
      
      // For demo/boilerplate, we simulate the agent response
      setTimeout(() => {
        const agentMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: 'agent',
          content: "Based on FEMA Circular No. 14, the remittance for software imports requires Form A2 and an IP declaration. I have cross-referenced this with your IEC code (1234567890). Would you like me to draft the compliance report?",
          thought_process: "Searching Pinecone for 'Software Import FEMA'... Found Circular 14. Checking user profile for IEC validation.",
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, agentMsg]);
        setIsProcessing(false);
      }, 1500);
    } catch (error) {
      console.error("Agent communication failed", error);
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden font-sans text-slate-900">
      {/* Sidebar Navigation */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 ease-in-out border-r border-slate-200 bg-white flex flex-col`}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-100">
          <div className="bg-blue-600 p-2 rounded-lg">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight text-blue-900">VideshFlow</span>}
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <NavItem 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
            icon={<LayoutDashboard size={20} />} 
            label="Compliance Hub" 
            collapsed={!isSidebarOpen} 
          />
          <NavItem 
            active={activeTab === 'chat'} 
            onClick={() => setActiveTab('chat')} 
            icon={<MessageSquare size={20} />} 
            label="Agentic Chat" 
            collapsed={!isSidebarOpen} 
          />
          <NavItem 
            active={activeTab === 'docs'} 
            onClick={() => setActiveTab('docs')} 
            icon={<FileText size={20} />} 
            label="Documents" 
            collapsed={!isSidebarOpen} 
          />
          <NavItem 
            active={false} 
            onClick={() => {}} 
            icon={<Settings size={20} />} 
            label="Settings" 
            collapsed={!isSidebarOpen} 
          />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-200 bg-white px-8 flex items-center justify-between">
          <div className="flex items-center bg-slate-100 px-3 py-1.5 rounded-full w-96">
            <Search className="text-slate-400 w-4 h-4 mr-2" />
            <input 
              type="text" 
              placeholder="Search circulars, cases, or laws..." 
              className="bg-transparent border-none text-sm focus:outline-none w-full"
            />
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <Bell className="text-slate-500 w-5 h-5 cursor-pointer" />
              <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full border-2 border-white"></span>
            </div>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-semibold">Export Manager</p>
                <p className="text-xs text-slate-500">IEC: 0514012981</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold">
                EM
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Viewport */}
        <section className="flex-1 overflow-y-auto p-8">
          {activeTab === 'dashboard' && (
            <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Compliance Dashboard</h1>
                  <p className="text-slate-500">Real-time status of your FEMA and Customs audits.</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors">
                  <Upload size={18} /> New Audit
                </button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <StatsCard title="Risk Score Index" value="Low" subValue="12.4 avg" status="success" />
                <StatsCard title="Active Inquiries" value="03" subValue="2 pending agent" status="warning" />
                <StatsCard title="Total Compliance" value="98%" subValue="+2% from Q3" status="success" />
              </div>

              {/* Case Table */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="p-5 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="font-bold">Recent Cases</h3>
                  <button className="text-blue-600 text-sm font-medium hover:underline">View all</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                      <tr>
                        <th className="px-6 py-4">Case ID</th>
                        <th className="px-6 py-4">Type</th>
                        <th className="px-6 py-4">Description</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {cases.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 font-medium text-blue-600">#{c.id.padStart(5, '0')}</td>
                          <td className="px-6 py-4">
                            <span className="px-2 py-1 bg-slate-100 rounded text-xs font-semibold">{c.case_type}</span>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600 truncate max-w-xs">{c.summary}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              {c.status === 'Verified' ? <CheckCircle2 className="text-green-500 w-4 h-4" /> : <Clock className="text-amber-500 w-4 h-4" />}
                              <span className="text-sm">{c.status}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-blue-600 cursor-pointer hover:underline text-sm font-medium">Review</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'chat' && (
            <div className="max-w-4xl mx-auto h-full flex flex-col">
              <div className="flex-1 overflow-y-auto mb-6 space-y-6 pr-4">
                {messages.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
                    <div className="bg-blue-50 p-6 rounded-full mb-4 text-blue-600">
                      <MessageSquare size={48} />
                    </div>
                    <h2 className="text-xl font-bold">VideshFlow Legal Assistant</h2>
                    <p className="max-w-xs mt-2 text-sm">Ask anything about Indian Customs Law, FEMA regulations, or your specific transactions.</p>
                  </div>
                )}
                
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-2xl px-5 py-4 ${
                      msg.role === 'user' 
                        ? 'bg-blue-600 text-white shadow-lg' 
                        : 'bg-white border border-slate-200 text-slate-800 shadow-sm'
                    }`}>
                      {msg.role === 'agent' && msg.thought_process && (
                        <div className="mb-2 text-[10px] font-mono uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-2">
                          AGENT_REASONING: {msg.thought_process}
                        </div>
                      )}
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                      <span className="text-[10px] mt-2 block opacity-50">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}
                
                {isProcessing && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-slate-200 rounded-2xl px-5 py-4 shadow-sm flex items-center gap-3">
                      <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                      <span className="text-sm text-slate-500 italic">Agent is analyzing legal circulars...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="relative">
                <input 
                  type="text" 
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask about Form A2, BOE verification, or RBI Master Circulars..." 
                  className="w-full bg-white border-2 border-slate-200 focus:border-blue-500 rounded-xl py-4 pl-6 pr-16 shadow-xl transition-all focus:outline-none"
                />
                <button 
                  type="submit" 
                  disabled={isProcessing}
                  className="absolute right-3 top-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white p-2.5 rounded-lg transition-colors"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          )}

          {activeTab === 'docs' && (
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-slate-900">Document Repository</h1>
                <div className="flex gap-4">
                  <button className="bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-slate-50 transition-colors">
                    Filter by Type
                  </button>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700 transition-colors">
                    <Upload size={16} /> Bulk Upload
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {['Bill of Entry', 'Shipping Bill', 'Commercial Invoice', 'Insurance Policy'].map((type, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-300 transition-all cursor-pointer group shadow-sm">
                    <div className="bg-blue-50 text-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <FileText size={24} />
                    </div>
                    <h3 className="font-bold text-slate-800">{type}</h3>
                    <p className="text-xs text-slate-500 mt-1">12 files updated recently</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs font-semibold text-blue-600">Manage</span>
                      <ChevronRight size={14} className="text-slate-400" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Document Feed */}
              <div className="mt-12">
                <h3 className="font-bold text-lg mb-4 text-slate-800">Processing Queue</h3>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white p-4 rounded-lg border border-slate-200 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded flex items-center justify-center">
                          <FileText size={20} />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">EXP-2024-IN-00{i}.pdf</p>
                          <p className="text-xs text-slate-500">Extracted metadata for FEMA compliance check...</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-xs font-bold text-slate-400 uppercase">Status</p>
                          <p className="text-xs text-amber-600 font-semibold">OCR Processing</p>
                        </div>
                        <ExternalLink size={16} className="text-slate-400 cursor-pointer" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

/**
 * Sub-components
 */

const NavItem = ({ icon, label, active, onClick, collapsed }: { 
  icon: React.ReactNode, 
  label: string, 
  active: boolean, 
  onClick: () => void,
  collapsed: boolean 
}) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
      active 
        ? 'bg-blue-50 text-blue-700 shadow-sm' 
        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
    }`}
  >
    {icon}
    {!collapsed && <span className="font-medium text-sm">{label}</span>}
  </button>
);

const StatsCard = ({ title, value, subValue, status }: { 
  title: string, 
  value: string, 
  subValue: string, 
  status: 'success' | 'warning' | 'danger' 
}) => {
  const statusColors = {
    success: 'text-green-600',
    warning: 'text-amber-600',
    danger: 'text-red-600'
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{title}</p>
      <div className="flex items-end justify-between">
        <h2 className="text-3xl font-bold text-slate-900">{value}</h2>
        <span className={`text-xs font-bold ${statusColors[status]}`}>{subValue}</span>
      </div>
    </div>
  );
};

export default MainUI;