import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import tutorialService from "@/services/api/tutorialService";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import Button from "@/components/atoms/Button";
import ApperIcon from "@/components/ApperIcon";

const TutorialDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tutorial, setTutorial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTutorial = async () => {
    try {
      setError("");
      setLoading(true);
      const data = await tutorialService.getById(id);
      setTutorial(data);
    } catch (err) {
      setError(err.message || "Failed to load tutorial");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      loadTutorial();
    }
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={loadTutorial} />;
  if (!tutorial) return <ErrorView message="Tutorial not found" />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-950/20 to-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <Button
            variant="ghost"
            icon="ArrowLeft"
            iconPosition="left"
            onClick={() => navigate("/")}
            className="mb-8"
          >
            Back to Home
          </Button>

          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 sm:p-12 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-4 py-2 bg-primary/20 rounded-full text-sm font-semibold text-primary border border-primary/30">
                  {tutorial.category}
                </span>
                {tutorial.featured && (
                  <span className="flex items-center gap-2 text-sm text-accent">
                    <ApperIcon name="Star" size={16} className="fill-accent" />
                    <span className="font-semibold">Featured</span>
                  </span>
                )}
              </div>

              <h1 className="text-4xl sm:text-5xl font-display font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
                {tutorial.title}
              </h1>

              <p className="text-xl text-gray-300">{tutorial.description}</p>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="space-y-6">
              <h2 className="text-2xl font-display font-bold text-white">Tutorial Content</h2>
              
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 leading-relaxed">
                  This is a comprehensive tutorial that will guide you through every step of the process. 
                  You'll learn industry best practices, common pitfalls to avoid, and advanced techniques 
                  that will take your skills to the next level.
                </p>

                <h3 className="text-xl font-display font-bold text-white mt-8 mb-4">What You'll Learn</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start gap-3">
                    <ApperIcon name="CheckCircle2" size={20} className="text-primary mt-1 flex-shrink-0" />
                    <span>Core concepts and fundamental principles</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ApperIcon name="CheckCircle2" size={20} className="text-primary mt-1 flex-shrink-0" />
                    <span>Practical implementation techniques</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ApperIcon name="CheckCircle2" size={20} className="text-primary mt-1 flex-shrink-0" />
                    <span>Advanced optimization strategies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ApperIcon name="CheckCircle2" size={20} className="text-primary mt-1 flex-shrink-0" />
                    <span>Real-world examples and use cases</span>
                  </li>
                </ul>

                <h3 className="text-xl font-display font-bold text-white mt-8 mb-4">Prerequisites</h3>
                <p className="text-gray-300">
                  Basic knowledge of web development and design principles will be helpful, 
                  but this tutorial is designed to be accessible to developers of all skill levels.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-8 border-t border-white/10">
              <Button
                variant="gradient"
                size="lg"
                icon="Play"
                className="flex-1 sm:flex-initial"
              >
                Start Tutorial
              </Button>
              <Button
                variant="outline"
                size="lg"
                icon="Bookmark"
                className="flex-1 sm:flex-initial"
              >
                Save for Later
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TutorialDetail;