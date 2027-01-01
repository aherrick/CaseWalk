export default {
 intro:'Explore the stone garage apartment where Bonnie Parker, Clyde Barrow and three others hid for 13 days, and where two officers were killed as the group shot its way out.',
 floors:['Garage','Apartment'],height:2.62,north:0,
 start:[-7.5,8.5,.1,1.1],front:[-3.8,7],facing:[[.82,.06],[.72,.05]],clear:true,sun:[-.62,.5,.6],steps:[.5,4.1,.42],inside:[0,-.72,.02],
 stair:{l:-.62,r:.62,start:-1.3,end:-3.9,turn:[1.5,1.9]},
 bounds:['-9.8 -9 19.6 18.9','-1.6 -9 9.5 9.6'],
 rooms:[
  [-.68,-1.3,.68,0,0,'Entry'],
  [1,-1.42,3.5,0,0,'Garage doors'],[3.05,-4.2,4.13,-1.42,0,'Garage doors'],
  [.68,-8.32,7.03,0,0,'Garage'],[-.68,-8.32,.68,-4,0,'Garage'],
  [-.69,0,6.86,4.6,0,'Driveway',true],[5.2,4.6,9.3,9.4,0,'34th Street',true],[-9.4,4.6,5.2,9.4,0,'Front walk',true],
  [-.68,-1.11,1.75,0,1,'Window alcove'],[-.68,-5,.68,-3.9,1,'Living room'],[.68,-5,3.7,0,1,'Living room'],
  [-.68,-8.32,3.7,-5,1,'Kitchen'],[3.7,-5,4.84,-3.05,1,'Hall'],[4.84,-5,7.03,-3.05,1,'Bathroom'],
  [3.7,-3.05,7.03,0,1,'Blanche and Buck’s room'],[3.7,-8.32,7.03,-5,1,'Bonnie and Clyde’s room']
 ],
 views:[
  ['living','Living room',1.95,-4.55,1,3.1,-.14,2.2,-2.7],
  ['garage','Garage',6.5,-.5,0,-.66,-.14,5.4,-6.8],
  ['kitchen','Kitchen',1,-7.3,1,2.42,-.2,1.4,-6.7],
  ['doors','Garage doors',3.59,-3.5,0,-2.76,-.1,2.25,-.62],
  ['driveway','Driveway',.1,4,0,.98,-.1,3.1,2.3],
  ['street','34th Street',6.3,7.9,0,2.02,-.04,7.3,7],
  ['alcove','Window alcove',.85,-.42,1,-.86,-.22,.35,-.8,'Alcove'],
  ['buck','Blanche and Buck’s room',6.05,-1.15,1,.04,-.28,5.4,-1.56,'Blanche and Buck'],
  ['bonnie','Bonnie and Clyde’s room',4.75,-7.2,1,1.16,-.28,5.4,-6.7,'Bonnie and Clyde'],
  ['entry','Entry',0,-.5,0,.02,.2,0,-.66],
  ['hall','Hall',4.27,-3.3,1,-.03,-.1,4.27,-4],
  ['bath','Bathroom',5.05,-4.42,1,1.62,-.3,5.95,-4,'Bath']
 ],
 also:{Staircase:'living'},
 scope:'The rooms follow the floor plan in the building’s National Register nomination, scaled to the room sizes it lists and to the city engineer’s measurements from April 1933. The garage doors, the trees and the police car are where his drawing and a newspaper photograph put them. A second police car stood at the curb and is not shown. A kitchen partition that has since been removed is also left out. Furniture, colors and the neighboring houses are illustrative.',
 sources:[
  ['National Register nomination, Bonnie and Clyde Garage Apartment','https://mostateparks.com/sites/g/files/zuston361/files/media/pdf/2025/02/bonnie-and-clyde-garage-apartment.pdf'],
  ['City of Joplin, Bonnie and Clyde','https://www.joplinmo.gov/parks-recreation/history-mineral-museum/history-joplin/bonnie-clyde'],
  ['Fstoppers, the film the Barrow gang left behind in Joplin','https://fstoppers.com/historical/bonnie-parker-said-she-didnt-smoke-cigars-film-barrow-gang-left-joplin-made-her-905357']
 ],
 stops:[
  ['living','Living room','Rented under another name','Blanche Barrow, Bonnie Parker and Buck Barrow rented the apartment from Paul Freeman, who owned the bungalow next door. Blanche gave the name Callahan and said her husband was an engineer from Minnesota. Clyde Barrow and W. D. Jones moved in too. From these windows they could watch the street.',[1.7,1.3,-.1],0,'April 1, 1933','','On record'],
  ['garage','Garage','Always backed in','Neighbors noticed the late parties, the odd hours and the drawn blinds. The cars had license plates from different states and were always backed in, ready to leave. Then a gun went off. Clyde Barrow had fired an automatic rifle by accident. Some neighbors took the five for bootleggers, and the police were told.',[4.98,.8,-1.6],0,'Early April 1933','','Reported'],
  ['kitchen','Kitchen','Supper on the stove','Bonnie Parker was reportedly cooking red beans, cabbage and cornbread when the shooting started below. Blanche Barrow was playing solitaire, and Buck Barrow was asleep. He is said to have grabbed a shotgun and run down the stairs. The women followed, and left nearly everything they owned behind.',[2.6,1,-5.4],0,'April 13, 1933','About 4 p.m.','Reported'],
  ['doors','Garage doors','Pulling the doors shut','Clyde Barrow and W. D. Jones had just parked a stolen Ford roadster in this stall. They were pulling the doors shut when two police cars arrived. Constable Wes Harryman, who had a warrant to search for liquor, ran for the opening. He fired once, was hit by a shotgun blast and fell inside the door.',[2.1,.5,-.2],0,'April 13, 1933','About 4 p.m.','On record'],
  ['driveway','Driveway','Two officers down','Detective Harry McGinnis ran for the garage and fired three shots through a window before he was hit. He died that night. Detective Tom DeGraff, who had stopped this car across the drive, fired four times and ran around the building. It had no back door. Two state troopers had pulled up at the curb.',[2.2,-.1,1.5],0,'April 13, 1933','Moments later','On record'],
  ['street','34th Street','Down the hill','The police car blocked the drive, and its brake would not release. Clyde Barrow rammed it with a Ford V-8, and it rolled down the hill, across the street and into a tree. Blanche Barrow was already in the street, following her dog, Snowball. They picked her up, left the dog and sped east toward Main Street.',[21.4,-.1,22.7],0,'April 13, 1933','Moments later','On record'],
  ['alcove','Window alcove','The gun cabinet','Police recovered seven guns from the apartment: four high-powered rifles, a sawed-off shotgun, an automatic rifle and a revolver. Some were reportedly found in this large wooden cabinet, which is said to be original. They also found five diamonds, stolen days earlier from a milling company in Neosho.',[-.2,1,-1.2],0,'April 13, 1933','After the escape','Reported'],
  ['buck','Blanche and Buck’s room','Papers left behind','Blanche Barrow left her purse in the apartment with her marriage license inside. Police also found the papers for Buck Barrow’s car and his pardon, signed by the governor of Texas three weeks before. So much of it pointed to Buck that they first took him for the leader.',[6.3,.95,-2.75],0,'April 13, 1933','After the escape','Found here'],
  ['bonnie','Bonnie and Clyde’s room','A camera and a poem','They left a camera and two rolls of film. The Joplin Globe developed the film and printed pictures of Bonnie Parker and Clyde Barrow posing with guns beside their car. Police put two of them on a wanted poster. A draft of “Suicide Sal,” a poem by Parker, was found too.',[6.5,.8,-7.8],[0,2],'April 13, 1933','After the escape','Found here']
 ],
 notes:{
  front:[[0,2],'Buck Barrow died of gunshot wounds in Iowa that July. Blanche Barrow and W. D. Jones went to prison. A posse ambushed and killed Bonnie Parker and Clyde Barrow in Louisiana on May 23, 1934. The building joined the National Register of Historic Places in 2009. It is private property.'],
  entry:[0,'This door and the garage doors were the only ways out. Short of jumping from a window, there was no way to leave by the back. Local lore says that a police bullet chipped the concrete above the door.'],
  hall:[0,'The apartment has four rooms and a bath. It was in a new subdivision on the edge of Joplin, near the main road south and close to three other states. Officers in pursuit had to stop at a state line.'],
  bath:[0,'The cast-iron tub is original. One historian calls the days here among the longest periods of peace and comfort in the two years that Bonnie Parker and Clyde Barrow spent on the run.']
 }
}
