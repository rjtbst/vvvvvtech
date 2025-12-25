import { motion } from "framer-motion";
import { ArrowRight, Megaphone } from "lucide-react";
import { AnimatedText } from "@/components/ui/AnimatedText";
import heroBg from "@/assets/hero-bg.jpg";

const rotatingWords = ["digital", "cloud", "data", "AI"];

const newsItems = [
  { type: "News", text: "V13 Technology Achieves AWS Advanced Partner Status" },
  { type: "Success Story", text: "Enterprise AI Implementation Reduces Costs by 40%" },
  { type: "News", text: "Launching New Quantum Computing Practice for Enterprise Clients" },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Background with gradient overlay */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(16, 23, 42, 0.6), rgba(16, 23, 42, 0.8)), url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex items-center pt-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <motion.p 
              {...fadeInUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/80 text-lg md:text-xl mb-4 tracking-wide"
            >
              Powering your
            </motion.p>

            <motion.h1 
              {...fadeInUp}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
            >
              <AnimatedText words={rotatingWords} className="min-w-[200px]" />{" "}
              <span className="text-white">transformation</span>
            </motion.h1>

            <motion.p 
              {...fadeInUp}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-white/60 text-sm md:text-base uppercase tracking-[0.3em] mb-8"
            >
              Business Transformation Done Right
            </motion.p>

            <motion.div 
              {...fadeInUp}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center gap-2"
              >
                Get Started
                <ArrowRight size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline-light"
              >
                Learn More
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* News Bar */}
      <div className="relative z-10 news-bar py-5">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Megaphone className="text-primary" size={24} />
              </div>
            </div>

            <div className="flex-1 overflow-hidden">
              <motion.div
                className="flex items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <span className="text-pink-500 text-sm font-semibold uppercase tracking-wider shrink-0">
                  {newsItems[0].type}
                </span>
                <span className="text-white text-sm md:text-base truncate">
                  {newsItems[0].text}
                </span>
              </motion.div>
            </div>

            <motion.button
              whileHover={{ scale: 1.1, x: 5 }}
              className="shrink-0 w-10 h-10 rounded-full border-2 border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
            >
              <ArrowRight size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
