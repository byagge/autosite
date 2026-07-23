import { cn } from "@/lib/utils";

const CDN_WIDTHS = [20, 40, 80, 160, 320] as const;

type FlagIconProps = {
  /** ISO 3166-1 alpha-2 country code, e.g. "pl", "de", "gb" */
  countryCode: string;
  /** Target render width in px — used to pick the closest CDN asset size */
  width?: number;
  className?: string;
};

/** Renders a country flag served from the flagcdn.com CDN (no emoji fonts). */
export function FlagIcon({ countryCode, width = 20, className }: FlagIconProps) {
  const bucket =
    CDN_WIDTHS.find((size) => size >= width) ?? CDN_WIDTHS[CDN_WIDTHS.length - 1];
  const code = countryCode.toLowerCase();

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w${bucket}/${code}.png`}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={cn("inline-block rounded-[2px] object-cover", className)}
    />
  );
}
