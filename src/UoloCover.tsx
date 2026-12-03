const assetPathPrefix = '/assets'

const artwork = {
  didi: {
    title: 'AI DIDI',
    subtitle: '24/7 Smart Companion & Educator',
    glows: { center: 'a580e.svg', lower: '83968.svg', upper: '2c1ce.svg' },
    screens: [
      { slot: 'right', file: 'ca5d5.png', width: 360, height: 800 },
      { slot: 'left', file: 'fa0ec.png', width: 360, height: 800 },
    ],
  },
  nbfc: {
    title: 'NBFC',
    subtitle: 'NBFC Document Collection Portal',
    glows: { center: 'ae798.svg', lower: '2cdda.svg', upper: '4ac6d.svg' },
    screens: [
      { slot: 'right', file: 'c86d6.png', width: 750, height: 1600 },
      { slot: 'left', file: '9be4a.png', width: 750, height: 1600 },
      { slot: 'center', file: '9f5e3.png', width: 750, height: 1602 },
    ],
  },
} as const

export default function UoloCover({ variant, alt, lazy }: { variant: keyof typeof artwork; alt: string; lazy?: boolean }) {
  const { title, subtitle, glows, screens } = artwork[variant]
  const loading = lazy ? 'lazy' : undefined

  return (
    <div className={`uolo-cover uolo-cover--${variant}`} role="img" aria-label={alt}>
      <div className="uolo-cover-stage">
        {Object.entries(glows).map(([edge, file]) => (
          <img key={edge} className={`uolo-glow uolo-glow--${edge}`} src={`${assetPathPrefix}/${file}`} alt="" loading={loading} />
        ))}
        <div className="uolo-cover-copy">
          <p>{title}</p>
          <p>{subtitle}</p>
        </div>
        {screens.map(({ slot, file, width, height }) => (
          <div key={slot} className={`uolo-phone uolo-phone--${slot}`}>
            <img src={`${assetPathPrefix}/${file}`} width={width} height={height} alt="" loading={loading} />
          </div>
        ))}
      </div>
    </div>
  )
}
