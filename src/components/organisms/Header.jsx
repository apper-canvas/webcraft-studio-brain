import { useState } from "react";
import { motion } from "framer-motion";
import Logo from "@/components/atoms/Logo";
import NavLink from "@/components/atoms/NavLink";
import ApperIcon from "@/components/ApperIcon";
import MobileMenu from "@/components/molecules/MobileMenu";

const Header = ({ socialLinks }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="fixed top-0 left-0 right-0 z-30 bg-background/60 backdrop-blur-xl border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Logo className="cursor-pointer hover:text-accent transition-colors duration-300" />

            <nav className="hidden lg:flex items-center gap-8">
              {socialLinks.map((link) => (
                <NavLink
                  key={link.Id}
                  to={link.url}
                  external={link.url.startsWith("http")}
                >
                  {link.platform}
                </NavLink>
              ))}
            </nav>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors duration-300"
            >
              <ApperIcon name="Menu" size={24} className="text-white" />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        socialLinks={socialLinks}
      />
    </>
  );
};

export default Header;