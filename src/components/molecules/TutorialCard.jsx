import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";
import { useNavigate } from "react-router-dom";

const TutorialCard = ({ tutorial, index }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/tutorial/${tutorial.Id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onClick={handleClick}
      className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl border border-white/10 p-6 cursor-pointer transition-all duration-300 hover:border-primary/50 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative z-10 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <h3 className="text-xl font-display font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all duration-300">
              {tutorial.title}
            </h3>
            <p className="text-sm text-gray-400 line-clamp-2">{tutorial.description}</p>
          </div>
          <div className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl border border-white/10 group-hover:scale-110 transition-transform duration-300">
            <ApperIcon name="ArrowRight" size={20} className="text-white" />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2 border-t border-white/5">
          <span className="px-3 py-1 bg-primary/20 rounded-full text-xs font-semibold text-primary border border-primary/30">
            {tutorial.category}
          </span>
          {tutorial.featured && (
            <span className="flex items-center gap-1 text-xs text-accent">
              <ApperIcon name="Star" size={14} className="fill-accent" />
              <span className="font-semibold">Featured</span>
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default TutorialCard;