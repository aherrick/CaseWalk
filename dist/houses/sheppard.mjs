export default {
 intro:'Explore the lakefront home in Bay Village, Ohio, where Marilyn Sheppard was killed in the early hours of July 4, 1954.',
 floors:['Main floor','Upstairs'],height:2.66,north:0,evening:true,
 facing:[[.14,.13],[.24,.13]],porch:[[-1.45,0,1.45,1.44]],steps:[1.44,.36,.3],inside:[0,-1.55,.05],
 stair:{l:-6.24,r:-5.16,start:-1.22,end:-3.48,turn:[-2.2,1.3]},
 bounds:['-10.2 -12 15.7 12.6','-10.2 -8.2 11.5 8.4'],
 rooms:[
  [-.68,-2.3,.68,0,0,'Front hall'],[-1.06,-4.22,.68,-2.3,0,'Front hall'],
  [-9.63,-7.82,-3,-4.22,0,'Living room'],[-9.63,-4.22,-6.3,0,0,'Living room'],[-3,-7.82,.68,-4.22,0,'Dining area'],
  [-6.3,-1.22,-5.1,0,0,'Staircase'],[-5.1,-4.22,-1.06,0,0,'Kitchen'],
  [.68,-4.22,4.92,-2.48,0,'Study'],[1.75,-2.48,4.92,0,0,'Study'],[-9.63,-11.48,.68,-7.82,0,'Porch'],
  [-6.3,-4.54,-.5,-3.48,1,'Upstairs hall'],[-9.63,-7.6,-4.39,-4.54,1,'The Sheppards’ bedroom'],
  [-3.58,-7.6,.68,-4.54,1,'Son’s bedroom'],[-9.63,-4.54,-6.3,-.45,1,'Spare bedroom']
 ],
 views:[
  ['hall','Front hall',-.3,-1.95,0,.14,-.24,-.2,-3.1,'Hall'],
  ['porch','Porch',-2.6,-8.5,0,-1.2,-.12,-4.6,-9.7],
  ['living','Living room',-8.1,-1.4,0,.4,-.2,-7,-5.9],
  ['lakedoor','Dining area',-2.35,-5.1,0,.03,-.12,-1.3,-5.6,'Lake door'],
  ['kitchen','Kitchen',-4.5,-3.3,0,2.3,-.35,-3.1,-2.1],
  ['study','Study',1.2,-3.7,0,2.14,-.27,3.2,-2.4],
  ['upstairs','Upstairs hall',-1.4,-4.02,1,-1.58,-.14,-3.2,-4,'Hall'],
  ['bedroom','The Sheppards’ bedroom',-5,-6.3,1,-1.9,-.24,-7,-6.1,'Bedroom'],
  ['son','Son’s bedroom',-2.85,-5.1,1,.85,-.18,-1.5,-6.1],
  ['spare','Spare bedroom',-6.85,-1.05,1,-.6,-.18,-8,-2.4]
 ],
 also:{Staircase:'upstairs'},
 scope:'The rooms follow two plans in Cleveland State University’s Sheppard archive. The stairs are simplified: in the house, short flights from the living room and the kitchen met at a landing. The day bed, desks, red chair, bag and beds stand where the plans and 1954 statements put them. Colors and other furniture are illustrative. The bath, southeast bedroom, basement, garage and beach are outside this tour. The house was torn down in the 1990s.',
 sources:[
  ['Dr. Sam Sheppard’s statement, July 10, 1954','https://famous-trials.com/sam-sheppard/16-interview'],
  ['Officer Fred Drenkhan’s statement, July 16, 1954','https://famous-trials.com/sam-sheppard/8-reports'],
  ['State v. Sheppard, Ohio Court of Appeals, 1955','https://static.case.law/ohio-app/100/html/0345-01.html'],
  ['Sheppard v. Maxwell, U.S. Supreme Court, 1966','https://www.law.cornell.edu/supremecourt/text/384/333'],
  ['Cleveland State University · Sheppard case timeline','https://engagedscholarship.csuohio.edu/sheppard_timeline'],
  ['Cleveland State University · Plan of the first floor','https://engagedscholarship.csuohio.edu/all_crime_scene_photos/51'],
  ['Cleveland State University · Plan of the second floor','https://engagedscholarship.csuohio.edu/all_crime_scene_photos/50']
 ],
 stops:[
  ['porch','Porch','Dinner by the lake','Sam Sheppard said that he, his wife Marilyn and their neighbors, the Aherns, ate dinner here on the evening of July 3. The children had eaten in the kitchen. The wind was coming off the lake. It was “quite breezy,” he said, so he put on a brown corduroy jacket.',[-5.4,.8,-9.7],0,'July 3, 1954','Evening','Reported'],
  ['living','Living room','Asleep on the day bed','They watched a movie after dinner. Sheppard lay on the day bed beside the stairs, his head toward the television, and was asleep when the Aherns left at about midnight. He hazily recalled his wife letting him know that she was going to bed. The next thing he remembered was hearing her cry out.',[-6.83,.55,-3.6],[0,4],'July 3, 1954','By midnight','Reported'],
  ['bedroom','Bedroom','At the head of the stairs','Marilyn Sheppard was killed here, in her bed. The coroner put the time between 3 and 4 a.m. Her husband said that he woke on the day bed, ran upstairs, saw “a form with a light garment” and was struck down.',[-6.78,.75,-5.4],2,'July 4, 1954','Between 3 and 4 a.m.','Found here'],
  ['lakedoor','Lake door','The chase he described','Sheppard said that he came back down, saw a form near this door and chased it to the beach in the dark. Day was breaking when he came to there. Nancy Ahern testified that she had locked and chained the door before she left at midnight. He testified that the doors were never locked.',[-2.27,1.1,-7.82],2,'July 4, 1954','Before daybreak','Testified'],
  ['kitchen','Kitchen table','The call for help','Sam Sheppard testified that a number came to mind and he called it. It was the mayor’s. The mayor recalled him saying, “My God, Spence, get over here quick, I think they have killed Marilyn.” There were two phones downstairs, and Sheppard was not positive which one he used. Then he put his head down on the kitchen table.',[-3.3,.8,-2.25],2,'July 4, 1954','About 5:45 a.m.','Testified'],
  ['study','Study','When help arrived','The mayor, a neighbor, called the police from the house at 5:57 a.m. Sheppard was “pretty sure” that it was from this study. The first officer found Sheppard in here, in a large red leather chair. All but one of the desk’s drawers had been taken out and set on the floor.',[4.3,.7,-2.96],[1,0],'July 4, 1954','5:57 a.m.','Found here']
 ],
 notes:{
  front:[4,'Marilyn Sheppard was killed here on July 4, 1954. Her husband, Dr. Sam Sheppard, was convicted that December. The Supreme Court ruled in 1966 that his trial had not been fair, and a second jury found him not guilty.'],
  hall:[1,'The first officer came in from the road at about 6 a.m. Directly ahead of him in this hall was a black leather doctor’s bag, standing on its end with the contents spilled out. The study is on the right and the kitchen on the left.'],
  upstairs:[1,'The stairs led up from a landing shared by the kitchen and the living room. The first officer noticed small pools of water on the landing and the stairs. Sheppard told him that he had been in the water and had come back up.'],
  son:[0,'The Sheppards’ young son slept here, next door to his parents. Sheppard said that when he came to, he ran into this room and “somehow determined that he was all right.”'],
  spare:[2,'The archive’s plan labels this the spare bedroom. A house guest had been staying with the Sheppards for a few days and left on July 3. The records used for this tour do not say which room was his.']
 }
}
