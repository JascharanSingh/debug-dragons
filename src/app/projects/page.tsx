export default function Projects() {
  return (
    <section className="min-h-screen bg-[#000021] text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-purple-400 mb-12 text-center">
          Our Projects
        </h1>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Project 1 */}
          <div className="bg-[#12123e] p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-purple-400 mb-2">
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
            <h3 className="text-xl font-semibold text-purple-400 mb-2">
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

          {/* Project 3 - NEW */}
          <div className="bg-[#12123e] p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-purple-400 mb-2">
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
            <h3 className="text-xl font-semibold text-purple-400 mb-2">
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
            <h3 className="text-xl font-semibold text-purple-400 mb-2">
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
      </div>
    </section>
  );
}