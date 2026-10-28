import {cp,mkdir,readFile,rm,stat,writeFile,readdir} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const dist=resolve(root,'dist');
const html=await readFile(resolve(root,'index.html'),'utf8');
let outputHtml=html;
if(html.includes('SELECTED DIRECTION / SIGNAL')||html.includes('DESIGN STUDY ↗'))throw new Error('Prototype controls must not be published.');
for(const match of html.matchAll(/(?:href|src)="(assets\/[^"?#]+)(?:[?#][^"]*)?"/g)){
 if(!(await stat(resolve(root,match[1]))).isFile())throw new Error(`Missing asset: ${match[1]}`);
 const hash=createHash('sha256').update(await readFile(resolve(root,match[1]))).digest('hex').slice(0,12);
 outputHtml=outputHtml.replace(match[0],match[0].replace(/assets\/[^"?#]+(?:[?#][^"]*)?/,`${match[1]}?v=${hash}`));
}
for(const entry of await readdir(resolve(root,'assets'))){
 if(entry.endsWith('.js'))execFileSync(process.execPath,['--check',resolve(root,'assets',entry)],{stdio:'inherit'});
}
await rm(dist,{recursive:true,force:true});
await mkdir(dist,{recursive:true});
await cp(resolve(root,'public'),dist,{recursive:true});
await cp(resolve(root,'assets'),resolve(dist,'assets'),{recursive:true});
await writeFile(resolve(dist,'index.html'),outputHtml);
await cp(resolve(root,'CNAME'),resolve(dist,'CNAME'));
await writeFile(resolve(dist,'.nojekyll'),'');
console.log('Built Signal portfolio into dist/ with verified scripts, assets and custom domain.');
