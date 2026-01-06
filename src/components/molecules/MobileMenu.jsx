import { motion, AnimatePresence } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";
import NavLink from "@/components/atoms/NavLink";

const MobileMenu = ({ isOpen, onClose, socialLinks }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-80 bg-gradient-to-br from-background via-purple-950/40 to-background border-l border-white/10 backdrop-blur-xl z-50 lg:hidden overflow-y-auto"
          >
            <div className="p-6 space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-display font-bold text-white">Menu</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-300"
                >
                  <ApperIcon name="X" size={24} className="text-white" />
                </button>
              </div>

              <nav className="space-y-4">
                {socialLinks.map((link) => (
                  <NavLink
                    key={link.Id}
                    to={link.url}
                    external={link.url.startsWith("http")}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 after:hidden"
                    onClick={onClose}
                  >
                    <ApperIcon name={link.icon} size={20} />
                    <span>{link.platform}</span>
                  </NavLink>
                ))}
              </nav>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;