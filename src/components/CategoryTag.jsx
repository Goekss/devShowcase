import { CATEGORIES } from '../data.js'
import { GiCardboardBox, GiFactory } from 'react-icons/gi'
import { IoIosDesktop } from 'react-icons/io'
import { IoEarthOutline } from 'react-icons/io5'

const svgProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
}

const CrmIcon = () => (
  <svg {...svgProps}>
    <path d="M4 8h16v10.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
    <path d="M4 8 6.8 4.5h10.4L20 8" />
    <path d="M9.5 13h5" />
  </svg>
)

const WebIcon = () => (
  <svg {...svgProps}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17" />
    <path d="M12 3.5c2.3 2.6 2.3 14.4 0 17-2.3-2.6-2.3-14.4 0-17z" />
  </svg>
)

const CATEGORY_ICONS = {
  'hmi-industrie': [GiFactory, IoIosDesktop],
  web: [IoEarthOutline],
  'business-crm': [CrmIcon],
  'business-logistics': [GiCardboardBox],
  desktop: [IoIosDesktop],
}

export default function CategoryTag({ slug, className }) {
  const category = CATEGORIES[slug]
  const icons = CATEGORY_ICONS[slug] ?? [IoIosDesktop]
  return (
    <span className={className}>
      <span className="category-tag-icons">
        {icons.map((Icon, i) => (
          <Icon key={i} aria-hidden="true" />
        ))}
      </span>
      <span className="category-tag-label">{category?.label ?? slug}</span>
    </span>
  )
}
