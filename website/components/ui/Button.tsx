type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  href = "#",
  variant = "primary",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-8 py-4 font-semibold transition-all duration-300";

  const styles = {
    primary:
      "bg-yellow-400 text-black hover:bg-yellow-300 shadow-lg hover:shadow-xl",

    secondary:
      "border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black",
  };

  return (
    <a
      href={href}
      className={`${base} ${styles[variant]}`}
    >
      {children}
    </a>
  );
}