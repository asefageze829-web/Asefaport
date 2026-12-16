
import { motion } from "motion/react";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import SurfaceCard from "../components/ui/SurfaceCard";
import Reveal from "../components/common/Reveal";

import StaggerContainer, {
  StaggerItem,
} from "../components/common/StaggerContainer";

import { services } from "../data/services";
import { useLanguage } from "../context/LanguageContext";

function Services() {
  const { t, language } = useLanguage();

  const serviceKeys = [
    "frontend",
    "responsive",
    "database",
    "webApplication",
    "maintenance",
    "modernDesign",
  ];

  const translatedServices = services.map((service, index) => ({
    ...service,
    ...t.services.items[serviceKeys[index]],
  }));

  const amharicText = language === "am";

  return (
    <section id="services" className="section-padding bg-[#080e1b]">
      <Container>

        {/* SECTION HEADING */}
        <Reveal direction="up">
          <SectionHeading
            eyebrow={t.services.eyebrow}
            title={t.services.title}
            description={t.services.description}
          />
        </Reveal>

        {/* SERVICE CARDS */}
        <StaggerContainer
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.15}
          delay={0.15}
        >
          {translatedServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <StaggerItem key={serviceKeys[index]}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <SurfaceCard className="group h-full border border-white/10 transition-colors duration-300 hover:border-brand/40 hover:shadow-lg hover:shadow-cyan-500/5">

                    {/* SERVICE ICON */}
                    <motion.div
                      whileHover={{
                        rotate: 10,
                        scale: 1.12,
                      }}
                      transition={{ duration: 0.3 }}
                      className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-dark"
                    >
                      <Icon size={28} />
                    </motion.div>

                    {/* SERVICE TITLE */}
                    <h3
                      className={`mb-3 text-xl font-bold text-white transition-colors group-hover:text-brand ${
                        amharicText ? "leading-9" : ""
                      }`}
                    >
                      {service.title}
                    </h3>

                    {/* SERVICE DESCRIPTION */}
                    <p
                      className={`text-sm leading-7 text-slate-400 ${
                        amharicText ? "leading-9" : ""
                      }`}
                    >
                      {service.description}
                    </p>

                  </SurfaceCard>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </Container>
    </section>
  );
}

export default Services;
