import Link from "next/link";
import Image from "next/image";
import { MdElectricBolt } from "react-icons/md";
import { IoIosSpeedometer } from "react-icons/io";
import { SiAutomattic } from "react-icons/si";
import { IoPeopleSharp } from "react-icons/io5";
import { type Vehicle } from "@/lib/content";
import { TrackedLink } from "./TrackedLink";

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const title = `${vehicle.year} ${vehicle.brand} ${vehicle.model}`;
  const rangeLabel = vehicle.rangeKm
    ? `${vehicle.rangeKm} km${vehicle.rangeTestCycle ? ` (${vehicle.rangeTestCycle})` : ""}`
    : "Range: contact us";

  return (
    <article className="group bg-surface dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-2xl overflow-hidden hover:border-secondary dark:hover:border-primary hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Transparent EV cutout with no background box */}
      <Link href={`/cars/${vehicle.slug}/`} className="relative h-52 flex items-center justify-center px-4 pt-6 pb-2">
        {vehicle.images[0] ? (
          <Image
            src={vehicle.images[0]}
            alt={`${title} — ${vehicle.fuelType} vehicle at Moges Motors Addis Ababa`}
            width={640}
            height={390}
            className="w-full h-full object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500"
          />
        ) : null}
        <span className="absolute top-3 right-3 bg-primary text-black text-xs font-bold px-2.5 py-1 rounded-full">
          {vehicle.year} • New
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col bg-white dark:bg-dark-card/60">
        <h3 className="text-xl font-bold mb-3 font-[family-name:var(--font-display)]">
          <Link href={`/cars/${vehicle.slug}/`} className="hover:text-secondary dark:hover:text-primary transition-colors">
            {title}
          </Link>
        </h3>

        <div className="grid grid-cols-2 gap-2 mb-4 pb-4 border-b border-surface-border dark:border-dark-border text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <IoPeopleSharp aria-hidden="true" className="text-secondary dark:text-primary text-base shrink-0" />
            <span>{vehicle.seats ? `${vehicle.seats} Seats` : "Seats: N/A"}</span>
          </div>
          <div className="flex items-center gap-2 capitalize">
            <MdElectricBolt aria-hidden="true" className="text-secondary dark:text-primary text-base shrink-0" />
            <span>{vehicle.fuelType}</span>
          </div>
          <div className="flex items-center gap-2">
            <IoIosSpeedometer aria-hidden="true" className="text-secondary dark:text-primary text-base shrink-0" />
            <span>{rangeLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <SiAutomattic aria-hidden="true" className="text-secondary dark:text-primary text-base shrink-0" />
            <span>{vehicle.transmission ?? "Automatic"}</span>
          </div>
        </div>

        <div className="mt-auto flex justify-center pt-1">
          <TrackedLink
            href={`/cars/${vehicle.slug}/`}
            eventName="view_vehicle"
            eventParams={{ vehicle_slug: vehicle.slug }}
            className="bg-primary hover:bg-primary-dark text-black text-sm font-bold px-7 py-2.5 rounded-full transition-all duration-200 whitespace-nowrap"
          >
            Explore {vehicle.model}
          </TrackedLink>
        </div>
      </div>
    </article>
  );
}
