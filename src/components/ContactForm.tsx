import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch('https://formspree.io/f/mwvndavo', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div id="contact" className="glass p-8 md:p-12 rounded-3xl max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get in Touch</h2>
        <p className="text-slate-400">Have a project in mind? Let's discuss how we can help your brand grow.</p>
      </div>

      {status === 'success' ? (
        <div className="text-center py-12 space-y-4">
          <CheckCircle2 className="w-16 h-16 text-turquoise mx-auto" />
          <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
          <p className="text-slate-400">Thank you for reaching out. Our team will get back to you shortly.</p>
          <button 
            onClick={() => setStatus('idle')}
            className="btn-outline mt-6"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Full Name</label>
              <input 
                required
                name="name"
                type="text" 
                placeholder="John Doe"
                className="w-full bg-navy-800 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-turquoise transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Email Address</label>
              <input 
                required
                name="email"
                type="email" 
                placeholder="john@example.com"
                className="w-full bg-navy-800 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-turquoise transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Subject</label>
            <select 
              name="subject"
              className="w-full bg-navy-800 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-turquoise transition-all"
            >
              <option>OEM Inquiry</option>
              <option>ODM Inquiry</option>
              <option>Technical Support</option>
              <option>Other</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Message</label>
            <textarea 
              required
              name="message"
              rows={5}
              placeholder="Tell us about your requirements..."
              className="w-full bg-navy-800 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-turquoise transition-all resize-none"
            ></textarea>
          </div>

          {status === 'error' && (
            <div className="flex items-center gap-2 text-red-400 text-sm">
              <AlertCircle size={16} />
              <span>Something went wrong. Please try again later.</span>
            </div>
          )}

          <button 
            type="submit" 
            disabled={status === 'submitting'}
            className="w-full btn-primary flex items-center justify-center gap-2 py-4"
          >
            {status === 'submitting' ? (
              <div className="w-5 h-5 border-2 border-navy-900 border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Send size={18} /> Send Message
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
