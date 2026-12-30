// CaseWalk — local coordinates in metres. +X north, +Z east, Y up.
// The period plans are interpreted here, not a survey of the present building.
export const B=-2.62, stair={l:.55,r:2.01,top:-5.47,bottom:-2.03}, H=2.89
export const roads=[
 // x min, z min, x max, z max, level, label
 [-7,.05,4.5,15,0,'Front walk'],
 [-1.02,-2.13,1.02,.1,0,'Foyer'],[1.02,-2.13,2.02,-.82,0,'Foyer'],[-1.02,-6.64,2.02,-2.13,0,'Front hall'],
 [-6.36,-6.68,-1.02,-.62,0,'Living room'],
 [-8.18,-3.6,-6.36,-.88,0,'Sunroom'],
 [-9.9,-10.18,-6.36,-3.6,0,'Dining room'],
 [-6.36,-11.3,-2.02,-6.68,0,'Breakfast room'],
 [-2.02,-11.92,1.45,-6.64,0,'Kitchen'],
 [1.45,-12.05,3.68,-5.6,0,'Butler’s pantry'],
 [-1.95,-14.2,3.68,-11.92,0,'Back hall'],[3.68,-14.2,6,-11.92,0,'Spiral staircase'],
 [-2.12,-5.44,2.04,-.74,1,'Basement landing'],
 [-2.12,-12.8,2.04,-5.44,1,'Laundry room'],
 [-7.05,-12.8,-2.12,-3.23,1,'Train room'],
 [-7.05,-3.23,-2.12,-.01,1,'Boiler room'],
 [-10.24,-3.23,-7.05,-.01,1,'Wine cellar'],
 [-3.91,-18.82,.58,-14.2,0,'John’s study'],
 [-1.04,-6.98,2.02,-2.03,3,'Upper landing'],
 [-2.16,-11.92,2.02,-6.98,3,'Playroom'],
 [-3.91,-14.2,.58,-11.92,3,'Upper hall'],
 [.58,-17.1,3.68,-11.92,3,'Common area'],
 [3.68,-14.2,6,-11.92,3,'Spiral landing'],
 [-3.91,-18.82,.58,-14.2,3,'JonBenét’s room']
]
export const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(x,h))
