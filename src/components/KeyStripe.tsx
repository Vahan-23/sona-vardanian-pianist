type Props = {
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

export function KeyStripe({ orientation = 'horizontal', className = '' }: Props) {
  const count = orientation === 'vertical' ? 36 : 28

  if (orientation === 'vertical') {
    return (
      <div className={`flex h-full w-full flex-col bg-ivory ${className}`} aria-hidden="true">
        {Array.from({ length: count }, (_, index) => {
          const step = index % 7
          const black = step === 1 || step === 2 || step === 5
          const crimson = step === 5 && Math.floor(index / 7) % 2 === 1
          return (
            <div key={index} className="relative min-h-0 flex-1 border-b border-ink/10">
              {(black || crimson) && (
                <span className={`absolute inset-x-0 top-0 h-[62%] ${crimson ? 'bg-crimson' : 'bg-ink'}`} />
              )}
            </div>
          )
        })}
      </div>
    )
  }

  const white = 100 / count
  const blackWidth = white * 0.58
  const blacks: { left: number; crimson: boolean }[] = []
  for (let index = 0; index < count - 1; index += 1) {
    const step = index % 7
    if (step === 0 || step === 1 || step === 3 || step === 4 || step === 5) {
      blacks.push({
        left: (index + 1) * white - blackWidth / 2,
        crimson: step === 3 && Math.floor(index / 7) % 2 === 1,
      })
    }
  }

  return (
    <div className={`relative h-8 overflow-hidden bg-paper ${className}`} aria-hidden="true">
      <div className="absolute inset-0 flex">
        {Array.from({ length: count }, (_, index) => (
          <div key={index} className="h-full flex-1 border-r border-ink/10 last:border-r-0" />
        ))}
      </div>
      {blacks.map((key) => (
        <span
          key={`${key.left}`}
          className={`absolute top-0 h-[56%] ${key.crimson ? 'bg-crimson' : 'bg-ink'}`}
          style={{ left: `${key.left}%`, width: `${blackWidth}%` }}
        />
      ))}
    </div>
  )
}

export function EdgeKeys() {
  return (
    <div
      className="pointer-events-none fixed inset-y-0 left-0 z-30 hidden w-2.5 lg:block"
      aria-hidden="true"
    >
      <KeyStripe orientation="vertical" className="h-full" />
    </div>
  )
}
