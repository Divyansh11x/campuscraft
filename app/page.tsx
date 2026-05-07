export default function CampusCraftLanding() {
  const services = [
    {
      title: "Project Development",
      desc: "Modern BCA / MCA / college projects with frontend + backend + database.",
      icon: "💻",
    },
    {
      title: "Assignment Help",
      desc: "Clean and professional assignments, reports, PPTs and documentation.",
      icon: "📚",
    },
    {
      title: "Portfolio Websites",
      desc: "Personal portfolio and business websites with modern UI design.",
      icon: "🌐",
    },
    {
      title: "Resume & LinkedIn",
      desc: "ATS friendly resume and LinkedIn optimization for students.",
      icon: "🚀",
    },
  ];

  const projects = [
    "Hospital Management System",
    "E-Commerce Website",
    "Attendance Management",
    "Portfolio Website",
    "Chat Application",
    "Library Management System",
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero */}
      <section className="relative px-6 md:px-20 py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-transparent to-purple-500/20 blur-3xl"></div>

        <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 text-cyan-300 text-sm mb-6">
              CampusCraft Solutions
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              Build.
              <br />
              Launch.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                Impress.
              </span>
            </h1>

            <p className="text-gray-300 mt-6 text-lg leading-relaxed max-w-xl">
              We help students and startups with modern websites, college
              projects, portfolios, assignments and digital solutions.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                className="px-7 py-4 rounded-2xl bg-cyan-400 text-black font-bold hover:scale-105 transition"
              >
                Contact on WhatsApp
              </a>

              <a
                href="#services"
                className="px-7 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition"
              >
                Explore Services
              </a>
            </div>

            <div className="flex gap-8 mt-10 text-sm text-gray-400">
              <div>
                <p className="text-3xl font-bold text-white">20+</p>
                <span>Projects Delivered</span>
              </div>

              <div>
                <p className="text-3xl font-bold text-white">100%</p>
                <span>Student Friendly</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-cyan-500 rounded-full blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-500 rounded-full blur-3xl opacity-30"></div>

            <div className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-gray-400 text-sm">Founder</p>
                  <h3 className="text-2xl font-bold">Divyansh</h3>
                </div>

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-2xl font-black text-black">
                  CC
                </div>
              </div>

              <div className="space-y-4">
                {projects.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-white/10"
                  >
                    <span>{item}</span>
                    <span className="text-green-400 text-sm">Available</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-6 md:px-20 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-cyan-400 font-semibold uppercase tracking-widest">
              Services
            </p>

            <h2 className="text-4xl md:text-5xl font-black mt-4">
              Everything You Need
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition duration-300 hover:-translate-y-2"
              >
                <div className="text-5xl mb-5">{service.icon}</div>

                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>

                <p className="text-gray-400 leading-relaxed text-sm">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-6 md:px-20 py-20">
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/10 rounded-[40px] p-10 md:p-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-cyan-400 uppercase tracking-widest font-semibold">
                Why CampusCraft?
              </p>

              <h2 className="text-4xl md:text-5xl font-black mt-4 leading-tight">
                Student Friendly.
                <br />
                Modern.
                <br />
                Affordable.
              </h2>
            </div>

            <div className="space-y-6 text-gray-300 text-lg">
              <div className="flex gap-4">
                <span>⚡</span>
                <p>Fast delivery with clean modern UI.</p>
              </div>

              <div className="flex gap-4">
                <span>🎯</span>
                <p>Projects designed for students and startups.</p>
              </div>

              <div className="flex gap-4">
                <span>💎</span>
                <p>Affordable pricing with premium presentation.</p>
              </div>

              <div className="flex gap-4">
                <span>📱</span>
                <p>Responsive design for mobile and desktop.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-20 pb-20">
        <div className="max-w-5xl mx-auto text-center bg-white/5 border border-white/10 rounded-[40px] p-10 md:p-16">
          <h2 className="text-4xl md:text-6xl font-black leading-tight">
            Ready to Build
            <br />
            Something Amazing?
          </h2>

          <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
            Send your requirements and get your project started today.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              className="px-8 py-4 rounded-2xl bg-white text-black font-bold hover:scale-105 transition"
            >
              WhatsApp Now
            </a>

            <a
              href="mailto:campuscraftsolutions@gmail.com"
              className="px-8 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
