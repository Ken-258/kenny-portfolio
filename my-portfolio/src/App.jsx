import React, { useState, useEffect } from 'react';

const Portfolio = () => {

  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  

  // Form states
  const [formStatus, setFormStatus] = useState("");
  const [errors, setErrors] = useState({}); // New state to track field errors

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    
    // 1. Gather the data
    const formData = new FormData(event.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    // 2. Custom Validation Logic
    const newErrors = {};
    
    if (!name || name.trim() === "") {
      newErrors.name = "Name is required";
    }
    
    if (!email || email.trim() === "") {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      // Regex checks for basic email format (something@something.com)
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!subject) {
      newErrors.subject = "Please select a subject";
    }
    
    if (!message || message.trim() === "") {
      newErrors.message = "Message cannot be empty";
    }

    // 3. If there are errors, stop here and show them
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return; 
    }

    // 4. If everything is good, clear errors and send!
    setErrors({});
    setFormStatus("Sending...");
    
    // Ensure your access key is correct here:
    formData.append("access_key", "52f4174e-06f4-4f5c-b1f3-e42f3c7ff226");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setFormStatus("Message sent successfully! I'll get back to you soon.");
        event.target.reset(); // Clears the form fields
        
        setTimeout(() => setFormStatus(""), 5000);
      } else {
        setFormStatus("Oops! Something went wrong. Please try again.");
        setTimeout(() => setFormStatus(""), 5000);
      }
    } catch (error) {
      setFormStatus("Oops! Something went wrong. Please try again.");
      setTimeout(() => setFormStatus(""), 5000);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      // Hide nav if scrolling down (and past the very top), show if scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsNavVisible(false);
      } else {
        setIsNavVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);
  
  return (
    <div className="min-h-screen bg-[#111111] text-white font-sans selection:bg-[#0156ef] selection:text-white">
      
     {/* --- FLOATING NAVIGATION BAR --- */}
      <nav 
        className={`fixed top-6 left-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl bg-zinc-900/80 backdrop-blur-md border border-zinc-800 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between shadow-2xl transition-transform duration-300 ${
          isNavVisible ? "-translate-x-1/2 translate-y-0" : "-translate-x-1/2 -translate-y-[150%]"
        }`}
      >
        {/* Top Row: Logo & Hamburger Toggle */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="px-2">
            {/* Change this src back to your actual logo path! */}
            <img src="/white.svg" alt="Kenny Tembe Logo" className="h-6 w-auto object-contain" />
          </div>
          
          {/* Hamburger Icon (Only visible on Mobile) */}
          <button 
            className="md:hidden text-zinc-400 hover:text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
            )}
          </button>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 lg:gap-8 text-zinc-400 font-medium text-sm lg:text-base">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#experience" className="hover:text-white transition-colors">Experience</a>
          <a href="#tools" className="hover:text-white transition-colors">Tools</a>
          <a href="#motivations" className="hover:text-white transition-colors">Motivations</a>
        </div>

        {/* Desktop Resume Button */}
        <button className="hidden md:block bg-white text-black px-6 py-2 rounded-lg font-bold text-sm hover:ring-2 hover:ring-[#0156ef] hover:ring-offset-2 hover:ring-offset-[#111111] transition-all">
          RESUME
        </button>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden flex flex-col gap-4 mt-6 pb-2 px-2 text-zinc-400 font-medium">
            <a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors">Home</a>
            <a href="#projects" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors">Projects</a>
            <a href="#experience" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors">Experience</a>
            <a href="#tools" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors">Tools</a>
            <a href="#motivations" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors">Motivations</a>
            
            <button className="bg-white text-black w-full py-3 mt-2 rounded-lg font-bold text-sm hover:ring-2 hover:ring-[#0156ef] hover:ring-offset-2 hover:ring-offset-[#111111] transition-all">
              RESUME
            </button>
          </div>
        )}
      </nav>

      {/* --- MAIN LAYOUT WRAPPER --- */}
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row gap-12 lg:gap-20">

       {/* --- LEFT SIDE (Completely Static, Compact & Centered Card) --- */}
        <aside className="w-full md:w-[320px] lg:w-[340px] shrink-0 md:h-screen md:sticky md:top-0 flex items-center justify-center pt-24 md:pt-0">
          
          <div className="w-full bg-white rounded-3xl p-6 text-black flex flex-col items-center text-center shadow-xl">
            
            {/* Profile Picture */}
            <div className="w-48 h-48 bg-[#1a1a1a] rounded-2xl mb-5 overflow-hidden flex items-center justify-center">
               <img 
                 src="/ken.png" 
                 alt="Kenny Tembe" 
                 
                 className="w-full h-full object-cover scale-[1.1] transition-all duration-500" 
               />
            </div>
            
            <h1 className="text-2xl font-bold tracking-tight mb-2">Kenny Tembe</h1>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              A Software Engineer & Designer crafting intentional, human-centered digital experiences.
            </p>

           {/* Social Icons */}
            <div className="flex gap-3 mb-6">
              
             {/* Behance */}
              <a href="https://www.behance.net/kennytembe" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-zinc-200 rounded-full flex items-center justify-center text-zinc-800 hover:ring-1 hover:ring-[#0156ef] hover:text-[#0156ef] transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px]" fill="currentColor" shapeRendering="geometricPrecision" textRendering="geometricPrecision" imageRendering="optimizeQuality" fillRule="evenodd" clipRule="evenodd" viewBox="0 0 640 640">
                  <path d="M185.577 119.517c18.862 0 35.847 1.642 51.331 5.008 15.52 3.236 28.63 8.752 39.757 16.24 10.996 7.512 19.476 17.516 25.748 29.989 6 12.354 9 27.862 9 46.229 0 19.878-4.476 36.355-13.512 49.63-9.118 13.24-22.358 24-40.122 32.516 24.236 6.993 42.118 19.24 54.118 36.627 11.989 17.516 17.753 38.504 17.753 63.225 0 19.996-3.886 37.11-11.469 51.615-7.748 14.634-18.248 26.492-31.11 35.634-12.993 9.236-27.993 15.992-44.753 20.363-16.642 4.346-33.756 6.626-51.45 6.626H0V119.553l185.601.012-.023-.048zm232.042 31.76h159.616v38.883l-159.616-.012v-38.883.012zm35.469 293.448c11.764 11.469 28.63 17.233 50.646 17.233 15.745 0 29.516-4.016 40.867-12.012 11.35-7.996 18.248-16.465 20.882-25.229l68.965.012c-11.126 34.347-27.874 58.749-50.859 73.5-22.642 14.753-50.35 22.241-82.5 22.241-22.524 0-42.627-3.65-60.757-10.772-18.119-7.24-33.237-17.35-45.993-30.638-12.366-13.24-22.11-28.984-28.996-47.493-6.756-18.354-10.229-38.752-10.229-60.744 0-21.367 3.52-41.245 10.477-59.623 7.122-18.52 16.878-34.359 29.87-47.753 12.98-13.382 28.229-24 46.24-31.748 17.883-7.76 37.631-11.646 59.505-11.646 24.107 0 45.225 4.642 63.356 14.126 18 9.355 32.87 21.993 44.492 37.749 11.646 15.768 19.878 33.874 25.004 54.107 5.126 20.232 6.875 41.35 5.469 63.508H433.706c0 22.359 7.512 43.76 19.358 55.1l.024.082zm89.871-149.707c-9.236-10.24-25.122-15.874-44.233-15.874-12.52 0-22.866 2.114-31.11 6.366-8.115 4.229-14.752 9.473-19.878 15.745-4.997 6.248-8.516 13.004-10.465 20.102-1.996 6.874-3.236 13.24-3.65 18.756l127.502-.012c-1.878-19.984-8.752-34.736-18.118-45.106l-.047.023zm-368.662-16.524c15.355 0 28.099-3.65 38.091-11.008 9.992-7.24 14.752-19.24 14.752-35.752 0-9.106-1.63-16.76-4.878-22.642-3.354-5.87-7.76-10.512-13.37-13.748-5.516-3.355-11.74-5.646-19.099-6.886-7.122-1.358-14.634-1.984-22.24-1.984H86.576v91.973h87.745l-.024.047zm4.748 167.59c8.528 0 16.642-.757 24.213-2.528 7.748-1.748 14.634-4.359 20.363-8.35 5.752-3.887 10.641-8.989 14.114-15.745 3.52-6.638 5.126-15.118 5.126-25.477 0-20.232-5.764-34.748-17.114-43.512-11.351-8.646-26.47-12.874-45.214-12.874H86.552V445.93l92.493-.012v.165z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a href="https://www.linkedin.com/in/kenny-tembe-9228592b0/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-zinc-200 rounded-full flex items-center justify-center text-zinc-800 hover:ring-1 hover:ring-[#0156ef] hover:text-[#0156ef] transition-all">
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>

              {/* Instagram */}
              <a href="https://www.instagram.com/weri.jpg?igsh=MWxxcWN0Znl0dzhhZg==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-zinc-200 rounded-full flex items-center justify-center text-zinc-800 hover:ring-1 hover:ring-[#0156ef] hover:text-[#0156ef] transition-all">
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>

              {/* GitHub */}
              <a href="https://github.com/Ken-258" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-zinc-200 rounded-full flex items-center justify-center text-zinc-800 hover:ring-1 hover:ring-[#0156ef] hover:text-[#0156ef] transition-all">
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              </a>

            </div>

            {/* Contact Button */}
            <a href="#contact" className="w-full py-3.5 bg-black text-white rounded-xl font-medium hover:ring-2 hover:ring-black hover:ring-offset-2 transition-all block text-center">
              Contact Me
            </a>
          </div>
        </aside>

        {/* --- RIGHT SIDE (Scrollable Content) --- */}
        <main className="flex-1 pt-8 md:pt-32 pb-20">
          
          {/* Hero Section */}
          <section id="home" className="mb-32 scroll-mt-32">
            <div className="relative flex flex-col">
              <h2 className="text-7xl md:text-8xl lg:text-[7rem] font-black uppercase leading-[0.85] tracking-tighter">
                Software
              </h2>
              <h2 className="text-7xl md:text-8xl lg:text-[7rem] font-black uppercase leading-[0.85] tracking-tighter text-[#2a2a2a]">
                Engineer
              </h2>
            </div>

           <p className="mt-10 text-zinc-400 text-lg md:text-xl max-w-xl leading-relaxed">
              Bridging the gap between compelling visual design and robust software engineering. 
              I build full-stack web applications and digital infrastructures rooted in the philosophy of "technology with intention." My goal is to simplify complex processes and craft digital pathways that elevate the user experience.
            </p>

            {/* Hybrid SE & Design Skill Chips */}
            <div className="mt-10 flex flex-wrap gap-3">
               {['Full-Stack Development', 'UI/UX Design', 'Digital Infrastructure', 'Brand Identity'].map(tag => (
                 <span key={tag} className="px-5 py-2.5 rounded-full border border-zinc-800 bg-[#1a1a1a] text-zinc-300 text-sm hover:ring-1 hover:ring-[#0156ef] transition-all cursor-pointer">
                   {tag}
                 </span>
               ))}
            </div>
          </section>

          {/* --- RECENT PROJECTS SECTION --- */}
          <section id="projects" className="mb-32 scroll-mt-32">
            
            <div className="relative flex flex-col mb-16 mt-10">
              <h2 className="text-6xl md:text-7xl lg:text-[6rem] font-black uppercase leading-[0.85] tracking-tighter">
                Recent
              </h2>
              <h2 className="text-6xl md:text-7xl lg:text-[6rem] font-black uppercase leading-[0.85] tracking-tighter text-[#2a2a2a]">
                Projects
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Project 1: AZ Solutions (Live) */}
              {/* Substitua o href pelo link real do site da AZ Solutions */}
              <a href="https://azd-mz.digital" target="_blank" rel="noopener noreferrer" className="group rounded-3xl bg-[#1a1a1a] overflow-hidden hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 flex flex-col relative block cursor-pointer">
                {/* Etiqueta LIVE */}
                <div className="absolute top-5 right-5 bg-zinc-900/90 backdrop-blur-sm border border-zinc-800 px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold text-white z-10 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)] animate-pulse"></span>
                  Live
                </div>
                <div className="h-64 bg-zinc-800 overflow-hidden relative">
                   <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop" alt="AZ Solutions Platform" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <h4 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-[#0156ef] transition-colors">AZ Solutions Website</h4>
                  <p className="text-zinc-400 text-sm">Corporate Web Platform • React, Tailwind CSS</p>
                </div>
              </a>

              {/* Project 2: Kultura App (Ongoing) */}
              <div className="group rounded-3xl bg-[#1a1a1a] overflow-hidden hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 flex flex-col relative">
                {/* Etiqueta ONGOING */}
                <div className="absolute top-5 right-5 bg-zinc-900/90 backdrop-blur-sm border border-zinc-800 px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold text-white z-10 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)] animate-pulse"></span>
                  Ongoing
                </div>
                <div className="h-64 bg-zinc-800 overflow-hidden relative">
                   <img src="https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=600&auto=format&fit=crop" alt="Kultura App" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <h4 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-[#0156ef] transition-colors">Kultura App MVP</h4>
                  <p className="text-zinc-400 text-sm">Mobile & Web App • Flutter, React</p>
                </div>
              </div>

              {/* Project 3: ML Weight Prediction (GitHub) */}
              <a href="https://github.com/Ken-258" target="_blank" rel="noopener noreferrer" className="group rounded-3xl bg-[#1a1a1a] overflow-hidden hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 flex flex-col relative block cursor-pointer">
                {/* Etiqueta GITHUB */}
                <div className="absolute top-5 right-5 bg-zinc-900/90 backdrop-blur-sm border border-zinc-800 px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold text-white z-10 shadow-lg">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/></svg>
                  GitHub
                </div>
                <div className="h-64 bg-zinc-800 overflow-hidden relative">
                   {/* Pode trocar a imagem no futuro para uma captura de ecrã dos gráficos ou código */}
                   <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop" alt="Weight Prediction ML" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <h4 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-[#0156ef] transition-colors">Weight Prediction ML</h4>
                  <p className="text-zinc-400 text-sm">Machine Learning Model • Python, Scikit-Learn</p>
                </div>
              </a>

              {/* Project 4: Smart Irrigation (GitHub) */}
              <a href="https://github.com/Ken-258" target="_blank" rel="noopener noreferrer" className="group rounded-3xl bg-[#1a1a1a] overflow-hidden hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 flex flex-col relative block cursor-pointer">
                {/* Etiqueta GITHUB */}
                <div className="absolute top-5 right-5 bg-zinc-900/90 backdrop-blur-sm border border-zinc-800 px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold text-white z-10 shadow-lg">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/></svg>
                  GitHub
                </div>
                <div className="h-64 bg-zinc-800 overflow-hidden relative">
                   <img src="https://images.unsplash.com/photo-1558449028-b53a39d100fc?q=80&w=600&auto=format&fit=crop" alt="Smart Irrigation" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <h4 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-[#0156ef] transition-colors">Smart Irrigation IoT</h4>
                  <p className="text-zinc-400 text-sm">IoT System • ESP8266, Arduino, ThingSpeak API</p>
                </div>
              </a>

            </div>
          </section>

          {/* --- EXPERIENCE SECTION --- */}
          <section id="experience" className="mb-32 scroll-mt-32">
            
            <div className="relative flex flex-col mb-12 mt-10">
              <h2 className="text-6xl md:text-7xl lg:text-[6rem] font-black uppercase leading-[0.85] tracking-tighter">
                Professional
              </h2>
              <h2 className="text-6xl md:text-7xl lg:text-[6rem] font-black uppercase leading-[0.85] tracking-tighter text-[#2a2a2a]">
                Experience
              </h2>
            </div>

            <div className="flex flex-col gap-5">
              
              {/* Current Experience Card */}
              <div className="group relative rounded-3xl bg-[#1a1a1a] p-8 border border-transparent hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="absolute top-8 right-8 text-zinc-500 group-hover:text-white transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                </div>
                
                <h3 className="text-2xl font-bold mb-1 text-white">Kiinara Interactive Solutions</h3>
                <div className="text-zinc-300 font-medium mb-3">Graphic Designer & Web Developer</div>
                <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl mb-6">
                  Spearheading visual design and web engineering initiatives. Managing social media content and brand identity for diverse clients including Camy Wellness & Spa, ZL Nail Studio, and Estaleiro Central Matutuine. Designing, developing, and deploying modern web platforms and landing pages, featuring completed platforms for AZ Solutions and active development for Camy Travel.
                </p>
                <div className="text-zinc-500 text-xs font-semibold tracking-wider uppercase">
                  May 2025 — Present
                </div>
              </div>

              {/* Experience Card 2 */}
              <div className="group relative rounded-3xl bg-[#1a1a1a] p-8 border border-transparent hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="absolute top-8 right-8 text-zinc-500 group-hover:text-white transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                </div>
                
                <h3 className="text-2xl font-bold mb-1 text-white">Arco-Ires International School</h3>
                <div className="text-zinc-300 font-medium mb-3">Graphic Designer</div>
                <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl mb-6">
                  Designed and executed a wide range of graphic assets to support school events and marketing campaigns. Managed multiple concurrent design projects, consistently meeting all milestones.
                </p>
                <div className="text-zinc-500 text-xs font-semibold tracking-wider uppercase">
                  Dec 2023 — May 2024
                </div>
              </div>

              {/* Experience Card 3 */}
              <div className="group relative rounded-3xl bg-[#1a1a1a] p-8 border border-transparent hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="absolute top-8 right-8 text-zinc-500 group-hover:text-white transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                </div>
                
                <h3 className="text-2xl font-bold mb-1 text-white">Krosland Logistics LLC</h3>
                <div className="text-zinc-300 font-medium mb-3">Junior Graphic Designer</div>
                <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl mb-6">
                  Maintained brand consistency across digital and print materials. Created and managed a library of digital assets, ensuring a unified visual style for all future design projects.
                </p>
                <div className="text-zinc-500 text-xs font-semibold tracking-wider uppercase">
                  Jul 2023 — Oct 2023
                </div>
              </div>

            </div>
          </section>

          {/* --- PREMIUM TOOLS / TECH STACK SECTION --- */}
          <section id="tools" className="mb-32 scroll-mt-32">
            
            <div className="relative flex flex-col mb-12 mt-10">
              <h2 className="text-6xl md:text-7xl lg:text-[6rem] font-black uppercase leading-[0.85] tracking-tighter">
                Technology
              </h2>
              <h2 className="text-6xl md:text-7xl lg:text-[6rem] font-black uppercase leading-[0.85] tracking-tighter text-[#2a2a2a]">
                Stack
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1">
              
              <div className="group rounded-2xl p-3 flex items-center gap-4 hover:bg-[#1a1a1a] hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shrink-0 p-3 shadow-sm">
                  <img src="https://cdn.simpleicons.org/figma/F24E1E" alt="Figma" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-0.5">Figma</h4>
                  <p className="text-zinc-500 text-sm">UI/UX Design Tool</p>
                </div>
              </div>

              <div className="group rounded-2xl p-3 flex items-center gap-4 hover:bg-[#1a1a1a] hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shrink-0 p-2.5 shadow-sm">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/4/4c/Adobe_Creative_Cloud_rainbow_icon.svg" alt="Adobe Suite" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-0.5">Adobe Suite</h4>
                  <p className="text-zinc-500 text-sm">Comprehensive Design</p>
                </div>
              </div>

              <div className="group rounded-2xl p-3 flex items-center gap-4 hover:bg-[#1a1a1a] hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shrink-0 p-3 shadow-sm">
                  <img src="https://cdn.simpleicons.org/react/61DAFB" alt="React" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-0.5">React</h4>
                  <p className="text-zinc-500 text-sm">Frontend Framework</p>
                </div>
              </div>

              <div className="group rounded-2xl p-3 flex items-center gap-4 hover:bg-[#1a1a1a] hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shrink-0 p-3 shadow-sm">
                  <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" alt="Tailwind CSS" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-0.5">Tailwind CSS</h4>
                  <p className="text-zinc-500 text-sm">Utility-First Styling</p>
                </div>
              </div>

              <div className="group rounded-2xl p-3 flex items-center gap-4 hover:bg-[#1a1a1a] hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shrink-0 p-3 shadow-sm">
                  <img src="https://cdn.simpleicons.org/nodedotjs/339933" alt="Node.js" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-0.5">Node.js</h4>
                  <p className="text-zinc-500 text-sm">Backend Runtime</p>
                </div>
              </div>

              <div className="group rounded-2xl p-3 flex items-center gap-4 hover:bg-[#1a1a1a] hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shrink-0 p-3 shadow-sm">
                  <img src="https://cdn.simpleicons.org/python/3776AB" alt="Python" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-0.5">Python</h4>
                  <p className="text-zinc-500 text-sm">Programming Language</p>
                </div>
              </div>

              <div className="group rounded-2xl p-3 flex items-center gap-4 hover:bg-[#1a1a1a] hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shrink-0 p-3 shadow-sm">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" alt="Java" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-0.5">Java</h4>
                  <p className="text-zinc-500 text-sm">Enterprise Applications</p>
                </div>
              </div>

              <div className="group rounded-2xl p-3 flex items-center gap-4 hover:bg-[#1a1a1a] hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shrink-0 p-3 shadow-sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#2a2a2a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full transition-colors">
                    <rect x="8" y="2" width="8" height="8" rx="1"/>
                    <path d="M12 10v3"/>
                    <path d="M6 13h12"/>
                    <path d="M6 13v3"/>
                    <path d="M18 13v3"/>
                    <rect x="2" y="16" width="8" height="8" rx="1"/>
                    <rect x="14" y="16" width="8" height="8" rx="1"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-0.5">OOP</h4>
                  <p className="text-zinc-500 text-sm">Software Architecture</p>
                </div>
              </div>

              <div className="group rounded-2xl p-3 flex items-center gap-4 hover:bg-[#1a1a1a] hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shrink-0 p-3 shadow-sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#2a2a2a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full transition-colors">
                    <line x1="8" y1="6" x2="21" y2="6"></line>
                    <line x1="8" y1="12" x2="21" y2="12"></line>
                    <line x1="8" y1="18" x2="21" y2="18"></line>
                    <line x1="3" y1="6" x2="3.01" y2="6"></line>
                    <line x1="3" y1="12" x2="3.01" y2="12"></line>
                    <line x1="3" y1="18" x2="3.01" y2="18"></line>
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-0.5">Data Structures</h4>
                  <p className="text-zinc-500 text-sm">Algorithm Optimization</p>
                </div>
              </div>

              <div className="group rounded-2xl p-3 flex items-center gap-4 hover:bg-[#1a1a1a] hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shrink-0 p-3 shadow-sm">
                  <img src="https://cdn.simpleicons.org/git/F05032" alt="Git" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-0.5">Git</h4>
                  <p className="text-zinc-500 text-sm">Version Control</p>
                </div>
              </div>

            </div>
          </section>

          {/* --- MOTIVATIONS SECTION --- */}
          <section id="motivations" className="mb-32 scroll-mt-32">
            
            <div className="relative flex flex-col mb-12 mt-10">
              <h2 className="text-6xl md:text-7xl lg:text-[6rem] font-black uppercase leading-[0.85] tracking-tighter">
                My
              </h2>
              <h2 className="text-6xl md:text-7xl lg:text-[6rem] font-black uppercase leading-[0.85] tracking-tighter text-[#2a2a2a]">
                Motivations
              </h2>
            </div>

            <div className="flex flex-col gap-6">
              
              <div className="group relative rounded-3xl bg-[#161616] p-8 hover:bg-[#1a1a1a] border border-transparent hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="absolute top-8 right-8 text-zinc-500 group-hover:text-white transition-opacity">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-white pr-12">
                  Technology with Intention
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-3xl">
                  I believe that technology shouldn't accelerate chaos; it must be a deliberate tool to help us arrive at a better future. My drive as an engineer and designer is rooted in creating thoughtful, human-centered digital solutions. I aim to build products that cut through the noise, simplify complex processes, and ultimately give people back their time to focus on what matters.
                </p>
                <div className="flex justify-between items-center text-zinc-500 text-sm font-medium">
                  <span>Core Philosophy</span>
                  <span>Human-Centered Design</span>
                </div>
              </div>

              <div className="group relative rounded-3xl bg-[#161616] p-8 hover:bg-[#1a1a1a] border border-transparent hover:ring-1 hover:ring-[#0156ef] transition-all duration-300 cursor-pointer">
                <div className="absolute top-8 right-8 text-zinc-500 group-hover:text-white transition-opacity">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-white pr-12">
                  Building Digital Pathways
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-3xl">
                  Beyond writing code or designing beautiful interfaces, I am deeply motivated by the structural impact of technology. My goal is to engineer the foundational digital infrastructure that connects everyday services. By ensuring these systems operate seamlessly and with clear purpose, I strive to elevate the quality of life and create a more connected ecosystem for the communities that use them.
                </p>
                <div className="flex justify-between items-center text-zinc-500 text-sm font-medium">
                  <span>Structural Impact</span>
                  <span>Digital Infrastructure</span>
                </div>
              </div>

            </div>
          </section>

         {/* --- CONTACT / LET'S WORK TOGETHER SECTION --- */}
          <section id="contact" className="mb-10 scroll-mt-32">
            <div className="relative flex flex-col mb-12 mt-10">
              <h2 className="text-6xl md:text-7xl lg:text-[6rem] font-black uppercase leading-[0.85] tracking-tighter">
                Let's Work
              </h2>
              <h2 className="text-6xl md:text-7xl lg:text-[6rem] font-black uppercase leading-[0.85] tracking-tighter text-[#2a2a2a]">
                Together
              </h2>
            </div>

            <form 
              onSubmit={handleFormSubmit}
              noValidate // Turns off default browser popups
              className="flex flex-col gap-6 max-w-3xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name Input */}
                <div className="flex flex-col gap-2">
                  <label className="text-zinc-400 text-sm">Name</label>
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Your Name" 
                    className={`w-full bg-[#1a1a1a] text-white p-4 rounded-xl border focus:outline-none transition-all ${
                      errors.name 
                        ? "border-red-500 focus:ring-1 focus:ring-red-500" 
                        : "border-transparent focus:ring-1 focus:ring-[#0156ef]"
                    }`}
                  />
                  {errors.name && <span className="text-red-500 text-xs font-medium">{errors.name}</span>}
                </div>

                {/* Email Input */}
                <div className="flex flex-col gap-2">
                  <label className="text-zinc-400 text-sm">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    placeholder="Your@email.com" 
                    className={`w-full bg-[#1a1a1a] text-white p-4 rounded-xl border focus:outline-none transition-all ${
                      errors.email 
                        ? "border-red-500 focus:ring-1 focus:ring-red-500" 
                        : "border-transparent focus:ring-1 focus:ring-[#0156ef]"
                    }`}
                  />
                  {errors.email && <span className="text-red-500 text-xs font-medium">{errors.email}</span>}
                </div>
              </div>

              {/* Subject Dropdown */}
              <div className="flex flex-col gap-2">
                <label className="text-zinc-400 text-sm">Subject</label>
                <select 
                  name="subject"
                  defaultValue=""
                  className={`w-full bg-[#1a1a1a] text-zinc-400 p-4 rounded-xl border focus:outline-none transition-all cursor-pointer appearance-none ${
                    errors.subject 
                      ? "border-red-500 focus:ring-1 focus:ring-red-500" 
                      : "border-transparent focus:ring-1 focus:ring-[#0156ef]"
                  }`}
                >
                  <option value="" disabled>Select a subject...</option>
                  <option value="Web Development">Web Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Consulting">Consulting</option>
                  <option value="Other">Other</option>
                </select>
                {errors.subject && <span className="text-red-500 text-xs font-medium">{errors.subject}</span>}
              </div>

              {/* Message Textarea */}
              <div className="flex flex-col gap-2">
                <label className="text-zinc-400 text-sm">Message</label>
                <textarea 
                  name="message"
                  placeholder="Tell me about your project..." 
                  rows="6"
                  className={`w-full bg-[#1a1a1a] text-white p-4 rounded-xl border focus:outline-none transition-all resize-y ${
                    errors.message 
                      ? "border-red-500 focus:ring-1 focus:ring-red-500" 
                      : "border-transparent focus:ring-1 focus:ring-[#0156ef]"
                  }`}
                ></textarea>
                {errors.message && <span className="text-red-500 text-xs font-medium">{errors.message}</span>}
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={formStatus === "Sending..."}
                className="w-full py-4 mt-2 bg-[#0156ef] text-white rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {formStatus === "Sending..." ? "Sending..." : "Submit"}
              </button>

              {/* Status Message Display */}
              {formStatus && formStatus !== "Sending..." && (
                <div className={`text-center p-4 rounded-xl text-sm font-medium ${formStatus.includes("successfully") ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}>
                  {formStatus}
                </div>
              )}
            </form>
          </section>

          {/* Simple Footer */}
          <footer className="mt-20 pt-8 border-t border-zinc-900 text-center text-zinc-600 text-sm">
            <p>© {new Date().getFullYear()} Kenny Tembe. A pathway for a better future</p>
          </footer>

        </main>
      </div>
    </div>
  );
};

export default Portfolio;