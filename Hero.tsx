import { motion } from 'motion/react';
import { Home, TrendingUp, Settings, Users } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: "Premium Serviced Homes",
    desc: "Transforming standard apartments into high-yielding, designer-level boutique stays guests love.",
  },
  {
    icon: TrendingUp,
    title: "Yield Optimization",
    desc: "AI-driven dynamic pricing and market positioning to ensure your returns are 20-30% higher.",
  },
  {
    icon: Settings,
    title: "Full-Service Management",
    desc: "From listing and guest vetting to maintenance and cleaning—we handle everything.",
  },
  {
    icon: Users,
    title: "Trusted Expertise",
    desc: "Local Kathmandu insight combined with global hospitality standards for stress-free ownership.",
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-royal-green relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold opacity-5 blur-[120px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-medium tracking-[0.4em] uppercase text-[10px] mb-4 block">
              Our Professional Services
            </span>
            <h2 className="text-4xl md:text-6xl text-white font-serif mb-6">
              Premium Hospitality. <span className="text-gold italic font-light">Higher Returns.</span>
            </h2>
            <div className="h-[1px] w-24 bg-gold/30 mx-auto" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 p-10 hover:bg-white/10 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-0 bg-gold group-hover:h-full transition-all duration-500" />
              <div className="mb-8 text-gold group-hover:scale-110 transition-transform duration-500">
                <service.icon size={36} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif mb-4 text-white group-hover:text-gold transition-colors">{service.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed font-light">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
