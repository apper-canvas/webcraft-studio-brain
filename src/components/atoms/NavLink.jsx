import { forwardRef } from "react";
import { NavLink as RouterNavLink } from "react-router-dom";
import { cn } from "@/utils/cn";

const NavLink = forwardRef(({ 
  children, 
  className,
  to,
  external = false,
  ...props 
}, ref) => {
  const baseStyles = "font-display font-semibold text-sm uppercase tracking-wide transition-all duration-300 hover:text-accent relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-primary after:to-accent after:transition-all after:duration-300 hover:after:w-full";

  if (external) {
    return (
      <a
        ref={ref}
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(baseStyles, "text-white/80", className)}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <RouterNavLink
      ref={ref}
      to={to}
      className={({ isActive }) =>
        cn(
          baseStyles,
          isActive ? "text-accent after:w-full" : "text-white/80",
          className
        )
      }
      {...props}
    >
      {children}
    </RouterNavLink>
  );
});

NavLink.displayName = "NavLink";

export default NavLink;