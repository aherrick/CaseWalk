// The routes below follow historical room descriptions. Dimensions, exterior
// approaches, doorway positions and furnishings are estimates.
export const landmarks={
 petersen:{
  title:'The Petersen House',city:'Washington, D.C.',month:'April 1865',date:'April 14–15, 1865',
  intro:'Follow the route from the front steps to the bedroom where Abraham Lincoln died the morning after the shooting at Ford’s Theatre.',
  floors:['Main floor'],height:3.24,north:Math.PI/2,
  bounds:['-6.01 -14.58 8.31 16.32'],
  rooms:[
   [-.93,-10.36,1.69,0,0,'Entrance hall'],[-5.45,-5.21,-.93,0,0,'Front parlor'],
   [-5.45,-10.36,-.93,-5.21,0,'Back parlor'],[-2.87,-14.1,1.69,-10.36,0,'Rear bedroom']
  ],
  views:[
   ['hall','Entrance hall',.03,-1.42,0,-.012,-.077,.36,-3.15],
   ['frontparlor','Front parlor',-1.83,-2.27,0,-1.44,-.194,-3.24,-2.63],
   ['office','Back parlor',-1.91,-7.4,0,-.69,-.274,-3.24,-7.92],
   ['clark','Rear bedroom',.144,-11.56,0,-1.165,-.35,-.627,-12.31]
  ],
  scope:'The main floor follows descriptions of the two parlors, side hall and rear bedroom. The room sizes, wallpaper, furniture and stair enclosure are interpretations. The other floors and the theatre across the street are outside this tour.',
  sources:[
   ['National Park Service · The Petersen House','https://www.nps.gov/foth/the-petersen-house.htm?fullweb=1'],
   ['National Park Service · Who opened the door and whose room was it?','https://www.nps.gov/foth/learn/historyculture/faq-petersen-house.htm'],
   ['National Park Service · William Petersen House historic structure report','https://irma.nps.gov/DataStore/FileSource/Get/2195074?filename=2002_HSRWilliamPetersen.pdf#page=60']
  ],
  stops:[
   ['hall','The open door','From Ford’s Theatre to the boardinghouse','After the shooting at Ford’s Theatre, soldiers carried Abraham Lincoln across the street. Henry Safford, a boarder here, came to the steps with a candle and called them inside. A room at the back was free that night.',[.57,1.17,-2.89],1],
   ['frontparlor','Front parlor','Where Mary Lincoln waited','Mary Lincoln spent part of the night here with friends and family, including her son Robert. The front windows faced the street. The president was being treated beyond both parlors, at the far end of the hall.',[-4.78,1.01,-2.29],0],
   ['office','Stanton’s office','The response to the shooting','Secretary of War Edwin Stanton turned the back parlor into a temporary office. He questioned witnesses and directed the search for the people involved in the attack while doctors attended to Lincoln nearby.',[-3.32,1.018,-9.04],0],
   ['clark','The rear bedroom','Willie Clark’s rented room','The boarder Willie Clark was away that evening. At six feet four inches, Lincoln was too tall to lie straight on the bed, so those attending him laid him diagonally. He died here at 7:22 a.m. on April 15.',[-1.92,1.07,-12.54],0]
  ]
 },
 james:{
  title:'The Jesse James Home',city:'St. Joseph, Missouri',month:'April 1882',date:'April 3, 1882',
  intro:'Explore the small Missouri cottage where Jesse James lived under an assumed name with his wife and children.',
  floors:['Main floor'],height:2.87,north:.0,bounds:['-3.77 -11.81 7.54 13.85'],
  rooms:[[-3.17,-4.35,3.17,0,0,'Front room'],[-3.17,-7.99,2.18,-4.35,0,'Dining room'],[-3.17,-11.31,2.18,-7.99,0,'Kitchen']],
  views:[
   ['chair','Front room',-.289,-1.956,0,-.799,-.133,.01,-2.234],
   ['dining','Dining room',.968,-5.336,0,-1.184,-.344,-.47,-6.166],
   ['kitchen','Kitchen',.705,-8.997,0,-.838,-.236,-.47,-9.674]
  ],
  scope:'This tour follows the three rooms described in an 1882 newspaper account. The original house has moved twice. The hillside setting, orientation, proportions and placement of the chair and picture are illustrative. Other spaces are outside this tour.',
  sources:[
   ['City of St. Joseph · Jesse James Home','https://stjosephmo.gov/362/Jesse-James-Home'],
   ['Historic American Buildings Survey · Jesse James House, Library of Congress','https://tile.loc.gov/storage-services/master/pnp/habshaer/mo/mo1000/mo1098/data/mo1098data.pdf#page=2'],
   ['An 1882 newspaper account, reproduced by Click Americana','https://clickamericana.com/media/newspapers/first-account-of-jesse-james-assassination-1882']
  ],
  stops:[
   ['chair','The chair and picture','The shooting in the front room','The city’s account says Jesse James stood on a chair to straighten a picture when Robert Ford, a member of his gang, shot him from behind. The chair and frame show the reported activity. Their exact positions are uncertain.',[-2.184,1.67,-3.88],0],
   ['dining','The middle room','Between the kitchen and front room','An early newspaper account places the dining room between Jesse James and his wife when the shot was fired. Look through the two openings to see the separation between the rooms. Their alignment here is an estimate.',[-1.169,.955,-6.21],2],
   ['kitchen','The kitchen','Where his wife heard the shot','According to an 1882 account, James’s wife was working here when she heard a gunshot. She ran to the front room. Her reported starting point matters because she described the aftermath of the shooting.',[-1.583,1.107,-10.671],2]
  ]
 }
}

