import {landmarks} from './landmarks.mjs'
import {roads as boulder,stair as flight,B} from './layout.mjs'
// Stops include a room ID, historical note, approximate landmark and reference.
export const cases={
 ramsey:{
  title:'The Ramsey House',city:'Boulder, Colorado',month:'December 1996',date:'December 26, 1996',
  floors:['Main floor','Basement',null,'Upstairs'],height:B,north:Math.PI/2,
  stair:{...flight,start:flight.top,end:flight.bottom},
  rooms:boulder,bounds:['-10.31 -19.32 16.74 21.04','-10.8 -13.3 13.32 13.84',null,'-4.65 -19.45 11.25 18.18'],
  scope:'This tour follows Nolan Carl’s drawings for the basement, main floor and part of the second floor. The spiral, landings and playroom are simplified. The upstairs tour ends at JonBenét’s room. Furnishings and holiday items interpret witness accounts and photographs. The case is unsolved. In 2008 the Boulder County District Attorney wrote that no member of the Ramsey family was considered a suspect. Please respect the privacy of the current residents.',
  sources:[
   ['Nolan Carl’s plans in Paula Woodward’s archive','https://www.paulawoodward.net/evidence-1/'],
   ['Police interview with Patsy Ramsey, June 1998','https://juror13lw.com/wp-content/uploads/2018/08/1998-june-patsy-interview-with-haney-and-demuth-transcript.pdf#page=281'],
   ['Wolf v. Ramsey, factual background, 2003','https://law.justia.com/cases/federal/district-courts/FSupp2/253/1323/2567726/'],
   ['Associated Press, December 28, 1996','https://tfpl.sfo2.digitaloceanspaces.com/Newspapers/Times-News_TN565/PDF/1996_12_28.pdf#page=5'],
   ['Entrance photographs','https://ramseyhouse3d.com/compare/front'],['Kitchen photographs','https://ramseyhouse3d.com/compare/kitchen'],['Rear stair photographs','https://ramseyhouse3d.com/compare/stairs'],
   ['Bedroom photographs discussed in the 1998 interview, p. 143','https://juror13lw.com/wp-content/uploads/2018/08/1998-june-patsy-interview-with-haney-and-demuth-transcript.pdf#page=143'],
   ['John Ramsey’s window description, June 1998, p. 90','https://shakedowntitle.com/wp-content/uploads/2016/05/1998-june-john-interview-with-smit-and-kane-transcript.pdf#page=90'],
   ['CBS News, the basement window and suitcase','https://www.cbsnews.com/news/jonbenet-ramsey-case-colorado-ransom-note-evidence-48-hours/'],
   ['Christmas items in the breakfast room, p. 211','https://juror13lw.com/wp-content/uploads/2018/08/1998-june-patsy-interview-with-haney-and-demuth-transcript.pdf#page=211'],
   ['Officer Rick French’s field report, December 26, 1996','https://crimetimelines.com/wp-content/uploads/1996-12-26-Police-Suplemental-Report-French.pdf#page=1']
  ],
  stops:[
   ['cellar','Wine cellar','Where JonBenét was found','On December 26, John Ramsey opened the door to this basement storage room and found his six-year-old daughter, JonBenét. The marker identifies the room where she was found. It does not establish where she died.',[-7.05,B+1.38,-2.52],2],
   ['spiral','Ransom note','Back spiral staircase','Patsy Ramsey told police she found a note as she came down the stairs. John Ramsey told Officer Rick French it had been on the bottom step of the spiral staircase. French saw the three handwritten pages on the floor near the kitchen. The pages on the step illustrate the reported discovery.',[4.16,.15,-13.05],11],
   ['breakfast','Pineapple bowl','Breakfast table','Investigators asked Patsy Ramsey about photographs of a bowl of pineapple and a spoon on this breakfast table. The bowl was in the smaller room beside the kitchen. The photographs alone cannot establish who prepared or ate the fruit.',[-3.91,.965,-9.26],1],
   ['study','John’s study','Off the back hall','The published plan identifies this room as John Ramsey’s study. From its doorway you can look down the same back hall that leads to the spiral staircase. The desk and papers illustrate the room’s use.',[-1.56,.91,-17.21],0],
   ['bedroom','JonBenét’s bedroom','Upstairs by the spiral stairs','JonBenét’s bedroom opened off the shared laundry area near the rear stairs. In a police interview, Patsy described a photograph showing two twin beds, and a detective pointed out clothing on a trunk. The objects here illustrate those descriptions.',[-1.35,1.07,-14.88],7],
   ['train','Broken window','Basement train room','John Ramsey described a broken pane in the center window and a suitcase below it. He said he had broken a window earlier to get into the house. The condition of the glass alone cannot establish whether anyone used this opening that night.',[-4.284,-.453,-12.61],8]
  ]
 },
 borden:{
  title:'The Borden House',city:'Fall River, Massachusetts',month:'August 1892',date:'August 4, 1892',
  floors:['Main floor','Upstairs'],height:3.05,north:-Math.PI/2,
  stair:{l:.7,r:1.94,start:-.86,end:-3.55},bounds:['-6.54 -14.8 9 16.16','-6.54 -10.1 9 10.91'],
  rooms:[
    [-1.28,-4.9,1.94,0,0,'Front hall'],[-6.06,-4.9,-1.28,0,0,'Parlor'],
    [-2.55,-9.4,1.94,-4.9,0,'Sitting room'],[-6.06,-10.67,-2.55,-4.9,0,'Dining room'],
    [-2.55,-14.2,1.94,-9.4,0,'Kitchen'],[-6.06,-12.58,-2.55,-10.67,0,'Back entry'],
    [-1.28,-4.9,1.94,-.68,1,'Upper landing'],[-6.06,-4.9,-1.28,0,1,'Guest room'],
    [-2.55,-9.4,1.94,-4.9,1,'Lizzie’s room'],[-6.06,-9.4,-2.55,-4.9,1,'Emma’s room']
  ],
  views:[
    ['hall','Front hall',-.21,-1.52,0,.09,-.12,-.32,-2.21],
    ['parlor','Parlor',-2.14,-1.35,0,-.984,-.15,-3.67,-2.45],
    ['sofa','Sitting room',.45,-6.71,0,-1.48,-.254,-.31,-7.11],
    ['dining','Dining room',-3.24,-5.9,0,-.43,-.29,-4.27,-7.66],
    ['kitchen','Kitchen',-.91,-10.24,0,.294,-.108,-.26,-11.8],
    ['entry','Back entry',-3.21,-11.58,0,-1.57,-.096,-4.34,-11.56],
    ['landing','Upper landing',.398,-4.113,1,-1.67,-.04,-.316,-2.56],
    ['guest','Guest room',-2.32,-2.1,1,-1.141,-.151,-3.65,-2.28],
    ['lizzie','Lizzie’s room',-.439,-5.76,1,.281,-.137,-.26,-7.09],
    ['emma','Emma’s room',-3.24,-5.966,1,-.596,-.152,-4.33,-7.09]
  ],
  scope:'The downstairs rooms and the front part of the second floor follow published Borden house plans. The front stair turns are simplified. The rear stair, attic, cellar and rear upstairs rooms are outside this tour. Lizzie Borden was acquitted in 1893.',
  sources:[
   ['House plans, The Borden Case, pp. 17–18','https://www.stephenhicks.org/wp-content/uploads/2024/07/WigmoreJH_The-Borden-Case.pdf#page=17'],
   ['Dr. Seabury Bowen’s trial testimony','https://famous-trials.com/lizzieborden/1449-bowentestimony'],
   ['Bridget Sullivan’s trial testimony','https://famous-trials.com/lizzieborden/1460-sullivantestimony'],
   ['Borden case chronology, Famous Trials','https://famous-trials.com/lizzieborden/1441-chronology'],
   ['John Morse’s trial testimony','https://famous-trials.com/lizzieborden/1457-morsetestimony']
  ],
  stops:[
    ['sofa','Sitting room sofa','Where Andrew Borden was found','Andrew Borden was found on the sitting room sofa on August 4, 1892. The dining room shares the wall behind it. The room where Abby was found was up the front stairs, beyond the hall.',[-1.97,.91,-6.97],3],
    ['guest','Upstairs guest room','Where Abby Borden was found','Abby Borden was found on the floor beside the bed in the upstairs guest room. Dr. Seabury Bowen testified that he saw her in the space between the bureau and the bed. The marker shows the area beside the bed.',[-5.196,.778,-3.508],1],
    ['dining','Dining table','Bridget Sullivan’s account','Bridget Sullivan testified that Lizzie brought an ironing board from the kitchen and set it on this table. Her account helps place the two women in the rooms beside the sitting room that morning.',[-4.43,.84,-7.97],2],
    ['landing','Front staircase','View from the upper landing','The front stair rises from the entry to the guest room where Abby was found. The house also had a separate rear stair near the kitchen. Those two routes served different parts of the second floor.',[-1.26,1.36,-3.98],0]
  ]
 },
 moore:{
  title:'The Moore House',city:'Villisca, Iowa',month:'June 1912',date:'June 10, 1912',
  floors:['Main floor','Upstairs'],height:2.81,north:0,
  stair:{l:-2.11,r:-1.05,start:-2.55,end:-5.33},bounds:['-6.11 -6.97 10.17 9.48','-6.16 -6.97 5.64 9.29'],
  rooms:[
    [-1.05,-4.55,3.56,0,0,'Kitchen'],[-1.05,-6.5,1.27,-4.55,0,'Pantry'],
    [-5.68,-2.55,-1.05,1.78,0,'Parlor'],[-5.68,-6.5,-2.11,-2.55,0,'Guest room'],
    [-5.68,-6.5,-1.05,-2.55,1,'Parents’ room'],[-5.68,-2.55,-1.05,1.78,1,'Children’s room']
  ],
  views:[
    ['kitchen','Kitchen',.179,-1.165,0,.676,-.225,1.245,-2.33],
    ['pantry','Pantry',-.34,-5.274,0,.86,-.112,.066,-5.511],
    ['parlor','Parlor',-2.16,-1.169,0,2.598,-.193,-3.37,-.36],
    ['guest','Guest room',-3.101,-3.396,0,-.667,-.153,-3.896,-4.46],
    ['parents','Parents’ room',-2.86,-5.628,1,-1.977,-.189,-3.81,-4.497],
    ['children','Children’s room',-2.794,-1.98,1,-2.826,-.17,-3.355,-.39]
  ],
  scope:'The main rooms follow the floor plans in the National Register nomination. The stairs are straightened and the porch, roof and closets simplified. The published plan enters the stair from the kitchen; this tour enters it from the parlor. The attic and rear porch are outside this tour.',
  sources:[
    ['National Register nomination and floor plans, pp. 7–8','https://npgallery.nps.gov/GetAsset/3c07fd01-1a5e-4e31-bade-1b6b255402a4/#page=7'],
    ['The Villisca house museum','https://murderhouse.com/the-house-and-murders/history/'],
    ['Smithsonian Magazine, June 2012','https://www.smithsonianmag.com/history/the-ax-murderer-who-got-away-117037374/'],
    ['The Villisca Historical Society','https://villiscahistory.wordpress.com/2017/04/03/the-odyssey-of-the-axe/']
  ],
  stops:[
   ['parlor','Parlor doorway','Two ways in from the porch','The porch opened separately into the kitchen and parlor. From the parlor, one doorway leads to the downstairs bedroom. A narrow stair between the kitchen and that bedroom rises to the family bedrooms.',[-1.063,1.36,.712],0],
   ['guest','Downstairs bedroom','Where the Stillinger sisters stayed','Ina and Lena Stillinger stayed with the Moore family after a church program on June 9. The sisters slept in the downstairs room beside the parlor. The four Moore children slept one floor above.',[-4.39,1.14,-5.18],2],
   ['parents','Head of the stairs','Josiah and Sara Moore’s room','The stairs ended inside one of the two upstairs bedrooms, shown here as Josiah and Sara Moore’s. Anyone using this stair to reach the children’s room passed through the parents’ room. The floor plan shows no separate upstairs hallway.',[-4.451,1.13,-4.81],0],
   ['children','Front bedroom','The Moore children’s room','The four Moore children slept here, through a door from their parents’ room. The night before the family and their two guests were found, the children and the Stillinger sisters had participated in a church program.',[-4.45,1.04,.66],2]
  ]
 },
 fox:{
  title:'Fox Hollow Farm',city:'Westfield, Indiana',month:'June 1996',date:'June 24, 1996',
  floors:['Main floor','Lower level'],height:-3.33,north:0,
  stair:{l:1.18,r:2.66,start:-6.95,end:-2.64},bounds:['-8.25 -12.93 11.56 14.72','-9.87 -19.64 16.38 18.05'],
  rooms:[
    [-2.25,-8.77,2.66,0,0,'Front hall'],[-7.52,-6.09,-2.25,0,0,'Library'],
    [-7.52,-12.25,-2.25,-6.09,0,'Kitchen'],
    [-2.25,-6.95,2.66,-1.26,1,'Lower landing'],
    [-9.35,-16.28,3.26,-6.95,1,'Indoor pool'],[3.26,-16.28,6,-6.95,1,'Pool bar'],
    [-9.35,-19.07,6,-16.28,1,'Rear patio']
  ],
  views:[
    ['hall','Front hall',-.165,-1.216,0,.07,-.093,-.45,-3.276],
    ['library','Library',-3.12,-2.321,0,-1.096,-.126,-4.873,-3.1],
    ['kitchen','Kitchen',-3.169,-7.793,0,-.662,-.174,-4.934,-9.193],
    ['landing','Lower landing',.263,-2.098,1,-.15,-.103,-.617,-4.31],
    ['pool','Indoor pool',2.573,-7.933,1,-.93,-.131,-3.172,-11.63],
    ['bar','Pool bar',3.39,-11.686,1,1.266,.038,4.596,-11.452],
    ['patio','Rear patio',-.742,-17.356,1,-.158,-.037,-1.565,-17.661]
  ],
  scope:'Photos and interviews describe the library, pool, bar and patio. The room sizes, stair position, connections and furnishings are estimates. Investigators searched the wooded grounds in June 1996. In 2023 a team including the University of Indianapolis identified Allen Livingston as one of the men whose remains were recovered here. The property is private.',
  sources:[
   ['Encyclopedia of Indianapolis, Herbert Baumeister','https://indyencyclopedia.org/herbert-baumeister/'],
   ['ABC News Australia, the Fox Hollow Farm property','https://www.abc.net.au/news/2024-06-16/herbert-baumeister-fox-hollow-farm/103929016'],
   ['ABC News, Mark Goodyear’s account','https://www.goodmorningamerica.com/news/story/new-dna-technology-witness-revelations-expose-dark-secrets-116764845'],
   ['WCPO, the June 1996 search and investigation','https://www.wcpo.com/news/crime/herb-baumeisters-killing-field-the-monumental-task-of-identifying-victims-of-an-indiana-serial-killer'],
   ['University of Indianapolis, Allen Livingston’s identification','https://news.uindy.edu/2023/11/08/university-of-indianapolis-faculty-staff-featured-in-local-national-news-in-october/'],
   ['America’s Crime Lab, descriptions of the house and patio','https://www.iheart.com/podcast/1119-americas-crime-lab-63028149/episode/the-disappeared-part-1-290926001/']
  ],
  stops:[
   ['library','Wood-paneled library','Herb Baumeister’s home','Herb Baumeister lived here with his family. Accounts describe two libraries, stained glass and a large kitchen. This paneled room represents one library and shows the difference in scale between the family rooms and the pool level.',[-6.814,1.79,-4.37],1],
   ['pool','Indoor pool','Below the main floor','Descriptions of the house place an indoor pool and a bar in the basement, with doors leading out to a back patio. This view shows how a visitor could move between those spaces without going upstairs.',[-2.33,.062,-11.295],5],
   ['bar','Poolside bar','A visitor’s account','Mark Goodyear remembered mannequins near the pool and behind the bar. This stop shows his reported vantage point from the deck. The number and arrangement of the figures are illustrative.',[4.562,1.26,-12.07],2],
   ['patio','View of the woods','The search of the grounds','On June 24, 1996, Baumeister’s wife showed investigators the wooded area behind the house. They recovered human remains on the grounds. The view points toward the search area in general, without marking a particular recovery site.',[-3.164,1.3,-25.19],3]
  ]
 },
 ...landmarks
}
// Keep the cover gallery and the in-tour picker in the same order.
export const propertyIds=[...new Set(['ramsey','fox',...Object.keys(cases)])].filter(id=>Object.hasOwn(cases,id))
// Each tour has its own page under the gallery, so a shared link shows that house.
export const gallery=new URL('./',import.meta.url).href
export const address=id=>gallery+id+'/'
// Hosts and chat apps may drop the last slash or add a query.
const selection=propertyIds.find(id=>globalThis.location?.href.replace(/[?#]|$/,'/').startsWith(address(id)))
export const hasTour=Boolean(selection)
export const key=selection||'ramsey'
export const site=cases[key],ramsey=key==='ramsey',stair=site.stair||{l:50,r:51,start:49,end:50}
export const direction=Math.sign(stair.end-stair.start)
export const roads=ramsey?boulder:[[-7,.01,4.5,15,0,'Front walk'],...site.rooms]
export const downhill=site.height<0
export const alongStair=z=>(z-stair.start)/(stair.end-stair.start)
export const winding={x:4.822,z:-13.053}
export const spiralAngle=(x,z)=>(Math.atan2(winding.z-z,winding.x-x)+2*Math.PI)%(2*Math.PI)
export const whichFloor=p=>p.f===2?Number(alongStair(p.z)>.5):p.f===4?(alongStair(p.z)>.5?0:3):p.f===5?(spiralAngle(p.x,p.z)>Math.PI?3:0):p.f
export const inFlight=f=>f===2||f===4||f===5
