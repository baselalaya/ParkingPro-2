import { motion } from "framer-motion";
import { Calendar, ExternalLink } from "lucide-react";

interface NewsCardProps {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
  delay?: number;
}

export function NewsCard({
  title,
  excerpt,
  date,
  category,
  image,
  readTime,
  delay = 0,
}: NewsCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Smart Technology":
        return "bg-[var(--parkin-primary-blue)] text-white";
      case "Traffic Management":
        return "bg-[var(--parkin-primary-green)] text-white";
      case "Sustainability":
        return "bg-green-600 text-white";
      case "Digital Innovation":
        return "bg-[var(--parkin-primary-blue)] text-white";
      case "Infrastructure":
        return "bg-gray-600 text-white";
      case "Innovation":
        return "bg-[var(--parkin-primary-green)] text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      viewport={{ once: true }}
      className="group bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-lg flex flex-col h-full"
    >
      {/* News Image */}
      <div className="relative h-64 bg-gray-100 overflow-hidden flex-shrink-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Category Badge */}
        <div
          className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${getCategoryColor(
            category
          )}`}
        >
          {category}
        </div>
      </div>

      {/* News Content */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Date and Read Time */}
        <div className="flex items-center justify-between text-sm text-[var(--text-light)] mb-4">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(date)}</span>
          </div>
          <span>{readTime}</span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] group-hover:text-[var(--parkin-primary-blue)] transition-colors duration-300 line-clamp-2 mb-4 min-h-[3.5rem]">
          {title}
        </h3>

        {/* Excerpt */}
        <p className="text-[var(--text-light)] leading-relaxed line-clamp-3 flex-grow mb-6 min-h-[4.5rem]">
          {excerpt}
        </p>

        {/* Read More Button */}
        <motion.button
          className="flex items-center gap-2 text-[var(--parkin-primary-blue)] font-semibold text-sm hover:gap-3 transition-all duration-300 mt-auto self-start"
          whileHover={{ x: 5 }}
        >
          <span>Read More</span>
          <ExternalLink className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}