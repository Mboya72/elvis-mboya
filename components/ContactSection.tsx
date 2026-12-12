"use client";

import { FormEvent, useState } from "react";

export default function ContactSection() {
  // 1. Form State Management
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    telephone: "",
    subject: "",
    message: "",
  });

  // 2. Status State (idle, loading, success, error)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Simulate an API call (Replace this with your actual form submission logic)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Fake network delay
      console.log("Form Submitted:", formData);
      
      setStatus("success");
      setFormData({ name: "", email: "", telephone: "", subject: "", message: "" }); // Reset form
      
      // Reset success message after 3 seconds
      setTimeout(() => setStatus("idle"), 3000);
    } catch (error) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <section 
      id="book" 
      className="flex min-h-screen w-full items-center bg-[var(--foreground)] px-[4vw] py-16 lg:py-8 text-[#1a1a1a]"
    >
      <div className="mx-auto flex h-full w-full max-w-[1400px] flex-col gap-12 lg:flex-row lg:gap-16">
        
        {/* Left Column - Form */}
        <div className="flex w-full flex-col justify-center bg-[#1e1e1e] p-6 md:p-12 lg:h-full lg:w-1/2 lg:overflow-y-auto rounded-xl lg:rounded-none">
          <h2 className="mb-8 font-[family-name:var(--font-barlow)] text-4xl font-extrabold uppercase text-white md:text-5xl">
            Send a Message.
          </h2>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Name" 
              className="w-full border-b border-[#b8ff00] bg-transparent pb-3 text-sm text-white placeholder-gray-400 outline-none transition-colors focus:border-white"
            />
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Email Address" 
              className="w-full border-b border-[#b8ff00] bg-transparent pb-3 text-sm text-white placeholder-gray-400 outline-none transition-colors focus:border-white"
            />
            <input 
              type="tel" 
              name="telephone"
              value={formData.telephone}
              onChange={handleChange}
              placeholder="Telephone" 
              className="w-full border-b border-[#b8ff00] bg-transparent pb-3 text-sm text-white placeholder-gray-400 outline-none transition-colors focus:border-white"
            />
            <input 
              type="text" 
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="Subject" 
              className="w-full border-b border-[#b8ff00] bg-transparent pb-3 text-sm text-white placeholder-gray-400 outline-none transition-colors focus:border-white"
            />
            <textarea 
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Message" 
              rows={3}
              className="w-full resize-none border-b border-[#b8ff00] bg-transparent pb-3 text-sm text-white placeholder-gray-400 outline-none transition-colors focus:border-white"
            />
            
            <button 
              type="submit" 
              disabled={status === "loading"}
              className={`mt-4 w-full border border-[#b8ff00] px-8 py-4 font-[family-name:var(--font-dm-mono)] text-sm font-bold uppercase tracking-widest transition-colors md:w-auto
                ${status === "loading" 
                  ? "bg-[#b8ff00]/50 text-[#1e1e1e] cursor-not-allowed border-[#b8ff00]/50" 
                  : status === "success"
                  ? "bg-[#b8ff00] text-[#1e1e1e]"
                  : "text-white hover:bg-[#b8ff00] hover:text-[#1e1e1e]"
                }`}
            >
              {status === "loading" 
                ? "Sending..." 
                : status === "success" 
                ? "Message Sent!" 
                : "Submit Your Inquiry"}
            </button>
          </form>
        </div>

        {/* Right Column - Info */}
        <div className="flex w-full flex-col justify-center lg:h-full lg:w-1/2 lg:overflow-y-auto">
          {/* Header */}
          <div className="mb-4 flex items-center gap-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" fill="#b8ff00"/>
            </svg>
            <span className="font-[family-name:var(--font-barlow)] text-base font-bold uppercase tracking-wide text-[var(--background)]">
              Get in touch
            </span>
          </div>

          <h2 className="mb-4 font-[family-name:var(--font-barlow)] text-4xl font-black uppercase leading-[0.9] tracking-tight text-[var(--background)] sm:text-5xl md:text-6xl lg:text-7xl">
            Let's work together.
          </h2>

          <p className="mb-10 max-w-xl font-[family-name:var(--font-dm-mono)] text-xs leading-relaxed text-gray-400 md:text-sm">
            Whether you have a question, need assistance, or want to start a project, 
            I'm ready to assist you. Reach out to me through any of the channels below, 
            and I'll get back to you promptly.
          </p>

          <h3 className="mb-6 font-[family-name:var(--font-barlow)] text-xl font-bold uppercase text-[var(--background)] md:text-2xl">
            Contact Information
          </h3>

          {/* Updated Info Grid */}
          <div className="mb-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <h4 className="mb-2 font-[family-name:var(--font-barlow)] text-base font-bold uppercase tracking-wide text-[var(--background)]">
                Email Address
              </h4>
              <a href="mailto:hello@elvismboya.com" className="font-[family-name:var(--font-dm-mono)] text-sm font-bold text-[#b8ff00] hover:underline break-all">
                hello@elvismboya.com
              </a>
            </div>
            
            <div>
              <h4 className="mb-2 font-[family-name:var(--font-barlow)] text-base font-bold uppercase tracking-wide text-[var(--background)]">
                Phone Number
              </h4>
              <a href="tel:+254712345678" className="font-[family-name:var(--font-dm-mono)] text-sm font-bold text-[#b8ff00] hover:underline">
                +254 712 345 678
              </a>
            </div>
          </div>

          {/* Map Embed - Fully Interactive */}
          <div className="relative z-10 h-[250px] w-full shrink-0 overflow-hidden rounded-xl lg:h-[300px] lg:rounded-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255282.35853743783!2d36.68211341562125!3d-1.3028606547839568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(100%)" }}
              allowFullScreen={true} // Allow fullscreen map
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Location"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}