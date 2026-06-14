import type { LucideIcon } from "lucide-react";

interface DetailCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
}

const DetailCard = ({
  icon: Icon,
  title,
  value,
}: DetailCardProps) => {
  return (
    <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100">
        <Icon className="h-6 w-6 text-orange-500" />
      </div>

      <p className="text-sm text-slate-500">{title}</p>

      <h3 className="mt-2 text-lg font-semibold text-slate-800">
        {value}
      </h3>
    </div>
  );
};

export default DetailCard;