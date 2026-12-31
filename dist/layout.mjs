// CaseWalk — local coordinates in metres. In Boulder, +X is north, +Z east and Y up.
// The period plans are interpreted here, not a survey of the present building.
export const B=-2.62, stair={l:.55,r:2.01,top:-5.47,bottom:-2.03}, H=2.89
export const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(x,h))
