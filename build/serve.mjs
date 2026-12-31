// Local preview of dist/. Python's http.server takes its file types from the
// Windows registry, which can label .mjs as text/plain. Browsers refuse to run
// those as modules, so the types are set here instead.
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
const types={'.html':'text/html; charset=utf-8','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.ico':'image/x-icon'}
const port=Number(process.env.PORT)||8080
createServer(async(req,res)=>{
 try{
  // URL parsing resolves ../ segments, so a request cannot leave dist/.
  let {pathname}=new URL(req.url,'http://localhost')
  if(!extname(pathname))pathname=pathname.replace(/\/?$/,'/index.html')
  const body=await readFile(new URL('../dist'+pathname,import.meta.url))
  res.writeHead(200,{'content-type':types[extname(pathname)]||'application/octet-stream'}).end(body)
 }catch{
  res.writeHead(404).end('Not found')
 }
}).listen(port,'127.0.0.1',()=>console.log('CaseWalk: http://127.0.0.1:'+port+'/'))
