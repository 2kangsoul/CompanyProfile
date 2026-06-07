interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  link?: string;
}

const featuredProjects: Project[] = [
  {
    id: 1,
    title: "Saa-Fragrance – AI-Powered E‑Commerce Web Platform",
    description:
      "A modern web application built for Saa-Fragrance, utilizing cutting-edge Generative AI to provide personalized scent recommendations. The platform is supported by a robust and scalable backend database architecture for seamless inventory and user management, ensuring a highly responsive, secure, and futuristic online shopping experience.",
    link: "https://saa-fragrance.vercel.app/",
    image: "/projects/project-1.PNG",
  },
];

export default function Projects(): React.JSX.Element {
  return (
    <section id="lab" className="py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        {featuredProjects.map((project, index) => {
          const isEven = index % 2 === 1;

          return (
            <div key={project.id} className="mb-32 last:mb-0">
              <div
                className={`relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  isEven ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Text Content (Ditambahkan relative z-20 agar pasti berada DI ATAS foto) */}
                <div
                  className={`relative z-20 ${isEven ? "lg:col-start-2" : ""}`}
                >
                  <p className="text-purple-400 text-lg lg:text-xl mb-2 font-medium">
                    Featured Project
                  </p>
                  <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                    {project.title}
                  </h3>

                  {/* Description Card - Overlaps the image */}
                  <div className="relative z-10 mb-6">
                    {/* Efek blur ditebalkan dan overlap dilebarkan sedikit ke 25% agar mirip gambar */}
                    <div
                      className={`bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-2xl p-6 lg:p-8 border border-white/10 shadow-2xl ${
                        isEven
                          ? "lg:ml-[-25%] lg:w-[calc(100%+25%)]"
                          : "lg:w-[calc(100%+25%)]"
                      }`}
                    >
                      <p className="text-white/90 text-base lg:text-lg leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Website link */}
                  {project.link && (
                    <div className="flex gap-4">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-purple-400 transition-colors duration-200"
                        aria-label="Visit project website"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-6 h-6"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <line x1="2" y1="12" x2="22" y2="12" />
                          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                        </svg>
                      </a>
                    </div>
                  )}
                </div>

                {/* Image Content (Ditambahkan relative z-10 agar berada DI BAWAH card deskripsi) */}
                <div
                  className={`relative z-10 ${isEven ? "lg:col-start-1 lg:row-start-1" : ""} transform translate-x-2 translate-y-4 lg:translate-x-6 lg:translate-y-8`}
                >
                  <div className="relative w-full rounded-2xl overflow-hidden bg-slate-950 p-2 lg:p-3 shadow-2xl">
                    <div className="relative w-full rounded-lg overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
