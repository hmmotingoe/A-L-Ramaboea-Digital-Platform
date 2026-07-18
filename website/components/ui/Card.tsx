type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`
        bg-slate-900
        border
        border-slate-800
        rounded-2xl
        p-8
        shadow-lg
        hover:shadow-2xl
        hover:border-yellow-400
        hover:-translate-y-2
        transition-all
        duration-300
        ${className}
      `}
    >
      {children}
    </div>
  );
}