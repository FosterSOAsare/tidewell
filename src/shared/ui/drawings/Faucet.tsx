import { Frame } from './Frame'
import { Callout } from './Callout'
import { Label } from './Label'
import { DIM } from './dimension'

/** FIG. 2: a gooseneck faucet in side profile. */
export function Faucet() {
  return (
    <Frame viewBox="0 0 300 330" title="Technical drawing of a gooseneck faucet">
      {(arrow) => (
        <>
          {/* Deck and hatching */}
          <line x1="24" y1="272" x2="286" y2="272" />
          <path d="M36 272l-10 10 M56 272l-10 10 M76 272l-10 10 M96 272l-10 10 M116 272l-10 10 M136 272l-10 10 M156 272l-10 10 M176 272l-10 10 M196 272l-10 10 M216 272l-10 10 M236 272l-10 10 M256 272l-10 10 M276 272l-10 10" strokeWidth="0.6" />
          {/* Base and body */}
          <rect x="92" y="256" width="46" height="16" rx="2" />
          <path d="M100 256V132 M130 256V132" />
          {/* Gooseneck spout */}
          <path d="M100 132C100 36 238 32 238 120v40" />
          <path d="M130 132C126 58 226 56 226 120v40" />
          <rect x="223" y="160" width="18" height="8" rx="1" />
          {/* Lever */}
          <path d="M130 196l50-16c4-1.3 6.5 5 2.4 6.6L130 208" />
          {/* Stream */}
          <path d="M232 172v84" stroke="var(--color-seaglass)" strokeDasharray="5 4" strokeWidth="1.4" />

          {/* Height */}
          <path d="M60 43h44 M60 272h28" {...DIM} strokeDasharray="2 3" />
          <line x1="64" y1="43" x2="64" y2="272" {...DIM} markerStart={arrow} markerEnd={arrow} />
          <Label x={58} y={160} anchor="middle" rotate={-90}>H 229</Label>
          {/* Reach */}
          <path d="M115 276v26 M232 176v126" {...DIM} strokeDasharray="2 3" />
          <line x1="115" y1="298" x2="232" y2="298" {...DIM} markerStart={arrow} markerEnd={arrow} />
          <Label x={173} y={293} anchor="middle">R 117</Label>

          <Callout n={1} at={[262, 196]} to={[241, 166]} />
          <Callout n={2} at={[198, 214]} to={[176, 186]} />
          <Callout n={3} at={[160, 112]} to={[128, 120]} />

          <Label x={24} y={322}>FIG. 2 · GOOSENECK FAUCET</Label>
        </>
      )}
    </Frame>
  )
}
