import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {makePlan} from './harness.mjs';
const port=Number(process.env.PORT || 4176), root=resolve('dist');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};
const server=http.createServer(async(req,res)=>{
  if(req.url==='/api/status'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({modelAvailable:!!process.env.OPENAI_API_KEY,model:process.env.OPENAI_MODEL||'gpt-4o-mini'}));}
  if(req.url==='/api/plan'&&req.method==='POST'){
    try {let raw=''; for await(const chunk of req){raw+=chunk;if(raw.length>8000)throw Error('Request too large.');} const input=JSON.parse(raw); let modelCall;
      if(input.useModel){if(!process.env.OPENAI_API_KEY)throw Error('Model is not configured. Add OPENAI_API_KEY on the server, or use offline demo mode.');
      modelCall=async({brief,template,errors})=>{const response=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Authorization':`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4o-mini',response_format:{type:'json_object'},messages:[{role:'system',content:'You are a motion typography director. Return JSON only: {"scenes":[{"headline":"...","caption":"..."},...]} exactly three scenes. Headlines 2-60 characters, captions 2-100 characters. Use only user-provided facts, make no invented statistics, testimonials or claims. Avoid stereotypes and harmful, deceptive, or impersonating content. Do not infer protected characteristics. The output is text in a stylized motion graphics video, not live footage.'},{role:'user',content:JSON.stringify({brief,template,validation_feedback:errors})}],temperature:0.7})});if(!response.ok)throw Error('Model request failed');let data=await response.json();return JSON.parse(data.choices[0].message.content);};}
      const result=await makePlan({...input,modelCall});res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify(result));
    }catch(e){res.writeHead(400,{'Content-Type':'application/json'});res.end(JSON.stringify({error:e.message}));}return;
  }
  try{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const path=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(path!==root&&!path.startsWith(root+sep))throw Error();const data=await readFile(path);res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});res.end(data);}catch{res.writeHead(404);res.end('Not found');}
});server.listen(port,'0.0.0.0',()=>console.log(`FRAME / SHIFT running at http://localhost:${port}`));
