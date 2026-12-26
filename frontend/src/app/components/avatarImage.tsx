/**
 * Round profile photo. azeriand-library's Avatar renders an <img> without an
 * alt attribute and offers no prop for it, so the site uses this instead.
 * The image is decorative: the surrounding link carries the accessible name.
 */
export default function AvatarImage({ src }: { src: string }) {
  return <img src={src} alt="" width={48} height={48} className="card size-12 shrink-0 rounded-2xl object-cover" />;
}
