"use client";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Navbar({ activeSection }: any) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const sections = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Projects", id: "projects" },
    { name: "Experience", id: "experience" },
    { name: "Contact", id: "contact" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Add blur/background after scrolling a bit
      setIsScrolled(currentScrollY > 50);

      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-transform duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : "bg-transparent",
        showNavbar ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div className="w-full mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection("home")}
            className="relative group text-lg font-light font-mono hover:text-secondary transition-colors flex items-center"
          >
            Ayush.DesignFolio
          </button>

          <div className="hidden md:flex items-center space-x-8 font-mono">
            {sections.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.id)}
                className={cn(
                  "relative group text-sm font-medium transition-colors cursor-pointer",
                  activeSection === item.id
                    ? "text-white"
                    : "text-muted-foreground hover:text-gray-500"
                )}
              >
                {item.name}
                <span
                  className={cn(
                    "absolute left-0 -bottom-1 h-[2px] bg-secondary transition-all duration-300",
                    activeSection === item.id
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
