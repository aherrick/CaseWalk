// Draw the picture that appears when someone shares a link. The landing page
// shows a floor plan and each tour its cover, styled like gallery/home.css.
import {mkdirSync,readFileSync} from 'node:fs'
import sharp from 'sharp'
import {cases,propertyIds} from '../dist/cases.mjs'
import {plans} from '../dist/gallery/plans.mjs'
const mark=readFileSync('dist/mark.svg','utf8').replace(/width="\d+" height="\d+"/,'x="58" y="44" width="72" height="72"')
const drawing=content=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<style>
 text{font-family:"Segoe UI",Arial,sans-serif;font-size:32px;fill:#fcf8ef}
 .logo,.title{font-family:Georgia,"Times New Roman",serif;font-size:88px;letter-spacing:-2.6px}
 .logo{font-size:50px;letter-spacing:-2.4px}
 .date{font-size:26px;font-weight:600;letter-spacing:4px;fill:#f3cf96}
 .label{font-size:24px;text-anchor:end}
</style>
${content}${mark}<text class="logo" x="144" y="97">CaseWalk</text></svg>`)
const size=['nine','ten','eleven','twelve'][propertyIds.length-9]
const save=(image,name)=>image.jpeg({quality:82,mozjpeg:true}).toFile('dist/share/'+name+'.jpg')

function tour(id){
 const {title,city,month}=cases[id]
 return save(sharp('dist/gallery/'+id+'-1200.webp').resize(1200,630).composite([{input:drawing(`
<linearGradient id="below" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#050a10" stop-opacity=".94"/><stop offset=".3" stop-color="#050a10" stop-opacity=".5"/><stop offset=".56" stop-color="#050a10" stop-opacity="0"/></linearGradient>
<radialGradient id="corner" cx=".12" cy=".08" r=".38"><stop stop-color="#050a10" stop-opacity=".7"/><stop offset="1" stop-color="#050a10" stop-opacity="0"/></radialGradient>
<rect width="1200" height="630" fill="url(#below)"/><rect width="1200" height="630" fill="url(#corner)"/>
<path d="M64 431h36" stroke="#f3cf96" stroke-width="2"/><text class="date" x="116" y="440">${month.toUpperCase()}</text>
<text class="title" x="60" y="528">${title}</text>
<path transform="translate(59 552)scale(1.5)" fill="none" stroke="#f3cf96" stroke-width="1.7" d="M19 10c0 5-7 11.1-7 11.1S5 15 5 10a7 7 0 1 1 14 0Zm-4.45-.2a2.55 2.55 0 1 1-5.1 0 2.55 2.55 0 1 1 5.1 0Z"/>
<text x="102" y="580">${city}</text>
<text class="label" x="1136" y="580">AI illustration</text>`)}]),id)
}

function landing(id,room){
 const {rooms,walls,furniture,steps,walk}=plans[id]
 const inside=([x,y],[,X,Y,w,h])=>x>=X&&x<=X+w&&y>=Y&&y<=Y+h
 const line=([x,y,X,Y])=>`M${x} ${y}L${X} ${Y}`
 // The walk leads from the headline through the front door and stops partway,
 // with the rooms behind it lit.
 const last=walk.findLastIndex(p=>inside(p,rooms.find(r=>r[0]===room))),trail=walk.slice(1,last+1)
 const passed=trail.slice(1).flatMap(([X,Y],i)=>Array.from({length:20},(_,k)=>trail[i].map((v,j)=>v+([X,Y][j]-v)*k/20)))
 return save(sharp(drawing(`
<rect width="1200" height="630" fill="#0e1318"/>
<g transform="translate(300 75)scale(.8)" fill="none" stroke-linecap="square">
<g fill="#f3cf96">${rooms.map(r=>`<rect x="${r[1]}" y="${r[2]}" width="${r[3]}" height="${r[4]}" fill-opacity="${r[0]===room?.34:passed.some(p=>rooms.some(part=>part[0]===r[0]&&inside(p,part)))?.16:0}"/>`).join('')}</g>
<path stroke="#86b1de" stroke-width="3" opacity=".42" d="${furniture.map(([x,y,w,h])=>`M${x} ${y}h${w}v${h}h${-w}z`).concat(steps.map(line)).join('')}"/>
<path stroke="#86b1de" stroke-width="6.5" d="${walls.map(line).join('')}"/>
<path stroke="#f3cf96" stroke-width="6.5" stroke-linecap="round" stroke-dasharray=".1 15.5" d="M${trail.map(p=>p.join(' ')).join('L')}"/>
<g fill="#f3cf96" transform="translate(${trail.at(-1).join(' ')})"><circle r="33" opacity=".3"/><circle r="15"/></g>
</g>
<text class="title" x="60" y="404">Step inside</text><text class="title" x="60" y="492">${size} historic</text><text class="title" x="60" y="580">homes</text>`)),'casewalk')
}

mkdirSync('dist/share',{recursive:true})
await Promise.all([landing('ramsey','Breakfast room'),...propertyIds.map(tour)])
