import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Layout, Code2, Palette, Megaphone, Server, Shield, ArrowRight, ChevronDown, ChevronUp, Check } from 'lucide-react'

export default function Services() {
  const [openFaq, setOpenFaq] = useState(0)

  const detailedServices = [
    {
      icon: <Layout className="h-8 w-8 text-blue-400" />,
      title: 'UI/UX & Product Design',
      desc: 'Intuitive interface design, user research, wireframing, interactive prototyping, and comprehensive design systems built in Figma.',
      features: ['User Persona Mapping', 'Design Systems', 'Mobile App UX', 'Usability Testing'],
    },
    {
      icon: <Code2 className="h-8 w-8 text-emerald-400" />,
      title: 'Full-Stack Web Development',
      desc: 'Custom React, Vite, and Next.js web applications with lightning-fast load speeds, accessible HTML markup, and clean codebases.',
      features: ['React & Tailwind CSS', 'API Integration', 'Performance Optimization', 'Headless CMS'],
    },
    {
      icon: <Palette className="h-8 w-8 text-purple-400" />,
      title: 'Brand Identity & Strategy',
      desc: 'Crafting powerful visual identities, logo marks, typography guidelines, brand collateral, and brand messaging blueprints.',
      features: ['Logo Guidelines', 'Brand Messaging', 'Color Systems', 'Marketing Collateral'],
    },
    {
      icon: <Server className="h-8 w-8 text-amber-400" />,
      title: 'Cloud Infrastructure & DevOps',
      desc: 'Secure cloud deployment, microservice setup, automated CI/CD pipelines, and high-availability database management.',
      features: ['Vercel & AWS Deployments', 'CI/CD Pipelines', 'Security Hardening', 'Database Optimization'],
    },
    {
      icon: <Megaphone className="h-8 w-8 text-pink-400" />,
      title: 'SEO & Growth Analytics',
      desc: 'Technical SEO audits, search engine ranking optimization, conversion funnel analysis, and data-driven marketing campaigns.',
      features: ['Technical SEO Audits', 'Conversion Rate Optimization', 'Google Analytics 4', 'Content Strategy'],
    },
    {
      icon: <Shield className="h-8 w-8 text-indigo-400" />,
      title: 'Maintenance & Support',
      desc: 'Dedicated round-the-clock technical support, bug fixing, dependency updates, and continuous performance monitoring.',
      features: ['24/7 Monitoring', 'Security Patches', 'Speed Audits', 'SLA Guarantees'],
    },
  ]

  const pricingPlans = [
    {
      name: 'Starter Sprint',
      price: '$2,900',
      period: 'one-time',
      desc: 'Ideal for startups needing a high-converting landing page or MVP design.',
      features: ['Custom 1-3 Page Website', 'Responsive React Layout', 'Basic SEO Setup', '2 Weeks Delivery'],
      featured: false,
    },
    {
      name: 'Growth Scale',
      price: '$5,900',
      period: 'per project',
      desc: 'Full digital transformation for established businesses wanting elite design.',
      features: ['Full Custom Design System', 'Multi-Page React App', 'CMS Integration', 'Advanced SEO & Speed', 'Priority 30-Day Support'],
      featured: true,
    },
    {
      name: 'Dedicated Team',
      price: '$8,500',
      period: 'monthly',
      desc: 'Dedicated senior engineers and UI/UX designers integrated into your team.',
      features: ['Dedicated Product Lead', 'Unlimited Design Requests', 'Full-stack Engineering', 'Daily Slack Comm', 'Flexible Cancellation'],
      featured: false,
    },
  ]

  const faqs = [
    {
      q: 'How long does a typical project take?',
      a: 'Small landing pages or brand sprints take 1-2 weeks. Larger web applications with custom APIs usually take 4-8 weeks from kickoff to launch.',
    },
    {
      q: 'What technologies do you use?',
      a: 'We specialize in React, JavaScript, Vite, React Router DOM, Tailwind CSS, Node.js, and modern headless CMS platforms.',
    },
    {
      q: 'Do you offer ongoing maintenance after launch?',
      a: 'Yes, we provide flexible monthly support plans covering security updates, server monitoring, feature additions, and speed tuning.',
    },
    {
      q: 'How do we get started?',
      a: 'Simply fill out our contact form or reach out via email. We will schedule a 30-minute discovery call to discuss your goals and provide a proposal.',
    },
  ]

  return (
    <div className="space-y-24 py-12">
      {/* Services Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-400">Our Services</h2>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            High-Impact Capabilities for Digital Growth
          </h1>
          <p className="text-slate-300 text-base sm:text-lg">
            We offer end-to-end digital services designed to turn complex business challenges into seamless web experiences.
          </p>
        </div>
      </section>

      {/* Detailed Services Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {detailedServices.map((service, index) => (
            <div key={index} className="rounded-2xl bg-slate-900 border border-slate-800 p-8 space-y-6 hover:border-slate-700 transition-all">
              <div className="p-3.5 bg-slate-800/70 rounded-xl w-max">{service.icon}</div>
              <h3 className="text-xl font-bold text-white">{service.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{service.desc}</p>
              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                {service.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-center space-x-2 text-xs text-slate-300">
                    <Check className="h-3.5 w-3.5 text-blue-400 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing / Packages */}
      <section className="bg-slate-900/50 border-y border-slate-800/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-400">Transparent Pricing</h2>
            <p className="text-3xl font-bold text-white">Investment Plans Designed for Your Needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, i) => (
              <div
                key={i}
                className={`rounded-2xl p-8 space-y-6 relative flex flex-col justify-between ${
                  plan.featured
                    ? 'bg-slate-900 border-2 border-blue-500 shadow-2xl shadow-blue-500/10'
                    : 'bg-slate-900/80 border border-slate-800'
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                    Most Popular
                  </span>
                )}

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-xs text-slate-400">/{plan.period}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{plan.desc}</p>
                  
                  <div className="space-y-3 pt-4 border-t border-slate-800">
                    {plan.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center space-x-3 text-sm text-slate-300">
                        <Check className="h-4 w-4 text-blue-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <Link
                    to="/contact"
                    className={`w-full inline-flex items-center justify-center space-x-2 py-3 rounded-xl font-semibold text-sm transition-all ${
                      plan.featured
                        ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                    }`}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-400">Got Questions?</h2>
          <p className="text-3xl font-bold text-white">Frequently Asked Questions</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left font-semibold text-white hover:text-blue-400 transition-colors"
              >
                <span>{faq.q}</span>
                {openFaq === index ? <ChevronUp className="h-5 w-5 text-blue-400" /> : <ChevronDown className="h-5 w-5 text-slate-400" />}
              </button>
              {openFaq === index && (
                <div className="p-5 pt-0 text-sm text-slate-400 border-t border-slate-800/60 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
