

import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { Github, Linkedin } from "lucide-react";

export const Hero = () => {
  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/yadavdivyanshu7",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/divyanshu-yadav-81515532/",
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      
      {/* ========== BACKGROUND ANIMATIONS (Option 1 + 2 Combined) ========== */}
      
      {/* 1. Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/10 animate-gradient" />
      
      {/* 2. Animated Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#20b2a6_1px,transparent_1px)] [background-size:40px_40px] opacity-10 animate-grid-scroll" />
      
      {/* 3. Floating Orbs (Option 1) */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float-delayed" />
      <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-float-slow" />
      
      {/* 4. Moving Lines (Option 2) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-slide-x" />
        <div className="absolute top-2/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-slide-x-reverse" />
        <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-slide-x" style={{ animationDuration: "10s" }} />
      </div>
      
      {/* 5. Radial Glow Center */}
      <div className="absolute inset-0 bg-radial-gradient opacity-20 animate-glow-pulse pointer-events-none" />
      
      {/* 6. Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50 pointer-events-none" />

      {/* ========== REST OF YOUR CONTENT ========== */}
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Text */}
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="animate-fade-in mt-20 md:mt-24">
              <span className="inline-flex items-center gap-2 px-4 py-3 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Software Engineer
              </span>
            </div>

            {/* Heading */}
            <h1 className="mt-6 text-5xl md:text-6xl font-bold text-white leading-tight animate-fade-in">
              Hi, I'm{" "}
              <span className="text-primary bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
                Divyanshu Yadav
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-lg text-gray-300 max-w-xl animate-fade-in">
              Passionate Full Stack Developer focused on building modern,
              responsive, and high-performance web applications.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4 animate-fade-in">
              <AnimatedBorderButton />
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-8 animate-fade-in">
              <span className="text-sm text-gray-400">Follow Me</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full border border-primary/30 text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Side - Profile Image */}
          <div className="animate-fade-in" style={{ animationDelay: "300ms" }}>
            <div className="relative max-w-md mx-auto">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse-glow" />
              
              {/* Image Card */}
              <div className="relative glass rounded-3xl p-2 glow-border hover:scale-[1.02] transition-transform duration-300">
                <img
                  src="/hero.jpeg"
                  alt="Divyanshu Yadav"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                  onError={(e) => {
                    e.currentTarget.src = "https://via.placeholder.com/400x500";
                  }}
                />
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};