import { useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { HEADER_LINKS } from '../data/navigation'

type Props = { onDark: boolean; active: string | null }

/**
 * The header's section links. A soft pill follows the pointer from link to link,
 * and a brass dot marks the section you're reading.
 */
export function HeaderNav({ onDark, active }: Props) {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <nav aria-label="Main" className="hidden lg:block" onMouseLeave={() => setHovered(null)}>
      <ul className="flex items-center gap-1">
        {HEADER_LINKS.map((link) => {
          const current = active === link.hash
          return (
            <li key={link.hash} className="relative">
              {hovered === link.hash && (
                <motion.span
                  layoutId="nav-hover"
                  aria-hidden
                  className={`absolute inset-0 rounded-full ${onDark ? 'bg-bone/10' : 'bg-ink/[0.06]'}`}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <Link
                to={{ pathname: '/', hash: link.hash }}
                aria-current={current ? 'location' : undefined}
                onMouseEnter={() => setHovered(link.hash)}
                onFocus={() => setHovered(link.hash)}
                className={`relative flex items-center gap-2 rounded-full px-3 py-2 text-[0.9rem] xl:px-3.5 no-underline transition-colors duration-200 focus-visible:outline-offset-0 ${
                  onDark
                    ? current
                      ? 'text-bone'
                      : 'text-bone/70 hover:text-bone'
                    : current
                      ? 'text-ink'
                      : 'text-graphite hover:text-ink'
                }`}
              >
                <span
                  aria-hidden
                  className={`size-1 rounded-full transition-all duration-500 ease-enter ${
                    current ? `scale-100 ${onDark ? 'bg-brass-light' : 'bg-brass'}` : 'w-0 scale-0'
                  }`}
                />
                {link.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
