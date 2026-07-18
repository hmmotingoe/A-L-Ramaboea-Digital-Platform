type BadgeProps = {
  children: React.ReactNode;
};

export default function Badge({
  children,
}: BadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full bg-yellow-400/15 border border-yellow-400 px-4 py-2 text-sm font-semibold text-yellow-400">
      {children}
    </span>
  );
}