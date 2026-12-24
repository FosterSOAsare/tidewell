import { useId } from 'react'
import { motion, type MotionValue } from 'motion/react'
import type { Photo } from '../../../data/images'
import { DROP_ASPECT, DROP_PATH } from './drop'
import { EASE_ENTER, EASE_STANDARD } from './motion'

type Props = {
  photo: Photo
  caption: string
  show: boolean
  /** Scroll-linked scale and lift for the whole drop. */
  scale: MotionValue<number>
  lift: MotionValue<number>
  /** Pointer-linked drift for the photograph inside the drop. */
  photoX: MotionValue<number>
  photoY: MotionValue<number>
  className?: string
}

/**
 * A photograph cut into the brand droplet. It grows out of the loader's drop,
 * the photo settles inside it, then a brass outline draws itself around.
 */
export function HeroDrop({ photo, caption, show, scale, lift, photoX, photoY, className = '' }: Props) {
  const clipId = `drop-${useId().replace(/:/g, '')}`

  return (
    <motion.figure className={className} style={{ scale, y: lift }}>
      <motion.div
        className="relative w-[min(68vw,19rem)] lg:h-[min(66svh,42rem)] lg:w-auto"
        style={{ aspectRatio: DROP_ASPECT }}
        initial={{ scale: 0.06, opacity: 0 }}
        animate={show ? { scale: 1, opacity: 1 } : undefined}
        transition={{ scale: { duration: 1.8, ease: EASE_ENTER }, opacity: { duration: 0.5 } }}
      >
        <svg aria-hidden width="0" height="0" className="absolute">
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={DROP_PATH} />
          </clipPath>
        </svg>

        <div className="size-full overflow-hidden bg-ink" style={{ clipPath: `url(#${clipId})` }}>
          <motion.img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            fetchPriority="high"
            className="size-full object-cover object-[50%_40%]"
            style={{ x: photoX, y: photoY }}
            initial={{ scale: 1.4 }}
            animate={show ? { scale: 1.1 } : undefined}
            transition={{ duration: 2.8, ease: EASE_ENTER }}
          />
        </div>

        <svg
          aria-hidden
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-[-3.5%] left-[-5%] h-[107%] w-[110%] overflow-visible"
        >
          <motion.path
            d={DROP_PATH}
            fill="none"
            stroke="var(--color-brass-light)"
            strokeOpacity="0.7"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={show ? { pathLength: 1, opacity: 1 } : undefined}
            transition={{ pathLength: { duration: 2.4, ease: EASE_STANDARD, delay: 0.6 }, opacity: { duration: 0.3, delay: 0.6 } }}
          />
        </svg>
      </motion.div>

      <motion.figcaption
        className="mt-5 text-center font-mono text-[0.66rem] tracking-[0.14em] text-bone/45 uppercase"
        initial={{ opacity: 0 }}
        animate={show ? { opacity: 1 } : undefined}
        transition={{ duration: 1, delay: 1.4 }}
      >
        {caption}
      </motion.figcaption>
    </motion.figure>
  )
}
