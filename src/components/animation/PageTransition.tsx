/** Clears the white navigation bar on inner pages. The homepage hero sits under the bar instead. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return <div className="page-top">{children}</div>;
}
