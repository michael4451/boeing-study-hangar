// Small local server for testing. Run: node tools/serve.js, then open http://localhost:8123/study/
// It serves under /study/ because GitHub Pages also serves projects from a sub-folder.
const http=require('http'),fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..'),T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webmanifest':'application/manifest+json'};
http.createServer((q,s)=>{let u=decodeURIComponent(new URL(q.url,'http://x').pathname);if(!u.startsWith('/study/')){s.writeHead(302,{Location:'/study/'});return s.end();}
  const f=path.join(root,u.slice(7)||'index.html');if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end('Not found');}
  s.writeHead(200,{'Content-Type':T[path.extname(f)]||'text/plain','Cache-Control':'no-store'});fs.createReadStream(f).pipe(s);}).listen(8123,'127.0.0.1');
