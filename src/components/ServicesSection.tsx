import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Code2, 
  Palette, 
  Smartphone, 
  ShoppingBag, 
  Globe, 
  Cpu, 
  MessageSquare, 
  Share2, 
  Search, 
  Zap, 
  BarChart3, 
  Settings, 
  Layout, 
  Wrench, 
  Lightbulb,
  Layers,
  MonitorCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const allServices = [
  { 
    title: "Web Development", 
    icon: Globe, 
    category: "Development",
    description: "Building fast, scalable, and responsive websites using modern technologies."
  },
  { 
    title: "Website Design", 
    icon: MonitorCheck, 
    category: "Design",
    description: "Creating stunning, user-centric designs that capture your brand's essence."
  },
  { 
    title: "Web App Development", 
    icon: Code2, 
    category: "Development",
    description: "Developing complex, feature-rich web applications with seamless logic."
  },
  { 
    title: "AI Automation", 
    icon: Cpu, 
    category: "AI & Automation",
    description: "Streamlining workflows with intelligent AI-driven automation solutions."
  },
  { 
    title: "Chatbot Development", 
    icon: MessageSquare, 
    category: "AI & Automation",
    description: "Building smart conversational agents to enhance customer engagement."
  },
  { 
    title: "Mobile App Development", 
    icon: Smartphone, 
    category: "Development",
    description: "Crafting intuitive iOS and Android apps for the modern mobile world."
  },
  { 
    title: "UI/UX Design", 
    icon: Palette, 
    category: "Design",
    description: "Focusing on user journeys to create beautiful and functional interfaces."
  },
  { 
    title: "SaaS Development", 
    icon: Layers, 
    category: "Development",
    description: "Building scalable Software as a Service platforms with robust architecture."
  },
  { 
    title: "SEO Optimization", 
    icon: Search, 
    category: "Marketing",
    description: "Driving organic traffic with data-backed search engine strategies."
  },
  { 
    title: "Performance Optimization", 
    icon: Zap, 
    category: "Technical Solutions",
    description: "Making your digital products lightning fast for better conversion."
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding bg-muted/10 relative overflow-hidden" ref={ref}>
      {/* Abstract background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/3 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="text-primary text-xs font-semibold uppercase tracking-[0.2em] bg-primary/10 px-4 py-1.5 rounded-full mb-6 inline-block border border-primary/20">
            Expertise & Solutions
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Premium <span className="gradient-text">Digital Services</span>
          </h2>
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            I combine cutting-edge technology with strategic design to build high-performance products that propel your business forward.
          </p>
        </motion.div>

        <div className="relative group/carousel">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            speed={8000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
            }}
            freeMode={true}
            pagination={{
              clickable: true,
              el: '.swiper-pagination-custom',
            }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="pb-16 !ease-linear"
          >
            {allServices.map((service, i) => (
              <SwiperSlide key={i} className="!h-auto">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative h-full pb-4"
                >
                  <div className="h-full glass-card p-8 flex flex-col items-start gap-6 border border-white/5 hover:border-primary/40 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                    {/* Glowing highlight effect */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-[60px] group-hover:bg-primary/20 transition-all duration-500" />
                    
                    <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent flex items-center justify-center border border-primary/20 group-hover:border-primary/50 group-hover:scale-110 transition-all duration-500 shadow-[0_0_20px_rgba(var(--primary-rgb),0.1)]">
                      <service.icon className="w-7 h-7 text-primary" />
                    </div>
                    
                    <div className="space-y-3 flex-grow">
                      <span className="text-[10px] text-primary/80 uppercase tracking-[0.15em] font-bold">
                        {service.category}
                      </span>
                      <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-primary transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-muted-foreground/90 transition-colors">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-auto pt-6 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="h-px w-full bg-gradient-to-r from-primary/50 to-transparent" />
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 w-12 h-12 rounded-full border border-primary/20 bg-background/50 backdrop-blur-md flex items-center justify-center text-primary opacity-0 group-hover/carousel:opacity-100 group-hover/carousel:-translate-x-2 transition-all duration-300 hover:bg-primary hover:text-white z-10">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 w-12 h-12 rounded-full border border-primary/20 bg-background/50 backdrop-blur-md flex items-center justify-center text-primary opacity-0 group-hover/carousel:opacity-100 group-hover/carousel:translate-x-2 transition-all duration-300 hover:bg-primary hover:text-white z-10">
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Custom Pagination */}
          <div className="swiper-pagination-custom flex justify-center gap-2 mt-8" />
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 text-sm text-muted-foreground bg-white/[0.03] px-6 py-3 rounded-full border border-white/5 hover:border-primary/30 transition-colors cursor-pointer" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Need a custom solution? <span className="text-primary font-bold">Let's build it together.</span></span>
          </div>
        </motion.div>
      </div>

      <style>{`
        .swiper-wrapper {
          transition-timing-function: linear !important;
        }
        .swiper-pagination-custom .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: rgba(var(--primary-rgb, 124, 58, 237), 0.2);
          opacity: 1;
          transition: all 0.3s ease;
          border-radius: 4px;
        }
        .swiper-pagination-custom .swiper-pagination-bullet-active {
          width: 24px;
          background: rgb(var(--primary-rgb, 124, 58, 237));
          box-shadow: 0 0 10px rgba(var(--primary-rgb, 124, 58, 237), 0.5);
        }
      `}</style>
    </section>
  );
};

export default ServicesSection;
