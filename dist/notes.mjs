import {site,key,ramsey} from './cases.mjs'
import {views} from './nav.mjs'

// Context for walkable areas without an evidence marker. Each entry points to
// the corresponding property's own source list. Nothing in this file places
// visitors, witnesses or objects in a room without a historical basis.
const context={
 ramsey:{
  front:[4,'The front walk leads to the original part of the Boulder house. The holiday greenery sets the visit in December 1996. The interior stretches much farther back than the street façade suggests.'],
  hall:[0,'The front staircase goes upstairs from the foyer. Walk past it toward the kitchen and turn back to see the basement door beneath the stairs. The staircase associated with the note is at the other end of the house.'],
  living:[0,'This room connects the front hall to both the sunroom and dining room. You can reach the breakfast table by going through the dining room, without taking the direct route through the kitchen.'],
  sun:[0,'The sunroom is the narrow space beside the living room. Its rear opening leads into the formal dining room, giving this part of the house two paths between the same rooms.'],
  dining:[0,'This is the formal dining room. The table in the police photographs of the pineapple bowl was in the smaller breakfast room through the side opening toward the kitchen.'],
  kitchen:[11,'Officer Rick French reported seeing the three handwritten pages on a wooden floor near the kitchen. He wrote that he was uncertain who had moved them. The back stair marker shows where the note was reportedly found.'],
  pantry:[0,'This passage runs alongside the kitchen and opens onto the back hall. Follow it toward the rear to see how the spiral stairs connect the service rooms to the bedrooms above.'],
  back:[0,'John’s study and the spiral stairs open off the same hall. From here, the kitchen leads toward the front hall and the separate flight down to the basement.'],
  landing:[0,'From the foot of the stairs the boiler room lies between you and the wine cellar. The other opening leads toward the train room, where John later described a broken window.'],
  laundry:[0,'The basement laundry area is beside the train room. Another laundry area upstairs adjoins JonBenét’s bedroom. The two are on different levels and serve different parts of the house.'],
  boiler:[0,'The cellar is behind the small door at the far end of this utility space. This last turn explains why the interior of the room cannot be seen from the foot of the stairs.'],
  upper:[0,'These stairs come up from the front foyer. To reach the bedroom from here, cross the playroom and the upper hall. The spiral staircase ends much closer to the bedroom.'],
  play:[0,'This open upstairs area sits between the front landing and the hall at the rear. The tour simplifies its boundaries to show the longer route between the two staircases.'],
  hallway:[0,'The hall runs along one side of JonBenét’s room. The entrance to the bedroom is around the corner, through the common area near the spiral stairs.'],
  common:[0,'The upstairs landing opens into a shared laundry area. From here, the bedroom doorway sits beside the laundry equipment.'],
  spiraltop:[11,'This is the top of the rear stairs. Following the spiral down takes you to the bottom step, near the kitchen, where the note was reportedly found.']
 },
 borden:{
  front:[0,'From the street, two floors look connected by a single main entrance. The plans show separate front and rear stairways. This tour follows the front route up to the guest room.'],
  hall:[0,'From the front door you can see the flight leading up to the guest room. The adjoining doorways downstairs lead to the parlor and the sitting room where Andrew was found.'],
  parlor:[0,'The front parlor lies directly below the upstairs guest room. The doorway toward the back connects it with the dining room. The sofa associated with Andrew’s death was in the separate sitting room.'],
  kitchen:[2,'Bridget Sullivan described Lizzie taking an ironing board from the kitchen to the dining room. Standing here, you can see how close the dining table was to the opening between those rooms.'],
  entry:[0,'This is the side of the house served by the rear entrance and back stair. You can reach the kitchen without passing through the front hall. The tour ends at the exterior door here.'],
  lizzie:[0,'The plan places Lizzie’s room behind the front landing, beside Emma’s. The bedroom doors explain the close quarters upstairs. The tour shows the layout without assigning a lock position to each door.'],
  emma:[0,'This was the other sister’s bedroom. Look through its opening toward Lizzie’s room to see how the two bedrooms connected without a separate central hallway.']
 },
 moore:{
  front:[0,'Ina and Lena Stillinger stayed overnight with the Moore family on June 9, 1912. All eight were found here the next morning. The porch has two entrances, one to the kitchen and one to the parlor.'],
  kitchen:[0,'The kitchen has its own porch entrance and access to the pantry. The narrow stairs to the upper floor rise beside this room. This tour enters them from the parlor.'],
  pantry:[0,'This small storage area ends behind the kitchen. The plans place the stair beside it. In this tour, reach the upper floor by returning through the kitchen to the parlor.']
 },
 fox:{
  front:[0,'Investigators looking into the disappearances of men in the Indianapolis area eventually searched this Westfield property. The tour connects descriptions of the house with the wooded grounds behind it.'],
  hall:[1,'The home included large reception rooms above an indoor pool. The stairs here illustrate the change of level. Their exact position in the house has not been established.'],
  kitchen:[1,'Descriptions of Fox Hollow Farm mention a large kitchen and more than one library. These rooms give a sense of the main floor’s scale. The pool and the view toward the search area are downstairs.'],
  landing:[5,'This passage leads from the domestic rooms to the indoor pool. From the pool deck you can reach the patio and look out toward the wooded part of the property. The route is approximate.']
 },
 petersen:{
  front:[1,'William and Anna Petersen ran a boardinghouse across the street from Ford’s Theatre. Lincoln was shot at the theatre. The men carrying him came up these steps looking for a nearby place where doctors could care for him.']
 },
 james:{
  front:[0,'Jesse James lived here with his wife and two children under the name Tom Howard. In 1882 the cottage stood on a hill overlooking Patee House. The building was later moved twice.']
 }
}
const aliases={'Foyer':'hall','Basement landing':'landing','Laundry room':'laundry','Front stairs':'upper','Basement stairs':'landing'}
export function roomView(name){
 const match=views.find(v=>v[1]===name)
 if(match)return match
 if(name==='Staircase')return views.find(v=>v[0]===(key==='moore'?'parents':'landing'))
 return ramsey?views.find(v=>v[0]===aliases[name]):undefined
}
export function noteFor(id){
 const stop=site.stops.find(v=>v[0]===id)
 if(stop)return stop
 const pair=context[key]?.[id]
 if(!pair)return null
 return [id,id==='front'?site.title:views.find(v=>v[0]===id)[1],'',pair[1],null,pair[0]]
}
