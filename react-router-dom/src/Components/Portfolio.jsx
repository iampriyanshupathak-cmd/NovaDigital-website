import React, { useState } from 'react'
import { ExternalLink, X, Filter } from 'lucide-react'

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const categories = ['All', 'Web App', 'Branding', 'Mobile App', 'UI/UX']

  const projects = [
    {
      id: 1,
      title: 'Kinetix AI Dashboard',
      category: 'Web App',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      client: 'Kinetix Labs Inc.',
      tech: ['React', 'Tailwind CSS', 'Recharts', 'Vite'],
      description: 'An enterprise grade AI analytics platform offering real-time data streaming, dynamic charting, and predictive metrics for global SaaS teams.',
    },
    {
      id: 2,
      title: 'Aura Architecture Brand',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      client: 'Aura Studio Munich',
      tech: ['Figma', 'Brand Identity', 'Typography', 'Print'],
      description: 'A comprehensive brand identity overhaul including typography scale, minimalist stationery, print catalogs, and digital guidelines.',
    },
    {
      id: 3,
      title: 'Veloce Mobile Banking',
      category: 'Mobile App',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
      client: 'Veloce Capital UK',
      tech: ['React Native', 'Node.js', 'Redux', 'Biometrics'],
      description: 'Next generation mobile application giving users seamless money transfers, multi-currency accounts, and automated savings goals.',
    },
    {
      id: 4,
      title: 'Nova E-Commerce Redesign',
      category: 'UI/UX',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80',
      client: 'Nova Fashion House',
      tech: ['Figma', 'UX Research', 'Design System'],
      description: 'Human-centric user experience strategy resulting in a 35% boost in checkout conversions and reduced cart abandonment rate.',
    },
    {
      id: 5,
      title: 'Orion Cloud Portal',
      category: 'Web App',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
      client: 'Orion Cloud Infrastructure',
      tech: ['React', 'React Router', 'Tailwind', 'REST API'],
      description: 'Cloud resource management console allowing developers to monitor clusters, manage server deployments, and track real-time logs.',
    },
    {
      id: 6,
      title: 'Lumina Smart Home System',
      category: 'Mobile App',
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
      client: 'Lumina Tech',
      tech: ['React Native', 'IoT Integration', 'UI Design'],
      description: 'Intuitive smart home control app enabling users to manage lighting, security cameras, temperature, and audio with low latency.',
    },
  ]

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <div className="space-y-16 py-12">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-400">Our Portfolio</h2>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Selected Works & Case Studies
          </h1>
          <p className="text-slate-300 text-base sm:text-lg">
            Explore our curated gallery of digital products, brand transformations, and web engineering achievements.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Project Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden cursor-pointer hover:border-slate-700 hover:shadow-2xl transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="inline-flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-sm shadow">
                    <span>View Project</span>
                    <ExternalLink className="h-4 w-4" />
                  </span>
                </div>
                <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-blue-300">
                  {project.category}
                </div>
              </div>
              <div className="p-6 space-y-2">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400 font-medium">Client: {project.client}</p>
                <p className="text-sm text-slate-400 line-clamp-2">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-video rounded-xl overflow-hidden">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <span className="text-xs text-slate-400 font-medium">Client: {selectedProject.client}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-white">{selectedProject.title}</h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {selectedProject.description}
              </p>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t, idx) => (
                    <span key={idx} className="bg-slate-800 text-slate-300 px-3 py-1 rounded-lg text-xs font-medium border border-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); alert(`Redirecting to live demo for ${selectedProject.title}`) }}
                  className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all"
                >
                  <span>Launch Live Project</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
