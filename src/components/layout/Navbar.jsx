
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
  const { language, toggleLanguage, t } = useLanguage();

  const { theme, toggleTheme } = useTheme();

  const [isOpen, setIsOpen] = useState(false);

  const isDark = theme === "dark";

  // Close mobile navigation
  const closeMenu = () => {
    setIsOpen(false);
  };

  // Smooth navigation
  const handleNavigation = (e, href) => {
    e.preventDefault();

    closeMenu();

    const target = document.querySelector(href);

    if (!target) {
      console.error(`Navigation target not found: ${href}`);
      return;
    }

    const headerOffset = 88;

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      headerOffset;

    window.history.replaceState(null, "", href);

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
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
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-white/10 bg-dark/90 shadow-lg shadow-black/5 backdrop-blur-xl">

      <Container>

        {/* MAIN NAVBAR */}
        <nav
          className="flex h-16 items-center justify-between gap-2 sm:h-20 sm:gap-3"
          aria-label="Main navigation"
        >

          {/* LOGO */}
          <a
            href="#home"
            onClick={(e) => handleNavigation(e, "#home")}
            className="flex shrink-0 items-center gap-1.5 text-xl font-extrabold text-white sm:gap-2 sm:text-2xl"
          >
            <Code2
              className="shrink-0 text-brand"
              size={26}
            />

            <span>
              ASEFA<span className="text-brand">.</span>
            </span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-3 xl:flex 2xl:gap-5">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) =>
                  handleNavigation(e, item.href)
                }
                className="whitespace-nowrap text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-brand"
              >
                {navLabels[item.href] || item.label}
              </a>
            ))}
          </div>

          {/* RIGHT SIDE CONTROLS */}
          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">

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
              className="rounded-lg border border-brand/30 px-2.5 py-2 text-xs font-bold text-brand transition-all duration-300 hover:bg-brand hover:text-dark sm:px-3 sm:text-sm"
            >
              {language === "en" ? "አማ" : "EN"}
            </button>

            {/* THEME SWITCHER */}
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
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-brand transition-all duration-300 hover:border-brand/50 hover:bg-brand/10 sm:h-10 sm:w-10"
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
                    <Sun size={19} />
                  ) : (
                    <Moon size={19} />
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
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition-all duration-300 hover:border-brand/50 hover:bg-brand/10 hover:text-brand xl:hidden sm:h-10 sm:w-10"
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
                    <X size={23} />
                  ) : (
                    <Menu size={23} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

          </div>
        </nav>

        {/* MOBILE AND TABLET NAVIGATION */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{
                opacity: 0,
                y: -10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -10,
              }}
              transition={{
                duration: 0.25,
                ease: "easeInOut",
              }}
              className="fixed inset-x-0 top-16 z-50 border-b border-white/10 bg-dark/95 shadow-2xl backdrop-blur-xl xl:hidden sm:top-20"
            >
              {/* Scrollable menu */}
              <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain px-4 pb-6 pt-4 sm:max-h-[calc(100dvh-5rem)] sm:px-6">

                <div className="mx-auto flex w-full max-w-3xl flex-col gap-1">

                  {navigation.map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={(e) =>
                        handleNavigation(e, item.href)
                      }
                      initial={{
                        opacity: 0,
                        x: -15,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        duration: 0.2,
                        delay: index * 0.035,
                      }}
                      className="flex min-h-12 items-center rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition-all duration-300 hover:bg-brand/10 hover:pl-6 hover:text-brand active:bg-brand/20 sm:text-base"
                    >
                      {navLabels[item.href] || item.label}
                    </motion.a>
                  ))}

                  {/* MOBILE MENU FOOTER */}
                  <div className="mt-3 border-t border-white/10 pt-4">
                    <p className="text-center text-xs text-slate-500">
                      © {new Date().getFullYear()} Asefa Geze.
                      {" "}
                      {language === "am"
                        ? "መብቱ በሕግ የተጠበቀ ነው።"
                        : "All rights reserved."}
                    </p>
                  </div>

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
