export default {
 intro:'Explore the Mississippi home that Medgar and Myrlie Evers chose with an attack in mind, and where he was shot in the driveway.',
 floors:['Main floor'],height:2.44,north:-Math.PI/2,
 start:[14.25,.55,1.7,.75],front:[13.8,3.2],facing:[[-1.2,.06],[-1.3,.05]],clear:true,sun:[.56,.39,.63],steps:[1.08,.34,.32,.6],inside:[.1,-1.2,.9],
 bounds:['-4 -13 19.6 19'],
 rooms:[
  [.61,-12.3,4.31,-8.27,0,'Parents’ bedroom'],[-3.08,-12.3,.61,-9.35,0,'Children’s bedroom'],[.61,-7.59,4.31,-4.83,0,'Small bedroom'],
  [-3.08,-9.35,-.45,-7.28,0,'Bathroom'],[-.45,-9.35,.61,-4.83,0,'Hall'],[-3.08,-7.28,-.45,-3.9,0,'Kitchen'],
  [-3.08,-3.9,-.7,0,0,'Dining area'],[-.7,-4.83,3.43,0,0,'Living room'],
  [-.72,0,3,1.58,0,'Carport steps',true],[-2.42,0,6.6,3.76,0,'Carport',true],[4.9,-1.8,12.7,5.8,0,'Driveway',true],[12.7,-1.8,14.9,5.8,0,'Front walk',true]
 ],
 views:[
  ['living','Living room',-.4,-2.35,0,1.62,-.14,1.7,-2.4],
  ['carport','Carport',6.1,.5,0,-1.42,-.22,1.6,2.75],
  ['bedroom','Parents’ bedroom',3.5,-9.05,0,-.55,-.2,2.6,-10.3],
  ['driveway','Driveway',11.6,4.3,0,-.86,-.08,8.9,2.3],
  ['bath','Bathroom',-.74,-7.84,0,-.92,-.34,-1.6,-8.3,'Bath'],
  ['steps','Carport steps',2.55,1.46,0,-1.08,-.24,1.3,.85,'Steps'],
  ['kitchen','Kitchen',-1.74,-6.4,0,-2.98,-.14,-1.75,-5.4],
  ['dining','Dining area',-.95,-3.3,0,-2.2,-.14,-1.9,-1.9],
  ['hall','Hall',.04,-5.02,0,-.01,-.1,.08,-6.9],
  ['children','Children’s bedroom',.05,-9.85,0,-.62,-.3,-1.3,-10.9],
  ['small','Small bedroom',1,-6.85,0,1.86,-.26,2.5,-6.2]
 ],
 scope:'The walls, windows and fixtures follow the plan in the house’s landmark nomination and photographs of its restored rooms. The colors are the ones it has today. The piano, the seating and the mattresses are where written accounts of 1963 put them, and the cars follow a news photograph from that morning. Other furniture, the plants and the neighboring houses are illustrative.',
 sources:[
  ['National Historic Landmark nomination, Medgar and Myrlie Evers House','https://www.apps.mdah.ms.gov/nom/prop/32997.pdf'],
  ['De La Beckwith v. State, Mississippi Supreme Court, 1997','https://openjurist.org/707/so2d/547'],
  ['National Park Service, the Evers house','https://www.nps.gov/memy/learn/historyculture/evers-house.htm'],
  ['National Park Service, the assassination','https://www.nps.gov/memy/learn/historyculture/assassination.htm'],
  ['National Park Service, long-delayed justice','https://home.nps.gov/memy/learn/historyculture/long-delayed-justice.htm'],
  ['National Park Service, the yard and garden','https://home.nps.gov/articles/000/medgar-and-myrlie-evers-yard-and-garden.htm']
 ],
 stops:[
  ['living','Living room','A piano in the window','Most houses on the street had a front door. Medgar and Myrlie Evers did without one and turned down a corner lot as too exposed. They kept seating away from the windows and stood their piano in front of this one. “Security from attack was a consideration we discussed at length,” she wrote.',[3.1,1.15,-3.05],[0,2],'From 1956','','On record'],
  ['carport','Carport','A firebomb','Someone threw a firebomb onto the carport while Medgar Evers was at work. Myrlie Evers put out the flames with a garden hose, and the police called it a “prank.” The family had been living with threats by phone and mail. The Park Service dates the attack to May 24. The landmark nomination says May 28.',[3.02,0,.44],[0,2],'Late May 1963','','On record'],
  ['bedroom','Parents’ bedroom','Waiting up','Myrlie Evers and the three children had watched President Kennedy’s address on civil rights and stayed up to wait for Medgar. “We heard the car pull in the driveway, and this horrible blast,” she testified. The children fell to the floor, as he had taught them. The youngest was on the bed with her.',[1.8,.6,-10.8],[1,3],'June 12, 1963','Just after midnight','Testified'],
  ['driveway','Driveway','A single shot','Medgar Evers pulled in behind his wife’s car and, against his own rule, got out on the exposed side. He was carrying T-shirts that read “Jim Crow Must Go.” A sniper in an empty lot about 200 feet to the southwest shot him in the back. A rifle was found that morning, hidden in vines.',[8.9,.6,3],[0,1],'June 12, 1963','Just after midnight','On record'],
  ['bath','Bathroom','The safest place in the house','Medgar Evers had taught his children to crawl to this room if they heard strange noises. The cast-iron tub was thought to be the safest spot in the house. After the shot they made their way here, and the older two helped three-year-old James into the tub. Then they ran outside.',[-1.3,.5,-8.9],[2,3],'June 12, 1963','Moments later','On record'],
  ['steps','Carport steps','Keys in his hand','Myrlie Evers opened the door, “and there was Medgar at the steps leading to the front door with his keys in his hand.” The children called, “Daddy, Daddy, get up.” Neighbors and police put him on a mattress and drove him to the hospital in a neighbor’s station wagon. He died at about 1:14 a.m.',[.75,-.1,.75],[0,1],'June 12, 1963','Moments later','Testified'],
  ['kitchen','Kitchen','Where the bullet stopped','Detectives traced the bullet through the front window, a Venetian blind and this wall to the refrigerator. It had come to rest on the counter. They measured back along its path, past the car, to some trampled bushes. The hole in the wall was patched, then carefully reopened in 2013.',[-2.3,1.2,-5.33],[0,1],'June 12, 1963','Later that night','Found here']
 ],
 notes:{
  front:[[0,4],'Byron De La Beckwith was arrested on June 23, 1963, and tried twice in 1964. Both juries were all white and all male, and neither reached a verdict. A third jury convicted him of murder in February 1994, and he was sentenced to life in prison. He died in 2001.'],
  dining:[2,'Much of the work of the NAACP was done at home. Myrlie Evers wrote that the end of the working day meant that “we moved our headquarters from the office to home, where the same people gathered, the same telephone calls came in, and the same problems were pursued.”'],
  hall:[2,'The bedrooms and the bathroom open off this narrow hall. It was the way the children were taught to go, crawling along the floor like infantry, if they heard strange noises.'],
  children:[2,'After the firebomb, the family slept with their mattresses on the floor, lower than the windows and a sniper’s bullets. Guard dogs had the run of the back yard. The Park Service has furnished this room for a child.'],
  small:[2,'The family left Mississippi after the assassination. Myrlie Evers-Williams kept the house and gave it to Tougaloo College in 1993. It is now a national monument, and this bedroom holds an exhibit about his life.']
 }
}
