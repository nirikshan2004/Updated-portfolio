import { useId } from 'react'
import './WaveButton.css'

type WaveButtonProps = {
  label?: string
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  size?: 'sm' | 'md'
  fullWidth?: boolean
  disabled?: boolean
  reflect?: boolean
  target?: string
  rel?: string
}

const WaveButton = ({
  label = 'WELCOME',
  href,
  onClick,
  type = 'button',
  size = 'md',
  fullWidth = false,
  disabled = false,
  reflect = true,
  target,
  rel,
}: WaveButtonProps) => {
  const gradId = 'wave-glacier-' + useId().replace(/[:»]/g, '')

  const className = [
    'wave-btn',
    size === 'sm' && 'wave-btn--sm',
    fullWidth && 'wave-btn--full',
    !reflect && 'wave-btn--noreflect',
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span className="wave-btn__sizer">{label}</span>
      <span className="wave-btn__label">{label}</span>

      {/* layered background surf */}
      <svg className="wave-btn__surf" viewBox="0 0 2400 800" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="hsl(199, 92%, 80%)" />
            <stop offset="100%" stopColor="hsl(217, 91%, 60%)" />
          </linearGradient>
        </defs>
        <g transform="matrix(1,0,0,1,0,-91.0877685546875)" fill={`url(#${gradId})`}>
          {[35, 70, 105, 140, 175, 210, 245].map((y, i) => (
            <path
              key={y}
              opacity={[0.05, 0.21, 0.37, 0.53, 0.68, 0.84, 1][i]}
              transform={`matrix(1,0,0,1,0,${y})`}
              d="M 0 305.9828838196134 Q 227.6031525693441 450 600 302.17553022897005 Q 1010.7738828515054 450 1200 343.3024459932802 Q 1379.4406250195766 450 1800 320.38902780838214 Q 2153.573162029817 450 2400 314.38564046970816 L 2400 800 L 0 800 L 0 340.3112176762882 Z"
            />
          ))}
        </g>
      </svg>

      {/* front crest */}
      <svg className="wave-btn__crest" viewBox="0 0 1440 320" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path
          fillOpacity="1"
          d="M0,288L9.2,250.7C18.5,213,37,139,55,133.3C73.8,128,92,192,111,224C129.2,256,148,256,166,256C184.6,256,203,256,222,250.7C240,245,258,235,277,213.3C295.4,192,314,160,332,170.7C350.8,181,369,235,388,229.3C406.2,224,425,160,443,122.7C461.5,85,480,75,498,74.7C516.9,75,535,85,554,101.3C572.3,117,591,139,609,170.7C627.7,203,646,245,665,256C683.1,267,702,245,720,245.3C738.5,245,757,267,775,266.7C793.8,267,812,245,831,234.7C849.2,224,868,224,886,218.7C904.6,213,923,203,942,170.7C960,139,978,85,997,53.3C1015.4,21,1034,11,1052,48C1070.8,85,1089,171,1108,197.3C1126.2,224,1145,192,1163,197.3C1181.5,203,1200,245,1218,224C1236.9,203,1255,117,1274,106.7C1292.3,96,1311,160,1329,170.7C1347.7,181,1366,139,1385,128C1403.1,117,1422,139,1431,149.3L1440,160L1440,320L0,320Z"
        />
      </svg>
    </>
  )

  if (href) {
    const relValue = rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)
    return (
      <a href={href} className={className} target={target} rel={relValue} onClick={onClick}>
        {content}
      </a>
    )
  }
  return (
    <button type={type} className={className} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  )
}

export default WaveButton
