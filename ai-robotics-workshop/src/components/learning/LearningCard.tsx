import type { LucideIcon } from "lucide-react";

interface LearningCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const LearningCard = ({
  icon: Icon,
  title,
  description,
}: LearningCardProps) => {
  return (
    <div className="group rounded-3xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 transition-colors group-hover:bg-orange-500">
        <Icon className="h-7 w-7 text-orange-500 group-hover:text-white" />
      </div>

      <h3 className="mt-5 text-xl font-semibold text-teal-700">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
};

export default LearningCard;