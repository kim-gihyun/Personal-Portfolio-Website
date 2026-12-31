export function PageHeader({ title, lede, children }: { title: string; lede?: string; children?: React.ReactNode }) {
  return <header className="page-header shell">
    <h1 className="page-title">{title}</h1>
    {lede && <p className="page-lede measure">{lede}</p>}
    {children}
    <div className="page-header-rule" aria-hidden="true"><span /></div>
  </header>;
}
