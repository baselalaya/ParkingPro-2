import { motion } from "framer-motion";

interface ServiceCardProps {
  image: string;
  alt: string;
  badge: string;
  badgeColor: "blue" | "green" | "gray";
  title: string;
  description: string;
  buttonText: string;
  delay?: number;
}

export function ServiceCard({
  image,
  alt,
  badge,
  badgeColor,
  title,
  description,
  buttonText,
  delay = 0
}: ServiceCardProps) {
  const getBadgeColorClass = (color: string) => {
    switch (color) {
      case "blue":
        return "bg-[var(--parkin-primary-blue)]";
      case "green":
        return "bg-[var(--parkin-primary-green)]";
      case "gray":
        return "bg-[var(--parkin-dark-gray)]";
      default:
        return "bg-[var(--parkin-primary-blue)]";
    }
  };

  const getShadowColorClass = (color: string) => {
    switch (color) {
      case "blue":
        return "bg-[var(--parkin-primary-blue)]/5";
      case "green":
        return "bg-[var(--parkin-primary-green)]/5";
      case "gray":
        return "bg-[var(--parkin-dark-gray)]/5";
      default:
        return "bg-[var(--parkin-primary-blue)]/5";
    }
  };

  const getBorderColorClass = (color: string) => {
    switch (color) {
      case "blue":
        return "group-hover:border-[var(--parkin-primary-blue)]/30";
      case "green":
        return "group-hover:border-[var(--parkin-primary-green)]/30";
      case "gray":
        return "group-hover:border-[var(--parkin-dark-gray)]/20";
      default:
        return "group-hover:border-[var(--parkin-primary-blue)]/30";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
      className="group relative mr-4 h-full"
    >
      {/* Card Shadow */}
      <div className={`absolute inset-0 ${getShadowColorClass(badgeColor)} rounded-3xl blur-md transform group-hover:scale-105 transition-transform duration-700`}></div>
      
      <div className={`relative bg-white border border-gray-200 rounded-3xl overflow-hidden h-full transition-all duration-700 group-hover:-translate-y-2 ${getBorderColorClass(badgeColor)} group-hover:shadow-md flex flex-col`}>
        {/* Modern Image with Overlay */}
        <div className="relative h-64 bg-gray-50 overflow-hidden">
          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors duration-500"></div>
          
          {/* Floating Badge */}
          <div className={`absolute top-6 left-6 ${getBadgeColorClass(badgeColor)} text-white px-4 py-2 rounded-full text-xs font-bold transform group-hover:scale-105 transition-transform duration-300`}>
            {badge}
          </div>
        </div>

        {/* Enhanced Content */}
        <div className="p-6 space-y-4 flex-grow flex flex-col">
          <div className="flex-grow">
            <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-3 group-hover:text-[var(--parkin-primary-blue)] transition-colors duration-300">
              {title}
            </h3>
            <p className="text-[var(--text-light)] leading-relaxed text-sm">
              {description}
            </p>
          </div>

          <motion.button
            className="w-full px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] border-2 border-[var(--parkin-primary-blue)] rounded-full font-bold text-sm transition-all duration-300"
            whileHover={{
              scale: 1.02,
              boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)",
            }}
            whileTap={{
              scale: 0.98,
              boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)",
            }}
          >
            {buttonText}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}