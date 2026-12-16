
import { useState } from "react";
import { motion } from "motion/react";
import {
  ExternalLink,
  Code2,
  ArrowUpRight,
} from "lucide-react";

import SurfaceCard from "./SurfaceCard";

function ProjectCard({ project }) {
  const [imageError, setImageError] = useState(false);

  return (
    <SurfaceCard className="group flex h-full flex-col overflow-hidden p-0 transition-all duration-500 hover:border-brand/40 hover:shadow-xl hover:shadow-cyan-500/10">

      {/* PROJECT IMAGE */}
      <div className="relative aspect-video overflow-hidden border-b border-white/10 bg-slate-900">

        {!imageError ? (
          <motion.img
            src={project.image}
            alt={`${project.title} project preview`}
            loading="lazy"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-cyan-950 to-slate-950"
          >
            <Code2 size={45} className="text-brand" />

            <span className="text-sm font-semibold text-slate-300">
              {project.title}
            </span>

            <span className="text-xs text-slate-500">
              Project Preview
            </span>
          </motion.div>
        )}

        {/* IMAGE OVERLAY */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-dark/40"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-dark/70 text-white backdrop-blur"
          >
            <ArrowUpRight size={23} />
          </motion.div>
        </motion.div>

        {/* CATEGORY BADGE */}
        <motion.span
          whileHover={{ scale: 1.06 }}
          className="absolute left-4 top-4 rounded-full border border-white/10 bg-dark/80 px-3 py-1 text-xs font-semibold text-brand backdrop-blur"
        >
          {project.category}
        </motion.span>

        {/* STATUS BADGE */}
        <span className="absolute right-4 top-4 rounded-full bg-dark/80 px-3 py-1 text-xs text-slate-300 backdrop-blur">
          {project.status}
        </span>
      </div>

      {/* PROJECT CONTENT */}
      <div className="flex flex-1 flex-col p-6">

        {/* PROJECT TITLE */}
        <motion.h3
          className="mb-3 text-xl font-bold text-white transition-colors duration-300 group-hover:text-brand"
        >
          {project.title}
        </motion.h3>

        {/* DESCRIPTION */}
        <p className="mb-6 flex-1 text-sm leading-7 text-slate-400">
          {project.description}
        </p>

        {/* TECHNOLOGIES */}
        <div className="mb-6 flex flex-wrap gap-2">
          {project.technologies.map((technology, index) => (
            <motion.span
              key={technology}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.3,
                delay: index * 0.05,
              }}
              whileHover={{
                y: -3,
                scale: 1.06,
              }}
              className="cursor-default rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-slate-300 transition-colors duration-300 hover:border-brand/40 hover:bg-brand/10 hover:text-brand"
            >
              {technology}
            </motion.span>
          ))}
        </div>

        {/* PROJECT LINKS */}
        <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">

          {project.demo ? (
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-cyan-300"
            >
              Live Demo
              <ExternalLink size={16} />
            </motion.a>
          ) : (
            <span className="text-xs text-slate-500">
              Demo not available
            </span>
          )}

          {project.github && (
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition-colors hover:text-brand"
            >
              Source Code
              <ArrowUpRight size={16} />
            </motion.a>
          )}

        </div>
      </div>
    </SurfaceCard>
  );
}

export default ProjectCard;
