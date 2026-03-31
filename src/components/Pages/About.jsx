import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
  const navigate = useNavigate()

  const team = [
    { name: 'Sarah Chen', role: 'Founder & CEO', emoji: '👩‍💼' },
    { name: 'James Patel', role: 'Head of Design', emoji: '🎨' },
    { name: 'Aiko Tanaka', role: 'Lead Engineer', emoji: '👩‍💻' },
    { name: 'Marcus Webb', role: 'Growth Lead', emoji: '📈' },
  ]

  const values = [
    { icon: '💡', title: 'Innovation', desc: 'We constantly push the boundaries of what an online shopping experience can be.' },
    { icon: '🤝', title: 'Trust', desc: 'Every product is vetted for quality. Every transaction is secure and transparent.' },
    { icon: '🌍', title: 'Sustainability', desc: 'We partner with eco-conscious brands and offset our carbon footprint on every order.' },
    { icon: '❤️', title: 'Community', desc: 'Our customers are our community. We build for people, not just profit.' },
  ]

  const stats = [
    { num: '10K+', label: 'Products' },
    { num: '50K+', label: 'Happy Customers' },
    { num: '120+', label: 'Brands' },
    { num: '4.9★', label: 'Avg Rating' },
  ]
 

  return (
    <div className="min-h-screen bg-gray-50 animate-page-enter">

      {/* NAVBAR */}
      <nav className="bg-white border-b border-gray-200 px-6 md:px-16 h-16 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <span className="text-xl font-bold tracking-tight text-gray-900 cursor-pointer" onClick={() => navigate('/')}>
          SHOPLY
        </span>
        <div className="flex gap-6 text-sm text-gray-500">
          <span className="cursor-pointer hover:text-gray-900 transition-colors" onClick={() => navigate('/')}>Home</span>
          <span className="cursor-pointer hover:text-gray-900 transition-colors" onClick={() => navigate('/products')}>Products</span>
          <span className="text-indigo-600 font-semibold">About</span>
        </div>
        <button
          onClick={() => navigate('/products')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
        >
          Shop Now
        </button>
      </nav>

      {/* HERO */}
      <section
        className="px-6 md:px-16 py-28 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}
      >
        <div className="absolute top-10 left-10 w-80 h-80 rounded-full pointer-events-none opacity-50"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 right-10 w-96 h-96 rounded-full pointer-events-none opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.4) 0%, transparent 70%)' }} />

        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-xs tracking-widest text-indigo-300 uppercase mb-4">Our story</p>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-6">
            Shopping,{' '}
            <span className="bg-gradient-to-r from-indigo-300 to-pink-300 bg-clip-text text-transparent">
              Reimagined
            </span>
          </h1>
          <p className="text-lg text-white/60 leading-relaxed">
            We started Shoply with one belief — great products shouldn't be hard to find.
            Today, we serve thousands of customers worldwide.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map(s => (
            <div key={s.label}>
              <div className="text-4xl font-bold text-gray-900 tracking-tight">{s.num}</div>
              <div className="text-sm text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION */}
      <section className="max-w-5xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1">
          <p className="text-xs tracking-widest text-indigo-500 uppercase mb-3">Our mission</p>
          <h2 className="text-4xl font-bold text-gray-900 tracking-tight leading-tight mb-6">
            Making quality<br />accessible to all
          </h2>
          <p className="text-gray-500 leading-relaxed mb-4">
            Shoply was built from a simple frustration — finding quality products online shouldn't require hours of searching through unreliable listings. We curate every item on our platform.
          </p>
          <p className="text-gray-500 leading-relaxed">
            From electronics to fashion and beauty, we work directly with brands to bring you authentic products at fair prices — with the customer experience you deserve.
          </p>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-4">
          {['📦 Curated quality', '🚀 Fast delivery', '💬 Real reviews', '🔁 Easy returns'].map(item => (
            <div key={item} className="bg-indigo-50 rounded-2xl p-6 text-center">
              <p className="text-sm font-semibold text-indigo-800">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-white py-24 px-6 md:px-16">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest text-indigo-500 uppercase mb-3 text-center">What we stand for</p>
          <h2 className="text-4xl font-bold text-gray-900 tracking-tight text-center mb-12">Our values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map(v => (
              <div key={v.title} className="flex gap-5 p-6 rounded-2xl border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all">
                <div className="text-3xl shrink-0">{v.icon}</div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 mb-1">{v.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <p className="text-xs tracking-widest text-indigo-500 uppercase mb-3 text-center">The people</p>
        <h2 className="text-4xl font-bold text-gray-900 tracking-tight text-center mb-12">Meet the team</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map(member => (
            <div key={member.name} className="text-center bg-white rounded-2xl border border-gray-100 p-8 hover:-translate-y-1 hover:shadow-lg transition-all">
              <div className="text-5xl mb-4">{member.emoji}</div>
              <h4 className="font-bold text-gray-900 text-sm">{member.name}</h4>
              <p className="text-xs text-gray-400 mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="mx-6 md:mx-16 mb-24 rounded-3xl px-10 md:px-16 py-16 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a1a2e, #0f3460)' }}
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-96 rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, rgba(165,180,252,0.6) 0%, transparent 70%)' }} />
        </div>
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Ready to start shopping?
          </h2>
          <p className="text-white/50 mb-8 text-base">Thousands of products, one destination.</p>
          <button
            onClick={() => navigate('/products')}
            className="bg-indigo-400 hover:bg-indigo-300 text-indigo-950 font-bold px-12 py-4 rounded-full text-base transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/30"
          >
            Browse Products →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 px-6 md:px-16 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-xl font-bold tracking-tight text-gray-900">SHOPLY</div>
        <p className="text-sm text-gray-400">© 2026 Shoply. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default About