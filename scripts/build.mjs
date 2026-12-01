import { mkdir, cp, copyFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
await mkdir(new URL('dist/', root), { recursive:true });
await copyFile(new URL('index.html', root), new URL('dist/index.html', root));
await cp(new URL('assets/', root), new URL('dist/assets/', root), { recursive:true });
console.log('Homenaje listo en dist/.');
