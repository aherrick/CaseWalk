export default {
 intro:'Explore the Fall River home where Andrew and Abby Borden were found on August 4, 1892.',
 floors:['Main floor','Upstairs'],height:3.05,north:-Math.PI/2,
 stair:{l:.7,r:1.94,start:-.86,end:-3.55,turn:[-.86,-1.72]},
 bounds:['-6.54 -14.8 9 16.16','-6.54 -10.1 9 10.91'],
 rooms:[
  [-1.28,-4.9,1.94,0,0,'Front hall'],[-6.06,-4.9,-1.28,0,0,'Parlor'],
  [-2.55,-9.4,1.94,-4.9,0,'Sitting room'],[-6.06,-10.67,-2.55,-4.9,0,'Dining room'],
  [-2.55,-14.2,1.94,-9.4,0,'Kitchen'],[-6.06,-12.58,-2.55,-10.67,0,'Back entry'],
  [-1.28,-4.9,1.94,-.68,1,'Upper landing'],[-6.06,-4.9,-1.28,0,1,'Guest room'],
  [-2.55,-9.4,1.94,-4.9,1,'Lizzie’s room'],[-6.06,-9.4,-2.55,-4.9,1,'Emma’s room']
 ],
 views:[
  ['hall','Front hall',-.21,-1.52,0,.09,-.12,-.32,-2.21,'Hall'],
  ['parlor','Parlor',-2.14,-1.35,0,-.984,-.15,-3.67,-2.45],
  ['sofa','Sitting room',.45,-6.71,0,-1.48,-.254,-.31,-7.11],
  ['dining','Dining room',-3.24,-5.9,0,-.43,-.29,-4.27,-7.66],
  ['kitchen','Kitchen',-.62,-12.2,0,.72,-.3,-.26,-11.8],
  ['entry','Back entry',-3.21,-11.58,0,-1.57,-.096,-4.34,-11.56],
  ['landing','Upper landing',.398,-4.113,1,-1.67,-.04,-.316,-2.56,'Landing'],
  ['guest','Guest room',-2.32,-2.1,1,-1.141,-.151,-3.65,-2.28],
  ['lizzie','Lizzie’s room',-.439,-5.76,1,.281,-.137,-.26,-7.09],
  ['emma','Emma’s room',-3.24,-5.966,1,-.596,-.152,-4.33,-7.09]
 ],
 also:{Staircase:'landing'},
 scope:'The downstairs rooms and the front part of the second floor follow published Borden house plans. The front stair turns are simplified. The rear stair, attic, cellar and rear upstairs rooms are outside this tour. Lizzie Borden was acquitted in 1893.',
 sources:[
  ['House plans, The Borden Case, pp. 17–18','https://www.stephenhicks.org/wp-content/uploads/2024/07/WigmoreJH_The-Borden-Case.pdf#page=17'],
  ['Dr. Seabury Bowen’s trial testimony','https://famous-trials.com/lizzieborden/1449-bowentestimony'],
  ['Bridget Sullivan’s trial testimony','https://famous-trials.com/lizzieborden/1460-sullivantestimony'],
  ['Borden case chronology, Famous Trials','https://famous-trials.com/lizzieborden/1441-chronology'],
  ['John Morse’s trial testimony','https://famous-trials.com/lizzieborden/1457-morsetestimony'],
  ['The morning hour by hour, The Borden Case, pp. 4–6','https://www.stephenhicks.org/wp-content/uploads/2024/07/WigmoreJH_The-Borden-Case.pdf#page=4'],
  ['Alice Russell on the dress, The Borden Case, pp. 13–14','https://www.stephenhicks.org/wp-content/uploads/2024/07/WigmoreJH_The-Borden-Case.pdf#page=13']
 ],
 stops:[
  ['guest','Upstairs guest room','Where Abby Borden was found','Abby Borden said that she was going up to put pillowcases on the bed here. No witness saw her alive again. She was found on the floor between the bed and the bureau. Medical testimony put her death at about 9:30, probably an hour and a half before her husband’s. The marker is approximate.',[-5.196,.778,-3.508],[5,1],'August 4, 1892','About 9:30 a.m.','Found here'],
  ['landing','Front staircase','A laugh from upstairs','Andrew Borden came home and could not open the front door. Bridget Sullivan testified that as she undid its locks for him, she heard Lizzie laugh upstairs. She could not tell whether Lizzie was in the entry or at the top of these stairs. The guest room opens off the same landing.',[-1.26,1.36,-3.98],[2,5],'August 4, 1892','About 10:45 a.m.','Testified'],
  ['dining','Dining table','Bridget Sullivan’s account','Bridget Sullivan testified that while she washed the windows here, Lizzie set an ironing board on this table and began to iron. Lizzie told her that Mrs. Borden had gone out on a sick call. Sullivan then went up to her room to lie down. A few minutes later she heard the clock strike eleven.',[-4.43,.84,-7.97],2,'August 4, 1892','Just before 11 a.m.','Testified'],
  ['sofa','Sitting room sofa','Where Andrew Borden was found','Andrew Borden was found on the sitting room sofa. Bridget Sullivan testified that ten or fifteen minutes after the clock struck eleven, Lizzie called her down and said that someone had come in and killed him. The police had word by 11:15. The dining room shares the wall behind the sofa.',[-1.97,.91,-6.97],[2,5],'August 4, 1892','About 11:10 a.m.','Found here'],
  ['kitchen','Kitchen stove','The dress in the fire','The Sunday after the murders, Alice Russell came into the kitchen and saw Lizzie at the stove with a skirt in her hand. Lizzie said, “I am going to burn this old thing up; it is covered with paint.” Russell later told her that it was the worst thing she could have done. The day before, Lizzie had learned that she was a suspect.',[.643,.98,-13.5],6,'August 7, 1892','Sunday morning','Testified']
 ],
 notes:{
  front:[0,'From the street, two floors look connected by a single main entrance. The plans show separate front and rear stairways. This tour follows the front route up to the guest room.'],
  hall:[0,'From the front door you can see the flight leading up to the guest room. The adjoining doorways downstairs lead to the parlor and the sitting room where Andrew was found.'],
  parlor:[0,'The front parlor lies directly below the upstairs guest room. The doorway toward the back connects it with the dining room. The sofa associated with Andrew’s death was in the separate sitting room.'],
  entry:[5,'Bridget Sullivan came down and found Lizzie at this entrance, with her back to the screen door. Lizzie sent her for the doctor. The first word to the police came from outside the house: a neighbor, Mrs. Churchill, gave the alarm at a stable nearby, and the telephone message reached headquarters at 11:15.'],
  lizzie:[0,'The plan places Lizzie’s room behind the front landing, beside Emma’s. The bedroom doors explain the close quarters upstairs. The tour shows the layout without assigning a lock position to each door.'],
  emma:[0,'This was the other sister’s bedroom. Look through its opening toward Lizzie’s room to see how the two bedrooms connected without a separate central hallway.']
 }
}
