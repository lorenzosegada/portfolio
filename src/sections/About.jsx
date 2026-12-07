import { useLanguage } from "../context/LanguageContext";

const About = () => {
  const { t } = useLanguage();

  return (
    <section
      id="about-me"
      className="p-8 bg-[#FFFFFF] dark:bg-[#161616] border-2 border-[#E0E0E0] dark:border-[#2A2A2A] rounded-lg mt-3"
    >
      <h2 className="text-[#3453ED] dark:text-[#5084FF] text-2xl mb-4">
        {t.about.title}
      </h2>
      <p className="text-[#4A4A4A] font-body dark:text-[#ffffff] ">
        {t.about.text.map((part, i) =>
          i % 2 ? (
            <span key={i} className="font-bold text-[#3453ED] dark:text-[#5084FF]">{part}</span>
          ) : (
            part
          )
        )}
      </p>
    </section>
  );
};

export default About;
