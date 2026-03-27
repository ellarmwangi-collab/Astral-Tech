import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "event-branding",
      title: "Event & Conference Branding",
      description: "Complete visual solutions for international conferences, summits, and corporate events.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1000&auto=format&fit=crop",
      items: [
        "Directional signage for venues",
        "Branded panels and sponsor boards",
        "Conference badges and lanyards",
        "Brochures and speaker materials",
        "Roll-up posters for registration areas",
        "Conference photo backdrops"
      ]
    },
    {
      id: "stage-setup",
      title: "Stage Setup & Branding",
      description: "Make your keynote speakers stand out with professional stage branding.",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1000&auto=format&fit=crop",
      items: [
        "Custom stage backdrops",
        "Branded podium wraps",
        "Stage skirting and floor graphics",
        "Breakout session signage",
        "Digital display surrounds"
      ]
    },
    {
      id: "wedding-printing",
      title: "Wedding & Social Events",
      description: "Elegant, personalized printing to make your special day truly memorable.",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1000&auto=format&fit=crop",
      items: [
        "Premium wedding invitations",
        "Welcome boards and seating charts",
        "Table numbers and place cards",
        "Custom menus and programs",
        "Thank you cards",
        "Photo booth props and frames"
      ]
    },
    {
      id: "corporate-merch",
      title: "Corporate Printing & Merch",
      description: "High-quality branded materials for your business and promotional needs.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop",
      items: [
        "Premium business cards",
        "Branded t-shirts and apparel",
        "Custom stickers and labels",
        "Corporate gifting items",
        "Company profiles and reports",
        "Flyers and promotional materials"
      ]
    },
    {
      id: "academic",
      title: "Academic & Exhibitions",
      description: "Professional presentation materials for researchers and exhibitors.",
      image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=1000&auto=format&fit=crop",
      items: [
        "High-resolution academic posters",
        "Poster stands and display boards",
        "Exhibition booth graphics",
        "Handouts and summary sheets",
        "Name tags and desk plates"
      ]
    },
    {
      id: "secretariat",
      title: "On-Site Secretariat",
      description: "Live support and instant printing services right at your event venue.",
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=1000&auto=format&fit=crop",
      items: [
        "Registration desk setup",
        "On-demand badge printing",
        "Last-minute document printing",
        "Certificate generation and printing",
        "Dedicated support staff"
      ]
    }
  ];

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="bg-primary text-white py-20 mb-16">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Our Services</h1>
          <p className="text-xl text-slate-300">
            Comprehensive printing and branding solutions tailored for events of all sizes. 
            From design to delivery, we handle it all.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-24">
          {services.map((service, index) => (
            <div key={service.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              <div className="lg:w-1/2 w-full">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-60"></div>
                </div>
              </div>
              
              <div className="lg:w-1/2 w-full">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">{service.title}</h2>
                <p className="text-lg text-slate-600 mb-8">{service.description}</p>
                
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="text-accent shrink-0 mt-0.5" size={20} />
                      <span className="text-slate-700 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <Link 
                  to={`/quote?service=${service.id}`} 
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white px-6 py-3 rounded-lg font-bold transition-colors"
                >
                  Request Quote for this <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-24 bg-slate-100 rounded-3xl p-8 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">Don't see what you need?</h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            We offer custom printing solutions for unique requirements. Contact us to discuss your specific project.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-lg font-bold text-lg transition-all">
              Contact Us
            </Link>
            <Link to="/quote" className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg">
              Get a Custom Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
