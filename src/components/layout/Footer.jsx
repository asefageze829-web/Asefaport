
import { Code2, Mail, ArrowUp } from "lucide-react";
import Container from "../common/Container";
import { useLanguage } from "../../context/LanguageContext";

function Footer() {
  const currentYear = new Date().getFullYear();

  const { t, language } = useLanguage();
  const isAmharic = language === "am";

  return (
    <footer className="border-t border-white/10 bg-[#030611]">
      <Container>
        <div className="grid gap-10 py-14 md:grid-cols-2 md:items-center">

          {/* BRAND AND DESCRIPTION */}
          <div>
            <a
              href="#home"
              className="mb-4 inline-flex items-center gap-2 text-2xl font-extrabold text-white"
            >
              <Code2 size={28} className="text-brand" />
              ASEFA<span className="text-brand">.</span>
            </a>

            <p
              className={`max-w-md text-sm text-slate-400 ${
                isAmharic ? "leading-9" : "leading-7"
              }`}
            >
              {t.footer.description}
            </p>
          </div>

          {/* CONTACT */}
          <div className="md:text-right">
            <h3 className="mb-4 text-lg font-bold text-white">
              {t.footer.connectTitle}
            </h3>

            <a
              href="mailto:asefageze829@gmail.com"
              className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-brand"
            >
              <Mail size={18} />
              {t.footer.contactMe}
            </a>
          </div>

        </div>

        {/* COPYRIGHT AND BACK TO TOP */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">

          <p className="text-center text-xs text-slate-500">
            © {currentYear} Asefa Geze. {t.footer.rights}
          </p>

          <a
            href="#home"
            aria-label={t.footer.backToTop}
            title={t.footer.backToTop}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-all hover:border-brand hover:text-brand"
          >
            <ArrowUp size={18} />
          </a>

        </div>
      </Container>
    </footer>
  );
}

export default Footer;
