// ČÚZK orthophoto and August 2026 street view. Keep the unmarked open
// strip by the crossing; the marked row to the west is visibly angled.
// Positions are schematic in metres, not claimed as a surveyed bay count.
export const lotexForecourtId=708040672
export const bakeryParking={
 id:708040673,
 ring:[[67.6,-15.86],[97.25,-16.35],[98.1,-22.18],[67.15,-22.42]],
 bays:[70.3,73.45,76.8,80.0,83.5,86.7,89.9,93.1].map((x,i)=>[x,-18.70-i*.060,-1.23])
}

// On the opposite side the dated Street View shows parallel parking in a
// lay-by, separate from the sidewalk. The precise bay count is not mapped.
export const crossFrontParking={
 id:-109703,ring:[[112.85,-10.67],[126.2,-13.37],[126.97,-9.63],[113.62,-6.93]],
 row:[[116.2,-9.6],[122.5,-10.9]]
}
