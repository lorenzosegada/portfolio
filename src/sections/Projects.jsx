import { ExternalLink, Github, Monitor } from "lucide-react";
import porfolio from "../assets/image/porfolio.png";
import webService from "../assets/image/webService.png";
import pokedex from "../assets/image/pokedex.png";
import medicapp from "../assets/image/MedicApp.png";
import crm from "../assets/image/capturaCRM.png"
import appBit from "../assets/image/appBit.png";
import nocountryTech from "../assets/image/nocountryTech.png";
import { useLanguage } from "../context/LanguageContext";

const projects = [
  {
    title: "nocountry.tech",
    image: nocountryTech,
    description: {
      es: "Sitio institucional de No Country en producción, con Next.js, React 19 y Tailwind CSS v4. Incluye SEO técnico y GEO (datos estructurados, Open Graph dinámico, sitemap).",
      en: "No Country's company website, live in production, built with Next.js, React 19 and Tailwind CSS v4. Includes technical SEO and GEO (structured data, dynamic Open Graph, sitemap).",
    },
    liveLink: "https://www.nocountry.tech",
    repoLink: "#",
  },
  {
    title: "App BiT",
    image: appBit,
    description: {
      es: "Plataforma B2G de inteligencia territorial con mapas interactivos, gráficos y un asistente de IA conversacional para la toma de decisiones municipales.",
      en: "B2G territorial intelligence platform with interactive maps, charts and a conversational AI assistant for municipal decision-making.",
    },
    liveLink: "#",
    repoLink: "https://github.com/No-Country-simulation/S06-26-NC-EQUIPO--72",
    showcase: "https://www.nocountry.tech/showcase/simulacion-laboral-junio-2026/nc-equipo-72",
  },
  {
    title: { es: "Gestión de Equipos en Servicio Técnico", en: "Technical Service Equipment Tracking" },
    image: webService,
    description: {
      es: "Una aplicación web que permite a los clientes realizar un seguimiento de sus equipos en el servicio técnico.",
      en: "A web application that lets customers track their equipment under technical service.",
    },
    liveLink: "#",
    repoLink: "https://github.com/lorenzosegada/TrackMyFix",
  },
  {
    title: { es: "Porfolio", en: "Portfolio" },
    image: porfolio,
    description: {
      es: "Este es mi porfolio.",
      en: "This is my portfolio.",
    },
    liveLink: "#",
    repoLink: "https://github.com/lorenzosegada/portfolio",
  },
  {
    title: "Pokédex Web App",
    image: pokedex,
    description: {
      es: "Aplicación web interactiva que permite explorar Pokémon usando React y la PokéAPI.",
      en: "Interactive web app for exploring Pokémon using React and the PokéAPI.",
    },
    liveLink: "https://pokedex-pi-pearl.vercel.app/",
    repoLink: "https://github.com/lorenzosegada/Pokedex",
  },
  {
    title: "Medic App",
    image: medicapp,
    description: {
      es: "Plataforma web para gestión de citas, historiales y teleconsultas con enfoque en seguridad y experiencia del usuario.",
      en: "Web platform for managing appointments, medical records and teleconsultations, focused on security and user experience.",
    },
    liveLink: "#",
    repoLink: "https://github.com/G20-NoCountry/g20-HealthTech",
    showcase: "https://www.nocountry.tech/showcase/simulacion-laboral-septiembre-2025/equipo-20-webapp",
  },
  {
    title: "CRM",
    image: crm,
    description: {
      es: "Sistema CRM moderno para gestión de leads y comunicación multicanal.",
      en: "Modern CRM system for lead management and multichannel communication.",
    },
    liveLink: "#",
    repoLink: "https://github.com/Agus402/crm-no-country",
    showcase: "https://www.nocountry.tech/showcase/simulacion-laboral-noviembre-2025/equipo-37-webapp",
  },
];

const Projects = () => {
  const { language, t } = useLanguage();

  return (
    <section
      id="projects"
      className="p-8 bg-white dark:bg-[#161616] border-2 border-[#E0E0E0] dark:border-[#2A2A2A] rounded-lg mt-3"
    >
      <h2 className="text-[#3453ED] dark:text-[#5084FF] text-2xl mb-4">{t.projects.title}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => {
          // El título es un string, salvo que cambie según el idioma
          const title = project.title[language] ?? project.title;

          return (
          <div
            key={index}
            className="group relative overflow-hidden rounded-lg shadow-lg border border-[#E0E0E0] dark:border-[#2A2A2A]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={project.image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="text-center">
                <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-200 mb-4">{project.description[language]}</p>
                <div className="flex justify-center space-x-4">
                  {project.liveLink !== "#" && project.liveLink !== "" && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2 bg-[#3453ED] text-[#f4f4f4] border border-transparent rounded-lg
                          transition duration-300 ease-in-out
                          hover:bg-white hover:text-[#3453ED] hover:border-[#3453ED] hover:font-semibold hover:scale-105
                          dark:bg-[#5084FF] dark:text-[#ffffff] dark:hover:text-[#5084FF] dark:hover:bg-[#ffff] flex items-center"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Project
                    </a>
                  )}

                  {project.showcase && project.showcase !== "" && (
                    <a
                      href={project.showcase}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2 bg-[#3453ED] text-[#f4f4f4] border border-transparent rounded-lg
                          transition duration-300 ease-in-out
                          hover:bg-white hover:text-[#3453ED] hover:border-[#3453ED] hover:font-semibold hover:scale-105
                          dark:bg-[#5084FF] dark:text-[#ffffff] dark:hover:text-[#5084FF] dark:hover:bg-[#ffff] flex items-center"
                    >
                      <Monitor className="w-4 h-4 mr-2" />
                      Showcase
                    </a>
                  )}

                  {project.repoLink !== "#" && project.repoLink !== "" && (
                    <a
                      href={project.repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2 bg-[#3453ED] text-[#f4f4f4] border border-transparent rounded-lg
                        transition duration-300 ease-in-out
                        hover:bg-white hover:text-[#3453ED] hover:border-[#3453ED] hover:font-semibold hover:scale-105
                        dark:bg-[#5084FF] dark:text-[#ffffff] dark:hover:text-[#5084FF] dark:hover:bg-[#ffff] flex items-center"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      View Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
