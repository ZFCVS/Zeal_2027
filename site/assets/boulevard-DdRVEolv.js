import{O as e,Qt as t,U as n,ar as r,ct as i,jr as a,qt as o,sn as s,ta as c,wr as l}from"./three-core-BYoksY3U.js";var u=class extends o{launch={value:-500};travel={value:0};pace={value:0};time={value:0};reduced=matchMedia(`(prefers-reduced-motion: reduce)`).matches;constructor(){super();let o={launch:this.launch,travel:this.travel,pace:this.pace,clock:this.time},u=new r(new a(350,360).rotateX(-Math.PI/2),new c({uniforms:o,vertexShader:`
      varying vec3 p;
      void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec3 p;uniform float travel,pace;
      float hash(vec2 x){return fract(52.982*fract(dot(x,vec2(.06711056,.00583715))));}
      float line(float d,float w){return 1.-smoothstep(w,w+max(.008,fwidth(d)),abs(d));}
      void main(){
        float x=abs(p.x),z=p.z+travel,farZ=length(p.xz);
        float grain=(hash(floor(vec2(x,z)*36.))-.5)*(1.-smoothstep(6.,40.,farZ));
        vec2 texel=floor(vec2(p.x,z)*18.);
        float rough=.62+.29*hash(texel);
        vec3 normal=normalize(vec3(.12*(hash(texel+1.)-.5),1.,.15*grain));
        vec3 eye=normalize(cameraPosition-p);
        float grazing=pow(1.-clamp(dot(normal,eye),0.,1.),4.);
        vec3 c=vec3(.085,.094,.103)+.035*grain;
        c+=vec3(.15,.18,.21)*grazing*(1.-rough);
        float wet=smoothstep(5.1,7.4,x)*step(x,7.35);
        c+=wet*vec3(.11,.27,.35)*grazing*(1.-rough)*smoothstep(.2,.9,cos(z*1.04));
        c*=.88+.12*sin(3.14*x)*sin(3.14*x);
        c+=vec3(.12,.14,.16)*smoothstep(6.,68.,p.z);
        c+=vec3(.42,.55,.62)*(line(x-6.95,.07)+line(x-2.,.055)*step(5.,mod(z,9.)));
        if(x>7.32)c=mix(vec3(.19,.25,.28),vec3(.04,.14,.084),step(8.4,x));
        c+=line(x-7.55,.085)*vec3(.1,.65,.97);
        c*=1.-.52*smoothstep(6.7,8.6,x);
        c*=1.-.23*(1.-smoothstep(2.,4.,abs(mod(z+74.,120.)-60.)));
        c=mix(c,vec3(.56,.72,.83),smoothstep(25.,145.,farZ));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));u.position.y=-.022,this.add(u);let d=new c({uniforms:o,vertexShader:`
      uniform float travel,clock,pace,launch;
      varying vec3 tint,n,local,coord;
      varying float depth;
      void main(){
        tint=instanceColor;
        n=normalize(mat3(instanceMatrix)*normal);
        vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
        local=p-instanceMatrix[3].xyz;
        p.z+=mod(instanceMatrix[3].z-travel+48.,240.)-48.-instanceMatrix[3].z;
        if(tint.g>tint.b*1.25)p.x+=.11*sin(p.z+clock*2.1)*pace;
        // A wider plaza around the bridge keeps the flight path and side
        // camera clear of overhead walkways and the near tower facades.
        // Use parcel centres so each building travels rigidly with the road.
        float station=p.z-local.z+launch;
        float setback=smoothstep(-86.,-36.,station);
        // Clear the lower rail, trees and light poles from the camera arc
        // too. Keep the road barriers and move the far facades less to
        // preserve window detail and scale behind the airborne vehicle.
        if(instanceMatrix[3].y>10. || abs(instanceMatrix[3].x)>8.)
          p.x+=sign(instanceMatrix[3].x)*setback*(instanceMatrix[3].x<0.?54.:20.);
        coord=p;
        vec4 eye=modelViewMatrix*vec4(p,1.);
        depth=-eye.z;
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec3 tint,n,local,coord;
      varying float depth;
      void main(){
        float light=.55+.48*max(0.,dot(normalize(n),normalize(vec3(-.43,.6,.65))));
        vec3 c=tint*light;
        if(tint.b>tint.r*1.55 && tint.b<.75 && abs(n.y)<.2){
          float u=abs(n.x)>.5?local.z:local.x;
          vec2 cell=vec2(u*.53,coord.y*.31);
          float band=fract(cell.y),post=fract(cell.x);
          float reflected=sin(floor(cell.x)*.62+coord.x)*.047;
          reflected+=.24*pow(1.-abs(dot(normalize(n),normalize(cameraPosition-coord))),3.);
          float lit=step(.96,fract(sin(dot(floor(cell),vec2(47.3,9.8)))*430.));
          vec3 glass=tint*(.42+.7*smoothstep(0.,34.,coord.y)+reflected)+vec3(.05,.08,.105)*abs(n.x);
          c=mix(glass,vec3(.92,.7,.38),lit*.72);
          c=mix(c,vec3(.038,.068,.093),max(step(band,.095),step(post,.052))*.86);
          c+=.12*step(.95,band);
        }
        if(tint.g>tint.b*1.25){
          vec3 leaf=floor(local*9.);
          float canopy=fract(52.982*fract(dot(leaf,vec3(.06711,.00583,.08335))));
          c*=.65+.65*canopy+.26*max(0.,local.y);
          c+=vec3(.11,.14,.026)*canopy*max(0.,dot(normalize(n),vec3(.42,.29,-.7)));
        }
        if(tint.b>.88)c=tint*1.65;
        c=mix(c,vec3(.61,.76,.88),smoothstep(18.,173.,depth)*.91);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),f=new l,p=new n,m=(e,t)=>{let n=new s(e,d,t);return n.count=0,n.frustumCulled=!1,this.add(n),(e,t,r,i,a,o,s,c=0)=>{f.position.set(e,t,r),f.scale.set(i,a,o),f.rotation.z=c,f.updateMatrix(),n.setMatrixAt(n.count,f.matrix),n.setColorAt(n.count++,p.setHex(s))}},h=m(new e,620),g=m(new i(.5,.5,1,16),60),_=m(new t(1,1),240);for(let e of[-1,1]){for(let t=0;t<10;t++){let n=24*t+6*e,r=14+(t*11+3*e+28)%17,i=t%3==0?g:h;i(e*26,r/2,n,16,r,19,t%2?3630729:5604770),i(e*26,r+.35,n,16.5,.7,19.5,0xb5ccda),h(e*23,2,n,15,4,20,2440787),h(e*22,4.2,n,15,.48,20,0xdde5e7);let a=29+t%4*14+e*4;h(e*(46+t%3*9),a/2,n,19,a,21,3364982),h(e*(46+t%3*9),a+1,n,14,2,16,9282220),h(e*13,8.1,n,2.4,.84,24.1,9415612),h(e*11.8,8.3,n,.16,.1,24.1,8445951),h(e*13.2,4,n,.62,8.2,.75,8426657,e*.14),t%5==2&&(h(e*6.5,20,n,13.1,1,4.6,4678260),h(e*6.5,19.6,n-2.32,13.1,.15,.1,0xa8edff),h(e*11.5,14,n,1.6,13.5,3.8,9942470,e*.37))}for(let t=0;t<40;t++){let n=t*6;if(h(e*7.9,.38,n,.22,.72,6.02,5465721),h(e*7.9,.8,n,.31,.13,6.02,0xc6d7d9),h(e*7.75,.5,n,.16,.21,1.85,8448767),!(t%2)){h(e*10,1.49,n,.26,3,.26,4405297);for(let r=0;r<5;r++)_(e*(10+.94*Math.cos(t+r*2.4)),3+r*.48+.45*Math.sin(t),n+1.2*Math.sin(t+r*2.4),1.42,1.37+.48*Math.sin(t+r),1.39,[1194296,2118988,3305302,4817499,7575117][r],Math.sin(t+r));h(e*8.8,3.2,n+5,.11,6.4,.15,3229018),h(e*8.23,6.36,n+5,1.32,.14,.25,0xfffaff)}}}}advance(e,t,n){this.launch.value=n,this.travel.value=e%720,this.pace.value=this.reduced?0:Math.min(1,t/18),this.time.value=e*.075}};function d(){let e=new r(new i(125,125,360,80,1,!0),new c({side:2,depthWrite:!1,vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;
      float ridge(float x){return sin(x)*.063+.048*sin(x*2.8)+.029*cos(8.*x)+.008*sin(24.*x)+.004*cos(50.*x);}
      void main(){
        vec3 dir=normalize(p);float a=atan(dir.x,dir.z),h=dir.y;
        vec3 sky=mix(vec3(.96,.86,.72),vec3(.17,.52,.84),smoothstep(.01,.52,h));
        float sun=distance(dir,normalize(vec3(.22,.24,1.)));
        sky+=vec3(.35,.28,.18)*exp(-sun*6.)+.28*(1.-smoothstep(.033,.038,sun));
        float f=ridge(5.*a)+.128;
        sky=mix(sky,vec3(.55,.67,.74)+.35*smoothstep(.17,.23,h+.022*sin(a*120.)),1.-smoothstep(f,f+.004,h));
        f=.48*ridge(8.*a+.8)+.079;
        sky=mix(sky,vec3(.39,.56,.58),1.-smoothstep(f,f+.004,h));
        gl_FragColor=vec4(mix(sky,vec3(.71,.82,.84),1.-smoothstep(.0,.06,h)),1.);
      }`}));return e.renderOrder=-10,e}export{d as n,u as t};