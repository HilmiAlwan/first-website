
function PortofolioSection() {
  const projects = [
    {
      title: 'GoFinance App',
      description: 'Aplikasi manajemen keuangan pribadi.',
      imageUrl: 'https://placehold.co/300x200/F5F7FA/20B2AA/png?text=GoFinance',
      link: '#',
    },
    {
      title: 'EduSmart Landing Page',
      description: 'Desain landing page untuk platform edukasi.',
      imageUrl: 'https://placehold.co/300x200/F5F7FA/FF6347/png?text=EduSmart',
      link: '#',
    },
    {
      title: 'DataHub Dashboard',
      description: 'Dashboard analitik untuk visualisasi data.',
      imageUrl: 'https://placehold.co/300x200/F5F7FA/4682B4/png?text=DataHub',
      link: '#',
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Portofolio 
        </h2>
        <p className="text-gray-600 mb-12">
          A collection of the latest projects I have worked on for clients.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 text-left">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {project.description}
                </p>
                <a
                  href={project.link}
                  className="text-indigo-600 hover:text-indigo-800 font-medium inline-flex items-center"
                >
                  Lihat Detail
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 ml-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
} export default PortofolioSection;