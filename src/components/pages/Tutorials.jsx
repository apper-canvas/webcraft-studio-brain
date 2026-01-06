import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import tutorialService from "@/services/api/tutorialService";
import TutorialCard from "@/components/molecules/TutorialCard";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import Empty from "@/components/ui/Empty";

const Tutorials = () => {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTutorials = async () => {
    try {
      setError("");
      setLoading(true);
      const data = await tutorialService.getAll();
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

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={loadTutorials} />;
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
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-950/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <h1 className="text-5xl sm:text-6xl font-display font-bold text-white">
            All <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Tutorials</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Explore our complete collection of interactive tutorials and elevate your Webflow skills
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutorials.map((tutorial, index) => (
            <TutorialCard key={tutorial.Id} tutorial={tutorial} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tutorials;