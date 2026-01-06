import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import tutorialService from "@/services/api/tutorialService";
import TutorialCard from "@/components/molecules/TutorialCard";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import Empty from "@/components/ui/Empty";

const TutorialGrid = () => {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTutorials = async () => {
    try {
      setError("");
      setLoading(true);
      const data = await tutorialService.getFeatured();
      setTutorials(data);
    } catch (err) {
      setError(err.message || "Failed to load tutorials");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTutorials();
  }, []);

  if (loading) {
    return (
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-64 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl border border-white/10 animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return <ErrorView message={error} onRetry={loadTutorials} />;
  }

  if (tutorials.length === 0) {
    return (
      <Empty
        title="No Tutorials Available"
        description="Check back soon for exciting new content!"
        icon="BookOpen"
      />
    );
  }

  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-950/10 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 space-y-4"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-white">
            Featured <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Tutorials</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Master cutting-edge web design techniques with our interactive tutorials
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutorials.map((tutorial, index) => (
            <TutorialCard key={tutorial.Id} tutorial={tutorial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TutorialGrid;