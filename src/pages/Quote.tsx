import React, { useState } from "react";
import { Send, CheckCircle2, Clock, ShieldCheck } from "lucide-react";

export default function Quote() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="pt-32 pb-20 min-h-[80vh] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h1 className="text-3xl font-heading font-bold text-primary mb-4">Quote Request Received!</h1>
          <p className="text-slate-600 mb-8">
            Thank you for reaching out. Our team is reviewing your requirements and will get back to you within 1 hour with a detailed quote.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Left Info Panel */}
          <div className="lg:w-2/5 bg-primary text-white p-10 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-4">Get a Free Quote</h2>
              <p className="text-slate-300 mb-10">
                Fill out the form with your project details, and we'll provide a comprehensive quote tailored to your needs.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Clock className="text-accent shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold text-lg">Fast Response</h4>
                    <p className="text-slate-400 text-sm">We aim to respond to all inquiries within 1 hour during business hours.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <ShieldCheck className="text-accent shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold text-lg">No Hidden Fees</h4>
                    <p className="text-slate-400 text-sm">Our quotes are transparent. What you see is what you pay.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-slate-700">
              <p className="text-sm text-slate-400 mb-2">Need it urgently?</p>
              <a href="https://wa.me/254759880626" className="text-xl font-bold text-accent hover:text-white transition-colors">
                WhatsApp: +254 759 880 626
              </a>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:w-3/5 p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-700">Full Name *</label>
                  <input required type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-semibold text-slate-700">Company/Organization</label>
                  <input type="text" id="company" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="Optional" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-700">Email Address *</label>
                  <input required type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-semibold text-slate-700">Phone Number *</label>
                  <input required type="tel" id="phone" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="+254 700 000 000" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-semibold text-slate-700">Service Needed *</label>
                  <select required id="service" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all bg-white">
                    <option value="">Select a service...</option>
                    <option value="event-branding">Event & Conference Branding</option>
                    <option value="wedding">Wedding Printing</option>
                    <option value="corporate">Corporate Merch</option>
                    <option value="signage">Signage & Banners</option>
                    <option value="secretariat">On-site Secretariat</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="deadline" className="text-sm font-semibold text-slate-700">Project Deadline *</label>
                  <input required type="date" id="deadline" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="details" className="text-sm font-semibold text-slate-700">Project Details & Quantities *</label>
                <textarea required id="details" rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all resize-none" placeholder="Please describe what you need printed, sizes, quantities, etc."></textarea>
              </div>

              <button type="submit" className="w-full bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg">
                Submit Request <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
