
import { useState } from "react";
import { motion } from "motion/react";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import AnimatedCard from "../components/common/AnimatedCard";
import Reveal from "../components/common/Reveal";
import SurfaceCard from "../components/ui/SurfaceCard";

import {
  Mail,
  MapPin,
  Phone,
  Send,
  MessageCircle,
  CheckCircle,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

function Contact() {
  const { t, language } = useLanguage();

  const amharicText = language === "am";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");

  const contactEmail = "asefageze829@gmail.com";

  // CONTACT INFORMATION
  const contactDetails = [
    {
      icon: Mail,
      title: t.contact.emailTitle,
      value: contactEmail,
      link: `mailto:${contactEmail}`,
    },
    {
      icon: MapPin,
      title: t.contact.locationTitle,
      value: "Addis Ababa, Ethiopia",
      link: null,
    },
    {
      icon: Phone,
      title: t.contact.phoneTitle,
      value: "0979374522",
      link: null,
    },
  ];

  // SOCIAL MEDIA LINKS
  const socialLinks = [
    {
      icon: "GH",
      label: "GitHub",
      link: "https://github.com/asefageze829-web",
    },
    {
      icon: "in",
      label: "LinkedIn",
      link: "https://linkedin.com/",
    },
    {
      icon: "TG",
      label: "Telegram",
      link: "https://t.me/amanual2721",
    },
  ];

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // HANDLE FORM SUBMISSION
  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    if (
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      setError(t.contact.requiredError);
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError(t.contact.invalidEmail);
      return;
    }

    const emailSubject = encodeURIComponent(subject);

    const emailBody = encodeURIComponent(
      `Hello,

You have received a new message from your portfolio website.

Name: ${name}
Email: ${email}

Message:
${message}

Regards,
${name}`
    );

    const mailtoLink =
      `mailto:${contactEmail}?subject=${emailSubject}&body=${emailBody}`;

    window.location.href = mailtoLink;
  };

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden bg-dark"
    >
      {/* BACKGROUND GLOW */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-brand/10 blur-[120px]"
      />

      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-brand/10 blur-[120px]"
      />

      <Container>

        {/* SECTION HEADING */}
        <Reveal direction="up">
          <SectionHeading
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            description={t.contact.description}
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

          {/* LEFT SIDE - CONTACT INFORMATION */}
          <AnimatedCard>
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <SurfaceCard className="h-full">

                <div className="p-7 md:p-9">

                  {/* INTRODUCTION */}
                  <Reveal direction="left">
                    <div className="mb-8">

                      <motion.div
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand"
                      >
                        <MessageCircle size={28} />
                      </motion.div>

                      <h3 className={`mb-3 text-2xl font-bold text-white ${amharicText ? "leading-10" : ""}`}>
                        {t.contact.connectTitle}
                      </h3>

                      <p className={`text-sm leading-7 text-slate-400 ${amharicText ? "leading-9" : ""}`}>
                        {t.contact.connectDescription}
                      </p>

                    </div>
                  </Reveal>

                  {/* CONTACT DETAILS */}
                  <div className="space-y-6">

                    {contactDetails.map((item, index) => {
                      const Icon = item.icon;

                      return (
                        <Reveal
                          key={item.title}
                          direction="left"
                          delay={index * 0.12}
                        >
                          <motion.div
                            whileHover={{ x: 6 }}
                            transition={{ duration: 0.25 }}
                            className="group flex items-center gap-4"
                          >

                            <motion.div
                              whileHover={{ rotate: 8, scale: 1.1 }}
                              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-dark"
                            >
                              <Icon size={22} />
                            </motion.div>

                            <div className="min-w-0">

                              <p className={`mb-1 text-xs text-slate-500 ${amharicText ? "leading-7" : ""}`}>
                                {item.title}
                              </p>

                              {item.link ? (
                                <a
                                  href={item.link}
                                  className="break-all text-sm font-semibold text-white transition-colors hover:text-brand"
                                >
                                  {item.value}
                                </a>
                              ) : (
                                <p className="text-sm font-semibold text-white">
                                  {item.value}
                                </p>
                              )}

                            </div>

                          </motion.div>
                        </Reveal>
                      );
                    })}

                  </div>

                  {/* SOCIAL MEDIA */}
                  <Reveal direction="up" delay={0.3}>
                    <div className="mt-10 border-t border-white/10 pt-7">

                      <h4 className={`mb-5 text-sm font-semibold text-white ${amharicText ? "leading-8" : ""}`}>
                        {t.contact.followMe}
                      </h4>

                      <div className="flex gap-4">

                        {socialLinks.map((social, index) => (
                          <motion.a
                            key={social.label}
                            href={social.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.4,
                              delay: index * 0.1,
                            }}
                            whileHover={{ y: -5, scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sm font-bold text-slate-300 transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-dark"
                          >
                            {social.icon}
                          </motion.a>
                        ))}

                      </div>
                    </div>
                  </Reveal>

                </div>

              </SurfaceCard>
            </motion.div>
          </AnimatedCard>

          {/* RIGHT SIDE - CONTACT FORM */}
          <AnimatedCard delay={0.2}>
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <SurfaceCard className="h-full">

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5 p-7 md:p-9"
                >

                  <Reveal direction="right">
                    <div className="mb-6">

                      <h3 className={`text-2xl font-bold text-white ${amharicText ? "leading-10" : ""}`}>
                        {t.contact.formTitle}
                      </h3>

                      <p className={`mt-2 text-sm text-slate-400 ${amharicText ? "leading-9" : ""}`}>
                        {t.contact.formDescription}
                      </p>

                    </div>
                  </Reveal>

                  {/* NAME */}
                  <Reveal direction="right" delay={0.1}>
                    <div>
                      <label
                        htmlFor="contact-name"
                        className={`mb-2 block text-sm font-medium text-slate-300 ${amharicText ? "leading-8" : ""}`}
                      >
                        {t.contact.name}
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t.contact.namePlaceholder}
                        required
                        className={`w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-brand focus:ring-1 focus:ring-brand ${amharicText ? "placeholder:text-right" : ""}`}
                      />
                    </div>
                  </Reveal>

                  {/* EMAIL */}
                  <Reveal direction="right" delay={0.15}>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-sm font-medium text-slate-300"
                      >
                        {t.contact.email}
                      </label>

                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t.contact.emailPlaceholder}
                        required
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-brand focus:ring-1 focus:ring-brand"
                      />
                    </div>
                  </Reveal>

                  {/* SUBJECT */}
                  <Reveal direction="right" delay={0.2}>
                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-2 block text-sm font-medium text-slate-300"
                      >
                        {t.contact.subject}
                      </label>

                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder={t.contact.subjectPlaceholder}
                        required
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-brand focus:ring-1 focus:ring-brand"
                      />
                    </div>
                  </Reveal>

                  {/* MESSAGE */}
                  <Reveal direction="right" delay={0.25}>
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-sm font-medium text-slate-300"
                      >
                        {t.contact.message}
                      </label>

                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={t.contact.messagePlaceholder}
                        required
                        className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-brand focus:ring-1 focus:ring-brand"
                      />
                    </div>
                  </Reveal>

                  {/* ERROR MESSAGE */}
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      role="alert"
                      className={`rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400 ${amharicText ? "leading-9" : ""}`}
                    >
                      {error}
                    </motion.p>
                  )}

                  {/* SUBMIT BUTTON */}
                  <Reveal direction="up" delay={0.3}>
                    <motion.button
                      type="submit"
                      whileHover={{ y: -4, scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      className={`flex w-full items-center justify-center gap-3 rounded-xl bg-brand px-6 py-4 font-bold text-dark transition-shadow duration-300 hover:shadow-lg hover:shadow-brand/20 ${amharicText ? "leading-9" : ""}`}
                    >
                      {t.contact.send}

                      <motion.span
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Send size={18} />
                      </motion.span>
                    </motion.button>
                  </Reveal>

                  <p className={`text-center text-xs text-slate-500 ${amharicText ? "leading-8" : ""}`}>
                    {t.contact.emailNotice}
                  </p>

                </form>

              </SurfaceCard>
            </motion.div>
          </AnimatedCard>

        </div>

        {/* BOTTOM MESSAGE */}
        <Reveal direction="up" delay={0.2}>
          <div className="mt-16 text-center">

            <motion.div
              whileHover={{ scale: 1.15, rotate: 10 }}
              className="mb-3 flex justify-center"
            >
              <CheckCircle className="text-brand" size={25} />
            </motion.div>

            <p className={`text-sm leading-7 text-slate-400 ${amharicText ? "leading-9" : ""}`}>
              {t.contact.thankYou}
            </p>

          </div>
        </Reveal>

      </Container>
    </section>
  );
}

export default Contact;
