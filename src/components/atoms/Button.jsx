import { forwardRef } from "react";
import { cn } from "@/utils/cn";
import ApperIcon from "@/components/ApperIcon";

const Button = forwardRef(({ 
  children, 
  className, 
  variant = "primary", 
  size = "md",
  icon,
  iconPosition = "right",
  ...props 
}, ref) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 font-display font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-white text-background hover:bg-gray-100 hover:scale-105",
    gradient: "bg-gradient-to-r from-primary to-accent text-white hover:scale-105 hover:shadow-lg hover:shadow-primary/50",
    outline: "border-2 border-white/30 text-white hover:border-white hover:bg-white/10 backdrop-blur-sm",
    ghost: "text-white hover:bg-white/10"
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm rounded",
    md: "px-6 py-3 text-base rounded-lg",
    lg: "px-8 py-4 text-lg rounded-xl"
  };

  return (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {icon && iconPosition === "left" && <ApperIcon name={icon} size={size === "sm" ? 16 : size === "lg" ? 24 : 20} />}
      {children}
      {icon && iconPosition === "right" && <ApperIcon name={icon} size={size === "sm" ? 16 : size === "lg" ? 24 : 20} className="transition-transform duration-300 group-hover:translate-x-1" />}
    </button>
  );
});

Button.displayName = "Button";

export default Button;