import { motion } from 'motion/react';
import { Mail, Phone, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-soft-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-royal-green rounded-sm p-12 md:p-24 relative overflow-hidden shadow-2xl">
          <div className="grid md:grid-cols-2 gap-20 relative z-10">
            <div>
              <span className="text-gold font-medium tracking-[0.4em] uppercase text-[10px] mb-6 block">
                Get in Touch
              </span>
              <h2 className="text-4xl md:text-5xl text-white font-serif mb-10 leading-tight">
                आजै CasaZen लाई सम्पर्क गर्नुहोस् र <span className="text-gold italic font-light">FREE Consultation</span> प्राप्त गर्नुहोस्।
              </h2>
              
              <div className="space-y-10 mt-16">
                <div className="flex items-center gap-8 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-royal-green transition-all duration-500">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-white/30 text-[9px] uppercase tracking-[0.2em] mb-1 font-bold">Nepal Contact</div>
                    <div className="text-white text-xl font-serif">+977 9816481427</div>
                  </div>
                </div>
                <div className="flex items-center gap-8 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-royal-green transition-all duration-500">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <div className="text-white/30 text-[9px] uppercase tracking-[0.2em] mb-1 font-bold">WhatsApp USA</div>
                    <div className="text-white text-xl font-serif">+1 773 750 8437</div>
                  </div>
                </div>
                <div className="flex items-center gap-8 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-royal-green transition-all duration-500">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="text-white/30 text-[9px] uppercase tracking-[0.2em] mb-1 font-bold">Inquiries</div>
                    <div className="text-white text-xl font-serif italic">hello@casazen.hospitality</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-12 rounded-sm shadow-2xl skew-y-1 md:skew-y-0 md:-translate-y-12">
              <div className="mb-10 text-center">
                 <h3 className="text-royal-green font-serif text-2xl mb-2">Request Analysis</h3>
                 <p className="text-royal-green/40 text-[10px] uppercase tracking-widest font-bold">We will contact you within 24 hours</p>
              </div>
              <form className="space-y-8">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Full Name"
                    className="w-full bg-transparent border-b border-royal-green/10 focus:border-gold py-4 px-0 outline-none transition-all placeholder:text-royal-green/20 placeholder:uppercase placeholder:text-[10px] placeholder:tracking-widest"
                  />
                </div>
                <div className="relative">
                  <input 
                    type="tel" 
                    placeholder="Phone Number"
                    className="w-full bg-transparent border-b border-royal-green/10 focus:border-gold py-4 px-0 outline-none transition-all placeholder:text-royal-green/20 placeholder:uppercase placeholder:text-[10px] placeholder:tracking-widest"
                  />
                </div>
                <div className="relative">
                  <select 
                    className="w-full bg-transparent border-b border-royal-green/10 focus:border-gold py-4 px-0 outline-none transition-all text-royal-green/60 text-xs uppercase tracking-widest cursor-pointer"
                  >
                    <option>Property Location</option>
                    <option>Thamel</option>
                    <option>Jhamsikhel</option>
                    <option>Lazimpat</option>
                    <option>Patan</option>
                  </select>
                </div>
                <button className="w-full bg-royal-green text-gold font-bold uppercase tracking-[0.3em] py-6 rounded-sm hover:bg-gold hover:text-royal-green transition-all duration-500 shadow-xl text-[11px] mt-10">
                  Submit Request
                </button>
              </form>
            </div>
          </div>
          
          {/* Accent decoration */}
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_20%,rgba(212,175,55,0.05)_0%,transparent_50%)]" />
        </div>
      </div>
    </section>
  );
}
