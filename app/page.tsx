import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ShieldCheck, 
  FileText, 
  Zap, 
  BookOpen, 
  ArrowRight, 
  CheckCircle2, 
  BarChart3, 
  Scale 
} from 'lucide-react';

/**
 * VideshFlow Landing Page
 * Next.js 15 App Router - Production Grade
 */

export const metadata = {
  title: 'VideshFlow | AI-Powered FEMA & Customs Compliance',
  description: 'Automate Indian cross-border trade compliance using agentic AI, legal knowledge bases, and intelligent document processing.',
};

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 selection:bg-indigo-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">VideshFlow</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
              <Link href="#features" className="hover:text-indigo-600 transition-colors">Platform</Link>
              <Link href="#solutions" className="hover:text-indigo-600 transition-colors">Solutions</Link>
              <Link href="#compliance" className="hover:text-indigo-600 transition-colors">Legal Database</Link>
              <Link href="/login" className="px-4 py-2 text-slate-900 hover:text-indigo-600 transition-colors">Sign In</Link>
              <Link 
                href="/dashboard" 
                className="px-5 py-2.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all shadow-sm shadow-indigo-200"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-medium mb-6 animate-fade-in">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                Agentic Compliance for Indian Trade
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
                Master Cross-Border <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                  Compliance Flow
                </span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                VideshFlow uses Agentic Reasoning to automate FEMA regulations, Customs Law analysis, and RBI compliance workflows. Turn legal complexity into a streamlined audit trail.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link 
                  href="/dashboard" 
                  className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-xl font-semibold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2"
                >
                  Launch Audit Assistant <ArrowRight className="h-5 w-5" />
                </Link>
                <Link 
                  href="#demo" 
                  className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                >
                  View Interactive Demo
                </Link>
              </div>
            </div>

            {/* Dashboard Mockup */}
            <div className="mt-20 relative mx-auto max-w-5xl">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-2 shadow-2xl">
                <div className="rounded-xl border border-slate-200 bg-white overflow-hidden aspect-[16/9] relative">
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-50">
                    <div className="grid grid-cols-12 gap-4 w-full h-full p-6">
                      <div className="col-span-3 space-y-4">
                        <div className="h-8 w-3/4 bg-slate-100 rounded animate-pulse"></div>
                        <div className="space-y-2">
                          {[1, 2, 3, 4].map(i => <div key={i} className="h-4 w-full bg-slate-50 rounded"></div>)}
                        </div>
                      </div>
                      <div className="col-span-9 bg-white border border-slate-100 rounded-lg p-4 shadow-sm flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                          <div className="h-6 w-1/3 bg-slate-100 rounded"></div>
                          <div className="h-6 w-20 bg-green-50 rounded-full"></div>
                        </div>
                        <div className="flex-grow space-y-4">
                          <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center border border-dashed border-slate-200">
                             <span className="text-slate-400 text-sm font-medium">Agent Reasoning: Analyzing Shipping Bill #SB829...</span>
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="h-20 bg-indigo-50/30 rounded-lg"></div>
                            <div className="h-20 bg-violet-50/30 rounded-lg"></div>
                            <div className="h-20 bg-emerald-50/30 rounded-lg"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Background Glow */}
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-50 -z-10"></div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-violet-100 rounded-full blur-3xl opacity-50 -z-10"></div>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section id="features" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Engineered for Global Trade</h2>
              <p className="text-slate-600 max-w-2xl">VideshFlow integrates deep legal expertise with multi-step agentic workflows to manage every touchpoint of cross-border transactions.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard 
                icon={<Zap className="h-6 w-6 text-indigo-600" />}
                title="Agentic Reasoning"
                description="LangGraph-driven agents that reason through FEMA circulars and Customs notifications just like a legal consultant."
              />
              <FeatureCard 
                icon={<BookOpen className="h-6 w-6 text-indigo-600" />}
                title="Live Legal Vector DB"
                description="Real-time access to Indian Govt Gazettes, RBI master directions, and SEZ rules via Pinecone semantic search."
              />
              <FeatureCard 
                icon={<FileText className="h-6 w-6 text-indigo-600" />}
                title="Document OCR Engine"
                description="High-fidelity extraction of data from Bills of Entry, Invoices, and Shipping Bills with automated cross-verification."
              />
              <FeatureCard 
                icon={<BarChart3 className="h-6 w-6 text-indigo-600" />}
                title="Risk Orchestration"
                description="Automated risk scoring based on transaction history, IEC code status, and compliance documentation health."
              />
            </div>
          </div>
        </section>

        {/* Compliance Section */}
        <section id="compliance" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:flex items-center gap-16">
              <div className="lg:w-1/2 mb-12 lg:mb-0">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-6">
                  FEMA & Customs Expert
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  Stay Compliant with <br />Ever-Changing Regulations
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="mt-1 flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Real-time Circular Updates</h4>
                      <p className="text-slate-600">Our agents monitor Indian government portals 24/7 to update the knowledge base with new circulars.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1 flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Self-Correcting Logic</h4>
                      <p className="text-slate-600">The agentic engine verifies its own reasoning against statutory frameworks to minimize legal hallucination.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1 flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Audit-Ready Logs</h4>
                      <p className="text-slate-600">Every AI interaction generates a detailed 'thought process' log, suitable for presentation to auditors or banks.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:w-1/2">
                <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
                   <div className="relative z-10">
                     <div className="flex items-center gap-3 mb-8">
                        <Scale className="h-8 w-8 text-indigo-400" />
                        <span className="text-lg font-bold">VideshFlow Agent Session</span>
                     </div>
                     <div className="space-y-4 font-mono text-sm">
                        <div className="text-slate-400">&gt; Query: "Check compliance for export to UAE under Notification 12/2023"</div>
                        <div className="text-indigo-400"># Thinking...</div>
                        <div className="text-emerald-400">✓ Retrieved Customs Notification 12/2023-Customs</div>
                        <div className="text-emerald-400">✓ Cross-referencing Foreign Trade Policy (2023) Section 4.01</div>
                        <div className="pl-4 border-l border-slate-700 py-2 text-slate-300 italic">
                          "Transaction falls under free trade agreement. Documentation required: COO (Form A), Invoice, and BRC."
                        </div>
                        <div className="text-slate-400">&gt; Risk Score: 2.1 (Low)</div>
                     </div>
                   </div>
                   <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-indigo-500/10 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-indigo-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              Ready to automate your <br />compliance operations?
            </h2>
            <p className="text-indigo-100 text-lg mb-12 max-w-2xl mx-auto">
              Join leading Indian exporters and importers using VideshFlow to reduce manual compliance overhead by 80%.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                href="/dashboard" 
                className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all"
              >
                Start Free Trial
              </Link>
              <button className="px-8 py-4 bg-indigo-500 text-white border border-indigo-400 rounded-xl font-bold text-lg hover:bg-indigo-400 transition-all">
                Contact Sales
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 text-slate-400 text-sm">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <ShieldCheck className="h-6 w-6 text-indigo-500" />
                <span className="text-xl font-bold text-white">VideshFlow</span>
              </div>
              <p className="max-w-xs leading-relaxed">
                The intelligent operating system for Indian cross-border trade compliance. Built for the modern exporter.
              </p>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Platform</h5>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-indigo-400">Agentic Engine</Link></li>
                <li><Link href="#" className="hover:text-indigo-400">Compliance Dashboard</Link></li>
                <li><Link href="#" className="hover:text-indigo-400">Knowledge Base</Link></li>
                <li><Link href="#" className="hover:text-indigo-400">API Access</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Legal</h5>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-indigo-400">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-indigo-400">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-indigo-400">Security</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Company</h5>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-indigo-400">About Us</Link></li>
                <li><Link href="#" className="hover:text-indigo-400">Contact</Link></li>
                <li><Link href="#" className="hover:text-indigo-400">Careers</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} VideshFlow Technologies. Built for FEMA/Customs compliance.</p>
            <div className="flex gap-6">
              <div className="h-5 w-5 bg-slate-800 rounded-full"></div>
              <div className="h-5 w-5 bg-slate-800 rounded-full"></div>
              <div className="h-5 w-5 bg-slate-800 rounded-full"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-5 bg-indigo-50 w-12 h-12 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
}