import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  slug: string;
  name: string;
  tagline: string;
  features: string[];
  image?: string;
};

export default function ProductCard({
  slug,
  name,
  tagline,
  features,
  image,
}: ProductCardProps) {
  return (
    <Link
      href={`/tyres/${slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-black/10 bg-white transition-shadow duration-200 hover:shadow-lg"
    >
      <div className="relative flex aspect-square items-center justify-center bg-grey-100">
        {image ? (
          <Image src={image} alt={name} fill className="object-contain p-8" />
        ) : (
          <span className="text-xs font-semibold uppercase tracking-wide text-grey-600">
            Image pending
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div>
          <h3 className="font-heading text-lg font-bold text-ink">{name}</h3>
          <p className="text-sm text-grey-600">{tagline}</p>
        </div>
        <ul className="flex flex-col gap-1">
          {features.slice(0, 3).map((feature) => (
            <li key={feature} className="text-xs text-grey-600">
              • {feature}
            </li>
          ))}
        </ul>
        <span className="mt-auto pt-2 text-sm font-semibold text-accent-blue">
          View details
          <span className="ml-1 inline-block transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
