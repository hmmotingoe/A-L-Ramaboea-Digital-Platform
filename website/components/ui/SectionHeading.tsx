type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
}: Props) {
  return (
    <div className={center ? "text-center mb-16" : "mb-16"}>

      <p className="uppercase tracking-[6px] text-yellow-400 font-semibold">
        {eyebrow}
      </p>

      <h2 className="mt-4 text-5xl font-black text-white">
        {title}
      </h2>

      {description && (
        <p className="mt-6 text-slate-400 max-w-3xl mx-auto leading-8">
          {description}
        </p>
      )}

    </div>
  );
}