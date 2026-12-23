import logo from '../assets/logo.png'

export function Logo({ width = 240 }: { width?: number }): JSX.Element {
  return (
    <img
      src={logo}
      alt="Mu2"
      width={width}
      draggable={false}
      style={{ filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.85))' }}
    />
  )
}
