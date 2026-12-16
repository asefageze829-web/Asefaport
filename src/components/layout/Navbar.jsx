
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import {
  Code2,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";

import Container from "../common/Container";
import { navigation } from "../../data/navigation";

import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";

function Navbar() {
  const {
    language,
    toggleLanguage,
    t,
  } = useLanguage();

  const {
    theme,
    toggleTheme,
  } = useTheme();

  const [isOpen, setIsOpen] = useState(false);

  const isDark = theme === "dark";

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Navigation translations
  const navLabels = {
    "#home": t.nav.home,
    "#about": t.nav.about,
    "#skills": t.nav.skills,
    "#services": t.nav.services,
    "#experience": t.nav.experience,
    "#education": t.nav.education,
    "#projects": t.nav.projects,
    "#testimonials": t.nav.testimonials,
    "#contact": t.nav.contact,
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-dark/80 backdrop-blur-xl">

      <Container>
        <nav
          className="flex h-20 items-center justify-between gap-3"
          aria-label="Main navigation"
        >

          {/* LOGO */}
          <a
            href="#home"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-2 text-2xl font-extrabold text-white"
          >
            <Code2 className="text-brand" size={28} />

            ASEFA<span className="text-brand">.</span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-5 lg:flex xl:gap-6">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-brand"
              >
                {navLabels[item.href] || item.label}
              </a>
            ))}
          </div>

          {/* RIGHT SIDE CONTROLS */}
          <div className="flex shrink-0 items-center gap-2">

            {/* LANGUAGE SWITCHER */}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={
                language === "en"
                  ? "Switch to Amharic"
                  : "Switch to English"
              }
              title={
                language === "en"
                  ? "Switch to Amharic"
                  : "Switch to English"
              }
              className="rounded-lg border border-brand/30 px-3 py-2 text-sm font-bold text-brand transition-all duration-300 hover:bg-brand hover:text-dark"
            >
              {language === "en" ? "አማ" : "EN"}
            </button>

            {/* DARK / LIGHT THEME SWITCHER */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              title={
                isDark
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-brand transition-all duration-300 hover:border-brand/50 hover:bg-brand/10"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{
                    opacity: 0,
                    rotate: -90,
                    scale: 0.5,
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    rotate: 90,
                    scale: 0.5,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {isDark ? (
                    <Sun size={20} />
                  ) : (
                    <Moon size={20} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setIsOpen((previous) => !previous)}
              aria-label={
                isOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition-all duration-300 hover:border-brand/50 hover:bg-brand/10 hover:text-brand lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isOpen ? "close" : "menu"}
                  initial={{
                    opacity: 0,
                    rotate: -90,
                    scale: 0.7,
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    rotate: 90,
                    scale: 0.7,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {isOpen ? (
                    <X size={25} />
                  ) : (
                    <Menu size={25} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

          </div>
        </nav>

        {/* MOBILE NAVIGATION */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
              className="overflow-hidden lg:hidden"
            >
              <div className="border-t border-white/10 py-5">

                <div className="flex flex-col gap-2">
                  {navigation.map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      initial={{
                        opacity: 0,
                        x: -15,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        duration: 0.25,
                        delay: index * 0.05,
                      }}
                      className="rounded-lg px-4 py-3 text-sm font-medium text-slate-300 transition-all duration-300 hover:bg-brand/10 hover:pl-6 hover:text-brand"
                    >
                      {navLabels[item.href] || item.label}
                    </motion.a>
                  ))}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </Container>
    </header>
  );
}

export default Navbar;
