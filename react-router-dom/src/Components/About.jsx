import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, Users, Award, ShieldCheck, ArrowRight, Globe, Code2, Share2 } from 'lucide-react'

export default function About() {
  const processSteps = [
    {
      step: '01',
      title: 'Discovery & Strategy',
      description: 'We analyze your market position, define key user personas, and engineer a roadmap for success.',
    },
    {
      step: '02',
      title: 'UI/UX Architecture',
      description: 'Wireframing interactive prototypes focused on intuitive usability, accessibility, and high conversion.',
    },
    {
      step: '03',
      title: 'Engineering & Craft',
      description: 'Developing resilient, high-speed web solutions using modern tech stacks like React, Vite, and Tailwind.',
    },
    {
      step: '04',
      title: 'Launch & Growth',
      description: 'Rigorous automated testing, seamless deployment, and continuous performance analytics.',
    },
  ]

  const team = [
    {
      name: 'Alexander Mueller',
      role: 'Creative Director & Founder',
      bio: 'Former lead UX architect with over 12 years of experience crafting award-winning products.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'Elena Rostova',
      role: 'Head of Engineering',
      bio: 'Full-stack software architect specializing in scalable micro-frontends and high-load web systems.',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'David Chen',
      role: 'Lead Brand Strategist',
      bio: 'Passionate about shaping brand stories that resonate deeply with international audiences.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
  ]

  return (
    <div className="space-y-24 py-12">
      {/* Page Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-400">About Mueller Agency</h2>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Driven by Passion, Defined by Performance
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Founded in 2016, Mueller is an independent digital design and technology studio. We partner with ambitious brands to create digital products that leave a lasting mark.
          </p>
        </div>
      </section>

      {/* Story & Image Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">We Build Digital Tools for Tomorrow's Leaders</h2>
            <p className="text-slate-400 leading-relaxed">
              We believe great work comes from deep collaboration, relentless curiosity, and unyielding attention to detail. Every pixel we render and line of code we write is crafted to deliver tangible business results.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Award-winning UI/UX design standards',
                'Blazing fast performance & SEO optimization',
                'Transparent communication and agile sprints',
                'Dedicated post-launch technical support',
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 text-slate-300">
                  <CheckCircle className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
              alt="Mueller Team Working"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our 4-Step Process */}
      <section className="bg-slate-900/60 border-y border-slate-800/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-400">Our Methodology</h2>
            <p className="text-3xl font-bold text-white">How We Turn Ideas Into Impact</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((p, i) => (
              <div key={i} className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4 relative">
                <div className="text-4xl font-extrabold text-blue-500/30">{p.step}</div>
                <h3 className="text-lg font-bold text-white">{p.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-400">Meet The Creators</h2>
          <p className="text-3xl font-bold text-white">The Minds Behind Mueller</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden group hover:border-slate-700 transition-all">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider">{member.role}</p>
                <p className="text-sm text-slate-400">{member.bio}</p>
                <div className="flex space-x-3 pt-2">
                  <a href="#" aria-label="Website" className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-blue-600 transition-colors">
                    <Globe className="h-4 w-4" />
                  </a>
                  <a href="#" aria-label="Code" className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-blue-600 transition-colors">
                    <Code2 className="h-4 w-4" />
                  </a>
                  <a href="#" aria-label="Share" className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-blue-600 transition-colors">
                    <Share2 className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-3xl font-bold text-white">Want to join our creative team?</h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm sm:text-base">
            We are always on the lookout for talented designers, developers, and strategists.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-all"
          >
            <span>Explore Open Roles</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
