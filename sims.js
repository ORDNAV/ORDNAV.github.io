/* ============================================================
   Gerónimo Ordóñez Navarro · live simulations.
   Three models integrated in the browser, no libraries:
     1. Izhikevich spiking network (hero)
     2. Morris-Lecar neuron, phase plane
     3. Time-dependent Schrodinger equation, Crank-Nicolson
   The numerical cores (SIM.*) have no DOM access so they can be
   run and checked headless. No em dashes anywhere.
   ============================================================ */
var SIM=(function(){
  function rng(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

  /* ---- 1. Izhikevich (2003) network: Ne excitatory + Ni inhibitory ---- */
  function Izh(Ne,Ni,seed){
    const N=Ne+Ni,R=rng(seed||7);
    const a=new Float32Array(N),b=new Float32Array(N),c=new Float32Array(N),d=new Float32Array(N);
    const v=new Float32Array(N),u=new Float32Array(N),I=new Float32Array(N);
    const S=new Float32Array(N*N); /* S[j*N+i]: weight from j to i */
    for(let i=0;i<N;i++){
      const r=R();
      if(i<Ne){a[i]=.02;b[i]=.2;c[i]=-65+15*r*r;d[i]=8-6*r*r}
      else{a[i]=.02+.08*r;b[i]=.25-.05*r;c[i]=-65;d[i]=2}
      v[i]=-65;u[i]=b[i]*v[i];
    }
    for(let j=0;j<N;j++)for(let i=0;i<N;i++)S[j*N+i]=j<Ne?.5*R():-R();
    let spare=null;
    function gauss(){if(spare!==null){const s=spare;spare=null;return s}let x,y,r;do{x=2*R()-1;y=2*R()-1;r=x*x+y*y}while(r>=1||r===0);const m=Math.sqrt(-2*Math.log(r)/r);spare=y*m;return x*m}
    const fired=new Int32Array(N);
    const o={N,Ne,Ni,v,u,fired,nf:0,t:0,noise:1,kick:0,
      step(){ /* advances 1 ms; fired[0..nf) holds the neurons that spiked */
        const kE=5*o.noise,kI=2*o.noise;
        for(let i=0;i<N;i++)I[i]=(i<Ne?kE:kI)*gauss();
        if(o.kick>0){for(let i=0;i<Ne;i++)I[i]+=o.kick;o.kick=0}
        let nf=0;
        for(let i=0;i<N;i++)if(v[i]>=30){fired[nf++]=i;v[i]=c[i];u[i]+=d[i]}
        for(let k=0;k<nf;k++){const off=fired[k]*N;for(let i=0;i<N;i++)I[i]+=S[off+i]}
        for(let i=0;i<N;i++){
          let vi=v[i];const ui=u[i],Ii=I[i];
          vi+=.5*(.04*vi*vi+5*vi+140-ui+Ii);
          vi+=.5*(.04*vi*vi+5*vi+140-ui+Ii);
          if(vi>30)vi=30;
          v[i]=vi;u[i]=ui+a[i]*(b[i]*vi-ui);
        }
        o.nf=nf;o.t++;return nf;
      }};
    return o;
  }

  /* ---- 2. Morris-Lecar neuron (Hopf parameter set), RK4 ---- */
  const MLP={C:20,gCa:4.4,gK:8,gL:2,VCa:120,VK:-84,VL:-60,V1:-1.2,V2:18,V3:2,V4:30,phi:.04};
  function mInf(V){return .5*(1+Math.tanh((V-MLP.V1)/MLP.V2))}
  function wInf(V){return .5*(1+Math.tanh((V-MLP.V3)/MLP.V4))}
  function mlF(V,w,I,out){
    const p=MLP;
    out[0]=(I-p.gCa*mInf(V)*(V-p.VCa)-p.gK*w*(V-p.VK)-p.gL*(V-p.VL))/p.C;
    out[1]=p.phi*(wInf(V)-w)*Math.cosh((V-p.V3)/(2*p.V4));
  }
  function ML(){
    const k1=[0,0],k2=[0,0],k3=[0,0],k4=[0,0];
    const o={V:-60,w:.015,I:100,t:0,
      step(dt){
        const V=o.V,w=o.w,I=o.I;
        mlF(V,w,I,k1);mlF(V+.5*dt*k1[0],w+.5*dt*k1[1],I,k2);
        mlF(V+.5*dt*k2[0],w+.5*dt*k2[1],I,k3);mlF(V+dt*k3[0],w+dt*k3[1],I,k4);
        o.V=V+dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]);
        o.w=w+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]);
        o.t+=dt;
      },
      vNull(V){const p=MLP;return(o.I-p.gCa*mInf(V)*(V-p.VCa)-p.gL*(V-p.VL))/(p.gK*(V-p.VK))},
      wNull:wInf};
    return o;
  }

  /* ---- 3. TDSE in 1D (hbar = m = 1), Crank-Nicolson, complex Thomas solve ---- */
  function TDSE(N){
    const L=200,dx=L/N,dt=.2;
    const re=new Float64Array(N),im=new Float64Array(N),V=new Float64Array(N);
    const br=new Float64Array(N),bi=new Float64Array(N),cr=new Float64Array(N),ci=new Float64Array(N);
    const o={N,L,dx,dt,re,im,V,t:0,V0:.6,k0:1,x0:55,sig:9,bc:100,bw:4,
      reset(){
        let nrm=0;
        for(let j=0;j<N;j++){const x=j*dx,g=Math.exp(-(x-o.x0)*(x-o.x0)/(4*o.sig*o.sig));
          re[j]=g*Math.cos(o.k0*x);im[j]=g*Math.sin(o.k0*x);nrm+=(re[j]*re[j]+im[j]*im[j])*dx;
          V[j]=Math.abs(x-o.bc)<=o.bw/2?o.V0:0}
        const s=1/Math.sqrt(nrm);for(let j=0;j<N;j++){re[j]*=s;im[j]*=s}
        re[0]=im[0]=re[N-1]=im[N-1]=0;o.t=0;
      },
      step(){
        /* (1 + i dt/2 H) psi_new = (1 - i dt/2 H) psi,  H = -1/2 d2/dx2 + V */
        const r=dt/(4*dx*dx); /* off-diagonal of A is -i r ; of B is +i r */
        for(let j=1;j<N-1;j++){
          const al=dt/2*(1/(dx*dx)+V[j]);
          /* b = psi - i*al*psi + i*r*(psi[j-1]+psi[j+1]) */
          const sr=re[j-1]+re[j+1],si=im[j-1]+im[j+1];
          br[j]=re[j]+al*im[j]-r*si;
          bi[j]=im[j]-al*re[j]+r*sr;
        }
        /* Thomas: diag d_j = 1 + i al_j, off = -i r */
        let pr=0,pi=0; /* previous c' */
        let qr=0,qi=0; /* previous d' */
        for(let j=1;j<N-1;j++){
          const al=dt/2*(1/(dx*dx)+V[j]);
          /* denom = d_j - off*c'_{j-1} = (1 + i al) + i r (pr + i pi) = (1 - r*pi) + i(al + r*pr) */
          const dr=1-r*pi,di=al+r*pr,den=dr*dr+di*di;
          /* c'_j = off/denom = (-i r)/(dr + i di) */
          const ncr=(-r*di)/den,nci=(-r*dr)/den;
          /* d'_j = (b_j - off*d'_{j-1})/denom ; off*d' = -i r (qr + i qi) = r*qi - i r*qr */
          const nr=br[j]-r*qi,ni=bi[j]+r*qr;
          const nqr=(nr*dr+ni*di)/den,nqi=(ni*dr-nr*di)/den;
          cr[j]=ncr;ci[j]=nci;br[j]=nqr;bi[j]=nqi;
          pr=ncr;pi=nci;qr=nqr;qi=nqi;
        }
        re[N-1]=im[N-1]=0;
        for(let j=N-2;j>=1;j--){
          /* x_j = d'_j - c'_j * x_{j+1} */
          const xr=re[j+1],xi=im[j+1];
          re[j]=br[j]-(cr[j]*xr-ci[j]*xi);
          im[j]=bi[j]-(cr[j]*xi+ci[j]*xr);
        }
        o.t+=dt;
      },
      probs(){ /* [norm, left of barrier, right of barrier] */
        let n=0,l=0,rr=0;const jl=(o.bc-o.bw/2)/dx,jr=(o.bc+o.bw/2)/dx;
        for(let j=0;j<N;j++){const p=(re[j]*re[j]+im[j]*im[j])*dx;n+=p;if(j<jl)l+=p;else if(j>jr)rr+=p}
        return[n,l,rr];
      }};
    o.reset();return o;
  }
  return{Izh,ML,MLP,TDSE};
})();

/* ============================================================
   Rendering. Everything below needs a DOM.
   ============================================================ */
(function(){
  if(typeof document==='undefined')return;
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  const css=k=>getComputedStyle(document.documentElement).getPropertyValue(k).trim();
  const COL={teal:'#5CC8DC',sand:'#DDBB82',ink:'#E9E6DD',dim:'rgba(233,230,221,.42)',grid:'rgba(233,230,221,.09)',bg:'#101A2C'};
  const panels=[];

  function fit(cv){
    const dpr=Math.min(window.devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;
    if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
    const ctx=cv.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);return{ctx,w,h};
  }
  function register(cv,p){
    if(!cv)return;
    p.cv=cv;p.visible=false;p.running=!reduce;
    const btn=document.querySelector('[data-sim-toggle="'+cv.id+'"]');
    function label(){if(btn){btn.setAttribute('aria-pressed',p.running?'true':'false');btn.textContent=p.running?'❚❚':'▶'}}
    if(btn)btn.addEventListener('click',()=>{p.running=!p.running;label()});
    label();
    if('IntersectionObserver' in window)new IntersectionObserver(es=>{p.visible=es[0].isIntersecting},{threshold:.05}).observe(cv);
    else p.visible=true;
    panels.push(p);
    if(p.warm)p.warm();
    p.draw();
  }
  const set=(id,t)=>{const e=document.getElementById(id);if(e&&e.textContent!==t)e.textContent=t};

  /* ---------- 1. hero: Izhikevich network raster ---------- */
  (function(){
    const cv=document.getElementById('sim-izh');if(!cv)return;
    const small=window.innerWidth<720;
    const net=SIM.Izh(small?400:800,small?100:200,11),N=net.N,WIN=1000;
    const CAP=40000,st=new Int32Array(CAP),sn=new Int16Array(CAP);let head=0,count=0;
    const rate=new Float32Array(WIN),vtr=new Float32Array(WIN).fill(-65);
    function adv(n){
      for(let k=0;k<n;k++){
        const nf=net.step(),ti=net.t%WIN;
        for(let q=0;q<nf;q++){st[head]=net.t;sn[head]=net.fired[q];head=(head+1)%CAP;if(count<CAP)count++}
        rate[ti]=nf;vtr[ti]=net.v[0];
      }
    }
    set('izh-n',net.Ne+' exc + '+net.Ni+' inh · 1 ms');
    const stim=document.getElementById('izh-stim');
    if(stim)stim.addEventListener('click',()=>{net.kick=18});
    const drive=document.getElementById('izh-drive');
    if(drive)drive.addEventListener('input',()=>{net.noise=+drive.value;set('izh-drive-v',(+drive.value).toFixed(2)+'×')});
    register(cv,{
      warm(){adv(WIN)},
      tick(){adv(4)},
      draw(){
        const{ctx,w,h}=fit(cv);ctx.clearRect(0,0,w,h);
        const hr=h*.66,hp=h*.14,hv=h-hr-hp,t1=net.t,t0=t1-WIN;
        /* raster */
        const yE=hr*net.Ne/N;
        ctx.strokeStyle=COL.grid;ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(0,yE+.5);ctx.lineTo(w,yE+.5);ctx.moveTo(0,hr+.5);ctx.lineTo(w,hr+.5);ctx.moveTo(0,hr+hp+.5);ctx.lineTo(w,hr+hp+.5);ctx.stroke();
        const sz=w>520?1.6:1.2;
        for(let pass=0;pass<2;pass++){
          ctx.fillStyle=pass===0?COL.ink:COL.teal;
          for(let k=0;k<count;k++){
            const idx=(head-1-k+CAP)%CAP,t=st[idx];if(t<=t0)break;
            const n=sn[idx];if((n<net.Ne)!==(pass===0))continue;
            ctx.fillRect((t-t0)/WIN*w,n/N*hr,sz,sz);
          }
        }
        /* population rate (smoothed over 5 ms) */
        ctx.strokeStyle=COL.sand;ctx.lineWidth=1.3;ctx.beginPath();
        let acc=0;
        for(let k=0;k<WIN;k++){
          const ti=((t0+1+k)%WIN+WIN)%WIN;acc=acc*.8+rate[ti]*.2;
          const x=k/WIN*w,y=hr+hp-2-Math.min(1,acc/(N*.06))*(hp-6);
          if(k===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.stroke();
        /* membrane potential of neuron 0 */
        ctx.strokeStyle=COL.teal;ctx.lineWidth=1.1;ctx.beginPath();
        for(let k=0;k<WIN;k++){
          const ti=((t0+1+k)%WIN+WIN)%WIN,x=k/WIN*w,y=hr+hp+hv-4-(vtr[ti]+80)/110*(hv-8);
          if(k===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.stroke();
        let s=0;for(let k=0;k<WIN;k++)s+=rate[k];
        set('izh-rate',(s/N).toFixed(1)+' Hz');
        set('izh-t',(net.t/1000).toFixed(1)+' s');
      }});
  })();

  /* ---------- 2. Morris-Lecar phase plane ---------- */
  (function(){
    const cv=document.getElementById('sim-ml');if(!cv)return;
    const ml=SIM.ML(),TR=900,tv=new Float32Array(TR),tw=new Float32Array(TR);let th=0,tc=0;
    const VW=600,vt=new Float32Array(VW).fill(-60);let vh=0;
    const Vmin=-78,Vmax=52,wmin=-.06,wmax=.62;
    let cross=[],lastV=-60;
    function adv(ms){
      const dt=.25,n=Math.round(ms/dt);
      for(let k=0;k<n;k++){
        ml.step(dt);
        if(lastV<0&&ml.V>=0){cross.push(ml.t);if(cross.length>6)cross.shift()}
        lastV=ml.V;
        if(k%2===0){tv[th]=ml.V;tw[th]=ml.w;th=(th+1)%TR;if(tc<TR)tc++}
        if(k%4===3){vt[vh]=ml.V;vh=(vh+1)%VW}
      }
    }
    const sl=document.getElementById('ml-I');
    function upd(){ml.I=+sl.value;set('ml-I-v',ml.I.toFixed(0)+' µA/cm²');cross=[]}
    if(sl){sl.addEventListener('input',upd);upd()}
    let geo=null;
    cv.addEventListener('pointerdown',e=>{
      if(!geo)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
      if(x>geo.pw)return;
      ml.V=Vmin+x/geo.pw*(Vmax-Vmin);ml.w=wmax-y/geo.h*(wmax-wmin);tc=0;cross=[];
    });
    register(cv,{
      warm(){adv(600)},
      tick(){adv(2.5)},
      draw(){
        const{ctx,w,h}=fit(cv);ctx.clearRect(0,0,w,h);
        const pw=w>560?w*.58:w,ph=w>560?h:h*.62;geo={pw,h:ph};
        const X=V=>(V-Vmin)/(Vmax-Vmin)*pw,Y=q=>(wmax-q)/(wmax-wmin)*ph;
        ctx.strokeStyle=COL.grid;ctx.lineWidth=1;ctx.beginPath();
        for(let V=-60;V<=40;V+=20){ctx.moveTo(X(V)+.5,0);ctx.lineTo(X(V)+.5,ph)}
        for(let q=0;q<=.6;q+=.2){ctx.moveTo(0,Y(q)+.5);ctx.lineTo(pw,Y(q)+.5)}
        ctx.stroke();
        /* nullclines */
        ctx.lineWidth=1.3;ctx.setLineDash([5,4]);
        ctx.strokeStyle=COL.sand;ctx.beginPath();let pen=false;
        for(let i=0;i<=160;i++){const V=Vmin+i/160*(Vmax-Vmin),q=ml.vNull(V);if(q<wmin-.2||q>wmax+.2||!isFinite(q)){pen=false;continue}if(pen)ctx.lineTo(X(V),Y(q));else{ctx.moveTo(X(V),Y(q));pen=true}}
        ctx.stroke();
        ctx.strokeStyle=COL.dim;ctx.beginPath();
        for(let i=0;i<=160;i++){const V=Vmin+i/160*(Vmax-Vmin),q=ml.wNull(V);if(i)ctx.lineTo(X(V),Y(q));else ctx.moveTo(X(V),Y(q))}
        ctx.stroke();ctx.setLineDash([]);
        /* trajectory with fading tail */
        ctx.lineWidth=1.8;ctx.lineCap='round';
        for(let k=1;k<tc;k++){
          const i1=(th-k+TR)%TR,i0=(th-k-1+TR)%TR;if(k+1>tc)break;
          ctx.strokeStyle='rgba(92,200,220,'+(1-k/tc)*.95+')';
          ctx.beginPath();ctx.moveTo(X(tv[i0]),Y(tw[i0]));ctx.lineTo(X(tv[i1]),Y(tw[i1]));ctx.stroke();
        }
        ctx.fillStyle=COL.ink;ctx.beginPath();ctx.arc(X(ml.V),Y(ml.w),3.4,0,6.3);ctx.fill();
        /* axis labels */
        ctx.fillStyle=COL.dim;ctx.font='10px "IBM Plex Mono",monospace';
        ctx.fillText('w',8,14);ctx.fillText('V (mV)',pw-50,14);
        ctx.fillText('−60',X(-60)+3,ph-8);ctx.fillText('0',X(0)+3,ph-8);ctx.fillText('40',X(40)+3,ph-8);
        /* V(t) trace */
        const ox=w>560?pw+18:0,oy=w>560?0:ph+10,tw2=w-ox,th2=h-oy;
        ctx.strokeStyle=COL.grid;ctx.lineWidth=1;ctx.strokeRect(ox+.5,oy+.5,tw2-1,th2-1);
        ctx.strokeStyle=COL.teal;ctx.lineWidth=1.4;ctx.beginPath();
        for(let k=0;k<VW;k++){const i=(vh+k)%VW,x=ox+k/VW*tw2,y=oy+th2-6-(vt[i]-Vmin)/(Vmax-Vmin)*(th2-12);if(k)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
        ctx.stroke();
        ctx.fillStyle=COL.dim;ctx.fillText('V(t) · 600 ms',ox+8,oy+14);
        let f=0;if(cross.length>=3&&ml.t-cross[cross.length-1]<400)f=1000*(cross.length-1)/(cross[cross.length-1]-cross[0]);
        set('ml-f',f>0?f.toFixed(1)+' Hz':'0 Hz');
        const el=document.getElementById('ml-state');
        if(el){const k=f>0?'spiking':'rest';if(el.dataset.k!==k){el.dataset.k=k;el.textContent=el.dataset[k]||k}}
      }});
  })();

  /* ---------- 3. TDSE wave packet and barrier ---------- */
  (function(){
    const cv=document.getElementById('sim-tdse');if(!cv)return;
    const q=SIM.TDSE(512),TEND=105;let hold=0;
    const sl=document.getElementById('tdse-V');
    function upd(){q.V0=+sl.value;set('tdse-V-v',(q.V0/.5).toFixed(2)+' E');q.reset();hold=0}
    if(sl){sl.addEventListener('input',upd);upd()}
    function adv(n){
      if(q.t>=TEND){if(++hold>90){q.reset();hold=0}return}
      for(let k=0;k<n;k++)q.step();
    }
    register(cv,{
      warm(){for(let k=0;k<330;k++)q.step()},
      tick(){adv(2)},
      draw(){
        const{ctx,w,h}=fit(cv);ctx.clearRect(0,0,w,h);
        const base=h-22,X=x=>x/q.L*w,sc=(base-14)/.062;
        ctx.strokeStyle=COL.grid;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,base+.5);ctx.lineTo(w,base+.5);ctx.stroke();
        /* barrier: height relative to packet energy E = k0^2/2 */
        const bh=Math.min(base-10,q.V0/1.25*(base-14));
        ctx.fillStyle='rgba(221,187,130,.2)';ctx.strokeStyle=COL.sand;
        const bx=X(q.bc-q.bw/2),bw=Math.max(3,X(q.bw));
        ctx.fillRect(bx,base-bh,bw,bh);ctx.strokeRect(bx+.5,base-bh+.5,bw,bh);
        const ey=base-.5/1.25*(base-14);
        ctx.setLineDash([3,5]);ctx.strokeStyle=COL.dim;ctx.beginPath();ctx.moveTo(0,ey);ctx.lineTo(w,ey);ctx.stroke();ctx.setLineDash([]);
        /* Re(psi), faint */
        ctx.strokeStyle='rgba(233,230,221,.15)';ctx.lineWidth=1;ctx.beginPath();
        for(let j=0;j<q.N;j++){const x=X(j*q.dx),y=base-(base-14)*.5-q.re[j]*(base-14)*1.9;if(j)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
        ctx.stroke();
        /* |psi|^2 */
        ctx.beginPath();ctx.moveTo(0,base);
        for(let j=0;j<q.N;j++){const p=q.re[j]*q.re[j]+q.im[j]*q.im[j];ctx.lineTo(X(j*q.dx),base-Math.min(base-6,p*sc))}
        ctx.lineTo(w,base);ctx.closePath();
        ctx.fillStyle='rgba(92,200,220,.22)';ctx.fill();ctx.strokeStyle=COL.teal;ctx.lineWidth=1.6;ctx.stroke();
        ctx.fillStyle=COL.dim;ctx.font='10px "IBM Plex Mono",monospace';
        ctx.fillText('E',6,ey-5);ctx.fillText('|ψ|²',6,14);ctx.fillText('x',w-14,base+15);ctx.fillText('V₀',bx+bw+5,base-bh+10);
        const p=q.probs();
        set('tdse-T',(p[2]*100).toFixed(1)+' %');set('tdse-R',(p[1]*100).toFixed(1)+' %');set('tdse-n',p[0].toFixed(6));
      }});
  })();

  /* ---------- 4. roofline bound (static instrument, redrawn on input) ---------- */
  (function(){
    const cv=document.getElementById('sim-roof');if(!cv)return;
    const K=[[2,12],[7,16],[20,37],[1000,5000]],PEAK=8100;
    const sel=document.getElementById('rf-k'),bw=document.getElementById('rf-w');
    function draw(){
      const k=K[Math.max(0,sel.selectedIndex)]||K[1],B=+bw.value,I=k[0]/k[1],xs=PEAK/B,bound=Math.min(PEAK,I*B);
      set('rf-w-v',B+' GB/s');set('rf-i',I.toFixed(3));set('rf-x',xs.toFixed(1));set('rf-o',bound.toFixed(1));
      set('rf-r',I<xs?(sel.dataset.band||''):(sel.dataset.arith||''));
      const{ctx,w,h}=fit(cv);ctx.clearRect(0,0,w,h);
      const L=46,Bm=24,T=12,W=w-L-12,H=h-Bm-T,x0=-2,x1=3,y1=Math.log10(PEAK)+.4,y0=y1-5;
      const X=v=>L+(Math.log10(v)-x0)/(x1-x0)*W,Y=v=>T+H-(Math.log10(v)-y0)/(y1-y0)*H;
      ctx.font='10px "IBM Plex Mono",monospace';ctx.lineWidth=1;ctx.strokeStyle=COL.grid;ctx.fillStyle=COL.dim;
      ctx.textAlign='center';
      for(let e=x0;e<=x1;e++){const x=Math.round(X(Math.pow(10,e)))+.5;ctx.beginPath();ctx.moveTo(x,T);ctx.lineTo(x,T+H);ctx.stroke();ctx.fillText('10^'+e,x,h-7)}
      ctx.textAlign='right';
      for(let e=Math.ceil(y0);e<=Math.floor(y1);e++){const y=Math.round(Y(Math.pow(10,e)))+.5;ctx.beginPath();ctx.moveTo(L,y);ctx.lineTo(L+W,y);ctx.stroke();ctx.fillText('10^'+e,L-5,y+3)}
      /* roof: bandwidth slope then arithmetic plateau */
      const xa=Math.pow(10,x0),ya=Math.max(Math.pow(10,y0),xa*B);
      ctx.beginPath();ctx.moveTo(X(xa),Y(ya));ctx.lineTo(X(xs),Y(PEAK));ctx.lineTo(X(Math.pow(10,x1)),Y(PEAK));
      ctx.lineTo(X(Math.pow(10,x1)),T+H);ctx.lineTo(X(xa),T+H);ctx.closePath();ctx.fillStyle='rgba(92,200,220,.08)';ctx.fill();
      ctx.beginPath();ctx.moveTo(X(xa),Y(ya));ctx.lineTo(X(xs),Y(PEAK));ctx.lineTo(X(Math.pow(10,x1)),Y(PEAK));
      ctx.strokeStyle=COL.teal;ctx.lineWidth=2;ctx.stroke();
      /* crossover and kernel markers */
      ctx.setLineDash([3,4]);ctx.lineWidth=1;ctx.strokeStyle=COL.dim;ctx.beginPath();ctx.moveTo(X(xs),T+H);ctx.lineTo(X(xs),Y(PEAK));ctx.stroke();
      const px=X(Math.min(Math.max(I,1e-2),1e3)),py=Y(Math.max(bound,Math.pow(10,y0)));
      ctx.strokeStyle=COL.sand;ctx.beginPath();ctx.moveTo(px,T+H);ctx.lineTo(px,py);ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle=COL.sand;ctx.beginPath();ctx.arc(px,py,5,0,6.3);ctx.fill();
      ctx.textAlign='left';ctx.fillStyle=COL.dim;ctx.fillText('Gflop/s',L+6,T+12);ctx.fillText('I*',X(xs)+5,T+H-6);
      ctx.textAlign='right';ctx.fillText('flop/byte',L+W-4,T+H-6);
    }
    sel.addEventListener('change',draw);bw.addEventListener('input',draw);
    panels.push({visible:false,running:false,draw});
    draw();
  })();

  function loop(){
    for(const p of panels){if(p.visible&&p.running&&!document.hidden){p.tick();p.draw()}}
    requestAnimationFrame(loop);
  }
  let rz;window.addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>panels.forEach(p=>p.draw()),120)});
  requestAnimationFrame(loop);
})();
