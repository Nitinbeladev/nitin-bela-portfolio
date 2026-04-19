"use client";

import { motion } from "framer-motion";
import { FolderGit2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { staggerContainer, slideUp } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks";

const PROJECTS = [
  {
    title: "CRM for EdTech Management",
    category: "Full-Stack · EdTech · CRM",
    description: "A comprehensive multi-role CRM platform built for the edTech domain, designed to handle complex operational workflows across admin, vendor, and field teams.",
    features: [
      "JWT-based authentication with role-based access control (admin / vendor / operations)",
      "Lead tracking, inquiry management, and enrollment coordination modules",
      "Fee management workflows and reporting dashboards",
      "Scalable REST API architecture with structured error handling and middleware layers"
    ],
    tags: ["Next.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST API", "AWS"],
    featured: true,
  },
  {
    title: "Movie Booking App",
    category: "Full-Stack · Entertainment",
    description: "A full-stack cinema booking platform handling end-to-end ticketing — from browsing movies and selecting showtimes to seat reservation and booking confirmation.",
    features: [
      "Secure user authentication and session management",
      "Dynamic show scheduling and seat availability engine",
      "Admin panel for theater, show, and seat configuration",
      "Booking history, cancellation flows, and confirmation system"
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
  },
  {
    title: "Blog Publishing Platform",
    category: "Full-Stack · Content",
    description: "A content publishing web application built for writers and editorial teams, with a focus on clean authoring workflows and SEO-conscious architecture.",
    features: [
      "Secure author authentication with draft and publish states",
      "Category and tag taxonomy with filtered browsing",
      "Rich content management with slug-based SEO-friendly URLs",
      "Full-text search and related post recommendations"
    ],
    tags: ["Next.js", "Node.js", "MongoDB", "REST API", "SEO"],
  },
  {
    title: "Learning Management System (LMS)",
    category: "Full-Stack · EdTech",
    description: "A multi-portal LMS serving students, teachers, and admins — built to manage academic content, track learner progress, and streamline institutional workflows.",
    features: [
      "Three-role portal system (student, teacher, admin) with scoped dashboards",
      "Course and lesson management with structured content access",
      "Assignment submission, grading, and progress tracking modules",
      "Academic reporting and enrollment management"
    ],
    tags: ["React.js", "Node.js", "PostgreSQL", "Express.js", "JWT"],
  },
  {
    title: "Job Portal",
    category: "Full-Stack · HR Tech",
    description: "A full-stack hiring platform connecting job seekers, employers, and platform admins — with a structured application pipeline and resume management system.",
    features: [
      "Resume PDF upload and structured candidate profile system",
      "Employer job posting and applicant tracking workflows",
      "Role-based dashboards for seekers, employers, and admin",
      "Application status tracking and recruitment pipeline management"
    ],
    tags: ["Next.js", "Node.js", "MongoDB", "AWS S3", "REST API"],
  }
];

export function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-16 md:py-32 relative">
      <div className="max-w-[1280px] w-full mx-auto px-6 md:px-8 lg:px-12">
        <SectionHeading 
          title="Selected Work" 
          subtitle="Production-grade applications built for scale and performance." 
          icon={<FolderGit2 className="w-6 h-6" />}
        />

        <motion.div
          variants={staggerContainer}
          initial={shouldReduceMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={idx}
              title={project.title}
              category={project.category}
              description={project.description}
              features={project.features}
              tags={project.tags}
              featured={project.featured}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
