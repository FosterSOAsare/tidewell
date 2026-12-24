/** "from $1,850", or "Quoted" when a job has no starting price. */
export const formatFromPrice = (from: number | null) => (from === null ? 'Quoted' : `from $${from.toLocaleString('en-US')}`)
