import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  variant?: "default" | "large";
}

export default function Button({
  children,
  href = "#",
  className = "",
  variant = "default",
}: ButtonProps) {
  const baseClasses =
    "bg-ash-brown text-white-brand font-[family-name:var(--font-league-spartan)] font-semibold text-center rounded-full inline-flex items-center justify-center transition-all duration-300 hover:brightness-110 hover:scale-[1.02] cursor-pointer";

  const sizeClasses =
    variant === "large"
      ? "px-11 py-[23px] text-[28px] w-full max-w-[447px] h-[70px]"
      : "px-[26px] py-6 text-[28px] h-[70px]";

  return (
    <Link href={href} className={`${baseClasses} ${sizeClasses} ${className}`}>
      {children}
    </Link>
  );
}
