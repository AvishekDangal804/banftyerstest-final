/**
 * Re-mounts on every navigation, giving each page a short, subtle fade-in.
 * The header and footer live in the layout, so they stay put.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
