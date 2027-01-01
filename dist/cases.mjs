// Every house, from the oldest case to the newest, as the gallery and the in-tour
// picker show them. A tour also loads its own record from houses/, which holds:
//  rooms  [x min, z min, x max, z max, level, name]. Parts of one room share a name.
//         Open ground in front of the house, such as a driveway, ends with true.
//  views  [id, room, x, z, level, heading, tilt, plan label x, z, shorter label]
//  stops  [view id, title, subtitle, text, [x, y, z] of the subject, source or list of
//         them, day, time, how it is known], in time order. A day or time is as loose
//         as its source leaves it, and the time is empty where only a day is known.
//  notes  {view id: [source, text]} for the rooms without a stop
//  also   {name: view id} for places that share another room's view and note
//  stair  its sides, its ends and the headings to leave it on, main floor first
//  bounds the window onto each floor's plan, with anything to add to it in marks
// The way in, where it differs from five round steps and a plain front door:
//  facing [heading, tilt] at the start on a wide screen, then on a tall one
//  porch  the parts of its floor, as [x min, z min, x max, z max]. The first meets the steps.
//  steps  [where they begin, how far they run, how far they drop, half the width of a
//         landing that drops at its sides too]
//  inside [x, z, heading] just past the door
//  fromRight  true where the front walk curves in from the right, not the left
//  start  [x, z] where there is no front walk, then [x, z] of the sign to the door
//  front  [x, z] of that start's label on the plan
//  clear  true where a window gives onto the street, so the house is always drawn whole
//  sun    the direction of the sunlight on the outside
const house=(title,city,month,floors,stops,sources)=>({title,city,month,count:{floors,stops,sources}})
export const cases={
 petersen:house('The Petersen House','Washington, D.C.','April 1865',1,4,4),
 james:house('The Jesse James Home','St. Joseph, Missouri','April 1882',1,4,3),
 borden:house('The Borden House','Fall River, Massachusetts','August 1892',2,5,7),
 moore:house('The Moore House','Villisca, Iowa','June 1912',2,5,4),
 lindbergh:house('The Lindbergh House','Hopewell, New Jersey','March 1932',2,6,7),
 joplin:house('Bonnie and Clyde’s Hideout','Joplin, Missouri','April 1933',2,9,3),
 sheppard:house('The Sheppard House','Bay Village, Ohio','July 1954',2,6,7),
 evers:house('The Evers House','Jackson, Mississippi','June 1963',1,7,6),
 paine:house('The Paine House','Irving, Texas','November 1963',1,6,5),
 simpson:house('The O.J. Simpson House','Los Angeles, California','June 1994',2,9,17),
 fox:house('Fox Hollow Farm','Westfield, Indiana','June 1996',2,4,6),
 ramsey:house('The Ramsey House','Boulder, Colorado','December 1996',3,7,15)
}
export const propertyIds=Object.keys(cases)
// The gallery's headings, each with the year it starts and the houses before the next.
const year=id=>+cases[id].month.slice(-4)
export const eras=[['The 1800s',1800],['Early 1900s',1900],['Mid-century',1950],['The 1990s',1990]].map(([name,from],i,all)=>{
 const ids=propertyIds.filter(id=>year(id)>=from&&!(year(id)>=all[i+1]?.[1]))
 return {name,ids,years:[...new Set([ids[0],ids.at(-1)].map(year))].join(' to ')}
})
// Each tour has its own page under the gallery, so a shared link shows that house.
export const gallery=new URL('./',import.meta.url).href
export const address=id=>gallery+id+'/'
// Hosts and chat apps may drop the last slash or add a query.
export const key=propertyIds.find(id=>globalThis.location?.href.replace(/[?#]|$/,'/').startsWith(address(id)))
export const site=key&&{...cases[key],...(await import('./houses/'+key+'.mjs')).default}
export const ramsey=key==='ramsey',rooms=site?.rooms,stair=site?.stair||{l:50,r:51,start:49,end:50}
export const direction=Math.sign(stair.end-stair.start)
export const downhill=site?.height<0
// Straight stairs run along z, or along x in a house that says sideways.
export const alongStair=(x,z)=>((stair.sideways?x:z)-stair.start)/(stair.end-stair.start)
export const winding={x:4.822,z:-13.053}
export const spiralAngle=(x,z)=>(Math.atan2(winding.z-z,winding.x-x)+2*Math.PI)%(2*Math.PI)
export const whichFloor=({x,z,f})=>f===2?Number(alongStair(x,z)>.5):f===4?(alongStair(x,z)>.5?0:3):f===5?(spiralAngle(x,z)>Math.PI?3:0):f
export const inFlight=f=>f===2||f===4||f===5
