"use client";

import { useState } from "react";
import Image from "next/image";
import type { Car } from "@/data/cars";
import { carImageDataUri } from "@/lib/carImage";
import { cn } from "@/lib/utils";

type CarImageProps = {
  car: Car;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function CarImage({ car, className, sizes, priority }: CarImageProps) {
  const [errored, setErrored] = useState(false);
  const src = !errored && car.image ? car.image : carImageDataUri(car);

  return (
    <Image
      src={src}
      alt={`${car.brand} ${car.model} ${car.trim}`}
      fill
      unoptimized
      priority={priority}
      loading={priority ? "eager" : undefined}
      sizes={sizes}
      onError={() => setErrored(true)}
      className={cn("object-cover", className)}
    />
  );
}
