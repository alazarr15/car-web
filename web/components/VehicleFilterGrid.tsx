"use client";

import { useState } from "react";
import Link from "next/link";
import type { Vehicle } from "@/lib/content";
import { VehicleCard } from "./VehicleCard";

interface VehicleFilterGridProps {
  vehicles: Vehicle[];
  initialLimit?: number;
  showAllLink?: boolean;
}

export function VehicleFilterGrid({
  vehicles,
  initialLimit,
  showAllLink = false,
}: VehicleFilterGridProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>("");

  const brands = Array.from(
    vehicles.reduce((map, v) => {
      const existing = map.get(v.brandSlug);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(v.brandSlug, { brand: v.brand, brandSlug: v.brandSlug, count: 1 });
      }
      return map;
    }, new Map<string, { brand: string; brandSlug: string; count: number }>())
  ).map(([, value]) => value);

  // When a specific brand is clicked, always show all cars for that brand.
  // When "ALL" is active and initialLimit is set (e.g. 6 on Home), show the first initialLimit cars.
  const displayed = selectedBrand
    ? vehicles.filter((v) => v.brandSlug === selectedBrand)
    : initialLimit
      ? vehicles.slice(0, initialLimit)
      : vehicles;

  return (
    <div>
      {/* Brand Filter Buttons (client-side, no extra Phase 2 URLs) */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        <button
          type="button"
          onClick={() => setSelectedBrand("")}
          className={`px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200 cursor-pointer ${
            selectedBrand === ""
              ? "border-primary bg-primary text-black"
              : "border-surface-border dark:border-dark-border hover:border-secondary dark:hover:border-primary"
          }`}
        >
          ALL ({vehicles.length})
        </button>
        {brands.map((b) => (
          <button
            key={b.brandSlug}
            type="button"
            onClick={() => setSelectedBrand(b.brandSlug)}
            className={`px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200 cursor-pointer ${
              selectedBrand === b.brandSlug
                ? "border-primary bg-primary text-black"
                : "border-surface-border dark:border-dark-border hover:border-secondary dark:hover:border-primary"
            }`}
          >
            {b.brand} ({b.count})
          </button>
        ))}
      </div>

      {/* Vehicle Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayed.map((car) => (
          <VehicleCard key={car.slug} vehicle={car} />
        ))}
      </div>

      {/* View All button on Home when "ALL" is limited */}
      {showAllLink && selectedBrand === "" && initialLimit && vehicles.length > initialLimit ? (
        <div className="mt-10 flex justify-center">
          <Link
            href="/cars/"
            className="bg-black dark:bg-primary text-white dark:text-black hover:bg-secondary dark:hover:bg-primary-dark font-bold px-8 py-3.5 rounded-full text-sm transition-colors inline-flex items-center gap-2"
          >
            <span>View All {vehicles.length} Cars</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      ) : null}
    </div>
  );
}
