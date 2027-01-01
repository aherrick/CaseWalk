export default {
 intro:'Explore the New Jersey home where Charles and Anne Lindbergh’s 20-month-old son was taken from his nursery on the night of March 1, 1932.',
 floors:['Main floor','Upstairs'],height:3.05,north:Math.PI,evening:true,
 facing:[[.2,.235],[.24,.21]],porch:[[-2.33,0,2.16,1.24]],steps:[1.24,.5,.3],inside:[-.1,-2.8,-1.25],
 stair:{sideways:true,l:-1.94,r:-1,start:-2.5,end:-5.15,turn:[.35,.5]},
 bounds:['-9.9 -9.6 24.8 13.4','-9.9 -9.6 16.6 10.9'],
 rooms:[
  [-.7,-2,.7,0,0,'Front hall'],[-5,-4.15,1.2,-2,0,'Front hall'],[-6.25,-4.15,-5,-2.7,0,'Front hall'],[-2.5,-2,-1.35,-.94,0,'Front hall'],
  [-4.25,-8.8,3.85,-4.15,0,'Living room'],[-9.07,-8.8,-4.25,-4.15,0,'Library'],
  [3.85,-8.8,8.75,-4.15,0,'Dining room'],[8.75,-8.3,10.05,-4.85,0,'Dining room'],
  [1.2,-4.15,5.8,-1.7,0,'Pantry'],[1.7,-1.7,4.6,-1.1,0,'Pantry'],[4.6,-1.7,9,2.6,0,'Kitchen'],
  [9,-1,14.1,.65,0,'Service hall'],[9.4,-4.15,14.1,-1,0,'Staff sitting room'],
  [-6.1,-4.1,-1.4,-2,1,'Upstairs hall'],[-1.4,-4.1,5.8,-2.6,1,'Upstairs hall'],[-6.1,-2,-5.15,-.94,1,'Upstairs hall'],[2,-2.6,3.3,-.95,1,'Upstairs hall'],
  [-7.2,-4.1,-6.1,-.4,1,'Nursery passage'],[-9.07,-4.1,-7.2,-1.1,1,'Baby’s bathroom'],
  [-9.07,-8.8,-7,-7.2,1,'Southeast window'],[-9.07,-8.8,-4.95,-4.1,1,'Nursery'],
  [-4.95,-8.8,-4.1,-7.7,1,'Connecting bath'],[-4.1,-8.8,-1.9,-5.9,1,'Connecting bath'],[-1.9,-8.8,3.55,-4.1,1,'The Lindberghs’ bedroom']
 ],
 views:[
  ['hall','Front hall',-.55,-2.95,0,-1.42,-.08,-1.9,-3.1,'Hall'],
  ['pantry','Pantry',1.9,-3,0,1.75,-.12,3.4,-2.9],
  ['kitchen','Kitchen',5,1.9,0,.75,-.14,6.8,.4],
  ['service','Service hall',13.5,-.25,0,-1.52,-.1,11.6,-.17,'Service'],
  ['sitting','Staff sitting room',10.3,-1.75,0,.98,-.2,11.75,-2.75,'Sitting room'],
  ['dining','Dining room',4.35,-7.3,0,1.75,-.14,6.4,-6.6],
  ['living','Living room',-.9,-7.9,0,2.18,-.12,-.2,-6.6],
  ['library','Library',-5.2,-6.3,0,-.975,-.14,-6.66,-6.5],
  ['upstairs','Upstairs hall',-5.68,-1.47,1,1.57,-.72,-3.6,-3,'Hall'],
  ['passage','Nursery passage',-6.65,-1.2,1,0,-.1,-6.65,.2,'Passage'],
  ['bathroom','Baby’s bathroom',-7.5,-3.45,1,-2.25,-.3,-8.1,-2.6,'Baby’s bath'],
  ['nursery','Nursery',-6.6,-4.75,1,.5,-.2,-6.7,-5.4],
  ['window','Southeast window',-7.1,-7.8,1,-1.65,-.26,-7.7,-7.7,'Window'],
  ['bath','Connecting bath',-2.35,-8.3,1,-2.75,-.25,-3,-7.3,'Bath'],
  ['bedroom','The Lindberghs’ bedroom',2.6,-4.9,1,-.75,-.16,.8,-6.4,'Parents’ bedroom']
 ],
 also:{Staircase:'upstairs'},
 scope:'The rooms follow the architects’ floor plans in the National Register nomination, which uses the name the family gave the house after moving out, Highfields. The main stairs are straightened. The desks, crib, screen, nursery table and sitting-room sofa follow the 1935 trial testimony. Other furniture, the finishes and the dusk light are illustrative. The guest room, staff bedrooms, garage and later additions are outside this tour.',
 sources:[
  ['FBI · Lindbergh Kidnapping','https://www.fbi.gov/history/cases-and-criminals/lindbergh-kidnapping'],
  ['Trial testimony of Charles A. Lindbergh, 1935','https://famous-trials.com/hauptmann/1405'],
  ['Trial testimony of Anne Morrow Lindbergh, 1935','https://famous-trials.com/hauptmann/1404-amlinderberghtestimony'],
  ['Trial testimony of Betty Gow, 1935','https://famous-trials.com/hauptmann/1407-gowtestimony'],
  ['Trial testimony of Trooper Frank Kelly, 1935','https://famous-trials.com/hauptmann/1410'],
  ['National Register nomination and floor plans, pp. 18–19','https://npgallery.nps.gov/GetAsset/4a4ee5bb-29c0-405f-aa78-5d7ab45f6a3a#page=18'],
  ['Thomas Doherty on the first hours, CrimeReads','https://crimereads.com/inside-the-early-days-of-the-crime-of-the-century/']
 ],
 stops:[
  ['sitting','Staff sitting room','Where the baby’s nurse was until 9','Betty Gow, the baby’s nurse, testified that she left him at about 8 and had supper in this wing. The dog was with her in the sitting room the whole time. At about 9 she went upstairs to look at a new dress.',[12.35,.85,-2.5],3,'March 1, 1932','8 to 9 p.m.','Testified'],
  ['living','Living room','A sound a little after 9','Charles and Anne Lindbergh sat on a sofa here after supper. At about 9:10 or 9:15 he heard what he likened to “the top slats of an orange box falling off a chair”. He thought it came from the kitchen, asked “What is that?” and gave it no more attention.',[1.75,.7,-4.7],1,'March 1, 1932','About 9:10 p.m.','Testified'],
  ['library','Library','Under the nursery window','From about 9:30, Lindbergh sat reading at a desk beside this window, directly below the southeast window of the nursery. The shutters were open. He testified that he saw nothing come down past it. At about 10, Betty Gow asked him if he had the baby.',[-8.45,1,-8.25],1,'March 1, 1932','9:30 to 10 p.m.','Testified'],
  ['nursery','Nursery','The empty crib','When Betty Gow asked Charles Lindbergh if he had the baby, he went straight up and looked at this crib. The covers, still pinned to the mattress as he recalled, had not collapsed, and the opening where the child had been was still there. He felt that the boy could not have gotten out on his own.',[-5.4,.9,-6.2],1,'March 1, 1932','About 10 p.m.','Testified'],
  ['window','Southeast window','The envelope on the sill','Charles Lindbergh found an envelope on this sill, a grating over the radiator. He left it unopened until a state trooper could check it for fingerprints. The note inside demanded $50,000. He also saw yellow clay on the floor below and, on the ground outside, the marks of a ladder.',[-8.8,.8,-7.95],1,'March 1, 1932','Soon after 10 p.m.','Found here'],
  ['upstairs','Top of the stairs','The first call to the police','Charles Lindbergh took a rifle from his closet, stood at the top of these stairs and called down to the butler to telephone the sheriff at Hopewell. He had expected the wires to be cut. When that call went through, he went down and called the State Police himself, at 10:25. The records used here don’t show where the telephone stood.',[-3.6,-1,-1.47],[1,6],'March 1, 1932','By 10:25 p.m.','Testified']
 ],
 notes:{
  front:[0,'Charles Lindbergh Jr. was taken from the upstairs nursery on March 1, 1932, and found dead that May. Bruno Richard Hauptmann was convicted of murder in 1935 and executed in 1936.'],
  hall:[2,'Anne Lindbergh said the double doors between the hall and the living room were usually open, and were open that evening. The stairs, library and dining room are all within a few steps of here.'],
  pantry:[1,'The pantry links the dining room with the kitchen. From the living room, a little after 9, Charles Lindbergh heard a sound like falling wood and assumed it was in the kitchen.'],
  kitchen:[3,'Betty Gow said the baby ran in here at about 5:45 that evening and circled the table several times before she took him upstairs for supper.'],
  service:[1,'Charles Lindbergh came home at about 8:25. He put his car in the garage at the west end of the house and came in this way, through the kitchen, to join his wife for supper.'],
  dining:[2,'The Lindberghs ate supper here after he came home. Anne Lindbergh said they finished at about 9, or a little after, and went to sit by the fire in the living room next door.'],
  passage:[3,'Betty Gow left a door open so that light from the hall would reach the nursery. She closed the French window, plugged in a heater and waited about a minute for the room to warm. Then she bent over the crib and could not hear the baby breathe.'],
  bathroom:[3,'Betty Gow entered the nursery by way of this bathroom just before 10 o’clock. She had last left the baby’s room at about 8. Earlier, she and Anne Lindbergh had closed its shutters, but those at the southeast window had evidently warped and would not quite close.'],
  bath:[2,'This bathroom connects the nursery with the parents’ bedroom. After Betty Gow asked if she had the baby, Anne Lindbergh went through here, looked quickly at the crib and found it empty.'],
  bedroom:[2,'The Lindberghs talked here for 15 or 20 minutes before he took a bath and went down to the library. At about 10, Betty Gow came in from the hall to ask Anne if she had the baby.']
 }
}
