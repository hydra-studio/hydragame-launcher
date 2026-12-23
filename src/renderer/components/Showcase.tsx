import banner from '../assets/banner.jpg'

export function Showcase(): JSX.Element {
  return (
    <div data-testid="showcase" className="absolute left-0 top-[30px] h-[470px] w-[540px] overflow-hidden bg-[#0b0614]">
      <img
        src={banner}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full select-none object-cover"
        style={{ objectPosition: '90% 50%' }}
      />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, transparent 20%), radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.6) 100%)' }} />
      <div className="bronze-line absolute inset-x-0 bottom-0 h-px" />
    </div>
  )
}
