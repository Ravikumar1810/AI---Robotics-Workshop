import {
  Calendar,
  Laptop,
  IndianRupee,
  Rocket,
  Users,
} from "lucide-react";

import DetailCard from "./DetailCard";
import { workshop } from "../../data/workshop";

const WorkshopDetails = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-orange-500">
            Workshop Details
          </p>

          <h2 className="mt-3 text-4xl font-bold text-teal-700">
            Everything You Need to Know
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Join an engaging learning experience designed for curious
            young minds who want to explore AI and Robotics through
            hands-on activities and live instruction.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <DetailCard
            icon={Users}
            title="Age Group"
            value={workshop.ageGroup}
          />

          <DetailCard
            icon={Calendar}
            title="Duration"
            value={workshop.duration}
          />

          <DetailCard
            icon={Laptop}
            title="Mode"
            value={workshop.mode}
          />

          <DetailCard
            icon={IndianRupee}
            title="Workshop Fee"
            value={workshop.fee}
          />

          <DetailCard
            icon={Rocket}
            title="Start Date"
            value={workshop.startDate}
          />
        </div>
      </div>
    </section>
  );
};

export default WorkshopDetails;