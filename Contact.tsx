import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background with cinematic overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1613961021464-964094a97495?auto=format&fit=crop&q=80&w=2000"
          alt="Kathmandu Sunset Valley"
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-royal-green/40 z-[5]" />
        <div className="absolute inset-0 bg-gradient-to-r from-royal-green/95 via-royal-green/40 to-transparent z-10" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pt-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-[1px] w-12 bg-gold" />
            <span className="text-gold font-medium tracking-[0.4em] uppercase text-[10px]">
              Premium Hospitality. Higher Returns.
            </span>
          </motion.div>
          
          <h1 className="text-5xl md:text-8xl text-white mb-8 leading-[1.1] font-serif">
            Transform Your <br />
            <span className="italic font-light text-gold">Property</span> Into a <br />
            Premium Experience
          </h1>
          
          <p className="text-lg md:text-xl text-white/70 mb-12 font-light leading-relaxed max-w-lg">
            Earn More. Stress Less. <br />
            <span className="text-white/40 text-sm tracking-[0.3em] uppercase block mt-4">
              Kathmandu, Nepal
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <button className="bg-gold text-royal-green px-10 py-5 rounded-sm text-[11px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-gold-light transition-all duration-300 shadow-2xl shadow-black/50">
              Get Started <ArrowRight size={16} />
            </button>
            <div className="flex items-center gap-4 p-4 border border-gold/30 rounded-sm group cursor-pointer hover:bg-gold/5 transition-colors">
              <Calendar className="text-gold" size={20} />
              <div>
                <div className="text-white text-[10px] font-bold uppercase tracking-widest">Free Consultation</div>
                <div className="text-gold/60 text-[9px] uppercase tracking-widest">Available Now</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Meta Labels */}
      <div className="absolute bottom-10 left-6 right-6 flex justify-end items-end z-20 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="bg-royal-green/40 backdrop-blur-xl border border-white/10 p-8 flex gap-12"
        >
          <div className="border-l border-gold pl-6">
            <div className="text-gold text-3xl font-serif">130k+</div>
            <div className="text-white/40 text-[9px] uppercase tracking-[0.2em] font-bold">NPR / Month Potential</div>
          </div>
          <div className="border-l border-gold pl-6">
            <div className="text-gold text-3xl font-serif">20-30%</div>
            <div className="text-white/40 text-[9px] uppercase tracking-[0.2em] font-bold">Revenue Growth</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
