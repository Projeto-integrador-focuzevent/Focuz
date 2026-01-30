import React from "react";

import { cn } from "@/lib/utils";

interface Loading2Props {
  className?: string;
}

const Loading: React.FC<Loading2Props> = ({ className }) => {
  return (
    <div
      className={cn("flex items-center justify-center py-8", className)}
      role="status"
      aria-label="Carregando"
    >
      <div className="flex items-center gap-2.5">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className={cn(
              "bg-primary h-2.5 w-2.5 rounded-full",
              "animate-bounce"
            )}
            style={{
              animationDelay: `${index * 0.16}s`,
              animationDuration: "0.8s",
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Loading;
