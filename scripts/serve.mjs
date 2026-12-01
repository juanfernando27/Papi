import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(fileURLToPath(new URL('../',import.meta.url)));
const types={'.html':'text/html; charset=utf-8','.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg','.svg':'image/svg+xml'};
createServer(async(req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(p==='/')p='/index.html';if(p!='/index.html'&&!p.startsWith('/assets/')){res.writeHead(404);return res.end('No encontrado');}const target=path.resolve(root,'.'+p);if(!target.startsWith(root+path.sep))throw Error();const data=await readFile(target);res.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(data);}catch{res.writeHead(404);res.end('No encontrado');}}).listen(4174,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:4174'));
