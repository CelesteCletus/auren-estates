import { motion } from 'framer-motion';
import { Linkedin, Mail, ShieldCheck } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string;
  linkedin: string;
  email: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Alexander Auren',
    role: 'Founder & Chairman',
    description: 'With over 25 years guiding ultra-luxury real estate acquisitions, Alexander shapes the strategic vision of Auren Estates with an uncompromising commitment to heritage quality.',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop',
    linkedin: '#',
    email: 'alexander@aurenestates.com',
  },
  {
    name: 'Elena Rostova',
    role: 'Chief Architect & Partner',
    description: 'Elena translates client aspirations into architectural marvels, fusing sustainable master-planning with classical proportions to craft structures that stand for generations.',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop',
    linkedin: '#',
    email: 'elena@aurenestates.com',
  },
  {
    name: 'Marcus Vance',
    role: 'Principal Property Advisor',
    description: 'Marcus provides bespoke transactional advisory services to our private wealth clients, overseeing luxury acquisitions across our exclusive signature estates portfolio.',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop',
    linkedin: '#',
    email: 'marcus@aurenestates.com',
  },
];

export default function Team() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-matte-950">
      {/* Background Gradients */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-radial from-charcoal-900/40 via-matte-950 to-matte-950" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gold-500/10 border border-gold-500/20 rounded-full mb-6"
          >
            <ShieldCheck className="w-4 h-4 text-gold-400" />
            <span className="font-body text-gold-400 text-sm tracking-wider">Leadership</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="section-heading mb-6"
          >
            People Behind <span className="text-gradient-gold">Auren</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-ivory-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed"
          >
            Meet the visionary minds shaping the landscape of ultra-premium luxury living.
          </motion.p>
        </div>

        {/* Team List (Horizontal Layout) */}
        <div className="max-w-4xl mx-auto space-y-6">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-card flex flex-col md:flex-row items-stretch overflow-hidden hover:border-gold-500/30 transition-all duration-500 hover:shadow-gold h-auto md:h-52 group"
            >
              {/* Photo Left */}
              <div className="relative w-full md:w-44 lg:w-52 shrink-0 overflow-hidden bg-charcoal-900 aspect-[4/3] md:aspect-auto">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-matte-950/20" />
              </div>

              {/* Content Right */}
              <div className="p-6 md:p-8 flex flex-col justify-between flex-1 bg-gradient-to-r from-charcoal-900/40 to-matte-900/10">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg md:text-xl text-ivory-50 tracking-wide font-medium">
                        {member.name}
                      </h3>
                      <p className="font-body text-[10px] text-gold-400 tracking-[0.15em] uppercase font-semibold mt-0.5">
                        {member.role}
                      </p>
                    </div>
                    {/* Social links */}
                    <div className="flex gap-2 self-start sm:self-center">
                      <a
                        href={member.linkedin}
                        className="w-8 h-8 rounded-full bg-matte-950/80 border border-ivory-400/10 flex items-center justify-center text-ivory-400 hover:text-gold-400 hover:border-gold-500/40 transition-colors"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="w-8 h-8 rounded-full bg-matte-950/80 border border-ivory-400/10 flex items-center justify-center text-ivory-400 hover:text-gold-400 hover:border-gold-500/40 transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                  <p className="font-body text-xs md:text-sm text-ivory-400/90 leading-relaxed mt-4">
                    {member.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
