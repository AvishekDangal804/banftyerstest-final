import Link from "next/link";

type CategoryCardProps = {
  title: string;
  description: string;
  href: string;
};

export default function CategoryCard({ title, description, href }: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col justify-between gap-6 rounded-lg border border-black/10 bg-white p-8 transition-colors duration-200 hover:border-accent-blue"
    >
      <div className="flex flex-col gap-3">
        <h3 className="font-heading text-xl font-bold text-ink">{title}</h3>
        <p className="text-sm text-grey-600">{description}</p>
      </div>
      <span className="text-sm font-semibold text-accent-blue">
        View range
        <span className="ml-1 inline-block transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}
