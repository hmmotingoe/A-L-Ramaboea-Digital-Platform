type Props = {
  value: string;
  label: string;
};

export default function StatCard({
  value,
  label,
}: Props) {
  return (
    <div className="rounded-2xl bg-slate-100 p-8 text-center shadow-sm">

      <h3 className="text-5xl font-black text-yellow-500">
        {value}
      </h3>

      <p className="mt-3 text-slate-700">
        {label}
      </p>

    </div>
  );
}