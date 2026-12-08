import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/app/components/ui/utils";

export interface WhiteContactOrbitButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  size?: "sm" | "md";
  bordered?: boolean;
}

export function WhiteContactOrbitButton({
  label = "Contact Us",
  size = "md",
  bordered = false,
  className,
  type = "button",
  ...props
}: WhiteContactOrbitButtonProps) {
  const isSm = size === "sm";

  return (
    <button
      type={type}
      className={cn(
        "group relative inline-flex cursor-pointer appearance-none items-center justify-center overflow-hidden rounded-full bg-white text-[#14181e] transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
        isSm ? "h-[40px] min-w-[148px] w-fit pl-4 pr-11" : "h-[50px] min-w-[166px] w-fit pl-6 pr-13",
        bordered
          ? "border border-neutral-300 shadow-[0_1px_3px_rgba(10,15,29,0.06)] hover:border-[#14181e]"
          : "border-0 shadow-lg",
        className
      )}
      {...props}
    >
      <span
        className={cn(
          "relative z-10 font-medium leading-none tracking-[-.02em] transition-transform duration-[500ms] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none",
          isSm ? "text-xs font-semibold uppercase tracking-wider" : "text-base font-normal"
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          "absolute grid place-items-center rounded-full text-[#14181e] transition-colors duration-[120ms] group-hover:text-white group-hover:delay-[80ms] group-focus-visible:text-white group-focus-visible:delay-[80ms] motion-reduce:transition-none",
          isSm ? "right-1.5 size-[28px]" : "right-2 size-[34px]"
        )}
      >
        <span className="absolute inset-0 origin-center scale-0 rounded-[inherit] bg-[#14181e] transition-transform duration-[420ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none" />
        <ArrowRight
          className="relative z-10 transition-transform duration-[500ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:-rotate-45 group-focus-visible:-rotate-45 motion-reduce:transition-none"
          size={isSm ? 16 : 21}
          strokeWidth={2.5}
        />
      </span>
    </button>
  );
}

export default WhiteContactOrbitButton;
