import { motion } from "framer-motion";

const FloatingCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        rotateY: 0,
        y: [0, -10, 0]
      }}
      transition={{
        opacity: { duration: 0.8 },
        scale: { duration: 0.8 },
        rotateY: { duration: 0.8 },
        y: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }}
      className="relative w-full max-w-md mx-auto"
      style={{
        perspective: "1000px",
        transformStyle: "preserve-3d"
      }}
    >
      <div className="relative aspect-[1.6/1] bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 rounded-3xl shadow-2xl overflow-hidden"
        style={{
          transform: "rotateY(-5deg) rotateX(5deg)",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.5), 0 0 100px rgba(124, 58, 237, 0.3)"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-3xl" />
        
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
        
        <div className="relative h-full p-8 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="text-white/60 text-sm font-display">WebCraft Studio</div>
              <div className="text-white text-2xl font-display font-bold tracking-wider">TRICKS</div>
            </div>
            <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
              <div className="w-6 h-6 bg-gradient-to-br from-white to-white/60 rounded" />
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-12 h-8 bg-white/10 backdrop-blur-sm rounded border border-white/20" />
              <div className="w-12 h-8 bg-white/10 backdrop-blur-sm rounded border border-white/20" />
            </div>
            <div className="text-white/80 text-xl font-display tracking-[0.2em]">
              4329 7645 2828 0713
            </div>
          </div>
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-3xl" />
      </div>
    </motion.div>
  );
};

export default FloatingCard;