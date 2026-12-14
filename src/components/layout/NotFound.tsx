/** The page for an unknown URL. It stays in the site's own language and type. */
export function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center px-[var(--pad)] text-center">
      <div>
        <h1 className="disp text-[clamp(48px,9vw,140px)]">Not found</h1>
        <p className="mt-4 text-smoke">That page does not exist.</p>
        <a
          href="/en/"
          className="mt-8 inline-block bg-acid px-4 py-2 font-medium text-bg transition-opacity duration-300 hover:opacity-80"
        >
          Franklin Media
        </a>
      </div>
    </main>
  )
}
