const fs=require('fs'),path=require('path');
(async()=>{
 const tab=await(await fetch('http://127.0.0.1:9331/json/new?about:blank',{method:'PUT'})).json();
 const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(resolve=>ws.onopen=resolve);
 let seq=0;const waiting=new Map();
 ws.onmessage=event=>{const msg=JSON.parse(event.data);if(msg.id){const pending=waiting.get(msg.id);if(msg.error)pending.reject(new Error(msg.error.message));else pending.resolve(msg.result);waiting.delete(msg.id);}};
 const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;waiting.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
 await call('Emulation.setDeviceMetricsOverride',{width:2400,height:1500,deviceScaleFactor:1,mobile:false});
 for(const file of fs.readdirSync(__dirname).filter(file=>/^\d.*\.html$/.test(file))){
  await call('Page.navigate',{url:'file:///'+path.join(__dirname,file).replaceAll('\\','/')});
  await call('Runtime.evaluate',{expression:'new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))',awaitPromise:true});
  const layout=await call('Runtime.evaluate',{expression:`JSON.stringify({height:Math.max(document.body.scrollHeight,1420),options:[...document.querySelectorAll('.option')].map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}})})`,returnByValue:true});
  const dims=JSON.parse(layout.result.value),stem=file.replace('.html','');
  const full=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:2400,height:dims.height,scale:1}});
  fs.writeFileSync(path.join(__dirname,stem+'.png'),Buffer.from(full.data,'base64'));
  for(const [i,clip]of dims.options.entries()){
   const image=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{...clip,scale:1}});
   fs.writeFileSync(path.join(__dirname,stem+'-'+ 'ABC'[i]+'.png'),Buffer.from(image.data,'base64'));
  }
  console.log(stem+' — A / B / C rendered');
 }
 await call('Browser.close');ws.close();
})().catch(error=>{console.error(error);process.exit(1)});
