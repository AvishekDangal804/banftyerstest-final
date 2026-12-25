import { ArrowIcon } from "./Button";

/** Closes a tyre grid that has cells left over in its last row. */
export default function HelpTile() {
  return (
    <a
      href="/contact?type=product#enquiry"
      className="group flex flex-col justify-between gap-6 bg-charcoal-900 p-4 text-white transition-colors duration-200 hover:bg-banff-red sm:max-lg:col-span-2 sm:p-6"
    >
      <span className="font-display text-xl font-bold leading-tight sm:text-[1.75rem] sm:leading-[1.1]">
        Not sure which tyre fits?
      </span>
      <span>
        <span className="block text-sm leading-relaxed text-white/85 sm:text-[15px]">
          Send your vehicle and tyre size to the BANFF team.
        </span>
        <span className="mt-3 flex items-center gap-2 text-[15px] font-semibold">
          Product enquiry <ArrowIcon />
        </span>
      </span>
    </a>
  );
}
