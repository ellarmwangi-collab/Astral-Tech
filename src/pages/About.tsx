import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Users, Target, Award } from "lucide-react";

export default function About() {
  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="bg-primary text-white py-20 mb-16">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">About Astral Tech</h1>
          <p className="text-xl text-slate-300">
            We are Nairobi's premier event printing and on-site secretariat service provider, dedicated to making your events flawless.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        {/* Story Section */}
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">Our Story</h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Founded with a vision to revolutionize the event printing industry in Kenya, Astral Tech started as a small operation catering to local businesses. We quickly realized that event planners and organizers faced a common challenge: finding reliable, high-quality printing services that could meet tight deadlines.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Today, we have grown into a full-scale printing and branding powerhouse. From international summits to intimate weddings, we provide end-to-end solutions that ensure your brand and message are presented perfectly.
            </p>
            <div className="flex gap-4">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex-1">
                <h4 className="text-3xl font-bold text-accent mb-2">5+</h4>
                <p className="text-sm text-slate-600 font-medium">Years Experience</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex-1">
                <h4 className="text-3xl font-bold text-accent mb-2">5k+</h4>
                <p className="text-sm text-slate-600 font-medium">Projects Delivered</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="absolute inset-0 bg-accent rounded-3xl transform translate-x-4 translate-y-4 opacity-20"></div>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop" 
              alt="Our Team" 
              className="rounded-3xl relative z-10 shadow-2xl object-cover h-[500px] w-full"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-6">
              <Target size={28} />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
            <p className="text-slate-600">
              To provide exceptional, fast, and reliable printing and branding solutions that elevate every event, ensuring our clients' visions are brought to life with precision.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-6">
              <Users size={28} />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
            <p className="text-slate-600">
              To be the leading and most trusted event printing partner in East Africa, known for our innovation, quality, and unparalleled customer service.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-6">
              <Award size={28} />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">Core Values</h3>
            <ul className="space-y-2 text-slate-600">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> Uncompromising Quality</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> Speed & Reliability</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> Customer First</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> Innovation</li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-primary rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Ready to work with the best?</h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Let us handle the printing so you can focus on running a successful event.
            </p>
            <Link to="/quote" className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-xl transform hover:scale-105">
              Get a Free Quote <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
