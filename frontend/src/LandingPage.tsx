interface LandingPageProps {
  onGetStarted: () => void;
}

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
      {/* Navigation */}
      <nav className="border-b border-white/10 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 flex items-center justify-center font-bold text-lg">
              🎙️
            </div>
            <span className="text-2xl font-bold">EchoVoice AI</span>
          </div>
          <div className="flex gap-6 items-center">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">How It Works</a>
            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
            <button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-2 rounded-full hover:shadow-lg hover:shadow-cyan-500/50 font-medium transition-all duration-300 transform hover:scale-105"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
            <span className="text-cyan-400">✨</span>
            <span className="text-sm text-gray-300">New · Voice cloning in beta</span>
          </div>

          <h1 className="text-6xl font-bold leading-tight">
            Turn your words
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">into a podcast.</span>
          </h1>

          <p className="text-xl text-gray-300 max-w-2xl">
            AI-powered dictation, audio conversion, and writing assistance — all in one place. Your words, amplified.
          </p>

          <div className="flex gap-4 pt-4">
            <button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-purple-600 to-cyan-500 px-8 py-4 rounded-full hover:shadow-lg hover:shadow-cyan-500/50 font-medium transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Get Started Free
            </button>
            <a
              href="#how-it-works"
              className="bg-white/5 border border-white/20 px-8 py-4 rounded-full hover:bg-white/10 font-medium transition-all duration-300 flex items-center gap-2"
            >
              <span>▶</span>
              See How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Everything you need to think out loud.</h2>
          <p className="text-xl text-gray-300">Comprehensive tools for writers, students, and creators.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Text to Podcast",
              desc: "Upload a file or paste text; get a clean AI-narrated audio episode in seconds.",
              icon: "🎧"
            },
            {
              title: "Writing Assistant",
              desc: "Real-time suggestions, grammar help, and structure feedback while you write.",
              icon: "✍️"
            },
            {
              title: "Listening Practice",
              desc: "Play back your content and take comprehension quizzes to sharpen listening skills.",
              icon: "👂"
            },
            {
              title: "Assignment Helper",
              desc: "AI breaks down complex topics and reads them aloud in digestible segments.",
              icon: "📚"
            },
            {
              title: "Voice Customization",
              desc: "Choose narrator voice, speed, and tone for your audio output.",
              icon: "🎤"
            },
            {
              title: "Progress Dashboard",
              desc: "Track words written, audio generated, and skill improvement over time.",
              icon: "📊"
            }
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur border border-white/10 p-8 rounded-2xl hover:border-cyan-400/50 transition-all duration-300 hover:bg-white/10"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-300">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Three steps. Zero friction.</h2>
          <p className="text-xl text-gray-300">Get from text to podcast in minutes, not hours.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Upload or write",
              desc: "Drop a document, paste text, or dictate directly into the editor."
            },
            {
              step: "02",
              title: "AI enhances",
              desc: "EchoVoice cleans your writing, structures sections, and prepares narration."
            },
            {
              step: "03",
              title: "Listen & export",
              desc: "Stream your podcast, practice listening, or export as MP3."
            }
          ].map((item, idx) => (
            <div key={idx} className="space-y-4">
              <div className="inline-block bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 rounded-full font-bold text-xl">
                Step {item.step}
              </div>
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="text-gray-300 text-lg">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Simple plans. Loud results.</h2>
          <p className="text-xl text-gray-300">Choose the perfect plan for your needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Free",
              price: "$0",
              period: "/month",
              features: ["30 min audio / month", "Basic writing assistant", "3 narrator voices", "MP3 export"],
              cta: "Start free",
              highlight: false
            },
            {
              name: "Pro",
              price: "$12",
              period: "/month",
              features: ["10 hours audio / month", "Advanced writing AI", "20+ premium voices", "Listening quizzes", "Priority processing"],
              cta: "Go Pro",
              highlight: true
            },
            {
              name: "Team",
              price: "$29",
              period: "/month",
              features: ["Unlimited audio", "Shared workspaces", "Voice cloning", "Admin dashboard", "API access"],
              cta: "Contact sales",
              highlight: false
            }
          ].map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-8 transition-all duration-300 ${
                plan.highlight
                  ? "bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border-2 border-cyan-400/50 relative"
                  : "bg-white/5 border border-white/10 hover:border-white/20"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-600 to-cyan-500 px-4 py-1 rounded-full text-sm font-semibold">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center gap-3 text-gray-300">
                    <span className="text-cyan-400">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={onGetStarted}
                className={`w-full py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                  plan.highlight
                    ? "bg-gradient-to-r from-purple-600 to-cyan-500 text-white hover:shadow-lg hover:shadow-cyan-500/50"
                    : "bg-white/10 border border-white/20 text-white hover:bg-white/20"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-8 py-20 text-center">
        <h2 className="text-5xl font-bold mb-6">Ready to amplify your words?</h2>
        <p className="text-xl text-gray-300 mb-8">Join thousands of writers, students, and creators transforming their ideas into audio.</p>
        <button
          onClick={onGetStarted}
          className="bg-gradient-to-r from-purple-600 to-cyan-500 px-8 py-4 rounded-full hover:shadow-lg hover:shadow-cyan-500/50 font-medium transition-all duration-300 transform hover:scale-105 text-lg"
        >
          Get Started Free →
        </button>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-20">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 hover:text-gray-300">
                <li><a href="#features" className="hover:text-cyan-400">Features</a></li>
                <li><a href="#pricing" className="hover:text-cyan-400">Pricing</a></li>
                <li><a href="#" className="hover:text-cyan-400">Changelog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-cyan-400">About</a></li>
                <li><a href="#" className="hover:text-cyan-400">Blog</a></li>
                <li><a href="#" className="hover:text-cyan-400">Careers</a></li>
              </ul>
            </div>
            <div className="col-span-2 text-right">
              <p className="text-gray-400">© 2026 EchoVoice AI. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
