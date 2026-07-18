type FeatureItemProps = {
  icon: string;
  title: string;
  description: string;
};

export default function FeatureItem({
  icon,
  title,
  description,
}: FeatureItemProps) {
  return (
    <div className="flex gap-5">

      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-400 text-2xl">
        {icon}
      </div>

      <div>

        <h3 className="text-xl font-bold text-white">
          {title}
        </h3>

        <p className="mt-2 text-slate-400 leading-7">
          {description}
        </p>

      </div>

    </div>
  );
}