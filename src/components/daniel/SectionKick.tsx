export function SectionKick({ n, kicker }: { n: number; kicker: string }) {
  return (
    <div className="kick rv">
      <i />
      <b>{String(n).padStart(2, '0')}</b> {kicker}
    </div>
  )
}
