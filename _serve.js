// node _serve.js  (Node 24+). Keep the score database outside the document root.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const scores=require('./_scores.cjs');
const root=__dirname,port=Number(process.env.PORT||8771),host=process.env.HOST||'127.0.0.1';
const mime={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',json:'application/json',svg:'image/svg+xml',png:'image/png',gif:'image/gif',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',avif:'image/avif',ico:'image/x-icon',mp4:'video/mp4',vtt:'text/vtt; charset=utf-8',webm:'video/webm',mp3:'audio/mpeg',wav:'audio/wav',ogg:'audio/ogg',m4a:'audio/mp4',woff2:'font/woff2',woff:'font/woff',ttf:'font/ttf',wasm:'application/wasm',pdf:'application/pdf',zip:'application/zip',txt:'text/plain',data:'application/octet-stream'};
http.createServer(async(req,res)=>{
  const fail=code=>{if(!res.headersSent)res.writeHead(code);res.end()};
  try{
    const url=new URL(req.url,'http://localhost');
    if(url.pathname.startsWith('/api/'))return await scores(req,res,url);
    if(!['GET','HEAD'].includes(req.method))return fail(405);
    let name=decodeURIComponent(url.pathname);
    if(name.endsWith('/'))name+='index.html';
    const type=mime[path.extname(name).slice(1).toLowerCase()];
    if(!type||name.startsWith('/_')||name.split('/').some(n=>n.startsWith('.'))||/[\\:\0]/.test(name))return fail(404);
    const file=await fs.promises.realpath(path.join(root,name));
    if(!file.startsWith(root+path.sep))return fail(403);
    const info=await fs.promises.stat(file);
    if(!info.isFile())return fail(404);
    const size=info.size;
    res.setHeader('Content-Type',type);res.setHeader('Accept-Ranges','bytes');
    res.setHeader('Cache-Control','no-cache');
    let start=0,end=size-1;
    const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
    if(range){
      start=+range[1];end=range[2]?Math.min(+range[2],end):end;
      if(start>end){res.setHeader('Content-Range','bytes */'+size);return fail(416)}
      res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size);
    }
    res.writeHead(range?206:200,{'Content-Length':end-start+1});
    if(req.method==='HEAD'||size===0)return res.end();
    const stream=fs.createReadStream(file,{start,end});
    res.on('close',()=>stream.destroy());
    stream.on('error',()=>fail(500)).pipe(res);
  }catch(e){fail(e.code==='ENOENT'?404:400)}
}).listen(port,host,()=>console.log('http://'+host+':'+port+'/atelier/index.html?rev=25#projects'));
