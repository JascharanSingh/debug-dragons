export default function Home() {
  return (
    <div className="font-sans flex flex-col min-h-screen bg-[#000021] text-white">
      {/* Header */}
      <header className="w-full py-6 bg-[#12123e] shadow-md sticky top-0 z-50">
        <nav className="max-w-6xl mx-auto flex justify-between items-center px-6">
          <h1 className="text-2xl font-bold text-purple-400">DebugDragons</h1>
          <ul className="flex gap-6 text-sm sm:text-base">
            <li><a href="#about" className="hover:text-purple-300">About</a></li>
            <li><a href="#services" className="hover:text-purple-300">Services</a></li>
            <li><a href="#projects" className="hover:text-purple-300">Projects</a></li>
            <li><a href="#contact" className="hover:text-purple-300">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20 min-h-[80vh]">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">
          Welcome to <span className="text-purple-400">DebugDragons</span>
        </h2>
        <p className="text-gray-300 max-w-xl mb-8">
          We craft innovative digital solutions — from modern web apps to secure cloud
          deployments. Our team helps you turn complex challenges into seamless
          experiences.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#projects"
            className="bg-purple-500 hover:bg-purple-600 transition-colors px-6 py-3 rounded-md font-medium"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-[#000021] transition-colors px-6 py-3 rounded-md font-medium"
          >
            Get in Touch
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-purple-400 mb-6">About Us</h2>
        <p className="text-gray-300 leading-relaxed">
          DebugDragons is a technology-driven solutions company. We specialize in building
          innovative applications, scalable platforms, and user-friendly digital products
          for businesses across industries. Our mission is to transform ideas into impactful
          software solutions that drive growth and efficiency.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-[#12123e] px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-purple-400 mb-10">Our Services</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-[#1a1a4a] p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-purple-300 mb-3">Web Development</h3>
              <p className="text-gray-300">Full-stack apps, Next.js/React, APIs.</p>
            </div>
            <div className="bg-[#1a1a4a] p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-purple-300 mb-3">Cloud Solutions</h3>
              <p className="text-gray-300">Deployments on AWS & GCP, CI/CD pipelines.</p>
            </div>
            <div className="bg-[#1a1a4a] p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-purple-300 mb-3">Consulting</h3>
              <p className="text-gray-300">Digital transformation, system integration, security audits.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - UPDATED */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-purple-400 mb-10">Projects</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {/* Project 1 */}
          <div className="bg-[#12123e] p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-purple-300 mb-2">
              65 Spirits
            </h3>
            <p className="text-gray-300 mb-4">
              A robust e-commerce platform for liquor retail, featuring secure
              checkout and an admin dashboard.
            </p>
            <a
              href="https://65spirits.com"
              target="_blank"
              className="text-purple-400 hover:underline"
            >
              Visit Site →
            </a>
          </div>

          {/* Project 2 */}
          <div className="bg-[#12123e] p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-purple-300 mb-2">
              RB Chauffeur
            </h3>
            <p className="text-gray-300 mb-4">
              A luxury chauffeur booking service with Google Maps integration
              and seamless reservation flow.
            </p>
            <a
              href="https://rbchauffeur.com"
              target="_blank"
              className="text-purple-400 hover:underline"
            >
              Visit Site →
            </a>
          </div>

          {/* Project 3 */}
          <div className="bg-[#12123e] p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-purple-300 mb-2">
              Royal Turban NY
            </h3>
            <p className="text-gray-300 mb-4">
              A performant, statically generated portfolio for a restaurant, with a headless CMS for dynamic blog content.
            </p>
            <a
              href="https://royalturbanny.com"
              target="_blank"
              className="text-purple-400 hover:underline"
            >
              Visit Site →
            </a>
          </div>

          {/* Project 4 */}
          <div className="bg-[#12123e] p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-purple-300 mb-2">
              Park Out
            </h3>
            <p className="text-gray-300 mb-4">
              Real-time parking availability app built with React, Node.js, and
              WebSockets.
            </p>
            <a
              href="https://github.com/ravimultani38/ctp_parking"
              target="_blank"
              className="text-purple-400 hover:underline"
            >
              GitHub →
            </a>
          </div>

          {/* Project 5 */}
          <div className="bg-[#12123e] p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-purple-300 mb-2">
              CUNY Connect
            </h3>
            <p className="text-gray-300 mb-4">
              A centralized student platform delivering real-time updates and
              alerts for CUNY campuses.
            </p>
            <a
              href="https://github.com/ravimultani38/hackathon1"
              target="_blank"
              className="text-purple-400 hover:underline"
            >
              GitHub →
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-[#12123e] px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-purple-400 mb-6">Get in Touch</h2>
        <p className="text-gray-300 mb-6">
          Let’s collaborate and build something amazing. Reach out today!
        </p>
        <div className="flex justify-center gap-6">
          <a href="mailto:debugdragons4@gmail.com" className="text-purple-300 hover:underline">
            Email
          </a>
         
          <a href="tel:+13472554826" className="text-purple-300 hover:underline">
            Phone
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0e0e1a] py-6 text-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} DebugDragons. All rights reserved.</p>
      </footer>
    </div>
  );
}