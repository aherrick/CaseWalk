export default {
 intro:'Follow the route from the front steps to the bedroom where Abraham Lincoln died the morning after the shooting at Ford’s Theatre.',
 floors:['Main floor'],height:3.24,north:Math.PI/2,
 porch:[[-.609,0,.609,2.74]],steps:[.89,1.81,1.17],facing:[[.164,.243],[.164,.243]],
 bounds:['-6.01 -14.58 8.31 16.32'],
 rooms:[
  [-.93,-10.36,1.69,0,0,'Entrance hall'],[-5.45,-5.21,-.93,0,0,'Front parlor'],
  [-5.45,-10.36,-.93,-5.21,0,'Back parlor'],[-2.87,-14.1,1.69,-10.36,0,'Rear bedroom']
 ],
 views:[
  ['hall','Entrance hall',.03,-1.42,0,-.012,-.077,.36,-3.15,'Hall'],
  ['frontparlor','Front parlor',-1.83,-2.27,0,-1.44,-.194,-3.24,-2.63],
  ['office','Back parlor',-1.91,-7.4,0,-.69,-.274,-3.24,-7.92],
  ['clark','Rear bedroom',.144,-11.56,0,-1.165,-.35,-.627,-12.31]
 ],
 scope:'The main floor follows descriptions of the two parlors, side hall and rear bedroom. The room sizes, wallpaper, furniture and stair enclosure are interpretations. The other floors and the theatre across the street are outside this tour.',
 sources:[
  ['National Park Service · The Petersen House','https://www.nps.gov/foth/the-petersen-house.htm?fullweb=1'],
  ['National Park Service · Who opened the door and whose room was it?','https://www.nps.gov/foth/learn/historyculture/faq-petersen-house.htm'],
  ['National Park Service · William Petersen House historic structure report','https://irma.nps.gov/DataStore/FileSource/Get/2195074?filename=2002_HSRWilliamPetersen.pdf#page=60'],
  ['Chronology in the same report, p. 63','https://irma.nps.gov/DataStore/FileSource/Get/2195074?filename=2002_HSRWilliamPetersen.pdf#page=63']
 ],
 stops:[
  ['hall','The open door','From Ford’s Theatre to the boardinghouse','After the shooting at Ford’s Theatre, soldiers carried Abraham Lincoln across the street. Henry Safford, a boarder here, came to the steps with a candle and called them inside. A room at the back was free that night.',[.57,1.17,-2.89],[1,3],'April 14, 1865','After 10 p.m.','On record'],
  ['frontparlor','Front parlor','Where Mary Lincoln waited','Mary Lincoln spent much of the night here. Her son Robert arrived at about 11:30 p.m. and tried to comfort her, and friends joined them at around midnight. The president was being treated beyond both parlors, at the far end of the hall.',[-4.78,1.01,-2.29],[0,1],'April 14, 1865','About 11:30 p.m.','On record'],
  ['office','Stanton’s office','The response to the shooting','Secretary of War Edwin Stanton arrived not long after the president and turned the back parlor into a temporary office. He questioned witnesses and directed the search for the people involved in the attack while doctors attended to Lincoln nearby.',[-3.32,1.018,-9.04],0,'April 14, 1865','Through the night','On record'],
  ['clark','The rear bedroom','Willie Clark’s rented room','The boarder Willie Clark was away that evening. At six feet four inches, Lincoln was too tall to lie straight on the bed, so those attending him laid him diagonally. He died here at 7:22 the next morning. The room was silent until Edwin Stanton, the Secretary of War, said, “Now he belongs to the ages.”',[-1.92,1.07,-12.54],0,'April 15, 1865','7:22 a.m.','On record']
 ],
 notes:{
  front:[1,'William and Anna Petersen ran a boardinghouse across the street from Ford’s Theatre. Lincoln was shot at the theatre. The men carrying him came up these steps looking for a nearby place where doctors could care for him.']
 }
}
