import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Portfolio() {
  const [filter, setFilter] = useState("all");

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "corporate", label: "Corporate & Conferences" },
    { id: "wedding", label: "Weddings" },
    { id: "merch", label: "Merchandise" }
  ];

  const projects = [
    {
      id: 0,
      title: "Atlas Symposia Conference",
      category: "corporate",
      client: "Atlas Symposia",
      image: "https://images.unsplash.com/photo-1558403194-611308249627?q=80&w=800&auto=format&fit=crop",
      description: "Complete conference branding, including stage backdrops, directional signage, and premium attendee badges."
    },
    {
      id: 1,
      title: "Global Tech Summit 2025",
      category: "corporate",
      client: "Tech Innovators Inc.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
      description: "Complete venue branding including 50+ directional signs, main stage backdrop, and 2000+ attendee badges."
    },
    {
      id: 2,
      title: "Sarah & David's Wedding",
      category: "wedding",
      client: "Private Client",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=800&auto=format&fit=crop",
      description: "Gold-foiled invitations, acrylic welcome sign, and custom printed menus for a 300-guest luxury wedding."
    },
    {
      id: 3,
      title: "Annual Medical Symposium",
      category: "corporate",
      client: "Kenya Medical Assoc.",
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=800&auto=format&fit=crop",
      description: "On-site secretariat setup, 100+ academic poster prints, and registration desk branding."
    },
    {
      id: 4,
      title: "Startup Launch Merch",
      category: "merch",
      client: "FinTech Africa",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
      description: "500 branded premium t-shirts, custom die-cut stickers, and embossed notebooks."
    },
    {
      id: 5,
      title: "Real Estate Expo",
      category: "corporate",
      client: "Property Group",
      image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=800&auto=format&fit=crop",
      description: "10x10ft exhibition booth graphics, multiple roll-up banners, and premium glossy brochures."
    },
    {
      id: 6,
      title: "Rustic Outdoor Wedding",
      category: "wedding",
      client: "Private Client",
      image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800&auto=format&fit=crop",
      description: "Kraft paper invitations, wooden directional signage, and custom printed favor tags."
    }
  ];

  const filteredProjects = filter === "all" ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="bg-primary text-white py-20 mb-12">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Our Portfolio</h1>
          <p className="text-xl text-slate-300">
            Visual proof of our commitment to quality. Explore some of our recent printing and branding projects.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={cn(
                "px-6 py-2 rounded-full font-medium transition-all",
                filter === cat.id 
                  ? "bg-accent text-white shadow-md" 
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map(project => (
            <div key={project.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider">
                  {project.category}
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <p className="text-sm text-accent font-semibold mb-2">{project.client}</p>
                <h3 className="text-xl font-bold text-primary mb-3">{project.title}</h3>
                <p className="text-slate-600 mb-4 flex-grow">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-heading font-bold text-primary mb-6">Impressed by our work?</h3>
          <Link to="/quote" className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg transform hover:scale-105">
            Let's Start Your Project <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
