/** The parts of a single-lever basin mixer, top to bottom, as the exploded drawing names them. */
export const TAP_PARTS = [
  { name: 'Lever handle', note: 'Lift for flow, turn for temperature. Set so it never fouls the splashback.' },
  { name: 'Bonnet nut', note: 'Holds the cartridge down. The only part most people ever see undone.' },
  { name: 'Ceramic cartridge', note: 'Two polished discs that slide to meter the water. No washer to wear out.' },
  { name: 'O-rings', note: 'Seal the spout so it swivels without weeping. Replaced, never reused.' },
  { name: 'Body and spout', note: 'Solid brass, cast and machined, then plated in the finish you chose.' },
  { name: 'Mounting shank', note: 'Clamps the tap through the basin from below, so it can never twist loose.' },
] as const
