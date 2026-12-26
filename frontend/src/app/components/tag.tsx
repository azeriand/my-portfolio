import type { IconType } from 'react-icons';

/** Small technology chip (list item). Plain text on a translucent white fill, so it works on every pastel card. */
export default function Tag({ label, icon: Icon }: { label: string; icon?: IconType }) {
  return (
    <li className="inline-flex items-center gap-x-1.5 rounded-md border border-black/15 bg-white/60 px-2 py-0.5 text-[0.8125rem] font-medium leading-5 text-black">
      {Icon && <Icon aria-hidden="true" size={14} className="shrink-0" />}
      {label}
    </li>
  );
}
