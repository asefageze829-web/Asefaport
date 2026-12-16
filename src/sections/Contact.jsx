
import { useState } from "react";
import { motion } from "motion/react";

import {
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import SurfaceCard from "../components/ui/SurfaceCard";
import { useLanguage } from "../context/LanguageContext";

function Contact() {
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const content = {
    title: isAmharic ? "አግኙኝ" : "Get In Touch",
    subtitle: isAmharic
      ? "ስለ ፕሮጀክት ወይም ትብብር ለመወያየት አያመንቱ።"
      : "Have a project or an opportunity? Feel free to contact me.",
    name: isAmharic ? "ሙሉ ስም" : "Full Name",
    email: isAmharic ? "ኢሜይል አድራሻ" : "Email Address",
    subject: isAmharic ? "ርዕስ" : "Subject",
    message: isAmharic ? "መልዕክትዎ" : "Your Message",
    send: isAmharic ? "መልዕክብ ላክ" : "Send Message",
    sending: isAmharic ? "በመላክ ላይ..." : "Sending...",
    contactInfo: isAmharic ? "የመገኛ መረጃ" : "Contact Information",
    location: isAmharic ? "አዲስ አበባ፣ ኢትዮጵያ" : "Addis Ababa, Ethiopia",
    success: isAmharic
      ? "መልዕክትዎ በተሳካ ሁኔታ ተልኳል!"
      : "Your message was sent successfully!",
    error: isAmharic
      ? "መልዕክትዎን መላክ አልተቻለም። እባክዎ እንደገና ይሞክሩ።"
      : "Your message could not be sent. Please try again.",
  };

  const contactDetails = [
    {
      icon: Mail,
      title: "Email",
      value: "asefageze829@gmail.com",
      link: "mailto:asefageze829@gmail.com",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "0979374522",
      link: "tel:0979374522",
    },
    {
      icon: MapPin,
      title: "Location",
      value: content.location,
      link: "https://www.google.com/maps/search/?api=1&query=Addis+Ababa+Ethiopia",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // Web3Forms submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setError(
        "Email service is not configured. Please check your .env file."
      );
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
            from_name: "Asefa Geze Portfolio",
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to send your message."
        );
      }

      setSuccess(content.success);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      console.error("Web3Forms submission error:", err);
      setError(err.message || content.error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

      <Container>
        <SectionHeading
          title={content.title}
          subtitle={content.subtitle}
        />

        <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-2">

          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SurfaceCard className="h-full p-6 sm:p-8">
              <h3 className="mb-6 text-2xl font-bold">
                {content.contactInfo}
              </h3>

              <div className="space-y-6">
                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.title}
                      href={item.link}
                      target={
                        item.title === "Location"
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        item.title === "Location"
                          ? "noreferrer"
                          : undefined
                      }
                      className="group flex items-center gap-4"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 transition group-hover:bg-cyan-500 group-hover:text-white">
                        <Icon size={22} />
                      </div>

                      <div>
                        <p className="text-sm text-gray-400">
                          {item.title}
                        </p>
                        <p className="break-all font-medium transition group-hover:text-cyan-400">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>

              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="mb-4 font-semibold">
                  {isAmharic ? "በማህበራዊ ድረገጾች" : "Connect with me"}
                </p>

                <div className="flex gap-3">
                  <a
                    href="https://github.com/asefageze829-web"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 transition hover:bg-cyan-500 hover:text-white"
                  >
                    <Code2 size={21} />
                  </a>

                  <a
                    href="https://linkedin.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 transition hover:bg-cyan-500 hover:text-white"
                  >
                    <BriefcaseBusiness size={21} />
                  </a>
                </div>
              </div>
            </SurfaceCard>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SurfaceCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium"
                  >
                    {content.name}
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={content.name}
                    required
                    maxLength={100}
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition placeholder:text-gray-500 focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium"
                  >
                    {content.email}
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    required
                    maxLength={150}
                    autoComplete="email"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition placeholder:text-gray-500 focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm font-medium"
                  >
                    {content.subject}
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={content.subject}
                    required
                    maxLength={150}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition placeholder:text-gray-500 focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium"
                  >
                    {content.message}
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={content.message}
                    required
                    rows={5}
                    maxLength={5000}
                    className="w-full resize-y rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition placeholder:text-gray-500 focus:border-cyan-400"
                  />
                </div>

                {/* Success message */}
                {success && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-green-400"
                  >
                    <CheckCircle size={21} className="shrink-0" />
                    <p>{success}</p>
                  </div>
                )}

                {/* Error message */}
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400"
                  >
                    <AlertCircle size={21} className="shrink-0" />
                    <p>{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSending}
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-cyan-500 px-6 py-4 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSending ? (
                    <>
                      <LoaderCircle className="animate-spin" size={20} />
                      {content.sending}
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      {content.send}
                    </>
                  )}
                </button>

              </form>
            </SurfaceCard>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}

export default Contact;
