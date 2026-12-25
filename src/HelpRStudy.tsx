import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import toolsGraphic from '@/imports/Frame_1-1.png'
import type { CaseChapter } from './StudyMedia'

// Preserve the coordinates of authored diagrams while adapting their viewport.
function StudyComposition({ width, height, minWidth = 0, label, children }: { width: number; height: number; minWidth?: number; label?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    const element = root.current
    if (!element) return
    const resize = () => setScale(Math.min(1, Math.max(minWidth, element.clientWidth) / width))
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    return () => observer.disconnect()
  }, [minWidth, width])
  return (
    <div ref={root} className="w-full min-w-0 overflow-x-auto rounded-lg" role={label ? 'region' : undefined} aria-label={label} tabIndex={minWidth ? 0 : undefined}>
      <div className="relative mx-auto" style={{ width: width * scale, height: height * scale }}>
        <div className="absolute top-0 left-0 origin-top-left" style={{ width, height, transform: `scale(${scale})` }}>{children}</div>
      </div>
    </div>
  )
}

const imgImage700 = '/assets/help-r/a37c6f37b7cf17b2.png'
const imgImage701 = '/assets/help-r/99782160b3611c78.png'
const imgImage702 = '/assets/help-r/65b75db0c06f54a4.png'
const imgImage703 = '/assets/help-r/0c91492a6976c6b9.png'
const imgImage691 = '/assets/help-r/26fddb03a42d9574.png'
const imgImage692 = '/assets/help-r/fc80c48bf30b25e0.png'
const imgImage693 = '/assets/help-r/4c53bd866a410971.png'
const imgImage694 = '/assets/help-r/7ab22268fdecd49c.png'
const imgImage695 = '/assets/help-r/7e50c7d8dee312ca.png'
const imgImage704 = '/assets/help-r/3f7fec051cf9f601.png'
const imgImage705 = '/assets/help-r/e6c502dc07aedae0.png'
const imgImage706 = '/assets/help-r/d6dffffff89d132a.png'
const imgImage707 = '/assets/help-r/a1510c214df8ace9.png'
const imgImage708 = '/assets/help-r/0cbafed66af67eb5.png'
const imgImage709 = '/assets/help-r/5073c23745d71317.png'
const imgImage710 = '/assets/help-r/d184b038d57e8776.png'
const imgImage711 = '/assets/help-r/895dc390c4c73d9e.png'
const imgImage696 = '/assets/help-r/25800aaa14585312.png'
const imgImage712 = '/assets/help-r/61cf979c97e51bb9.png'
const imgImage713 = '/assets/help-r/795e6d6c2acf40a7.png'
const imgEllipse = '/assets/help-r/80f1bde41daaacb8.svg'
const imgEllipse1 = '/assets/help-r/1e30a03896ea4754.svg'
const imgEllipse2 = '/assets/help-r/136b329577082a83.svg'
const imgEllipse3 = '/assets/help-r/f36a5581e60b8ab5.svg'
const imgEllipse4 = '/assets/help-r/3c8436ba80887c14.svg'
const imgEllipse5 = '/assets/help-r/469e57c480384d8a.svg'
const imgEllipse6 = '/assets/help-r/6b1fa8bd3c80b6d6.svg'
const imgEllipse7 = '/assets/help-r/1397a524ff1d37e9.svg'
const imgEllipse8 = '/assets/help-r/9b9abc2011f9917e.svg'
const imgEllipse9 = '/assets/help-r/207b257eaaa18b0e.svg'
const imgEllipse10 = '/assets/help-r/4c68b0cbfc3cfdd9.svg'
const imgEllipse11 = '/assets/help-r/870e7cd872fd5b0b.svg'
const imgEllipse12 = '/assets/help-r/a05c879539c80a89.svg'
const imgEllipse13 = '/assets/help-r/ff633f57305789bb.svg'
const imgEllipse14 = '/assets/help-r/50e8d4434f3491f9.svg'
const imgEllipse15 = '/assets/help-r/3113f0f29f479413.svg'

type HelpRImageProps = { alt: string; width: number; height: number; className?: string }
  & ({ file: string; src?: never } | { src: string; file?: never })

function HelpRImage({ file, src, alt, width, height, className = '' }: HelpRImageProps) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <p className={`w-full rounded-lg border border-(--line) bg-(--card-surface) p-4 text-sm text-(--muted) ${className}`}>{alt} (image unavailable)</p>
    : <img src={src ?? `/assets/help-r/${file}`} alt={alt} width={width} height={height} className={`block h-auto w-full rounded-lg object-contain ${className}`} loading="lazy" decoding="async" onError={() => setFailed(true)} />
}

export const helpRChapters: CaseChapter[] = [
  { id: "helpr-overview", title: "Overview", className: 'helpr-chapter', body: <div className="grid min-w-0 gap-5"><p className="font-normal relative shrink-0 text-[16px] w-full">
            Help R makes it easier for homeowners to find trusted maids, cooks, and helpers, then book ongoing support in one place.
          </p></div> },
  { id: "helpr-problem", title: "The problem", className: 'helpr-chapter', body: <div className="grid min-w-0 gap-5"><p className="font-normal relative shrink-0 text-[16px] text-(--ink) w-full">
            Helpers often rely on informal referrals and can face late payments. Homeowners struggle to find trustworthy help and manage missed visits or inconsistent service.
          </p>
<div className="grid w-full gap-4 sm:grid-cols-2">
            <div className="bg-(--card-surface) content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[24px] relative rounded-[8px] self-stretch">
              <p className="font-semibold relative shrink-0 text-[16px] text-(--ink) w-full">
                For helpers
              </p>
              <p className="font-normal relative shrink-0 text-(--muted) text-[14px] w-full">
                Hard to find steady work and get paid on time.
              </p>
            </div>
            <div className="bg-(--card-surface) content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[24px] relative rounded-[8px] self-stretch">
              <p className="font-semibold relative shrink-0 text-[16px] text-(--ink) w-full">
                For homeowners
              </p>
              <p className="font-normal relative shrink-0 text-(--muted) text-[14px] w-full">
                Hard to find trustworthy help with reliable availability.
              </p>
            </div>
          </div>
<div className="bg-[#2d40ef] content-stretch flex flex-col gap-[8px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full">
            <p className="font-bold relative shrink-0 text-white text-[14px] w-full">
              How might we
            </p>
            <p className="font-semibold relative shrink-0 text-[24px] text-white w-full">
              How might we help homeowners and helpers find the right match and build trust in one place?
            </p>
          </div></div> },
  { id: "helpr-possible-solution", title: "Possible solution", className: 'helpr-chapter', body: <div className="grid min-w-0 gap-5"><p className="font-normal relative shrink-0 text-[16px] w-full">
            A digital platform where maids and helpers could register, build their profiles, and house owners could directly hire them without the need for extensive inquiries. This platform eliminates the need for maids to search for work extensively, providing a more streamlined process for both parties.
          </p></div> },
  { id: "helpr-duration-tools", title: "Project Duration and Tools", navTitle: "Duration & tools", className: 'helpr-chapter', body: <div className="grid min-w-0 gap-5"><div className="grid w-full gap-8 sm:grid-cols-2"><div className="min-w-0 space-y-4"><h3 className="text-xl font-semibold">Project Duration</h3><div className="-mr-[27px] -ml-[27px] flex w-full flex-wrap gap-4 text-center">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-28">
                <p className="font-bold relative shrink-0 text-(--blue) text-[44px] w-full">
                  20
                </p>
                <p className="font-normal relative shrink-0 text-(--ink) text-[18px] w-full">
                  Weeks
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-28">
                <p className="font-bold relative shrink-0 text-(--blue) text-[44px] w-full">
                  30+
                </p>
                <p className="font-normal relative shrink-0 text-(--ink) text-[18px] w-full">
                  Screens
                </p>
              </div>
            </div></div><div className="min-w-0 space-y-4"><h3 className="text-xl font-semibold">Tools Used</h3><HelpRImage src={toolsGraphic} alt="Tools used: Adobe Illustrator, Figma, Miro, and Google Docs" width={1856} height={784} className="mr-0 ml-0 max-w-[340px]" /></div></div></div> },
  { id: "helpr-research", title: "Research", className: 'helpr-chapter', body: <div className="grid min-w-0 gap-5"><p className="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-(--ink)">
            5+ user interviews and 24+ online survey responses shaped the opportunity.
          </p>
<div className="grid w-full gap-5 rounded-xl border border-(--line) bg-(--paper) p-5 sm:p-6">
            <p className="font-bold relative shrink-0 text-(--ink) text-[16px] max-w-full">
              Survey takeaways · 24+ responses
            </p>
            <div className="grid gap-4 sm:grid-cols-3 min-w-0">
              <div className="bg-(--card-surface) border border-(--line) border-solid content-stretch flex flex-col gap-[14px] items-start justify-center pb-[24px] pt-[28px] px-[24px] relative rounded-[12px] shrink-0 max-w-full min-w-0">
                <p className="font-bold relative shrink-0 text-(--blue) text-sm max-w-full">
                  USE
                </p>
                <p className="font-bold relative shrink-0 text-(--ink) text-4xl max-w-full">
                  80%
                </p>
                <p className="font-semibold relative shrink-0 text-(--ink) text-[18px] max-w-full">
                  already hire a helper
                </p>
                <p className="font-normal relative shrink-0 text-(--muted) text-[14px] max-w-full">
                  From the online survey
                </p>
              </div>
              <div className="bg-(--card-surface) border border-(--line) border-solid content-stretch flex flex-col gap-[14px] items-start justify-center pb-[24px] pt-[28px] px-[24px] relative rounded-[12px] shrink-0 max-w-full min-w-0">
                <p className="font-bold relative shrink-0 text-(--blue) text-sm max-w-full">
                  DISCOVERY
                </p>
                <p className="font-bold relative shrink-0 text-(--ink) text-4xl max-w-full">
                  70%
                </p>
                <p className="font-semibold relative shrink-0 text-(--ink) text-[18px] max-w-full">
                  find helpers offline
                </p>
                <p className="font-normal relative shrink-0 text-(--muted) text-[14px] max-w-full">
                  From the online survey
                </p>
              </div>
              <div className="bg-(--card-surface) border border-(--line) border-solid content-stretch flex flex-col gap-[14px] items-start justify-center pb-[24px] pt-[28px] px-[24px] relative rounded-[12px] shrink-0 max-w-full min-w-0">
                <p className="font-bold relative shrink-0 text-(--blue) text-sm max-w-full">
                  TRUST
                </p>
                <p className="font-bold relative shrink-0 text-(--ink) text-4xl max-w-full">
                  40%
                </p>
                <p className="font-semibold relative shrink-0 text-(--ink) text-[18px] max-w-full">
                  rank trustworthiness first
                </p>
                <p className="font-normal relative shrink-0 text-(--muted) text-[14px] max-w-full">
                  From the online survey
                </p>
              </div>
            </div>
          </div>
<div className="grid w-full gap-5 sm:grid-cols-2"><div className="min-w-0 "><StudyComposition width={525.273} height={402.545} ><div className="absolute bg-white border-[#e3e1e8] border-[1.473px] border-solid h-[402.545px] left-0 rounded-[19.636px] top-0 w-[525.273px]" />
<div className="absolute left-[164.45px] size-[196.364px] top-[39.27px]">
              <div className="absolute bottom-[60.2%] left-1/2 right-[2.45%] top-0">
                <img alt="" loading="lazy" decoding="async" className="block max-w-none size-full" src={imgEllipse} />
              </div>
            </div>
<div className="absolute bg-[#1f1a24] h-[25.527px] left-[292.17px] rounded-[7.855px] top-[51.61px] w-[47.127px]" />
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[315.73px] not-italic text-[12.764px] text-center text-white top-[54.56px] w-[47.127px]">
              20%
            </p>
<div className="absolute left-[164.45px] size-[196.364px] top-[39.27px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
            </div>
<div className="absolute bg-[#1f1a24] h-[25.527px] left-[185.98px] rounded-[7.855px] top-[197.77px] w-[47.127px]" />
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[209.54px] not-italic text-[12.764px] text-center text-white top-[200.71px] w-[47.127px]">
              80%
            </p>
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[262.64px] not-italic text-[#222] text-[17.673px] text-center top-[260.18px] w-[486px]">
              Do you hire a maid, cook, or other helper?
            </p>
<div className="absolute left-[157.09px] size-[13.745px] top-[351.49px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
<p className="[word-break:break-word] absolute font-normal leading-[normal] left-[176.73px] not-italic text-[#222] text-[13.745px] top-[348.55px] w-[86.4px]">
              Yes
            </p>
<div className="absolute left-[274.91px] size-[13.745px] top-[351.49px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
<p className="[word-break:break-word] absolute font-normal leading-[normal] left-[294.55px] not-italic text-[#222] text-[13.745px] top-[348.55px] w-[86.4px]">
              No
            </p></StudyComposition></div>
<div className="min-w-0 "><StudyComposition width={525.273} height={402.545} ><div className="absolute bg-white border-[#e3e1e8] border-[1.473px] border-solid h-[402.545px] left-[0px] rounded-[19.636px] top-0 w-[525.273px]" />
<div className="absolute left-[164.45px] size-[196.364px] top-[39.27px]">
              <div className="absolute bottom-[34.55%] left-1/2 right-0 top-0">
                <img alt="" loading="lazy" decoding="async" className="block max-w-none size-full" src={imgEllipse4} />
              </div>
            </div>
<div className="absolute bg-[#1f1a24] h-[25.527px] left-[312.15px] rounded-[7.855px] top-[71.6px] w-[47.127px]" />
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[335.71px] not-italic text-[12.764px] text-center text-white top-[74.54px] w-[47.127px]">
              30%
            </p>
<div className="absolute left-[164.45px] size-[196.364px] top-[39.27px]">
              <div className="absolute inset-[0_2.45%_0_0]">
                <img alt="" loading="lazy" decoding="async" className="block max-w-none size-full" src={imgEllipse5} />
              </div>
            </div>
<div className="absolute bg-[#1f1a24] h-[25.527px] left-[165.99px] rounded-[7.855px] top-[177.78px] w-[47.127px]" />
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[189.56px] not-italic text-[12.764px] text-center text-white top-[180.73px] w-[47.127px]">
              70%
            </p>
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[262.63px] not-italic text-[#222] text-[17.673px] text-center top-[260.18px] w-[486px]">
              How do you usually find a helper?
            </p>
<div className="absolute left-[132.54px] size-[13.745px] top-[351.49px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
<p className="[word-break:break-word] absolute font-normal leading-[normal] left-[152.18px] not-italic text-[#222] text-[13.745px] top-[348.55px] w-[110.945px]">
              Online
            </p>
<div className="absolute left-[274.91px] size-[13.745px] top-[351.49px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
<p className="[word-break:break-word] absolute font-normal leading-[normal] left-[294.54px] not-italic text-[#222] text-[13.745px] top-[348.55px] w-[110.945px]">
              Offline
            </p></StudyComposition></div>
<div className="min-w-0 "><StudyComposition width={525.273} height={402.545} ><div className="absolute bg-white border-[#e3e1e8] border-[1.473px] border-solid h-[402.545px] left-0 rounded-[19.636px] top-[0px] w-[525.273px]" />
<div className="absolute left-[164.45px] size-[196.364px] top-[39.27px]">
              <div className="absolute inset-[0_0_0_2.45%]">
                <img alt="" loading="lazy" decoding="async" className="block max-w-none size-full" src={imgEllipse6} />
              </div>
            </div>
<div className="absolute bg-[#1f1a24] h-[25.527px] left-[312.15px] rounded-[7.855px] top-[177.78px] w-[47.127px]" />
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[335.71px] not-italic text-[12.764px] text-center text-white top-[180.73px] w-[47.127px]">
              70%
            </p>
<div className="absolute left-[164.45px] size-[196.364px] top-[39.27px]">
              <div className="absolute bottom-[34.55%] left-0 right-1/2 top-0">
                <img alt="" loading="lazy" decoding="async" className="block max-w-none size-full" src={imgEllipse7} />
              </div>
            </div>
<div className="absolute bg-[#1f1a24] h-[25.527px] left-[166px] rounded-[7.855px] top-[71.6px] w-[47.127px]" />
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[189.56px] not-italic text-[12.764px] text-center text-white top-[74.54px] w-[47.127px]">
              30%
            </p>
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[262.64px] not-italic text-[#222] text-[17.673px] text-center top-[260.18px] w-[486px]">
              Are you satisfied with their work?
            </p>
<div className="absolute left-[108px] size-[13.745px] top-[351.49px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
<p className="[word-break:break-word] absolute font-normal leading-[normal] left-[127.64px] not-italic text-[#222] text-[13.745px] top-[348.55px] w-[135.491px]">
              Satisfied
            </p>
<div className="absolute left-[274.91px] size-[13.745px] top-[351.49px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
<p className="[word-break:break-word] absolute font-normal leading-[normal] left-[294.55px] not-italic text-[#222] text-[13.745px] top-[348.55px] w-[135.491px]">
              Not Satisfied
            </p></StudyComposition></div>
<div className="min-w-0 "><StudyComposition width={525.273} height={402.545} ><div className="absolute bg-white border-[#e3e1e8] border-[1.473px] border-solid h-[402.545px] left-[0px] rounded-[19.636px] top-[0px] w-[525.273px]" />
<div className="absolute left-[164.45px] size-[196.364px] top-[39.27px]">
              <div className="absolute bottom-[60.2%] left-1/2 right-[2.45%] top-0">
                <img alt="" loading="lazy" decoding="async" className="block max-w-none size-full" src={imgEllipse8} />
              </div>
            </div>
<div className="absolute bg-[#1f1a24] h-[25.527px] left-[292.16px] rounded-[7.855px] top-[51.61px] w-[47.127px]" />
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[315.73px] not-italic text-[12.764px] text-center text-white top-[54.56px] w-[47.127px]">
              20%
            </p>
<div className="absolute left-[164.45px] size-[196.364px] top-[39.27px]">
              <div className="absolute inset-[34.55%_0_34.55%_81.38%]">
                <img alt="" loading="lazy" decoding="async" className="block max-w-none size-full" src={imgEllipse9} />
              </div>
            </div>
<div className="absolute bg-[#1f1a24] h-[25.527px] left-[329.4px] rounded-[7.855px] top-[124.69px] w-[47.127px]" />
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[352.96px] not-italic text-[12.764px] text-center text-white top-[127.64px] w-[47.127px]">
              10%
            </p>
<div className="absolute left-[164.45px] size-[196.364px] top-[39.27px]">
              <div className="absolute inset-[60.2%_2.45%_0_2.45%]">
                <img alt="" loading="lazy" decoding="async" className="block max-w-none size-full" src={imgEllipse10} />
              </div>
            </div>
<div className="absolute bg-[#1f1a24] h-[25.527px] left-[239.07px] rounded-[7.855px] top-[215.02px] w-[47.127px]" />
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[262.63px] not-italic text-[12.764px] text-center text-white top-[217.96px] w-[47.127px]">
              40%
            </p>
<div className="absolute left-[164.45px] size-[196.364px] top-[39.27px]">
              <div className="absolute bottom-[34.55%] left-0 right-1/2 top-0">
                <img alt="" loading="lazy" decoding="async" className="block max-w-none size-full" src={imgEllipse11} />
              </div>
            </div>
<div className="absolute bg-[#1f1a24] h-[25.527px] left-[165.99px] rounded-[7.855px] top-[71.6px] w-[47.127px]" />
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[189.56px] not-italic text-[12.764px] text-center text-white top-[74.54px] w-[47.127px]">
              30%
            </p>
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[262.63px] not-italic text-[#222] text-[17.673px] text-center top-[260.18px] w-[486px]">
              What matters most when choosing a helper?
            </p>
<div className="absolute left-[29.45px] size-[13.745px] top-[334.8px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
<p className="[word-break:break-word] absolute font-normal leading-[normal] left-[49.09px] not-italic text-[#222] text-[13.745px] top-[331.85px] w-[214.036px]">
              Trustworthiness
            </p>
<div className="absolute left-[274.91px] size-[13.745px] top-[334.8px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse12} />
            </div>
<p className="[word-break:break-word] absolute font-normal leading-[normal] left-[294.54px] not-italic text-[#222] text-[13.745px] top-[331.85px] w-[214.036px]">
              Experience
            </p>
<div className="absolute left-[29.45px] size-[13.745px] top-[364.25px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
<p className="[word-break:break-word] absolute font-normal leading-[normal] left-[49.09px] not-italic text-[#222] text-[13.745px] top-[361.31px] w-[214.036px]">
              Reliability
            </p>
<div className="absolute left-[274.91px] size-[13.745px] top-[364.25px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse13} />
            </div>
<p className="[word-break:break-word] absolute font-normal leading-[normal] left-[294.54px] not-italic text-[#222] text-[13.745px] top-[361.31px] w-[214.036px]">
              Cost
            </p></StudyComposition></div>
<div className="min-w-0 sm:col-span-2"><StudyComposition width={1080} height={402.545} minWidth={620} label="Household tasks survey chart"><div className="absolute bg-white border-[#e3e1e8] border-[1.473px] border-solid h-[402.545px] left-0 rounded-[19.636px] top-[0px] w-[1080px]" />
<div className="absolute left-[441.82px] size-[196.364px] top-[39.27px]">
              <div className="absolute inset-[0_0_0_20.61%]">
                <img alt="" loading="lazy" decoding="async" className="block max-w-none size-full" src={imgEllipse14} />
              </div>
            </div>
<div className="absolute bg-[#1f1a24] h-[25.527px] left-[602.34px] rounded-[7.855px] top-[152.6px] w-[47.127px]" />
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[625.91px] not-italic text-[12.764px] text-center text-white top-[155.55px] w-[47.127px]">
              60%
            </p>
<div className="absolute left-[441.82px] size-[196.364px] top-[39.27px]">
              <div className="absolute inset-[60.2%_69.4%_9.55%_2.45%]">
                <img alt="" loading="lazy" decoding="async" className="block max-w-none size-full" src={imgEllipse15} />
              </div>
            </div>
<div className="absolute bg-[#1f1a24] h-[25.527px] left-[443.36px] rounded-[7.855px] top-[177.78px] w-[47.127px]" />
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[466.92px] not-italic text-[12.764px] text-center text-white top-[180.73px] w-[47.127px]">
              10%
            </p>
<div className="absolute left-[441.82px] size-[196.364px] top-[39.27px]">
              <div className="absolute bottom-[34.55%] left-0 right-1/2 top-0">
                <img alt="" loading="lazy" decoding="async" className="block max-w-none size-full" src={imgEllipse7} />
              </div>
            </div>
<div className="absolute bg-[#1f1a24] h-[25.527px] left-[443.36px] rounded-[7.855px] top-[71.6px] w-[47.127px]" />
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[466.92px] not-italic text-[12.764px] text-center text-white top-[74.54px] w-[47.127px]">
              30%
            </p>
<p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[540px] not-italic text-[#222] text-[17.673px] text-center top-[260.18px] w-[1040.727px]">
              Which household tasks do you need help with?
            </p>
<div className="absolute left-[333.82px] size-[13.745px] top-[351.49px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
<p className="[word-break:break-word] absolute font-normal leading-[normal] left-[353.45px] not-italic text-[#222] text-[13.745px] top-[348.55px] w-[115.855px]">
              Cleaning
            </p>
<div className="absolute left-[481.09px] size-[13.745px] top-[351.49px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
<p className="[word-break:break-word] absolute font-normal leading-[normal] left-[500.73px] not-italic text-[#222] text-[13.745px] top-[348.55px] w-[115.855px]">
              Cooking
            </p>
<div className="absolute left-[628.36px] size-[13.745px] top-[351.49px]">
              <img alt="" loading="lazy" decoding="async" className="absolute block inset-0 max-w-none size-full" src={imgEllipse13} />
            </div>
<p className="[word-break:break-word] absolute font-normal leading-[normal] left-[648px] not-italic text-[#222] text-[13.745px] top-[348.55px] w-[115.855px]">
              Childcare
            </p></StudyComposition></div></div></div> },
  { id: "helpr-personas", title: "Who we designed for", className: 'helpr-chapter', body: <div className="grid min-w-0 gap-5"><div className="grid w-full gap-5 min-[900px]:grid-cols-2">
            <div className="bg-(--card-surface) border border-(--line) border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px p-[24px] relative rounded-[20px]">
              <div className="content-stretch flex gap-[14px] items-center relative shrink-0 w-full max-sm:flex-wrap">
                <div className="bg-(--paper) content-stretch flex flex-col items-center justify-center relative rounded-[32px] shrink-0 size-[64px]">
                  <p className="[word-break:break-word] font-bold leading-[34px] not-italic relative shrink-0 text-(--blue) text-[28px] text-center w-full">
                    D
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px relative">
                  <div className="content-stretch flex items-start py-[6px] relative rounded-[9px] shrink-0">
                    <p className="[word-break:break-word] font-bold leading-[26px] not-italic relative self-stretch shrink-0 text-(--ink) text-[22px] max-w-full">
                      Deepanshu Srivastava
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[7px] items-start relative shrink-0 flex-wrap">
                    <div className="bg-(--paper) border border-(--line) border-solid content-stretch flex items-start px-[10px] py-[5px] relative rounded-[7px] shrink-0">
                      <p className="[word-break:break-word] font-bold leading-[18px] not-italic relative self-stretch shrink-0 text-(--blue) text-[14px] max-w-full">
                        25 years old
                      </p>
                    </div>
                    <div className="bg-(--paper) border border-(--line) border-solid content-stretch flex items-start px-[10px] py-[5px] relative rounded-[7px] shrink-0">
                      <p className="[word-break:break-word] font-bold leading-[18px] not-italic relative shrink-0 text-(--blue) text-[14px] whitespace-nowrap">
                        Pharma Product Executive
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[20px] not-italic relative shrink-0 w-full">
                <p className="font-extrabold relative shrink-0 text-(--blue) text-[16px] whitespace-nowrap">
                  Background
                </p>
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                  <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full whitespace-nowrap">
                    <p className="font-bold relative shrink-0 text-(--blue) text-[14px]">
                      •
                    </p>
                    <p className="font-normal relative shrink-0 text-(--muted) text-[15px]">
                      Education: MBA in Pharma
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full whitespace-nowrap">
                    <p className="font-bold relative shrink-0 text-(--blue) text-[14px]">
                      •
                    </p>
                    <p className="font-normal relative shrink-0 text-(--muted) text-[15px]">
                      Location: Azamgarh, UP
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                    <p className="font-bold relative shrink-0 text-(--blue) text-[14px] whitespace-nowrap">
                      •
                    </p>
                    <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                      A busy consultant in Delhi who needs a reliable housemaid for his demanding work schedule.
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full">
                <div className="bg-[#e9e2f0] h-px relative shrink-0 w-full" />
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[20px] not-italic relative shrink-0 w-full">
                  <p className="font-extrabold relative shrink-0 text-[#176152] text-[16px] w-full">
                    Goals and needs
                  </p>
                  <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                    <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                      <p className="font-bold relative shrink-0 text-[#176152] text-[14px] whitespace-nowrap">
                        •
                      </p>
                      <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                        An easy app with quick booking, in-app payments and chat with helpers
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                      <p className="font-bold relative shrink-0 text-[#176152] text-[14px] whitespace-nowrap">
                        •
                      </p>
                      <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                        Experienced, background-checked and reliable helpers
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                      <p className="font-bold relative shrink-0 text-[#176152] text-[14px] whitespace-nowrap">
                        •
                      </p>
                      <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                        Flexible scheduling for both office and home
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full">
                <div className="bg-[#e9e2f0] h-px relative shrink-0 w-full" />
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[20px] not-italic relative shrink-0 w-full">
                  <p className="font-extrabold relative shrink-0 text-[#943f3a] text-[16px] w-full">
                    Pain points
                  </p>
                  <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                    <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                      <p className="font-bold relative shrink-0 text-[#943f3a] text-[14px] whitespace-nowrap">
                        •
                      </p>
                      <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                        Hard to search and hire offline with a busy schedule
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                      <p className="font-bold relative shrink-0 text-[#943f3a] text-[14px] whitespace-nowrap">
                        •
                      </p>
                      <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                        Helpers not arriving on time causes problems at the office
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                      <p className="font-bold relative shrink-0 text-[#943f3a] text-[14px] whitespace-nowrap">
                        •
                      </p>
                      <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                        Sudden holidays without informing
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-(--card-surface) border border-(--line) border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px p-[24px] relative rounded-[20px]">
              <div className="content-stretch flex gap-[14px] items-center relative shrink-0 w-full max-sm:flex-wrap">
                <div className="bg-(--paper) content-stretch flex flex-col items-center justify-center relative rounded-[41px] shrink-0 size-[64px]">
                  <p className="[word-break:break-word] font-bold leading-[34px] not-italic relative shrink-0 text-(--blue) text-[28px] text-center w-full">
                    S
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px relative">
                  <div className="content-stretch flex items-center py-[6px] relative rounded-[9px] shrink-0">
                    <p className="[word-break:break-word] font-bold h-full leading-[26px] not-italic relative shrink-0 text-(--ink) text-[22px] max-w-full">Sneha Singh</p>
                  </div>
                  <div className="content-stretch flex gap-[7px] items-start relative shrink-0 flex-wrap">
                    <div className="bg-(--paper) border border-(--line) border-solid content-stretch flex items-start px-[10px] py-[5px] relative rounded-[7px] shrink-0">
                      <p className="[word-break:break-word] font-bold leading-[18px] not-italic relative self-stretch shrink-0 text-(--blue) text-[14px] max-w-full">
                        22 years old
                      </p>
                    </div>
                    <div className="bg-(--paper) border border-(--line) border-solid content-stretch flex items-start px-[10px] py-[5px] relative rounded-[7px] shrink-0">
                      <p className="[word-break:break-word] font-bold leading-[18px] not-italic relative shrink-0 text-(--blue) text-[14px] whitespace-nowrap">
                        Editor and Graphic Designer at DMG
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[20px] not-italic relative shrink-0 w-full">
                <p className="font-extrabold relative shrink-0 text-(--blue) text-[16px] whitespace-nowrap">
                  Background
                </p>
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                  <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full whitespace-nowrap">
                    <p className="font-bold relative shrink-0 text-(--blue) text-[14px]">
                      •
                    </p>
                    <p className="font-normal relative shrink-0 text-(--muted) text-[15px]">
                      Education: Bachelor in Design
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full whitespace-nowrap">
                    <p className="font-bold relative shrink-0 text-(--blue) text-[14px]">
                      •
                    </p>
                    <p className="font-normal relative shrink-0 text-(--muted) text-[15px]">
                      Location: Preet Vihar, Delhi
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                    <p className="font-bold relative shrink-0 text-(--blue) text-[14px] whitespace-nowrap">
                      •
                    </p>
                    <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                      A very professional editor and designer who gets late for office when her maid does not come on time.
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full">
                <div className="bg-[#e9e2f0] h-px relative shrink-0 w-full" />
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[20px] not-italic relative shrink-0 w-full">
                  <p className="font-extrabold relative shrink-0 text-[#176152] text-[16px] w-full">
                    Goals and needs
                  </p>
                  <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                    <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                      <p className="font-bold relative shrink-0 text-[#176152] text-[14px] whitespace-nowrap">
                        •
                      </p>
                      <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                        An easy app with quick booking, in-app payments and chat with helpers
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                      <p className="font-bold relative shrink-0 text-[#176152] text-[14px] whitespace-nowrap">
                        •
                      </p>
                      <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                        A secure way to connect with trustworthy helpers
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                      <p className="font-bold relative shrink-0 text-[#176152] text-[14px] whitespace-nowrap">
                        •
                      </p>
                      <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                        Background-checked and reliable helpers
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full">
                <div className="bg-[#e9e2f0] h-px relative shrink-0 w-full" />
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[20px] not-italic relative shrink-0 w-full">
                  <p className="font-extrabold relative shrink-0 text-[#943f3a] text-[16px] w-full">
                    Pain points
                  </p>
                  <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                    <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                      <p className="font-bold relative shrink-0 text-[#943f3a] text-[14px] whitespace-nowrap">
                        •
                      </p>
                      <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                        Often fails to find a maid and has to do the work herself
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                      <p className="font-bold relative shrink-0 text-[#943f3a] text-[14px] whitespace-nowrap">
                        •
                      </p>
                      <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                        Has had to remove helpers who did not work properly
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[9px] items-start relative shrink-0 w-full">
                      <p className="font-bold relative shrink-0 text-[#943f3a] text-[14px] whitespace-nowrap">
                        •
                      </p>
                      <p className="flex-[1_0_0] font-normal min-w-px relative self-stretch text-(--muted) text-[15px]">
                        Unplanned holidays without asking
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div></div> },
  { id: "helpr-booking-flow", title: "Booking flow", className: 'helpr-chapter', body: <div className="grid min-w-0 gap-5"><div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <div className="bg-(--card-surface) content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[24px] relative rounded-[8px] self-stretch">
              <p className="relative shrink-0 text-(--blue) text-[14px] w-full">
                01
              </p>
              <p className="relative shrink-0 text-[18px] text-(--ink) w-full">
                Open Home
              </p>
            </div>
            <div className="bg-(--card-surface) content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[24px] relative rounded-[8px] self-stretch">
              <p className="relative shrink-0 text-(--blue) text-[14px] w-full">
                02
              </p>
              <p className="relative shrink-0 text-[18px] text-(--ink) w-full">
                View worker profile
              </p>
            </div>
            <div className="bg-(--card-surface) content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[24px] relative rounded-[8px] self-stretch">
              <p className="relative shrink-0 text-(--blue) text-[14px] w-full">
                03
              </p>
              <p className="relative shrink-0 text-[18px] text-(--ink) w-full">
                Book
              </p>
            </div>
            <div className="bg-(--card-surface) content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[24px] relative rounded-[8px] self-stretch">
              <p className="relative shrink-0 text-(--blue) text-[14px] w-full">
                04
              </p>
              <p className="relative shrink-0 text-[18px] text-(--ink) w-full">
                Enter details
              </p>
            </div>
            <div className="bg-(--card-surface) content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[24px] relative rounded-[8px] self-stretch">
              <p className="relative shrink-0 text-(--blue) text-[14px] w-full">
                05
              </p>
              <p className="relative shrink-0 text-[18px] text-(--ink) w-full">
                Pay
              </p>
            </div>
            <div className="bg-(--card-surface) content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[24px] relative rounded-[8px] self-stretch">
              <p className="relative shrink-0 text-(--blue) text-[14px] w-full">
                06
              </p>
              <p className="relative shrink-0 text-[18px] text-(--ink) w-full">
                Booking done
              </p>
            </div>
          </div>
<div className="w-full rounded-xl border border-(--line) bg-(--card-surface) p-4 sm:p-6"><div className="mx-auto grid w-full max-w-4xl grid-cols-2 items-start gap-4 sm:grid-cols-4"><figure className="min-w-0"><img src={imgImage700} alt="Home" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /><figcaption className="mt-2 text-center text-sm text-(--muted)">Home</figcaption></figure>
<figure className="min-w-0"><img src={imgImage701} alt="Worker profile" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /><figcaption className="mt-2 text-center text-sm text-(--muted)">Worker profile</figcaption></figure>
<figure className="min-w-0"><img src={imgImage702} alt="Book worker" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /><figcaption className="mt-2 text-center text-sm text-(--muted)">Book worker</figcaption></figure>
<figure className="min-w-0"><img src={imgImage703} alt="Booking done" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /><figcaption className="mt-2 text-center text-sm text-(--muted)">Booking done</figcaption></figure></div></div></div> },
  { id: "helpr-user-flow", title: "User flow", className: 'helpr-chapter', body: <div className="grid min-w-0 gap-5"><p className="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-(--ink)">
            How a user moves through the app.
          </p>
<HelpRImage file="user-flow.png" alt="Help R user flow from the Welcome Screen to Home, Booking, Notifications, and Profile, including booking, support, and cancellation paths" width={2160} height={1422} /></div> },
  { id: "helpr-information-architecture", title: "Information architecture", navTitle: "Architecture", className: 'helpr-chapter', body: <div className="grid min-w-0 gap-5"><p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[24px] text-(--ink)">
            Information architecture
          </p>
<p className="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-(--ink)">
            Features grouped after card sorting.
          </p>
<div className="w-full rounded-xl border border-(--line) bg-(--card-surface) p-3"><img src={imgImage691} alt="Help R information architecture after card sorting" className="block h-auto w-full rounded-lg" loading="lazy" /></div></div> },
  { id: "helpr-solution", title: "How we solved it", className: 'helpr-chapter', body: <div className="grid min-w-0 gap-5"><p className="font-normal relative shrink-0 text-[16px] text-(--ink) w-full">
            One platform where helpers build profiles and homeowners hire them directly.
          </p>
<div className="grid w-full gap-4 sm:grid-cols-3">
            <div className="bg-(--card-surface) content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[24px] relative rounded-[8px] self-stretch">
              <p className="font-bold relative shrink-0 text-(--blue) text-[14px] w-full">
                01
              </p>
              <p className="font-semibold relative shrink-0 text-[16px] text-(--ink) w-full">
                Worker profiles
              </p>
              <p className="font-normal relative shrink-0 text-(--muted) text-[14px] w-full">
                Work type, experience, timings and reviews.
              </p>
            </div>
            <div className="bg-(--card-surface) content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[24px] relative rounded-[8px] self-stretch">
              <p className="font-bold relative shrink-0 text-(--blue) text-[14px] w-full">
                02
              </p>
              <p className="font-semibold relative shrink-0 text-[16px] text-(--ink) w-full">
                Simple booking
              </p>
              <p className="font-normal relative shrink-0 text-(--muted) text-[14px] w-full">
                Location, start date and extra services.
              </p>
            </div>
            <div className="bg-(--card-surface) content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[24px] relative rounded-[8px] self-stretch">
              <p className="font-bold relative shrink-0 text-(--blue) text-[14px] w-full">
                03
              </p>
              <p className="font-semibold relative shrink-0 text-[16px] text-(--ink) w-full">
                Secure payment
              </p>
              <p className="font-normal relative shrink-0 text-(--muted) text-[14px] w-full">
                Payment is made inside the app.
              </p>
            </div>
          </div></div> },
  { id: "helpr-product-flows", title: "Key product flows", className: 'helpr-chapter', body: <div className="grid min-w-0 gap-5"><p className="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-(--ink) w-full">
            I organized the interface around everyday needs: get started, find a trusted helper, book, manage, and get support.
          </p>
<div className="w-full rounded-xl border border-[#e3e1d8] bg-[#f1f1f1] p-4 sm:p-6"><h3 className="mb-4 font-semibold text-(--blue)">01· Account setup</h3><div className="mx-auto grid w-full max-w-4xl grid-cols-2 items-start gap-4 sm:grid-cols-4"><figure className="min-w-0"><img src={imgImage692} alt="01· Account setup — screen 1" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure>
<figure className="min-w-0"><img src={imgImage693} alt="01· Account setup — screen 2" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure>
<figure className="min-w-0"><img src={imgImage694} alt="01· Account setup — screen 3" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure>
<figure className="min-w-0"><img src={imgImage695} alt="01· Account setup — screen 4" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure></div></div>
<div className="w-full rounded-xl border border-[#e3e1d8] bg-[#f1f1f1] p-4 sm:p-6"><h3 className="mb-4 font-semibold text-(--blue)">02· Finding a helper</h3><div className="mx-auto grid w-full max-w-4xl grid-cols-2 items-start gap-4 sm:grid-cols-4"><figure className="min-w-0"><img src={imgImage704} alt="02· Finding a helper — screen 1" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure>
<figure className="min-w-0"><img src={imgImage705} alt="02· Finding a helper — screen 2" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure>
<figure className="min-w-0"><img src={imgImage706} alt="02· Finding a helper — screen 3" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure>
<figure className="min-w-0"><img src={imgImage707} alt="02· Finding a helper — screen 4" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure></div></div>
<div className="w-full rounded-xl border border-[#e3e1d8] bg-[#f1f1f1] p-4 sm:p-6"><h3 className="mb-4 font-semibold text-(--blue)">03 · Booking</h3><div className="mx-auto grid w-full max-w-4xl grid-cols-2 items-start gap-4 sm:grid-cols-4"><figure className="min-w-0"><img src={imgImage708} alt="03 · Booking — screen 1" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure>
<figure className="min-w-0"><img src={imgImage709} alt="03 · Booking — screen 2" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure>
<figure className="min-w-0"><img src={imgImage710} alt="03 · Booking — screen 3" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure>
<figure className="min-w-0"><img src={imgImage711} alt="03 · Booking — screen 4" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure></div></div></div> },
  { id: "helpr-testing", title: "Usability testing and refinements", navTitle: "Testing & refinements", className: 'helpr-chapter', body: <div className="grid min-w-0 gap-5"><p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[24px] text-(--ink) w-full">
            Usability testing and refinements
          </p>
<p className="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-(--ink) w-full">
            5+ users tested sign-up, helper booking, and cancellation.
          </p>
<p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[16px] text-(--ink) w-full">
            Choice buttons increased from 18 px to 24 px for easier tapping.
          </p>
<div className="w-full rounded-xl border border-[#e3e1d8] bg-[#f1f1f1] p-4 sm:p-6"><h3 className="mb-4 font-semibold text-(--blue)">Choice controls</h3><div className="mx-auto grid w-full max-w-4xl grid-cols-2 items-start gap-4 sm:grid-cols-3"><figure className="min-w-0"><img src={imgImage692} alt="Choice controls — screen 1" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure>
<figure className="min-w-0"><img src={imgImage695} alt="Choice controls — screen 2" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure>
<figure className="min-w-0"><img src={imgImage696} alt="Choice controls — screen 3" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure></div></div>
<p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[16px] text-(--ink) w-full">
            Cancel is easier to find, and Need help is highlighted when a booking needs attention.
          </p>
<div className="w-full rounded-xl border border-[#e3e1d8] bg-[#f1f1f1] p-4 sm:p-6"><h3 className="mb-4 font-semibold text-(--blue)">Cancellation and support</h3><div className="mx-auto grid w-full max-w-4xl grid-cols-2 items-start gap-4 sm:grid-cols-3"><figure className="min-w-0"><HelpRImage file="booking-screen.png" alt="Book Worker screen with address, date, shift timing, optional add-ons, and a monthly estimate" width={384} height={832} /></figure>
<figure className="min-w-0"><img src={imgImage712} alt="Cancellation and support — screen 2" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure>
<figure className="min-w-0"><img src={imgImage713} alt="Cancellation and support — screen 3" className="block h-auto w-full rounded-lg object-contain" loading="lazy" /></figure></div></div></div> },
  { id: "helpr-learnings", title: "What I learned", className: 'helpr-chapter', body: <div className="grid min-w-0 gap-5"><p className="font-normal relative shrink-0 text-[16px] w-full">
            Small details like clear controls and visible booking status build trust.
          </p></div> },
]
