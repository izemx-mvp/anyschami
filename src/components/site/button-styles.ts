import { cva, type VariantProps } from "class-variance-authority";

export const btn = cva(
  "group/btn inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,transform,border-color] duration-300 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 [&_svg]:size-[1.1rem] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-[0_10px_30px_-12px_oklch(0.387_0.064_220.1/0.7)] hover:bg-[oklch(0.33_0.06_220)] hover:shadow-[0_16px_36px_-14px_oklch(0.387_0.064_220.1/0.8)] focus-visible:outline-primary",
        light:
          "bg-white text-primary shadow-[0_10px_30px_-14px_oklch(0_0_0/0.45)] hover:bg-mint focus-visible:outline-mint",
        outline:
          "border border-primary/25 bg-transparent text-primary hover:border-primary hover:bg-primary/5 focus-visible:outline-primary",
        outlineLight:
          "border border-white/40 bg-white/5 text-white backdrop-blur-sm hover:border-white hover:bg-white/15 focus-visible:outline-mint",
        mint: "bg-mint text-primary hover:bg-[oklch(0.87_0.04_174.5)] focus-visible:outline-primary",
      },
      size: {
        md: "",
        lg: "min-h-14 px-7 text-base",
        sm: "min-h-11 px-5 text-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type BtnVariants = VariantProps<typeof btn>;
