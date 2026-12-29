import React, { useState } from 'react';
import { CheckCircle2, Compass, Eye, Mail, Send, Shield, Target } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete all fields before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Hero */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center">
          <p className="text-xs font-semibold text-[#0284C7] mb-2">About MoneyWise</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#142B4A] leading-tight">
            Empowering the Next Generation Through Financial Education.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            MoneyWise exists to make practical personal finance and Indian tax literacy simple, engaging, and accessible to every school student, college learner, and young professional — free of confusing jargon and intimidating spreadsheets.
          </p>
        </div>
        <div className="lg:col-span-6 bg-[#F8FAFC] border-t lg:border-t-0 lg:border-l border-slate-200">
          <SafeImage
            src="/src/assets/images/about_youth_mission_1798532153448.jpg"
            alt="Young Indian students collaborating around study tables with laptops, notebooks, and financial charts"
            className="w-full h-full object-cover min-h-[260px]"
            fallbackLabel="Empowering youth with financial literacy"
          />
        </div>
      </div>

      {/* Mission, Vision, Objectives */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <Target className="w-6 h-6 text-[#10B981] mb-3" />
          <h2 className="text-lg font-bold text-[#142B4A]">Our Mission</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Break down budgeting, saving, banking, investing, and Indian income tax rules into bite-sized lessons and hands-on tools anyone aged 15–28 can apply immediately.
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <Eye className="w-6 h-6 text-[#0284C7] mb-3" />
          <h2 className="text-lg font-bold text-[#142B4A]">Our Vision</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            A financially confident India where young people graduate knowing how to budget their first stipend, avoid debt traps, spot digital scams, and file their own taxes cleanly.
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <Compass className="w-6 h-6 text-[#142B4A] mb-3" />
          <h2 className="text-lg font-bold text-[#142B4A]">Platform Objectives</h2>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>• Ground every example in realistic Indian Rupees (₹).</li>
            <li>• Pair clear explanations with interactive calculators.</li>
            <li>• Keep tax education aligned with verified FY rules.</li>
            <li>• Never push risky tips or ask for sensitive credentials.</li>
          </ul>
        </div>
      </div>

      {/* Contact Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-semibold text-[#059669]">Get in Touch</p>
          <h2 className="text-2xl font-bold text-[#142B4A]">Have a suggestion or topic request?</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Let us know which financial concept, student scenario, or calculator you would like explained next.
          </p>
          <div className="flex items-center gap-2.5 text-sm text-slate-700 pt-2">
            <Mail className="w-4 h-4 text-[#0284C7]" />
            <span>hello@moneywise-learn.in</span>
          </div>
          <div className="flex items-start gap-2.5 p-4 rounded-xl bg-[#F0FDF4] border border-emerald-200/70 text-xs text-emerald-900">
            <Shield className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
            <p>Please do not share personal bank details, PAN numbers, passwords, or OTPs in feedback messages.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
          {sent ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#10B981] mx-auto" />
              <h3 className="text-lg font-bold text-[#142B4A]">Thank you for reaching out!</h3>
              <p className="text-sm text-slate-600">
                Your note has been recorded locally for this preview session.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-2 px-4 py-2 rounded-lg bg-slate-100 text-xs font-semibold text-[#142B4A]"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-600 mb-1">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Rohan Verma"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-msg" className="block text-xs font-semibold text-slate-600 mb-1">Message</label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share feedback or suggest a finance topic..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                />
              </div>
              {error && <p className="text-xs font-medium text-red-600">{error}</p>}
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#142B4A] hover:bg-[#1f3d66] text-white text-sm font-semibold transition-colors"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
