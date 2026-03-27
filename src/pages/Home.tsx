import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Star, Clock, ShieldCheck, Zap, Printer, Phone } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop" 
            alt="Event Printing Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent font-medium text-sm mb-6 border border-accent/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Same-day printing available in Nairobi
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight mb-6">
              Premium Event Printing & <span className="text-accent">On-Site Secretariat</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              From grand international conferences to intimate weddings, we deliver high-quality banners, branding, and merchandise with unmatched speed and reliability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/quote" className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-accent/30 flex items-center justify-center gap-2">
                Get a Free Quote <ArrowRight size={20} />
              </Link>
              <a href="https://wa.me/254759880626" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Social Proof Bar */}
      <section className="bg-white py-8 border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Client" className="w-10 h-10 rounded-full border-2 border-white" referrerPolicy="no-referrer" />
                ))}
              </div>
              <div className="ml-4">
                <div className="flex text-accent">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-sm font-medium text-slate-600">Trusted by 100+ event planners</p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-8 opacity-60 grayscale">
              <span className="font-heading font-bold text-xl text-slate-800">Global Summits</span>
              <span className="font-heading font-bold text-xl text-slate-800">TechCon Kenya</span>
              <span className="font-heading font-bold text-xl text-slate-800">Elite Weddings</span>
              <span className="font-heading font-bold text-xl text-slate-800">Corporate Expo</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Overview */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary mb-6">Everything You Need for a Flawless Event</h2>
            <p className="text-lg text-slate-600">We provide end-to-end printing and branding solutions tailored to your specific event requirements.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Conference Branding", desc: "Directional signage, branded panels, badges, lanyards, and brochures.", img: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=800&auto=format&fit=crop" },
              { title: "Stage & Backdrop", desc: "Stage branding, podium wraps, and high-quality photo backdrops.", img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=800&auto=format&fit=crop" },
              { title: "Wedding & Parties", desc: "Elegant wedding cards, seating charts, welcome signs, and custom decor.", img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=800&auto=format&fit=crop" },
              { title: "Corporate Merch", desc: "Branded t-shirts, business cards, stickers, and promotional items.", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop" },
              { title: "Academic & Exhibitions", desc: "High-res academic posters, roll-ups, and complete poster stands.", img: "https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=800&auto=format&fit=crop" },
              { title: "On-Site Secretariat", desc: "Live support, registration desk setup, and instant printing on location.", img: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=800&auto=format&fit=crop" }
            ].map((service, idx) => (
              <Link to="/services" key={idx} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
                <div className="h-48 overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">{service.title}</h3>
                  <p className="text-slate-600 mb-4">{service.desc}</p>
                  <span className="text-accent font-semibold flex items-center gap-1 text-sm">
                    Learn more <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary mb-6">Why Event Planners Trust Astral Tech</h2>
              <p className="text-lg text-slate-600 mb-8">We understand that in the event industry, there are no second chances. That's why we prioritize speed, precision, and reliability above all else.</p>
              
              <div className="space-y-6">
                {[
                  { icon: <Zap className="text-accent" size={24} />, title: "Lightning Fast Turnaround", desc: "Urgent requests? We offer same-day and next-day printing for critical event needs." },
                  { icon: <Printer className="text-accent" size={24} />, title: "Uncompromising Quality", desc: "State-of-the-art printers ensuring vibrant colors and crisp details on every material." },
                  { icon: <ShieldCheck className="text-accent" size={24} />, title: "Reliable Delivery & Setup", desc: "We don't just print; we deliver and can assist with on-site setup for your peace of mind." },
                  { icon: <Clock className="text-accent" size={24} />, title: "24/7 Support During Events", desc: "Our on-site secretariat services mean we're there when you need us most." }
                ].map((feature, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-primary mb-1">{feature.title}</h4>
                      <p className="text-slate-600">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-accent rounded-3xl transform translate-x-4 translate-y-4 opacity-20"></div>
              <img 
                src="https://images.unsplash.com/photo-1561489396-888724a1543d?q=80&w=1000&auto=format&fit=crop" 
                alt="Printing Process" 
                className="rounded-3xl relative z-10 shadow-2xl object-cover h-[600px] w-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-slate-100">
                <div className="bg-green-100 text-green-600 p-3 rounded-full">
                  <CheckCircle2 size={32} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Projects Completed</p>
                  <p className="text-2xl font-bold text-primary">5,000+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Work / Portfolio Preview */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary mb-4">Recent Projects</h2>
              <p className="text-lg text-slate-600">A glimpse into some of the high-profile events we've had the pleasure of branding.</p>
            </div>
            <Link to="/portfolio" className="hidden md:inline-flex items-center gap-2 text-accent font-bold hover:text-accent-hover transition-colors">
              View All Projects <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Atlas Symposia Conference", img: "https://images.unsplash.com/photo-1558403194-611308249627?q=80&w=800&auto=format&fit=crop" },
              { title: "Global Tech Summit", img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop" },
              { title: "Sarah & David's Wedding", img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=800&auto=format&fit=crop" }
            ].map((project, idx) => (
              <div key={idx} className="group relative rounded-2xl overflow-hidden shadow-md">
                <img src={project.img} alt={project.title} className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 w-full p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                  <Link to="/portfolio" className="text-accent text-sm font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    View Details <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/portfolio" className="inline-flex items-center gap-2 text-accent font-bold hover:text-accent-hover transition-colors">
              View All Projects <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary mb-6">What Our Clients Say</h2>
            <p className="text-lg text-slate-600">Don't just take our word for it. Here's what event planners and clients have to say about our services.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { quote: "Astral Tech saved our conference. We had a last-minute venue change and needed all new directional signage within 24 hours. They delivered flawlessly.", name: "James K.", role: "Event Director", event: "TechCon Africa" },
              { quote: "The quality of our wedding invitations and welcome board was beyond our expectations. The team was so patient with our design changes. Highly recommended!", name: "Grace & Peter", role: "Bride & Groom", event: "Luxury Wedding" },
              { quote: "Having their on-site secretariat team at our symposium was a game-changer. They handled all the badge printing and last-minute document changes perfectly.", name: "Dr. Amina S.", role: "Lead Organizer", event: "Medical Symposium" }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 relative">
                <div className="text-accent mb-4">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <p className="text-slate-700 italic mb-6 relative z-10">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-primary">{testimonial.name}</h4>
                    <p className="text-sm text-slate-500">{testimonial.role} • {testimonial.event}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Process Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">How It Works</h2>
            <p className="text-lg text-slate-300">A seamless process designed to save you time and eliminate stress.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-700 -translate-y-1/2 z-0"></div>
            
            {[
              { step: "01", title: "Request a Quote", desc: "Tell us what you need, quantities, and your deadline. We'll respond within 1 hour." },
              { step: "02", title: "Design & Approval", desc: "Send your artwork or let our team design it. We'll send a digital proof for your approval." },
              { step: "03", title: "Print & Deliver", desc: "Once approved, we print with precision and deliver directly to your venue." }
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center bg-primary-light p-8 rounded-2xl border border-slate-700">
                <div className="w-16 h-16 rounded-full bg-accent text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-lg shadow-accent/30">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link to="/quote" className="inline-flex items-center gap-2 bg-white text-primary hover:bg-slate-100 px-8 py-4 rounded-lg font-bold text-lg transition-all">
              Start Your Project Now
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Strong CTA Banner */}
      <section className="py-24 bg-accent relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">Need Urgent Printing?</h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">Don't let last-minute changes ruin your event. We have dedicated slots for rush orders and emergency printing.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:+254759880626" className="bg-white text-accent hover:bg-slate-50 px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-xl flex items-center justify-center gap-2">
              <Phone size={20} /> Call +254 759 880 626
            </a>
            <Link to="/quote" className="bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-xl flex items-center justify-center gap-2">
              Request Rush Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
