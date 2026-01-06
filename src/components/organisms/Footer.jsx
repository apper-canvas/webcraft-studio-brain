import { motion } from "framer-motion";
import Logo from "@/components/atoms/Logo";
import ApperIcon from "@/components/ApperIcon";

const Footer = ({ socialLinks }) => {
  return (
    <footer className="relative border-t border-white/5 bg-gradient-to-b from-background to-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Logo size="lg" />
            <p className="text-gray-400 max-w-xs">
              Empowering Webflow developers with cutting-edge tutorials and resources
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-display font-bold text-white">Quick Links</h3>
            <div className="flex flex-col gap-2">
              {socialLinks.slice(0, 3).map((link) => (
                <a
                  key={link.Id}
                  href={link.url}
                  target={link.url.startsWith("http") ? "_blank" : undefined}
                  rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-gray-400 hover:text-accent transition-colors duration-300 flex items-center gap-2"
                >
                  <ApperIcon name={link.icon} size={16} />
                  <span>{link.platform}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-display font-bold text-white">Connect</h3>
            <div className="flex items-center gap-4">
              {socialLinks.slice(3).map((link) => (
                <motion.a
                  key={link.Id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:border-primary/50 transition-all duration-300"
                >
                  <ApperIcon name={link.icon} size={20} className="text-white" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} WebCraft Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;