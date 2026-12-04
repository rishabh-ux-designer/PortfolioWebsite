const assetPathPrefix = '/assets/kivo'

export default function KivoCover({ alt, lazy, full }: { alt: string; lazy?: boolean; full?: boolean }) {
  const loading = lazy ? 'lazy' : undefined

  return (
    <div className={`kivo-banner${full ? ' kivo-banner--full' : ''}`} role="img" aria-label={alt}>
      <div className="kivo-banner-stage">
        <img className="kivo-banner-logo" src={`${assetPathPrefix}/f1de1.png`} alt="" width={442} height={150} loading={loading} />
        {full && <p className="kivo-banner-subtitle">Traveling Feature for Kivo.ai</p>}
        <p className="kivo-banner-heading">UX Case Study</p>
        <div className="kivo-banner-screen">
          <img src={`${assetPathPrefix}/df987.png`} alt="" width={3426} height={4096} loading={loading} />
        </div>
        <span className="kivo-banner-cursor" aria-hidden="true">
          <span><img src={`${assetPathPrefix}/${full ? '1c8da.svg' : 'b9ce0.svg'}`} alt="" loading={loading} /></span>
        </span>
        <span className="kivo-banner-tag" aria-hidden="true" />
        <p className="kivo-banner-credit">Rishab</p>
      </div>
    </div>
  )
}
