import { cn } from "@/lib/utils";
import React from "react";

interface GridBackgroundProps {
  children: React.ReactNode;
  className?: string;
  size?: "small" | "medium" | "large";
  showRadialGradient?: boolean;
}

export function GridBackground({ 
  children, 
  className,
  size = "medium",
  showRadialGradient = true 
}: GridBackgroundProps) {
  const sizeClasses = {
    small: "[background-size:20px_20px]",
    medium: "[background-size:40px_40px]",
    large: "[background-size:60px_60px]"
  };

  return (
    <div className={cn("relative w-full", className)}>
        <div
          className={cn(
            "absolute inset-0 animate-grid",
            sizeClasses[size],
            "[background-image:linear-gradient(to_right,rgba(228,228,231,0.5)_1px,transparent_1px),linear-gradient(to_bottom,rgba(228,228,231,0.5)_1px,transparent_1px)]",
            "dark:[background-image:linear-gradient(to_right,rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(to_bottom,rgba(38,38,38,0.5)_1px,transparent_1px)]",
          )}
        />
      {showRadialGradient && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"></div>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
