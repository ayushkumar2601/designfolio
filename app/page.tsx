"use client";

import type React from "react";

import { useEffect, useState } from "react";
import {
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Calendar,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { PixelatedCanvasDemo } from "@/components/PixelatedCanvasDemo";
import { FlipWords } from "@/components/ui/flip-words";
import { FlipWordsDemo } from "@/components/FlipWordsDemoProps";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { TextGenerateEffectDemo } from "@/components/TextGenerateEffectDemoProps";
import { BackgroundBeamsDemo } from "@/components/BackgroundBeamsDemo";
import Navbar from "@/components/Navbar";

const projects = [
  {
    id: 1,
    title: "DeFi Trading Platform",
    description:
      "A comprehensive decentralized trading platform with advanced charting, portfolio management, and yield farming capabilities.",
    image: "/modern-defi-trading-dashboard-dark-theme.jpg",
    technologies: [
      "React",
      "TypeScript",
      "Web3.js",
      "Solidity",
      "Tailwind CSS",
    ],
    category: "Blockchain",
    year: "2024",
    links: {
      github: "https://github.com",
      live: "https://example.com",
    },
  },
  {
    id: 2,
    title: "AI-Powered Design System",
    description:
      "An intelligent design system that automatically generates consistent UI components based on brand guidelines.",
    image: "/ai-design-system-interface-components.jpg",
    technologies: [
      "Next.js",
      "TypeScript",
      "Figma API",
      "OpenAI",
      "Framer Motion",
    ],
    category: "Design",
    year: "2024",
    links: {
      github: "https://github.com",
      live: "https://example.com",
    },
  },
  {
    id: 3,
    title: "NFT Marketplace",
    description:
      "A modern NFT marketplace with advanced filtering, real-time bidding, and integrated wallet connectivity.",
    image: "/nft-marketplace-gallery-dark-interface.jpg",
    technologies: ["React", "Node.js", "MongoDB", "Ethereum", "IPFS"],
    category: "Blockchain",
    year: "2023",
    links: {
      github: "https://github.com",
      live: "https://example.com",
    },
  },
];

const experiences = [
  {
    id: 1,
    company: "TechCorp Solutions",
    role: "Senior UI/UX Designer & Blockchain Developer",
    period: "2023 - Present",
    location: "San Francisco, CA",
    type: "Full-time",
    description:
      "Leading the design and development of next-generation DeFi applications. Responsible for user research, interface design, and smart contract implementation.",
    achievements: [
      "Designed and launched 3 major DeFi products with over $50M TVL",
      "Reduced user onboarding time by 60% through improved UX flows",
      "Built and maintained smart contracts handling $100M+ in transactions",
    ],
    technologies: ["React", "Solidity", "Figma", "TypeScript", "Web3.js"],
  },
  {
    id: 2,
    company: "Blockchain Innovations Inc.",
    role: "Frontend Developer & UX Designer",
    period: "2022 - 2023",
    location: "Remote",
    type: "Full-time",
    description:
      "Developed user interfaces for blockchain applications and conducted user research to improve product adoption.",
    achievements: [
      "Increased user engagement by 40% through redesigned interfaces",
      "Implemented responsive designs across 5 different platforms",
      "Created comprehensive design system used across all products",
    ],
    technologies: ["Vue.js", "Tailwind CSS", "Sketch", "JavaScript", "Node.js"],
  },
];

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Figma",
  "Adobe Creative Suite",
  "Framer",
  "Solidity",
  "Web3.js",
  "Ethereum",
  "Smart Contracts",
];

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = ["home", "about", "projects", "experience", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleFormChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields are filled
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setSubmitStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      // Using Formspree for form handling
      const response = await fetch("https://formspree.io/f/xpwzgqpv", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Contact from ${formData.name}`,
          _replyto: formData.email,
        }),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });

        // Reset success message after 5 seconds
        setTimeout(() => {
          setSubmitStatus("idle");
        }, 5000);
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus("error");
      setErrorMessage(
        "Failed to send message. Please try again or contact me directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-h-screen bg-background max-w-screen font-mono">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-6"
      >
        <div className="max-w-7/10 mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side (Text) */}
          <div className="space-y-8 animate-fade-in text-center md:text-left">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <div className="-ml-1">{"I am a "}</div>
              <span className="text-primary">
                <div className="text-primary -mt-10 -ml-3">
                  <FlipWordsDemo />
                </div>
              </span>
              {" and "}
              <span className="text-primary">UI/UX Enthusiast</span>
            </h1>

            <TextGenerateEffectDemo
              text="Crafting digital experiences that blend thoughtful design with robust engineering."
              filter={true}
              duration={0.5}
              className="max-w-2xl leading-relaxed text-lg md:text-xl mx-auto md:mx-0"
            />

            <span className="mono text-sm block mt-2">
              {"// Held together by code, music and duct tapes..."}
            </span>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center md:items-start gap-4 pt-6">
              <button
                onClick={() => scrollToSection("projects")}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/80 transition-colors cursor-pointer"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="border border-border px-8 py-3 rounded-lg font-medium hover:bg-secondary hover:text-black transition-colors cursor-pointer"
              >
                Get In Touch
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center md:justify-start justify-center gap-6 pt-6">
              <a
                href="https://github.com/ayushkumar2601"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:hello@example.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Right Side (Canvas) */}
          <div className="flex justify-center md:justify-end mb-30">
            <div className="h-[300px] md:h-[400px] lg:h-[500px] w-full max-w-md brightness-200">
              <PixelatedCanvasDemo />
              <div></div>
            </div>
          </div>
        </div>

        {/* Scroll Down Arrow */}
        <div>
          <button
            onClick={() => scrollToSection("about")}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce"
          >
            <ArrowDown size={48} className="text-muted-foreground" />
          </button>
        </div>
      </section>
      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {"Passionate about creating digital experiences that matter. "}
              <span className="mono text-sm">{"// Code + Design = Magic"}</span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="aspect-square bg-secondary rounded-2xl flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <div className="w-24 h-24 bg-primary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">👨‍💻</span>
                </div>
                <p className="mono text-sm">Portrait Coming Soon</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Who I Am</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I'm a creative technologist who bridges the gap between
                  beautiful design and robust code. With a background in both
                  UI/UX design and blockchain development, I bring a unique
                  perspective to every project.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  My journey started with a fascination for how things work
                  under the hood, which led me to explore both the visual and
                  technical aspects of digital products.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-8 text-center">
              Skills & Technologies
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={skill}
                  className="bg-secondary/50 border border-border rounded-lg p-4 text-center hover:bg-secondary transition-colors"
                >
                  <span className="mono text-xs text-primary mb-2 block">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* <div className="relative overflow-hidden bg-background py-8 border-y border-border">
        <div className="ticker-wrapper">
          <div className="ticker-content">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className="ticker-text">
                GOOD DESIGN GREAT VIBES
              </span>
            ))}
          </div>
        </div>
      </div> */}

      {/* Projects Section */}
      <section
        id="projects"
        className="min-h-screen flex items-center py-20 px-6"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Projects</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {
                "A collection of my recent work spanning blockchain development, UI/UX design, and full-stack applications. "
              }
              <span className="mono text-sm">{"// Building the future"}</span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-secondary text-black rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <Github size={20} />
                      </a>
                    )}
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-secondary rounded-full text-black hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="mono text-xs text-primary bg-primary/10 px-2 py-1 rounded">
                      {project.category}
                    </span>
                    <span className="mono text-xs text-muted-foreground">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="mono text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="min-h-screen flex items-center py-20 px-6"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Experience</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {
                "My professional journey through design, development, and blockchain innovation. "
              }
              <span className="mono text-sm">
                {"// Building expertise one project at a time"}
              </span>
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border hidden md:block"></div>

            <div className="space-y-12">
              {experiences.map((experience, index) => (
                <div
                  key={experience.id}
                  className="relative flex items-start gap-8"
                >
                  <div className="hidden md:flex items-center justify-center w-16 h-16 bg-primary rounded-full border-4 border-background relative z-10 flex-shrink-0">
                    <span className="mono text-sm font-bold text-primary-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex-1 bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold mb-1">
                          {experience.role}
                        </h3>
                        <h4 className="text-lg text-primary font-medium">
                          {experience.company}
                        </h4>
                      </div>
                      <span className="mono text-sm bg-primary/10 text-primary px-2 py-1 rounded mt-2 md:mt-0 self-start">
                        {experience.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{experience.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{experience.location}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {experience.description}
                    </p>

                    <div className="mb-4">
                      <h5 className="font-semibold mb-2">Key Achievements:</h5>
                      <ul className="space-y-1">
                        {experience.achievements.map((achievement, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <span className="text-primary mono text-xs mt-1 flex-shrink-0">
                              {String(i + 1).padStart(2, "0")}.
                            </span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-semibold mb-2">Technologies Used:</h5>
                      <div className="flex flex-wrap gap-2">
                        {experience.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="mono text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        {" "}
        <BackgroundBeamsDemo />{" "}
      </section>

      {/* 
      <section
        id="contact"
        className="min-h-screen flex items-center py-20 px-6"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Contact</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {
                "Have a project in mind or just want to chat? I'd love to hear from you. "
              }
              <span className="mono text-sm">
                {"// Let's build something amazing together"}
              </span>
            </p>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="bg-card border border-border rounded-2xl p-8 space-y-6 max-w-2xl mx-auto"
          >
            
            {submitStatus === "success" && (
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 flex items-center gap-3">
                <CheckCircle
                  size={20}
                  className="text-green-500 flex-shrink-0"
                />
                <p className="text-green-500 text-sm">
                  ✅ Message sent successfully! I'll get back to you soon.
                </p>
              </div>
            )}

            {submitStatus === "error" && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 flex items-center gap-3">
                <AlertCircle size={20} className="text-red-500 flex-shrink-0" />
                <p className="text-red-500 text-sm">{errorMessage}</p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="block mono text-sm font-medium mb-2"
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block mono text-sm font-medium mb-2"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block mono text-sm font-medium mb-2"
              >
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleFormChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-none"
                placeholder="Tell me about your project or what you'd like to discuss..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send size={16} />
                </>
              )}
            </button>

            <p className="text-xs text-muted-foreground text-center">
              <span className="mono">{"// "}</span>
              Your information is safe and will never be shared with third
              parties.
            </p>
          </form>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              Or reach me directly at:
            </p>
            <a
              href="mailto:whokilledayush@gmail.com"
              className="mono text-primary hover:text-primary/80 transition-colors"
            >
              whokilledayush@gmail.com
            </a>
          </div>
        </div>
      </section>
      */}
    </div>
  );
}
