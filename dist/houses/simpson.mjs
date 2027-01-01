export default {
 intro:'Explore O.J. Simpson’s Los Angeles house, where a 911 call in 1989, a limousine driver’s account and a dark leather glove became evidence in his murder trial.',
 floors:['Main floor','Upstairs'],height:2.9,north:-Math.PI/2,evening:true,
 start:[-4.6,10.9,.05,1.5],front:[-3.3,8.1],facing:[[.47,.05],[.45,.08]],clear:true,sun:[-.42,.3,.8],steps:[.35,2.6,.1],inside:[.45,-1.9,.25],
 stair:{l:-1.52,r:-.4,start:-1.5,end:-5.3,turn:[2.5,1.7]},
 bounds:['-16 -29 34.2 43','-3.4 -18 15 18.6'],
 rooms:[
  [-1,0,1,5.5,0,'Front entry',true],
  [-1.6,-1.42,2,0,0,'Foyer'],[-.2,-5.3,2,-1.42,0,'Foyer'],[.68,-10.5,2,-5.3,0,'Foyer'],
  [2,-2.7,3.7,0,0,'Kitchen'],[3.7,-9,9.5,0,0,'Kitchen'],[4.7,0,7.7,3.6,0,'Kitchen'],
  [2,-17.2,10.2,-9,0,'Family room'],[10.2,-16.6,14.9,-11.5,0,'Trophy room'],
  [12.7,-19.7,14.9,-16.6,0,'Office'],[10.8,-23.7,14.9,-19.7,0,'Office'],[10.8,-28.2,14.9,-23.7,0,'Guest room'],
  [-15.3,9.3,-8.6,12.9,0,'Ashford gate',true],[-8.6,5.5,1.6,13.1,0,'Front walk',true],[1.6,5.5,9.4,13.1,0,'Driveway',true],[9.4,9.6,16.15,13.1,0,'Driveway',true],[15.05,-28.4,16.15,9.6,0,'South walk',true],
  [-1.6,-7,5,-5.3,1,'Upstairs hall'],[3.7,-9,5,-7,1,'Upstairs hall'],[3.5,-16.8,9.9,-9,1,'Main bedroom']
 ],
 views:[
  ['gate','Ashford gate',-9.1,10,0,-2.16,-.02,-12.4,10.5],
  ['guest','Guest room',11.35,-25,0,1.38,-.08,12.9,-26.3],
  ['entry','Front entry',-.5,5.1,0,.1,.02,0,2.4],
  ['kitchen','Kitchen',5.5,-2.5,0,-2.76,-.2,6.6,-3.9],
  ['walk','South walk',15.5,-24.15,0,-.02,-.35,15.6,-6.6],
  ['foyer','Foyer',1.05,-3.9,0,-2.84,-.34,.8,-2.6],
  ['bedroom','Main bedroom',4.5,-10,1,1.1,-.3,6.7,-12.6],
  ['drive','Driveway',1.9,11.9,0,1.2,-.1,6.2,9.5],
  ['family','Family room',7.3,-15.6,0,2,-.06,6.1,-13.4],
  ['trophy','Trophy room',10.75,-13.2,0,2.2,-.12,12.6,-14],
  ['office','Office',13.9,-20.2,0,-.62,-.14,12.9,-21.8],
  ['landing','Upstairs hall',-.88,-6.45,1,3.02,-.5,1.9,-6.1,'Hall']
 ],
 also:{Staircase:'foyer'},
 marks:['<path d="M9.6 9.35V-1.9H14.9V9.35Z" stroke="#d4cbc0" fill="none" stroke-width=".1"/>'],
 scope:'The outside walls, the guest wing, the pool and the drives follow two diagrams shown at the trial, and the look of the house follows photographs. None of the trial exhibits found draws the inside of the main house, so its rooms are arranged from testimony. The trophy room is taken to be the billiard room that witnesses described. It was a few steps down, as was the guest wing, and both are shown level. Furniture, colors and the Bronco’s place in the drive are illustrative, and several rooms are not open.',
 sources:[
  ['Testimony of Officer John Edwards, January 31, 1995','https://www.thesimpsonmatter.com/criminal/1995/jan/31/direct-examination-of-john-edwards-morning-part-1/'],
  ['Testimony of Kato Kaelin, March 22, 1995','https://www.thesimpsonmatter.com/criminal/1995/mar/22/direct-examination-of-kato-kaelin-morning-part-1-2/'],
  ['Testimony of Allan Park, March 28, 1995','https://www.thesimpsonmatter.com/criminal/1995/mar/28/direct-examination-of-allan-park-part-2/'],
  ['Deposition of O.J. Simpson, January 24, 1996','https://www.thesimpsonmatter.com/deposition/1996/jan/24/direct-examination-of-o-j-simpson-by-daniel-petrocelli/'],
  ['Testimony of Detective Ron Phillips, February 16, 1995','https://www.thesimpsonmatter.com/criminal/1995/feb/16/direct-examination-of-ron-phillips-part-3/'],
  ['Testimony of Detective Philip Vannatter, March 17, 1995','https://www.thesimpsonmatter.com/criminal/1995/mar/17/direct-examination-of-det-philip-vannatter-part-1/'],
  ['Testimony of Detective Mark Fuhrman, September 6, 1995','https://www.thesimpsonmatter.com/criminal/1995/sep/6/direct-examination-of-mark-fuhrman/'],
  ['Trial exhibit, the foyer blood drops','https://www.thesimpsonmatter.com/evidence/rockingham_interior_blood/rockingham_interior_blood--rockingham-foyer-blood-drops-lapd-item-12/'],
  ['Testimony of Dennis Fung, April 3, 1995','https://www.thesimpsonmatter.com/criminal/1995/apr/3/direct-examination-of-dennis-fung-afternoon-part-4/'],
  ['Trial exhibit, the police videotape','https://www.thesimpsonmatter.com/evidence/crime_scene_walkthrough_video/crime_scene_walkthrough_video--lapd-sid-rockingham-search-videotape-june-13-1994/'],
  ['ABC7 Los Angeles, timeline of the Bronco chase','https://abc7.com/post/oj-simpsons-bronco-chase-/5350306/'],
  ['Court transcript of the jury’s visit, February 12, 1995','https://www.thesimpsonmatter.com/criminal/1995/feb/12/scene-walk-logistics-and-preparation/'],
  ['Court transcript at the house, February 12, 1995','https://www.thesimpsonmatter.com/criminal/1995/feb/12/scene-view-preparation-at-simpson-residence/'],
  ['Testimony of Susan Silva, March 30, 1995','https://www.thesimpsonmatter.com/criminal/1995/mar/30/direct-examination-of-susan-silva/'],
  ['Trial exhibits, photographs of the property','https://www.thesimpsonmatter.com/evidence/rockingham_crime_scene_photos/'],
  ['Court transcript of the verdict, October 3, 1995','https://www.thesimpsonmatter.com/criminal/1995/oct/3/verdict-announcement/'],
  ['CBS News, the demolition, July 1998','https://www.cbsnews.com/news/oj-estate-under-wrecking-ball']
 ],
 stops:[
  ['gate','Ashford gate','A 911 call','Officer John Edwards answered a 911 call and buzzed at this gate. A housekeeper told him that there was no problem. He said he would not leave until he saw the caller. Nicole Brown Simpson then ran from the bushes and collapsed against this speaker post. She had a cut lip, and she shouted, “He’s going to kill me.”',[-14,1,12.95],0,'January 1, 1989','About 3:30 a.m.','Testified'],
  ['guest','Guest room','Three thumps','Kato Kaelin was on the phone with a friend when he heard three thumps behind this wall. The picture tilted, and he asked whether there had been an earthquake. He took a small flashlight outside to look, but he did not check the whole of the dark path behind the wall. In front he found a limousine waiting at the gate.',[14.8,1.55,-24.6],1,'June 12, 1994','About 10:40 p.m.','Testified'],
  ['entry','Front entry','A figure at the door','Limousine driver Allan Park had buzzed the house since 10:40 with no answer. Then he saw a person in dark clothes, about six feet tall and 200 pounds, go in here. He buzzed again, and Simpson answered and said he had overslept. Simpson later testified that the person Park saw would have been him.',[0,1.1,.1],[2,3],'June 12, 1994','About 10:55 p.m.','Testified'],
  ['kitchen','Kitchen','The call to Chicago','Detective Ron Phillips reached Simpson at a hotel in Chicago and told him that Nicole had been killed. Phillips testified that he answered, “Oh, my God, she is dead?” and became very upset. The call lasted five minutes. Phillips said that Simpson never asked when or how it had happened.',[4.2,.9,-.35],4,'June 13, 1994','6:05 a.m.','Testified'],
  ['walk','South walk','The glove','After hearing about the thumps, Detective Mark Fuhrman went to see the other side of that wall. He came back and showed the others a leather glove lying here. It looked like the mate of one at the murder scene. Asked in court whether he had planted evidence, Fuhrman used his right not to answer.',[15.62,.05,-26],[5,6],'June 13, 1994','Before 6:40 a.m.','Found here'],
  ['foyer','Foyer','Blood by the door','Detective Philip Vannatter followed what looked like drops of blood from the street to the front door. Other detectives pointed out more on this floor. Police collected samples, and DNA tests were consistent with Simpson’s blood. His lawyers argued that they could have been contaminated.',[.2,.04,-.95],[5,7],'June 13, 1994','About 7:10 a.m.','Found here'],
  ['bedroom','Main bedroom','The socks','Criminalist Dennis Fung collected a pair of dark socks from the rug at the foot of the bed. A police videotape made that day showed the room with no socks in sight. The defense said this was a sign that they had been planted. Prosecutors said that they had already been collected when the camera came in.',[6.95,.03,-11.6],[8,9],'June 13, 1994','About 4:30 p.m.','Found here'],
  ['drive','Driveway','The end of the chase','Simpson was charged with two murders that day and could not be found. That evening police followed him along the freeways in a white Bronco, driven by his friend Al Cowlings. It reached the house at 7:57. Police talked to him for 50 minutes before he gave himself up.',[6.3,1,10.1],10,'June 17, 1994','8:47 p.m.','On record'],
  ['family','Family room','The jury’s visit','Jurors toured the house on a Sunday. Prosecutors said that pictures had been changed since June, and they called the trophy room a shrine to Simpson. Judge Lance Ito had the fires in the fireplaces put out. He let the jurors stop here and look toward the trophies, but not go down among them.',[12.4,1.5,-11.75],[11,12],'February 12, 1995','','On record']
 ],
 notes:{
  front:[[15,16],'Jurors found O.J. Simpson not guilty of both murders in October 1995. A civil court later held him liable for the killings. He lost this house when he could not pay the mortgage, and moved out in September 1997. It was torn down in July 1998, and a new one was to be built in its place.'],
  trophy:[11,'Witnesses described a billiard room a few steps below the family room. Judge Ito said that jurors were entitled to see the trophy room because one witness had described the pull it had on visitors. “They are not going to be allowed to go down into it,” he said.'],
  office:[13,'Kato Kaelin’s room was beyond this office. A manager at the alarm company testified that there were no keypads and no sensors from this office to the maid’s room at the far end. She said that the company received no alarm signals from the house on June 12.'],
  landing:[14,'In the civil trial, Simpson’s lawyers used photographs of these stairs and their pale carpet. They argued that no blood was found between the foyer and the bedroom.']
 }
}
