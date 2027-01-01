export default {
 intro:'Explore the Westfield estate connected to the investigation of the disappearances of men from the Indianapolis area.',
 floors:['Main floor','Lower level'],height:-3.33,north:0,
 stair:{l:1.18,r:2.66,start:-6.95,end:-2.64,turn:[-.86,-1.72]},
 bounds:['-8.25 -12.93 11.56 14.72','-9.87 -19.64 16.38 18.05'],
 rooms:[
  [-2.25,-8.77,2.66,0,0,'Front hall'],[-7.52,-6.09,-2.25,0,0,'Library'],
  [-7.52,-12.25,-2.25,-6.09,0,'Kitchen'],
  [-2.25,-6.95,2.66,-1.26,1,'Lower landing'],
  [-9.35,-16.28,3.26,-6.95,1,'Indoor pool'],[3.26,-16.28,6,-6.95,1,'Pool bar'],
  [-9.35,-19.07,6,-16.28,1,'Rear patio']
 ],
 views:[
  ['hall','Front hall',-.165,-1.216,0,.07,-.093,-.45,-3.276,'Hall'],
  ['library','Library',-3.12,-2.321,0,-1.096,-.126,-4.873,-3.1],
  ['kitchen','Kitchen',-3.169,-7.793,0,-.662,-.174,-4.934,-9.193],
  ['landing','Lower landing',.263,-2.098,1,-.15,-.103,-.617,-4.31,'Landing'],
  ['pool','Indoor pool',2.573,-7.933,1,-.93,-.131,-3.172,-11.63,'Pool'],
  ['bar','Pool bar',3.39,-11.686,1,1.266,.038,4.596,-11.452,'Bar'],
  ['patio','Rear patio',-.742,-17.356,1,-.158,-.037,-1.565,-17.661,'Patio']
 ],
 also:{Staircase:'landing'},
 marks:['','<rect x="-8.1" y="-14.31" width="10.7" height="5.27" fill="#568a9b" fill-opacity=".26" stroke="#92cfdb"/>'],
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
  ['library','Wood-paneled library','Herb Baumeister’s home','Herb Baumeister and his family bought this estate in November 1991. Accounts describe two libraries, stained glass and a large kitchen. This paneled room represents one library and shows the difference in scale between the family rooms and the pool level.',[-6.814,1.79,-4.37],1,'November 1991','','Reported'],
  ['pool','Indoor pool','While the family was away','Investigators believe that Baumeister brought men home from bars while his family was at a lake house. Six of the first eight victims identified were last seen between late May and early August. The sources do not say what happened in which room.',[-2.33,.062,-11.295],[3,0],'Summers of 1993 and 1994','Several times','Reported'],
  ['bar','Poolside bar','A visitor’s account','Mark Goodyear told investigators that a man who called himself Brian brought him here from a bar in August 1994. He remembered mannequins near the pool and behind the bar. This stop shows his reported vantage point from the deck. The number and arrangement of the figures are illustrative.',[4.562,1.26,-12.07],[3,2],'August 1994','One night','Reported'],
  ['patio','View of the woods','The search of the grounds','While Baumeister was out of town, his wife led investigators into the woods behind the house, where their son had found a skull in 1994. They recovered human remains on the grounds. The view points toward the search area in general, without marking a particular recovery site.',[-3.164,1.3,-25.19],3,'June 24, 1996','','Found here']
 ],
 notes:{
  front:[0,'Investigators looking into the disappearances of men in the Indianapolis area eventually searched this Westfield property. The tour connects descriptions of the house with the wooded grounds behind it.'],
  hall:[1,'The home included large reception rooms above an indoor pool. The stairs here illustrate the change of level. Their exact position in the house has not been established.'],
  kitchen:[1,'Descriptions of Fox Hollow Farm mention a large kitchen and more than one library. These rooms give a sense of the main floor’s scale. The pool and the view toward the search area are downstairs.'],
  landing:[5,'This passage leads from the domestic rooms to the indoor pool. From the pool deck you can reach the patio and look out toward the wooded part of the property. The route is approximate.']
 }
}
