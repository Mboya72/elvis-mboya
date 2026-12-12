"use client";

import { FormEvent } from "react";

export default function ContactSection() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
  };

  return (
    <section 
      id="book" 
      className="flex h-screen w-full items-center overflow-hidden bg-[var(--foreground)] px-[4vw] py-8 text-[#1a1a1a]"
    >
      <div className="mx-auto flex h-full max-h-full w-full max-w-[1400px] flex-col gap-8 lg:flex-row lg:gap-16">
        
        {/* Left Column - Form */}
        <div className="flex h-full w-full flex-col justify-center overflow-y-auto bg-[#1e1e1e] p-8 md:p-12 lg:w-1/2">
          <h2 className="mb-8 font-[family-name:var(--font-barlow)] text-4xl font-extrabold uppercase text-white md:text-5xl">
            Send a Message.
          </h2>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <input 
              type="text" 
              placeholder="Name" 
              className="w-full border-b border-[#b8ff00] bg-transparent pb-3 text-sm text-white placeholder-gray-400 outline-none transition-colors focus:border-white"
            />
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full border-b border-[#b8ff00] bg-transparent pb-3 text-sm text-white placeholder-gray-400 outline-none transition-colors focus:border-white"
            />
            <input 
              type="tel" 
              placeholder="Telephone" 
              className="w-full border-b border-[#b8ff00] bg-transparent pb-3 text-sm text-white placeholder-gray-400 outline-none transition-colors focus:border-white"
            />
            <input 
              type="text" 
              placeholder="Subject" 
              className="w-full border-b border-[#b8ff00] bg-transparent pb-3 text-sm text-white placeholder-gray-400 outline-none transition-colors focus:border-white"
            />
            <textarea 
              placeholder="Message" 
              rows={3}
              className="w-full resize-none border-b border-[#b8ff00] bg-transparent pb-3 text-sm text-white placeholder-gray-400 outline-none transition-colors focus:border-white"
            />
            
            <button 
              type="submit" 
              className="mt-4 w-full border border-[#b8ff00] px-8 py-4 font-[family-name:var(--font-dm-mono)] text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#b8ff00] hover:text-[#1e1e1e] md:w-auto"
            >
              Submit Your Inquiry
            </button>
          </form>
        </div>

        {/* Right Column - Info */}
        <div className="flex h-full w-full flex-col justify-center overflow-y-auto lg:w-1/2">
          {/* Header */}
          <div className="mb-4 flex items-center gap-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" fill="#b8ff00"/>
            </svg>
            <span className="font-[family-name:var(--font-barlow)] text-base font-bold uppercase tracking-wide">
              Get in touch
            </span>
          </div>

          <h2 className="mb-4 font-[family-name:var(--font-barlow)] text-5xl font-black uppercase leading-[0.9] tracking-tight md:text-6xl lg:text-7xl">
            We're here to help.
          </h2>

          <p className="mb-8 max-w-xl font-[family-name:var(--font-dm-mono)] text-xs leading-relaxed text-gray-600 md:text-sm">
            Whether you have a question, need assistance, or want to start a project, our 
            team is ready to assist you. Reach out to us through any of the channels below, 
            and we'll get back to you promptly.
          </p>

          <h3 className="mb-6 font-[family-name:var(--font-barlow)] text-xl font-bold uppercase md:text-2xl">
            Our Contact Information
          </h3>

          {/* Info Grid */}
          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h4 className="mb-1 font-[family-name:var(--font-barlow)] text-base font-bold uppercase tracking-wide">
                Email Address
              </h4>
              <a href="mailto:contact@aureliacreative.com" className="font-[family-name:var(--font-dm-mono)] text-xs font-bold text-[#0000ee] hover:underline md:text-sm">
                contact@aureliacreative.com
              </a>
            </div>
            
            <div>
              <h4 className="mb-1 font-[family-name:var(--font-barlow)] text-base font-bold uppercase tracking-wide">
                Phone Number
              </h4>
              <a href="tel:+15551234567" className="font-[family-name:var(--font-dm-mono)] text-xs font-bold text-[#0000ee] hover:underline md:text-sm">
                +1 (555) 123-4567
              </a>
            </div>

            <div>
              <h4 className="mb-1 font-[family-name:var(--font-barlow)] text-base font-bold uppercase tracking-wide">
                Office Address
              </h4>
              <p className="font-[family-name:var(--font-dm-mono)] text-xs font-bold text-[#0000ee] md:text-sm">
                123 Creative Avenue, Suite 456, Cityville, USA
              </p>
            </div>

            <div>
              <h4 className="mb-1 font-[family-name:var(--font-barlow)] text-base font-bold uppercase tracking-wide">
                Office Hours
              </h4>
              <p className="font-[family-name:var(--font-dm-mono)] text-xs font-bold text-[#0000ee] md:text-sm">
                Monday - Friday, 9:00 AM - 6:00 PM
              </p>
            </div>
          </div>

          {/* Map Embed */}
          <div className="relative h-[200px] w-full shrink-0 overflow-hidden rounded-sm grayscale filter">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.02992928459!2d-0.1277583234651228!3d51.50735097181523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900d26973%3A0x4291f3172409ea92!2slondon%20eye!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}