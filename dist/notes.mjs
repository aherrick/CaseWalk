import {site} from './cases.mjs'
import {views} from './nav.mjs'

// The view that stands for a place. Its note comes from a stop there, or from the
// record's room notes, which place no one and no object in a room without a source.
export const roomView=name=>views.find(v=>v[1]===name||v[0]===site.also?.[name])
export function noteFor(id){
 const stop=site.stops.find(v=>v[0]===id)
 if(stop)return stop
 const pair=site.notes[id]
 if(!pair)return null
 return [id,id==='front'?site.title:views.find(v=>v[0]===id)[1],'',pair[1],null,pair[0]]
}

