import { Link } from 'react-router'
import type { Service } from '../../../data/services'
import { formatFromPrice } from '../../../lib/formatPrice'

/** A service as a simple photo card, for small screens. */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link to={{ search: `?service=${encodeURIComponent(service.name)}`, hash: 'book' }} className="group block no-underline">
      <div className="overflow-hidden rounded-sm bg-linen">
        <img
          src={service.photo.src}
          alt={service.photo.alt}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-enter group-hover:scale-105"
        />
      </div>
      <div className="mt-5 flex items-baseline gap-4">
        <span className="font-mono text-[0.72rem] text-brass">{String(index + 1).padStart(2, '0')}</span>
        <span className="font-display text-[1.75rem] leading-tight font-light tracking-[-0.02em] text-deep-tide">{service.name}</span>
      </div>
      <p className="mt-2 leading-relaxed text-slate">{service.summary}</p>
      <p className="mt-3 font-mono text-[0.8rem] text-graphite">
        {formatFromPrice(service.from)} <span className="text-brass">→</span>
      </p>
    </Link>
  )
}
