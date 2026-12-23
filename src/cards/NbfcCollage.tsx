const imgImage4 = '/work/cards/nbfc-6fa05fff.webp'
const imgImage5 = '/work/cards/nbfc-2e498657.webp'
const imgImage3 = '/work/cards/nbfc-fe1ce197.webp'
const imgImage8 = '/work/cards/nbfc-7bd7420e.webp'
const imgImage7 = '/work/cards/nbfc-f22a943a.webp'

// Collage artwork for the nbfc work card (designed on a 774 x 782 stage).
export default function NbfcCollage() {
  return (
    <div className="content-start flex flex-wrap gap-[34.000301361083984px_34px] h-[782px] items-start relative shrink-0 w-[774px]" data-name="Container">
      <div className="h-[374px] overflow-clip relative rounded-[14px] shrink-0 w-[774px]" data-name="Container">
        <div aria-hidden className="absolute bg-[#e8e8e8] inset-0 pointer-events-none rounded-[14px]" />
        <div className="work-layer absolute backdrop-blur-[8px] bg-[#ffffff80] border border-solid border-white content-stretch flex h-[400px] items-start justify-center left-[488px] overflow-clip p-[8px] rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_10px_40px_0px_#0000001a] top-[88px] w-[196px]" data-name="Container">
          <div className="aspect-[750/1600] flex-[1_0_0] min-w-px relative rounded-[10px]" data-name="image 4">
            <img alt="" loading="lazy" draggable={false} className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgImage4} />
          </div>
        </div>
        <div className="work-layer absolute backdrop-blur-[8px] bg-[#ffffff80] border border-solid border-white content-stretch flex h-[400px] items-start justify-center left-[89px] overflow-clip p-[8px] rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_10px_40px_0px_#0000001a] top-[88px] w-[198px]" data-name="Container">
          <div className="aspect-[750/1600] flex-[1_0_0] min-w-px relative rounded-[10px]" data-name="image 5">
            <img alt="" loading="lazy" draggable={false} className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgImage5} />
          </div>
        </div>
        <div className="work-layer absolute backdrop-blur-[8px] bg-[#ffffff0f] border border-solid border-white content-stretch flex h-[500px] items-start justify-center left-[267px] overflow-clip p-[8px] rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_10px_40px_0px_#0000001a] top-[38px] w-[241px]" data-name="Container">
          <div className="aspect-[375/801] flex-[1_0_0] min-w-px relative rounded-[10px]" data-name="image 3">
            <img alt="" loading="lazy" draggable={false} className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgImage3} />
          </div>
        </div>
        <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_0px_#0000000a]" />
      </div>
      <div className="h-[374px] overflow-clip relative rounded-[14px] shrink-0 w-[774px]" data-name="Container">
        <div aria-hidden className="absolute bg-[#e8e8e8] inset-0 pointer-events-none rounded-[14px]" />
        <div className="work-layer absolute backdrop-blur-[8px] bg-[#ffffff80] border border-solid border-white content-stretch flex h-[455px] items-start justify-center left-[325px] overflow-clip p-[8px] rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_10px_40px_0px_#0000001a] top-[65px] w-[413px]" data-name="Container">
          <div className="h-[338px] relative rounded-[10px] shrink-0 w-[391px]" data-name="image 8">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[10px]">
              <img alt="" loading="lazy" draggable={false} className="absolute h-[99.96%] left-0 max-w-none top-0 w-[101.02%]" src={imgImage8} />
            </div>
          </div>
        </div>
        <div className="work-layer absolute backdrop-blur-[8px] bg-[#ffffff0f] border border-solid border-white content-stretch flex h-[382px] items-start justify-center left-[36px] overflow-clip p-[8px] rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_10px_40px_0px_#0000001a] top-[35px] w-[408px]" data-name="Container">
          <div className="aspect-[2160/1868] flex-[1_0_0] min-w-px relative rounded-[10px]" data-name="image 7">
            <img alt="" loading="lazy" draggable={false} className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgImage7} />
          </div>
        </div>
        <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_0px_#0000000a]" />
      </div>
    </div>
  )
}
