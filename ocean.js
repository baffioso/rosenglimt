"use strict";function reefCliff(n,x,y,C,d,h,b,M){const g=[],z=[],S=h>4;function i(t){const o=sin(t*78.23+M*119.27)*8452;return o-Math.floor(o)}function w(t,o,r,v){const a=new T.Color(v).multiplyScalar(.76+.43*i(g.length));g.push(...t,...o,...r);for(let s=0;s<3;s++)z.push(a.r,a.g,a.b)}const u=[2372688,4215413,7831707,6317956,9672878,S?5153912:12239567];function q(t,o,r,v,a){let s;[-.42,.09,.28,.54,.67,.91].forEach((c,p)=>{const f=[];for(let e=0;e<8;e++){const l=(e+.18*i(a*12+e))*seaTurn/8,A=[1.06,1,.93,.75,.79,.51][p]*(.76+.34*i(a*34+e))*(.94+.14*i(e+p*32+a))*r;f.push([t+d*(A*cos(l)+.19*c*r),h*v*(c+.16*i(e+a)*Math.max(0,c)+.063*sin(l)),o+b*A*sin(l)])}if(s)for(let e=0;e<8;e++){const l=(e+1)%8;w(s[e],f[e],f[l],u[p-1]),w(s[e],f[l],s[l],e%3?u[p-1]:u[p])}s=f});for(let c=0;c<8;c++)w(s[c],[t+.19*d*r,v*h*1.08,o],s[(c+1)%8],u[5])}q(0,0,.89,1,1);for(let t=0;t<(S?7:3);t++){const o=t*2.39+M;q(.72*d*sin(o),.68*b*cos(o),.32+i(t)*.27,.23+.56*i(t+7),t+2)}const m=new T.BufferGeometry;return m.setAttribute("position",new T.Float32BufferAttribute(g,3)),m.setAttribute("color",new T.Float32BufferAttribute(z,3)),m.computeVertexNormals(),mesh(n,m,new T.MeshStandardMaterial({vertexColors:!0,flatShading:!0,roughness:.86,side:T.DoubleSide}),x,y,C)}function seaWater(n){n.seaTime={value:0},n.seaLight={value:1};const x=new T.ShaderMaterial({uniforms:{t:n.seaTime,light:n.seaLight,skyTone:{value:scene.fog.color},sunDir:{value:sun.position}},vertexShader:`uniform float t;varying vec3 wp;
 void main(){vec3 p=position;float u=p.x,v=-p.y;
 p.z=.115*sin(.48*u+.31*v+t*1.82)+.073*cos(v*.91-t*2.14)+.058*sin(.73*u-.55*v+t*1.37);
 wp=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`uniform float t,light;uniform vec3 skyTone,sunDir;varying vec3 wp;
 float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);}
 void main(){vec2 p=wp.xz;vec3 eye=normalize(cameraPosition-wp);float dist=distance(cameraPosition,wp);
 float a=.48*p.x+.31*p.y+t*1.82,b=.91*p.y-t*2.14,c=.73*p.x-.55*p.y+t*1.37;
 vec2 slope=vec2(.055*cos(a)+.042*cos(c),.036*cos(a)-.066*sin(b)-.032*cos(c));
 vec2 q=vec2(.88*p.x+.46*p.y,-.46*p.x+.88*p.y);
 float fine=1.-smoothstep(8.,53.,dist);float swell=noise(q*.36+vec2(.41*t,-.31*t));
 vec2 small=vec2(noise(q*vec2(.92,3.)+t*.86),noise(q*vec2(2.2,1.3)-t*.64));
 slope+=(small-.5)*(.21*fine+.052)+.032*sin(vec2(c,a)*2.);
 vec3 n=normalize(vec3(-slope.x,1.,-slope.y));vec3 reflected=reflect(-eye,n);
 float fresnel=pow(1.-clamp(dot(n,eye),0.,1.),3.8);
 float d=length(p);float deep=smoothstep(21.,61.,d+swell*8.-3.);
 vec3 water=mix(vec3(.018,.85,.66),vec3(.008,.127,.37),deep);water.g+=.14*sin(deep*3.14);
 water*=.79+.31*swell+.32*wp.y+.12*small.x;water+=vec3(.01,.079,.13)*(sin(a)*.5+.5);
 vec3 sky=mix(skyTone,vec3(.23,.71,1.)*light,clamp(reflected.y*2.,0.,1.));
 vec3 col=mix(water*light,sky,.1+fresnel*.7);
 float spec=max(dot(reflected,normalize(sunDir)),0.);col+=vec3(1.,.92,.76)*(pow(spec,94.)*.56+pow(spec,410.)*1.85);
 float glint=smoothstep(.86,.975,small.x+.16*small.y)*smoothstep(.42,.93,swell);col+=glint*light*fine;
 float edge=d-23.7+.28*sin(atan(p.y,p.x)*17.+t)+.19*sin(t*2.2)+.32*(small.x-.5);
 float foam=(1.-smoothstep(.04,.77,abs(edge)))*(.55+.55*small.y);
 foam+=.25*(1.-smoothstep(.0,.24,abs(edge-1.05-.41*sin(t*1.36+p.x))));
 col=mix(col,vec3(.87,1.,.99)*sqrt(light),clamp(foam,0.,1.));
 col=mix(col,skyTone,.79*smoothstep(44.,113.,dist));gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}),y=mesh(n.root,new T.PlaneGeometry(340,340,190,190),x,0,-.315,0);y.rotation.x=-pi/2}
