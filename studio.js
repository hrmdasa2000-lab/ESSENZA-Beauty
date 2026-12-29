let stopScene=()=>{};
function startScene(){
 const canvas=$('canvas'),gl=canvas.getContext('webgl',{antialias:true,alpha:true});
 const fallback=()=>{canvas.replaceWith(Object.assign(document.createElement('img'),{src:'img/402.jpg'}));$('#controls').textContent=t('3D preview requires WebGL|پیش‌نمایش سه‌بعدی به WebGL نیاز دارد')};
 if(!gl)return fallback();
 const prog=gl.createProgram();
 function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(prog,s)}
 try{
 shader(gl.VERTEX_SHADER,'attribute vec2 pos;varying vec2 uv;void main(){uv=pos;gl_Position=vec4(pos,0.,1.);}');
 shader(gl.FRAGMENT_SHADER,`precision highp float;
 varying vec2 uv;uniform float angle,lift,kind;uniform vec3 tint;
 vec2 item(vec3 p){
 float r=length(p.xz);float a=atan(p.x,p.z);
 if(kind<.5){
 float d=length(vec3(p.x,(p.y+.18)*.83,p.z*1.35))-.59+.009*cos(a*32.);
 d=max(d,-p.y-.80);float lid=max(r-.22,abs(p.y-.68-.32*lift)-.16);
 float stem=max(r-.10,abs(p.y-.52)-.13);
 float label=max(max(abs(p.x)-.30,abs(p.y+.17)-.155),abs(p.z-.436)-.018);
 if(label<min(d,min(stem,lid)))return vec2(label,3.);
 return d<min(stem,lid)?vec2(d,1.):vec2(min(stem,lid),2.);}
 float base=max(r-.31,abs(p.y+.4)-.46);
 float tube=max(r-.26,abs(p.y-.14)-.23);
 float stick=max(max(r-.214,p.y-.46-.46*lift+.55*p.x),.28-p.y);
 if(stick<min(base,tube))return vec2(stick,1.);
 return base<tube?vec2(base,4.):vec2(tube,2.);
 }
 void main(){
 vec3 ro=vec3(0.,.17,4.);vec3 rd=normalize(vec3(uv*1.27,-4.));
 mat2 rot=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
 ro.xz=rot*ro.xz;rd.xz=rot*rd.xz;
 float dist=0.;vec3 p;vec2 m;
 for(int i=0;i<80;i++){p=ro+rd*dist;m=item(p);if(m.x<.001||dist>7.)break;dist+=m.x*.67;}
 if(dist>7.||m.x>.003){gl_FragColor=vec4(0.);return;}
 vec2 h=vec2(.001,0.);vec3 n=normalize(vec3(item(p+h.xyy).x-item(p-h.xyy).x,item(p+h.yxy).x-item(p-h.yxy).x,item(p+h.yyx).x-item(p-h.yyx).x));
 vec3 l=normalize(vec3(-.6,.9,.7));l.xz=rot*l.xz;
 vec3 refl=reflect(rd,n);refl.xz=vec2(dot(refl.xz,rot[0]),dot(refl.xz,rot[1]));
 float stripe=pow(abs(sin(refl.x*5.+.8)),18.);
 vec3 col=tint;
 if(m.y==2.)col=vec3(.95,.63,.24)*(.4+.64*abs(sin(refl.x*6.)));
 if(m.y==3.)col=(abs(p.x)>.28||abs(p.y+.17)>.135)?vec3(.8,.55,.18):vec3(1.,.945,.84);
 if(m.y==4.)col=vec3(.15,.16,.17);
 col*=.59+.49*max(0.,dot(n,l));
 if(m.y!=3.)col+=.39*stripe+.35*pow(1.-abs(dot(rd,n)),3.)+pow(max(0.,dot(reflect(-l,n),-rd)),48.);
 gl_FragColor=vec4(col,1.);}`);
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error();gl.useProgram(prog)
 }catch{return fallback()}
 let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);let attr=gl.getAttribLocation(prog,'pos');gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
 const loc=n=>gl.getUniformLocation(prog,n),a=loc('angle'),k=loc('kind'),u=loc('lift'),c=loc('tint');
 let yaw=0,kind=0,lift=0,goal=0,color=[1,.53,.46],x=null,raf;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function paint(){cancelAnimationFrame(raf);let y=reduce?0:(innerHeight/2-canvas.getBoundingClientRect().top-canvas.clientHeight/2)/innerHeight;
 lift=reduce?goal:lift+(goal-lift)*.15;gl.uniform1f(a,yaw+y*3.4);gl.uniform1f(k,kind);gl.uniform1f(u,lift);gl.uniform3fv(c,color);gl.drawArrays(gl.TRIANGLES,0,3);if(Math.abs(goal-lift)>.005)raf=requestAnimationFrame(paint)}
 canvas.onpointerdown=v=>{x=v.clientX;canvas.setPointerCapture(v.pointerId)};canvas.onpointermove=v=>{if(x!==null){yaw+=(v.clientX-x)*.018;x=v.clientX;paint()}};canvas.onlostpointercapture=()=>x=null;
 $('#controls').onclick=v=>{const f=v.target.dataset.op;if(!f)return;if(f==='switch'){kind=1-kind;goal=0}else if(f==='open')goal=1-goal;else if(f==='turn')yaw+=.7;else color=f.split(',').map(Number);paint()};
 addEventListener('scroll',paint,{passive:true});stopScene=()=>{removeEventListener('scroll',paint);cancelAnimationFrame(raf);gl.getExtension('WEBGL_lose_context')?.loseContext()};paint()
}
