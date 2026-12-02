import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {spawnSync} from 'node:child_process';
import {makePlan,guardBrief} from './harness.mjs';
import {codexSceneCode} from './codex.mjs';
import {generateVoice} from './voice.mjs';
const port=Number(process.env.PORT || 4176), root=resolve('dist');
const codexAvailable=spawnSync('codex',['--version'],{stdio:'ignore'}).status===0;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};
const server=http.createServer(async(req,res)=>{
  if(req.url==='/api/status'){res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});return res.end(JSON.stringify({codexAvailable,voiceAvailable:!!process.env.ELEVENLABS_API_KEY}));}
  if((req.url==='/api/plan'||req.url==='/api/voice')&&req.method==='POST'){
    try {const origin=req.headers.origin;if(origin && origin!==`http://localhost:${port}` && origin!==`http://127.0.0.1:${port}`)throw Error('Cross-origin requests are not allowed.');let raw=''; for await(const chunk of req){raw+=chunk;if(raw.length>8000)throw Error('Request too large.');} const input=JSON.parse(raw);
      if(req.url==='/api/voice'){if(!process.env.ELEVENLABS_API_KEY)throw Error('ElevenLabs is not configured. Set ELEVENLABS_API_KEY on the server.');const violation=guardBrief(input.text);if(violation)throw Error(violation);const audio=await generateVoice(input.text);res.writeHead(200,{'Content-Type':'audio/mpeg','Cache-Control':'no-store'});return res.end(audio)}
      if(input.useCodex&&!codexAvailable)throw Error('Codex CLI is unavailable. Install and sign in to Codex first.');
      const result=await makePlan({...input,modelCall:input.useCodex?codexSceneCode:undefined});res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(result));
    }catch(e){res.writeHead(400,{'Content-Type':'application/json'});res.end(JSON.stringify({error:e.message}));}return;
  }
  try{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const path=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(path!==root&&!path.startsWith(root+sep))throw Error();const data=await readFile(path);res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});res.end(data);}catch{res.writeHead(404);res.end('Not found');}
});server.listen(port,'127.0.0.1',()=>console.log(`FRAME / SHIFT running at http://localhost:${port}`));
