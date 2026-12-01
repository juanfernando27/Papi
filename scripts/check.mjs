import { readFile } from 'node:fs/promises';
import { Script } from 'node:vm';
const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(match[1]);
for(const id of ['inicio','aura','historia','esencia','familia']) if(!html.includes(`id="${id}"`))throw Error(`Falta ${id}`);
if(html.includes('49 años')||html.includes('2025'))throw Error('Contenido del cumpleaños anterior');
console.log('JavaScript y secciones del homenaje verificados.');
