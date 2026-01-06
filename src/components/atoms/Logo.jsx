import { forwardRef } from "react";
import { cn } from "@/utils/cn";

const Logo = forwardRef(({ className, size = "md", ...props }, ref) => {
  const sizes = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl"
  };

  return (
    <div
      ref={ref}
      className={cn("font-display font-bold tracking-tight text-white", sizes[size], className)}
      {...props}
    >
      TRICKS
    </div>
  );
});

Logo.displayName = "Logo";

export default Logo;