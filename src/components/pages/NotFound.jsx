import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Button from "@/components/atoms/Button";
import ApperIcon from "@/components/ApperIcon";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-purple-950/20 to-background p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-8 max-w-2xl"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl" />
          <h1 className="relative text-9xl font-display font-bold bg-gradient-to-r from-primary via-purple-500 to-accent bg-clip-text text-transparent">
            404
          </h1>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-display font-bold text-white">Page Not Found</h2>
          <p className="text-lg text-gray-400 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved to a different location.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            variant="gradient"
            size="lg"
            icon="Home"
            onClick={() => navigate("/")}
          >
            Back to Home
          </Button>
          <Button
            variant="outline"
            size="lg"
            icon="BookOpen"
            onClick={() => navigate("/tutorials")}
          >
            Browse Tutorials
          </Button>
        </div>

        <div className="pt-8 flex items-center justify-center gap-8">
          <div className="flex items-center gap-2 text-gray-500">
            <ApperIcon name="Sparkles" size={16} />
            <span className="text-sm">Explore our tutorials</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500">
            <ApperIcon name="Zap" size={16} />
            <span className="text-sm">Level up your skills</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;