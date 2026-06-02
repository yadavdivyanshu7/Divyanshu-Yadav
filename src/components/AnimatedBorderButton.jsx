import { Download } from "lucide-react";
import { Button } from "@/components/Button";

export const AnimatedBorderButton = ({ children, className, ...props }) => {
    return (
         <Button className="relative bg-transparent border border-border text-foreground hoverbg-primary/50 transition-all duration-1000 focus-visible-ring-2 focus-visible:ring-primary
        focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed group px-8 py-4 text-lg font-medium roounded-full overflow-visible animated-border">
              
              {/* Animated SVG Border */}
              <svg
                className="absolute left-0 top-0 w-full h-full pointer-events-none"
                viewBox="0 0 200 60"
                preserveAspectRatio="none"
                style={{ overflow: "visible" }}
              >
                <path
                  d="M 30,1 
                     A 29,29 0 0 0 1,30 
                     A 29,29 0 0 0 30,59 
                     A 29,29 0 0 0 59,30 
                     A 29,29 0 0 0 30,1 Z"
                  fill="none"
                  stroke="var(--color-primary)"
                  strokeWidth="2"
                  strokeDasharray="400 550"
                  strokeDashoffset="400"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animated-border-path"
                />
              </svg>

              <span className="relative flex items-center gap-2 z-10">
                <Download size={18} />
                Download CV
              </span>

            </Button>
    );
};