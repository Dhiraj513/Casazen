import { motion } from 'motion/react';
import { TrendingUp, ArrowRight } from 'lucide-react';

export default function IncomeCalculator() {
  return (
    <section id="calculator" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-medium tracking-[0.4em] uppercase text-[10px] mb-4 block">
              Maximize Your Yield
            </span>
            <h2 className="text-4xl md:text-7xl text-royal-green font-serif mb-8 leading-tight">
              तपाईंको Property ले <br />
              <span className="italic text-gold font-light">२०–३०%</span> बढी आम्दानी <br />
              दिन सक्छ।
            </h2>
            <p className="text-royal-green/60 text-lg leading-relaxed mb-10 max-w-lg font-light">
              Traditional rental yields in Kathmandu struggle to keep up. CasaZen ensures your property reaches its full short-term rental potential through professional management.
            </p>
            
            <button className="flex items-center gap-3 text-royal-green font-bold uppercase tracking-widest text-[11px] group">
              <span className="border-b border-gold/40 pb-2 group-hover:border-gold transition-all">Request Potential Analysis</span>
              <ArrowRight className="text-gold group-hover:translate-x-2 transition-transform" size={18} />
            </button>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="bg-royal-green p-10 rounded-sm shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4">
                 <div className="text-[10px] text-white/20 uppercase tracking-widest font-bold">Standard Model</div>
              </div>
              <div className="relative z-10">
                <div className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-2 font-bold">Traditional Rental</div>
                <div className="text-4xl font-serif text-white/50 mb-6 italic">NPR 100,000</div>
                <div className="w-full bg-white/5 h-[2px]">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '70%' }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="bg-white/20 h-full" 
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-royal-green p-10 rounded-sm shadow-[0_35px_60px_-15px_rgba(212,175,55,0.2)] relative overflow-hidden group border-l-4 border-gold"
            >
              <div className="absolute top-0 right-0 p-4">
                 <TrendingUp className="text-gold animate-pulse" size={24} />
              </div>
              <div className="relative z-10">
                <div className="text-gold/60 text-[10px] uppercase tracking-[0.2em] mb-2 font-bold">CasaZen Managed STR</div>
                <div className="text-5xl font-serif text-gold mb-6 italic">NPR 130,000+</div>
                <div className="w-full bg-gold/10 h-[2px]">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="bg-gold h-full shadow-[0_0_15px_rgba(212,175,55,1)]" 
                  />
                </div>
              </div>
              <div className="mt-8 text-gold/60 text-[9px] uppercase tracking-[0.2em] font-bold">
                 Revenue Forecast: +30% Growth
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
