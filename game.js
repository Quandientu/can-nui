(()=>{var Dt={dt:.008333333333333333,g:21,bk:.5,tam:8.2,themTam:.45,bay:52,ve:60,thu:7.2,thuNhanh:26,Lmin:.8,di:4.4,diGia:34,du:9.5,trenKhong:7.5,vmax:25,dau:1.6,hat:15.2,hatDo:20,bang:.85,chun:62,chunCan:1.6,rau:3.2,nguDau:17,roiXa:12,hoTro:.16,hoTroCham:.3},Lt=0,li=1,Je=2,Mi=3,zi=4,Xe=5,bd=[!0,!1,!0,!1,!0,!0],tn={nhua:{ten:"Răng nhựa",ta:"Hàm cũ của cụ. Cái gì cũng vừa phải."},tho:{ten:"Răng thỏ",ta:"Núi giật mình nhanh gấp đôi. Chỉ ngắn hơn.",dau:.5,tam:.82},vang:{ten:"Răng vàng",ta:"Hất mạnh hơn hẳn. Cụ nặng hơn, đu chậm.",hat:1.28,du:.6,g:1.12},sat:{ten:"Răng sắt",ta:"Cắn được cả đá đen. Băng thì tuột ngay.",den:!0,bang:.25}};var ns=(B,t)=>{let e=B*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295};function Md(B,t){let e=Math.floor(B),i=Math.floor(t),n=B-e,U=t-i;return n=n*n*(3-2*n),U=U*U*(3-2*U),(ns(e,i)*(1-n)+ns(e+1,i)*n)*(1-U)+(ns(e,i+1)*(1-n)+ns(e+1,i+1)*n)*U}function Ll(B,t,e){let i=1e9,n=!1;for(let U=0,s=B.length,r=s-1;U<s;r=U++){let a=B[U][0],o=B[U][1],h=B[r][0]-a,c=B[r][1]-o,d=t-a,p=e-o,u=(d*h+p*c)/(h*h+c*c);u=u<0?0:u>1?1:u;let x=d-h*u,l=p-c*u,A=x*x+l*l;A<i&&(i=A),o>e!=B[r][1]>e&&t<(B[r][0]-a)*(e-o)/(B[r][1]-o)+a&&(n=!n)}return i=Math.sqrt(i),n?-i:i}var Bs=class{constructor(t){this.khoi=t,this.o=new Map,t.forEach((e,i)=>{let n=1e9,U=1e9,s=-1e9,r=-1e9;for(let[o,h]of e.p)n=Math.min(n,o),U=Math.min(U,h),s=Math.max(s,o),r=Math.max(r,h);e.hop=[n,U,s,r];let a=5+e.r;for(let o=Math.floor((U-a)/4);o<=Math.floor((r+a)/4);o++)for(let h=Math.floor((n-a)/4);h<=Math.floor((s+a)/4);h++){let c=h+o*4096;this.o.has(c)||this.o.set(c,[]),this.o.get(c).push(e)}}),this.m=0,this.k=null}d(t,e){let i=this.o.get(Math.floor(t/4)+Math.floor(e/4)*4096),n=5;if(!i)return n;let U=null;for(let s of i){let r=Ll(s.p,t,e)-s.r;r<n&&(n=r,U=s)}if(!U)return n;if(this.m=U.m,this.k=U,n<1.2&&n>-1.2){let s=U.go??.22;n+=((Md(t*.55+31,e*.55+7)-.5)*1.5+(Md(t*1.7,e*1.7+50)-.5)*.6)*s}return n}phap(t,e){let n=this.d(t+.06,e)-this.d(t-.06,e),U=this.d(t,e+.06)-this.d(t,e-.06),s=Math.hypot(n,U)||1;return[n/s,U/s]}tia(t,e,i,n,U,s=0){let r=s;for(let a=0;a<160&&r<U;a++){let o=t+i*r,h=e+n*r,c=this.d(o,h);if(c<.02)return{x:o,y:h,t:r,m:this.m};r+=Math.max(c*.75,.025)}return null}};var{hypot:FI,sin:iU,cos:Ol,min:WI,max:Pl,PI:nU,floor:jI}=Math,qa=[],ge=(B,t,e=.35,i={})=>{qa.push({m:B,p:t,r:e,...i})},se=(B,t,e,i,n=1.6,U=0,s)=>{let r=e-t,a=.35,o=t+a,h=e-a,c=i-a;U<0?ge(B,[[o-2,c],[h,c],[h-.2,c-n*.35],[h-r*.35,c-n*.8],[o-2,c-n*1.7]],a,s):U>0?ge(B,[[h+2,c],[o,c],[o+.2,c-n*.35],[o+r*.35,c-n*.8],[h+2,c-n*1.7]],a,s):ge(B,[[o,c],[h,c],[h-.15,c-n*.4],[h-r*.25,c-n],[o+r*.3,c-n*1.05],[o+.1,c-n*.45]],a,s)},pi=(B,t,e,i,n,U=.35,s)=>ge(B,[[t+U,e+U],[i-U,e+U],[i-U,n-U],[t+U,n-U]],U,s),BU=(B,t,e=.55)=>ge(zi,[[B-e*.7,t-e*.5],[B+e*.7,t-e*.5],[B+e*.5,t+e*.2],[B-e*.5,t+e*.2]],.42,{go:0}),Fn=[],Sd=[],Hi=(B,t,e)=>Sd.push({x:B,y:t,ten:e}),dB={go:.16},Ke=B=>ge(li,B,.4,dB);ge(Lt,[[-60,-40],[3,-40],[3,-.4],[-9,-.4],[-14,.4],[-19,2.6],[-26,4],[-60,7]],.4);pi(Lt,2.6,-40,11,3.1,.4);pi(li,10.5,-40,40,6.5,.4,dB);pi(Lt,11,5.4,13.9,6.9,.4);Ke([[23,6],[60,6],[60,30],[21.6,30],[22.6,20],[24,14]]);se(Lt,14.8,19.6,11.4,1.5,0);se(Lt,1.2,8.8,15.6,1.9,0);Ke([[-60,9.4],[-17,8.2],[-12.4,9.4],[-11.2,12],[-11.6,14],[-60,14]]);Ke([[-60,5],[-26,4],[-25,10],[-60,10]]);pi(Lt,-34,13.4,-9.8,15.8,.4);Hi(-13,15.8,"Mắt cá");se(Lt,-8.8,-4,12.1,1.4,0);se(Lt,-7,-3,20,1.5,0);pi(li,1.4,21.8,8,23.8,.4,dB);se(Lt,12.5,18,21.2,1.7,0);se(Lt,9.6,13.8,32.8,1.7,0);Ke([[-60,15],[-15,15],[-13,20],[-14.5,25],[-12,31],[-60,31]]);se(Lt,-4.6,3.4,32,2,0);Hi(-.6,32,"Đầu gối");Ke([[-60,30],[-12.6,30],[-11,40],[-60,41]]);Ke([[27.4,34],[60,34],[60,45],[16.8,45],[16.4,42.6],[19.4,39.4],[26.6,39]]);pi(Lt,19.6,29,60,34.4,.4);pi(Lt,15.4,44.4,60,46.2,.4);se(Lt,7.2,10.6,37,1.3,0);se(Lt,-6.6,-2.4,43,1.5,0);se(Lt,4,7.6,49.6,1.3,0);Hi(20,46.2,"Thắt lưng");Ke([[-60,40],[-14,40],[-12,46],[-13,53],[-60,53]]);pi(li,-2.6,55,9.8,57,.45,dB);ge(Lt,[[-60,52],[-13.4,52],[-8.8,54.4],[-9.6,57],[-60,57.6]],.4);Ke([[24,46],[60,46],[60,63],[21.6,63],[20.4,58],[22.8,52]]);se(Lt,-8.6,-5,50.2,1.3,0);BU(-10.6,58);se(Lt,-7.4,-4.4,61,1.2,0);se(Lt,-5,1.6,65.4,1.8,0);Hi(-1.8,65.4,"Cằm");pi(li,3.6,72.6,24,74.8,.45,dB);Ke([[21.8,62],[60,62],[60,84],[21,84],[20.2,78]]);se(Lt,14.4,19,65,1.4,0);se(Lt,-2.4,1.4,79,1.4,0);BU(17.2,75.2);Ke([[-60,58],[-22,58],[-21,62.4],[-15,63.6],[-13.4,68],[-14.6,76],[-60,77]]);se(Lt,-9.6,-5.2,73.4,1.5,0);se(Lt,9,15,86,1.8,0);Hi(12.4,86,"Môi dưới");pi(li,-5.8,91.4,5.6,93.6,.45,dB);Ke([[20.4,84],[60,84],[60,98.6],[20,98.6],[18,94.6],[21,89]]);se(Lt,-14.4,-9.4,90.2,1.6,0);Ke([[-60,77],[-16,77],[-15.4,88],[-16.4,100],[-60,100]]);se(Lt,-11.2,-6.2,97.3,1.3,0);se(Lt,-2,2.2,84.4,1.3,0);se(Lt,-4.4,4.8,102.2,2,0);Hi(.4,102.2,"Ria mép");se(Je,9.4,14,107,1.5,0);Ke([[27.6,98],[60,98],[60,112],[19,112],[18.4,109],[20,106.6],[26.8,106.2]]);pi(Je,17.8,98.4,60,101.4,.4);se(Lt,6.8,11.2,117.4,1.6,0);se(Lt,1.4,5,109.4,1.3,0);Ke([[-60,100],[-17.6,100],[-16,108],[-17,113],[-60,113]]);se(Je,-6.4,-1.4,113.4,1.5,0);pi(Lt,-40,112.4,-13.4,115.2,.45);Hi(-16.6,115.2,"Khoé môi");Ke([[-10.8,119],[-7.6,118],[-6.8,125],[-7.4,133],[-10.6,133.6],[-11.8,126]]);Ke([[-.6,121.4],[3.2,122.4],[4.2,127],[3,133.6],[-.8,133],[-1.6,126]]);se(Lt,-.6,3.4,135.2,1.5,0);se(Lt,6.6,11.4,136.4,1.6,0);Ke([[20.6,112],[60,112],[60,136],[19.4,136],[18.6,130],[21.6,121]]);pi(Lt,17.2,135.4,60,137.6,.45);Hi(20,137.6,"Hơi ngáy");Ke([[-60,115],[-20,115],[-18,127],[-19.4,139],[-60,139]]);pi(Lt,-40,138.4,-17.4,140.4,.45);se(Je,6.4,10.6,143.6,1.4,0);se(Je,-7.6,-3.2,148.6,1.4,0);Ke([[-60,140],[-24,140],[-23,145],[-18.4,146.4],[-17,149],[-18,152],[-60,152]]);se(Lt,-20,-11.4,153.6,1.9,-1);Hi(-14.4,153.6,"Lợi");BU(-6,156,.6);BU(-.6,157.4,.6);BU(6.4,157.2,.6);ge(Lt,[[-6.8,152.4],[10,152.2],[11.8,154.2],[9.4,154.9],[6.4,154.3],[3,155],[-.4,154.4],[-3.8,154.9],[-7.4,153.9]],1.1,{loi:1,go:.1});ge(Mi,[[-3.4,157],[8.6,157],[10.6,165],[11.4,173],[11,178.4],[6.8,178.6],[6.2,173.6],[-.6,172.4],[-1.6,176],[-5,176.6],[-6.4,171],[-5.8,163]],.6,{go:.06,rang:1});ge(Xe,[[-6.6,164],[-5.4,163.6],[-5.2,165.8],[-6.4,166]],.45,{go:.3});ge(Xe,[[-6.6,174.6],[-5.6,174.4],[-5.2,176.2],[-6,176.4]],.45,{go:.3});se(Lt,-16.4,-11.6,164.4,1.5,0);se(Lt,-15.8,-11.2,175.4,1.5,0);Hi(-13.4,175.4,"Nướu");ge(Xe,[[-.4,172.6],[6,173.8],[5.4,174.8],[2.6,174.2],[0,173.8]],.4,{go:.3});ge(Mi,[[-4.6,182.6],[-1.8,182.8],[-1.4,188],[-2.6,193],[-5.8,192],[-6.4,186]],.6,{go:.06,rang:1});ge(Mi,[[7.4,184.4],[11.2,184.2],[12,190],[10.6,195.6],[7.6,196.4],[6.6,190]],.6,{go:.06,rang:1});ge(Xe,[[-1.6,185.4],[-.9,185.4],[-.9,187.4],[-1.6,187.6]],.4,{go:.3});ge(Xe,[[6.4,189.6],[7,189.4],[7,192],[6.4,192]],.4,{go:.3});ge(Xe,[[-3.6,193],[-2.4,193],[-2.4,193.6],[-3.4,193.6]],.4,{go:.3});ge(Mi,[[.2,201.6],[4.6,201.6],[5.2,203.4],[2.4,204],[-.4,203.4]],.6,{go:.06,rang:1});ge(Xe,[[-1.1,202.3],[-.2,202.1],[.5,203.6],[-.4,203.6]],.45,{go:.3});ge(Xe,[[4.8,202.7],[5.4,202.9],[5.1,203.6],[4.4,203.6]],.45,{go:.3});ge(Xe,[[-6.7,187.6],[-6.1,187.4],[-6,189.6],[-6.5,189.6]],.4,{go:.3});ge(Xe,[[1.4,200.9],[3.4,200.9],[3.2,201.4],[1.6,201.4]],.4,{go:.3});se(Lt,-13.4,-9.8,183,1.4,0);se(Xe,-7.2,-4,198.8,1.3,0,{go:.3});ge(Xe,[[8,195.9],[10.2,195.5],[10,196.5],[8.4,196.8]],.4,{go:.3});var va=(B,t,e,i,n,U,s)=>{let r=n-B,a=U-t,o=r*e+a*i,h=r*r+a*a-o*o;return o<0||h>s*s?null:Pl(0,o-Math.sqrt(s*s-h))},Zd={de:[.27,1.14],khi:[.15,.9],trau:[.24,.98],coc:[.25,1],"cu-meo":[.26,.99],tuyet:[.07,1.14]},cB=(B,t,e,i,n=1)=>Fn.push({loai:"thu",id:B,con:t,x:e,y:i,huong:n,rx:e+n*Zd[t][0],ry:i+Zd[t][1],an:U=>U.chua.includes(B),cham(U,s,r,a,o){return va(s,r,a,o,this.rx,this.ry,.6)},vitri(){return[this.rx,this.ry]},han:()=>1.5,khongThu:!0,het(U){return U.chua.push(B),[n*9,10]}}),fn=(B,t,e)=>{let i=Fn.length;Fn.push({loai:"rau",id:i,x:B,y:t,h:e,chun:!0,an:n=>(n.dut?.[i]||-9)>n.t-5,cham(n,U,s,r,a){if(Math.abs(r)<.02)return null;let o=(B-U)/r;if(o<.3)return null;let h=s+a*o;return h<t-.4&&h>t-e-.25?o:null},vitri(n,U){return[B,U.yc]},can(n,U){U.yc=U.y},han:()=>3.2,het(n){return n.dut={...n.dut||{},[i]:n.t},null}})},Cd=(B,t,e,i,n,U=0)=>Fn.push({loai:"chim",id:Fn.length,x0:B,y0:t,x1:e,y1:i,chu:n,pha:U,o(s){let r=(s/n+U)*2*nU,a=(1-Ol(r))/2;return[B+(e-B)*a,t+(i-t)*a+iU(r*3)*.25,(e-B)*iU(r)/2*2*nU/n,(i-t)*iU(r)/2*2*nU/n]},cham(s,r,a,o,h){let c=this.o(s.t);return va(r,a,o,h,c[0],c[1],.75)},vitri(s){return this.o(s.t)},han:()=>n*.62,het(){return null}});cB("de","de",-21.5,3.6,1);cB("khi","khi",25.4,34.4,-1);cB("trau","trau",-18.4,57.6,1);cB("coc","coc",25,101.6,-1);cB("cu","cu-meo",-21,140.5,1);cB("tuyet","tuyet",25,137.6,-1);fn(7.8,55,4.8);fn(3.6,55,5.6);fn(-.8,55,5);fn(8.2,72.6,6.4);fn(12.4,72.6,5);fn(-4,91.4,5.2);fn(.4,91.4,6.4);fn(4.2,91.4,6);Cd(14,141.4,-4,151,9,.1);Cd(-10.8,182,-9.4,191,7,.4);var _d=6.4,UU=B=>{let t=B%_d/_d;return t<.5?iU(t/.5*nU):t<.62?0:-.45*iU((t-.62)/.38*nU)},Xl=[{x0:-6.8,x1:-.9,y0:113.6,y1:137,luc(B){return B.x<this.x0||B.x>this.x1||B.y<this.y0||B.y>this.y1?null:[0,UU(B.t)*44]}}];Fn.push({loai:"cuoi",id:"cuoi",x:2.4,y:204.8,an:B=>B.xong,cham(B,t,e,i,n){return va(t,e,i,n,2.4,204.7,.7)},vitri(){return[2.4,204.7]},khongThu:!0,han:()=>5,het(B){return B.xong=!0,[0,12]}});var Ga=[{y:-99,ten:"Chân núi"},{y:48,ten:"Râu"},{y:104,ten:"Miệng ngáy"},{y:155,ten:"Chiếc răng"}];function Kd(){return{dh:new Bs(qa),khoi:qa,vat:Fn,chuong:Sd,gio:Xl,dau:[-2.5,1],day:-20,ham:"nhua"}}var{hypot:ai,min:Wn,max:AB,abs:Na,sign:hB,sin:Vl,cos:wl,atan2:Ql,PI:LI}=Math;function ss(B,t={}){let e=tn[t.ham||"nhua"],i={t:0,x:B.dau[0],y:B.dau[1],vx:0,vy:0,dat:0,nx:0,ny:1,huong:1,r:{tt:"nghi",x:0,y:0,dx:0,dy:0,di:0,nx:0,ny:1,m:0,L:0,v:0,gio:0,han:0,moc:[],ve:null,trat:0},dau:[],chuong:t.chuong??-1,chua:t.chua?[...t.chua]:[],nga:t.nga||0,gio:t.gio||0,caoNhat:t.caoNhat||0,te:0,giu:!1,sk:[],xong:!1,ket:0,lung:0};if(i.chuong>=0){let n=B.chuong[i.chuong];i.x=n.x,i.y=n.y+1}return i}var qd=(B,t)=>(Dt.tam+B.chua.length*Dt.themTam)*(t.tam||1),rs=(B,t)=>{let e=t>-.35?t+.4:t,i=ai(B,e)||1;return[B/i,e/i]};function as(B,t,e,i,n,U=Dt.hoTro){let s=B.dh,r=qd(t,e),a=Ql(n,i),o=null,h=c=>bd[c.m]||e.den&&c.m===li;for(let c of[0,.2,-.2,.4,-.4,.6,-.6,.8,-.8,1,-1]){let d=a+c*U,p=wl(d),u=Vl(d),x=s.tia(t.x,t.y,p,u,r),l=null,A=x?x.t:r;for(let f of B.vat){if(f.an&&f.an(t))continue;let M=f.cham(t,t.x,t.y,p,u,A);M!==null&&M<A&&(A=M,l=f)}if(l)return{x:t.x+p*A,y:t.y+u*A,dx:p,dy:u,t:A,vat:l,m:-1,duoc:!0};if(x){if(x.dx=p,x.dy=u,x.duoc=h(x),x.duoc)return x;o||(o=x)}}return o}function os(B,t,e){let i=Dt.dt,n=B.dh,U=tn[B.ham||"nhua"],s=t.r;t.t+=i,t.xong||(t.gio+=i);let r=t.te>0;r&&(t.te-=i);for(let A of B.vat)A.chay&&A.chay(t,i);let a=e.can&&!t.giu;if(t.giu=e.can,a&&s.tt==="nghi"&&!t.xong){let A=as(B,t,U,e.ax,e.ay,e.cham?Dt.hoTroCham:Dt.hoTro),f=ai(e.ax,e.ay)||1;s.tt="bay",s.di=0,s.dich=A,s.dx=A?A.dx:e.ax/f,s.dy=A?A.dy:e.ay/f,s.x=t.x,s.y=t.y,t.sk.push({k:"phong"}),Na(s.dx)>.1&&(t.huong=hB(s.dx))}if(s.tt==="bay"){s.di+=Dt.bay*i;let A=s.dich,f=A?A.t:qd(t,U);if(!e.can)jn(t,"thoi");else if(s.di>=f)if(!A)jn(t,"hut"),t.sk.push({k:"hut"});else if(A.duoc)Dl(B,t,U,A);else{s.x=A.x,s.y=A.y;let M=n.phap(A.x,A.y);t.sk.push({k:"keng",x:A.x,y:A.y,nx:M[0],ny:M[1],m:A.m}),jn(t,"keng")}else s.x=t.x+s.dx*s.di,s.y=t.y+s.dy*s.di}else if(s.tt==="ve"){let A=t.x-s.x,f=t.y-s.y,M=ai(A,f),I=Dt.ve*i;M<I+.3?s.tt="nghi":(s.x+=A/M*I,s.y+=f/M*I)}else if(s.tt==="can")if(!e.can)t.sk.push({k:"nha",som:s.gio/s.han}),jn(t);else{s.gio+=i;let A=s.vat;if(A){let f=A.vitri(t,s);s.x=f[0],s.y=f[1],s.vx=f[2]||0,s.vy=f[3]||0}s.gio>=s.han&&tp(B,t,U)}let o=r?0:e.x||0;o&&s.tt!=="can"&&(t.huong=hB(o));let h=s.tt==="can"&&s.cang;if(t.dat>0&&!(h&&t.vy>.5)){let A=o*Dt.di,f=t.ny,M=-t.nx,I=t.vx*f+t.vy*M,Z=AB(-Dt.diGia*i,Wn(Dt.diGia*i,A-I))*(r?.35:1);t.vx+=f*Z,t.vy+=M*Z}else if(h){let[A,f]=Us(t),M=A-t.x,I=f-t.y,Z=ai(M,I)||1,$=I/Z,m=-M/Z,k=o*Dt.du*(U.du||1)*i;(m*k<0||Na($)>.25)&&(t.vx+=$*k,t.vy+=m*k)}else t.vx+=o*Dt.trenKhong*i*(hB(o)===hB(t.vx)&&Na(t.vx)>7?.15:1);t.vy-=Dt.g*(U.g||1)*i;let c=0,d=0;for(let A of B.gio){let f=A.luc(t);f&&(c+=f[0],d+=f[1])}t.gioX=c,t.gioY=d,t.vx+=c*i,t.vy+=d*i;let p=d?.75:.06;t.vx-=t.vx*p*i,t.vy-=t.vy*p*i,s.cang=!1,s.tt==="can"&&ep(B,t,i,e);let u=ai(t.vx,t.vy);u>Dt.vmax&&(t.vx*=Dt.vmax/u,t.vy*=Dt.vmax/u),t.x+=t.vx*i,t.y+=t.vy*i,s.tt==="can"&&np(t),t.dat=AB(0,t.dat-i);for(let A=0;A<3;A++){let f=n.d(t.x,t.y)-Dt.bk;if(f>=0)break;let[M,I]=n.phap(t.x,t.y);t.x-=M*f,t.y-=I*f;let Z=t.vx*M+t.vy*I;if(Z<0){Z<-5&&t.sk.push({k:"va",v:-Z,x:t.x-M*.5,y:t.y-I*.5,nx:M,ny:I}),I>.55&&Z<-Dt.nguDau&&t.te<=0&&(t.te=.9,t.sk.push({k:"dap",v:-Z}));let $=I>.55?0:.12;t.vx-=M*Z*(1+$),t.vy-=I*Z*(1+$),n.m===Mi||n.m===Je||I<.55&&(t.vx*=.995,t.vy*=.995)}I>.55&&(t.dat=.09,t.nx=M,t.ny=I)}for(let A of t.dau)s.tt==="can"&&s.cho===A||(A.v-=i*.3);t.dau=t.dau.filter(A=>A.v>0||A===s.cho),s.tt==="can"&&s.cho&&(s.cho.v=Wn(1,s.gio/s.han)),B.chuong.forEach((A,f)=>{f>t.chuong&&ai(t.x-A.x,t.y-A.y-.8)<2.1&&(t.chuong=f,t.sk.push({k:"chuong",i:f}))}),t.y>t.caoNhat&&(t.caoNhat=t.y);let x=B.chuong[t.chuong],l=x?x.y:B.dau[1];(t.y<l-Dt.roiXa||t.y<B.day)&&(t.nga++,t.sk.push({k:"roi",xa:l-t.y}),Yl(B,t))}function Yl(B,t){let e=B.chuong[t.chuong];t.x=e?e.x:B.dau[0],t.y=(e?e.y:B.dau[1])+1,t.vx=t.vy=0,t.r.tt="nghi",t.te=0,t.dau=[],t.giu=!0}function jn(B,t){B.r.tt="ve",B.r.vat=null,B.r.moc=[],B.r.cho=null,B.r.vi=t}function Dl(B,t,e,i){let n=t.r;if(n.tt="can",n.gio=0,n.v=2,n.moc=[],n.vat=i.vat||null,n.m=i.m,n.cho=null,n.vx=n.vy=0,n.vat)n.x=i.x,n.y=i.y,n.nx=0,n.ny=1,n.han=n.vat.han(t,n,e),n.chun=!!n.vat.chun,n.vat.can?.(t,n);else{let U=B.dh.phap(i.x,i.y);if(n.x=i.x+U[0]*.05,n.y=i.y+U[1]*.05,n.nx=U[0],n.ny=U[1],n.chun=!1,n.han=i.m===zi?.12:i.m===Je?Dt.bang*(e.bang||1):Dt.dau*(e.dau||1),i.m!==Je){let s=t.dau.find(r=>ai(r.x-n.x,r.y-n.y)<1.3);s?(n.gio=s.v*n.han*.8,s.x=n.x,s.y=n.y,s.nx=n.nx,s.ny=n.ny):(s={x:n.x,y:n.y,nx:n.nx,ny:n.ny,v:0},t.dau.push(s),t.dau.length>6&&t.dau.shift()),n.cho=s}}n.L=AB(Dt.Lmin,ai(t.x-n.x,t.y-n.y)),t.sk.push({k:"can",x:n.x,y:n.y,nx:n.nx,ny:n.ny,m:i.m,vat:n.vat?.loai})}function tp(B,t,e){let i=t.r,n=i.vat;if(n){let a=n.het(t,i);t.sk.push({k:"het",loai:n.loai,x:i.x,y:i.y,id:n.id}),a&&(t.vx=a[0],t.vy=a[1]),jn(t,"het");return}if(i.m===Je){t.sk.push({k:"tuot",x:i.x,y:i.y}),jn(t,"tuot");return}let[U,s]=rs(i.nx,i.ny),r=(i.m===zi?Dt.hatDo:Dt.hat)*(e.hat||1);t.vx=U*r,t.vy=s*r,t.dat=0,t.lung=t.t,t.sk.push({k:"hat",x:i.x,y:i.y,dx:U,dy:s,m:i.m}),i.cho&&(i.cho.v=1),jn(t,"hat")}var Us=B=>{let t=B.r.moc;return t.length?[t[t.length-1].x,t[t.length-1].y]:[B.r.x,B.r.y]};function vd(B){let t=0,e=B.x,i=B.y;for(let n of B.moc)t+=ai(n.x-e,n.y-i),e=n.x,i=n.y;return t}function ep(B,t,e,i){let n=t.r,U=B.dh,s=i.tha;!s&&!(n.vat&&n.vat.khongThu)?(n.v=Wn(Dt.thu,n.v+Dt.thuNhanh*e),n.L=AB(Dt.Lmin,n.L-n.v*e)):n.v=0;for(let p=0;p<2;p++){let[u,x]=Us(t),l=t.x-u,A=t.y-x,f=ai(l,A);if(f<.5||n.moc.length>6)break;let M=-.03,I=null,Z=Math.ceil(f/.15);for(let _=2;_<Z-2;_++){let R=u+l*_/Z,S=x+A*_/Z,q=U.d(R,S);q<M&&(M=q,I=[R,S])}if(!I)break;let[$,m]=I;for(let _=0;_<6;_++){let R=U.d($,m)-.05;if(R>=-.005)break;let S=U.phap($,m);$-=S[0]*R,m-=S[1]*R}if(ai($-u,m-x)<.12||ai($-t.x,m-t.y)<.12)break;let k=($-u)*(t.y-m)-(m-x)*(t.x-$);n.moc.push({x:$,y:m,ben:hB(k)||1})}for(;n.moc.length;){let p=n.moc[n.moc.length-1],u=n.moc.length>1?n.moc[n.moc.length-2]:n,x=(p.x-u.x)*(t.y-p.y)-(p.y-u.y)*(t.x-p.x);if(hB(x)!==p.ben&&!ip(U,u,t))n.moc.pop();else break}let[r,a]=Us(t),o=r-t.x,h=a-t.y,c=ai(o,h)||1e-6,d=AB(.15,n.L-vd(n));if(c>d-.02){n.cang=!0;let p=o/c,u=h/c,x=(t.vx-n.vx)*p+(t.vy-n.vy)*u;if(n.chun){let l=Wn(75,(c-d)*Dt.chun)-x*Dt.chunCan;l>0&&(t.vx+=p*l*e,t.vy+=u*l*e)}else{let l=Wn(Dt.thu+3,s?0:n.v)+Wn(6,(c-d)*6);if(x<l){let A=Wn(l-x,x<0?1e9:60*e);t.vx+=p*A,t.vy+=u*A}}}}function ip(B,t,e){let i=e.x-t.x,n=e.y-t.y,U=ai(i,n),s=Math.ceil(U/.15);for(let r=2;r<s-2;r++)if(B.d(t.x+i*r/s,t.y+n*r/s)<-.03)return!0;return!1}function np(B){let t=B.r;if(t.chun)return;let[e,i]=Us(B),n=e-B.x,U=i-B.y,s=ai(n,U),r=AB(.15,t.L-vd(t));if(s>r+.6){let a=(s-r-.6)/s;B.x+=n*a,B.y+=U*a}}var lr="187";var uc=0,mo=1,mc=2;var Dn=1,fc=2,jB=3,Kn=0,ve=1,Ce=2,tB=0,zB=1,fo=2,xo=3,ko=4,pr=5;var eB=100,xc=101,kc=102,Ic=103,Rc=104,gc=200,ur=201,$c=202,bc=203,Io=204,NU=205,Mc=206,Zc=207,_c=208,Sc=209,Cc=210,Kc=211,qc=212,vc=213,Gc=214,ys=0,Js=1,Ts=2,CB=3,Fs=4,Ws=5,js=6,zs=7,Ro=0,Nc=1,Ec=2,Si=0,go=1,$o=2,bo=3,Mo=4,Zo=5,_o=6,So=7,so="attached",yc="detached",Co=300,iB=301,HB=302,mr=303,fr=304,KB=1e3,Oi=1001,Hs=1002,Fe=1003,Jc=1004;var EU=1005;var Ve=1006,xr=1007;var Fi=1008;var mi=1009,Ko=1010,qo=1011,LB=1012,kr=1013,$i=1014,bi=1015,fi=1016,Ir=1017,Rr=1018,nB=1020,vo=35902,Go=35899,No=1021,Eo=1022,Ci=1023,an=1026,cn=1027,gr=1028,$r=1029,qn=1030,br=1031;var Mr=1033,yU=33776,JU=33777,TU=33778,FU=33779,Zr=35840,_r=35841,Sr=35842,Cr=35843,Kr=36196,qr=37492,vr=37496,Gr=37488,Nr=37489,WU=37490,Er=37491,yr=37808,Jr=37809,Tr=37810,Fr=37811,Wr=37812,jr=37813,zr=37814,Hr=37815,Lr=37816,Or=37817,Pr=37818,Xr=37819,Vr=37820,wr=37821,Qr=36492,Yr=36494,Dr=36495,ta=36283,ea=36284,jU=36285,ia=36286;var lU=2300,Ls=2301,Gs=2302,ro=2303,ao=2400,oo=2401,co=2402;var Tc=3200;var na=0,Fc=1,hn="",oi="srgb",Pn="srgb-linear",pU="linear",Ae="srgb";var Ns=7680;var Wc=519,jc=512,zc=513,Hc=514,yo=515,Lc=516,Oc=517,Jo=518,To=519,Fo=35044;var Wo="300 es",_i=2e3,qB=2001;function Bp(B){for(let t=B.length-1;t>=0;--t)if(B[t]>=65535)return!0;return!1}function Up(B){return ArrayBuffer.isView(B)&&!(B instanceof DataView)}function vB(B){return document.createElementNS("http://www.w3.org/1999/xhtml",B)}function Pc(){let B=vB("canvas");return B.style.display="block",B}var Gd={},GB=null;function jo(...B){let t="THREE."+B.shift();GB?GB("log",t,...B):console.log(t,...B)}function Xc(B){let t=B[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=B[1];e&&e.isStackTrace?B[0]+=" "+e.getLocation():B[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return B}function Wt(...B){B=Xc(B);let t="THREE."+B.shift();if(GB)GB("warn",t,...B);else{let e=B[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...B)}}function Ot(...B){B=Xc(B);let t="THREE."+B.shift();if(GB)GB("error",t,...B);else{let e=B[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...B)}}function AU(...B){let t=B.join(" ");t in Gd||(Gd[t]=!0,Wt(...B))}function Vc(B,t,e){return new Promise(function(i,n){function U(){switch(B.clientWaitSync(t,B.SYNC_FLUSH_COMMANDS_BIT,0)){case B.WAIT_FAILED:n();break;case B.TIMEOUT_EXPIRED:setTimeout(U,e);break;default:i()}}setTimeout(U,e)})}var wc={[ys]:ys,[Ts]:js,[Fs]:Fs,[CB]:Ws,[Js]:Js,[js]:Ts,[zs]:zs,[Ws]:CB},Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let U=n.indexOf(e);U!==-1&&n.splice(U,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let U=0,s=n.length;U<s;U++)n[U].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ea=Math.PI/180,Os=180/Math.PI;function vn(){let B=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[B&255]+Ye[B>>8&255]+Ye[B>>16&255]+Ye[B>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function Ue(B,t,e){return Math.max(t,Math.min(e,B))}function sp(B,t){return(B%t+t)%t}function ya(B,t,e){return(1-e)*B+e*t}function Qc(B){return Math.pow(2,Math.floor(Math.log(B)/Math.LN2))}function zo(B){switch(B.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rp(B,t){if(t.constructor===Float32Array)return B;let e=zo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(B/e,-1)}function ap(B,t){if(t.constructor===Float32Array)return B;let e=zo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(B*e)}var Jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),U=this.x-t.x,s=this.y-t.y;return this.x=U*i-s*n+t.x,this.y=U*n+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,U,s,r){let a=i[n+0],o=i[n+1],h=i[n+2],c=i[n+3],d=U[s+0],p=U[s+1],u=U[s+2],x=U[s+3];if(c!==x||a!==d||o!==p||h!==u){let l=a*d+o*p+h*u+c*x;l<0&&(d=-d,p=-p,u=-u,x=-x,l=-l);let A=1-r;if(l<.9995){let f=Math.acos(l),M=Math.sin(f);A=Math.sin(A*f)/M,r=Math.sin(r*f)/M,a=a*A+d*r,o=o*A+p*r,h=h*A+u*r,c=c*A+x*r}else{a=a*A+d*r,o=o*A+p*r,h=h*A+u*r,c=c*A+x*r;let f=1/Math.sqrt(a*a+o*o+h*h+c*c);a*=f,o*=f,h*=f,c*=f}}t[e]=a,t[e+1]=o,t[e+2]=h,t[e+3]=c}static multiplyQuaternionsFlat(t,e,i,n,U,s){let r=i[n],a=i[n+1],o=i[n+2],h=i[n+3],c=U[s],d=U[s+1],p=U[s+2],u=U[s+3];return t[e]=r*u+h*c+a*p-o*d,t[e+1]=a*u+h*d+o*c-r*p,t[e+2]=o*u+h*p+r*d-a*c,t[e+3]=h*u-r*c-a*d-o*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,U=t._z,s=t._order,r=Math.cos,a=Math.sin,o=r(i/2),h=r(n/2),c=r(U/2),d=a(i/2),p=a(n/2),u=a(U/2);switch(s){case"XYZ":this._x=d*h*c+o*p*u,this._y=o*p*c-d*h*u,this._z=o*h*u+d*p*c,this._w=o*h*c-d*p*u;break;case"YXZ":this._x=d*h*c+o*p*u,this._y=o*p*c-d*h*u,this._z=o*h*u-d*p*c,this._w=o*h*c+d*p*u;break;case"ZXY":this._x=d*h*c-o*p*u,this._y=o*p*c+d*h*u,this._z=o*h*u+d*p*c,this._w=o*h*c-d*p*u;break;case"ZYX":this._x=d*h*c-o*p*u,this._y=o*p*c+d*h*u,this._z=o*h*u-d*p*c,this._w=o*h*c+d*p*u;break;case"YZX":this._x=d*h*c+o*p*u,this._y=o*p*c+d*h*u,this._z=o*h*u-d*p*c,this._w=o*h*c-d*p*u;break;case"XZY":this._x=d*h*c-o*p*u,this._y=o*p*c-d*h*u,this._z=o*h*u+d*p*c,this._w=o*h*c+d*p*u;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],U=e[8],s=e[1],r=e[5],a=e[9],o=e[2],h=e[6],c=e[10],d=i+r+c;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-a)*p,this._y=(U-o)*p,this._z=(s-n)*p}else if(i>r&&i>c){let p=2*Math.sqrt(1+i-r-c);this._w=(h-a)/p,this._x=.25*p,this._y=(n+s)/p,this._z=(U+o)/p}else if(r>c){let p=2*Math.sqrt(1+r-i-c);this._w=(U-o)/p,this._x=(n+s)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+c-i-r);this._w=(s-n)/p,this._x=(U+o)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,U=t._z,s=t._w,r=e._x,a=e._y,o=e._z,h=e._w;return this._x=i*h+s*r+n*o-U*a,this._y=n*h+s*a+U*r-i*o,this._z=U*h+s*o+i*a-n*r,this._w=s*h-i*r-n*a-U*o,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,U=t._z,s=t._w,r=this.dot(t);r<0&&(i=-i,n=-n,U=-U,s=-s,r=-r);let a=1-e;if(r<.9995){let o=Math.acos(r),h=Math.sin(o);a=Math.sin(a*o)/h,e=Math.sin(e*o)/h,this._x=this._x*a+i*e,this._y=this._y*a+n*e,this._z=this._z*a+U*e,this._w=this._w*a+s*e,this._onChangeCallback()}else this._x=this._x*a+i*e,this._y=this._y*a+n*e,this._z=this._z*a+U*e,this._w=this._w*a+s*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),U=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),U*Math.sin(e),U*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,U=t.elements;return this.x=U[0]*e+U[3]*i+U[6]*n,this.y=U[1]*e+U[4]*i+U[7]*n,this.z=U[2]*e+U[5]*i+U[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,U=t.elements,s=1/(U[3]*e+U[7]*i+U[11]*n+U[15]);return this.x=(U[0]*e+U[4]*i+U[8]*n+U[12])*s,this.y=(U[1]*e+U[5]*i+U[9]*n+U[13])*s,this.z=(U[2]*e+U[6]*i+U[10]*n+U[14])*s,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,U=t.x,s=t.y,r=t.z,a=t.w,o=2*(s*n-r*i),h=2*(r*e-U*n),c=2*(U*i-s*e);return this.x=e+a*o+s*c-r*h,this.y=i+a*h+r*o-U*c,this.z=n+a*c+U*h-s*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,U=t.elements;return this.x=U[0]*e+U[4]*i+U[8]*n,this.y=U[1]*e+U[5]*i+U[9]*n,this.z=U[2]*e+U[6]*i+U[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,U=t.z,s=e.x,r=e.y,a=e.z;return this.x=n*a-U*r,this.y=U*s-i*a,this.z=i*r-n*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new T,Nd=new ti,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,U,s,r,a,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,U,s,r,a,o)}set(t,e,i,n,U,s,r,a,o){let h=this.elements;return h[0]=t,h[1]=n,h[2]=r,h[3]=e,h[4]=U,h[5]=a,h[6]=i,h[7]=s,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,U=this.elements,s=i[0],r=i[3],a=i[6],o=i[1],h=i[4],c=i[7],d=i[2],p=i[5],u=i[8],x=n[0],l=n[3],A=n[6],f=n[1],M=n[4],I=n[7],Z=n[2],$=n[5],m=n[8];return U[0]=s*x+r*f+a*Z,U[3]=s*l+r*M+a*$,U[6]=s*A+r*I+a*m,U[1]=o*x+h*f+c*Z,U[4]=o*l+h*M+c*$,U[7]=o*A+h*I+c*m,U[2]=d*x+p*f+u*Z,U[5]=d*l+p*M+u*$,U[8]=d*A+p*I+u*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],U=t[3],s=t[4],r=t[5],a=t[6],o=t[7],h=t[8];return e*s*h-e*r*o-i*U*h+i*r*a+n*U*o-n*s*a}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],U=t[3],s=t[4],r=t[5],a=t[6],o=t[7],h=t[8],c=h*s-r*o,d=r*a-h*U,p=o*U-s*a,u=e*c+i*d+n*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/u;return t[0]=c*x,t[1]=(n*o-h*i)*x,t[2]=(r*i-n*s)*x,t[3]=d*x,t[4]=(h*e-n*a)*x,t[5]=(n*U-r*e)*x,t[6]=p*x,t[7]=(i*a-o*e)*x,t[8]=(s*e-i*U)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,U,s,r){let a=Math.cos(U),o=Math.sin(U);return this.set(i*a,i*o,-i*(a*s+o*r)+s+t,-n*o,n*a,-n*(-o*s+a*r)+r+e,0,0,1),this}scale(t,e){return AU("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ta.makeScale(t,e)),this}rotate(t){return AU("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ta.makeRotation(-t)),this}translate(t,e){return AU("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ta=new Xt,Ed=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function op(){let B={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(n,U,s){return this.enabled===!1||U===s||!U||!s||(this.spaces[U].transfer===Ae&&(n.r=rn(n.r),n.g=rn(n.g),n.b=rn(n.b)),this.spaces[U].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[U].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ae&&(n.r=SB(n.r),n.g=SB(n.g),n.b=SB(n.b))),n},workingToColorSpace:function(n,U){return this.convert(n,this.workingColorSpace,U)},colorSpaceToWorking:function(n,U){return this.convert(n,U,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===hn?pU:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,U=this.workingColorSpace){return n.fromArray(this.spaces[U].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,U,s){return n.copy(this.spaces[s].fromXYZ).multiply(this.spaces[U].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return B.define({[Pn]:{primaries:t,whitePoint:i,transfer:pU,toXYZ:Ed,fromXYZ:yd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:Ed,fromXYZ:yd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),B}var Be=op();function rn(B){return B<.04045?B*.0773993808:Math.pow(B*.9478672986+.0521327014,2.4)}function SB(B){return B<.0031308?B*12.92:1.055*Math.pow(B,.41666)-.055}var lB,Ps=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lB===void 0&&(lB=vB("canvas")),lB.width=t.width,lB.height=t.height;let n=lB.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=lB}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vB("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),U=n.data;for(let s=0;s<U.length;s++)U[s]=rn(U[s]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rn(e[i]/255)*255):e[i]=rn(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dp=0,NB=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let U;if(Array.isArray(n)){U=[];for(let s=0,r=n.length;s<r;s++)n[s].isDataTexture?U.push(Fa(n[s].image)):U.push(Fa(n[s]))}else U=Fa(n);i.url=U}return e||(t.images[this.uuid]=i),i}};function Fa(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap?Ps.getDataURL(B):B.data?{data:Array.from(B.data),width:B.width,height:B.height,type:B.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var cp=0,Wa=new T,ci=class B extends Pi{constructor(t=B.DEFAULT_IMAGE,e=B.DEFAULT_MAPPING,i=Oi,n=Oi,U=Ve,s=Fi,r=Ci,a=mi,o=B.DEFAULT_ANISOTROPY,h=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=vn(),this.name="",this.source=new NB(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=U,this.minFilter=s,this.anisotropy=o,this.format=r,this.internalFormat=null,this.type=a,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Co)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case KB:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Hs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case KB:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Hs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=Co;ci.DEFAULT_ANISOTROPY=1;var ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,U=this.w,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n+s[12]*U,this.y=s[1]*e+s[5]*i+s[9]*n+s[13]*U,this.z=s[2]*e+s[6]*i+s[10]*n+s[14]*U,this.w=s[3]*e+s[7]*i+s[11]*n+s[15]*U,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,U,a=t.elements,o=a[0],h=a[4],c=a[8],d=a[1],p=a[5],u=a[9],x=a[2],l=a[6],A=a[10];if(Math.abs(h-d)<.01&&Math.abs(c-x)<.01&&Math.abs(u-l)<.01){if(Math.abs(h+d)<.1&&Math.abs(c+x)<.1&&Math.abs(u+l)<.1&&Math.abs(o+p+A-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(o+1)/2,I=(p+1)/2,Z=(A+1)/2,$=(h+d)/4,m=(c+x)/4,k=(u+l)/4;return M>I&&M>Z?M<.01?(i=0,n=.707106781,U=.707106781):(i=Math.sqrt(M),n=$/i,U=m/i):I>Z?I<.01?(i=.707106781,n=0,U=.707106781):(n=Math.sqrt(I),i=$/n,U=k/n):Z<.01?(i=.707106781,n=.707106781,U=0):(U=Math.sqrt(Z),i=m/U,n=k/U),this.set(i,n,U,e),this}let f=Math.sqrt((l-u)*(l-u)+(c-x)*(c-x)+(d-h)*(d-h));return Math.abs(f)<.001&&(f=1),this.x=(l-u)/f,this.y=(c-x)/f,this.z=(d-h)/f,this.w=Math.acos((o+p+A-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this.w=Ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this.w=Ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xs=class extends Pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let n=i.count;for(let U=0;U<n;U++)this.textures[U]=new ci({width:t,height:e,depth:i.depth}),this.textures[U].isRenderTargetTexture=!0,this.textures[U].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,U=this.textures.length;n<U;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new NB(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends Xs{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},uU=class extends ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vs=class extends ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qt=class B{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,U,s,r,a,o,h,c,d,p,u,x,l){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,U,s,r,a,o,h,c,d,p,u,x,l)}set(t,e,i,n,U,s,r,a,o,h,c,d,p,u,x,l){let A=this.elements;return A[0]=t,A[4]=e,A[8]=i,A[12]=n,A[1]=U,A[5]=s,A[9]=r,A[13]=a,A[2]=o,A[6]=h,A[10]=c,A[14]=d,A[3]=p,A[7]=u,A[11]=x,A[15]=l,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new B().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/pB.setFromMatrixColumn(t,0).length(),U=1/pB.setFromMatrixColumn(t,1).length(),s=1/pB.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*U,e[5]=i[5]*U,e[6]=i[6]*U,e[7]=0,e[8]=i[8]*s,e[9]=i[9]*s,e[10]=i[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,U=t.z,s=Math.cos(i),r=Math.sin(i),a=Math.cos(n),o=Math.sin(n),h=Math.cos(U),c=Math.sin(U);if(t.order==="XYZ"){let d=s*h,p=s*c,u=r*h,x=r*c;e[0]=a*h,e[4]=-a*c,e[8]=o,e[1]=p+u*o,e[5]=d-x*o,e[9]=-r*a,e[2]=x-d*o,e[6]=u+p*o,e[10]=s*a}else if(t.order==="YXZ"){let d=a*h,p=a*c,u=o*h,x=o*c;e[0]=d+x*r,e[4]=u*r-p,e[8]=s*o,e[1]=s*c,e[5]=s*h,e[9]=-r,e[2]=p*r-u,e[6]=x+d*r,e[10]=s*a}else if(t.order==="ZXY"){let d=a*h,p=a*c,u=o*h,x=o*c;e[0]=d-x*r,e[4]=-s*c,e[8]=u+p*r,e[1]=p+u*r,e[5]=s*h,e[9]=x-d*r,e[2]=-s*o,e[6]=r,e[10]=s*a}else if(t.order==="ZYX"){let d=s*h,p=s*c,u=r*h,x=r*c;e[0]=a*h,e[4]=u*o-p,e[8]=d*o+x,e[1]=a*c,e[5]=x*o+d,e[9]=p*o-u,e[2]=-o,e[6]=r*a,e[10]=s*a}else if(t.order==="YZX"){let d=s*a,p=s*o,u=r*a,x=r*o;e[0]=a*h,e[4]=x-d*c,e[8]=u*c+p,e[1]=c,e[5]=s*h,e[9]=-r*h,e[2]=-o*h,e[6]=p*c+u,e[10]=d-x*c}else if(t.order==="XZY"){let d=s*a,p=s*o,u=r*a,x=r*o;e[0]=a*h,e[4]=-c,e[8]=o*h,e[1]=d*c+x,e[5]=s*h,e[9]=p*c-u,e[2]=u*c-p,e[6]=r*h,e[10]=x*c+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hp,t,Ap)}lookAt(t,e,i){let n=this.elements;return ki.subVectors(t,e),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),xn.crossVectors(i,ki),xn.lengthSq()===0&&(Math.abs(i.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),xn.crossVectors(i,ki)),xn.normalize(),ds.crossVectors(ki,xn),n[0]=xn.x,n[4]=ds.x,n[8]=ki.x,n[1]=xn.y,n[5]=ds.y,n[9]=ki.y,n[2]=xn.z,n[6]=ds.z,n[10]=ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,U=this.elements,s=i[0],r=i[4],a=i[8],o=i[12],h=i[1],c=i[5],d=i[9],p=i[13],u=i[2],x=i[6],l=i[10],A=i[14],f=i[3],M=i[7],I=i[11],Z=i[15],$=n[0],m=n[4],k=n[8],_=n[12],R=n[1],S=n[5],q=n[9],v=n[13],K=n[2],z=n[6],E=n[10],N=n[14],L=n[3],W=n[7],O=n[11],Q=n[15];return U[0]=s*$+r*R+a*K+o*L,U[4]=s*m+r*S+a*z+o*W,U[8]=s*k+r*q+a*E+o*O,U[12]=s*_+r*v+a*N+o*Q,U[1]=h*$+c*R+d*K+p*L,U[5]=h*m+c*S+d*z+p*W,U[9]=h*k+c*q+d*E+p*O,U[13]=h*_+c*v+d*N+p*Q,U[2]=u*$+x*R+l*K+A*L,U[6]=u*m+x*S+l*z+A*W,U[10]=u*k+x*q+l*E+A*O,U[14]=u*_+x*v+l*N+A*Q,U[3]=f*$+M*R+I*K+Z*L,U[7]=f*m+M*S+I*z+Z*W,U[11]=f*k+M*q+I*E+Z*O,U[15]=f*_+M*v+I*N+Z*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],U=t[12],s=t[1],r=t[5],a=t[9],o=t[13],h=t[2],c=t[6],d=t[10],p=t[14],u=t[3],x=t[7],l=t[11],A=t[15],f=a*p-o*d,M=r*p-o*c,I=r*d-a*c,Z=s*p-o*h,$=s*d-a*h,m=s*c-r*h;return e*(x*f-l*M+A*I)-i*(u*f-l*Z+A*$)+n*(u*M-x*Z+A*m)-U*(u*I-x*$+l*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],U=t[1],s=t[5],r=t[9],a=t[2],o=t[6],h=t[10];return e*(s*h-r*o)-i*(U*h-r*a)+n*(U*o-s*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],U=t[3],s=t[4],r=t[5],a=t[6],o=t[7],h=t[8],c=t[9],d=t[10],p=t[11],u=t[12],x=t[13],l=t[14],A=t[15],f=e*r-i*s,M=e*a-n*s,I=e*o-U*s,Z=i*a-n*r,$=i*o-U*r,m=n*o-U*a,k=h*x-c*u,_=h*l-d*u,R=h*A-p*u,S=c*l-d*x,q=c*A-p*x,v=d*A-p*l,K=f*v-M*q+I*S+Z*R-$*_+m*k;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/K;return t[0]=(r*v-a*q+o*S)*z,t[1]=(n*q-i*v-U*S)*z,t[2]=(x*m-l*$+A*Z)*z,t[3]=(d*$-c*m-p*Z)*z,t[4]=(a*R-s*v-o*_)*z,t[5]=(e*v-n*R+U*_)*z,t[6]=(l*I-u*m-A*M)*z,t[7]=(h*m-d*I+p*M)*z,t[8]=(s*q-r*R+o*k)*z,t[9]=(i*R-e*q-U*k)*z,t[10]=(u*$-x*I+A*f)*z,t[11]=(c*I-h*$-p*f)*z,t[12]=(r*_-s*S-a*k)*z,t[13]=(e*S-i*_+n*k)*z,t[14]=(x*M-u*Z-l*f)*z,t[15]=(h*Z-c*M+d*f)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,U=t.z;return e[0]*=i,e[4]*=n,e[8]*=U,e[1]*=i,e[5]*=n,e[9]*=U,e[2]*=i,e[6]*=n,e[10]*=U,e[3]*=i,e[7]*=n,e[11]*=U,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),U=1-i,s=t.x,r=t.y,a=t.z,o=U*s,h=U*r;return this.set(o*s+i,o*r-n*a,o*a+n*r,0,o*r+n*a,h*r+i,h*a-n*s,0,o*a-n*r,h*a+n*s,U*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,U,s){return this.set(1,i,U,0,t,1,s,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,U=e._x,s=e._y,r=e._z,a=e._w,o=U+U,h=s+s,c=r+r,d=U*o,p=U*h,u=U*c,x=s*h,l=s*c,A=r*c,f=a*o,M=a*h,I=a*c,Z=i.x,$=i.y,m=i.z;return n[0]=(1-(x+A))*Z,n[1]=(p+I)*Z,n[2]=(u-M)*Z,n[3]=0,n[4]=(p-I)*$,n[5]=(1-(d+A))*$,n[6]=(l+f)*$,n[7]=0,n[8]=(u+M)*m,n[9]=(l-f)*m,n[10]=(1-(d+x))*m,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let U=this.determinantAffine();if(U===0)return i.set(1,1,1),e.identity(),this;let s=pB.set(n[0],n[1],n[2]).length(),r=pB.set(n[4],n[5],n[6]).length(),a=pB.set(n[8],n[9],n[10]).length();U<0&&(s=-s),vi.copy(this);let o=1/s,h=1/r,c=1/a;return vi.elements[0]*=o,vi.elements[1]*=o,vi.elements[2]*=o,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=c,vi.elements[9]*=c,vi.elements[10]*=c,e.setFromRotationMatrix(vi),i.x=s,i.y=r,i.z=a,this}makePerspective(t,e,i,n,U,s,r=_i,a=!1){let o=this.elements,h=2*U/(e-t),c=2*U/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),u,x;if(a)u=U/(s-U),x=s*U/(s-U);else if(r===_i)u=-(s+U)/(s-U),x=-2*s*U/(s-U);else if(r===qB)u=-s/(s-U),x=-s*U/(s-U);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return o[0]=h,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=c,o[9]=p,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=x,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,i,n,U,s,r=_i,a=!1){let o=this.elements,h=2/(e-t),c=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),u,x;if(a)u=1/(s-U),x=s/(s-U);else if(r===_i)u=-2/(s-U),x=-(s+U)/(s-U);else if(r===qB)u=-1/(s-U),x=-U/(s-U);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return o[0]=h,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=c,o[9]=0,o[13]=p,o[2]=0,o[6]=0,o[10]=u,o[14]=x,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},pB=new T,vi=new Qt,hp=new T(0,0,0),Ap=new T(1,1,1),xn=new T,ds=new T,ki=new T,Jd=new Qt,Td=new ti,hi=class B{constructor(t=0,e=0,i=0,n=B.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,U=n[0],s=n[4],r=n[8],a=n[1],o=n[5],h=n[9],c=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(Ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,U)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(a,o)):(this._y=Math.atan2(-c,U),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-s,o)):(this._y=0,this._z=Math.atan2(a,U));break;case"ZYX":this._y=Math.asin(-Ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(a,U)):(this._x=0,this._z=Math.atan2(-s,o));break;case"YZX":this._z=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-c,U)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-Ue(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(r,U)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Td.setFromEuler(this),this.setFromQuaternion(Td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var EB=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lp=0,Fd=new T,uB=new ti,en=new Qt,cs=new T,sU=new T,pp=new T,up=new ti,Wd=new T(1,0,0),jd=new T(0,1,0),zd=new T(0,0,1),Hd={type:"added"},mp={type:"removed"},mB={type:"childadded",child:null},ja={type:"childremoved",child:null},je=class B extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=B.DEFAULT_UP.clone();let t=new T,e=new hi,i=new ti,n=new T(1,1,1);function U(){i.setFromEuler(e,!1)}function s(){e.setFromQuaternion(i,void 0,!1)}e._onChange(U),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Xt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=B.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=B.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new EB,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return uB.setFromAxisAngle(t,e),this.quaternion.multiply(uB),this}rotateOnWorldAxis(t,e){return uB.setFromAxisAngle(t,e),this.quaternion.premultiply(uB),this}rotateX(t){return this.rotateOnAxis(Wd,t)}rotateY(t){return this.rotateOnAxis(jd,t)}rotateZ(t){return this.rotateOnAxis(zd,t)}translateOnAxis(t,e){return Fd.copy(t).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wd,t)}translateY(t){return this.translateOnAxis(jd,t)}translateZ(t){return this.translateOnAxis(zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?cs.copy(t):cs.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),sU.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(sU,cs,this.up):en.lookAt(cs,sU,this.up),this.quaternion.setFromRotationMatrix(en),n&&(en.extractRotation(n.matrixWorld),uB.setFromRotationMatrix(en),this.quaternion.premultiply(uB.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hd),mB.child=t,this.dispatchEvent(mB),mB.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mp),ja.child=t,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),en.multiply(t.parent.matrixWorld)),t.applyMatrix4(en),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hd),mB.child=t,this.dispatchEvent(mB),mB.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let U=0,s=n.length;U<s;U++)n[U].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sU,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sU,up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,U=this.matrix.elements;U[12]+=e-U[0]*e-U[4]*i-U[8]*n,U[13]+=i-U[1]*e-U[5]*i-U[9]*n,U[14]+=n-U[2]*e-U[6]*i-U[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let U=this.children;for(let s=0,r=U.length;s<r;s++)U[s].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(r=>({...r})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function U(r,a){return r[a.uuid]===void 0&&(r[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=U(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let a=r.shapes;if(Array.isArray(a))for(let o=0,h=a.length;o<h;o++){let c=a[o];U(t.shapes,c)}else U(t.shapes,a)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(U(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let a=0,o=this.material.length;a<o;a++)r.push(U(t.materials,this.material[a]));n.material=r}else n.material=U(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){let a=this.animations[r];n.animations.push(U(t.animations,a))}}if(e){let r=s(t.geometries),a=s(t.materials),o=s(t.textures),h=s(t.images),c=s(t.shapes),d=s(t.skeletons),p=s(t.animations),u=s(t.nodes);r.length>0&&(i.geometries=r),a.length>0&&(i.materials=a),o.length>0&&(i.textures=o),h.length>0&&(i.images=h),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),u.length>0&&(i.nodes=u)}return i.object=n,i;function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};je.DEFAULT_UP=new T(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},fp={type:"move"},yB=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,U=null,s=null,r=this._targetRay,a=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){s=!0;for(let x of t.hand.values()){let l=e.getJointPose(x,i),A=this._getHandJoint(o,x);l!==null&&(A.matrix.fromArray(l.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=l.radius),A.visible=l!==null}let h=o.joints["index-finger-tip"],c=o.joints["thumb-tip"],d=h.position.distanceTo(c.position),p=.02,u=.005;o.inputState.pinching&&d>p+u?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&d<=p-u&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(U=e.getPose(t.gripSpace,i),U!==null&&(a.matrix.fromArray(U.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,U.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(U.linearVelocity)):a.hasLinearVelocity=!1,U.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(U.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));r!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&U!==null&&(n=U),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(fp)))}return r!==null&&(r.visible=n!==null),a!==null&&(a.visible=U!==null),o!==null&&(o.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function za(B,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?B+(t-B)*6*e:e<1/2?t:e<2/3?B+(t-B)*6*(2/3-e):B}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Be.workingColorSpace){return this.r=t,this.g=e,this.b=i,Be.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Be.workingColorSpace){if(t=sp(t,1),e=Ue(e,0,1),i=Ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let U=i<=.5?i*(1+e):i+e-i*e,s=2*i-U;this.r=za(s,U,t+1/3),this.g=za(s,U,t),this.b=za(s,U,t-1/3)}return Be.colorSpaceToWorking(this,n),this}setStyle(t,e=oi){function i(U){U!==void 0&&parseFloat(U)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let U,s=n[1],r=n[2];switch(s){case"rgb":case"rgba":if(U=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(U[4]),this.setRGB(Math.min(255,parseInt(U[1],10))/255,Math.min(255,parseInt(U[2],10))/255,Math.min(255,parseInt(U[3],10))/255,e);if(U=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(U[4]),this.setRGB(Math.min(100,parseFloat(U[1]))/100,Math.min(100,parseFloat(U[2]))/100,Math.min(100,parseFloat(U[3]))/100,e);break;case"hsl":case"hsla":if(U=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(U[4]),this.setHSL(parseFloat(U[1])/360,parseFloat(U[2])/100,parseFloat(U[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let U=n[1],s=U.length;if(s===3)return this.setRGB(parseInt(U.charAt(0),16)/15,parseInt(U.charAt(1),16)/15,parseInt(U.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(U,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let i=Yc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rn(t.r),this.g=rn(t.g),this.b=rn(t.b),this}copyLinearToSRGB(t){return this.r=SB(t.r),this.g=SB(t.g),this.b=SB(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return Be.workingToColorSpace(De.copy(this),t),Math.round(Ue(De.r*255,0,255))*65536+Math.round(Ue(De.g*255,0,255))*256+Math.round(Ue(De.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(De.copy(this),e);let i=De.r,n=De.g,U=De.b,s=Math.max(i,n,U),r=Math.min(i,n,U),a,o,h=(r+s)/2;if(r===s)a=0,o=0;else{let c=s-r;switch(o=h<=.5?c/(s+r):c/(2-s-r),s){case i:a=(n-U)/c+(n<U?6:0);break;case n:a=(U-i)/c+2;break;case U:a=(i-n)/c+4;break}a/=6}return t.h=a,t.s=o,t.l=h,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=oi){Be.workingToColorSpace(De.copy(this),t);let e=De.r,i=De.g,n=De.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(hs);let i=ya(kn.h,hs.h,e),n=ya(kn.s,hs.s,e),U=ya(kn.l,hs.l,e);return this.setHSL(i,n,U),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,U=t.elements;return this.r=U[0]*e+U[3]*i+U[6]*n,this.g=U[1]*e+U[4]*i+U[7]*n,this.b=U[2]*e+U[5]*i+U[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Ht;Ht.NAMES=Yc;var bn=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gi=new T,nn=new T,Ha=new T,Bn=new T,fB=new T,xB=new T,Ld=new T,La=new T,Oa=new T,Pa=new T,Xa=new ce,Va=new ce,wa=new ce,$n=class B{constructor(t=new T,e=new T,i=new T){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Gi.subVectors(t,e),n.cross(Gi);let U=n.lengthSq();return U>0?n.multiplyScalar(1/Math.sqrt(U)):n.set(0,0,0)}static getBarycoord(t,e,i,n,U){Gi.subVectors(n,e),nn.subVectors(i,e),Ha.subVectors(t,e);let s=Gi.dot(Gi),r=Gi.dot(nn),a=Gi.dot(Ha),o=nn.dot(nn),h=nn.dot(Ha),c=s*o-r*r;if(c===0)return U.set(0,0,0),null;let d=1/c,p=(o*a-r*h)*d,u=(s*h-r*a)*d;return U.set(1-p-u,u,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,i,n,U,s,r,a){return this.getBarycoord(t,e,i,n,Bn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(U,Bn.x),a.addScaledVector(s,Bn.y),a.addScaledVector(r,Bn.z),a)}static getInterpolatedAttribute(t,e,i,n,U,s){return Xa.setScalar(0),Va.setScalar(0),wa.setScalar(0),Xa.fromBufferAttribute(t,e),Va.fromBufferAttribute(t,i),wa.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(Xa,U.x),s.addScaledVector(Va,U.y),s.addScaledVector(wa,U.z),s}static isFrontFacing(t,e,i,n){return Gi.subVectors(i,e),nn.subVectors(t,e),Gi.cross(nn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Gi.cross(nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return B.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return B.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,U){return B.getInterpolation(t,this.a,this.b,this.c,e,i,n,U)}containsPoint(t){return B.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return B.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,U=this.c,s,r;fB.subVectors(n,i),xB.subVectors(U,i),La.subVectors(t,i);let a=fB.dot(La),o=xB.dot(La);if(a<=0&&o<=0)return e.copy(i);Oa.subVectors(t,n);let h=fB.dot(Oa),c=xB.dot(Oa);if(h>=0&&c<=h)return e.copy(n);let d=a*c-h*o;if(d<=0&&a>=0&&h<=0&&a-h>0)return s=a/(a-h),e.copy(i).addScaledVector(fB,s);Pa.subVectors(t,U);let p=fB.dot(Pa),u=xB.dot(Pa);if(u>=0&&p<=u)return e.copy(U);let x=p*o-a*u;if(x<=0&&o>=0&&u<=0)return r=o/(o-u),e.copy(i).addScaledVector(xB,r);let l=h*u-p*c;if(l<=0&&c-h>=0&&p-u>=0)return Ld.subVectors(U,n),r=(c-h)/(c-h+(p-u)),e.copy(n).addScaledVector(Ld,r);let A=1/(l+x+d);return s=x*A,r=d*A,e.copy(i).addScaledVector(fB,s).addScaledVector(xB,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let U=i.getAttribute("position");if(e===!0&&U!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let s=0,r=U.count;s<r;s++)t.isMesh===!0?t.getVertexPosition(s,Ni):Ni.fromBufferAttribute(U,s),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),As.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),As.copy(i.boundingBox)),As.applyMatrix4(t.matrixWorld),this.union(As)}let n=t.children;for(let U=0,s=n.length;U<s;U++)this.expandByObject(n[U],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rU),ls.subVectors(this.max,rU),kB.subVectors(t.a,rU),IB.subVectors(t.b,rU),RB.subVectors(t.c,rU),In.subVectors(IB,kB),Rn.subVectors(RB,IB),zn.subVectors(kB,RB);let e=[0,-In.z,In.y,0,-Rn.z,Rn.y,0,-zn.z,zn.y,In.z,0,-In.x,Rn.z,0,-Rn.x,zn.z,0,-zn.x,-In.y,In.x,0,-Rn.y,Rn.x,0,-zn.y,zn.x,0];return!Qa(e,kB,IB,RB,ls)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,kB,IB,RB,ls))?!1:(ps.crossVectors(In,Rn),e=[ps.x,ps.y,ps.z],Qa(e,kB,IB,RB,ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new T,new T,new T,new T,new T,new T,new T,new T],Ni=new T,As=new Ri,kB=new T,IB=new T,RB=new T,In=new T,Rn=new T,zn=new T,rU=new T,ls=new T,ps=new T,Hn=new T;function Qa(B,t,e,i,n){for(let U=0,s=B.length-3;U<=s;U+=3){Hn.fromArray(B,U);let r=n.x*Math.abs(Hn.x)+n.y*Math.abs(Hn.y)+n.z*Math.abs(Hn.z),a=t.dot(Hn),o=e.dot(Hn),h=i.dot(Hn);if(Math.max(-Math.max(a,o,h),Math.min(a,o,h))>r)return!1}return!0}var Se=new T,us=new Jt,xp=0,Yt=class extends Pi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fo,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=t!==void 0?zo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,U=this.itemSize;n<U;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)us.fromBufferAttribute(this,e),us.applyMatrix3(t),this.setXY(e,us.x,us.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,U){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),U=this._normalize(U)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=U,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ap(t,this.array)}};var mU=class extends Yt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fU=class extends Yt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Pt=class extends Yt{constructor(t,e,i){super(new Float32Array(t),e,i)}},kp=new Ri,aU=new T,Ya=new T,yi=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):kp.setFromPoints(t).getCenter(i);let n=0;for(let U=0,s=t.length;U<s;U++)n=Math.max(n,i.distanceToSquared(t[U]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aU.subVectors(t,this.center);let e=aU.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(aU,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aU.copy(t.center).add(Ya)),this.expandByPoint(aU.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ip=0,Zi=new Qt,Da=new je,gB=new T,Ii=new Ri,oU=new Ri,Te=new T,re=class B extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bp(t)?fU:mU)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let U=new Xt().getNormalMatrix(t);i.applyNormalMatrix(U),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zi.makeRotationFromQuaternion(t),this.applyMatrix4(Zi),this}rotateX(t){return Zi.makeRotationX(t),this.applyMatrix4(Zi),this}rotateY(t){return Zi.makeRotationY(t),this.applyMatrix4(Zi),this}rotateZ(t){return Zi.makeRotationZ(t),this.applyMatrix4(Zi),this}translate(t,e,i){return Zi.makeTranslation(t,e,i),this.applyMatrix4(Zi),this}scale(t,e,i){return Zi.makeScale(t,e,i),this.applyMatrix4(Zi),this}lookAt(t){return Da.lookAt(t),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gB).negate(),this.translate(gB.x,gB.y,gB.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,U=t.length;n<U;n++){let s=t[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Pt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let U=t[n];e.setXYZ(n,U.x,U.y,U.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let U=e[i];Ii.setFromBufferAttribute(U),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let U=0,s=e.length;U<s;U++){let r=e[U];oU.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(Ii.min,oU.min),Ii.expandByPoint(Te),Te.addVectors(Ii.max,oU.max),Ii.expandByPoint(Te)):(Ii.expandByPoint(oU.min),Ii.expandByPoint(oU.max))}Ii.getCenter(i);let n=0;for(let U=0,s=t.count;U<s;U++)Te.fromBufferAttribute(t,U),n=Math.max(n,i.distanceToSquared(Te));if(e)for(let U=0,s=e.length;U<s;U++){let r=e[U],a=this.morphTargetsRelative;for(let o=0,h=r.count;o<h;o++)Te.fromBufferAttribute(r,o),a&&(gB.fromBufferAttribute(t,o),Te.add(gB)),n=Math.max(n,i.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,U=e.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new Yt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let r=[],a=[],o=new Uint8Array(i.count);for(let _=0;_<i.count;_++)r[_]=new T,a[_]=new T;let h=new T,c=new T,d=new T,p=new Jt,u=new Jt,x=new Jt,l=new T,A=new T;function f(_,R,S){o[_]=o[R]=o[S]=1,h.fromBufferAttribute(i,_),c.fromBufferAttribute(i,R),d.fromBufferAttribute(i,S),p.fromBufferAttribute(U,_),u.fromBufferAttribute(U,R),x.fromBufferAttribute(U,S),c.sub(h),d.sub(h),u.sub(p),x.sub(p);let q=1/(u.x*x.y-x.x*u.y);isFinite(q)&&(l.copy(c).multiplyScalar(x.y).addScaledVector(d,-u.y).multiplyScalar(q),A.copy(d).multiplyScalar(u.x).addScaledVector(c,-x.x).multiplyScalar(q),r[_].add(l),r[R].add(l),r[S].add(l),a[_].add(A),a[R].add(A),a[S].add(A))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let _=0,R=M.length;_<R;++_){let S=M[_],q=S.start,v=S.count;for(let K=q,z=q+v;K<z;K+=3)f(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let I=new T,Z=new T,$=new T,m=new T;function k(_){$.fromBufferAttribute(n,_),m.copy($);let R=r[_];I.copy(R),I.sub($.multiplyScalar($.dot(R))).normalize(),Z.crossVectors(m,R);let q=Z.dot(a[_])<0?-1:1;s.setXYZW(_,I.x,I.y,I.z,q)}for(let _=0,R=i.count;_<R;++_)o[_]&&k(_);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Yt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new T,U=new T,s=new T,r=new T,a=new T,o=new T,h=new T,c=new T;if(t)for(let d=0,p=t.count;d<p;d+=3){let u=t.getX(d+0),x=t.getX(d+1),l=t.getX(d+2);n.fromBufferAttribute(e,u),U.fromBufferAttribute(e,x),s.fromBufferAttribute(e,l),h.subVectors(s,U),c.subVectors(n,U),h.cross(c),r.fromBufferAttribute(i,u),a.fromBufferAttribute(i,x),o.fromBufferAttribute(i,l),r.add(h),a.add(h),o.add(h),i.setXYZ(u,r.x,r.y,r.z),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(l,o.x,o.y,o.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),U.fromBufferAttribute(e,d+1),s.fromBufferAttribute(e,d+2),h.subVectors(s,U),c.subVectors(n,U),h.cross(c),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(r,a){let o=r.array,h=r.itemSize,c=r.normalized,d=new o.constructor(a.length*h),p=0,u=0;for(let x=0,l=a.length;x<l;x++){r.isInterleavedBufferAttribute?p=a[x]*r.data.stride+r.offset:p=a[x]*h;for(let A=0;A<h;A++)d[u++]=o[p++]}return new Yt(d,h,c)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new B,i=this.index.array,n=this.attributes;for(let r in n){let a=n[r],o=t(a,i);e.setAttribute(r,o)}let U=this.morphAttributes;for(let r in U){let a=[],o=U[r];for(let h=0,c=o.length;h<c;h++){let d=o[h],p=t(d,i);a.push(p)}e.morphAttributes[r]=a}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let r=0,a=s.length;r<a;r++){let o=s[r];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let o in a)a[o]!==void 0&&(t[o]=a[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let a in i){let o=i[a];t.data.attributes[a]=o.toJSON(t.data)}let n={},U=!1;for(let a in this.morphAttributes){let o=this.morphAttributes[a],h=[];for(let c=0,d=o.length;c<d;c++){let p=o[c];h.push(p.toJSON(t.data))}h.length>0&&(n[a]=h,U=!0)}U&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let o in n){let h=n[o];this.setAttribute(o,h.clone(e))}let U=t.morphAttributes;for(let o in U){let h=[],c=U[o];for(let d=0,p=c.length;d<p;d++)h.push(c[d].clone(e));this.morphAttributes[o]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let o=0,h=s.length;o<h;o++){let c=s[o];this.addGroup(c.start,c.count,c.materialIndex)}let r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fo,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,U=this.stride;n<U;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Od(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Od(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Od(B){return B.buffer._uuid===void 0&&(B.buffer._uuid=vn()),B.byteOffset===0&&B.byteLength===B.buffer.byteLength?B.buffer._uuid:B.buffer._uuid+":"+B.byteOffset+":"+B.byteLength}var to=new T,Rp=new T,gp=new Xt,Ei=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=to.subVectors(i,e).cross(Rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(to),U=this.normal.dot(n);if(U===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/U;return i===!0&&(s<0||s>1)?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gp.getNormalMatrix(t),n=this.coplanarPoint(to).applyMatrix4(t),U=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(U),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$p=0,on=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=zB,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=NU,this.blendEquation=eB,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=CB,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(U=>U.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(U){let s=[];for(let r in U){let a=U[r];delete a.metadata,s.push(a)}return s}if(e){let U=n(t.textures),s=n(t.images);U.length>0&&(i.textures=U),s.length>0&&(i.images=s)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ei().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let U=0;U!==n;++U)i[U]=e[U].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var sn=new T,eo=new T,ms=new T,fs=new T,Vn=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){eo.copy(t).add(e).multiplyScalar(.5),ms.copy(e).sub(t).normalize(),fs.copy(this.origin).sub(eo);let U=t.distanceTo(e)*.5,s=-this.direction.dot(ms),r=fs.dot(this.direction),a=-fs.dot(ms),o=fs.lengthSq(),h=Math.abs(1-s*s),c,d,p,u;if(h>0)if(c=s*a-r,d=s*r-a,u=U*h,c>=0)if(d>=-u)if(d<=u){let x=1/h;c*=x,d*=x,p=c*(c+s*d+2*r)+d*(s*c+d+2*a)+o}else d=U,c=Math.max(0,-(s*d+r)),p=-c*c+d*(d+2*a)+o;else d=-U,c=Math.max(0,-(s*d+r)),p=-c*c+d*(d+2*a)+o;else d<=-u?(c=Math.max(0,-(-s*U+r)),d=c>0?-U:Math.min(Math.max(-U,-a),U),p=-c*c+d*(d+2*a)+o):d<=u?(c=0,d=Math.min(Math.max(-U,-a),U),p=d*(d+2*a)+o):(c=Math.max(0,-(s*U+r)),d=c>0?U:Math.min(Math.max(-U,-a),U),p=-c*c+d*(d+2*a)+o);else d=s>0?-U:U,c=Math.max(0,-(s*d+r)),p=-c*c+d*(d+2*a)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,c),n&&n.copy(eo).addScaledVector(ms,d),p}intersectSphere(t,e){if(t.radius<0)return null;sn.subVectors(t.center,this.origin);let i=sn.dot(this.direction),n=sn.dot(sn)-i*i,U=t.radius*t.radius;if(n>U)return null;let s=Math.sqrt(U-n),r=i-s,a=i+s;return a<0?null:r<0?this.at(a,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,U,s,r,a,o=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return o>=0?(i=(t.min.x-d.x)*o,n=(t.max.x-d.x)*o):(i=(t.max.x-d.x)*o,n=(t.min.x-d.x)*o),h>=0?(U=(t.min.y-d.y)*h,s=(t.max.y-d.y)*h):(U=(t.max.y-d.y)*h,s=(t.min.y-d.y)*h),i>s||U>n||((U>i||isNaN(i))&&(i=U),(s<n||isNaN(n))&&(n=s),c>=0?(r=(t.min.z-d.z)*c,a=(t.max.z-d.z)*c):(r=(t.max.z-d.z)*c,a=(t.min.z-d.z)*c),i>a||r>n)||((r>i||i!==i)&&(i=r),(a<n||n!==n)&&(n=a),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,i,n,U){let s=this.origin,r=this.direction,a=r.x,o=r.y,h=r.z,c=t.x-s.x,d=t.y-s.y,p=t.z-s.z,u=e.x-s.x,x=e.y-s.y,l=e.z-s.z,A=i.x-s.x,f=i.y-s.y,M=i.z-s.z,I=Math.abs(a),Z=Math.abs(o),$=Math.abs(h),m,k,_,R,S,q,v,K,z,E,N,L;if(I>=Z&&I>=$?(_=a,q=c,z=u,L=A,a>=0?(m=o,k=h,R=d,S=p,v=x,K=l,E=f,N=M):(m=h,k=o,R=p,S=d,v=l,K=x,E=M,N=f)):Z>=$?(_=o,q=d,z=x,L=f,o>=0?(m=h,k=a,R=p,S=c,v=l,K=u,E=M,N=A):(m=a,k=h,R=c,S=p,v=u,K=l,E=A,N=M)):(_=h,q=p,z=l,L=M,h>=0?(m=a,k=o,R=c,S=d,v=u,K=x,E=A,N=f):(m=o,k=a,R=d,S=c,v=x,K=u,E=f,N=A)),_===0)return null;let W=m/_,O=k/_,Q=1/_,Ut=R-W*q,bt=S-O*q,j=v-W*z,H=K-O*z,Bt=E-W*L,at=N-O*L,st=Bt*H-at*j,It=Ut*at-bt*Bt,zt=j*bt-H*Ut;if(n){if(st<0||It<0||zt<0)return null}else if((st<0||It<0||zt<0)&&(st>0||It>0||zt>0))return null;let ft=st+It+zt;if(ft===0)return null;let yt=Q*(st*q+It*z+zt*L);return(ft>0?yt<0:yt>0)?null:this.at(yt/ft,U)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xi=class extends on{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pd=new Qt,Ln=new Vn,xs=new yi,Xd=new T,ks=new T,Is=new T,Rs=new T,io=new T,gs=new T,Vd=new T,$s=new T,jt=class extends je{constructor(t=new re,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let U=0,s=n.length;U<s;U++){let r=n[U].name||String(U);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=U}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,U=i.morphAttributes.position,s=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let r=this.morphTargetInfluences;if(U&&r){gs.set(0,0,0);for(let a=0,o=U.length;a<o;a++){let h=r[a],c=U[a];h!==0&&(io.fromBufferAttribute(c,t),s?gs.addScaledVector(io,h):gs.addScaledVector(io.sub(e),h))}e.add(gs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,U=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xs.copy(i.boundingSphere),xs.applyMatrix4(U),Ln.copy(t.ray).recast(t.near),!(xs.containsPoint(Ln.origin)===!1&&(Ln.intersectSphere(xs,Xd)===null||Ln.origin.distanceToSquared(Xd)>(t.far-t.near)**2))&&(Pd.copy(U).invert(),Ln.copy(t.ray).applyMatrix4(Pd),!(i.boundingBox!==null&&Ln.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ln)))}_computeIntersections(t,e,i){let n,U=this.geometry,s=this.material,r=U.index,a=U.attributes.position,o=U.attributes.uv,h=U.attributes.uv1,c=U.attributes.normal,d=U.groups,p=U.drawRange;if(r!==null)if(Array.isArray(s))for(let u=0,x=d.length;u<x;u++){let l=d[u],A=s[l.materialIndex],f=Math.max(l.start,p.start),M=Math.min(r.count,Math.min(l.start+l.count,p.start+p.count));for(let I=f,Z=M;I<Z;I+=3){let $=r.getX(I),m=r.getX(I+1),k=r.getX(I+2);n=bs(this,A,t,i,o,h,c,$,m,k),n&&(n.faceIndex=Math.floor(I/3),n.face.materialIndex=l.materialIndex,e.push(n))}}else{let u=Math.max(0,p.start),x=Math.min(r.count,p.start+p.count);for(let l=u,A=x;l<A;l+=3){let f=r.getX(l),M=r.getX(l+1),I=r.getX(l+2);n=bs(this,s,t,i,o,h,c,f,M,I),n&&(n.faceIndex=Math.floor(l/3),e.push(n))}}else if(a!==void 0)if(Array.isArray(s))for(let u=0,x=d.length;u<x;u++){let l=d[u],A=s[l.materialIndex],f=Math.max(l.start,p.start),M=Math.min(a.count,Math.min(l.start+l.count,p.start+p.count));for(let I=f,Z=M;I<Z;I+=3){let $=I,m=I+1,k=I+2;n=bs(this,A,t,i,o,h,c,$,m,k),n&&(n.faceIndex=Math.floor(I/3),n.face.materialIndex=l.materialIndex,e.push(n))}}else{let u=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let l=u,A=x;l<A;l+=3){let f=l,M=l+1,I=l+2;n=bs(this,s,t,i,o,h,c,f,M,I),n&&(n.faceIndex=Math.floor(l/3),e.push(n))}}}};function bp(B,t,e,i,n,U,s,r){let a;if(t.side===ve?a=i.intersectTriangle(s,U,n,!0,r):a=i.intersectTriangle(n,U,s,t.side===Kn,r),a===null)return null;$s.copy(r),$s.applyMatrix4(B.matrixWorld);let o=e.ray.origin.distanceTo($s);return o<e.near||o>e.far?null:{distance:o,point:$s.clone(),object:B}}function bs(B,t,e,i,n,U,s,r,a,o){B.getVertexPosition(r,ks),B.getVertexPosition(a,Is),B.getVertexPosition(o,Rs);let h=bp(B,t,e,i,ks,Is,Rs,Vd);if(h){let c=new T;$n.getBarycoord(Vd,ks,Is,Rs,c),n&&(h.uv=$n.getInterpolatedAttribute(n,r,a,o,c,new Jt)),U&&(h.uv1=$n.getInterpolatedAttribute(U,r,a,o,c,new Jt)),s&&(h.normal=$n.getInterpolatedAttribute(s,r,a,o,c,new T),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:r,b:a,c:o,normal:new T,materialIndex:0};$n.getNormal(ks,Is,Rs,d.normal),h.face=d,h.barycoord=c}return h}var dU=new ce,wd=new ce,Qd=new ce,Mp=new ce,Yd=new Qt,Ms=new T,no=new yi,Dd=new Qt,Bo=new Vn,xU=class extends jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=so,this.bindMatrix=new Qt,this.bindMatrixInverse=new Qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ms),this.boundingBox.expandByPoint(Ms)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ms),this.boundingSphere.expandByPoint(Ms)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),t.ray.intersectsSphere(no)!==!1&&(Dd.copy(n).invert(),Bo.copy(t.ray).applyMatrix4(Dd),!(this.boundingBox!==null&&Bo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let U=1/t.manhattanLength();U!==1/0?t.multiplyScalar(U):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===so?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yc?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;wd.fromBufferAttribute(n.attributes.skinIndex,t),Qd.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(dU.copy(e),e.set(0,0,0,0)):(dU.set(e.x,e.y,e.z,1),e.set(0,0,0)),dU.applyMatrix4(this.bindMatrix);for(let U=0;U<4;U++){let s=Qd.getComponent(U);if(s!==0){let r=wd.getComponent(U);Yd.multiplyMatrices(i.bones[r].matrixWorld,i.boneInverses[r]),e.addScaledVector(Mp.copy(dU).applyMatrix4(Yd),s)}}return e.isVector4&&(e.w=dU.w),e.applyMatrix4(this.bindMatrixInverse)}},JB=class extends je{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mn=class extends ci{constructor(t=null,e=1,i=1,n,U,s,r,a,o=Fe,h=Fe,c,d){super(null,s,r,a,o,h,n,U,c,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tc=new Qt,Zp=new Qt,kU=class B{constructor(t=[],e=[]){this.uuid=vn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Qt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let U=0,s=t.length;U<s;U++){let r=t[U]?t[U].matrixWorld:Zp;tc.multiplyMatrices(r,e[U]),tc.toArray(i,U*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new B(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Mn(e,t,t,Ci,bi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let U=t.bones[i],s=e[U];s===void 0&&(Wt("Skeleton: No bone found with UUID:",U),s=new JB),this.bones.push(s),this.boneInverses.push(new Qt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,U=e.length;n<U;n++){let s=e[n];t.bones.push(s.uuid);let r=i[n];t.boneInverses.push(r.toArray())}return t}},IU=class extends Yt{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$B=new Qt,ec=new Qt,Zs=[],ic=new Ri,_p=new Qt,cU=new jt,hU=new yi,dn=class extends jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new IU(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,_p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$B),ic.copy(t.boundingBox).applyMatrix4($B),this.boundingBox.union(ic)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$B),hU.copy(t.boundingSphere).applyMatrix4($B),this.boundingSphere.union(hU)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,U=i.length+1,s=t*U+1;for(let r=0;r<i.length;r++)i[r]=n[s+r]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(cU.geometry=this.geometry,cU.material=this.material,cU.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hU.copy(this.boundingSphere),hU.applyMatrix4(i),t.ray.intersectsSphere(hU)!==!1))for(let U=0;U<n;U++){this.getMatrixAt(U,$B),ec.multiplyMatrices(i,$B),cU.matrixWorld=ec,cU.raycast(t,Zs);for(let s=0,r=Zs.length;s<r;s++){let a=Zs[s];a.instanceId=U,a.object=this,e.push(a)}Zs.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new IU(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mn(new Float32Array(n*this.count),n,this.count,gr,bi));let U=this.morphTexture.source.data.data,s=0;for(let o=0;o<i.length;o++)s+=i[o];let r=this.geometry.morphTargetsRelative?1:1-s,a=n*t;return U[a]=r,U.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},On=new yi,Sp=new Jt(.5,.5),_s=new T,Zn=class{constructor(t=new Ei,e=new Ei,i=new Ei,n=new Ei,U=new Ei,s=new Ei){this.planes=[t,e,i,n,U,s]}set(t,e,i,n,U,s){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(n),r[4].copy(U),r[5].copy(s),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i,i=!1){let n=this.planes,U=t.elements,s=U[0],r=U[1],a=U[2],o=U[3],h=U[4],c=U[5],d=U[6],p=U[7],u=U[8],x=U[9],l=U[10],A=U[11],f=U[12],M=U[13],I=U[14],Z=U[15];if(n[0].setComponents(o-s,p-h,A-u,Z-f).normalize(),n[1].setComponents(o+s,p+h,A+u,Z+f).normalize(),n[2].setComponents(o+r,p+c,A+x,Z+M).normalize(),n[3].setComponents(o-r,p-c,A-x,Z-M).normalize(),i)n[4].setComponents(a,d,l,I).normalize(),n[5].setComponents(o-a,p-d,A-l,Z-I).normalize();else if(n[4].setComponents(o-a,p-d,A-l,Z-I).normalize(),e===_i)n[5].setComponents(o+a,p+d,A+l,Z+I).normalize();else if(e===qB)n[5].setComponents(a,d,l,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),On.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),On.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(On)}intersectsSprite(t){On.center.set(0,0,0);let e=Sp.distanceTo(t.center);return On.radius=.7071067811865476+e,On.applyMatrix4(t.matrixWorld),this.intersectsSphere(On)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let U=0;U<6;U++)if(e[U].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(_s.x=n.normal.x>0?t.max.x:t.min.x,_s.y=n.normal.y>0?t.max.y:t.min.y,_s.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(_s)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nc=new Qt,ws=class B{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let U=e[n];nc.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),i[n]===void 0&&(i[n]=new Zn),i[n].setFromProjectionMatrix(nc,U.coordinateSystem,U.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Zn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new B().copy(this)}};var Qs=class extends on{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bc=new Qt,ho=new Vn,Ss=new yi,Cs=new T,RU=class extends je{constructor(t=new re,e=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,U=t.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ss.copy(i.boundingSphere),Ss.applyMatrix4(n),Ss.radius+=U,t.ray.intersectsSphere(Ss)===!1)return;Bc.copy(n).invert(),ho.copy(t.ray).applyMatrix4(Bc);let r=U/((this.scale.x+this.scale.y+this.scale.z)/3),a=r*r,o=i.index,c=i.attributes.position;if(o!==null){let d=Math.max(0,s.start),p=Math.min(o.count,s.start+s.count);for(let u=d,x=p;u<x;u++){let l=o.getX(u);Cs.fromBufferAttribute(c,l),Uc(Cs,l,a,n,t,e,this)}}else{let d=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);for(let u=d,x=p;u<x;u++)Cs.fromBufferAttribute(c,u),Uc(Cs,u,a,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let U=0,s=n.length;U<s;U++){let r=n[U].name||String(U);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=U}}}}};function Uc(B,t,e,i,n,U,s){let r=ho.distanceSqToPoint(B);if(r<e){let a=new T;ho.closestPointToPoint(B,a),a.applyMatrix4(i);let o=n.ray.origin.distanceTo(a);if(o<n.near||o>n.far)return;U.push({distance:o,distanceToRay:Math.sqrt(r),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var gU=class extends ci{constructor(t=[],e=iB,i,n,U,s,r,a,o,h){super(t,e,i,n,U,s,r,a,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ji=class extends ci{constructor(t,e,i=$i,n,U,s,r=Fe,a=Fe,o,h=an,c=1){if(h!==an&&h!==cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:c};super(d,n,U,s,r,a,h,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new NB(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$U=class extends Ji{constructor(t,e=$i,i=iB,n,U,s=Fe,r=Fe,a,o=an){let h={width:t,height:t,depth:1},c=[h,h,h,h,h,h];super(t,t,e,i,n,U,s,r,a,o),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},bU=class extends ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vi=class B extends re{constructor(t=1,e=1,i=1,n=1,U=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:U,depthSegments:s};let r=this;n=Math.floor(n),U=Math.floor(U),s=Math.floor(s);let a=[],o=[],h=[],c=[],d=0,p=0;u("z","y","x",-1,-1,i,e,t,s,U,0),u("z","y","x",1,-1,i,e,-t,s,U,1),u("x","z","y",1,1,t,i,e,n,s,2),u("x","z","y",1,-1,t,i,-e,n,s,3),u("x","y","z",1,-1,t,e,i,n,U,4),u("x","y","z",-1,-1,t,e,-i,n,U,5),this.setIndex(a),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(c,2));function u(x,l,A,f,M,I,Z,$,m,k,_){let R=I/m,S=Z/k,q=I/2,v=Z/2,K=$/2,z=m+1,E=k+1,N=0,L=0,W=new T;for(let O=0;O<E;O++){let Q=O*S-v;for(let Ut=0;Ut<z;Ut++){let bt=Ut*R-q;W[x]=bt*f,W[l]=Q*M,W[A]=K,o.push(W.x,W.y,W.z),W[x]=0,W[l]=0,W[A]=$>0?1:-1,h.push(W.x,W.y,W.z),c.push(Ut/m),c.push(1-O/k),N+=1}}for(let O=0;O<k;O++)for(let Q=0;Q<m;Q++){let Ut=d+Q+z*O,bt=d+Q+z*(O+1),j=d+(Q+1)+z*(O+1),H=d+(Q+1)+z*O;a.push(Ut,bt,H),a.push(bt,j,H),L+=6}r.addGroup(p,L,_),p+=L,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var MU=class B extends re{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let U=[],s=[],r=[],a=[],o=new T,h=new Jt;s.push(0,0,0),r.push(0,0,1),a.push(.5,.5);for(let c=0,d=3;c<=e;c++,d+=3){let p=i+c/e*n;o.x=t*Math.cos(p),o.y=t*Math.sin(p),s.push(o.x,o.y,o.z),r.push(0,0,1),h.x=(s[d]/t+1)/2,h.y=(s[d+1]/t+1)/2,a.push(h.x,h.y)}for(let c=1;c<=e;c++)U.push(c,c+1,0);this.setIndex(U),this.setAttribute("position",new Pt(s,3)),this.setAttribute("normal",new Pt(r,3)),this.setAttribute("uv",new Pt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.radius,t.segments,t.thetaStart,t.thetaLength)}},TB=class B extends re{constructor(t=1,e=1,i=1,n=32,U=1,s=!1,r=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:U,openEnded:s,thetaStart:r,thetaLength:a};let o=this;n=Math.floor(n),U=Math.floor(U);let h=[],c=[],d=[],p=[],u=0,x=[],l=i/2,A=0;f(),s===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(p,2));function f(){let I=new T,Z=new T,$=0,m=(e-t)/i;for(let k=0;k<=U;k++){let _=[],R=k/U,S=R*(e-t)+t;for(let q=0;q<=n;q++){let v=q/n,K=v*a+r,z=Math.sin(K),E=Math.cos(K);Z.x=S*z,Z.y=-R*i+l,Z.z=S*E,c.push(Z.x,Z.y,Z.z),I.set(z,m,E).normalize(),d.push(I.x,I.y,I.z),p.push(v,1-R),_.push(u++)}x.push(_)}for(let k=0;k<n;k++)for(let _=0;_<U;_++){let R=x[_][k],S=x[_+1][k],q=x[_+1][k+1],v=x[_][k+1];(t>0||_!==0)&&(h.push(R,S,v),$+=3),(e>0||_!==U-1)&&(h.push(S,q,v),$+=3)}o.addGroup(A,$,0),A+=$}function M(I){let Z=u,$=new Jt,m=new T,k=0,_=I===!0?t:e,R=I===!0?1:-1;for(let q=1;q<=n;q++)c.push(0,l*R,0),d.push(0,R,0),p.push(.5,.5),u++;let S=u;for(let q=0;q<=n;q++){let K=q/n*a+r,z=Math.cos(K),E=Math.sin(K);m.x=_*E,m.y=l*R,m.z=_*z,c.push(m.x,m.y,m.z),d.push(0,R,0),$.x=z*.5+.5,$.y=E*.5*R+.5,p.push($.x,$.y),u++}for(let q=0;q<n;q++){let v=Z+q,K=S+q;I===!0?h.push(K,K+1,v):h.push(K+1,K,v),k+=3}o.addGroup(A,k,I===!0?1:2),A+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ys=class B extends re{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let U=[],s=[];r(n),o(i),h(),this.setAttribute("position",new Pt(U,3)),this.setAttribute("normal",new Pt(U.slice(),3)),this.setAttribute("uv",new Pt(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(f){let M=new T,I=new T,Z=new T;for(let $=0;$<e.length;$+=3)p(e[$+0],M),p(e[$+1],I),p(e[$+2],Z),a(M,I,Z,f)}function a(f,M,I,Z){let $=Z+1,m=[];for(let k=0;k<=$;k++){m[k]=[];let _=f.clone().lerp(I,k/$),R=M.clone().lerp(I,k/$),S=$-k;for(let q=0;q<=S;q++)q===0&&k===$?m[k][q]=_:m[k][q]=_.clone().lerp(R,q/S)}for(let k=0;k<$;k++)for(let _=0;_<2*($-k)-1;_++){let R=Math.floor(_/2);_%2===0?(d(m[k][R+1]),d(m[k+1][R]),d(m[k][R])):(d(m[k][R+1]),d(m[k+1][R+1]),d(m[k+1][R]))}}function o(f){let M=new T;for(let I=0;I<U.length;I+=3)M.x=U[I+0],M.y=U[I+1],M.z=U[I+2],M.normalize().multiplyScalar(f),U[I+0]=M.x,U[I+1]=M.y,U[I+2]=M.z}function h(){let f=new T;for(let M=0;M<U.length;M+=3){f.x=U[M+0],f.y=U[M+1],f.z=U[M+2];let I=l(f)/2/Math.PI+.5,Z=A(f)/Math.PI+.5;s.push(I,1-Z)}u(),c()}function c(){for(let f=0;f<s.length;f+=6){let M=s[f+0],I=s[f+2],Z=s[f+4],$=Math.max(M,I,Z),m=Math.min(M,I,Z);$>.9&&m<.1&&(M<.2&&(s[f+0]+=1),I<.2&&(s[f+2]+=1),Z<.2&&(s[f+4]+=1))}}function d(f){U.push(f.x,f.y,f.z)}function p(f,M){let I=f*3;M.x=t[I+0],M.y=t[I+1],M.z=t[I+2]}function u(){let f=new T,M=new T,I=new T,Z=new T,$=new Jt,m=new Jt,k=new Jt;for(let _=0,R=0;_<U.length;_+=9,R+=6){f.set(U[_+0],U[_+1],U[_+2]),M.set(U[_+3],U[_+4],U[_+5]),I.set(U[_+6],U[_+7],U[_+8]),$.set(s[R+0],s[R+1]),m.set(s[R+2],s[R+3]),k.set(s[R+4],s[R+5]),Z.copy(f).add(M).add(I).divideScalar(3);let S=l(Z);x($,R+0,f,S),x(m,R+2,M,S),x(k,R+4,I,S)}}function x(f,M,I,Z){Z<0&&f.x===1&&(s[M]=f.x-1),I.x===0&&I.z===0&&(s[M]=Z/2/Math.PI+.5)}function l(f){return Math.atan2(f.z,-f.x)}function A(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.vertices,t.indices,t.radius,t.detail)}};var ZU=class B extends Ys{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],U=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,U,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new B(t.radius,t.detail)}},wn=class B extends re{constructor(t=[new Jt(0,-.5),new Jt(.5,0),new Jt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ue(n,0,Math.PI*2);let U=[],s=[],r=[],a=[],o=[],h=1/e,c=new T,d=new Jt,p=new T,u=new T,x=new T,l=0,A=0;for(let f=0;f<=t.length-1;f++)switch(f){case 0:l=t[f+1].x-t[f].x,A=t[f+1].y-t[f].y,p.x=A*1,p.y=-l,p.z=A*0,x.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),a.push(x.x,x.y,x.z);break;default:l=t[f+1].x-t[f].x,A=t[f+1].y-t[f].y,p.x=A*1,p.y=-l,p.z=A*0,u.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),a.push(p.x,p.y,p.z),x.copy(u)}for(let f=0;f<=e;f++){let M=i+f*h*n,I=Math.sin(M),Z=Math.cos(M);for(let $=0;$<=t.length-1;$++){c.x=t[$].x*I,c.y=t[$].y,c.z=t[$].x*Z,s.push(c.x,c.y,c.z),d.x=f/e,d.y=$/(t.length-1),r.push(d.x,d.y);let m=a[3*$+0]*I,k=a[3*$+1],_=a[3*$+0]*Z;o.push(m,k,_)}}for(let f=0;f<e;f++)for(let M=0;M<t.length-1;M++){let I=M+f*t.length,Z=I,$=I+t.length,m=I+t.length+1,k=I+1;U.push(Z,$,k),U.push(m,k,$)}this.setIndex(U),this.setAttribute("position",new Pt(s,3)),this.setAttribute("uv",new Pt(r,2)),this.setAttribute("normal",new Pt(o,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.points,t.segments,t.phiStart,t.phiLength)}};var Ti=class B extends re{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let U=t/2,s=e/2,r=Math.floor(i),a=Math.floor(n),o=r+1,h=a+1,c=t/r,d=e/a,p=[],u=[],x=[],l=[];for(let A=0;A<h;A++){let f=A*d-s;for(let M=0;M<o;M++){let I=M*c-U;u.push(I,-f,0),x.push(0,0,1),l.push(M/r),l.push(1-A/a)}}for(let A=0;A<a;A++)for(let f=0;f<r;f++){let M=f+o*A,I=f+o*(A+1),Z=f+1+o*(A+1),$=f+1+o*A;p.push(M,I,$),p.push(I,Z,$)}this.setIndex(p),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(x,3)),this.setAttribute("uv",new Pt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.width,t.height,t.widthSegments,t.heightSegments)}};var ui=class B extends re{constructor(t=1,e=32,i=16,n=0,U=Math.PI*2,s=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:U,thetaStart:s,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let a=Math.min(s+r,Math.PI),o=0,h=[],c=new T,d=new T,p=[],u=[],x=[],l=[];for(let A=0;A<=i;A++){let f=[],M=A/i,I=s+M*r,Z=t*Math.cos(I),$=Math.sqrt(t*t-Z*Z),m=0;A===0&&s===0?m=.5/e:A===i&&a===Math.PI&&(m=-.5/e);for(let k=0;k<=e;k++){let _=k/e,R=n+_*U;c.x=-$*Math.cos(R),c.y=Z,c.z=$*Math.sin(R),u.push(c.x,c.y,c.z),d.copy(c).normalize(),x.push(d.x,d.y,d.z),l.push(_+m,1-M),f.push(o++)}h.push(f)}for(let A=0;A<i;A++)for(let f=0;f<e;f++){let M=h[A][f+1],I=h[A][f],Z=h[A+1][f],$=h[A+1][f+1];(A!==0||s>0)&&p.push(M,I,$),(A!==i-1||a<Math.PI)&&p.push(I,Z,$)}this.setIndex(p),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(x,3)),this.setAttribute("uv",new Pt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qn=class B extends re{constructor(t=1,e=.4,i=12,n=48,U=Math.PI*2,s=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:U,thetaStart:s,thetaLength:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],h=[],c=[],d=new T,p=new T,u=new T;for(let x=0;x<=i;x++){let l=s+x/i*r;for(let A=0;A<=n;A++){let f=A/n*U;p.x=(t+e*Math.cos(l))*Math.cos(f),p.y=(t+e*Math.cos(l))*Math.sin(f),p.z=e*Math.sin(l),o.push(p.x,p.y,p.z),d.x=t*Math.cos(f),d.y=t*Math.sin(f),u.subVectors(p,d).normalize(),h.push(u.x,u.y,u.z),c.push(A/n),c.push(x/i)}}for(let x=1;x<=i;x++)for(let l=1;l<=n;l++){let A=(n+1)*x+l-1,f=(n+1)*(x-1)+l-1,M=(n+1)*(x-1)+l,I=(n+1)*x+l;a.push(A,f,I),a.push(f,M,I)}this.setIndex(a),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function BB(B){let t={};for(let e in B){t[e]={};for(let i in B[e]){let n=B[e][i];if(sc(n))n.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(sc(n[0])){let U=[];for(let s=0,r=n.length;s<r;s++)U[s]=n[s].clone();t[e][i]=U}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ei(B){let t={};for(let e=0;e<B.length;e++){let i=BB(B[e]);for(let n in i)t[n]=i[n]}return t}function sc(B){return B&&(B.isColor||B.isMatrix3||B.isMatrix4||B.isVector2||B.isVector3||B.isVector4||B.isTexture||B.isQuaternion)}function Cp(B){let t=[];for(let e=0;e<B.length;e++)t.push(B[e].clone());return t}function Ho(B){let t=B.getRenderTarget();return t===null?B.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var Dc={clone:BB,merge:ei},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends on{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=BB(t.uniforms),this.uniformsGroups=Cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?e.uniforms[n]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[n]={type:"m4",value:s.toArray()}:e.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ht().setHex(n.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new T().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ce().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Qt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ds=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},he=class extends on{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var tr=class extends on{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},er=class extends on{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bB(B,t){return!B||B.constructor===t?B:typeof t.BYTES_PER_ELEMENT=="number"?new t(B):Array.prototype.slice.call(B)}function Ks(B){return B!==void 0&&B.inTangents!==void 0&&B.outTangents!==void 0}var _n=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],U=e[i-1];i:{t:{let s;e:{n:if(!(t<n)){for(let r=i+2;;){if(n===void 0){if(t<U)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===r)break;if(U=n,n=e[++i],t<n)break t}s=e.length;break e}if(!(t>=U)){let r=e[1];t<r&&(i=2,U=r);for(let a=i-2;;){if(U===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(n=U,U=e[--i-1],t>=U)break t}s=i,i=0;break e}break i}for(;i<s;){let r=i+s>>>1;t<e[r]?s=r:i=r+1}if(n=e[i],U=e[i-1],U===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,U,n)}return this.interpolate_(i,U,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,U=t*n;for(let s=0;s!==n;++s)e[s]=i[U+s];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ir=class extends _n{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ao,endingEnd:ao}}intervalChanged_(t,e,i){let n=this.parameterPositions,U=t-2,s=t+1,r=n[U],a=n[s];if(r===void 0)switch(this.getSettings_().endingStart){case oo:U=t,r=2*e-i;break;case co:U=n.length-2,r=e+n[U]-n[U+1];break;default:U=t,r=i}if(a===void 0)switch(this.getSettings_().endingEnd){case oo:s=t,a=2*i-e;break;case co:s=1,a=i+n[1]-n[0];break;default:s=t-1,a=e}let o=(i-e)*.5,h=this.valueSize;this._weightPrev=o/(e-r),this._weightNext=o/(a-i),this._offsetPrev=U*h,this._offsetNext=s*h}interpolate_(t,e,i,n){let U=this.resultBuffer,s=this.sampleValues,r=this.valueSize,a=t*r,o=a-r,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,p=this._weightNext,u=(i-e)/(n-e),x=u*u,l=x*u,A=-d*l+2*d*x-d*u,f=(1+d)*l+(-1.5-2*d)*x+(-.5+d)*u+1,M=(-1-p)*l+(1.5+p)*x+.5*u,I=p*l-p*x;for(let Z=0;Z!==r;++Z)U[Z]=A*s[h+Z]+f*s[o+Z]+M*s[a+Z]+I*s[c+Z];return U}},nr=class extends _n{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let U=this.resultBuffer,s=this.sampleValues,r=this.valueSize,a=t*r,o=a-r,h=(i-e)/(n-e),c=1-h;for(let d=0;d!==r;++d)U[d]=s[o+d]*c+s[a+d]*h;return U}},Br=class extends _n{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ur=class extends _n{interpolate_(t,e,i,n){let U=this.resultBuffer,s=this.sampleValues,r=this.valueSize,a=t*r,o=a-r,h=this.inTangents,c=this.outTangents;if(!h||!c){let u=(i-e)/(n-e),x=1-u;for(let l=0;l!==r;++l)U[l]=s[o+l]*x+s[a+l]*u;return U}let d=r*2,p=t-1;for(let u=0;u!==r;++u){let x=s[o+u],l=s[a+u],A=p*d+u*2,f=c[A],M=c[A+1],I=t*d+u*2,Z=h[I],$=h[I+1],m=Gp(i,e,f,Z,n);U[u]=th(m,x,M,$,l)}return U}};function th(B,t,e,i,n){let U=1-B;return U*U*U*t+3*U*U*B*e+3*U*B*B*i+B*B*B*n}function vp(B,t,e,i,n){let U=1-B;return 3*U*U*(e-t)+6*U*B*(i-e)+3*B*B*(n-i)}function Gp(B,t,e,i,n){let U=(B-t)/(n-t);for(let s=0;s<8;s++){let r=th(U,t,e,i,n)-B;if(Math.abs(r)<1e-10)break;let a=vp(U,t,e,i,n);if(Math.abs(a)<1e-10)break;U=Math.max(0,Math.min(1,U-r/a))}return U}var gi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bB(e,this.TimeBufferType),this.values=bB(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:bB(t.times,Array),values:bB(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Ks(t.settings)&&(i.settings={inTangents:bB(t.settings.inTangents,Array),outTangents:bB(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Br(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ir(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ur(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lU:e=this.InterpolantFactoryMethodDiscrete;break;case Ls:e=this.InterpolantFactoryMethodLinear;break;case Gs:e=this.InterpolantFactoryMethodSmooth;break;case ro:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lU;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return Gs;case this.InterpolantFactoryMethodBezier:return ro}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Ks(this.settings)&&(rc(this.settings.inTangents,t),rc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Ks(this.settings)&&(ac(this.settings.inTangents,t),ac(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,U=0,s=n-1;for(;U!==n&&i[U]<t;)++U;for(;s!==-1&&i[s]>e;)--s;if(++s,U!==0||s!==n){U>=s&&(s=Math.max(s,1),U=s-1);let r=this.getValueSize();this.times=i.slice(U,s),this.values=this.values.slice(U*r,s*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,U=i.length;U===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let r=0;r!==U;r++){let a=i[r];if(typeof a=="number"&&isNaN(a)){Ot("KeyframeTrack: Time is not a valid number.",this,r,a),t=!1;break}if(s!==null&&s>a){Ot("KeyframeTrack: Out of order keys.",this,r,a,s),t=!1;break}s=a}if(n!==void 0&&Up(n))for(let r=0,a=n.length;r!==a;++r){let o=n[r];if(isNaN(o)){Ot("KeyframeTrack: Value is not a valid number.",this,r,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Gs,U=t.length-1,s=1;for(let r=1;r<U;++r){let a=!1,o=t[r],h=t[r+1];if(o!==h&&(r!==1||o!==t[0]))if(n)a=!0;else{let c=r*i,d=c-i,p=c+i;for(let u=0;u!==i;++u){let x=e[c+u];if(x!==e[d+u]||x!==e[p+u]){a=!0;break}}}if(a){if(r!==s){t[s]=t[r];let c=r*i,d=s*i;for(let p=0;p!==i;++p)e[d+p]=e[c+p]}++s}}if(U>0){t[s]=t[U];for(let r=U*i,a=s*i,o=0;o!==i;++o)e[a+o]=e[r+o];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Ks(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rc(B,t){for(let e=0,i=B.length;e!==i;e+=2)B[e]+=t}function ac(B,t){for(let e=0,i=B.length;e!==i;e+=2)B[e]*=t}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Ls;var Sn=class extends gi{constructor(t,e,i){super(t,e,i)}};Sn.prototype.ValueTypeName="bool";Sn.prototype.ValueBufferType=Array;Sn.prototype.DefaultInterpolation=lU;Sn.prototype.InterpolantFactoryMethodLinear=void 0;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends gi{constructor(t,e,i,n){super(t,e,i,n)}};sr.prototype.ValueTypeName="color";var rr=class extends gi{constructor(t,e,i,n){super(t,e,i,n)}};rr.prototype.ValueTypeName="number";var ar=class extends _n{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let U=this.resultBuffer,s=this.sampleValues,r=this.valueSize,a=(i-e)/(n-e),o=t*r;for(let h=o+r;o!==h;o+=4)ti.slerpFlat(U,0,s,o-r,s,o,a);return U}},_U=class extends gi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ar(this.times,this.values,this.getValueSize(),t)}};_U.prototype.ValueTypeName="quaternion";_U.prototype.InterpolantFactoryMethodSmooth=void 0;var Cn=class extends gi{constructor(t,e,i){super(t,e,i)}};Cn.prototype.ValueTypeName="string";Cn.prototype.ValueBufferType=Array;Cn.prototype.DefaultInterpolation=lU;Cn.prototype.InterpolantFactoryMethodLinear=void 0;Cn.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends gi{constructor(t,e,i,n){super(t,e,i,n)}};or.prototype.ValueTypeName="vector";var Es={enabled:!1,files:{},add:function(B,t){this.enabled!==!1&&(oc(B)||(this.files[B]=t))},get:function(B){if(this.enabled!==!1&&!oc(B))return this.files[B]},remove:function(B){delete this.files[B]},clear:function(){this.files={}}};function oc(B){try{let t=B.slice(B.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var dr=class{constructor(t,e,i){let n=this,U=!1,s=0,r=0,a,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){r++,U===!1&&n.onStart!==void 0&&n.onStart(h,s,r),U=!0},this.itemEnd=function(h){s++,n.onProgress!==void 0&&n.onProgress(h,s,r),s===r&&(U=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,c){return o.push(h,c),this},this.removeHandler=function(h){let c=o.indexOf(h);return c!==-1&&o.splice(c,2),this},this.getHandler=function(h){for(let c=0,d=o.length;c<d;c+=2){let p=o[c],u=o[c+1];if(p.global&&(p.lastIndex=0),p.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},eh=new dr,FB=class{constructor(t){this.manager=t!==void 0?t:eh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,U){i.load(t,n,e,U)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};FB.DEFAULT_MATERIAL_NAME="__DEFAULT";var MB=new WeakMap,cr=class extends FB{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let U=this,s=Es.get(`image:${t}`);if(s!==void 0){if(s.complete===!0)U.manager.itemStart(t),setTimeout(function(){e&&e(s),U.manager.itemEnd(t)},0);else{let c=MB.get(s);c===void 0&&(c=[],MB.set(s,c)),c.push({onLoad:e,onError:n})}return s}let r=vB("img");function a(){h(),e&&e(this);let c=MB.get(this)||[];for(let d=0;d<c.length;d++){let p=c[d];p.onLoad&&p.onLoad(this)}MB.delete(this),U.manager.itemEnd(t)}function o(c){h(),n&&n(c),Es.remove(`image:${t}`);let d=MB.get(this)||[];for(let p=0;p<d.length;p++){let u=d[p];u.onError&&u.onError(c)}MB.delete(this),U.manager.itemError(t),U.manager.itemEnd(t)}function h(){r.removeEventListener("load",a,!1),r.removeEventListener("error",o,!1)}return r.addEventListener("load",a,!1),r.addEventListener("error",o,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),Es.add(`image:${t}`,r),U.manager.itemStart(t),r.fetchPriority=this.priority,r.src=t,r}};var SU=class extends FB{constructor(t){super(t)}load(t,e,i,n){let U=new ci,s=new cr(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(t,function(r){U.image=r,U.needsUpdate=!0,e!==void 0&&e(U)},i,n),U}},CU=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},KU=class extends CU{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uo=new Qt,dc=new T,cc=new T,hr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zn,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dc.setFromMatrixPosition(t.matrixWorld),e.position.copy(dc),cc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Uo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Uo,t.coordinateSystem,t.reversedDepth);let U=this._frameExtents,s=n?n.z/U.x:1,r=n?n.w/U.y:1,a=n?n.x/U.x:0,o=n?n.y/U.y:0;t.coordinateSystem===qB||t.reversedDepth?e.set(.5*s,0,0,.5*s+a,0,.5*r,0,.5*r+o,0,0,1,0,0,0,0,1):e.set(.5*s,0,0,.5*s+a,0,.5*r,0,.5*r+o,0,0,.5,.5,0,0,0,1),e.multiply(Uo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qs=new T,vs=new ti,Li=new T,qU=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qs,vs,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,vs,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(qs,vs,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,vs,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gn=new T,hc=new Jt,Ac=new Jt,di=class extends qU{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gn.x,gn.y).multiplyScalar(-t/gn.z),gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gn.x,gn.y).multiplyScalar(-t/gn.z)}getViewSize(t,e){return this.getViewBounds(t,hc,Ac),e.subVectors(Ac,hc)}setViewOffset(t,e,i,n,U,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=U,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ea*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,U=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let a=s.fullWidth,o=s.fullHeight;U+=s.offsetX*n/a,e-=s.offsetY*i/o,n*=s.width/a,i*=s.height/o}let r=this.filmOffset;r!==0&&(U+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(U,U+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yn=class extends qU{constructor(t=-1,e=1,i=1,n=-1,U=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=U,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,U,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=U,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,U=i-t,s=i+t,r=n+e,a=n-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;U+=o*this.view.offsetX,s=U+o*this.view.width,r-=h*this.view.offsetY,a=r-h*this.view.height}this.projectionMatrix.makeOrthographic(U,s,r,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ao=class extends hr{constructor(){super(new Yn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vU=class extends CU{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Ao}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ZB=-90,_B=1,WB=class extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new di(ZB,_B,t,e);n.layers=this.layers,this.add(n);let U=new di(ZB,_B,t,e);U.layers=this.layers,this.add(U);let s=new di(ZB,_B,t,e);s.layers=this.layers,this.add(s);let r=new di(ZB,_B,t,e);r.layers=this.layers,this.add(r);let a=new di(ZB,_B,t,e);a.layers=this.layers,this.add(a);let o=new di(ZB,_B,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,U,s,r,a]=e;for(let o of e)this.remove(o);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),U.up.set(0,0,-1),U.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===qB)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),U.up.set(0,0,1),U.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[U,s,r,a,o,h]=this.children,c=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let l=!1;t.isWebGLRenderer===!0?l=t.state.buffers.depth.getReversed():l=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),l&&t.autoClear===!1&&t.clearDepth(),t.render(e,U),t.setRenderTarget(i,1,n),l&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,2,n),l&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,3,n),l&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,4,n),l&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),l&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(c,d,p),t.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},Ar=class extends di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lo="\\[\\]\\.:\\/",Np=new RegExp("["+Lo+"]","g"),Oo="[^"+Lo+"]",Ep="[^"+Lo.replace("\\.","")+"]",yp=/((?:WC+[\/:])*)/.source.replace("WC",Oo),Jp=/(WCOD+)?/.source.replace("WCOD",Ep),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oo),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oo),Wp=new RegExp("^"+yp+Jp+Tp+Fp+"$"),jp=["material","materials","bones","map"],lo=class{constructor(t,e,i){let n=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,U=i.length;n!==U;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class B{constructor(t,e,i){this.path=e,this.parsedPath=i||B.parseTrackName(e),this.node=B.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new B.Composite(t,e,i):new B(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Np,"")}static parseTrackName(t){let e=Wp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let U=i.nodeName.substring(n+1);jp.indexOf(U)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=U)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(U){for(let s=0;s<U.length;s++){let r=U[s];if(r.name===e||r.uuid===e)return r;let a=i(r.children);if(a)return a}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,U=i.length;n!==U;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,U=i.length;n!==U;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,U=i.length;n!==U;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,U=i.length;n!==U;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,U=e.propertyIndex;if(t||(t=B.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let o=e.objectIndex;switch(i){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(o!==void 0){if(t[o]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let s=t[n];if(s===void 0){let o=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+o+"."+n+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?r=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(U!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[U]!==void 0&&(U=t.morphTargetDictionary[U])}a=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=U}else s.fromArray!==void 0&&s.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(a=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=lo;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PI=new Float32Array(1);var lc=new Qt,GU=class{constructor(t,e,i=0,n=1/0){this.ray=new Vn(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new EB,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lc),this}intersectObject(t,e=!0,i=[]){return po(t,this,i,e),i.sort(pc),i}intersectObjects(t,e=!0,i=[]){for(let n=0,U=t.length;n<U;n++)po(t[n],this,i,e);return i.sort(pc),i}};function pc(B,t){return B.distance-t.distance}function po(B,t,e,i){let n=!0;if(B.layers.test(t.layers)&&B.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let U=B.children;for(let s=0,r=U.length;s<r;s++)po(U[s],t,e,!0)}}var uo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let U=this.elements;return U[0]=t,U[2]=e,U[1]=i,U[3]=n,this}};function Po(B,t,e,i){let n=zp(i);switch(e){case No:return B*t;case gr:return B*t/n.components*n.byteLength;case $r:return B*t/n.components*n.byteLength;case qn:return B*t*2/n.components*n.byteLength;case br:return B*t*2/n.components*n.byteLength;case Eo:return B*t*3/n.components*n.byteLength;case Ci:return B*t*4/n.components*n.byteLength;case Mr:return B*t*4/n.components*n.byteLength;case yU:case JU:return Math.floor((B+3)/4)*Math.floor((t+3)/4)*8;case TU:case FU:return Math.floor((B+3)/4)*Math.floor((t+3)/4)*16;case _r:case Cr:return Math.max(B,16)*Math.max(t,8)/4;case Zr:case Sr:return Math.max(B,8)*Math.max(t,8)/2;case Kr:case qr:case Gr:case Nr:return Math.floor((B+3)/4)*Math.floor((t+3)/4)*8;case vr:case WU:case Er:return Math.floor((B+3)/4)*Math.floor((t+3)/4)*16;case yr:return Math.floor((B+3)/4)*Math.floor((t+3)/4)*16;case Jr:return Math.floor((B+4)/5)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((B+4)/5)*Math.floor((t+4)/5)*16;case Fr:return Math.floor((B+5)/6)*Math.floor((t+4)/5)*16;case Wr:return Math.floor((B+5)/6)*Math.floor((t+5)/6)*16;case jr:return Math.floor((B+7)/8)*Math.floor((t+4)/5)*16;case zr:return Math.floor((B+7)/8)*Math.floor((t+5)/6)*16;case Hr:return Math.floor((B+7)/8)*Math.floor((t+7)/8)*16;case Lr:return Math.floor((B+9)/10)*Math.floor((t+4)/5)*16;case Or:return Math.floor((B+9)/10)*Math.floor((t+5)/6)*16;case Pr:return Math.floor((B+9)/10)*Math.floor((t+7)/8)*16;case Xr:return Math.floor((B+9)/10)*Math.floor((t+9)/10)*16;case Vr:return Math.floor((B+11)/12)*Math.floor((t+9)/10)*16;case wr:return Math.floor((B+11)/12)*Math.floor((t+11)/12)*16;case Qr:case Yr:case Dr:return Math.ceil(B/4)*Math.ceil(t/4)*16;case ta:case ea:return Math.ceil(B/4)*Math.ceil(t/4)*8;case jU:case ia:return Math.ceil(B/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(B){switch(B){case mi:case Ko:return{byteLength:1,components:1};case LB:case qo:case fi:return{byteLength:2,components:1};case Ir:case Rr:return{byteLength:2,components:4};case $i:case kr:case bi:return{byteLength:4,components:1};case vo:case Go:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${B}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lr}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lr);function gh(){let B=null,t=!1,e=null,i=null;function n(U,s){i=B.requestAnimationFrame(n),e(U,s)}return{start:function(){t!==!0&&e!==null&&B!==null&&(i=B.requestAnimationFrame(n),t=!0)},stop:function(){B!==null&&B.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(U){e=U},setContext:function(U){B=U}}}function Hp(B){let t=new WeakMap;function e(r,a){let o=r.array,h=r.usage,c=o.byteLength,d=B.createBuffer();B.bindBuffer(a,d),B.bufferData(a,o,h),r.onUploadCallback();let p;if(o instanceof Float32Array)p=B.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)p=B.HALF_FLOAT;else if(o instanceof Uint16Array)r.isFloat16BufferAttribute?p=B.HALF_FLOAT:p=B.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=B.SHORT;else if(o instanceof Uint32Array)p=B.UNSIGNED_INT;else if(o instanceof Int32Array)p=B.INT;else if(o instanceof Int8Array)p=B.BYTE;else if(o instanceof Uint8Array)p=B.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)p=B.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:d,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}}function i(r,a,o){let h=a.array,c=a.updateRanges;if(B.bindBuffer(o,r),c.length===0)B.bufferSubData(o,0,h);else{c.sort((p,u)=>p.start-u.start);let d=0;for(let p=1;p<c.length;p++){let u=c[d],x=c[p];x.start<=u.start+u.count+1?u.count=Math.max(u.count,x.start+x.count-u.start):(++d,c[d]=x)}c.length=d+1;for(let p=0,u=c.length;p<u;p++){let x=c[p];B.bufferSubData(o,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}a.clearUpdateRanges()}a.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function U(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=t.get(r);a&&(B.deleteBuffer(a.buffer),t.delete(r))}function s(r,a){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let o=t.get(r);if(o===void 0)t.set(r,e(r,a));else if(o.version<r.version){if(o.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(o.buffer,r,a),o.version=r.version}}return{get:n,remove:U,update:s}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Bu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Uu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Au=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,lu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,uu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ku="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ru=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,gu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$u=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_u=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Su=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ku=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Eu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,yu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ju=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ju=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zu=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ou=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Pu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Du=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,t0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,r0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,S0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,T0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Q0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Y0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,D0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Um=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,am=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,om=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Am=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,xm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,km=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:Lp,alphahash_pars_fragment:Op,alphamap_fragment:Pp,alphamap_pars_fragment:Xp,alphatest_fragment:Vp,alphatest_pars_fragment:wp,aomap_fragment:Qp,aomap_pars_fragment:Yp,batching_pars_vertex:Dp,batching_vertex:tu,begin_vertex:eu,beginnormal_vertex:iu,bsdfs:nu,iridescence_fragment:Bu,bumpmap_pars_fragment:Uu,clipping_planes_fragment:su,clipping_planes_pars_fragment:ru,clipping_planes_pars_vertex:au,clipping_planes_vertex:ou,color_fragment:du,color_pars_fragment:cu,color_pars_vertex:hu,color_vertex:Au,common:lu,defaultnormal_vertex:pu,displacementmap_pars_vertex:uu,displacementmap_vertex:mu,emissivemap_fragment:fu,emissivemap_pars_fragment:xu,colorspace_fragment:ku,colorspace_pars_fragment:Iu,envmap_fragment:Ru,envmap_common_pars_fragment:gu,envmap_pars_fragment:$u,envmap_pars_vertex:bu,envmap_physical_pars_fragment:Eu,envmap_vertex:Mu,fog_vertex:Zu,fog_pars_vertex:_u,fog_fragment:Su,fog_pars_fragment:Cu,gradientmap_pars_fragment:Ku,lightmap_pars_fragment:qu,lights_lambert_fragment:vu,lights_lambert_pars_fragment:Gu,lights_pars_begin:Nu,lights_toon_fragment:yu,lights_toon_pars_fragment:Ju,lights_phong_fragment:Tu,lights_phong_pars_fragment:Fu,lights_physical_fragment:Wu,lights_physical_pars_fragment:ju,lights_fragment_begin:zu,lights_fragment_maps:Hu,lights_fragment_end:Lu,lightprobes_pars_fragment:Ou,logdepthbuf_fragment:Pu,logdepthbuf_pars_fragment:Xu,logdepthbuf_pars_vertex:Vu,logdepthbuf_vertex:wu,map_fragment:Qu,map_pars_fragment:Yu,map_particle_fragment:Du,map_particle_pars_fragment:t0,metalnessmap_fragment:e0,metalnessmap_pars_fragment:i0,morphinstance_vertex:n0,morphcolor_vertex:B0,morphnormal_vertex:U0,morphtarget_pars_vertex:s0,morphtarget_vertex:r0,normal_fragment_begin:a0,normal_fragment_maps:o0,normal_pars_fragment:d0,normal_pars_vertex:c0,normal_vertex:h0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:u0,iridescence_pars_fragment:m0,opaque_fragment:f0,packing:x0,premultiplied_alpha_fragment:k0,project_vertex:I0,dithering_fragment:R0,dithering_pars_fragment:g0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:M0,shadowmap_pars_vertex:Z0,shadowmap_vertex:_0,shadowmask_pars_fragment:S0,skinbase_vertex:C0,skinning_pars_vertex:K0,skinning_vertex:q0,skinnormal_vertex:v0,specularmap_fragment:G0,specularmap_pars_fragment:N0,tonemapping_fragment:E0,tonemapping_pars_fragment:y0,transmission_fragment:J0,transmission_pars_fragment:T0,uv_pars_fragment:F0,uv_pars_vertex:W0,uv_vertex:j0,worldpos_vertex:z0,background_vert:H0,background_frag:L0,backgroundCube_vert:O0,backgroundCube_frag:P0,cube_vert:X0,cube_frag:V0,depth_vert:w0,depth_frag:Q0,distance_vert:Y0,distance_frag:D0,equirect_vert:tm,equirect_frag:em,linedashed_vert:im,linedashed_frag:nm,meshbasic_vert:Bm,meshbasic_frag:Um,meshlambert_vert:sm,meshlambert_frag:rm,meshmatcap_vert:am,meshmatcap_frag:om,meshnormal_vert:dm,meshnormal_frag:cm,meshphong_vert:hm,meshphong_frag:Am,meshphysical_vert:lm,meshphysical_frag:pm,meshtoon_vert:um,meshtoon_frag:mm,points_vert:fm,points_frag:xm,shadow_vert:km,shadow_frag:Im,sprite_vert:Rm,sprite_frag:gm},Rt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Qi={basic:{uniforms:ei([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:ei([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:ei([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:ei([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:ei([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:ei([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:ei([Rt.points,Rt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:ei([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:ei([Rt.common,Rt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:ei([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:ei([Rt.sprite,Rt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:ei([Rt.common,Rt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:ei([Rt.lights,Rt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Qi.physical={uniforms:ei([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Ba={r:0,b:0,g:0},$m=new Qt,$h=new Xt;$h.set(-1,0,0,0,1,0,0,0,1);function bm(B,t,e,i,n,U){let s=new Ht(0),r=n===!0?0:1,a,o,h=null,c=0,d=null;function p(f){let M=f.isScene===!0?f.background:null;if(M&&M.isTexture){let I=f.backgroundBlurriness>0;M=t.get(M,I)}return M}function u(f){let M=!1,I=p(f);I===null?l(s,r):I&&I.isColor&&(l(I,1),M=!0);let Z=B.xr.getEnvironmentBlendMode();Z==="additive"?e.buffers.color.setClear(0,0,0,1,U):Z==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,U),(B.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),B.clear(B.autoClearColor,B.autoClearDepth,B.autoClearStencil))}function x(f,M){let I=p(M);I&&I.isCubeTexture?(o===void 0&&(o=new jt(new Vi(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:BB(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(Z,$,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=I,o.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(M.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply($h),o.material.toneMapped=Be.getTransfer(I.colorSpace)!==Ae,(h!==I||c!==I.version||d!==B.toneMapping)&&(o.material.needsUpdate=!0,h=I,c=I.version,d=B.toneMapping),o.layers.enableAll(),f.unshift(o,o.geometry,o.material,0,0,null)):I&&I.isTexture&&(a===void 0&&(a=new jt(new Ti(2,2),new be({name:"BackgroundMaterial",uniforms:BB(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=I,a.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,a.material.toneMapped=Be.getTransfer(I.colorSpace)!==Ae,I.matrixAutoUpdate===!0&&I.updateMatrix(),a.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||c!==I.version||d!==B.toneMapping)&&(a.material.needsUpdate=!0,h=I,c=I.version,d=B.toneMapping),a.layers.enableAll(),f.unshift(a,a.geometry,a.material,0,0,null))}function l(f,M){f.getRGB(Ba,Ho(B)),e.buffers.color.setClear(Ba.r,Ba.g,Ba.b,M,U)}function A(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return s},setClearColor:function(f,M=1){s.set(f),r=M,l(s,r)},getClearAlpha:function(){return r},setClearAlpha:function(f){r=f,l(s,r)},render:u,addToRenderList:x,dispose:A}}function Mm(B,t){let e=B.getParameter(B.MAX_VERTEX_ATTRIBS),i={},n=d(null),U=n,s=!1;function r(S,q,v,K,z){let E=!1,N=c(S,K,v,q);U!==N&&(U=N,o(U.object)),E=p(S,K,v,z),E&&u(S,K,v,z),z!==null&&t.update(z,B.ELEMENT_ARRAY_BUFFER),(E||s)&&(s=!1,I(S,q,v,K),z!==null&&B.bindBuffer(B.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function a(){return B.createVertexArray()}function o(S){return B.bindVertexArray(S)}function h(S){return B.deleteVertexArray(S)}function c(S,q,v,K){let z=K.wireframe===!0,E=i[q.id];E===void 0&&(E={},i[q.id]=E);let N=S.isInstancedMesh===!0?S.id:0,L=E[N];L===void 0&&(L={},E[N]=L);let W=L[v.id];W===void 0&&(W={},L[v.id]=W);let O=W[z];return O===void 0&&(O=d(a()),W[z]=O),O}function d(S){let q=[],v=[],K=[];for(let z=0;z<e;z++)q[z]=0,v[z]=0,K[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:v,attributeDivisors:K,object:S,attributes:{},index:null}}function p(S,q,v,K){let z=U.attributes,E=q.attributes,N=0,L=v.getAttributes();for(let W in L)if(L[W].location>=0){let Q=z[W],Ut=E[W];if(Ut===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Ut=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Ut=S.instanceColor)),Q===void 0||Q.attribute!==Ut||Ut&&Q.data!==Ut.data)return!0;N++}return U.attributesNum!==N||U.index!==K}function u(S,q,v,K){let z={},E=q.attributes,N=0,L=v.getAttributes();for(let W in L)if(L[W].location>=0){let Q=E[W];Q===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor));let Ut={};Ut.attribute=Q,Q&&Q.data&&(Ut.data=Q.data),z[W]=Ut,N++}U.attributes=z,U.attributesNum=N,U.index=K}function x(){let S=U.newAttributes;for(let q=0,v=S.length;q<v;q++)S[q]=0}function l(S){A(S,0)}function A(S,q){let v=U.newAttributes,K=U.enabledAttributes,z=U.attributeDivisors;v[S]=1,K[S]===0&&(B.enableVertexAttribArray(S),K[S]=1),z[S]!==q&&(B.vertexAttribDivisor(S,q),z[S]=q)}function f(){let S=U.newAttributes,q=U.enabledAttributes;for(let v=0,K=q.length;v<K;v++)q[v]!==S[v]&&(B.disableVertexAttribArray(v),q[v]=0)}function M(S,q,v,K,z,E,N){N===!0?B.vertexAttribIPointer(S,q,v,z,E):B.vertexAttribPointer(S,q,v,K,z,E)}function I(S,q,v,K){x();let z=K.attributes,E=v.getAttributes(),N=q.defaultAttributeValues;for(let L in E){let W=E[L];if(W.location>=0){let O=z[L];if(O===void 0&&(L==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),L==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),O!==void 0){let Q=O.normalized,Ut=O.itemSize,bt=t.get(O);if(bt===void 0)continue;let j=bt.buffer,H=bt.type,Bt=bt.bytesPerElement,at=H===B.INT||H===B.UNSIGNED_INT||O.gpuType===kr;if(O.isInterleavedBufferAttribute){let st=O.data,It=st.isInterleavedBuffer===!0?st.stride:st.itemSize,zt=O.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let ft=0;ft<W.locationSize;ft++)A(W.location+ft,st.meshPerAttribute);S.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ft=0;ft<W.locationSize;ft++)l(W.location+ft);B.bindBuffer(B.ARRAY_BUFFER,j);for(let ft=0;ft<W.locationSize;ft++)M(W.location+ft,Ut/W.locationSize,H,Q,It*Bt,(zt+Ut/W.locationSize*ft)*Bt,at)}else{if(O.isInstancedBufferAttribute){for(let st=0;st<W.locationSize;st++)A(W.location+st,O.meshPerAttribute);S.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let st=0;st<W.locationSize;st++)l(W.location+st);B.bindBuffer(B.ARRAY_BUFFER,j);for(let st=0;st<W.locationSize;st++)M(W.location+st,Ut/W.locationSize,H,Q,Ut*Bt,Ut/W.locationSize*st*Bt,at)}}else if(N!==void 0){let Q=N[L];if(Q!==void 0)switch(Q.length){case 2:B.vertexAttrib2fv(W.location,Q);break;case 3:B.vertexAttrib3fv(W.location,Q);break;case 4:B.vertexAttrib4fv(W.location,Q);break;default:B.vertexAttrib1fv(W.location,Q)}}}}f()}function Z(){_();for(let S in i){let q=i[S];for(let v in q){let K=q[v];for(let z in K){let E=K[z];for(let N in E)h(E[N].object),delete E[N];delete K[z]}}delete i[S]}}function $(S){if(i[S.id]===void 0)return;let q=i[S.id];for(let v in q){let K=q[v];for(let z in K){let E=K[z];for(let N in E)h(E[N].object),delete E[N];delete K[z]}}delete i[S.id]}function m(S){for(let q in i){let v=i[q];for(let K in v){let z=v[K];if(z[S.id]===void 0)continue;let E=z[S.id];for(let N in E)h(E[N].object),delete E[N];delete z[S.id]}}}function k(S){for(let q in i){let v=i[q],K=S.isInstancedMesh===!0?S.id:0,z=v[K];if(z!==void 0){for(let E in z){let N=z[E];for(let L in N)h(N[L].object),delete N[L];delete z[E]}delete v[K],Object.keys(v).length===0&&delete i[q]}}}function _(){R(),s=!0,U!==n&&(U=n,o(U.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:_,resetDefaultState:R,dispose:Z,releaseStatesOfGeometry:$,releaseStatesOfObject:k,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:l,disableUnusedAttributes:f}}function Zm(B,t,e){let i;function n(a){i=a}function U(a,o){B.drawArrays(i,a,o),e.update(o,i,1)}function s(a,o,h){h!==0&&(B.drawArraysInstanced(i,a,o,h),e.update(o,i,h))}function r(a,o,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,o,0,h);let d=0;for(let p=0;p<h;p++)d+=o[p];e.update(d,i,1)}this.setMode=n,this.render=U,this.renderInstances=s,this.renderMultiDraw=r}function _m(B,t,e,i){let n;function U(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");n=B.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(m){return!(m!==Ci&&i.convert(m)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(m){let k=m===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==mi&&m!==bi&&!k&&i.convert(m)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE))}function a(m){if(m==="highp"){if(B.getShaderPrecisionFormat(B.VERTEX_SHADER,B.HIGH_FLOAT).precision>0&&B.getShaderPrecisionFormat(B.FRAGMENT_SHADER,B.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&B.getShaderPrecisionFormat(B.VERTEX_SHADER,B.MEDIUM_FLOAT).precision>0&&B.getShaderPrecisionFormat(B.FRAGMENT_SHADER,B.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",h=a(o);h!==o&&(Wt("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let c=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&c===!1;e.reversedDepthBuffer===!0&&c===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&c===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=B.getParameter(B.MAX_TEXTURE_IMAGE_UNITS),u=B.getParameter(B.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=B.getParameter(B.MAX_TEXTURE_SIZE),l=B.getParameter(B.MAX_CUBE_MAP_TEXTURE_SIZE),A=B.getParameter(B.MAX_VERTEX_ATTRIBS),f=B.getParameter(B.MAX_VERTEX_UNIFORM_VECTORS),M=B.getParameter(B.MAX_VARYING_VECTORS),I=B.getParameter(B.MAX_FRAGMENT_UNIFORM_VECTORS),Z=B.getParameter(B.MAX_SAMPLES),$=B.getParameter(B.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:a,textureFormatReadable:s,textureTypeReadable:r,precision:o,logarithmicDepthBuffer:d,reversedDepthBuffer:c,maxTextures:p,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:l,maxAttributes:A,maxVertexUniforms:f,maxVaryings:M,maxFragmentUniforms:I,maxSamples:Z,samples:$}}function Sm(B){let t=this,e=null,i=0,n=!1,U=!1,s=new Ei,r=new Xt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){let p=c.length!==0||d||i!==0||n;return n=d,i=c.length,p},this.beginShadows=function(){U=!0,h(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(c,d){e=h(c,d,0)},this.setState=function(c,d,p){let u=c.clippingPlanes,x=c.clipIntersection,l=c.clipShadows,A=B.get(c);if(!n||u===null||u.length===0||U&&!l)U?h(null):o();else{let f=U?0:i,M=f*4,I=A.clippingState||null;a.value=I,I=h(u,d,M,p);for(let Z=0;Z!==M;++Z)I[Z]=e[Z];A.clippingState=I,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=f}};function o(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(c,d,p,u){let x=c!==null?c.length:0,l=null;if(x!==0){if(l=a.value,u!==!0||l===null){let A=p+x*4,f=d.matrixWorldInverse;r.getNormalMatrix(f),(l===null||l.length<A)&&(l=new Float32Array(A));for(let M=0,I=p;M!==x;++M,I+=4)s.copy(c[M]).applyMatrix4(f,r),s.normal.toArray(l,I),l[I+3]=s.constant}a.value=l,a.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,l}}var LU=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new gU(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Vi(5,5,5),U=new be({name:"CubemapFromEquirect",uniforms:BB(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ve,blending:tB});U.uniforms.tEquirect.value=e;let s=new jt(n,U),r=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Ve),new WB(1,10,this).update(t,s),e.minFilter=r,s.geometry.dispose(),s.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let U=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,i,n);t.setRenderTarget(U)}},ih=256,Cm=3,Km=20,bh=256,Mh=16,qm=3,vm=new T,Gm=new Ht,PB=class B{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new WB(1,10,null),this._boxMesh=new jt(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,U={}){let{size:s=256,position:r=vm}=U,a=this._renderer;this._setSize(s);let o=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let c=a.autoClear,d=a.autoClearColor,p=a.autoClearDepth,u=a.autoClearStencil,x=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null&&(t.background=a.getClearColor(Gm));let l=new WB(i,n,h);return l.position.copy(r),l.update(a,t),a.autoClear=c,a.autoClearColor=d,a.autoClearDepth=p,a.autoClearStencil=u,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ih,Qc(t))}_fromTexture(t,e){t.mapping===iB||t.mapping===HB?this._setSize(t.image.length===0?ih:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=nh(t,!1,!1),i=Math.log2(t)-Cm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,U=this._cubeCamera;n.material=i,U.renderTarget=t,U.activeMipmapLevel=e;let s=t.width>>e;t.viewport.set(0,0,s,s),U.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===iB||t.mapping===HB?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Nm(),this._integrationMaterial=Em());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let U=this._integrationMaterial.uniforms;U.envMap.value=this._sourceTarget.texture,U.sourceLod.value=Math.log2(e/Mh);for(let s=0;s<=i;s++){let r=B.lodToRoughness(s,i);if(s>i-qm)U.roughness.value=r,this._renderCube(t,s,this._integrationMaterial);else{let a=r>0?Math.log2(e)+.5*Math.log2(6/(bh*Math.pow(r,4)))+.5:0;n.roughness.value=r,n.lodBias.value=a,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ym());let i=this._blurMaterial,n=i.uniforms,U=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=U.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(U,0,i)}};function nh(B,t,e){return new LU(B,{minFilter:Fi,generateMipmaps:t,type:fi,colorSpace:Pn,depthBuffer:e})}function OU(B,t,e){return new be({name:B,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:ve,blending:tB,depthTest:!1,depthWrite:!1})}function Nm(){return OU("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Em(){return OU("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ym(){return OU("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Km}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bh(){return OU("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Uh(){return OU("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jm(B){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?s(d):U(d)}function U(d){if(d&&d.isTexture){let p=d.mapping;if(p===mr||p===fr)if(t.has(d)){let u=t.get(d).texture;return r(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let x=new LU(u.height);return x.fromEquirectangularTexture(B,d),t.set(d,x),d.addEventListener("dispose",o),r(x.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,u=p===mr||p===fr,x=p===iB||p===HB;if(u||x){let l=e.get(d),A=l!==void 0?l.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==A)return i===null&&(i=new PB(B)),l=u?i.fromEquirectangular(d,l):i.fromCubemap(d,l),l.texture.pmremVersion=d.pmremVersion,e.set(d,l),l.texture;if(l!==void 0)return l.texture;{let f=d.image;return u&&f&&f.height>0||x&&f&&a(f)?(i===null&&(i=new PB(B)),l=u?i.fromEquirectangular(d):i.fromCubemap(d),l.texture.pmremVersion=d.pmremVersion,e.set(d,l),d.addEventListener("dispose",h),l.texture):null}}}return d}function r(d,p){return p===mr?d.mapping=iB:p===fr&&(d.mapping=HB),d}function a(d){let p=0,u=6;for(let x=0;x<u;x++)d[x]!==void 0&&p++;return p===u}function o(d){let p=d.target;p.removeEventListener("dispose",o);let u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function c(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:c}}function Tm(B){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=B.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&AU("WebGLRenderer: "+i+" extension not supported."),n}}}function Fm(B,t,e,i){let n={},U=new WeakMap,s=new FinalizationRegistry(u=>delete n[u]);function r(u){a(u.target)}function a(u){u.index!==null&&t.remove(u.index);for(let l in u.attributes)t.remove(u.attributes[l]);u.removeEventListener("dispose",r),delete n[u.id],s.unregister(u);let x=U.get(u);x&&(t.remove(x),U.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(u,x){return n[x.id]!==void 0||(x.addEventListener("dispose",r),n[x.id]=new WeakRef(x),s.register(x,x.id,x),e.memory.geometries++),x}function h(u){let x=u.attributes;for(let l in x)t.update(x[l],B.ARRAY_BUFFER)}function c(u){let x=u.index,l=u.attributes.position,A=0;if(l===void 0)return;let f=x!==null?x.array.length:l.array.length/3-1,M=l.count>=65535?fU:mU,I=new M(Math.ceil(f/3)*6,1),Z=I.array;if(x!==null){let m=x.array;A=x.version;for(let k=0,_=0;k<f;k+=3){let R=m[k+0],S=m[k+1],q=m[k+2];Z[_++]=R,Z[_++]=S,Z[_++]=S,Z[_++]=q,Z[_++]=q,Z[_++]=R}}else{A=l.version;for(let m=0,k=0;m<f;m+=3){let _=m+0,R=m+1,S=m+2;Z[k++]=_,Z[k++]=R,Z[k++]=R,Z[k++]=S,Z[k++]=S,Z[k++]=_}}I.version=A;let $=U.get(u);$&&t.remove($),U.set(u,I)}function d(u){let x=U.get(u);if(x){let l=u.index;l!==null&&x.version<l.version&&c(u)}else c(u);return U.get(u)}function p(){for(let u in n){let x=n[u].deref();x!==void 0&&a(x)}}return{get:o,update:h,getWireframeAttribute:d,dispose:p}}function Wm(B,t,e){let i;function n(c){i=c}let U,s;function r(c){U=c.type,s=c.bytesPerElement}function a(c,d){B.drawElements(i,d,U,c*s),e.update(d,i,1)}function o(c,d,p){p!==0&&(B.drawElementsInstanced(i,d,U,c*s,p),e.update(d,i,p))}function h(c,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,U,c,0,p);let x=0;for(let l=0;l<p;l++)x+=d[l];e.update(x,i,1)}this.setMode=n,this.setIndex=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=h}function jm(B){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(U,s,r){switch(e.calls++,s){case B.TRIANGLES:e.triangles+=r*(U/3);break;case B.LINES:e.lines+=r*(U/2);break;case B.LINE_STRIP:e.lines+=r*(U-1);break;case B.LINE_LOOP:e.lines+=r*U;break;case B.POINTS:e.points+=r*U;break;default:Ot("WebGLInfo: Unknown draw mode:",s);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function zm(B,t,e){let i=new WeakMap,n=new ce;function U(s,r,a){let o=s.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,c=h!==void 0?h.length:0,d=i.get(r);if(d===void 0||d.count!==c){let _=function(){m.dispose(),i.delete(r),r.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=r.morphAttributes.position!==void 0,u=r.morphAttributes.normal!==void 0,x=r.morphAttributes.color!==void 0,l=r.morphAttributes.position||[],A=r.morphAttributes.normal||[],f=r.morphAttributes.color||[],M=0;p===!0&&(M=1),u===!0&&(M=2),x===!0&&(M=3);let I=r.attributes.position.count*M,Z=1;I>t.maxTextureSize&&(Z=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let $=new Float32Array(I*Z*4*c),m=new uU($,I,Z,c);m.type=bi,m.needsUpdate=!0;let k=M*4;for(let R=0;R<c;R++){let S=l[R],q=A[R],v=f[R],K=I*Z*4*R;for(let z=0;z<S.count;z++){let E=z*k;p===!0&&(n.fromBufferAttribute(S,z),$[K+E+0]=n.x,$[K+E+1]=n.y,$[K+E+2]=n.z,$[K+E+3]=0),u===!0&&(n.fromBufferAttribute(q,z),$[K+E+4]=n.x,$[K+E+5]=n.y,$[K+E+6]=n.z,$[K+E+7]=0),x===!0&&(n.fromBufferAttribute(v,z),$[K+E+8]=n.x,$[K+E+9]=n.y,$[K+E+10]=n.z,$[K+E+11]=v.itemSize===4?n.w:1)}}d={count:c,texture:m,size:new Jt(I,Z)},i.set(r,d),r.addEventListener("dispose",_)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)a.getUniforms().setValue(B,"morphTexture",s.morphTexture,e);else{let p=0;for(let x=0;x<o.length;x++)p+=o[x];let u=r.morphTargetsRelative?1:1-p;a.getUniforms().setValue(B,"morphTargetBaseInfluence",u),a.getUniforms().setValue(B,"morphTargetInfluences",o)}a.getUniforms().setValue(B,"morphTargetsTexture",d.texture,e),a.getUniforms().setValue(B,"morphTargetsTextureSize",d.size)}return{update:U}}function Hm(B,t,e,i,n){let U=new WeakMap;function s(o){let h=n.render.frame,c=o.geometry,d=t.get(o,c);if(U.get(d)!==h&&(t.update(d),U.set(d,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),U.get(o)!==h&&(e.update(o.instanceMatrix,B.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,B.ARRAY_BUFFER),U.set(o,h))),o.isSkinnedMesh){let p=o.skeleton;U.get(p)!==h&&(p.update(),U.set(p,h))}return d}function r(){U=new WeakMap}function a(o){let h=o.target;h.removeEventListener("dispose",a),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:r}}var Lm={[go]:"LINEAR_TONE_MAPPING",[$o]:"REINHARD_TONE_MAPPING",[bo]:"CINEON_TONE_MAPPING",[Mo]:"ACES_FILMIC_TONE_MAPPING",[_o]:"AGX_TONE_MAPPING",[So]:"NEUTRAL_TONE_MAPPING",[Zo]:"CUSTOM_TONE_MAPPING"};function Om(B,t,e,i,n,U){let s=new We(t,e,{type:B,depthBuffer:n,stencilBuffer:U,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),r=null,a=null,o=null,h=new re;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let c=new Ds({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new jt(h,c),p=new Yn(-1,1,1,-1,0,1),u=null,x=null,l=!1,A,f=null,M=[],I=!1;this.setSize=function(Z,$){s.setSize(Z,$),r!==null&&r.setSize(Z,$),a!==null&&a.setSize(Z,$);for(let m=0;m<M.length;m++){let k=M[m];k.setSize&&k.setSize(Z,$)}},this.setEffects=function(Z){M=Z,I=M.length>0&&M[0].isRenderPass===!0;let $=s.width,m=s.height;M.length>0&&r===null&&(r=new We($,m,{type:fi,depthBuffer:!1,stencilBuffer:!1}),a=new We($,m,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let k=n===!0&&M.some(_=>_.needsDepthTexture===!0);k!==(s.depthTexture!==null)&&(k===!0&&o===null&&(o=new Ji($,m),U===!0&&(o.format=cn,o.type=nB)),s.dispose(),s.depthTexture=k?o:null,s.resolveDepthBuffer=k,s.storeMultisampledDepthBuffer=k);for(let _=0;_<M.length;_++){let R=M[_];R.setSize&&R.setSize($,m),k&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(o)}},this.begin=function(Z,$){if(l||Z.toneMapping===Si&&M.length===0)return!1;if(f=$,$!==null){let m=$.width,k=$.height;(s.width!==m||s.height!==k)&&this.setSize(m,k)}return I===!1&&Z.setRenderTarget(s),A=Z.toneMapping,Z.toneMapping=Si,!0},this.hasRenderPass=function(){return I},this.end=function(Z,$){Z.toneMapping=A,l=!0;let m=s,k=r;for(let _=0;_<M.length;_++){let R=M[_];R.enabled!==!1&&(R.render(Z,k,m,$),R.needsSwap!==!1&&(m=k,k=k===r?a:r))}if(u!==Z.outputColorSpace||x!==Z.toneMapping){u=Z.outputColorSpace,x=Z.toneMapping,c.defines={},Be.getTransfer(u)===Ae&&(c.defines.SRGB_TRANSFER="");let _=Lm[x];_&&(c.defines[_]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=m.texture,Z.setRenderTarget(f),Z.render(d,p),f=null,l=!1},this.isCompositing=function(){return l},this.dispose=function(){s.dispose(),r!==null&&r.dispose(),a!==null&&a.dispose(),h.dispose(),c.dispose()}}var Zh=new ci,_h=new Ji(1,1),Sh=new $U(1),Ch=new uU,Kh=new Vs,qh=new gU,sh=[],rh=[],ah=new Float32Array(16),oh=new Float32Array(9),dh=new Float32Array(4);function XB(B,t,e){let i=B[0];if(i<=0||i>0)return B;let n=t*e,U=sh[n];if(U===void 0&&(U=new Float32Array(n),sh[n]=U),t!==0){i.toArray(U,0);for(let s=1,r=0;s!==t;++s)r+=e,B[s].toArray(U,r)}return U}function Ge(B,t){if(B.length!==t.length)return!1;for(let e=0,i=B.length;e<i;e++)if(B[e]!==t[e])return!1;return!0}function Ne(B,t){for(let e=0,i=t.length;e<i;e++)B[e]=t[e]}function ra(B,t){let e=rh[t];e===void 0&&(e=new Int32Array(t),rh[t]=e);for(let i=0;i!==t;++i)e[i]=B.allocateTextureUnit();return e}function Pm(B,t){let e=this.cache;e[0]!==t&&(B.uniform1f(this.addr,t),e[0]=t)}function Xm(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(B.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;B.uniform2fv(this.addr,t),Ne(e,t)}}function Vm(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(B.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(B.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;B.uniform3fv(this.addr,t),Ne(e,t)}}function wm(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(B.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;B.uniform4fv(this.addr,t),Ne(e,t)}}function Qm(B,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;B.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ge(e,i))return;dh.set(i),B.uniformMatrix2fv(this.addr,!1,dh),Ne(e,i)}}function Ym(B,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;B.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ge(e,i))return;oh.set(i),B.uniformMatrix3fv(this.addr,!1,oh),Ne(e,i)}}function Dm(B,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;B.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ge(e,i))return;ah.set(i),B.uniformMatrix4fv(this.addr,!1,ah),Ne(e,i)}}function tf(B,t){let e=this.cache;e[0]!==t&&(B.uniform1i(this.addr,t),e[0]=t)}function ef(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(B.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;B.uniform2iv(this.addr,t),Ne(e,t)}}function nf(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(B.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;B.uniform3iv(this.addr,t),Ne(e,t)}}function Bf(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(B.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;B.uniform4iv(this.addr,t),Ne(e,t)}}function Uf(B,t){let e=this.cache;e[0]!==t&&(B.uniform1ui(this.addr,t),e[0]=t)}function sf(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(B.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;B.uniform2uiv(this.addr,t),Ne(e,t)}}function rf(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(B.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;B.uniform3uiv(this.addr,t),Ne(e,t)}}function af(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(B.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;B.uniform4uiv(this.addr,t),Ne(e,t)}}function aa(B){return B.version===0&&(B.compareFunction=To,B.needsUpdate=!0),B}function of(B,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(B.uniform1i(this.addr,n),i[0]=n);let U;this.type===B.SAMPLER_2D_SHADOW?U=aa(_h):U=Zh,e.setTexture2D(t||U,n)}function df(B,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(B.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Kh,n)}function cf(B,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(B.uniform1i(this.addr,n),i[0]=n);let U;this.type===B.SAMPLER_CUBE_SHADOW?U=aa(Sh):U=qh,e.setTextureCube(t||U,n)}function hf(B,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(B.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ch,n)}function Af(B){switch(B){case 5126:return Pm;case 35664:return Xm;case 35665:return Vm;case 35666:return wm;case 35674:return Qm;case 35675:return Ym;case 35676:return Dm;case 5124:case 35670:return tf;case 35667:case 35671:return ef;case 35668:case 35672:return nf;case 35669:case 35673:return Bf;case 5125:return Uf;case 36294:return sf;case 36295:return rf;case 36296:return af;case 35678:case 36198:case 36298:case 36306:case 35682:return of;case 35679:case 36299:case 36307:return df;case 35680:case 36300:case 36308:case 36293:return cf;case 36289:case 36303:case 36311:case 36292:return hf}}function lf(B,t){B.uniform1fv(this.addr,t)}function pf(B,t){let e=XB(t,this.size,2);B.uniform2fv(this.addr,e)}function uf(B,t){let e=XB(t,this.size,3);B.uniform3fv(this.addr,e)}function mf(B,t){let e=XB(t,this.size,4);B.uniform4fv(this.addr,e)}function ff(B,t){let e=XB(t,this.size,4);B.uniformMatrix2fv(this.addr,!1,e)}function xf(B,t){let e=XB(t,this.size,9);B.uniformMatrix3fv(this.addr,!1,e)}function kf(B,t){let e=XB(t,this.size,16);B.uniformMatrix4fv(this.addr,!1,e)}function If(B,t){B.uniform1iv(this.addr,t)}function Rf(B,t){B.uniform2iv(this.addr,t)}function gf(B,t){B.uniform3iv(this.addr,t)}function $f(B,t){B.uniform4iv(this.addr,t)}function bf(B,t){B.uniform1uiv(this.addr,t)}function Mf(B,t){B.uniform2uiv(this.addr,t)}function Zf(B,t){B.uniform3uiv(this.addr,t)}function _f(B,t){B.uniform4uiv(this.addr,t)}function Sf(B,t,e){let i=this.cache,n=t.length,U=ra(e,n);Ge(i,U)||(B.uniform1iv(this.addr,U),Ne(i,U));let s;this.type===B.SAMPLER_2D_SHADOW?s=aa(_h):s=Zh;for(let r=0;r!==n;++r)e.setTexture2D(t[r]||s,U[r])}function Cf(B,t,e){let i=this.cache,n=t.length,U=ra(e,n);Ge(i,U)||(B.uniform1iv(this.addr,U),Ne(i,U));for(let s=0;s!==n;++s)e.setTexture3D(t[s]||Kh,U[s])}function Kf(B,t,e){let i=this.cache,n=t.length,U=ra(e,n);Ge(i,U)||(B.uniform1iv(this.addr,U),Ne(i,U));let s;this.type===B.SAMPLER_CUBE_SHADOW?s=aa(Sh):s=qh;for(let r=0;r!==n;++r)e.setTextureCube(t[r]||s,U[r])}function qf(B,t,e){let i=this.cache,n=t.length,U=ra(e,n);Ge(i,U)||(B.uniform1iv(this.addr,U),Ne(i,U));for(let s=0;s!==n;++s)e.setTexture2DArray(t[s]||Ch,U[s])}function vf(B){switch(B){case 5126:return lf;case 35664:return pf;case 35665:return uf;case 35666:return mf;case 35674:return ff;case 35675:return xf;case 35676:return kf;case 5124:case 35670:return If;case 35667:case 35671:return Rf;case 35668:case 35672:return gf;case 35669:case 35673:return $f;case 5125:return bf;case 36294:return Mf;case 36295:return Zf;case 36296:return _f;case 35678:case 36198:case 36298:case 36306:case 35682:return Sf;case 35679:case 36299:case 36307:return Cf;case 35680:case 36300:case 36308:case 36293:return Kf;case 36289:case 36303:case 36311:case 36292:return qf}}var wo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Af(e.type)}},Qo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vf(e.type)}},Yo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let U=0,s=n.length;U!==s;++U){let r=n[U];r.setValue(t,e[r.id],i)}}},Xo=/(\w+)(\])?(\[|\.)?/g;function ch(B,t){B.seq.push(t),B.map[t.id]=t}function Gf(B,t,e){let i=B.name,n=i.length;for(Xo.lastIndex=0;;){let U=Xo.exec(i),s=Xo.lastIndex,r=U[1],a=U[2]==="]",o=U[3];if(a&&(r=r|0),o===void 0||o==="["&&s+2===n){ch(e,o===void 0?new wo(r,B,t):new Qo(r,B,t));break}else{let c=e.map[r];c===void 0&&(c=new Yo(r),ch(e,c)),e=c}}}var OB=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Gf(r,a,this)}let n=[],U=[];for(let s of this.seq)s.type===t.SAMPLER_2D_SHADOW||s.type===t.SAMPLER_CUBE_SHADOW||s.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(s):U.push(s);n.length>0&&(this.seq=n.concat(U))}setValue(t,e,i,n){let U=this.map[e];U!==void 0&&U.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let U=0,s=e.length;U!==s;++U){let r=e[U],a=i[r.id];a.needsUpdate!==!1&&r.setValue(t,a.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,U=t.length;n!==U;++n){let s=t[n];s.id in e&&i.push(s)}return i}};function hh(B,t,e){let i=B.createShader(t);return B.shaderSource(i,e),B.compileShader(i),i}var Nf=37297,Ef=0;function yf(B,t){let e=B.split(`
`),i=[],n=Math.max(t-6,0),U=Math.min(t+6,e.length);for(let s=n;s<U;s++){let r=s+1;i.push(`${r===t?">":" "} ${r}: ${e[s]}`)}return i.join(`
`)}var Ah=new Xt;function Jf(B){Be._getMatrix(Ah,Be.workingColorSpace,B);let t=`mat3( ${Ah.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(B)){case pU:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",B),[t,"LinearTransferOETF"]}}function lh(B,t,e){let i=B.getShaderParameter(t,B.COMPILE_STATUS),U=(B.getShaderInfoLog(t)||"").trim();if(i&&U==="")return"";let s=/ERROR: 0:(\d+)/.exec(U);if(s){let r=parseInt(s[1]);return e.toUpperCase()+`

`+U+`

`+yf(B.getShaderSource(t),r)}else return U}function Tf(B,t){let e=Jf(t);return[`vec4 ${B}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ff={[go]:"Linear",[$o]:"Reinhard",[bo]:"Cineon",[Mo]:"ACESFilmic",[_o]:"AgX",[So]:"Neutral",[Zo]:"Custom"};function Wf(B,t){let e=Ff[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+B+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+B+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ua=new T;function jf(){Be.getLuminanceCoefficients(Ua);let B=Ua.x.toFixed(4),t=Ua.y.toFixed(4),e=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${B}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zf(B){return[B.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",B.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(HU).join(`
`)}function Hf(B){let t=[];for(let e in B){let i=B[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Lf(B,t){let e={},i=B.getProgramParameter(t,B.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let U=B.getActiveAttrib(t,n),s=U.name,r=1;U.type===B.FLOAT_MAT2&&(r=2),U.type===B.FLOAT_MAT3&&(r=3),U.type===B.FLOAT_MAT4&&(r=4),e[s]={type:U.type,location:B.getAttribLocation(t,s),locationSize:r}}return e}function HU(B){return B!==""}function ph(B,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return B.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function uh(B,t){return B.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Of=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(B){return B.replace(Of,Pf)}function Pf(B,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Do(e)}var Xf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(B){return B.replace(Xf,Vf)}function Vf(B,t,e,i){let n="";for(let U=parseInt(t);U<parseInt(e);U++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return n}function fh(B){let t=`precision ${B.precision} float;
	precision ${B.precision} int;
	precision ${B.precision} sampler2D;
	precision ${B.precision} samplerCube;
	precision ${B.precision} sampler3D;
	precision ${B.precision} sampler2DArray;
	precision ${B.precision} sampler2DShadow;
	precision ${B.precision} samplerCubeShadow;
	precision ${B.precision} sampler2DArrayShadow;
	precision ${B.precision} isampler2D;
	precision ${B.precision} isampler3D;
	precision ${B.precision} isamplerCube;
	precision ${B.precision} isampler2DArray;
	precision ${B.precision} usampler2D;
	precision ${B.precision} usampler3D;
	precision ${B.precision} usamplerCube;
	precision ${B.precision} usampler2DArray;
	`;return B.precision==="highp"?t+=`
#define HIGH_PRECISION`:B.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:B.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var wf={[Dn]:"SHADOWMAP_TYPE_PCF",[jB]:"SHADOWMAP_TYPE_VSM"};function Qf(B){return wf[B.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yf={[HB]:"ENVMAP_MODE_REFRACTION"};function Df(B){return B.envMap===!1?"ENVMAP_MODE_REFLECTION":Yf[B.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tx={[Ro]:"ENVMAP_BLENDING_MULTIPLY",[Nc]:"ENVMAP_BLENDING_MIX",[Ec]:"ENVMAP_BLENDING_ADD"};function ex(B){return B.envMap===!1?"ENVMAP_BLENDING_NONE":tx[B.combine]||"ENVMAP_BLENDING_NONE"}function ix(B,t,e,i){let n=B.getContext(),U=e.defines,s=e.vertexShader,r=e.fragmentShader,a=Qf(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Df(e),c=ex(e),d=zf(e),p=Hf(U),u=n.createProgram(),x,l,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(HU).join(`
`),x.length>0&&(x+=`
`),l=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(HU).join(`
`),l.length>0&&(l+=`
`)):(x=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(HU).join(`
`),l=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?te.tonemapping_pars_fragment:"",e.toneMapping!==Si?Wf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Tf("linearToOutputTexel",e.outputColorSpace),jf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(HU).join(`
`)),s=Do(s),s=ph(s,e),s=uh(s,e),r=Do(r),r=ph(r,e),r=uh(r,e),s=mh(s),r=mh(r),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,l=["#define varying in",e.glslVersion===Wo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);let f=A+x+s,M=A+l+r,I=hh(n,n.VERTEX_SHADER,f),Z=hh(n,n.FRAGMENT_SHADER,M);n.attachShader(u,I),n.attachShader(u,Z),e.index0AttributeName!==void 0?n.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(u,0,"position"),n.linkProgram(u);function $(R){if(B.debug.checkShaderErrors){let S=n.getProgramInfoLog(u)||"",q=n.getShaderInfoLog(I)||"",v=n.getShaderInfoLog(Z)||"",K=S.trim(),z=q.trim(),E=v.trim(),N=!0,L=!0;if(n.getProgramParameter(u,n.LINK_STATUS)===!1)if(N=!1,typeof B.debug.onShaderError=="function")B.debug.onShaderError(n,u,I,Z);else{let W=lh(n,I,"vertex"),O=lh(n,Z,"fragment");Ot("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(u,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+K+`
`+W+`
`+O)}else K!==""?Wt("WebGLProgram: Program Info Log:",K):(z===""||E==="")&&(L=!1);L&&(R.diagnostics={runnable:N,programLog:K,vertexShader:{log:z,prefix:x},fragmentShader:{log:E,prefix:l}})}n.deleteShader(I),n.deleteShader(Z),m=new OB(n,u),k=Lf(n,u)}let m;this.getUniforms=function(){return m===void 0&&$(this),m};let k;this.getAttributes=function(){return k===void 0&&$(this),k};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(u,Nf)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ef++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=I,this.fragmentShader=Z,this}var nx=0,td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ed(t),e.set(t,i)),i}},ed=class{constructor(t){this.id=nx++,this.code=t,this.usedTimes=0}};function Bx(B){return B===qn||B===WU||B===jU}function Ux(B,t,e,i,n,U){let s=new EB,r=new td,a=new Set,o=[],h=new Map,c=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return a.add(m),m===0?"uv":`uv${m}`}function u(m,k,_,R,S,q){let v=R.fog,K=S.geometry,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,E=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,N=t.get(m.envMap||z,E),L=d[m.type],W=i.precision;m.precision!==null&&(W=i.getMaxPrecision(m.precision),W!==m.precision&&Wt("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let O=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Q=O!==void 0?O.length:0,Ut=0;K.morphAttributes.position!==void 0&&(Ut=1),K.morphAttributes.normal!==void 0&&(Ut=2),K.morphAttributes.color!==void 0&&(Ut=3);let bt,j,H,Bt;if(L){let ht=Qi[L];bt=ht.vertexShader,j=ht.fragmentShader}else{bt=m.vertexShader,j=m.fragmentShader;let ht=r.getVertexShaderStage(m),Zt=r.getFragmentShaderStage(m);r.update(m,ht,Zt),H=ht.id,Bt=Zt.id}let at=B.getRenderTarget(),st=B.state.buffers.depth.getReversed(),It=S.isInstancedMesh===!0,zt=S.isBatchedMesh===!0,ft=!!m.map,yt=!!m.matcap,Nt=!!N,Kt=Nt&&N.isPMREMTexture===!0,ee=!!m.aoMap,Et=!!m.lightMap,Ze=!!m.bumpMap&&m.wireframe===!1,le=!!m.normalMap,ni=!!m.displacementMap,Me=!!m.emissiveMap,Bi=!!m.metalnessMap,Ui=!!m.roughnessMap,si=m.anisotropy>0,F=m.clearcoat>0,Le=m.diffuseRoughness>0,pe=m.dispersion>0,fe=m.retroreflectivity>0,xt=m.iridescence>0,Ie=m.sheen>0,Gt=m.transmission>0,Ft=si&&!!m.anisotropyMap,C=F&&!!m.clearcoatMap,g=F&&!!m.clearcoatNormalMap,P=F&&!!m.clearcoatRoughnessMap,ot=Le&&!!m.diffuseRoughnessMap,nt=xt&&!!m.iridescenceMap,dt=xt&&!!m.iridescenceThicknessMap,ut=Ie&&!!m.sheenColorMap,tt=Ie&&!!m.sheenRoughnessMap,et=!!m.specularMap,lt=!!m.specularColorMap,G=!!m.specularIntensityMap,it=Gt&&!!m.transmissionMap,D=Gt&&!!m.thicknessMap,pt=!!m.gradientMap,ct=!!m.alphaMap,At=m.alphaTest>0,qt=!!m.alphaHash,J=!!m.extensions,w=Si;m.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(w=B.toneMapping);let rt=Kt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,$t={shaderID:L,shaderType:m.type,shaderName:m.name,vertexShader:bt,fragmentShader:j,defines:m.defines,customVertexShaderID:H,customFragmentShaderID:Bt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:zt,batchingColor:zt&&S._colorsTexture!==null,instancing:It,instancingColor:It&&S.instanceColor!==null,instancingMorph:It&&S.morphTexture!==null,outputColorSpace:at===null?B.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ft,matcap:yt,envMap:Nt,envMapMode:Nt&&N.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?rt.length-1:null,envMapSize:Kt?rt[0].width:null,aoMap:ee,lightMap:Et,bumpMap:Ze,normalMap:le,displacementMap:ni,emissiveMap:Me,normalMapObjectSpace:le&&m.normalMapType===Fc,normalMapTangentSpace:le&&m.normalMapType===na,packedNormalMap:le&&m.normalMapType===na&&Bx(m.normalMap.format),metalnessMap:Bi,roughnessMap:Ui,anisotropy:si,anisotropyMap:Ft,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:g,clearcoatRoughnessMap:P,diffuseRoughness:Le,diffuseRoughnessMap:ot,dispersion:pe,retroreflection:fe,iridescence:xt,iridescenceMap:nt,iridescenceThicknessMap:dt,sheen:Ie,sheenColorMap:ut,sheenRoughnessMap:tt,specularMap:et,specularColorMap:lt,specularIntensityMap:G,transmission:Gt,transmissionMap:it,thicknessMap:D,gradientMap:pt,opaque:m.transparent===!1&&m.blending===zB&&m.alphaToCoverage===!1,alphaMap:ct,alphaTest:At,alphaHash:qt,combine:m.combine,mapUv:ft&&p(m.map.channel),aoMapUv:ee&&p(m.aoMap.channel),lightMapUv:Et&&p(m.lightMap.channel),bumpMapUv:Ze&&p(m.bumpMap.channel),normalMapUv:le&&p(m.normalMap.channel),displacementMapUv:ni&&p(m.displacementMap.channel),emissiveMapUv:Me&&p(m.emissiveMap.channel),metalnessMapUv:Bi&&p(m.metalnessMap.channel),roughnessMapUv:Ui&&p(m.roughnessMap.channel),anisotropyMapUv:Ft&&p(m.anisotropyMap.channel),clearcoatMapUv:C&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:g&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(m.sheenRoughnessMap.channel),specularMapUv:et&&p(m.specularMap.channel),specularColorMapUv:lt&&p(m.specularColorMap.channel),specularIntensityMapUv:G&&p(m.specularIntensityMap.channel),transmissionMapUv:it&&p(m.transmissionMap.channel),thicknessMapUv:D&&p(m.thicknessMap.channel),alphaMapUv:ct&&p(m.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(le||si),vertexNormals:!!K.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!K.attributes.uv&&(ft||ct),fog:!!v,useFog:m.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||K.attributes.normal===void 0&&le===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:st,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Ut,numSunLights:k.sun.length,numDirLights:k.directional.length,numPointLights:k.point.length,numSpotLights:k.spot.length,numSpotLightMaps:k.spotLightMap.length,numRectAreaLights:k.rectArea.length,numHemiLights:k.hemi.length,numSunLightShadows:k.sunShadowMap.length,numDirLightShadows:k.directionalShadowMap.length,numPointLightShadows:k.pointShadowMap.length,numSpotLightShadows:k.spotShadowMap.length,numSpotLightShadowsWithMaps:k.numSpotLightShadowsWithMaps,numLightProbes:k.numLightProbes,numLightProbeGrids:q.filter(ht=>ht.texture!==null).length,numClippingPlanes:U.numPlanes,numClipIntersection:U.numIntersection,dithering:m.dithering,shadowMapEnabled:B.shadowMap.enabled&&_.length>0,shadowMapType:B.shadowMap.type,toneMapping:w,decodeVideoTexture:ft&&m.map.isVideoTexture===!0&&Be.getTransfer(m.map.colorSpace)===Ae,decodeVideoTextureEmissive:Me&&m.emissiveMap.isVideoTexture===!0&&Be.getTransfer(m.emissiveMap.colorSpace)===Ae,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ce,flipSided:m.side===ve,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:J&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(J&&m.extensions.multiDraw===!0||zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return $t.vertexUv1s=a.has(1),$t.vertexUv2s=a.has(2),$t.vertexUv3s=a.has(3),a.clear(),$t}function x(m){let k=[];if(m.shaderID?k.push(m.shaderID):(k.push(m.customVertexShaderID),k.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)k.push(_),k.push(m.defines[_]);return m.isRawShaderMaterial===!1&&(l(k,m),A(k,m),k.push(B.outputColorSpace)),k.push(m.customProgramCacheKey),k.join()}function l(m,k){m.push(k.precision),m.push(k.outputColorSpace),m.push(k.envMapMode),m.push(k.envMapPMREM),m.push(k.envMapMaxLod),m.push(k.envMapSize),m.push(k.mapUv),m.push(k.alphaMapUv),m.push(k.lightMapUv),m.push(k.aoMapUv),m.push(k.bumpMapUv),m.push(k.normalMapUv),m.push(k.displacementMapUv),m.push(k.emissiveMapUv),m.push(k.metalnessMapUv),m.push(k.roughnessMapUv),m.push(k.anisotropyMapUv),m.push(k.clearcoatMapUv),m.push(k.clearcoatNormalMapUv),m.push(k.clearcoatRoughnessMapUv),m.push(k.diffuseRoughnessMapUv),m.push(k.iridescenceMapUv),m.push(k.iridescenceThicknessMapUv),m.push(k.sheenColorMapUv),m.push(k.sheenRoughnessMapUv),m.push(k.specularMapUv),m.push(k.specularColorMapUv),m.push(k.specularIntensityMapUv),m.push(k.transmissionMapUv),m.push(k.thicknessMapUv),m.push(k.combine),m.push(k.fogExp2),m.push(k.sizeAttenuation),m.push(k.morphTargetsCount),m.push(k.numSunLights),m.push(k.numDirLights),m.push(k.numPointLights),m.push(k.numSpotLights),m.push(k.numSpotLightMaps),m.push(k.numHemiLights),m.push(k.numRectAreaLights),m.push(k.numSunLightShadows),m.push(k.numDirLightShadows),m.push(k.numPointLightShadows),m.push(k.numSpotLightShadows),m.push(k.numSpotLightShadowsWithMaps),m.push(k.numLightProbes),m.push(k.numLightProbeGrids),m.push(k.shadowMapType),m.push(k.toneMapping),m.push(k.numClippingPlanes),m.push(k.numClipIntersection),m.push(k.depthPacking)}function A(m,k){s.disableAll(),k.instancing&&s.enable(0),k.instancingColor&&s.enable(1),k.instancingMorph&&s.enable(2),k.matcap&&s.enable(3),k.envMap&&s.enable(4),k.normalMapObjectSpace&&s.enable(5),k.normalMapTangentSpace&&s.enable(6),k.clearcoat&&s.enable(7),k.iridescence&&s.enable(8),k.alphaTest&&s.enable(9),k.vertexColors&&s.enable(10),k.vertexAlphas&&s.enable(11),k.vertexUv1s&&s.enable(12),k.vertexUv2s&&s.enable(13),k.vertexUv3s&&s.enable(14),k.vertexTangents&&s.enable(15),k.anisotropy&&s.enable(16),k.alphaHash&&s.enable(17),k.batching&&s.enable(18),k.dispersion&&s.enable(19),k.retroreflection&&s.enable(24),k.diffuseRoughness&&s.enable(25),k.batchingColor&&s.enable(20),k.gradientMap&&s.enable(21),k.packedNormalMap&&s.enable(22),k.vertexNormals&&s.enable(23),m.push(s.mask),s.disableAll(),k.fog&&s.enable(0),k.useFog&&s.enable(1),k.flatShading&&s.enable(2),k.logarithmicDepthBuffer&&s.enable(3),k.reversedDepthBuffer&&s.enable(4),k.skinning&&s.enable(5),k.morphTargets&&s.enable(6),k.morphNormals&&s.enable(7),k.morphColors&&s.enable(8),k.premultipliedAlpha&&s.enable(9),k.shadowMapEnabled&&s.enable(10),k.doubleSided&&s.enable(11),k.flipSided&&s.enable(12),k.useDepthPacking&&s.enable(13),k.dithering&&s.enable(14),k.transmission&&s.enable(15),k.sheen&&s.enable(16),k.opaque&&s.enable(17),k.pointsUvs&&s.enable(18),k.decodeVideoTexture&&s.enable(19),k.decodeVideoTextureEmissive&&s.enable(20),k.alphaToCoverage&&s.enable(21),k.numLightProbeGrids>0&&s.enable(22),k.hasPositionAttribute&&s.enable(23),m.push(s.mask)}function f(m){let k=d[m.type],_;if(k){let R=Qi[k];_=Dc.clone(R.uniforms)}else _=m.uniforms;return _}function M(m,k){let _=h.get(k);return _!==void 0?++_.usedTimes:(_=new ix(B,k,m,n),o.push(_),h.set(k,_)),_}function I(m){if(--m.usedTimes===0){let k=o.indexOf(m);o[k]=o[o.length-1],o.pop(),h.delete(m.cacheKey),m.destroy()}}function Z(m){r.remove(m)}function $(){r.dispose()}return{getParameters:u,getProgramCacheKey:x,getUniforms:f,acquireProgram:M,releaseProgram:I,releaseShaderCache:Z,programs:o,dispose:$}}function sx(){let B=new WeakMap;function t(s){return B.has(s)}function e(s){let r=B.get(s);return r===void 0&&(r={},B.set(s,r)),r}function i(s){B.delete(s)}function n(s,r,a){B.get(s)[r]=a}function U(){B=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:U}}function rx(B,t){return B.groupOrder!==t.groupOrder?B.groupOrder-t.groupOrder:B.renderOrder!==t.renderOrder?B.renderOrder-t.renderOrder:B.material.id!==t.material.id?B.material.id-t.material.id:B.materialVariant!==t.materialVariant?B.materialVariant-t.materialVariant:B.z!==t.z?B.z-t.z:B.id-t.id}function xh(B,t){return B.groupOrder!==t.groupOrder?B.groupOrder-t.groupOrder:B.renderOrder!==t.renderOrder?B.renderOrder-t.renderOrder:B.z!==t.z?t.z-B.z:B.id-t.id}function kh(){let B=[],t=0,e=[],i=[],n=[];function U(){t=0,e.length=0,i.length=0,n.length=0}function s(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function r(d,p,u,x,l,A){let f=B[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,materialVariant:s(d),groupOrder:x,renderOrder:d.renderOrder,z:l,group:A},B[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.materialVariant=s(d),f.groupOrder=x,f.renderOrder=d.renderOrder,f.z=l,f.group=A),t++,f}function a(d,p,u,x,l,A,f){f.reversedDepth===!0&&(l=-l);let M=r(d,p,u,x,l,A);u.transmission>0?i.push(M):u.transparent===!0?n.push(M):e.push(M)}function o(d,p,u,x,l,A){let f=r(d,p,u,x,l,A);u.transmission>0?i.unshift(f):u.transparent===!0?n.unshift(f):e.unshift(f)}function h(d,p){e.length>1&&e.sort(d||rx),i.length>1&&i.sort(p||xh),n.length>1&&n.sort(p||xh)}function c(){for(let d=t,p=B.length;d<p;d++){let u=B[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:n,init:U,push:a,unshift:o,finish:c,sort:h}}function ax(){let B=new WeakMap;function t(i,n){let U=B.get(i),s;return U===void 0?(s=new kh,B.set(i,[s])):n>=U.length?(s=new kh,U.push(s)):s=U[n],s}function e(){B=new WeakMap}return{get:t,dispose:e}}function ox(){let B={};return{get:function(t){if(B[t.id]!==void 0)return B[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new T,color:new Ht};break;case"SpotLight":e={position:new T,direction:new T,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new T,halfWidth:new T,halfHeight:new T};break}return B[t.id]=e,e}}}function dx(){let B={};return{get:function(t){if(B[t.id]!==void 0)return B[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return B[t.id]=e,e}}}var cx=0;function hx(B,t){return(t.castShadow?2:0)-(B.castShadow?2:0)+(t.map?1:0)-(B.map?1:0)}function Ax(B){let t=new ox,e=dx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new T);let n=new T,U=new Qt,s=new Qt;function r(o){let h=0,c=0,d=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let p=0,u=0,x=0,l=0,A=0,f=0,M=0,I=0,Z=0,$=0,m=0,k=0,_=0,R=0;o.sort(hx);for(let q=0,v=o.length;q<v;q++){let K=o[q],z=K.color,E=K.intensity,N=K.distance,L=null;if(K.shadow&&K.shadow.map&&(K.shadow.map.texture.format===qn?L=K.shadow.map.texture:L=K.shadow.map.depthTexture||K.shadow.map.texture),K.isAmbientLight)h+=z.r*E,c+=z.g*E,d+=z.b*E;else if(K.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(K.sh.coefficients[W],E);R++}else if(K.isSunLight){let W=t.get(K);if(W.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let O=K.shadow,Q=e.get(K);Q.shadowIntensity=O.intensity,Q.shadowBias=O.bias,Q.shadowNormalBias=O.normalBias,Q.shadowRadius=O.radius,Q.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[u]=Q,i.sunShadowMap[u]=L;let Ut=O.getViewportCount();for(let bt=0;bt<Ut;bt++)i.sunShadowMatrix[x+bt]=O.getMatrix(bt),i.sunShadowCascade[x+bt]=O._cascadeData[bt];x+=Ut,u++}i.sun[p]=W,p++}else if(K.isDirectionalLight){let W=t.get(K);if(W.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let O=K.shadow,Q=e.get(K);Q.shadowIntensity=O.intensity,Q.shadowBias=O.bias,Q.shadowNormalBias=O.normalBias,Q.shadowRadius=O.radius,Q.shadowMapSize=O.mapSize,i.directionalShadow[l]=Q,i.directionalShadowMap[l]=L,i.directionalShadowMatrix[l]=K.shadow.matrix,Z++}i.directional[l]=W,l++}else if(K.isSpotLight){let W=t.get(K);W.position.setFromMatrixPosition(K.matrixWorld),W.color.copy(z).multiplyScalar(E),W.distance=N,W.coneCos=Math.cos(K.angle),W.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),W.decay=K.decay,i.spot[f]=W;let O=K.shadow;if(K.map&&(i.spotLightMap[k]=K.map,k++,O.updateMatrices(K),K.castShadow&&_++),i.spotLightMatrix[f]=O.matrix,K.castShadow){let Q=e.get(K);Q.shadowIntensity=O.intensity,Q.shadowBias=O.bias,Q.shadowNormalBias=O.normalBias,Q.shadowRadius=O.radius,Q.shadowMapSize=O.mapSize,i.spotShadow[f]=Q,i.spotShadowMap[f]=L,m++}f++}else if(K.isRectAreaLight){let W=t.get(K);W.color.copy(z).multiplyScalar(E),W.halfWidth.set(K.width*.5,0,0),W.halfHeight.set(0,K.height*.5,0),i.rectArea[M]=W,M++}else if(K.isPointLight){let W=t.get(K);if(W.color.copy(K.color).multiplyScalar(K.intensity),W.distance=K.distance,W.decay=K.decay,K.castShadow){let O=K.shadow,Q=e.get(K);Q.shadowIntensity=O.intensity,Q.shadowBias=O.bias,Q.shadowNormalBias=O.normalBias,Q.shadowRadius=O.radius,Q.shadowMapSize=O.mapSize,Q.shadowCameraNear=O.camera.near,Q.shadowCameraFar=O.camera.far,i.pointShadow[A]=Q,i.pointShadowMap[A]=L,i.pointShadowMatrix[A]=K.shadow.matrix,$++}i.point[A]=W,A++}else if(K.isHemisphereLight){let W=t.get(K);W.skyColor.copy(K.color).multiplyScalar(E),W.groundColor.copy(K.groundColor).multiplyScalar(E),i.hemi[I]=W,I++}}M>0&&(B.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=c,i.ambient[2]=d;let S=i.hash;(S.sunLength!==p||S.directionalLength!==l||S.pointLength!==A||S.spotLength!==f||S.rectAreaLength!==M||S.hemiLength!==I||S.numSunShadows!==u||S.numDirectionalShadows!==Z||S.numPointShadows!==$||S.numSpotShadows!==m||S.numSpotMaps!==k||S.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=l,i.spot.length=f,i.rectArea.length=M,i.point.length=A,i.hemi.length=I,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=Z,i.directionalShadowMap.length=Z,i.directionalShadowMatrix.length=Z,i.pointShadow.length=$,i.pointShadowMap.length=$,i.pointShadowMatrix.length=$,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+k-_,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=R,S.sunLength=p,S.directionalLength=l,S.pointLength=A,S.spotLength=f,S.rectAreaLength=M,S.hemiLength=I,S.numSunShadows=u,S.numDirectionalShadows=Z,S.numPointShadows=$,S.numSpotShadows=m,S.numSpotMaps=k,S.numLightProbes=R,i.version=cx++)}function a(o,h){let c=0,d=0,p=0,u=0,x=0,l=0,A=h.matrixWorldInverse;for(let f=0,M=o.length;f<M;f++){let I=o[f];if(I.isSunLight){let Z=i.sun[c];Z.direction.setFromMatrixPosition(I.matrixWorld),Z.direction.transformDirection(A),c++}else if(I.isDirectionalLight){let Z=i.directional[d];Z.direction.setFromMatrixPosition(I.matrixWorld),n.setFromMatrixPosition(I.target.matrixWorld),Z.direction.sub(n),Z.direction.transformDirection(A),d++}else if(I.isSpotLight){let Z=i.spot[u];Z.position.setFromMatrixPosition(I.matrixWorld),Z.position.applyMatrix4(A),Z.direction.setFromMatrixPosition(I.matrixWorld),n.setFromMatrixPosition(I.target.matrixWorld),Z.direction.sub(n),Z.direction.transformDirection(A),u++}else if(I.isRectAreaLight){let Z=i.rectArea[x];Z.position.setFromMatrixPosition(I.matrixWorld),Z.position.applyMatrix4(A),s.identity(),U.copy(I.matrixWorld),U.premultiply(A),s.extractRotation(U),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),Z.halfWidth.applyMatrix4(s),Z.halfHeight.applyMatrix4(s),x++}else if(I.isPointLight){let Z=i.point[p];Z.position.setFromMatrixPosition(I.matrixWorld),Z.position.applyMatrix4(A),p++}else if(I.isHemisphereLight){let Z=i.hemi[l];Z.direction.setFromMatrixPosition(I.matrixWorld),Z.direction.transformDirection(A),l++}}}return{setup:r,setupView:a,state:i}}function Ih(B){let t=new Ax(B),e=[],i=[],n=[];function U(c){h.camera=c,e.length=0,i.length=0,n.length=0}function s(c){c.isLightProbeGrid?n.push(c):e.push(c)}function r(c){i.push(c)}function a(){t.setup(e),n.sort((c,d)=>c.priority-d.priority||c.id-d.id)}function o(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:U,state:h,setupLights:a,setupLightsView:o,pushLight:s,pushShadow:r}}function lx(B){let t=new WeakMap;function e(n,U=0){let s=t.get(n),r;return s===void 0?(r=new Ih(B),t.set(n,[r])):U>=s.length?(r=new Ih(B),s.push(r)):r=s[U],r}function i(){t=new WeakMap}return{get:e,dispose:i}}var px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mx=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],fx=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],Rh=new Qt,zU=new T,Vo=new T;function xx(B,t,e){let i=new Zn,n=new Jt,U=new Jt,s=new ce,r=new tr,a=new er,o={},h=e.maxTextureSize,c={[Kn]:ve,[ve]:Kn,[Ce]:Ce},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:px,fragmentShader:ux}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let u=new re;u.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(u,d),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dn;let A=this.type;this.render=function($,m,k){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||$.length===0)return;this.type===fc&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dn);let _=B.getRenderTarget(),R=B.getActiveCubeFace(),S=B.getActiveMipmapLevel(),q=B.state;q.setBlending(tB),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let v=A!==this.type;v&&m.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(z=>z.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,z=$.length;K<z;K++){let E=$[K],N=E.shadow;if(N===void 0){Wt("WebGLShadowMap:",E,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;n.copy(N.mapSize);let L=N.getFrameExtents();n.multiply(L),U.copy(N.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(U.x=Math.floor(h/L.x),n.x=U.x*L.x,N.mapSize.x=U.x),n.y>h&&(U.y=Math.floor(h/L.y),n.y=U.y*L.y,N.mapSize.y=U.y));let W=B.state.buffers.depth.getReversed();if(N.camera._reversedDepth=W,N.map===null||v===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===jB){if(E.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new We(n.x,n.y,{format:qn,type:fi,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),N.map.texture.name=E.name+".shadowMap",N.map.depthTexture=new Ji(n.x,n.y,bi),N.map.depthTexture.name=E.name+".shadowMapDepth",N.map.depthTexture.format=an,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Fe,N.map.depthTexture.magFilter=Fe}else E.isPointLight?(N.map=new LU(n.x),N.map.depthTexture=new $U(n.x,$i)):(N.map=new We(n.x,n.y),N.map.depthTexture=new Ji(n.x,n.y,$i)),N.map.depthTexture.name=E.name+".shadowMap",N.map.depthTexture.format=an,this.type===Dn?(N.map.depthTexture.compareFunction=W?Jo:yo,N.map.depthTexture.minFilter=Ve,N.map.depthTexture.magFilter=Ve):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Fe,N.map.depthTexture.magFilter=Fe);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==n.x||N.map.height!==n.y)&&N.map.setSize(n.x,n.y);let O=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();E.isPointLight!==!0&&N.updateMatrices(E,k);let Q=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:k.layers;for(let Ut=0;Ut<O;Ut++){let bt=N.getCamera(Ut);if(E.isPointLight){let j=N.camera,H=N.matrix,Bt=E.distance||j.far;Bt!==j.far&&(j.far=Bt,j.updateProjectionMatrix()),zU.setFromMatrixPosition(E.matrixWorld),j.position.copy(zU),Vo.copy(j.position),Vo.add(mx[Ut]),j.up.copy(fx[Ut]),j.lookAt(Vo),j.updateMatrixWorld(),H.makeTranslation(-zU.x,-zU.y,-zU.z),Rh.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Rh,j.coordinateSystem,j.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)B.setRenderTarget(N.map,Ut),B.clear();else{Ut===0&&(B.setRenderTarget(N.map),B.clear());let j=N.getViewport(Ut);s.set(U.x*j.x,U.y*j.y,U.x*j.z,U.y*j.w),q.viewport(s)}i=N.getFrustum(Ut),I(m,k,bt,E,Q,this.type)}N.isPointLightShadow!==!0&&this.type===jB&&f(N,k),N.needsUpdate=!1}A=this.type,l.needsUpdate=!1,B.setRenderTarget(_,R,S)};function f($,m){let k=t.update(x);d.defines.VSM_SAMPLES!==$.blurSamples&&(d.defines.VSM_SAMPLES=$.blurSamples,p.defines.VSM_SAMPLES=$.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),$.mapPass===null?$.mapPass=new We(n.x,n.y,{format:qn,type:fi}):($.mapPass.width!==$.map.width||$.mapPass.height!==$.map.height)&&$.mapPass.setSize($.map.width,$.map.height),d.uniforms.shadow_pass.value=$.map.depthTexture,d.uniforms.resolution.value.set($.map.width,$.map.height),d.uniforms.radius.value=$.radius,B.setRenderTarget($.mapPass),B.clear(),B.renderBufferDirect(m,null,k,d,x,null),p.uniforms.shadow_pass.value=$.mapPass.texture,p.uniforms.resolution.value.set($.map.width,$.map.height),p.uniforms.radius.value=$.radius,B.setRenderTarget($.map),B.clear(),B.renderBufferDirect(m,null,k,p,x,null)}function M($,m,k,_){let R=null,S=k.isPointLight===!0?$.customDistanceMaterial:$.customDepthMaterial;if(S!==void 0)R=S;else if(R=k.isPointLight===!0?a:r,B.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let q=R.uuid,v=m.uuid,K=o[q];K===void 0&&(K={},o[q]=K);let z=K[v];z===void 0&&(z=R.clone(),K[v]=z,m.addEventListener("dispose",Z)),R=z}if(R.visible=m.visible,R.wireframe=m.wireframe,_===jB?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:c[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,k.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let q=B.properties.get(R);q.light=k}return R}function I($,m,k,_,R,S){if($.visible===!1)return;if($.layers.test(R)&&($.isMesh||$.isLine||$.isPoints)&&($.castShadow||$.receiveShadow&&S===jB)&&(!$.frustumCulled||$.intersectsFrustum(i))){$.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,$.matrixWorld);let K=t.update($),z=$.material;if(Array.isArray(z)){let E=K.groups;for(let N=0,L=E.length;N<L;N++){let W=E[N],O=z[W.materialIndex];if(O&&O.visible){let Q=M($,O,_,S);$.onBeforeShadow(B,$,m,k,K,Q,W),B.renderBufferDirect(k,null,K,Q,$,W),$.onAfterShadow(B,$,m,k,K,Q,W)}}}else if(z.visible){let E=M($,z,_,S);$.onBeforeShadow(B,$,m,k,K,E,null),B.renderBufferDirect(k,null,K,E,$,null),$.onAfterShadow(B,$,m,k,K,E,null)}}let v=$.children;for(let K=0,z=v.length;K<z;K++)I(v[K],m,k,_,R,S)}function Z($){$.target.removeEventListener("dispose",Z);for(let k in o){let _=o[k],R=$.target.uuid;R in _&&(_[R].dispose(),delete _[R])}}}function kx(B,t){function e(){let G=!1,it=new ce,D=null,pt=new ce(0,0,0,0);return{setMask:function(ct){D!==ct&&!G&&(B.colorMask(ct,ct,ct,ct),D=ct)},setLocked:function(ct){G=ct},setClear:function(ct,At,qt,J,w){w===!0&&(ct*=J,At*=J,qt*=J),it.set(ct,At,qt,J),pt.equals(it)===!1&&(B.clearColor(ct,At,qt,J),pt.copy(it))},reset:function(){G=!1,D=null,pt.set(-1,0,0,0)}}}function i(){let G=!1,it=!1,D=null,pt=null,ct=null;return{setReversed:function(At){if(it!==At){let qt=t.get("EXT_clip_control");At?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),it=At;let J=ct;ct=null,this.setClear(J)}},getReversed:function(){return it},setTest:function(At){At?st(B.DEPTH_TEST):It(B.DEPTH_TEST)},setMask:function(At){D!==At&&!G&&(B.depthMask(At),D=At)},setFunc:function(At){if(it&&(At=wc[At]),pt!==At){switch(At){case ys:B.depthFunc(B.NEVER);break;case Js:B.depthFunc(B.ALWAYS);break;case Ts:B.depthFunc(B.LESS);break;case CB:B.depthFunc(B.LEQUAL);break;case Fs:B.depthFunc(B.EQUAL);break;case Ws:B.depthFunc(B.GEQUAL);break;case js:B.depthFunc(B.GREATER);break;case zs:B.depthFunc(B.NOTEQUAL);break;default:B.depthFunc(B.LEQUAL)}pt=At}},setLocked:function(At){G=At},setClear:function(At){ct!==At&&(ct=At,it&&(At=1-At),B.clearDepth(At))},reset:function(){G=!1,D=null,pt=null,ct=null,it=!1}}}function n(){let G=!1,it=null,D=null,pt=null,ct=null,At=null,qt=null,J=null,w=null;return{setTest:function(rt){G||(rt?st(B.STENCIL_TEST):It(B.STENCIL_TEST))},setMask:function(rt){it!==rt&&!G&&(B.stencilMask(rt),it=rt)},setFunc:function(rt,$t,ht){(D!==rt||pt!==$t||ct!==ht)&&(B.stencilFunc(rt,$t,ht),D=rt,pt=$t,ct=ht)},setOp:function(rt,$t,ht){(At!==rt||qt!==$t||J!==ht)&&(B.stencilOp(rt,$t,ht),At=rt,qt=$t,J=ht)},setLocked:function(rt){G=rt},setClear:function(rt){w!==rt&&(B.clearStencil(rt),w=rt)},reset:function(){G=!1,it=null,D=null,pt=null,ct=null,At=null,qt=null,J=null,w=null}}}let U=new e,s=new i,r=new n,a={},o=new WeakMap,h={},c={},d={},p=new WeakMap,u=[],x=null,l=!1,A=null,f=null,M=null,I=null,Z=null,$=null,m=null,k=new Ht(0,0,0),_=0,R=!1,S=null,q=null,v=null,K=null,z=null,E=B.getParameter(B.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,L=0,W=B.getParameter(B.VERSION);W.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=L>=1):W.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=L>=2);let O=null,Q={},Ut=B.getParameter(B.SCISSOR_BOX),bt=B.getParameter(B.VIEWPORT),j=new ce().fromArray(Ut),H=new ce().fromArray(bt);function Bt(G,it,D,pt){let ct=new Uint8Array(4),At=B.createTexture();B.bindTexture(G,At),B.texParameteri(G,B.TEXTURE_MIN_FILTER,B.NEAREST),B.texParameteri(G,B.TEXTURE_MAG_FILTER,B.NEAREST);for(let qt=0;qt<D;qt++)G===B.TEXTURE_3D||G===B.TEXTURE_2D_ARRAY?B.texImage3D(it,0,B.RGBA,1,1,pt,0,B.RGBA,B.UNSIGNED_BYTE,ct):B.texImage2D(it+qt,0,B.RGBA,1,1,0,B.RGBA,B.UNSIGNED_BYTE,ct);return At}let at={};at[B.TEXTURE_2D]=Bt(B.TEXTURE_2D,B.TEXTURE_2D,1),at[B.TEXTURE_CUBE_MAP]=Bt(B.TEXTURE_CUBE_MAP,B.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[B.TEXTURE_2D_ARRAY]=Bt(B.TEXTURE_2D_ARRAY,B.TEXTURE_2D_ARRAY,1,1),at[B.TEXTURE_3D]=Bt(B.TEXTURE_3D,B.TEXTURE_3D,1,1),U.setClear(0,0,0,1),s.setClear(1),r.setClear(0),st(B.DEPTH_TEST),s.setFunc(CB),Ze(!1),le(mo),st(B.CULL_FACE),ee(tB);function st(G){h[G]!==!0&&(B.enable(G),h[G]=!0)}function It(G){h[G]!==!1&&(B.disable(G),h[G]=!1)}function zt(G,it){return d[G]!==it?(B.bindFramebuffer(G,it),d[G]=it,G===B.DRAW_FRAMEBUFFER&&(d[B.FRAMEBUFFER]=it),G===B.FRAMEBUFFER&&(d[B.DRAW_FRAMEBUFFER]=it),!0):!1}function ft(G,it){let D=u,pt=!1;if(G){D=p.get(it),D===void 0&&(D=[],p.set(it,D));let ct=G.textures;if(D.length!==ct.length||D[0]!==B.COLOR_ATTACHMENT0){for(let At=0,qt=ct.length;At<qt;At++)D[At]=B.COLOR_ATTACHMENT0+At;D.length=ct.length,pt=!0}}else D[0]!==B.BACK&&(D[0]=B.BACK,pt=!0);pt&&B.drawBuffers(D)}function yt(G){return x!==G?(B.useProgram(G),x=G,!0):!1}let Nt={[eB]:B.FUNC_ADD,[xc]:B.FUNC_SUBTRACT,[kc]:B.FUNC_REVERSE_SUBTRACT};Nt[Ic]=B.MIN,Nt[Rc]=B.MAX;let Kt={[gc]:B.ZERO,[ur]:B.ONE,[$c]:B.SRC_COLOR,[Io]:B.SRC_ALPHA,[Cc]:B.SRC_ALPHA_SATURATE,[_c]:B.DST_COLOR,[Mc]:B.DST_ALPHA,[bc]:B.ONE_MINUS_SRC_COLOR,[NU]:B.ONE_MINUS_SRC_ALPHA,[Sc]:B.ONE_MINUS_DST_COLOR,[Zc]:B.ONE_MINUS_DST_ALPHA,[Kc]:B.CONSTANT_COLOR,[qc]:B.ONE_MINUS_CONSTANT_COLOR,[vc]:B.CONSTANT_ALPHA,[Gc]:B.ONE_MINUS_CONSTANT_ALPHA};function ee(G,it,D,pt,ct,At,qt,J,w,rt){if(G===tB){l===!0&&(It(B.BLEND),l=!1);return}if(l===!1&&(st(B.BLEND),l=!0),G!==pr){if(G!==A||rt!==R){if((f!==eB||Z!==eB)&&(B.blendEquation(B.FUNC_ADD),f=eB,Z=eB),rt)switch(G){case zB:B.blendFuncSeparate(B.ONE,B.ONE_MINUS_SRC_ALPHA,B.ONE,B.ONE_MINUS_SRC_ALPHA);break;case fo:B.blendFunc(B.ONE,B.ONE);break;case xo:B.blendFuncSeparate(B.ZERO,B.ONE_MINUS_SRC_COLOR,B.ZERO,B.ONE);break;case ko:B.blendFuncSeparate(B.DST_COLOR,B.ONE_MINUS_SRC_ALPHA,B.ZERO,B.ONE);break;default:Ot("WebGLState: Invalid blending: ",G);break}else switch(G){case zB:B.blendFuncSeparate(B.SRC_ALPHA,B.ONE_MINUS_SRC_ALPHA,B.ONE,B.ONE_MINUS_SRC_ALPHA);break;case fo:B.blendFuncSeparate(B.SRC_ALPHA,B.ONE,B.ONE,B.ONE);break;case xo:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ko:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",G);break}M=null,I=null,$=null,m=null,k.set(0,0,0),_=0,A=G,R=rt}return}ct=ct||it,At=At||D,qt=qt||pt,(it!==f||ct!==Z)&&(B.blendEquationSeparate(Nt[it],Nt[ct]),f=it,Z=ct),(D!==M||pt!==I||At!==$||qt!==m)&&(B.blendFuncSeparate(Kt[D],Kt[pt],Kt[At],Kt[qt]),M=D,I=pt,$=At,m=qt),(J.equals(k)===!1||w!==_)&&(B.blendColor(J.r,J.g,J.b,w),k.copy(J),_=w),A=G,R=!1}function Et(G,it){G.side===Ce?It(B.CULL_FACE):st(B.CULL_FACE);let D=G.side===ve;it&&(D=!D),Ze(D),G.blending===zB&&G.transparent===!1?ee(tB):ee(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),s.setFunc(G.depthFunc),s.setTest(G.depthTest),s.setMask(G.depthWrite),U.setMask(G.colorWrite);let pt=G.stencilWrite;r.setTest(pt),pt&&(r.setMask(G.stencilWriteMask),r.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),r.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Me(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?st(B.SAMPLE_ALPHA_TO_COVERAGE):It(B.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(G){S!==G&&(G?B.frontFace(B.CW):B.frontFace(B.CCW),S=G)}function le(G){G!==uc?(st(B.CULL_FACE),G!==q&&(G===mo?B.cullFace(B.BACK):G===mc?B.cullFace(B.FRONT):B.cullFace(B.FRONT_AND_BACK))):It(B.CULL_FACE),q=G}function ni(G){G!==v&&(N&&B.lineWidth(G),v=G)}function Me(G,it,D){G?(st(B.POLYGON_OFFSET_FILL),(K!==it||z!==D)&&(K=it,z=D,s.getReversed()&&(it=-it,D=-D),B.polygonOffset(it,D))):It(B.POLYGON_OFFSET_FILL)}function Bi(G){G?st(B.SCISSOR_TEST):It(B.SCISSOR_TEST)}function Ui(G){G===void 0&&(G=B.TEXTURE0+E-1),O!==G&&(B.activeTexture(G),O=G)}function si(G,it,D){D===void 0&&(O===null?D=B.TEXTURE0+E-1:D=O);let pt=Q[D];pt===void 0&&(pt={type:void 0,texture:void 0},Q[D]=pt),(pt.type!==G||pt.texture!==it)&&(O!==D&&(B.activeTexture(D),O=D),B.bindTexture(G,it||at[G]),pt.type=G,pt.texture=it)}function F(){let G=Q[O];G!==void 0&&G.type!==void 0&&(B.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Le(){try{B.compressedTexImage2D(...arguments)}catch(G){Ot("WebGLState:",G)}}function pe(){try{B.compressedTexImage3D(...arguments)}catch(G){Ot("WebGLState:",G)}}function fe(){try{B.texSubImage2D(...arguments)}catch(G){Ot("WebGLState:",G)}}function xt(){try{B.texSubImage3D(...arguments)}catch(G){Ot("WebGLState:",G)}}function Ie(){try{B.compressedTexSubImage2D(...arguments)}catch(G){Ot("WebGLState:",G)}}function Gt(){try{B.compressedTexSubImage3D(...arguments)}catch(G){Ot("WebGLState:",G)}}function Ft(){try{B.texStorage2D(...arguments)}catch(G){Ot("WebGLState:",G)}}function C(){try{B.texStorage3D(...arguments)}catch(G){Ot("WebGLState:",G)}}function g(){try{B.texImage2D(...arguments)}catch(G){Ot("WebGLState:",G)}}function P(){try{B.texImage3D(...arguments)}catch(G){Ot("WebGLState:",G)}}function ot(G){return c[G]!==void 0?c[G]:B.getParameter(G)}function nt(G,it){c[G]!==it&&(B.pixelStorei(G,it),c[G]=it)}function dt(G){j.equals(G)===!1&&(B.scissor(G.x,G.y,G.z,G.w),j.copy(G))}function ut(G){H.equals(G)===!1&&(B.viewport(G.x,G.y,G.z,G.w),H.copy(G))}function tt(G,it){let D=o.get(it);D===void 0&&(D=new WeakMap,o.set(it,D));let pt=D.get(G);pt===void 0&&(pt=B.getUniformBlockIndex(it,G.name),B.uniformBlockBinding(it,pt,pt),D.set(G,pt))}function et(G,it,D){let ct=o.get(it).get(G);a[ct]!==D&&(B.bindBufferBase(B.UNIFORM_BUFFER,ct,D),a[ct]=D)}function lt(){B.disable(B.BLEND),B.disable(B.CULL_FACE),B.disable(B.DEPTH_TEST),B.disable(B.POLYGON_OFFSET_FILL),B.disable(B.SCISSOR_TEST),B.disable(B.STENCIL_TEST),B.disable(B.SAMPLE_ALPHA_TO_COVERAGE),B.blendEquation(B.FUNC_ADD),B.blendFunc(B.ONE,B.ZERO),B.blendFuncSeparate(B.ONE,B.ZERO,B.ONE,B.ZERO),B.blendColor(0,0,0,0),B.colorMask(!0,!0,!0,!0),B.clearColor(0,0,0,0),B.depthMask(!0),B.depthFunc(B.LESS),s.setReversed(!1),B.clearDepth(1),B.stencilMask(4294967295),B.stencilFunc(B.ALWAYS,0,4294967295),B.stencilOp(B.KEEP,B.KEEP,B.KEEP),B.clearStencil(0),B.cullFace(B.BACK),B.frontFace(B.CCW),B.polygonOffset(0,0),B.activeTexture(B.TEXTURE0),B.bindFramebuffer(B.FRAMEBUFFER,null),B.bindFramebuffer(B.DRAW_FRAMEBUFFER,null),B.bindFramebuffer(B.READ_FRAMEBUFFER,null),B.useProgram(null),B.lineWidth(1),B.scissor(0,0,B.canvas.width,B.canvas.height),B.viewport(0,0,B.canvas.width,B.canvas.height),B.pixelStorei(B.PACK_ALIGNMENT,4),B.pixelStorei(B.UNPACK_ALIGNMENT,4),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,!1),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),B.pixelStorei(B.UNPACK_COLORSPACE_CONVERSION_WEBGL,B.BROWSER_DEFAULT_WEBGL),B.pixelStorei(B.PACK_ROW_LENGTH,0),B.pixelStorei(B.PACK_SKIP_PIXELS,0),B.pixelStorei(B.PACK_SKIP_ROWS,0),B.pixelStorei(B.UNPACK_ROW_LENGTH,0),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,0),B.pixelStorei(B.UNPACK_SKIP_PIXELS,0),B.pixelStorei(B.UNPACK_SKIP_ROWS,0),B.pixelStorei(B.UNPACK_SKIP_IMAGES,0),h={},c={},O=null,Q={},d={},a={},p=new WeakMap,u=[],x=null,l=!1,A=null,f=null,M=null,I=null,Z=null,$=null,m=null,k=new Ht(0,0,0),_=0,R=!1,S=null,q=null,v=null,K=null,z=null,j.set(0,0,B.canvas.width,B.canvas.height),H.set(0,0,B.canvas.width,B.canvas.height),U.reset(),s.reset(),r.reset()}return{buffers:{color:U,depth:s,stencil:r},enable:st,disable:It,bindFramebuffer:zt,drawBuffers:ft,useProgram:yt,setBlending:ee,setMaterial:Et,setFlipSided:Ze,setCullFace:le,setLineWidth:ni,setPolygonOffset:Me,setScissorTest:Bi,activeTexture:Ui,bindTexture:si,unbindTexture:F,compressedTexImage2D:Le,compressedTexImage3D:pe,texImage2D:g,texImage3D:P,pixelStorei:nt,getParameter:ot,updateUBOMapping:tt,uniformBlockBinding:et,texStorage2D:Ft,texStorage3D:C,texSubImage2D:fe,texSubImage3D:xt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Gt,scissor:dt,viewport:ut,reset:lt}}function Ix(B,t,e,i,n,U,s){let r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new Jt,h=new WeakMap,c=new Set,d,p=new WeakMap,u=new Set,x=new FinalizationRegistry(C=>u.delete(C)),l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(C,g){return l?new OffscreenCanvas(C,g):vB("canvas")}function f(C,g,P){let ot=1,nt=Ft(C);if((nt.width>P||nt.height>P)&&(ot=P/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(ot*nt.width),ut=Math.floor(ot*nt.height);d===void 0&&(d=A(dt,ut));let tt=g?A(dt,ut):d;return tt.width=dt,tt.height=ut,tt.getContext("2d").drawImage(C,0,0,dt,ut),Wt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+dt+"x"+ut+")."),tt}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function M(C){return C.generateMipmaps}function I(C){B.generateMipmap(C)}function Z(C){return C.isWebGLCubeRenderTarget?B.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?B.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?B.TEXTURE_2D_ARRAY:B.TEXTURE_2D}function $(C,g,P,ot,nt,dt=!1){if(C!==null){if(B[C]!==void 0)return B[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ut;ot&&(ut=t.get("EXT_texture_norm16"),ut||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=g;if(g===B.RED&&(P===B.FLOAT&&(tt=B.R32F),P===B.HALF_FLOAT&&(tt=B.R16F),P===B.UNSIGNED_BYTE&&(tt=B.R8),P===B.UNSIGNED_SHORT&&ut&&(tt=ut.R16_EXT),P===B.SHORT&&ut&&(tt=ut.R16_SNORM_EXT)),g===B.RED_INTEGER&&(P===B.UNSIGNED_BYTE&&(tt=B.R8UI),P===B.UNSIGNED_SHORT&&(tt=B.R16UI),P===B.UNSIGNED_INT&&(tt=B.R32UI),P===B.BYTE&&(tt=B.R8I),P===B.SHORT&&(tt=B.R16I),P===B.INT&&(tt=B.R32I)),g===B.RG&&(P===B.FLOAT&&(tt=B.RG32F),P===B.HALF_FLOAT&&(tt=B.RG16F),P===B.UNSIGNED_BYTE&&(tt=B.RG8),P===B.UNSIGNED_SHORT&&ut&&(tt=ut.RG16_EXT),P===B.SHORT&&ut&&(tt=ut.RG16_SNORM_EXT)),g===B.RG_INTEGER&&(P===B.UNSIGNED_BYTE&&(tt=B.RG8UI),P===B.UNSIGNED_SHORT&&(tt=B.RG16UI),P===B.UNSIGNED_INT&&(tt=B.RG32UI),P===B.BYTE&&(tt=B.RG8I),P===B.SHORT&&(tt=B.RG16I),P===B.INT&&(tt=B.RG32I)),g===B.RGB_INTEGER&&(P===B.UNSIGNED_BYTE&&(tt=B.RGB8UI),P===B.UNSIGNED_SHORT&&(tt=B.RGB16UI),P===B.UNSIGNED_INT&&(tt=B.RGB32UI),P===B.BYTE&&(tt=B.RGB8I),P===B.SHORT&&(tt=B.RGB16I),P===B.INT&&(tt=B.RGB32I)),g===B.RGBA_INTEGER&&(P===B.UNSIGNED_BYTE&&(tt=B.RGBA8UI),P===B.UNSIGNED_SHORT&&(tt=B.RGBA16UI),P===B.UNSIGNED_INT&&(tt=B.RGBA32UI),P===B.BYTE&&(tt=B.RGBA8I),P===B.SHORT&&(tt=B.RGBA16I),P===B.INT&&(tt=B.RGBA32I)),g===B.RGB&&(P===B.UNSIGNED_SHORT&&ut&&(tt=ut.RGB16_EXT),P===B.SHORT&&ut&&(tt=ut.RGB16_SNORM_EXT),P===B.UNSIGNED_INT_5_9_9_9_REV&&(tt=B.RGB9_E5),P===B.UNSIGNED_INT_10F_11F_11F_REV&&(tt=B.R11F_G11F_B10F)),g===B.RGBA){let et=dt?pU:Be.getTransfer(nt);P===B.FLOAT&&(tt=B.RGBA32F),P===B.HALF_FLOAT&&(tt=B.RGBA16F),P===B.UNSIGNED_BYTE&&(tt=et===Ae?B.SRGB8_ALPHA8:B.RGBA8),P===B.UNSIGNED_SHORT&&ut&&(tt=ut.RGBA16_EXT),P===B.SHORT&&ut&&(tt=ut.RGBA16_SNORM_EXT),P===B.UNSIGNED_SHORT_4_4_4_4&&(tt=B.RGBA4),P===B.UNSIGNED_SHORT_5_5_5_1&&(tt=B.RGB5_A1)}return(tt===B.R16F||tt===B.R32F||tt===B.RG16F||tt===B.RG32F||tt===B.RGBA16F||tt===B.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function m(C,g){let P;return C?g===null||g===$i||g===nB?P=B.DEPTH24_STENCIL8:g===bi?P=B.DEPTH32F_STENCIL8:g===LB&&(P=B.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===$i||g===nB?P=B.DEPTH_COMPONENT24:g===bi?P=B.DEPTH_COMPONENT32F:g===LB&&(P=B.DEPTH_COMPONENT16),P}function k(C,g){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Fe&&C.minFilter!==Ve?Math.log2(Math.max(g.width,g.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?g.mipmaps.length:1}function _(C){let g=new WeakRef(C);i.get(C).__ref=g,u.add(g),x.register(C,g,g)}function R(C){let g=i.get(C).__ref;g!==void 0&&(u.delete(g),x.unregister(g))}function S(C){v(C.target)}function q(C){K(C.target)}function v(C){C.removeEventListener("dispose",S),R(C),E(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&c.delete(C)}function K(C){C.removeEventListener("dispose",q),R(C),L(C)}function z(){for(let C of u){let g=C.deref();g!==void 0&&(g.isRenderTarget===!0?K(g):v(g))}u.clear(),c.clear()}function E(C){let g=i.get(C);if(g.__webglInit===void 0)return;let P=C.source,ot=p.get(P);if(ot){let nt=ot[g.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&N(C),Object.keys(ot).length===0&&p.delete(P)}i.remove(C)}function N(C){let g=i.get(C);B.deleteTexture(g.__webglTexture);let P=C.source,ot=p.get(P);delete ot[g.__cacheKey],s.memory.textures--}function L(C){let g=i.get(C);g.__depthDisposeCallback&&g.__depthDisposeCallback();let P=C.depthTexture;if(P&&P.renderTarget===C&&v(P),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(g.__webglFramebuffer[nt]))for(let dt=0;dt<g.__webglFramebuffer[nt].length;dt++)B.deleteFramebuffer(g.__webglFramebuffer[nt][dt]);else B.deleteFramebuffer(g.__webglFramebuffer[nt]);g.__webglDepthbuffer&&B.deleteRenderbuffer(g.__webglDepthbuffer[nt])}else{if(Array.isArray(g.__webglFramebuffer))for(let nt=0;nt<g.__webglFramebuffer.length;nt++)B.deleteFramebuffer(g.__webglFramebuffer[nt]);else B.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&B.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&B.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let nt=0;nt<g.__webglColorRenderbuffer.length;nt++)g.__webglColorRenderbuffer[nt]&&B.deleteRenderbuffer(g.__webglColorRenderbuffer[nt]);g.__webglDepthRenderbuffer&&B.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let ot=C.textures;for(let nt=0,dt=ot.length;nt<dt;nt++){let ut=i.get(ot[nt]);ut.__webglTexture&&(B.deleteTexture(ut.__webglTexture),s.memory.textures--),i.remove(ot[nt])}i.remove(C)}let W=0;function O(){W=0}function Q(){return W}function Ut(C){W=C}function bt(){let C=W;return C>=n.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,C}function j(C){let g=[];return g.push(C.wrapS),g.push(C.wrapT),g.push(C.wrapR||0),g.push(C.magFilter),g.push(C.minFilter),g.push(C.anisotropy),g.push(C.internalFormat),g.push(C.format),g.push(C.type),g.push(C.generateMipmaps),g.push(C.mipmapsAutoUpdate),g.push(C.premultiplyAlpha),g.push(C.flipY),g.push(C.unpackAlignment),g.push(C.colorSpace),g.join()}function H(C,g){let P=i.get(C);if(C.isVideoTexture&&Ie(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&P.__version!==C.version){let ot=C.image;if(ot===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(P,C,g);return}}else C.isExternalTexture&&(P.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(B.TEXTURE_2D,P.__webglTexture,B.TEXTURE0+g)}function Bt(C,g){let P=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&P.__version!==C.version){Et(P,C,g);return}else C.isExternalTexture&&(P.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(B.TEXTURE_2D_ARRAY,P.__webglTexture,B.TEXTURE0+g)}function at(C,g){let P=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&P.__version!==C.version){Et(P,C,g);return}e.bindTexture(B.TEXTURE_3D,P.__webglTexture,B.TEXTURE0+g)}function st(C,g){let P=i.get(C);if(C.version>0&&P.__version!==C.version){Ze(P,C,g);return}e.bindTexture(B.TEXTURE_CUBE_MAP,P.__webglTexture,B.TEXTURE0+g)}let It={[KB]:B.REPEAT,[Oi]:B.CLAMP_TO_EDGE,[Hs]:B.MIRRORED_REPEAT},zt={[Fe]:B.NEAREST,[Jc]:B.NEAREST_MIPMAP_NEAREST,[EU]:B.NEAREST_MIPMAP_LINEAR,[Ve]:B.LINEAR,[xr]:B.LINEAR_MIPMAP_NEAREST,[Fi]:B.LINEAR_MIPMAP_LINEAR},ft={[jc]:B.NEVER,[To]:B.ALWAYS,[zc]:B.LESS,[yo]:B.LEQUAL,[Hc]:B.EQUAL,[Jo]:B.GEQUAL,[Lc]:B.GREATER,[Oc]:B.NOTEQUAL};function yt(C,g){if(g.type===bi&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Ve||g.magFilter===xr||g.magFilter===EU||g.magFilter===Fi||g.minFilter===Ve||g.minFilter===xr||g.minFilter===EU||g.minFilter===Fi)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),B.texParameteri(C,B.TEXTURE_WRAP_S,It[g.wrapS]),B.texParameteri(C,B.TEXTURE_WRAP_T,It[g.wrapT]),(C===B.TEXTURE_3D||C===B.TEXTURE_2D_ARRAY)&&B.texParameteri(C,B.TEXTURE_WRAP_R,It[g.wrapR]),B.texParameteri(C,B.TEXTURE_MAG_FILTER,zt[g.magFilter]),B.texParameteri(C,B.TEXTURE_MIN_FILTER,zt[g.minFilter]),g.compareFunction&&(B.texParameteri(C,B.TEXTURE_COMPARE_MODE,B.COMPARE_REF_TO_TEXTURE),B.texParameteri(C,B.TEXTURE_COMPARE_FUNC,ft[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Fe||g.minFilter!==EU&&g.minFilter!==Fi||g.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");B.texParameterf(C,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,n.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Nt(C,g){let P=!1;C.__webglInit===void 0&&(C.__webglInit=!0,g.addEventListener("dispose",S),_(g));let ot=g.source,nt=p.get(ot);nt===void 0&&(nt={},p.set(ot,nt));let dt=j(g);if(dt!==C.__cacheKey){nt[dt]===void 0&&(nt[dt]={texture:B.createTexture(),usedTimes:0},s.memory.textures++,P=!0),nt[dt].usedTimes++;let ut=nt[C.__cacheKey];ut!==void 0&&(nt[C.__cacheKey].usedTimes--,ut.usedTimes===0&&N(g)),C.__cacheKey=dt,C.__webglTexture=nt[dt].texture}return P}function Kt(C,g,P){return Math.floor(Math.floor(C/P)/g)}function ee(C,g,P,ot){let dt=C.updateRanges;if(dt.length===0)e.texSubImage2D(B.TEXTURE_2D,0,0,0,g.width,g.height,P,ot,g.data);else{dt.sort((G,it)=>G.start-it.start);let ut=0;for(let G=1;G<dt.length;G++){let it=dt[ut],D=dt[G],pt=it.start+it.count,ct=Kt(D.start,g.width,4),At=Kt(it.start,g.width,4);D.start<=pt+1&&ct===At&&Kt(D.start+D.count-1,g.width,4)===ct?it.count=Math.max(it.count,D.start+D.count-it.start):(++ut,dt[ut]=D)}dt.length=ut+1;let tt=e.getParameter(B.UNPACK_ROW_LENGTH),et=e.getParameter(B.UNPACK_SKIP_PIXELS),lt=e.getParameter(B.UNPACK_SKIP_ROWS);e.pixelStorei(B.UNPACK_ROW_LENGTH,g.width);for(let G=0,it=dt.length;G<it;G++){let D=dt[G],pt=Math.floor(D.start/4),ct=Math.ceil(D.count/4),At=pt%g.width,qt=Math.floor(pt/g.width),J=ct,w=1;e.pixelStorei(B.UNPACK_SKIP_PIXELS,At),e.pixelStorei(B.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(B.TEXTURE_2D,0,At,qt,J,w,P,ot,g.data)}C.clearUpdateRanges(),e.pixelStorei(B.UNPACK_ROW_LENGTH,tt),e.pixelStorei(B.UNPACK_SKIP_PIXELS,et),e.pixelStorei(B.UNPACK_SKIP_ROWS,lt)}}function Et(C,g,P){let ot=B.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(ot=B.TEXTURE_2D_ARRAY),g.isData3DTexture&&(ot=B.TEXTURE_3D);let nt=Nt(C,g),dt=g.source;e.bindTexture(ot,C.__webglTexture,B.TEXTURE0+P);let ut=i.get(dt);if(dt.version!==ut.__version||nt===!0){if(e.activeTexture(B.TEXTURE0+P),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let w=Be.getPrimaries(Be.workingColorSpace),rt=g.colorSpace===hn?null:Be.getPrimaries(g.colorSpace),$t=g.colorSpace===hn||w===rt?B.NONE:B.BROWSER_DEFAULT_WEBGL;e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(B.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(B.UNPACK_ALIGNMENT,g.unpackAlignment);let et=f(g.image,!1,n.maxTextureSize);et=Gt(g,et);let lt=U.convert(g.format,g.colorSpace),G=U.convert(g.type),it=$(g.internalFormat,lt,G,g.normalized,g.colorSpace,g.isVideoTexture);yt(ot,g);let D,pt=g.mipmaps,ct=g.isVideoTexture!==!0,At=ut.__version===void 0||nt===!0,qt=dt.dataReady,J=k(g,et);if(g.isDepthTexture)it=m(g.format===cn,g.type),At&&(ct?e.texStorage2D(B.TEXTURE_2D,1,it,et.width,et.height):e.texImage2D(B.TEXTURE_2D,0,it,et.width,et.height,0,lt,G,null));else if(g.isDataTexture)if(pt.length>0){ct&&At&&e.texStorage2D(B.TEXTURE_2D,J,it,pt[0].width,pt[0].height);for(let w=0,rt=pt.length;w<rt;w++)D=pt[w],ct?qt&&e.texSubImage2D(B.TEXTURE_2D,w,0,0,D.width,D.height,lt,G,D.data):e.texImage2D(B.TEXTURE_2D,w,it,D.width,D.height,0,lt,G,D.data);g.generateMipmaps=!1}else ct?(At&&e.texStorage2D(B.TEXTURE_2D,J,it,et.width,et.height),qt&&ee(g,et,lt,G)):e.texImage2D(B.TEXTURE_2D,0,it,et.width,et.height,0,lt,G,et.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){ct&&At&&e.texStorage3D(B.TEXTURE_2D_ARRAY,J,it,pt[0].width,pt[0].height,et.depth);for(let w=0,rt=pt.length;w<rt;w++)if(D=pt[w],g.format!==Ci)if(lt!==null)if(ct){if(qt)if(g.layerUpdates.size>0){let $t=Po(D.width,D.height,g.format,g.type);for(let ht of g.layerUpdates){let Zt=D.data.subarray(ht*$t/D.data.BYTES_PER_ELEMENT,(ht+1)*$t/D.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(B.TEXTURE_2D_ARRAY,w,0,0,ht,D.width,D.height,1,lt,Zt)}}else e.compressedTexSubImage3D(B.TEXTURE_2D_ARRAY,w,0,0,0,D.width,D.height,et.depth,lt,D.data)}else e.compressedTexImage3D(B.TEXTURE_2D_ARRAY,w,it,D.width,D.height,et.depth,0,D.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?qt&&e.texSubImage3D(B.TEXTURE_2D_ARRAY,w,0,0,0,D.width,D.height,et.depth,lt,G,D.data):e.texImage3D(B.TEXTURE_2D_ARRAY,w,it,D.width,D.height,et.depth,0,lt,G,D.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{ct&&At&&e.texStorage2D(B.TEXTURE_2D,J,it,pt[0].width,pt[0].height);for(let w=0,rt=pt.length;w<rt;w++)D=pt[w],g.format!==Ci?lt!==null?ct?qt&&e.compressedTexSubImage2D(B.TEXTURE_2D,w,0,0,D.width,D.height,lt,D.data):e.compressedTexImage2D(B.TEXTURE_2D,w,it,D.width,D.height,0,D.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?qt&&e.texSubImage2D(B.TEXTURE_2D,w,0,0,D.width,D.height,lt,G,D.data):e.texImage2D(B.TEXTURE_2D,w,it,D.width,D.height,0,lt,G,D.data)}else if(g.isDataArrayTexture)if(ct){if(At&&e.texStorage3D(B.TEXTURE_2D_ARRAY,J,it,et.width,et.height,et.depth),qt)if(g.layerUpdates.size>0){let w=Po(et.width,et.height,g.format,g.type);for(let rt of g.layerUpdates){let $t=et.data.subarray(rt*w/et.data.BYTES_PER_ELEMENT,(rt+1)*w/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(B.TEXTURE_2D_ARRAY,0,0,0,rt,et.width,et.height,1,lt,G,$t)}g.clearLayerUpdates()}else e.texSubImage3D(B.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,lt,G,et.data)}else e.texImage3D(B.TEXTURE_2D_ARRAY,0,it,et.width,et.height,et.depth,0,lt,G,et.data);else if(g.isData3DTexture)ct?(At&&e.texStorage3D(B.TEXTURE_3D,J,it,et.width,et.height,et.depth),qt&&e.texSubImage3D(B.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,lt,G,et.data)):e.texImage3D(B.TEXTURE_3D,0,it,et.width,et.height,et.depth,0,lt,G,et.data);else if(g.isFramebufferTexture){if(At)if(ct)e.texStorage2D(B.TEXTURE_2D,J,it,et.width,et.height);else{let w=et.width,rt=et.height;for(let $t=0;$t<J;$t++)e.texImage2D(B.TEXTURE_2D,$t,it,w,rt,0,lt,G,null),w>>=1,rt>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in B){let w=B.canvas;if(w.hasAttribute("layoutsubtree")||w.setAttribute("layoutsubtree","true"),et.parentNode!==w){w.appendChild(et),c.add(g),w.onpaint=rt=>{let $t=rt.changedElements;for(let ht of c)$t.includes(ht.image)&&(ht.needsUpdate=!0)},w.requestPaint();return}if(B.texElementImage2D.length===3)B.texElementImage2D(B.TEXTURE_2D,B.RGBA8,et);else{let $t=B.RGBA,ht=B.RGBA,Zt=B.UNSIGNED_BYTE;B.texElementImage2D(B.TEXTURE_2D,0,$t,ht,Zt,et)}B.texParameteri(B.TEXTURE_2D,B.TEXTURE_MIN_FILTER,B.LINEAR),B.texParameteri(B.TEXTURE_2D,B.TEXTURE_WRAP_S,B.CLAMP_TO_EDGE),B.texParameteri(B.TEXTURE_2D,B.TEXTURE_WRAP_T,B.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ct&&At){let w=Ft(pt[0]);e.texStorage2D(B.TEXTURE_2D,J,it,w.width,w.height)}for(let w=0,rt=pt.length;w<rt;w++)D=pt[w],ct?qt&&e.texSubImage2D(B.TEXTURE_2D,w,0,0,lt,G,D):e.texImage2D(B.TEXTURE_2D,w,it,lt,G,D);g.generateMipmaps=!1}else if(ct){if(At){let w=Ft(et);e.texStorage2D(B.TEXTURE_2D,J,it,w.width,w.height)}qt&&e.texSubImage2D(B.TEXTURE_2D,0,0,0,lt,G,et)}else e.texImage2D(B.TEXTURE_2D,0,it,lt,G,et);M(g)&&g.mipmapsAutoUpdate===!0&&I(ot),ut.__version=dt.version,g.onUpdate&&g.onUpdate(g)}C.__version=g.version}function Ze(C,g,P){if(g.image.length!==6)return;let ot=Nt(C,g),nt=g.source;e.bindTexture(B.TEXTURE_CUBE_MAP,C.__webglTexture,B.TEXTURE0+P);let dt=i.get(nt);if(nt.version!==dt.__version||ot===!0){e.activeTexture(B.TEXTURE0+P);let ut=Be.getPrimaries(Be.workingColorSpace),tt=g.colorSpace===hn?null:Be.getPrimaries(g.colorSpace),et=g.colorSpace===hn||ut===tt?B.NONE:B.BROWSER_DEFAULT_WEBGL;e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(B.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(B.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let lt=g.isCompressedTexture||g.image[0].isCompressedTexture,G=g.image[0]&&g.image[0].isDataTexture,it=[];for(let ht=0;ht<6;ht++)!lt&&!G?it[ht]=f(g.image[ht],!0,n.maxCubemapSize):it[ht]=G?g.image[ht].image:g.image[ht],it[ht]=Gt(g,it[ht]);let D=it[0],pt=U.convert(g.format,g.colorSpace),ct=U.convert(g.type),At=$(g.internalFormat,pt,ct,g.normalized,g.colorSpace),qt=g.isVideoTexture!==!0,J=dt.__version===void 0||ot===!0,w=nt.dataReady,rt=k(g,D);yt(B.TEXTURE_CUBE_MAP,g);let $t;if(g.isDepthTexture){if(At=m(g.format===cn,g.type),J)if(qt)e.texStorage2D(B.TEXTURE_CUBE_MAP,1,At,D.width,D.height);else for(let ht=0;ht<6;ht++)e.texImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,At,D.width,D.height,0,pt,ct,null)}else if(lt){qt&&J&&e.texStorage2D(B.TEXTURE_CUBE_MAP,rt,At,D.width,D.height);for(let ht=0;ht<6;ht++){$t=it[ht].mipmaps;for(let Zt=0;Zt<$t.length;Zt++){let ae=$t[Zt];g.format!==Ci?pt!==null?qt?w&&e.compressedTexSubImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt,0,0,ae.width,ae.height,pt,ae.data):e.compressedTexImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt,At,ae.width,ae.height,0,ae.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?w&&e.texSubImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt,0,0,ae.width,ae.height,pt,ct,ae.data):e.texImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt,At,ae.width,ae.height,0,pt,ct,ae.data)}}}else{if($t=g.mipmaps,qt&&J){$t.length>0&&rt++;let ht=Ft(it[0]);e.texStorage2D(B.TEXTURE_CUBE_MAP,rt,At,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(G){qt?w&&e.texSubImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,it[ht].width,it[ht].height,pt,ct,it[ht].data):e.texImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,At,it[ht].width,it[ht].height,0,pt,ct,it[ht].data);for(let Zt=0;Zt<$t.length;Zt++){let Ai=$t[Zt].image[ht].image;qt?w&&e.texSubImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt+1,0,0,Ai.width,Ai.height,pt,ct,Ai.data):e.texImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt+1,At,Ai.width,Ai.height,0,pt,ct,Ai.data)}}else{qt?w&&e.texSubImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,pt,ct,it[ht]):e.texImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,At,pt,ct,it[ht]);for(let Zt=0;Zt<$t.length;Zt++){let ae=$t[Zt];qt?w&&e.texSubImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt+1,0,0,pt,ct,ae.image[ht]):e.texImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt+1,At,pt,ct,ae.image[ht])}}}M(g)&&g.mipmapsAutoUpdate===!0&&I(B.TEXTURE_CUBE_MAP),dt.__version=nt.version,g.onUpdate&&g.onUpdate(g)}C.__version=g.version}function le(C,g,P,ot,nt,dt){let ut=U.convert(P.format,P.colorSpace),tt=U.convert(P.type),et=$(P.internalFormat,ut,tt,P.normalized,P.colorSpace),lt=i.get(g),G=i.get(P);if(G.__renderTarget=g,!lt.__hasExternalTextures){let it=Math.max(1,g.width>>dt),D=Math.max(1,g.height>>dt);nt===B.TEXTURE_3D||nt===B.TEXTURE_2D_ARRAY?e.texImage3D(nt,dt,et,it,D,g.depth,0,ut,tt,null):e.texImage2D(nt,dt,et,it,D,0,ut,tt,null)}e.bindFramebuffer(B.FRAMEBUFFER,C),xt(g)?r.framebufferTexture2DMultisampleEXT(B.FRAMEBUFFER,ot,nt,G.__webglTexture,0,fe(g)):(nt===B.TEXTURE_2D||nt>=B.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=B.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&B.framebufferTexture2D(B.FRAMEBUFFER,ot,nt,G.__webglTexture,dt),e.bindFramebuffer(B.FRAMEBUFFER,null)}function ni(C,g,P){if(B.bindRenderbuffer(B.RENDERBUFFER,C),g.depthBuffer){let ot=g.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,dt=m(g.stencilBuffer,nt),ut=g.stencilBuffer?B.DEPTH_STENCIL_ATTACHMENT:B.DEPTH_ATTACHMENT;xt(g)?r.renderbufferStorageMultisampleEXT(B.RENDERBUFFER,fe(g),dt,g.width,g.height):P?B.renderbufferStorageMultisample(B.RENDERBUFFER,fe(g),dt,g.width,g.height):B.renderbufferStorage(B.RENDERBUFFER,dt,g.width,g.height),B.framebufferRenderbuffer(B.FRAMEBUFFER,ut,B.RENDERBUFFER,C)}else{let ot=g.textures;for(let nt=0;nt<ot.length;nt++){let dt=ot[nt],ut=U.convert(dt.format,dt.colorSpace),tt=U.convert(dt.type),et=$(dt.internalFormat,ut,tt,dt.normalized,dt.colorSpace);xt(g)?r.renderbufferStorageMultisampleEXT(B.RENDERBUFFER,fe(g),et,g.width,g.height):P?B.renderbufferStorageMultisample(B.RENDERBUFFER,fe(g),et,g.width,g.height):B.renderbufferStorage(B.RENDERBUFFER,et,g.width,g.height)}}B.bindRenderbuffer(B.RENDERBUFFER,null)}function Me(C,g,P){let ot=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(B.FRAMEBUFFER,C),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(g.depthTexture);nt.__renderTarget=g;let dt=ot?g.depthTexture.image[0]:g.depthTexture.image;(!nt.__webglTexture||dt.width!==g.width||dt.height!==g.height)&&(dt.width=g.width,dt.height=g.height,g.depthTexture.needsUpdate=!0),ot?st(g.depthTexture,0):H(g.depthTexture,0);let ut=nt.__webglTexture,tt=fe(g),et=ot?B.TEXTURE_CUBE_MAP_POSITIVE_X+P:B.TEXTURE_2D,lt=g.depthTexture.format===cn?B.DEPTH_STENCIL_ATTACHMENT:B.DEPTH_ATTACHMENT;if(g.depthTexture.format===an)xt(g)?r.framebufferTexture2DMultisampleEXT(B.FRAMEBUFFER,lt,et,ut,0,tt):B.framebufferTexture2D(B.FRAMEBUFFER,lt,et,ut,0);else if(g.depthTexture.format===cn)xt(g)?r.framebufferTexture2DMultisampleEXT(B.FRAMEBUFFER,lt,et,ut,0,tt):B.framebufferTexture2D(B.FRAMEBUFFER,lt,et,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bi(C){let g=i.get(C),P=C.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==C.depthTexture){let ot=C.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),ot){let nt=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),g.__depthDisposeCallback=nt}g.__boundDepthTexture=ot}if(C.depthTexture&&!g.__autoAllocateDepthBuffer)if(P)for(let ot=0;ot<6;ot++)Me(g.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?Me(g.__webglFramebuffer[0],C,0):Me(g.__webglFramebuffer,C,0);else if(P){g.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(B.FRAMEBUFFER,g.__webglFramebuffer[ot]),g.__webglDepthbuffer[ot]===void 0)g.__webglDepthbuffer[ot]=B.createRenderbuffer(),ni(g.__webglDepthbuffer[ot],C,!1);else{let nt=C.stencilBuffer?B.DEPTH_STENCIL_ATTACHMENT:B.DEPTH_ATTACHMENT,dt=g.__webglDepthbuffer[ot];B.bindRenderbuffer(B.RENDERBUFFER,dt),B.framebufferRenderbuffer(B.FRAMEBUFFER,nt,B.RENDERBUFFER,dt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(B.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(B.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=B.createRenderbuffer(),ni(g.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?B.DEPTH_STENCIL_ATTACHMENT:B.DEPTH_ATTACHMENT,dt=g.__webglDepthbuffer;B.bindRenderbuffer(B.RENDERBUFFER,dt),B.framebufferRenderbuffer(B.FRAMEBUFFER,nt,B.RENDERBUFFER,dt)}e.bindFramebuffer(B.FRAMEBUFFER,null)}function Ui(C,g,P){let ot=i.get(C);g!==void 0&&le(ot.__webglFramebuffer,C,C.texture,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,0),P!==void 0&&Bi(C)}function si(C){let g=C.texture,P=i.get(C),ot=i.get(g);C.addEventListener("dispose",q),_(C);let nt=C.textures,dt=C.isWebGLCubeRenderTarget===!0,ut=nt.length>1;if(ut||(ot.__webglTexture===void 0&&(ot.__webglTexture=B.createTexture()),ot.__version=g.version,s.memory.textures++),dt){P.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(g.mipmaps.length>0){P.__webglFramebuffer[tt]=[];for(let et=0;et<g.mipmaps.length;et++)P.__webglFramebuffer[tt][et]=B.createFramebuffer()}else P.__webglFramebuffer[tt]=B.createFramebuffer()}else{if(g.mipmaps.length>0){P.__webglFramebuffer=[];for(let tt=0;tt<g.mipmaps.length;tt++)P.__webglFramebuffer[tt]=B.createFramebuffer()}else P.__webglFramebuffer=B.createFramebuffer();if(ut)for(let tt=0,et=nt.length;tt<et;tt++){let lt=i.get(nt[tt]);lt.__webglTexture===void 0&&(lt.__webglTexture=B.createTexture(),s.memory.textures++)}if(C.samples>0&&xt(C)===!1){P.__webglMultisampledFramebuffer=B.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(B.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let et=nt[tt];P.__webglColorRenderbuffer[tt]=B.createRenderbuffer(),B.bindRenderbuffer(B.RENDERBUFFER,P.__webglColorRenderbuffer[tt]);let lt=U.convert(et.format,et.colorSpace),G=U.convert(et.type),it=$(et.internalFormat,lt,G,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),D=fe(C);B.renderbufferStorageMultisample(B.RENDERBUFFER,D,it,C.width,C.height),B.framebufferRenderbuffer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+tt,B.RENDERBUFFER,P.__webglColorRenderbuffer[tt])}B.bindRenderbuffer(B.RENDERBUFFER,null),C.depthBuffer&&(P.__webglDepthRenderbuffer=B.createRenderbuffer(),ni(P.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(B.FRAMEBUFFER,null)}}if(dt){e.bindTexture(B.TEXTURE_CUBE_MAP,ot.__webglTexture),yt(B.TEXTURE_CUBE_MAP,g);for(let tt=0;tt<6;tt++)if(g.mipmaps.length>0)for(let et=0;et<g.mipmaps.length;et++)le(P.__webglFramebuffer[tt][et],C,g,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else le(P.__webglFramebuffer[tt],C,g,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(g)?I(B.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&B.texParameteri(B.TEXTURE_CUBE_MAP,B.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let tt=0,et=nt.length;tt<et;tt++){let lt=nt[tt],G=i.get(lt),it=B.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?B.TEXTURE_3D:B.TEXTURE_2D_ARRAY),e.bindTexture(it,G.__webglTexture),yt(it,lt),le(P.__webglFramebuffer,C,lt,B.COLOR_ATTACHMENT0+tt,it,0),M(lt)&&I(it)}e.unbindTexture()}else{let tt=B.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?B.TEXTURE_3D:B.TEXTURE_2D_ARRAY),e.bindTexture(tt,ot.__webglTexture),yt(tt,g),g.mipmaps.length>0)for(let et=0;et<g.mipmaps.length;et++)le(P.__webglFramebuffer[et],C,g,B.COLOR_ATTACHMENT0,tt,et);else le(P.__webglFramebuffer,C,g,B.COLOR_ATTACHMENT0,tt,0);M(g)?I(tt):g.mipmaps.length>0&&B.texParameteri(tt,B.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Bi(C)}function F(C){let g=C.textures;for(let P=0,ot=g.length;P<ot;P++){let nt=g[P];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let dt=Z(C),ut=i.get(nt).__webglTexture;e.bindTexture(dt,ut),I(dt),e.unbindTexture()}}}let Le=[];function pe(C){if(C.samples>0){if(xt(C)===!1){let g=C.textures,P=C.width,ot=C.height,nt=B.COLOR_BUFFER_BIT,dt=C.stencilBuffer?B.DEPTH_STENCIL_ATTACHMENT:B.DEPTH_ATTACHMENT,ut=i.get(C),tt=g.length>1;if(tt)for(let lt=0;lt<g.length;lt++)e.bindFramebuffer(B.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),B.framebufferRenderbuffer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+lt,B.RENDERBUFFER,null),e.bindFramebuffer(B.FRAMEBUFFER,ut.__webglFramebuffer),B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0+lt,B.TEXTURE_2D,null,0);e.bindFramebuffer(B.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(B.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(B.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<g.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=B.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=B.STENCIL_BUFFER_BIT)),tt){B.framebufferRenderbuffer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let G=i.get(g[lt]).__webglTexture;B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,G,0)}B.blitFramebuffer(0,0,P,ot,0,0,P,ot,nt,B.NEAREST),a===!0&&(Le.length=0,Le.push(B.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Le.push(dt),B.invalidateFramebuffer(B.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(B.READ_FRAMEBUFFER,null),e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null),tt)for(let lt=0;lt<g.length;lt++){e.bindFramebuffer(B.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),B.framebufferRenderbuffer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+lt,B.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let G=i.get(g[lt]).__webglTexture;e.bindFramebuffer(B.FRAMEBUFFER,ut.__webglFramebuffer),B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0+lt,B.TEXTURE_2D,G,0)}e.bindFramebuffer(B.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&a){let g=C.stencilBuffer?B.DEPTH_STENCIL_ATTACHMENT:B.DEPTH_ATTACHMENT;B.invalidateFramebuffer(B.DRAW_FRAMEBUFFER,[g])}}}function fe(C){return Math.min(n.maxSamples,C.samples)}function xt(C){let g=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ie(C){let g=s.render.frame;h.get(C)!==g&&(h.set(C,g),C.update())}function Gt(C,g){let P=C.colorSpace,ot=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||P!==Pn&&P!==hn&&(Be.getTransfer(P)===Ae?(ot!==Ci||nt!==mi)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",P)),g}function Ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(o.width=C.naturalWidth||C.width,o.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(o.width=C.displayWidth,o.height=C.displayHeight):(o.width=C.width,o.height=C.height),o}this.allocateTextureUnit=bt,this.resetTextureUnits=O,this.getTextureUnits=Q,this.setTextureUnits=Ut,this.setTexture2D=H,this.setTexture2DArray=Bt,this.setTexture3D=at,this.setTextureCube=st,this.rebindTextures=Ui,this.setupRenderTarget=si,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Bi,this.setupFrameBufferTexture=le,this.useMultisampledRTT=xt,this.dispose=z}function Rx(B,t){function e(i,n=hn){let U,s=Be.getTransfer(n);if(i===mi)return B.UNSIGNED_BYTE;if(i===Ir)return B.UNSIGNED_SHORT_4_4_4_4;if(i===Rr)return B.UNSIGNED_SHORT_5_5_5_1;if(i===vo)return B.UNSIGNED_INT_5_9_9_9_REV;if(i===Go)return B.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ko)return B.BYTE;if(i===qo)return B.SHORT;if(i===LB)return B.UNSIGNED_SHORT;if(i===kr)return B.INT;if(i===$i)return B.UNSIGNED_INT;if(i===bi)return B.FLOAT;if(i===fi)return B.HALF_FLOAT;if(i===No)return B.ALPHA;if(i===Eo)return B.RGB;if(i===Ci)return B.RGBA;if(i===an)return B.DEPTH_COMPONENT;if(i===cn)return B.DEPTH_STENCIL;if(i===gr)return B.RED;if(i===$r)return B.RED_INTEGER;if(i===qn)return B.RG;if(i===br)return B.RG_INTEGER;if(i===Mr)return B.RGBA_INTEGER;if(i===yU||i===JU||i===TU||i===FU)if(s===Ae)if(U=t.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(i===yU)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===JU)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===TU)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===FU)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=t.get("WEBGL_compressed_texture_s3tc"),U!==null){if(i===yU)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===JU)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===TU)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===FU)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zr||i===_r||i===Sr||i===Cr)if(U=t.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(i===Zr)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_r)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sr)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cr)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kr||i===qr||i===vr||i===Gr||i===Nr||i===WU||i===Er)if(U=t.get("WEBGL_compressed_texture_etc"),U!==null){if(i===Kr||i===qr)return s===Ae?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(i===vr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gr)return U.COMPRESSED_R11_EAC;if(i===Nr)return U.COMPRESSED_SIGNED_R11_EAC;if(i===WU)return U.COMPRESSED_RG11_EAC;if(i===Er)return U.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yr||i===Jr||i===Tr||i===Fr||i===Wr||i===jr||i===zr||i===Hr||i===Lr||i===Or||i===Pr||i===Xr||i===Vr||i===wr)if(U=t.get("WEBGL_compressed_texture_astc"),U!==null){if(i===yr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Or)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wr)return s===Ae?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qr||i===Yr||i===Dr)if(U=t.get("EXT_texture_compression_bptc"),U!==null){if(i===Qr)return s===Ae?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yr)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dr)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ta||i===ea||i===jU||i===ia)if(U=t.get("EXT_texture_compression_rgtc"),U!==null){if(i===ta)return U.COMPRESSED_RED_RGTC1_EXT;if(i===ea)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jU)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ia)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nB?B.UNSIGNED_INT_24_8:B[i]!==void 0?B[i]:null}return{convert:e}}var gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new bU(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new be({vertexShader:gx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends Pi{constructor(t,e){super();let i=this,n=null,U=1,s=null,r="local-floor",a=1,o=null,h=null,c=null,d=null,p=null,u=null,x=typeof XRWebGLBinding<"u",l=new id,A={},f=e.getContextAttributes(),M=null,I=null,Z=[],$=[],m=new Jt,k=null,_=null,R=new di;R.viewport=new ce;let S=new di;S.viewport=new ce;let q=[R,S],v=new Ar,K=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let H=Z[j];return H===void 0&&(H=new yB,Z[j]=H),H.getTargetRaySpace()},this.getControllerGrip=function(j){let H=Z[j];return H===void 0&&(H=new yB,Z[j]=H),H.getGripSpace()},this.getHand=function(j){let H=Z[j];return H===void 0&&(H=new yB,Z[j]=H),H.getHandSpace()};function E(j){let H=$.indexOf(j.inputSource);if(H===-1)return;let Bt=Z[H];Bt!==void 0&&(Bt.update(j.inputSource,j.frame,o||s),Bt.dispatchEvent({type:j.type,data:j.inputSource}))}function N(){n.removeEventListener("select",E),n.removeEventListener("selectstart",E),n.removeEventListener("selectend",E),n.removeEventListener("squeeze",E),n.removeEventListener("squeezestart",E),n.removeEventListener("squeezeend",E),n.removeEventListener("end",N),n.removeEventListener("inputsourceschange",L);for(let j=0;j<Z.length;j++){let H=$[j];H!==null&&($[j]=null,Z[j].disconnect(H))}K=null,z=null,l.reset();for(let j in A)delete A[j];if(t.setRenderTarget(M),p=null,d=null,c=null,n=null,I=null,bt.stop(),i.isPresenting=!1,t.setPixelRatio(k),t.setSize(m.width,m.height,!1),_!==null){let j=_.camera;j.fov=_.fov,j.zoom=_.zoom,j.updateProjectionMatrix(),_=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){U=j,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){r=j,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||s},this.setReferenceSpace=function(j){o=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return c===null&&x&&(c=new XRWebGLBinding(n,e)),c},this.getFrame=function(){return u},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",E),n.addEventListener("selectstart",E),n.addEventListener("selectend",E),n.addEventListener("squeeze",E),n.addEventListener("squeezestart",E),n.addEventListener("squeezeend",E),n.addEventListener("end",N),n.addEventListener("inputsourceschange",L),f.xrCompatible!==!0&&await e.makeXRCompatible(),k=t.getPixelRatio(),t.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,at=null,st=null;f.depth&&(st=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=f.stencil?cn:an,at=f.stencil?nB:$i);let It={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:U};c=this.getBinding(),d=c.createProjectionLayer(It),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),I=new We(d.textureWidth,d.textureHeight,{format:Ci,type:mi,depthTexture:new Ji(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Bt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:U};p=new XRWebGLLayer(n,e,Bt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),I=new We(p.framebufferWidth,p.framebufferHeight,{format:Ci,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(a),o=null,s=await n.requestReferenceSpace(r),bt.setContext(n),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return l.getDepthTexture()};function L(j){for(let H=0;H<j.removed.length;H++){let Bt=j.removed[H],at=$.indexOf(Bt);at>=0&&($[at]=null,Z[at].disconnect(Bt))}for(let H=0;H<j.added.length;H++){let Bt=j.added[H],at=$.indexOf(Bt);if(at===-1){for(let It=0;It<Z.length;It++)if(It>=$.length){$.push(Bt),at=It;break}else if($[It]===null){$[It]=Bt,at=It;break}if(at===-1)break}let st=Z[at];st&&st.connect(Bt)}}function W(j,H){H===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(H.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let H=j.near,Bt=j.far;l.texture!==null&&(l.depthNear>0&&(H=l.depthNear),l.depthFar>0&&(Bt=l.depthFar)),v.near=S.near=R.near=H,v.far=S.far=R.far=Bt,(K!==v.near||z!==v.far)&&(n.updateRenderState({depthNear:v.near,depthFar:v.far}),K=v.near,z=v.far),v.layers.mask=j.layers.mask|6,R.layers.mask=v.layers.mask&-5,S.layers.mask=v.layers.mask&-3;let at=j.parent,st=v.cameras;W(v,at);for(let It=0;It<st.length;It++)W(st[It],at);v.projectionMatrix.copy(R.projectionMatrix),v.projectionMatrixInverse.copy(R.projectionMatrixInverse),_===null&&j.isPerspectiveCamera&&(_={camera:j,fov:j.fov,zoom:j.zoom}),O(j,v,at)};function O(j,H,Bt){Bt===null?j.matrix.copy(H.matrixWorld):(j.matrix.copy(Bt.matrixWorld),j.matrix.invert(),j.matrix.multiply(H.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(H.projectionMatrix),j.projectionMatrixInverse.copy(H.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Os*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return a},this.setFoveation=function(j){a=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return l.texture!==null},this.getDepthSensingMesh=function(){return l.getMesh(v)},this.getCameraTexture=function(j){return A[j]};let Q=null;function Ut(j,H){if(h=H.getViewerPose(o||s),u=H,h!==null){let Bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(I,p.framebuffer),t.setRenderTarget(I));let at=!1;Bt.length!==v.cameras.length&&(v.cameras.length=0,at=!0);for(let ft=0;ft<Bt.length;ft++){let yt=Bt[ft],Nt=null;if(p!==null)Nt=p.getViewport(yt);else{let ee=c.getViewSubImage(d,yt);Nt=ee.viewport,ft===0&&(t.setRenderTargetTextures(I,ee.colorTexture,ee.depthStencilTexture),t.setRenderTarget(I))}let Kt=q[ft];Kt===void 0&&(Kt=new di,Kt.layers.enable(ft),Kt.viewport=new ce,q[ft]=Kt),Kt.matrix.fromArray(yt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(yt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),ft===0&&(v.matrix.copy(Kt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),at===!0&&v.cameras.push(Kt)}let st=n.enabledFeatures;if(st&&st.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){c=i.getBinding();let ft=c.getDepthInformation(Bt[0]);ft&&ft.isValid&&ft.texture&&l.init(ft,n.renderState)}if(st&&st.includes("camera-access")&&x){t.state.unbindTexture(),c=i.getBinding();for(let ft=0;ft<Bt.length;ft++){let yt=Bt[ft].camera;if(yt){let Nt=A[yt];Nt||(Nt=new bU,A[yt]=Nt);let Kt=c.getCameraImage(yt);Nt.sourceTexture=Kt}}}}for(let Bt=0;Bt<Z.length;Bt++){let at=$[Bt],st=Z[Bt];at!==null&&st!==void 0&&st.update(at,H,o||s)}Q&&Q(j,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),u=null}let bt=new gh;bt.setAnimationLoop(Ut),this.setAnimationLoop=function(j){Q=j},this.dispose=function(){}}},bx=new Qt,vh=new Xt;vh.set(-1,0,0,0,1,0,0,0,1);function Mx(B,t){function e(l,A){l.matrixAutoUpdate===!0&&l.updateMatrix(),A.value.copy(l.matrix)}function i(l,A){A.color.getRGB(l.fogColor.value,Ho(B)),A.isFog?(l.fogNear.value=A.near,l.fogFar.value=A.far):A.isFogExp2&&(l.fogDensity.value=A.density)}function n(l,A,f,M,I){A.isNodeMaterial?A.uniformsNeedUpdate=!1:A.isMeshBasicMaterial?U(l,A):A.isMeshLambertMaterial?(U(l,A),A.envMap&&(l.envMapIntensity.value=A.envMapIntensity)):A.isMeshToonMaterial?(U(l,A),c(l,A)):A.isMeshPhongMaterial?(U(l,A),h(l,A),A.envMap&&(l.envMapIntensity.value=A.envMapIntensity)):A.isMeshStandardMaterial?(U(l,A),d(l,A),A.isMeshPhysicalMaterial&&p(l,A,I)):A.isMeshMatcapMaterial?(U(l,A),u(l,A)):A.isMeshDepthMaterial?U(l,A):A.isMeshDistanceMaterial?(U(l,A),x(l,A)):A.isMeshNormalMaterial?U(l,A):A.isLineBasicMaterial?(s(l,A),A.isLineDashedMaterial&&r(l,A)):A.isPointsMaterial?a(l,A,f,M):A.isSpriteMaterial?o(l,A):A.isShadowMaterial?(l.color.value.copy(A.color),l.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function U(l,A){l.opacity.value=A.opacity,A.color&&l.diffuse.value.copy(A.color),A.emissive&&l.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(l.map.value=A.map,e(A.map,l.mapTransform)),A.alphaMap&&(l.alphaMap.value=A.alphaMap,e(A.alphaMap,l.alphaMapTransform)),A.bumpMap&&(l.bumpMap.value=A.bumpMap,e(A.bumpMap,l.bumpMapTransform),l.bumpScale.value=A.bumpScale,A.side===ve&&(l.bumpScale.value*=-1)),A.normalMap&&(l.normalMap.value=A.normalMap,e(A.normalMap,l.normalMapTransform),l.normalScale.value.copy(A.normalScale),A.side===ve&&l.normalScale.value.negate()),A.displacementMap&&(l.displacementMap.value=A.displacementMap,e(A.displacementMap,l.displacementMapTransform),l.displacementScale.value=A.displacementScale,l.displacementBias.value=A.displacementBias),A.emissiveMap&&(l.emissiveMap.value=A.emissiveMap,e(A.emissiveMap,l.emissiveMapTransform)),A.specularMap&&(l.specularMap.value=A.specularMap,e(A.specularMap,l.specularMapTransform)),A.alphaTest>0&&(l.alphaTest.value=A.alphaTest);let f=t.get(A),M=f.envMap,I=f.envMapRotation;M&&(l.envMap.value=M,l.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(I)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&l.envMapRotation.value.premultiply(vh),l.reflectivity.value=A.reflectivity,l.ior.value=A.ior,l.refractionRatio.value=A.refractionRatio),A.lightMap&&(l.lightMap.value=A.lightMap,l.lightMapIntensity.value=A.lightMapIntensity,e(A.lightMap,l.lightMapTransform)),A.aoMap&&(l.aoMap.value=A.aoMap,l.aoMapIntensity.value=A.aoMapIntensity,e(A.aoMap,l.aoMapTransform))}function s(l,A){l.diffuse.value.copy(A.color),l.opacity.value=A.opacity,A.map&&(l.map.value=A.map,e(A.map,l.mapTransform))}function r(l,A){l.dashSize.value=A.dashSize,l.totalSize.value=A.dashSize+A.gapSize,l.scale.value=A.scale}function a(l,A,f,M){l.diffuse.value.copy(A.color),l.opacity.value=A.opacity,l.size.value=A.size*f,l.scale.value=M*.5,A.map&&(l.map.value=A.map,e(A.map,l.uvTransform)),A.alphaMap&&(l.alphaMap.value=A.alphaMap,e(A.alphaMap,l.alphaMapTransform)),A.alphaTest>0&&(l.alphaTest.value=A.alphaTest)}function o(l,A){l.diffuse.value.copy(A.color),l.opacity.value=A.opacity,l.rotation.value=A.rotation,A.map&&(l.map.value=A.map,e(A.map,l.mapTransform)),A.alphaMap&&(l.alphaMap.value=A.alphaMap,e(A.alphaMap,l.alphaMapTransform)),A.alphaTest>0&&(l.alphaTest.value=A.alphaTest)}function h(l,A){l.specular.value.copy(A.specular),l.shininess.value=Math.max(A.shininess,1e-4)}function c(l,A){A.gradientMap&&(l.gradientMap.value=A.gradientMap)}function d(l,A){l.metalness.value=A.metalness,A.metalnessMap&&(l.metalnessMap.value=A.metalnessMap,e(A.metalnessMap,l.metalnessMapTransform)),l.roughness.value=A.roughness,A.roughnessMap&&(l.roughnessMap.value=A.roughnessMap,e(A.roughnessMap,l.roughnessMapTransform)),A.envMap&&(l.envMapIntensity.value=A.envMapIntensity)}function p(l,A,f){l.ior.value=A.ior,A.diffuseRoughness>0&&(l.diffuseRoughness.value=A.diffuseRoughness,A.diffuseRoughnessMap&&(l.diffuseRoughnessMap.value=A.diffuseRoughnessMap,e(A.diffuseRoughnessMap,l.diffuseRoughnessMapTransform))),A.sheen>0&&(l.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),l.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(l.sheenColorMap.value=A.sheenColorMap,e(A.sheenColorMap,l.sheenColorMapTransform)),A.sheenRoughnessMap&&(l.sheenRoughnessMap.value=A.sheenRoughnessMap,e(A.sheenRoughnessMap,l.sheenRoughnessMapTransform))),A.clearcoat>0&&(l.clearcoat.value=A.clearcoat,l.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(l.clearcoatMap.value=A.clearcoatMap,e(A.clearcoatMap,l.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,e(A.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(l.clearcoatNormalMap.value=A.clearcoatNormalMap,e(A.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===ve&&l.clearcoatNormalScale.value.negate())),A.dispersion>0&&(l.dispersion.value=A.dispersion),A.retroreflectivity>0&&(l.retroreflectivity.value=A.retroreflectivity),A.iridescence>0&&(l.iridescence.value=A.iridescence,l.iridescenceIOR.value=A.iridescenceIOR,l.iridescenceThicknessMinimum.value=A.iridescenceThicknessMinimum,l.iridescenceThicknessMaximum.value=A.iridescenceThicknessMaximum,A.iridescenceMap&&(l.iridescenceMap.value=A.iridescenceMap,e(A.iridescenceMap,l.iridescenceMapTransform)),A.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=A.iridescenceThicknessMap,e(A.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),A.transmission>0&&(l.transmission.value=A.transmission,l.transmissionSamplerMap.value=f.texture,l.transmissionSamplerSize.value.set(f.width,f.height),A.transmissionMap&&(l.transmissionMap.value=A.transmissionMap,e(A.transmissionMap,l.transmissionMapTransform)),l.thickness.value=A.thickness,A.thicknessMap&&(l.thicknessMap.value=A.thicknessMap,e(A.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=A.attenuationDistance,l.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(l.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(l.anisotropyMap.value=A.anisotropyMap,e(A.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=A.specularIntensity,l.specularColor.value.copy(A.specularColor),A.specularColorMap&&(l.specularColorMap.value=A.specularColorMap,e(A.specularColorMap,l.specularColorMapTransform)),A.specularIntensityMap&&(l.specularIntensityMap.value=A.specularIntensityMap,e(A.specularIntensityMap,l.specularIntensityMapTransform))}function u(l,A){A.matcap&&(l.matcap.value=A.matcap)}function x(l,A){let f=t.get(A).light;l.referencePosition.value.setFromMatrixPosition(f.matrixWorld),l.nearDistance.value=f.shadow.camera.near,l.farDistance.value=f.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Zx(B,t,e,i){let n={},U={};function s(f,M){let I=M.program;i.uniformBlockBinding(f,I,n[f.id])}function r(f,M){let I=n[f.id];I===void 0&&(u(f),I=a(f),n[f.id]=I,f.addEventListener("dispose",l));let Z=M.program;i.updateUBOMapping(f,Z);let $=t.render.frame;U[f.id]!==$&&(o(f),U[f.id]=$)}function a(f){let M=B.createBuffer(),I=f.__size,Z=f.usage;return B.bindBuffer(B.UNIFORM_BUFFER,M),B.bufferData(B.UNIFORM_BUFFER,I,Z),B.bindBuffer(B.UNIFORM_BUFFER,null),M}function o(f){let M=n[f.id],I=f.uniforms,Z=f.__cache;B.bindBuffer(B.UNIFORM_BUFFER,M);for(let $=0,m=I.length;$<m;$++){let k=I[$];if(Array.isArray(k))for(let _=0,R=k.length;_<R;_++)h(k[_],$,_,Z);else h(k,$,0,Z)}B.bindBuffer(B.UNIFORM_BUFFER,null)}function h(f,M,I,Z){if(d(f,M,I,Z)===!0){let $=f.__offset,m=f.value;if(Array.isArray(m)){let k=0;for(let _=0;_<m.length;_++){let R=m[_],S=x(R,!0);c(R,f.__data,k),k+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else c(m,f.__data,0);B.bufferSubData(B.UNIFORM_BUFFER,$,f.__data)}}function c(f,M,I){typeof f=="number"||typeof f=="boolean"?M[I]=f:f.isMatrix3?(M[I]=f.elements[0],M[I+1]=f.elements[1],M[I+2]=f.elements[2],M[I+3]=0,M[I+4]=f.elements[3],M[I+5]=f.elements[4],M[I+6]=f.elements[5],M[I+7]=0,M[I+8]=f.elements[6],M[I+9]=f.elements[7],M[I+10]=f.elements[8],M[I+11]=0):ArrayBuffer.isView(f)?M.set(f.subarray(0,M.length-I),I):f.toArray(M,I)}function d(f,M,I,Z){let $=f.value,m=M+"_"+I;if(Array.isArray($)){Z[m]===void 0&&(Z[m]=[]);let k=Z[m],_=!1;for(let R=0;R<$.length;R++)p($[R],k,R)===!0&&(_=!0);return _}return p($,Z,m)}function p(f,M,I){if(M[I]===void 0)return typeof f=="number"||typeof f=="boolean"?M[I]=f:ArrayBuffer.isView(f)?M[I]=f.slice():M[I]=f.clone(),!0;{let Z=M[I];if(typeof f=="number"||typeof f=="boolean"){if(Z!==f)return M[I]=f,!0}else{if(ArrayBuffer.isView(f))return!0;if(Z.equals(f)===!1)return Z.copy(f),!0}}return!1}function u(f){let M=f.uniforms,I=0,Z=16;for(let m=0,k=M.length;m<k;m++){let _=Array.isArray(M[m])?M[m]:[M[m]];for(let R=0,S=_.length;R<S;R++){let q=_[R],v=Array.isArray(q.value)?q.value:[q.value],K=Array.isArray(M[m])||Array.isArray(q.value),z=I;for(let N=0,L=v.length;N<L;N++){let W=v[N],O=x(W,K),Q=I%Z,Ut=Q%O.boundary,bt=Q+Ut;I+=Ut,bt!==0&&Z-bt<O.storage&&(I+=Z-bt),N===0&&(z=I),I+=O.storage}let E=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new E((I-z)/Float32Array.BYTES_PER_ELEMENT),q.__offset=z}}let $=I%Z;return $>0&&(I+=Z-$),f.__size=I,f.__cache={},this}function x(f,M){let I={boundary:0,storage:0};return typeof f=="number"||typeof f=="boolean"?(I.boundary=4,I.storage=4):f.isVector2?(I.boundary=8,I.storage=8):f.isVector3||f.isColor?(I.boundary=16,I.storage=12):f.isVector4?(I.boundary=16,I.storage=16):f.isMatrix3?(I.boundary=16,I.storage=48):f.isMatrix4?(I.boundary=16,I.storage=64):f.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(f)?(I.boundary=16,I.storage=f.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",f),M===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function l(f){let M=f.target;M.removeEventListener("dispose",l),B.deleteBuffer(n[M.id]),delete n[M.id],delete U[M.id]}function A(){for(let f in n)B.deleteBuffer(n[f]);n={},U={}}return{bind:s,update:r,dispose:A}}var _x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function Sx(){return wi===null&&(wi=new Mn(_x,16,16,qn,fi),wi.name="DFG_LUT",wi.minFilter=Ve,wi.magFilter=Ve,wi.wrapS=Oi,wi.wrapT=Oi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var sa=class{constructor(t={}){let{canvas:e=Pc(),context:i=null,depth:n=!0,stencil:U=!1,alpha:s=!1,antialias:r=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:p=mi}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=s;let x=p,l=new Set([Mr,br,$r]),A=new Set([mi,$i,LB,nB,Ir,Rr]),f=new Uint32Array(4),M=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},Z=null,$=null,m=[],k=[],_=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,S=!1,q=null,v=null,K=null,z=null;this._outputColorSpace=oi;let E=0,N=0,L=null,W=-1,O=null,Q=new ce,Ut=new ce,bt=null,j=new Ht(0),H=0,Bt=e.width,at=e.height,st=1,It=null,zt=null,ft=new ce(0,0,Bt,at),yt=new ce(0,0,Bt,at),Nt=!1,Kt=new Zn,ee=new ws,Et=!1,Ze=!1,le=new Qt,ni=new T,Me=new ce,Bi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ui=!1;function si(){return L===null?st:1}let F=i;function Le(b,y){return e.getContext(b,y)}let pe,fe,xt,Ie,Gt,Ft,C,g,P,ot,nt,dt,ut,tt,et,lt,G,it,D,pt,ct,At,qt;try{let b={alpha:!0,depth:n,stencil:U,antialias:r,premultipliedAlpha:a,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${lr}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",ht,!1),F===null){let y="webgl2";if(F=Le(y,b),F===null)throw Le(y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}J()}catch(b){throw e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Ot("WebGLRenderer: "+b.message),b}function J(){pe=new Tm(F),pe.init(),ct=new Rx(F,pe),fe=new _m(F,pe,t,ct),xt=new kx(F,pe),fe.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),v=F.createFramebuffer(),K=F.createFramebuffer(),z=F.createFramebuffer(),Ie=new jm(F),Gt=new sx,Ft=new Ix(F,pe,xt,Gt,fe,ct,Ie),C=new Jm(R),g=new Hp(F),At=new Mm(F,g),P=new Fm(F,g,Ie,At),ot=new Hm(F,P,g,At,Ie),it=new zm(F,fe,Ft),et=new Sm(Gt),nt=new Ux(R,C,pe,fe,At,et),dt=new Mx(R,Gt),ut=new ax,tt=new lx(pe),G=new bm(R,C,xt,ot,u,a),lt=new xx(R,ot,fe),qt=new Zx(F,Ie,fe,xt),D=new Zm(F,pe,Ie),pt=new Wm(F,pe,Ie),Ie.programs=nt.programs,R.capabilities=fe,R.extensions=pe,R.properties=Gt,R.renderLists=ut,R.shadowMap=lt,R.state=xt,R.info=Ie}x!==mi&&(_=new Om(x,e.width,e.height,r,n,U));let w=new nd(R,F);this.xr=w,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=pe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=pe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(b){b!==void 0&&(st=b,this.setSize(Bt,at,!1))},this.getSize=function(b){return b.set(Bt,at)},this.setSize=function(b,y,Y=!0){if(w.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=b,at=y,e.width=Math.floor(b*st),e.height=Math.floor(y*st),Y===!0&&(e.style.width=b+"px",e.style.height=y+"px"),_!==null&&_.setSize(e.width,e.height),this.setViewport(0,0,b,y)},this.getDrawingBufferSize=function(b){return b.set(Bt*st,at*st).floor()},this.setDrawingBufferSize=function(b,y,Y){Bt=b,at=y,st=Y,e.width=Math.floor(b*Y),e.height=Math.floor(y*Y),this.setViewport(0,0,b,y)},this.setEffects=function(b){if(x===mi){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let y=0;y<b.length;y++)if(b[y].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Q)},this.getViewport=function(b){return b.copy(ft)},this.setViewport=function(b,y,Y,X){b.isVector4?ft.set(b.x,b.y,b.z,b.w):ft.set(b,y,Y,X),xt.viewport(Q.copy(ft).multiplyScalar(si()).round())},this.getScissor=function(b){return b.copy(yt)},this.setScissor=function(b,y,Y,X){b.isVector4?yt.set(b.x,b.y,b.z,b.w):yt.set(b,y,Y,X),xt.scissor(Ut.copy(yt).multiplyScalar(si()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(b){xt.setScissorTest(Nt=b)},this.setOpaqueSort=function(b){It=b},this.setTransparentSort=function(b){zt=b},this.getClearColor=function(b){return b.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(b=!0,y=!0,Y=!0){let X=0;if(b){let V=!1;if(L!==null){let kt=L.texture.format;V=l.has(kt)}if(V){let kt=L.texture.type,_t=A.has(kt),mt=G.getClearColor(),gt=G.getClearAlpha(),vt=mt.r,wt=mt.g,ie=mt.b;_t?(f[0]=vt,f[1]=wt,f[2]=ie,f[3]=gt,F.clearBufferuiv(F.COLOR,0,f)):(M[0]=vt,M[1]=wt,M[2]=ie,M[3]=gt,F.clearBufferiv(F.COLOR,0,M))}else X|=F.COLOR_BUFFER_BIT}y&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),q=b},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),G.dispose(),ut.dispose(),tt.dispose(),Ft.dispose(),Gt.dispose(),C.dispose(),ot.dispose(),P.dispose(),At.dispose(),qt.dispose(),nt.dispose(),w.dispose(),w.removeEventListener("sessionstart",pd),w.removeEventListener("sessionend",ud),yn.stop()};function rt(b){b.preventDefault(),jo("WebGLRenderer: Context Lost."),S=!0}function $t(){jo("WebGLRenderer: Context Restored."),S=!1;let b=Ie.autoReset,y=lt.enabled,Y=lt.autoUpdate,X=lt.needsUpdate,V=lt.type;J(),Ie.autoReset=b,lt.enabled=y,lt.autoUpdate=Y,lt.needsUpdate=X,lt.type=V}function ht(b){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Zt(b){let y=b.target;y.removeEventListener("dispose",Zt),ae(y)}function ae(b){Ai(b),Gt.remove(b)}function Ai(b){let y=Gt.get(b).programs;y!==void 0&&(y.forEach(function(Y){nt.releaseProgram(Y)}),b.isShaderMaterial&&nt.releaseShaderCache(b))}this.renderBufferDirect=function(b,y,Y,X,V,kt){y===null&&(y=Bi);let _t=V.isMesh&&V.matrixWorld.determinantAffine()<0,mt=jl(b,y,Y,X,V);xt.setMaterial(X,_t);let gt=Y.index,vt=1;if(X.wireframe===!0){if(gt=P.getWireframeAttribute(Y),gt===void 0)return;vt=2}let wt=Y.drawRange,ie=Y.attributes.position,St=wt.start*vt,ne=(wt.start+wt.count)*vt;kt!==null&&(St=Math.max(St,kt.start*vt),ne=Math.min(ne,(kt.start+kt.count)*vt)),gt!==null?(St=Math.max(St,0),ne=Math.min(ne,gt.count)):ie!=null&&(St=Math.max(St,0),ne=Math.min(ne,ie.count));let _e=ne-St;if(_e<0||_e===1/0)return;At.setup(V,X,mt,Y,gt);let ke,xe=D;if(gt!==null&&(ke=g.get(gt),xe=pt,xe.setIndex(ke)),V.isMesh)X.wireframe===!0?(xt.setLineWidth(X.wireframeLinewidth*si()),xe.setMode(F.LINES)):xe.setMode(F.TRIANGLES);else if(V.isLine){let we=X.linewidth;we===void 0&&(we=1),xt.setLineWidth(we*si()),V.isLineSegments?xe.setMode(F.LINES):V.isLineLoop?xe.setMode(F.LINE_LOOP):xe.setMode(F.LINE_STRIP)}else V.isPoints?xe.setMode(F.POINTS):V.isSprite&&xe.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))xe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let we=V._multiDrawStarts,Ct=V._multiDrawCounts,ri=V._multiDrawCount,de=gt?g.get(gt).bytesPerElement:1,Jn=Gt.get(X).currentProgram.getUniforms();for(let Qe=0;Qe<ri;Qe++)Jn.setValue(F,"_gl_DrawID",Qe),xe.render(we[Qe]/de,Ct[Qe])}else if(V.isInstancedMesh)xe.renderInstances(St,_e,V.count);else if(Y.isInstancedBufferGeometry){let we=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ct=Math.min(Y.instanceCount,we);xe.renderInstances(St,_e,Ct)}else xe.render(St,_e)};function Vt(b,y,Y,X){q!==null&&b.isNodeMaterial&&q.setObject(X,b),Et===!0&&et.setState(b,Y,!1),b.transparent===!0&&b.side===Ce&&b.forceSinglePass===!1?(b.side=ve,b.needsUpdate=!0,eU(b,y,X),b.side=Kn,b.needsUpdate=!0,eU(b,y,X),b.side=Ce):eU(b,y,X)}this.compile=function(b,y,Y=null){Y===null&&(Y=b),q!==null&&q.renderStart(b,y,Y),$=tt.get(Y),$.init(y),k.push($),Y.traverseVisible(function(V){V.isLight&&V.layers.test(y.layers)&&($.pushLight(V),V.castShadow&&$.pushShadow(V))}),b!==Y&&b.traverseVisible(function(V){V.isLight&&V.layers.test(y.layers)&&($.pushLight(V),V.castShadow&&$.pushShadow(V))}),$.setupLights(),q!==null&&q.updateLights($.state.lightsArray),Ze=this.localClippingEnabled,Et=et.init(this.clippingPlanes,Ze),Et===!0&&et.setGlobalState(this.clippingPlanes,y),q!==null&&lt.render($.state.shadowsArray,Y,y);let X=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let kt=V.material;if(kt)if(Array.isArray(kt))for(let _t=0;_t<kt.length;_t++){let mt=kt[_t];Vt(mt,Y,y,V),X.add(mt)}else Vt(kt,Y,y,V),X.add(kt)}),$=k.pop(),q!==null&&q.renderEnd(),X},this.compileAsync=function(b,y,Y=null){let X=this.compile(b,y,Y);return new Promise(V=>{function kt(){if(X.forEach(function(_t){let gt=Gt.get(_t).currentProgram;(gt===void 0||gt.isReady())&&X.delete(_t)}),X.size===0){V(b);return}setTimeout(kt,10)}pe.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let Oe=null;function tU(b){Oe&&Oe(b)}function pd(){yn.stop()}function ud(){yn.start()}let yn=new gh;yn.setAnimationLoop(tU),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(b){Oe=b,w.setAnimationLoop(b),b===null?yn.stop():yn.start()},w.addEventListener("sessionstart",pd),w.addEventListener("sessionend",ud),this.render=function(b,y){if(y!==void 0&&y.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;q!==null&&q.renderStart(b,y);let Y=w.enabled===!0&&w.isPresenting===!0,X=_!==null&&(L===null||Y)&&_.begin(R,L);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),w.enabled===!0&&w.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(w.cameraAutoUpdate===!0&&w.updateCamera(y),y=w.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,y,L),$=tt.get(b,k.length),$.init(y),$.state.textureUnits=Ft.getTextureUnits(),k.push($),le.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera?ee.setFromArrayCamera(y):Kt.setFromProjectionMatrix(le,_i,y.reversedDepth),Ze=this.localClippingEnabled,Et=et.init(this.clippingPlanes,Ze),Z=ut.get(b,m.length),Z.init(),m.push(Z),this.info.render.frame++,w.enabled===!0&&w.isPresenting===!0){let _t=R.xr.getDepthSensingMesh();_t!==null&&Ka(_t,y,-1/0,R.sortObjects)}Ka(b,y,0,R.sortObjects),Z.finish(),q!==null&&q.updateLights($.state.lightsArray),R.sortObjects===!0&&Z.sort(It,zt),Ui=w.enabled===!1||w.isPresenting===!1||w.hasDepthSensing()===!1,Ui&&G.addToRenderList(Z,b),this.info.autoReset===!0&&this.info.reset(),Et===!0&&et.beginShadows();let V=$.state.shadowsArray;if(lt.render(V,b,y),Et===!0&&et.endShadows(),(X&&_.hasRenderPass())===!1){let _t=Z.opaque,mt=Z.transmissive;if($.setupLights(),y.isArrayCamera){let gt=y.cameras;if(mt.length>0)for(let vt=0,wt=gt.length;vt<wt;vt++){let ie=gt[vt];fd(_t,mt,b,ie)}Ui&&G.render(b);for(let vt=0,wt=gt.length;vt<wt;vt++){let ie=gt[vt];md(Z,b,ie,ie.viewport)}}else mt.length>0&&fd(_t,mt,b,y),Ui&&G.render(b),md(Z,b,y)}L!==null&&N===0&&(Ft.updateMultisampleRenderTarget(L),Ft.updateRenderTargetMipmap(L)),X&&_.end(R),b.isScene===!0&&b.onAfterRender(R,b,y),At.resetDefaultState(),W=-1,O=null,k.pop(),k.length>0?($=k[k.length-1],Ft.setTextureUnits($.state.textureUnits),Et===!0&&et.setGlobalState(R.clippingPlanes,$.state.camera)):$=null,m.pop(),m.length>0?Z=m[m.length-1]:Z=null,q!==null&&q.renderEnd()};function Ka(b,y,Y,X){if(b.visible===!1)return;if(b.layers.test(y.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(y);else if(b.isLight)$.pushLight(b),b.castShadow&&$.pushShadow(b);else if(b.isSprite){let _t=y.isArrayCamera?ee:Kt;if(!b.frustumCulled||b.intersectsFrustum(_t)){X&&Me.setFromMatrixPosition(b.matrixWorld).applyMatrix4(le);let mt=ot.update(b),gt=b.material;gt.visible&&Z.push(b,mt,gt,Y,Me.z,null,y)}}else if(b.isMesh||b.isLine||b.isPoints){let _t=y.isArrayCamera?ee:Kt;if(!b.frustumCulled||b.intersectsFrustum(_t)){let mt=ot.update(b),gt=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Me.copy(b.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Me.copy(mt.boundingSphere.center)),Me.applyMatrix4(b.matrixWorld).applyMatrix4(le)),Array.isArray(gt)){let vt=mt.groups;for(let wt=0,ie=vt.length;wt<ie;wt++){let St=vt[wt],ne=gt[St.materialIndex];ne&&ne.visible&&Z.push(b,mt,ne,Y,Me.z,St,y)}}else gt.visible&&Z.push(b,mt,gt,Y,Me.z,null,y)}}}let kt=b.children;for(let _t=0,mt=kt.length;_t<mt;_t++)Ka(kt[_t],y,Y,X)}function md(b,y,Y,X){let{opaque:V,transmissive:kt,transparent:_t}=b;$.setupLightsView(Y),Et===!0&&et.setGlobalState(R.clippingPlanes,Y),X&&xt.viewport(Q.copy(X)),V.length>0&&es(V,y,Y),kt.length>0&&es(kt,y,Y),_t.length>0&&es(_t,y,Y),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function fd(b,y,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if($.state.transmissionRenderTarget[X.id]===void 0){let St=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");$.state.transmissionRenderTarget[X.id]=new We(1,1,{generateMipmaps:!0,type:St?fi:mi,minFilter:Fi,samples:Math.max(4,fe.samples),stencilBuffer:U,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let kt=$.state.transmissionRenderTarget[X.id],_t=X.viewport||Q;kt.setSize(_t.z*R.transmissionResolutionScale,_t.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),gt=R.getActiveCubeFace(),vt=R.getActiveMipmapLevel();R.setRenderTarget(kt),R.getClearColor(j),H=R.getClearAlpha(),H<1&&R.setClearColor(16777215,.5),R.clear(),Ui&&G.render(Y);let wt=R.toneMapping;R.toneMapping=Si;let ie=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),$.setupLightsView(X),Et===!0&&et.setGlobalState(R.clippingPlanes,X),es(b,Y,X),Ft.updateMultisampleRenderTarget(kt),Ft.updateRenderTargetMipmap(kt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let ne=0,_e=y.length;ne<_e;ne++){let ke=y[ne],{object:xe,geometry:we,material:Ct,group:ri}=ke;if(Ct.side===Ce&&xe.layers.test(X.layers)){let de=Ct.side;Ct.side=ve,Ct.needsUpdate=!0,xd(xe,Y,X,we,Ct,ri),Ct.side=de,Ct.needsUpdate=!0,St=!0}}St===!0&&(Ft.updateMultisampleRenderTarget(kt),Ft.updateRenderTargetMipmap(kt))}R.setRenderTarget(mt,gt,vt),R.setClearColor(j,H),ie!==void 0&&(X.viewport=ie),R.toneMapping=wt}function es(b,y,Y){let X=y.isScene===!0?y.overrideMaterial:null;for(let V=0,kt=b.length;V<kt;V++){let _t=b[V],{object:mt,geometry:gt,group:vt}=_t,wt=_t.material;wt.allowOverride===!0&&X!==null&&(wt=X),mt.layers.test(Y.layers)&&xd(mt,y,Y,gt,wt,vt)}}function xd(b,y,Y,X,V,kt){q!==null&&V.isNodeMaterial&&q.setObject(b,V),b.onBeforeRender(R,y,Y,X,V,kt),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(R,y,Y,X,b,kt),V.transparent===!0&&V.side===Ce&&V.forceSinglePass===!1?(V.side=ve,V.needsUpdate=!0,R.renderBufferDirect(Y,y,X,V,b,kt),V.side=Kn,V.needsUpdate=!0,R.renderBufferDirect(Y,y,X,V,b,kt),V.side=Ce):R.renderBufferDirect(Y,y,X,V,b,kt),b.onAfterRender(R,y,Y,X,V,kt)}function kd(b){let y=0;for(let Y of b)Y.texture!==null&&y++;return y}function eU(b,y,Y){y.isScene!==!0&&(y=Bi);let X=Gt.get(b),V=$.state.lights,kt=$.state.shadowsArray,_t=V.state.version,mt=nt.getParameters(b,V.state,kt,y,Y,$.state.lightProbeGridArray),gt=nt.getProgramCacheKey(mt),vt=X.programs;X.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?y.environment:null,X.fog=y.fog;let wt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;X.envMap=C.get(b.envMap||X.environment,wt),X.envMapRotation=X.environment!==null&&b.envMap===null?y.environmentRotation:b.envMapRotation,vt===void 0&&(b.addEventListener("dispose",Zt),vt=new Map,X.programs=vt,X.programVariants=new Map);let ie=vt.get(gt);if(ie!==void 0){if(X.currentProgram===ie&&X.lightsStateVersion===_t)return Rd(b,mt),ie}else mt.uniforms=nt.getUniforms(b),q!==null&&b.isNodeMaterial&&q.build(b,Y,mt),b.onBeforeCompile(mt,R),ie=nt.acquireProgram(mt,gt),vt.set(gt,ie),X.uniforms=mt.uniforms;let St=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(St.clippingPlanes=et.uniform),Rd(b,mt),X.needsLights=Hl(b),X.lightsStateVersion=_t,X.needsLights&&(St.ambientLightColor.value=V.state.ambient,St.lightProbe.value=V.state.probe,St.sunLights.value=V.state.sun,St.sunLightShadows.value=V.state.sunShadow,St.directionalLights.value=V.state.directional,St.directionalLightShadows.value=V.state.directionalShadow,St.spotLights.value=V.state.spot,St.spotLightShadows.value=V.state.spotShadow,St.rectAreaLights.value=V.state.rectArea,St.ltc_1.value=V.state.rectAreaLTC1,St.ltc_2.value=V.state.rectAreaLTC2,St.pointLights.value=V.state.point,St.pointLightShadows.value=V.state.pointShadow,St.hemisphereLights.value=V.state.hemi,St.sunShadowMatrix.value=V.state.sunShadowMatrix,St.sunShadowCascade.value=V.state.sunShadowCascade,St.directionalShadowMatrix.value=V.state.directionalShadowMatrix,St.spotLightMatrix.value=V.state.spotLightMatrix,St.spotLightMap.value=V.state.spotLightMap,St.pointShadowMatrix.value=V.state.pointShadowMatrix),X.numLightProbeGrids=kd($.state.lightProbeGridArray),X.currentProgram=ie,X.uniformsList=null,ie}function Wl(b,y,Y,X,V){let kt=Gt.get(b),_t=kt.currentProgram.id+","+X+","+V,mt=kt.programVariants.get(_t);return mt===void 0?(mt=eU(b,y,Y),kt.programVariants.set(_t,mt)):(kt.currentProgram=mt,kt.uniformsList=null,kt.outputColorSpace=X,kt.toneMapping=V),mt}function Id(b){if(b.uniformsList===null){let y=b.currentProgram.getUniforms();b.uniformsList=OB.seqWithValue(y.seq,b.uniforms)}return b.uniformsList}function Rd(b,y){let Y=Gt.get(b);Y.outputColorSpace=y.outputColorSpace,Y.batching=y.batching,Y.batchingColor=y.batchingColor,Y.instancing=y.instancing,Y.instancingColor=y.instancingColor,Y.instancingMorph=y.instancingMorph,Y.skinning=y.skinning,Y.morphTargets=y.morphTargets,Y.morphNormals=y.morphNormals,Y.morphColors=y.morphColors,Y.morphTargetsCount=y.morphTargetsCount,Y.numClippingPlanes=y.numClippingPlanes,Y.numIntersection=y.numClipIntersection,Y.vertexAlphas=y.vertexAlphas,Y.vertexTangents=y.vertexTangents,Y.toneMapping=y.toneMapping}function jl(b,y,Y,X,V){y.isScene!==!0&&(y=Bi),Ft.resetTextureUnits();let kt=y.fog,_t=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?y.environment:null,mt=L===null?R.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Be.workingColorSpace,gt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,vt=C.get(X.envMap||_t,gt),wt=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ie=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),St=!!Y.morphAttributes.position,ne=!!Y.morphAttributes.normal,_e=!!Y.morphAttributes.color,ke=Si;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ke=R.toneMapping);let xe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,we=xe!==void 0?xe.length:0,Ct=Gt.get(X),ri=$.state.lights;if(Et===!0&&(Ze===!0||b!==O)){let $e=b===O&&X.id===W;et.setState(X,b,$e)}let de=!1,Jn=!1;X.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==ri.state.version||V.isBatchedMesh&&Ct.batching===!1||!V.isBatchedMesh&&Ct.batching===!0||V.isBatchedMesh&&Ct.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ct.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ct.instancing===!1||!V.isInstancedMesh&&Ct.instancing===!0||V.isSkinnedMesh&&Ct.skinning===!1||!V.isSkinnedMesh&&Ct.skinning===!0||V.isInstancedMesh&&Ct.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ct.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ct.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ct.instancingMorph===!1&&V.morphTexture!==null||Ct.envMap!==vt||X.fog===!0&&Ct.fog!==kt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==et.numPlanes||Ct.numIntersection!==et.numIntersection)||Ct.vertexAlphas!==wt||Ct.vertexTangents!==ie||Ct.morphTargets!==St||Ct.morphNormals!==ne||Ct.morphColors!==_e||Ct.morphTargetsCount!==we||Ct.numLightProbeGrids!==kd($.state.lightProbeGridArray)?de=!0:(Ct.outputColorSpace!==mt||Ct.toneMapping!==ke)&&(Jn=!0):(de=!0,Ct.__version=X.version);let Qe=Ct.currentProgram;(de===!0||Jn===!0)&&(Qe=Jn===!0?Wl(X,y,V,mt,ke):eU(X,y,V),q&&X.isNodeMaterial&&q.onUpdateProgram(X,Qe,Ct));let is=!1,mn=!1,Tn=!1,oe=Qe.getUniforms(),Pe=Ct.uniforms;if(xt.useProgram(Qe.program)&&(is=!0,mn=!0,Tn=!0),X.id!==W&&(W=X.id,mn=!0),is||O!==b){xt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),oe.setValue(F,"projectionMatrix",b.projectionMatrix),oe.setValue(F,"viewMatrix",b.matrixWorldInverse);let ye=oe.map.cameraPosition;ye!==void 0&&ye.setValue(F,ni.setFromMatrixPosition(b.matrixWorld)),fe.logarithmicDepthBuffer&&oe.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&oe.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),O!==b&&(O=b,mn=!0,Tn=!0)}if(Ct.needsLights&&(ri.state.sunShadowMap.length>0&&oe.setValue(F,"sunShadowMap",ri.state.sunShadowMap,Ft),ri.state.directionalShadowMap.length>0&&oe.setValue(F,"directionalShadowMap",ri.state.directionalShadowMap,Ft),ri.state.spotShadowMap.length>0&&oe.setValue(F,"spotShadowMap",ri.state.spotShadowMap,Ft),ri.state.pointShadowMap.length>0&&oe.setValue(F,"pointShadowMap",ri.state.pointShadowMap,Ft)),V.isSkinnedMesh){oe.setOptional(F,V,"bindMatrix"),oe.setOptional(F,V,"bindMatrixInverse");let $e=V.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),oe.setValue(F,"boneTexture",$e.boneTexture,Ft))}V.isBatchedMesh&&(oe.setOptional(F,V,"batchingTexture"),oe.setValue(F,"batchingTexture",V._matricesTexture,Ft),oe.setOptional(F,V,"batchingIdTexture"),oe.setValue(F,"batchingIdTexture",V._indirectTexture,Ft),oe.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&oe.setValue(F,"batchingColorTexture",V._colorsTexture,Ft));let qi=Y.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&it.update(V,Y,Qe),(mn||Ct.receiveShadow!==V.receiveShadow)&&(Ct.receiveShadow=V.receiveShadow,oe.setValue(F,"receiveShadow",V.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&y.environment!==null&&(Pe.envMapIntensity.value=y.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=Sx()),mn){if(oe.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&zl(Pe,Tn),kt&&X.fog===!0&&dt.refreshFogUniforms(Pe,kt),dt.refreshMaterialUniforms(Pe,X,st,at,$.state.transmissionRenderTarget[b.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let $e=I,ye=0;for(let Di of $.state.lightProbeGridArray)Di.texture!==null&&($e.textures[ye]=Di.texture,$e.min[ye]=Di.boundingBox.min,$e.max[ye]=Di.boundingBox.max,$e.resolution[ye]=Di.resolution,ye++);for(let Di in $e)$e[Di].length=ye;Pe.probesSH.value=$e.textures,Pe.probesMin.value=$e.min,Pe.probesMax.value=$e.max,Pe.probesResolution.value=$e.resolution}OB.upload(F,Id(Ct),Pe,Ft)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(OB.upload(F,Id(Ct),Pe,Ft),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&oe.setValue(F,"center",V.center),oe.setValue(F,"modelViewMatrix",V.modelViewMatrix),oe.setValue(F,"normalMatrix",V.normalMatrix),oe.setValue(F,"modelMatrix",V.matrixWorld),X.uniformsGroups!==void 0){let $e=X.uniformsGroups;for(let ye=0,Di=$e.length;ye<Di;ye++){let $d=$e[ye];qt.update($d,Qe),qt.bind($d,Qe)}}return Qe}function zl(b,y){b.ambientLightColor.needsUpdate=y,b.lightProbe.needsUpdate=y,b.sunLights.needsUpdate=y,b.sunLightShadows.needsUpdate=y,b.directionalLights.needsUpdate=y,b.directionalLightShadows.needsUpdate=y,b.pointLights.needsUpdate=y,b.pointLightShadows.needsUpdate=y,b.spotLights.needsUpdate=y,b.spotLightShadows.needsUpdate=y,b.rectAreaLights.needsUpdate=y,b.hemisphereLights.needsUpdate=y}function Hl(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,y,Y){let X=Gt.get(b);X.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Gt.get(b.texture).__webglTexture=y,Gt.get(b.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,y){let Y=Gt.get(b);Y.__webglFramebuffer=y,Y.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(b,y=0,Y=0){L=b,E=y,N=Y;let X=null,V=!1,kt=!1;if(b){let mt=Gt.get(b);if(mt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(F.FRAMEBUFFER,mt.__webglFramebuffer),Q.copy(b.viewport),Ut.copy(b.scissor),bt=b.scissorTest,xt.viewport(Q),xt.scissor(Ut),xt.setScissorTest(bt),W=-1;return}else if(mt.__webglFramebuffer===void 0)Ft.setupRenderTarget(b);else if(mt.__hasExternalTextures)Ft.rebindTextures(b,Gt.get(b.texture).__webglTexture,Gt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let wt=b.depthTexture;if(mt.__boundDepthTexture!==wt){if(wt!==null&&Gt.has(wt)&&(b.width!==wt.image.width||b.height!==wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(b)}}let gt=b.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(kt=!0);let vt=Gt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(vt[y])?X=vt[y][Y]:X=vt[y],V=!0):b.samples>0&&Ft.useMultisampledRTT(b)===!1?X=Gt.get(b).__webglMultisampledFramebuffer:Array.isArray(vt)?X=vt[Y]:X=vt,Q.copy(b.viewport),Ut.copy(b.scissor),bt=b.scissorTest}else Q.copy(ft).multiplyScalar(st).floor(),Ut.copy(yt).multiplyScalar(st).floor(),bt=Nt;if(Y!==0&&(X=v),xt.bindFramebuffer(F.FRAMEBUFFER,X)&&xt.drawBuffers(b,X),xt.viewport(Q),xt.scissor(Ut),xt.setScissorTest(bt),V){let mt=Gt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+y,mt.__webglTexture,Y)}else if(kt){let mt=y;for(let gt=0;gt<b.textures.length;gt++){let vt=Gt.get(b.textures[gt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+gt,vt.__webglTexture,Y,mt)}}else if(b!==null&&Y!==0){let mt=Gt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mt.__webglTexture,Y)}W=-1};function gd(b){let y=Gt.get(b);return(y.__readFormat!==b.format||y.__readType!==b.type)&&(y.__readFormat=b.format,y.__readType=b.type,y.__formatReadable=fe.textureFormatReadable(b.format),y.__typeReadable=fe.textureTypeReadable(b.type)),y}this.readRenderTargetPixels=function(b,y,Y,X,V,kt,_t,mt=0){if(!(b&&b.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Gt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_t!==void 0&&(gt=gt[_t],Array.isArray(gt)&&(gt=gt[0])),gt){xt.bindFramebuffer(F.FRAMEBUFFER,gt);try{let vt=b.textures[mt],wt=vt.format,ie=vt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+mt);let St=gd(vt);if(St.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=b.width-X&&Y>=0&&Y<=b.height-V&&F.readPixels(y,Y,X,V,ct.convert(wt),ct.convert(ie),kt)}finally{let vt=L!==null?Gt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(b,y,Y,X,V,kt,_t,mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Gt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_t!==void 0&&(gt=gt[_t],Array.isArray(gt)&&(gt=gt[0])),gt)if(y>=0&&y<=b.width-X&&Y>=0&&Y<=b.height-V){xt.bindFramebuffer(F.FRAMEBUFFER,gt);let vt=b.textures[mt],wt=vt.format,ie=vt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+mt);let St=gd(vt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ne),F.bufferData(F.PIXEL_PACK_BUFFER,kt.byteLength,F.STREAM_READ),F.readPixels(y,Y,X,V,ct.convert(wt),ct.convert(ie),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let _e=L!==null?Gt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,_e);let ke=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Vc(F,ke,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ne),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,kt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ne),F.deleteSync(ke),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,y=null,Y=0){let X=Math.pow(2,-Y),V=Math.floor(b.image.width*X),kt=Math.floor(b.image.height*X),_t=y!==null?y.x:0,mt=y!==null?y.y:0;Ft.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,_t,mt,V,kt),xt.unbindTexture()},this.copyTextureToTexture=function(b,y,Y=null,X=null,V=0,kt=0){let _t,mt,gt,vt,wt,ie,St,ne,_e,ke=b.isCompressedTexture?b.mipmaps[kt]:b.image;if(Y!==null)_t=Y.max.x-Y.min.x,mt=Y.max.y-Y.min.y,gt=Y.isBox3?Y.max.z-Y.min.z:1,vt=Y.min.x,wt=Y.min.y,ie=Y.isBox3?Y.min.z:0;else{let oe=Math.pow(2,-V);_t=Math.floor(ke.width*oe),mt=Math.floor(ke.height*oe),b.isDataArrayTexture?gt=ke.depth:b.isData3DTexture?gt=Math.floor(ke.depth*oe):gt=1,vt=0,wt=0,ie=0}X!==null?(St=X.x,ne=X.y,_e=X.z):(St=0,ne=0,_e=0);let xe=ct.convert(y.format),we=ct.convert(y.type),Ct;y.isData3DTexture?(Ft.setTexture3D(y,0),Ct=F.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(Ft.setTexture2DArray(y,0),Ct=F.TEXTURE_2D_ARRAY):(Ft.setTexture2D(y,0),Ct=F.TEXTURE_2D),xt.activeTexture(F.TEXTURE0),xt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,y.flipY),xt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),xt.pixelStorei(F.UNPACK_ALIGNMENT,y.unpackAlignment);let ri=xt.getParameter(F.UNPACK_ROW_LENGTH),de=xt.getParameter(F.UNPACK_IMAGE_HEIGHT),Jn=xt.getParameter(F.UNPACK_SKIP_PIXELS),Qe=xt.getParameter(F.UNPACK_SKIP_ROWS),is=xt.getParameter(F.UNPACK_SKIP_IMAGES);xt.pixelStorei(F.UNPACK_ROW_LENGTH,ke.width),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ke.height),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,vt),xt.pixelStorei(F.UNPACK_SKIP_ROWS,wt),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,ie);let mn=b.isDataArrayTexture||b.isData3DTexture,Tn=y.isDataArrayTexture||y.isData3DTexture;if(b.isDepthTexture){let oe=Gt.get(b),Pe=Gt.get(y),qi=Gt.get(oe.__renderTarget),$e=Gt.get(Pe.__renderTarget);xt.bindFramebuffer(F.READ_FRAMEBUFFER,qi.__webglFramebuffer),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let ye=0;ye<gt;ye++)mn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(b).__webglTexture,V,ie+ye),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(y).__webglTexture,kt,_e+ye)),F.blitFramebuffer(vt,wt,vt+_t,wt+mt,St,ne,St+_t,ne+mt,F.DEPTH_BUFFER_BIT,F.NEAREST);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||Gt.has(b)){let oe=Gt.get(b),Pe=Gt.get(y);xt.bindFramebuffer(F.READ_FRAMEBUFFER,K),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let qi=0;qi<gt;qi++)mn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,oe.__webglTexture,V,ie+qi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,oe.__webglTexture,V),Tn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.__webglTexture,kt,_e+qi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pe.__webglTexture,kt),V!==0?F.blitFramebuffer(vt,wt,vt+_t,wt+mt,St,ne,St+_t,ne+mt,F.COLOR_BUFFER_BIT,F.NEAREST):Tn?F.copyTexSubImage3D(Ct,kt,St,ne,_e+qi,vt,wt,_t,mt):F.copyTexSubImage2D(Ct,kt,St,ne,vt,wt,_t,mt);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Tn?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Ct,kt,St,ne,_e,_t,mt,gt,xe,we,ke.data):y.isCompressedArrayTexture?F.compressedTexSubImage3D(Ct,kt,St,ne,_e,_t,mt,gt,xe,ke.data):F.texSubImage3D(Ct,kt,St,ne,_e,_t,mt,gt,xe,we,ke):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,kt,St,ne,_t,mt,xe,we,ke.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,kt,St,ne,ke.width,ke.height,xe,ke.data):F.texSubImage2D(F.TEXTURE_2D,kt,St,ne,_t,mt,xe,we,ke);xt.pixelStorei(F.UNPACK_ROW_LENGTH,ri),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,Jn),xt.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,is),kt===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0&&F.generateMipmap(Ct),xt.unbindTexture()},this.initRenderTarget=function(b){Gt.get(b).__webglFramebuffer===void 0&&Ft.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ft.setTextureCube(b,0):b.isData3DTexture?Ft.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ft.setTexture2DArray(b,0):Ft.setTexture2D(b,0),xt.unbindTexture()},this.resetState=function(){E=0,N=0,L=null,xt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var ue={uT:{value:0},uSuong:{value:new Ht},uSuongN:{value:new Ht},uMat:{value:.01},uNangTroi:{value:new T(-.5,.1,-1).normalize()},uCam:{value:new T},uNguoi:{value:new T},uDau:{value:Array.from({length:6},()=>new ce(0,0,0,0))},uGio:{value:.4},uRim:{value:new Ht},uTuyet:{value:0},uRung:{value:0}},UB=`
uniform vec3 uSuong,uSuongN,uNangTroi,uCam; uniform float uMat;
vec3 suong(vec3 c, vec3 w){ vec3 v=w-uCam; float d=length(v); v/=d; float x=max(d-15.,0.); float f=1.-exp(-pow(x*uMat,1.25)); f=max(f, smoothstep(-2.3,-5.4,w.z)*.46*smoothstep(200.,30.,d)); f=max(f, smoothstep(9.,26.,uCam.y-w.y)*.85*smoothstep(140.,40.,d));
 float s=pow(max(dot(v,uNangTroi),0.),5.); return mix(c, mix(uSuong,uSuongN,s*.85), clamp(f,0.,1.)); }`;function me(B,t={}){return B.onBeforeCompile=e=>{Object.assign(e.uniforms,ue,t.u||{}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTG; uniform float uT,uGio; ${t.vDau||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vThan||""}`).replace("#include <project_vertex>",`vec4 tgw=vec4(transformed,1.);
#ifdef USE_INSTANCING
 tgw=instanceMatrix*tgw;
#endif
 tgw=modelMatrix*tgw; ${t.vTG||""} vTG=tgw.xyz; vec4 mvPosition=viewMatrix*tgw; gl_Position=projectionMatrix*mvPosition;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTG; uniform float uT; uniform vec3 uRim; ${UB} ${t.fDau||""}`).replace("#include <map_fragment>",`#include <map_fragment>
${t.fMau||""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${t.fNham||""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${t.fPhap||""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${t.fSang||""}`).replace("#include <opaque_fragment>",`{ vec3 nW=inverseTransformDirection(normal,viewMatrix); float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.); outgoingLight+=uRim*rm*(.35+.65*saturate(nW.y+.3))*${(t.rim??.6).toFixed(2)}; } ${t.fCuoi||""}
#include <opaque_fragment>
 gl_FragColor.rgb=${t.kS===void 0?"suong(gl_FragColor.rgb,vTG)":`mix(gl_FragColor.rgb,suong(gl_FragColor.rgb,vTG),${t.kS.toFixed(2)})`};`)},B.customProgramCacheKey=()=>t.ten||"chung",B}var Cx="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",oa=(B,t)=>new be({vertexShader:Cx,fragmentShader:B,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),da=class{constructor(t){this.r=t,this.canh=new bn,this.cam=new Yn(-1,1,1,-1,0,1),this.o=new jt(new Ti(2,2)),this.o.frustumCulled=!1,this.canh.add(this.o),this.msaa=4,this.muc=[],this.xuong=oa("varying vec2 v; uniform sampler2D a; uniform vec2 p; uniform float dau; void main(){ vec3 c=texture2D(a,v).rgb*4.; c+=(texture2D(a,v+p*vec2(1,1)).rgb+texture2D(a,v+p*vec2(-1,1)).rgb+texture2D(a,v+p*vec2(1,-1)).rgb+texture2D(a,v+p*vec2(-1,-1)).rgb); c/=8.; if(dau>.5) c=min(c,vec3(14.)); gl_FragColor=vec4(c,1.); }",{a:{value:null},p:{value:new Jt},dau:{value:0}}),this.len=oa("varying vec2 v; uniform sampler2D a,b; uniform vec2 p; uniform float k; void main(){ vec3 c=vec3(0.); for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){ float w=(i==0?2.:1.)*(j==0?2.:1.); c+=texture2D(a,v+p*vec2(i,j)).rgb*w; } gl_FragColor=vec4(mix(texture2D(b,v).rgb,c/16.,k),1.); }",{a:{value:null},b:{value:null},p:{value:new Jt},k:{value:.6}}),this.tia=oa("varying vec2 v; uniform sampler2D a,z; uniform vec2 m; uniform float k; void main(){ vec2 d=(m-v)/28.; vec2 p=v; float w=1.; vec3 c=vec3(0.); float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5); p+=d*j; for(int i=0;i<28;i++){ if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.) c+=min(texture2D(a,p).rgb,vec3(3.))*step(.9999,texture2D(z,p).r)*w; w*=.955; p+=d; } gl_FragColor=vec4(c/28.*k,1.); }",{a:{value:null},z:{value:null},m:{value:new Jt},k:{value:0}}),this.cuoi=oa(`varying vec2 v; uniform sampler2D a,b,mo,tia,z; uniform float sac,moXa,t,gan,xa,phoi,toi,rung,lech; uniform vec3 nang,ha,tia2; uniform vec2 kt;
 float sau(float d){ return gan*xa/(xa-d*(xa-gan)); }
 vec3 aces(vec3 x){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(B*x,0.,1.); }
 void main(){ vec2 q=v-.5; float r2=dot(q,q); vec2 ca=q*r2*lech; vec3 g0=texture2D(a,v).rgb, c=vec3(texture2D(a,v+ca).r,g0.g,texture2D(a,v-ca).b);
 if(sac>0.){ vec3 n1=texture2D(a,v+vec2(kt.x,0.)).rgb,n2=texture2D(a,v-vec2(kt.x,0.)).rgb,n3=texture2D(a,v+vec2(0.,kt.y)).rgb,n4=texture2D(a,v-vec2(0.,kt.y)).rgb; vec3 lo=min(g0,min(min(n1,n2),min(n3,n4))),hi=max(g0,max(max(n1,n2),max(n3,n4))); c=clamp(c+(g0*4.-n1-n2-n3-n4)*sac,lo*.86,hi*1.1); }
 float d=sau(texture2D(z,v).r); float m=smoothstep(34.,120.,d)*.8*moXa; m=max(m,smoothstep(10.5,7.,d)*.9); c=mix(c,texture2D(mo,v).rgb,m);
 c+=texture2D(b,v).rgb*.075; vec3 g=texture2D(tia,v).rgb; c+=g*tia2; c*=phoi; c=aces(c*1.16); c=mix(c,c*c*(3.-2.*c),.32);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.14); c=mix(c,c*nang,smoothstep(.25,.95,l)); c+=ha*(1.-smoothstep(0.,.45,l))*.5; c*=1.-r2*.75*smoothstep(.0,.5,r2+.12); c*=1.-toi;
 c=pow(clamp(c,0.,1.),vec3(1./2.2)); c+=(fract(sin(dot(gl_FragCoord.xy+fract(t)*91.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; gl_FragColor=vec4(c,1.); }`,{a:{value:null},b:{value:null},mo:{value:null},tia:{value:null},z:{value:null},t:{value:0},gan:{value:1},xa:{value:1},phoi:{value:1},toi:{value:0},rung:{value:0},lech:{value:.006},moXa:{value:1},nang:{value:new Ht(1,1,1)},ha:{value:new Ht(0,0,0)},tia2:{value:new Ht(1,1,1)},kt:{value:new Jt},sac:{value:0}})}co(t,e){this.chinh?.dispose(),this.muc.forEach(s=>s.forEach(r=>r.dispose())),this.tt?.dispose();let i={type:fi,depthBuffer:!1};this.chinh=new We(t,e,{type:fi,samples:this.msaa,depthTexture:new Ji(t,e,$i)}),this.muc=[];let n=t,U=e;for(let s=0;s<6;s++)n=Math.max(2,n>>1),U=Math.max(2,U>>1),this.muc.push([new We(n,U,i),new We(n,U,i)]);this.tt=new We(Math.max(2,t>>2),Math.max(2,e>>2),i)}net(t){let e=this.cuoi.uniforms;e.kt.value.set(1/this.chinh.width,1/this.chinh.height),e.sac.value=t?.2:.12,e.lech.value=t?.002:.006}qua(t,e){this.o.material=t,this.r.setRenderTarget(e),this.r.render(this.canh,this.cam)}ve(t,e,i){let n=this.r,U=this.muc;n.setRenderTarget(this.chinh),n.render(t,e);let s=this.chinh.texture,r=this.xuong.uniforms,a=this.len.uniforms;U.forEach(([d],p)=>{r.a.value=s,r.p.value.set(1/d.width,1/d.height).multiplyScalar(.5),r.dau.value=p===0?1:0,this.qua(this.xuong,d),s=d.texture});let o=U[5][0].texture;for(let d=4;d>=0;d--)a.a.value=o,a.b.value=U[d][0].texture,a.p.value.set(1/U[d+1][0].width,1/U[d+1][0].height),a.k.value=.68,this.qua(this.len,U[d][1]),o=U[d][1].texture;let h=this.tia.uniforms;h.a.value=U[1][0].texture,h.z.value=this.chinh.depthTexture,h.m.value.copy(i.vt),h.k.value=i.k,this.qua(this.tia,this.tt);let c=this.cuoi.uniforms;c.a.value=this.chinh.texture,c.b.value=o,c.mo.value=U[1][0].texture,c.tia.value=this.tt.texture,c.z.value=this.chinh.depthTexture,c.gan.value=e.near,c.xa.value=e.far,c.t.value=ue.uT.value,this.qua(this.cuoi,null)}};function Gh(B=256){let t=(r,a)=>{let o=Array.from({length:r*r},(h,c)=>{let d=Math.sin(c*127.1+a*311.7)*43758.5453;return d-Math.floor(d)});return(h,c)=>{h*=r,c*=r;let d=Math.floor(h),p=Math.floor(c),u=h-d,x=c-p;u=u*u*(3-2*u),x=x*x*(3-2*x);let l=(A,f)=>o[(d+A)%r+(p+f)%r*r];return(l(0,0)*(1-u)+l(1,0)*u)*(1-x)+(l(0,1)*(1-u)+l(1,1)*u)*x}},e=[4,8,16,32,64].map((r,a)=>[t(r,a+1),.5**a]),i=t(128,9),n=new Float32Array(B*B),U=new Uint8Array(B*B*4);for(let r=0;r<B;r++)for(let a=0;a<B;a++){let o=0,h=0;for(let[c,d]of e)o+=c(a/B,r/B)*d,h+=d;n[a+r*B]=o/h}for(let r=0;r<B;r++)for(let a=0;a<B;a++){let o=(a+r*B)*4,h=n[(a+1)%B+r*B]-n[(a+B-1)%B+r*B],c=n[a+(r+1)%B*B]-n[a+(r+B-1)%B*B];U[o]=128+h*900,U[o+1]=128+c*900,U[o+2]=Math.max(0,Math.min(255,(n[a+r*B]-.2)/.6*255)),U[o+3]=i(a/B,r/B)*255}let s=new Mn(U,B,B);return s.wrapS=s.wrapT=KB,s.magFilter=Ve,s.minFilter=Fi,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var Mt=B=>new Ht(B),Gn=(B,t,e)=>new T(B,t,e).normalize(),Nh=[{tren:Mt("#3f86c9"),giua:Mt("#a9cfe0"),duoi:Mt("#ffe2ad"),mt:Mt("#fff0c4"),tia:.62,dMT:Gn(-.62,.17,-1),suong:Mt("#c3d5de"),suongN:Mt("#ffdca0"),mat:.0105,den:Mt("#ffe0b0"),kDen:4.4,dDen:Gn(-.6,.66,.42),hT:Mt("#9fc6f0"),hD:Mt("#a5794e"),kH:.95,sao:0,may:Mt("#fff4e2"),mayT:Mt("#9fb6d4"),rim:Mt("#ffd9a0"),phoi:.98,nang:Mt("#fff6e6"),ha:Mt("#0b1420"),xa:Mt("#7f9fc0")},{tren:Mt("#4a3c86"),giua:Mt("#c8688f"),duoi:Mt("#ffae62"),mt:Mt("#ffcf87"),tia:.8,dMT:Gn(.5,.075,-1),suong:Mt("#b0789d"),suongN:Mt("#ffa964"),mat:.013,den:Mt("#ffb070"),kDen:4.3,dDen:Gn(.66,.52,.42),hT:Mt("#a57fd0"),hD:Mt("#8a4a50"),kH:.95,sao:.12,may:Mt("#ffc7a6"),mayT:Mt("#7b5f9f"),rim:Mt("#ff9f6e"),phoi:.98,nang:Mt("#ffeedd"),ha:Mt("#170c22"),xa:Mt("#7c5a92")},{tren:Mt("#071736"),giua:Mt("#1c4676"),duoi:Mt("#5f9cc0"),mt:Mt("#dcecff"),tia:.3,dMT:Gn(-.36,.34,-1),suong:Mt("#2f6088"),suongN:Mt("#8fc0dd"),mat:.013,den:Mt("#bcd8ff"),kDen:3.4,dDen:Gn(-.55,.7,.42),hT:Mt("#5f95d2"),hD:Mt("#2c3f66"),kH:1.15,sao:1,may:Mt("#93b9d8"),mayT:Mt("#1d3a63"),rim:Mt("#9fd4ff"),phoi:1.12,nang:Mt("#eaf4ff"),ha:Mt("#06101f"),xa:Mt("#234a72")},{tren:Mt("#4c7fd0"),giua:Mt("#f0b3c0"),duoi:Mt("#ffe9b8"),mt:Mt("#fff3cf"),tia:.75,dMT:Gn(.42,.13,-1),suong:Mt("#e6c3c9"),suongN:Mt("#ffe3ad"),mat:.0095,den:Mt("#ffe2b8"),kDen:3.7,dDen:Gn(.72,.6,.3),hT:Mt("#a9bff5"),hD:Mt("#c08a86"),kH:.8,sao:.06,may:Mt("#fff1e6"),mayT:Mt("#c79bb8"),rim:Mt("#ffdcb4"),phoi:.94,nang:Mt("#fff7ea"),ha:Mt("#140f20"),xa:Mt("#a98fb8")}];function Kx(B,t){let e=0,i=0;B<40?e=0:B<60?(e=0,i=(B-40)/20):B<94?e=1:B<112?(e=1,i=(B-94)/18):B<146?e=2:B<164?(e=2,i=(B-146)/18):e=3,i=i*i*(3-2*i);let n=Nh[e],U=Nh[Math.min(3,e+1)];for(let s in n){let r=n[s];typeof r=="number"?t[s]=r+(U[s]-r)*i:(t[s]||(t[s]=r.clone()),t[s].copy(r).lerp(U[s],i),r.isVector3&&t[s].normalize())}return t.chang=e+i,t}var Bd="float bm(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(bm(i),bm(i+vec2(1,0)),f.x),mix(bm(i+vec2(0,1)),bm(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ float a=0.,w=.5; for(int i=0;i<5;i++){ a+=nh(p)*w; p=p*2.03+17.1; w*=.5; } return a; }",PU=class{constructor(t){this.t={};let e=this.u={tren:{value:Mt("#000")},giua:{value:Mt("#000")},duoi:{value:Mt("#000")},mt:{value:Mt("#000")},may:{value:Mt("#000")},mayT:{value:Mt("#000")},xa:{value:Mt("#000")},sao:{value:0},dMT:{value:new T},cy:{value:0},...ue};this.vom=new jt(new ui(900,48,32),new be({side:ve,depthWrite:!1,toneMapped:!1,uniforms:e,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`varying vec3 d; uniform vec3 tren,giua,duoi,mt,may,mayT,dMT; uniform vec3 uSuong; uniform float sao,uT; ${Bd}
 void main(){ vec3 n=normalize(d); float h=n.y; vec3 k=mix(duoi,giua,smoothstep(-.02,.2,h)); k=mix(k,tren,smoothstep(.14,.75,h)); k=mix(k,mix(uSuong,may,.35),smoothstep(0.,-.12,h)); float s=max(dot(n,dMT),0.); k+=mt*(pow(s,9.)*.28+pow(s,60.)*.42); float dia=smoothstep(.99905,.99935,s); k=mix(k,mt*7.,dia);
 if(sao>.01){ vec2 q=vec2(atan(n.x,-n.z),n.y)*62.; vec2 i=floor(q); float r=bm(i); vec2 f=fract(q)-.5-(vec2(bm(i+3.),bm(i+7.))-.5)*.7; float st=smoothstep(.09,.0,length(f))*step(.86,r)*(.5+.5*sin(uT*2.+r*90.)); k+=vec3(.9,.95,1.)*st*sao*smoothstep(.02,.35,h)*(.6+r*2.); vec2 g=vec2(n.x*2.2-n.y*1.3,n.y*2.+n.x); float nn=fb(g*3.); k+=vec3(.25,.36,.62)*sao*exp(-pow((g.y-.9-nn*.4)*2.6,2.))*nn*.55;
  float a=exp(-pow((h-.36-.09*sin(n.x*5.+uT*.12))*7.,2.)); float b=.5+.5*sin(n.x*42.+fb(vec2(n.x*7.,uT*.14))*9.); k+=mix(vec3(.12,.9,.62),vec3(.35,.4,1.),smoothstep(.3,.5,h))*a*(.35+.65*b)*sao*.34*step(.5,sao); }
 float hh=max(h,.012); vec2 p=n.xz/(hh+.16)*1.15; p.x+=uT*.006; float f=fb(p*1.5+vec2(0.,uT*.002)); float m=smoothstep(.47,.74,f)*smoothstep(.015,.14,h); float f2=fb(p*1.5+dMT.xz*.18+vec2(0.,uT*.002)); float ls=clamp(.55+(f-f2)*3.2,0.,1.); vec3 mc=mix(mayT,may,ls)+mt*pow(s,14.)*.7; k=mix(k,mc,m*.86); gl_FragColor=vec4(k,1.); }`})),this.vom.renderOrder=-10,this.vom.frustumCulled=!1,t.add(this.vom);let i=new Ti(1,1,200,110);i.rotateX(-Math.PI/2),i.translate(0,0,-.5),this.bien=new jt(i,new be({toneMapped:!1,uniforms:e,transparent:!0,vertexShader:`varying vec3 w; varying float cao; varying vec3 nn; uniform float uT,cy; ${Bd} float ca(vec2 p){ p+=vec2(uT*.35,0.); float a=nh(p*.028)*.55+nh(p*.066+9.)*.28+nh(p*.15+4.)*.13+nh(p*.36)*.05; a=pow(a,1.5); return a*24.; }
 void main(){ vec2 p=vec2(position.x*(260.+(-position.z)*1500.), position.z*position.z*-760.-26.); vec2 q=p+vec2(cameraPosition.x*.6,0.); float h=ca(q), e=1.6+(-p.y)*.012; cao=h/16.; nn=normalize(vec3(h-ca(q+vec2(e,0.)),e*1.0,h-ca(q+vec2(0.,e)))); w=vec3(p.x+cameraPosition.x,cy+h,p.y+max(0.,cameraPosition.z-20.)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`varying vec3 w; varying float cao; varying vec3 nn; uniform vec3 may,mayT,mt,dMT; ${UB} void main(){ vec3 n=normalize(nn); vec3 l=normalize(dMT+vec3(0.,.25,0.)); float a=dot(n,l)*.5+.5; float s=pow(max(dot(normalize(w-uCam),dMT),0.),8.); vec3 k=mix(mayT,may,smoothstep(.3,.95,a)*.75+cao*.4)+mt*s*(.25+cao*.7); float d=length(w-uCam); float f=1.-exp(-pow(d*.0028,1.5)); k=mix(k,mix(uSuong,uSuongN,.35+s*.6),f*.92); gl_FragColor=vec4(k,smoothstep(43.,65.,uCam.z-w.z)); }`})),this.bien.frustumCulled=!1,this.bien.renderOrder=-4,t.add(this.bien),this.nui=[],[[-190,38,.55,3],[-330,66,.72,11],[-560,105,.86,23]].forEach(([n,U,s,r],a)=>{let c=[],d=[],p=[];for(let l=0;l<=220;l++){let A=(l/220-.5)*1500,f=0,M=1,I=.007+a*.001;for(let Z=0;Z<5;Z++){let $=A*I+r*(Z+1)*3.1,m=Math.floor($),k=$-m,_=q=>{let v=Math.sin(q*91.7+Z*13.1+r)*43758.5;return v-Math.floor(v)},R=k*k*(3-2*k),S=_(m)*(1-R)+_(m+1)*R;f+=M*(1-Math.abs(S*2-1)),M*=.5,I*=2.05}f=Math.max(4,(f-.55)*U),c.push(A,f,0,A,-500,0),p.push(f/U,0),l<220&&d.push(l*2,l*2+1,l*2+2,l*2+2,l*2+1,l*2+3)}let u=new re;u.setAttribute("position",new Pt(c,3)),u.setAttribute("h",new Pt(p,1)),u.setIndex(d);let x=new jt(u,new be({toneMapped:!1,uniforms:{...e,mo:{value:s},cao:{value:U}},vertexShader:"varying vec3 w; attribute float h; varying float hh; void main(){ hh=h; w=position; vec4 q=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 w; varying float hh; uniform vec3 xa,duoi,giua,may; uniform float mo,cao; ${Bd} void main(){ float r=fb(vec2(w.x*.035+w.y*.03,w.y*.05)); float r2=fb(vec2(w.x*.035+w.y*.03+.25,w.y*.05+.1)); float s=clamp(.5+(r-r2)*3.,0.,1.); vec3 k=xa*(.62+.5*s); float t=smoothstep(cao*.52,cao*.72,w.y+(r-.5)*cao*.5); k=mix(k,mix(xa*1.15,may,.35+.6*s),t*.9); k=mix(k,mix(giua,duoi,.55),mo*.72+(1.-smoothstep(-20.,cao*.45,w.y))*.28); gl_FragColor=vec4(k,1.); }`}));x.position.set(0,0,n),x.frustumCulled=!1,x.renderOrder=-6-a,t.add(x),this.nui.push([x,n])})}mot(t,e,i){let n=Kx(e,this.t),U=this.u;for(let r of["tren","giua","duoi","mt","may","mayT","xa"])U[r].value.copy(n[r]);U.sao.value=n.sao,U.dMT.value.copy(n.dMT),ue.uNangTroi.value.copy(n.dMT),ue.uSuong.value.copy(n.suong),ue.uSuongN.value.copy(n.suongN),ue.uMat.value=n.mat,ue.uRim.value.copy(n.rim);let s=t.position.y-17-Math.min(26,e*.17);U.cy.value=s;for(let[r,a]of this.nui)r.position.y=s+8+a/-560*6-e*.12,r.position.x=t.position.x*.9;return n}};var Eh=B=>()=>(B=B*16807%2147483647)/2147483647;async function yh(B){return new Response(new Blob([B]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}function qx(B){return me(new he({roughness:.92,metalness:0}),{ten:"da",rim:.75,u:{van:{value:B}},vDau:"attribute vec2 aDa; attribute vec4 aVl; attribute vec2 aVk; varying float vAo,vDo,vLoi,vPhong; varying vec4 vVl; varying vec3 vNg; uniform vec4 uDau[6]; uniform float uRung;",vThan:`vAo=aDa.x; vVl=aVl; vDo=aVk.x; vLoi=aVk.y; vNg=normal;
 vPhong=0.; vec3 pw=(modelMatrix*vec4(position,1.)).xyz; for(int i=0;i<6;i++){ vec4 d=uDau[i]; if(d.z<=0.) continue; float r=length(vec3(pw.xy-d.xy,pw.z*.7)); float k=exp(-r*r*1.1)*d.z; vPhong=max(vPhong,k); } float mach=vDo*(.5+.5*sin(uT*3.2)); transformed+=normal*(vPhong*(.2+.07*sin(uT*46.)*smoothstep(.45,1.,vPhong))+mach*.06);`,fDau:`varying float vAo,vDo,vLoi,vPhong; varying vec4 vVl; varying vec3 vNg; uniform sampler2D van; uniform float uTuyet; vec4 g_a,g_b,g_c,g_vl; vec3 g_n; float g_tuyet,g_co;
 vec4 ba(sampler2D t, vec3 p, vec3 n, float s){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; return texture2D(t,p.zy*s)*w.x+texture2D(t,p.xz*s)*w.y+texture2D(t,p.xy*s)*w.z; }`,fMau:`vec3 n0=normalize(vNg); g_a=ba(van,vTG,n0,.075); g_b=ba(van,vTG+3.,n0,.31); g_c=ba(van,mat3(.80,.60,0.,-.60,.80,0.,.28,.0,.96)*(vTG+vec3(g_b.b,g_b.r,g_b.g)*.55),n0,.83); g_n=vec3(g_b.rg-.5,0.)*1.1+vec3(g_a.rg-.5,0.)*.8; float y=vTG.y; g_vl=smoothstep(.34,.66,vVl+(vec4(g_b.b,g_b.r,g_b.g,g_b.b)-.5)*.55); g_n+=vec3(g_c.rg-.5,0.)*1.15*(1.-max(max(g_vl.y*.7,g_vl.z),max(vDo,vLoi)));
 float lop=texture2D(van,vec2(vTG.x*.006+vTG.z*.01,y*.055+g_a.b*.09)).b; vec3 d1=vec3(.62,.37,.19),d2=vec3(.47,.26,.135),d3=vec3(.78,.53,.31); vec3 da=mix(d2,d1,smoothstep(.3,.62,lop)); da=mix(da,d3,smoothstep(.62,.86,lop)*.8); da*=.72+.55*g_a.b; da*=.88+.24*g_b.b; da*=.93+.14*g_c.b; da*=.9+.2*g_c.a; da*=1.+clamp((g_c.g-g_c.r)*.55,-.16,.16); float toa=smoothstep(35.,75.,y); da=mix(da,da*vec3(.95,.76,.78),toa); da=mix(da,mix(vec3(dot(da,vec3(.33))),da,.5)*vec3(.78,.9,1.12),smoothstep(94.,116.,y)*(1.-smoothstep(150.,170.,y)*.6));
 vec3 den=mix(vec3(.045,.05,.068),vec3(.105,.115,.15),g_a.b)*(.75+.5*g_b.b); den=mix(den,vec3(.15,.13,.24),.22*smoothstep(.5,.9,lop)); vec3 bang=mix(vec3(.36,.66,.83),vec3(.75,.92,.98),smoothstep(.25,.8,g_a.b*.6+g_b.b*.4));
 float vach=texture2D(van,vec2(vTG.x*.32+vTG.z*.2,y*.012)).b; vec3 men=mix(vec3(.84,.80,.71),vec3(.91,.89,.84),smoothstep(.3,.7,vach)); men=mix(men,vec3(.86,.68,.36),smoothstep(.66,.95,g_a.b)*.3); men=mix(men,vec3(.8,.62,.35),(1.-smoothstep(156.,164.,y))*.5); vec3 sau=mix(vec3(.10,.045,.022),vec3(.34,.17,.06),smoothstep(.3,.75,g_b.b*.35+g_a.b*.25+texture2D(van,vTG.xy*.021+.3).b*.4));
 vec3 kc=da; kc=mix(kc,den,g_vl.x); kc=mix(kc,bang,g_vl.y); kc=mix(kc,men,g_vl.z); kc=mix(kc,sau,g_vl.w); vec3 thit=mix(vec3(.62,.12,.11),vec3(.86,.29,.25),g_a.b); kc=mix(kc,thit,max(vDo,vLoi));
 float mem=1.-max(max(g_vl.x,g_vl.y),max(max(g_vl.z,g_vl.w),max(vDo,vLoi))); g_co=smoothstep(.52,.8,n0.y+(g_b.b-.5)*.5)*mem*(1.-smoothstep(92.,106.,y)); vec3 co=mix(vec3(.13,.24,.045),vec3(.36,.47,.10),g_b.b); co=mix(co,co*vec3(1.05,.82,.6),toa*.7); kc=mix(kc,co,g_co); float reu=smoothstep(.55,.8,g_a.b)*smoothstep(-.2,.6,n0.y)*mem*(1.-smoothstep(90.,110.,y)); kc=mix(kc,vec3(.23,.29,.09),reu*.55);
 g_tuyet=smoothstep(.36,.62,n0.y+(g_b.b-.5)*.45)*(1.-max(g_vl.z,max(g_vl.w,max(vDo,vLoi))))*smoothstep(98.,110.,y)*(1.-smoothstep(150.,158.,y))*smoothstep(.3,.6,vAo); kc=mix(kc,vec3(.86,.93,1.),g_tuyet);
 kc*=1.-.4*smoothstep(-1.5,-3.1,vTG.z)*smoothstep(.15,.7,n0.z)*(1.-max(g_vl.z,g_vl.w)); float ps=smoothstep(.02,.75,vPhong+(g_b.b-.5)*.25*step(.02,vPhong)); kc=mix(kc,mix(vec3(.75,.16,.12),vec3(.95,.09,.07),ps),ps*.9); float kh=mix(.42,1.,smoothstep(.2,.95,vAo)); kc*=mix(vec3(kh)*mix(vec3(1.05,.8,.72),vec3(1.),kh),vec3(1.),.12); diffuseColor.rgb=kc;`,fNham:"roughnessFactor=mix(.92,.34+g_b.b*.3,g_vl.x); roughnessFactor=mix(roughnessFactor,.14+g_b.b*.2,g_vl.y); roughnessFactor=mix(roughnessFactor,.2+g_a.b*.22,g_vl.z); roughnessFactor=mix(roughnessFactor,.32,g_vl.w); roughnessFactor=mix(roughnessFactor,.3,max(vDo,vLoi)); roughnessFactor=mix(roughnessFactor,.75,g_tuyet); roughnessFactor=mix(roughnessFactor,.45,smoothstep(.1,.8,vPhong));",fPhap:"float pm=mix(1.,.35,max(g_vl.z,g_tuyet)); normal=normalize(normal+(viewMatrix*vec4(g_n.x,g_n.y,g_n.x*.6,0.)).xyz*pm);",fSang:"totalEmissiveRadiance+=vec3(1.,.12,.05)*pow(max(vPhong,0.),1.6)*(.75+.35*sin(uT*30.))*1.25; totalEmissiveRadiance+=vec3(.8,.1,.06)*vDo*(.12+.14*(.5+.5*sin(uT*3.2))); totalEmissiveRadiance+=g_vl.y*vec3(.05,.2,.32)*.55*(1.-g_tuyet); totalEmissiveRadiance+=g_vl.z*vec3(.05,.035,.03); totalEmissiveRadiance+=g_vl.w*vec3(.35,.13,.02)*smoothstep(.7,.95,g_b.b)*.5;",fCuoi:"outgoingLight*=mix(.5,1.,smoothstep(.0,.75,vAo));"})}var ca=class{constructor(t,e,i,n){this.canh=t,this.man=n;let U=new DataView(e),s=8,r=U.getUint32(0,!0),a=U.getFloat32(4,!0);this.vl=qx(i),this.manh=[];let o=[];for(let h=0;h<r;h++){let c=U.getFloat32(s,!0),d=U.getFloat32(s+4,!0),p=U.getFloat32(s+8,!0),u=U.getUint32(s+12,!0),x=U.getUint32(s+16,!0);s+=20;let l=new Xn(new Uint16Array(e,s,u*6),6),A=new Xn(new Int8Array(e,s,u*12),12),f=new Xn(new Uint8Array(e,s,u*12),12),M=new Float32Array(u*3),I=new Int8Array(u*4),Z=new Float32Array(u*2),$=new Float32Array(u);for(let R=0;R<u;R++){M[R*3]=(l.array[R*6]/800-2)*a,M[R*3+1]=(l.array[R*6+1]/800-2)*a,M[R*3+2]=(l.array[R*6+2]/800-2)*a,I[R*4]=A.array[R*12+8],I[R*4+1]=A.array[R*12+9],I[R*4+2]=A.array[R*12+10],Z[R*2]=f.array[R*12+6]/255,Z[R*2+1]=f.array[R*12+7],$[R]=f.array[R*12+11];let S=I[R*4+1]/127,q=Z[R*2+1];S>.8&&q===Lt&&$[R]===0&&o.push([M[R*3]+c,M[R*3+1]+d,M[R*3+2]+p,Z[R*2]])}s+=u*12;let m=new Uint16Array(e.slice(s,s+x*2));s+=x*2,s+=(4-x*2%4)%4;let k=new re;k.setAttribute("position",new Yt(M,3)),k.setAttribute("normal",new Yt(I,4,!0)),k.setAttribute("aDa",new Yt(Z,2));{let R=new Float32Array(u*6),S=new Uint16Array(u);for(let E=0;E<u;E++){let N=Z[E*2+1],L=N===li?0:N===Je?1:N===Mi?2:N===Xe?3:N===zi?4:-1;L>=0&&(R[E*6+L]=1),$[E]===1&&(R[E*6+5]=1)}for(let E=0;E<x;E+=3)S[m[E]]+=2,S[m[E+1]]+=2,S[m[E+2]]+=2;for(let E=0;E<2;E++){let N=new Float32Array(u*6);for(let L=0;L<x;L+=3){let W=m[L]*6,O=m[L+1]*6,Q=m[L+2]*6;for(let Ut=0;Ut<6;Ut++){let bt=R[W+Ut],j=R[O+Ut],H=R[Q+Ut];N[W+Ut]+=j+H,N[O+Ut]+=bt+H,N[Q+Ut]+=bt+j}}for(let L=0;L<u;L++)for(let W=0;W<6;W++)N[L*6+W]=R[L*6+W]*.35+(S[L]?N[L*6+W]/S[L]:R[L*6+W])*.65;R=N}let q=new Float32Array(u*4),v=new Float32Array(u*4);for(let E=0;E<u;E++)v[E*4]=I[E*4]/127,v[E*4+1]=I[E*4+1]/127,v[E*4+2]=I[E*4+2]/127,v[E*4+3]=Z[E*2];for(let E=0;E<x;E+=3){let N=m[E]*4,L=m[E+1]*4,W=m[E+2]*4;for(let O=0;O<4;O++)q[N+O]+=v[L+O]+v[W+O],q[L+O]+=v[N+O]+v[W+O],q[W+O]+=v[N+O]+v[L+O]}for(let E=0;E<u;E++){let N=E*4,L=Math.hypot(q[N],q[N+1],q[N+2])||1,W=(v[N]*q[N]+v[N+1]*q[N+1]+v[N+2]*q[N+2])/L,O=S[E]?q[N+3]/S[E]:v[N+3];if(W<.45)for(let Q=0;Q<3;Q++)I[N+Q]=q[N+Q]/L*127;Math.abs(O-v[N+3])>.22&&(Z[E*2]=O)}let K=new Uint8Array(u*4),z=new Uint8Array(u*2);for(let E=0;E<u;E++){for(let N=0;N<4;N++)K[E*4+N]=R[E*6+N]*255;z[E*2]=R[E*6+4]*255,z[E*2+1]=R[E*6+5]*255}k.setAttribute("aVl",new Yt(K,4,!0)),k.setAttribute("aVk",new Yt(z,2,!0))}k.setIndex(new Yt(m,1)),k.computeBoundingSphere(),k.computeBoundingBox();let _=new jt(k,this.vl);_.position.set(c,d,p),_.castShadow=_.receiveShadow=!0,_.matrixAutoUpdate=!1,_.updateMatrix(),t.add(_),this.manh.push(_)}this.trong(o,i)}trong(t,e){let i=Eh(77),n=this.man.dh,s=(($,m,k)=>{let _=[],R=[],S=[];for(let v=0;v<$;v++){let K=i()*6.28,z=i()*.17,E=Math.cos(K)*z,N=Math.sin(K)*z,L=i()*6.28,W=m*(.55+i()*.6),O=.35+i()*.5,Q=Math.cos(L),Ut=Math.sin(L),bt=k*(.7+i()*.5),j=E,H=0,Bt=N,at=bt;for(let st=1;st<=3;st++){let It=st/3,zt=E+Q*O*W*It*It*.7,ft=N+Ut*O*W*It*It*.7,yt=W*It*(1-O*.22*It),Nt=bt*(1-It*It);_.push(j-Ut*at,H,Bt+Q*at,j+Ut*at,H,Bt-Q*at,zt-Ut*Nt,yt,ft+Q*Nt,zt-Ut*Nt,yt,ft+Q*Nt,j+Ut*at,H,Bt-Q*at,zt+Ut*Nt,yt,ft-Q*Nt);let Kt=(st-1)/3;S.push(Kt,Kt,It,It,Kt,It);for(let ee=0;ee<6;ee++)R.push(Q*.35,1,Ut*.35+.35);j=zt,H=yt,Bt=ft,at=Nt}}let q=new re;return q.setAttribute("position",new Pt(_,3)),q.setAttribute("normal",new Pt(R,3)),q.setAttribute("aT",new Pt(S,1)),q})(9,.5,.022),r=me(new he({side:Ce,roughness:.75}),{ten:"co",rim:.5,vDau:"attribute float aT; varying float vCao; varying vec3 vGoc; uniform vec3 uNguoi;",vTG:"vCao=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGoc=g0; float gi=sin(uT*1.7+g0.x*.5+g0.z*.4)*.5+sin(uT*3.9+g0.x*1.3)*.25; tgw.x+=(gi*.16*uGio+.05)*aT*aT; vec3 dn=g0-uNguoi; float dd=length(dn); if(dd<1.1) tgw.xyz+=normalize(dn+vec3(.001))*vec3(1.,.0,1.)*(1.1-dd)*.45*aT-vec3(0.,(1.1-dd)*.22*aT,0.);",fDau:"varying float vCao; varying vec3 vGoc; uniform sampler2D van;",u:{van:{value:e}},fMau:"float q=texture2D(van,vGoc.xz*.09+vGoc.y*.03).b; vec3 k1=mix(vec3(.06,.13,.02),vec3(.12,.17,.03),q), k2=mix(vec3(.30,.47,.09),vec3(.58,.60,.16),q); vec3 kk=mix(k1,k2,vCao); kk=mix(kk,kk*vec3(1.12,.78,.55),smoothstep(35.,75.,vGoc.y)*.75); kk=mix(kk,vec3(.72,.83,.9)*(.45+.55*vCao),smoothstep(96.,106.,vGoc.y)); diffuseColor.rgb=kk;",fCuoi:"outgoingLight*=mix(.55,1.,vCao);"}),a=new Qt,o=new ti,h=new hi,c=new T,d=new T,p=new Map;this.dai=[];let u=[];for(let[$,m,k,_]of t){if(m>104||_<.25)continue;let R=i();if((R<.0045&&k<-1.8&&k>-8.5&&m<100||R<.002&&k<-2.2&&m>=100)&&u.push([$,m,k]),k<-7.5||i()>(k>-2?.5:.3))continue;let S=Math.floor(m/12);p.has(S)||p.set(S,[]),p.get(S).push([$,m,k])}for(let[$,m]of p){let k=new dn(s,r,m.length);m.forEach(([_,R,S],q)=>{d.set(_+(i()-.5)*.25,R-.05,S+(i()-.5)*.25),o.setFromEuler(h.set(0,i()*6.28,0));let v=(.5+i()*.75)*(S>.3?.62:1);c.set(v,v*(.8+i()*.5),v),k.setMatrixAt(q,a.compose(d,o,c))}),k.receiveShadow=!0,k.computeBoundingSphere(),k.userData.tong=m.length,this.canh.add(k),this.dai.push([k,$*12])}let x=$=>{let m=Eh($),k=[],_=[],R=[],S=(E,N,L,W,O,Q,Ut,bt,j)=>{k.push(...E,...N,...L),R.push(...W,...O,...Q);for(let H=0;H<3;H++)_.push(Ut,bt,j)},q=[.16,.085,.045],v=(m()-.5)*.3;for(let E=0;E<7;E++){let N=E/7*6.283,L=(E+1)/7*6.283,W=.09;S([Math.cos(N)*W,-.3,Math.sin(N)*W],[v,3.6,0],[Math.cos(L)*W,-.3,Math.sin(L)*W],q,q,q,Math.cos(N+.4),.2,Math.sin(N+.4))}let K=8;for(let E=0;E<K;E++){let N=E/(K-1),L=.75+N*2.75,W=(1.25*(1-N)+.16)*(.9+m()*.25),O=11-Math.floor(N*4),Q=v*L/3.6;for(let Ut=0;Ut<O;Ut++){let bt=(Ut+m()*.5)/O*6.283+E,j=W*(.8+m()*.35),H=.34*(1-N*.5)+.05,Bt=Math.cos(bt),at=Math.sin(bt),st=[Q,L+.16,0],It=[Q+Bt*j*.55-at*H,L-j*.1-.03,at*j*.55+Bt*H],zt=[Q+Bt*j*.55+at*H,L-j*.1-.03,at*j*.55-Bt*H],ft=[Q+Bt*j,L-j*.34-.1,at*j],yt=[Q+Bt*j*.6,L-j*.02+.05,at*j*.6],Nt=[.05,.12,.06],Kt=[.09,.2,.08],ee=[.2,.34,.11],Et=[Bt*.6,.75,at*.6];S(st,It,yt,Nt,Kt,Kt,Et[0]-at*.35,Et[1],Et[2]+Bt*.35),S(st,yt,zt,Nt,Kt,Kt,Et[0]+at*.35,Et[1],Et[2]-Bt*.35),S(It,ft,yt,Kt,ee,Kt,Et[0]-at*.35,Et[1],Et[2]+Bt*.35),S(yt,ft,zt,Kt,ee,Kt,Et[0]+at*.35,Et[1],Et[2]-Bt*.35)}}let z=new re;return z.setAttribute("position",new Pt(k,3)),z.setAttribute("normal",new Pt(_,3)),z.setAttribute("color",new Pt(R,3)),z},l=me(new he({vertexColors:!0,side:Ce,roughness:.85}),{ten:"thong",rim:.45,vDau:"varying float vNy; varying float vGy;",vTG:"vNy=normal.y; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGy=g0.y; float gi=sin(uT*1.1+g0.x*.3)*.6+sin(uT*2.7+g0.x+position.y)*.3; tgw.x+=gi*.022*uGio*position.y*position.y;",fDau:"varying float vNy; varying float vGy;",fMau:"diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.5,.85,.6),smoothstep(35.,75.,vGy)*.6); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.92,1.),smoothstep(96.,108.,vGy)*smoothstep(.55,.8,vNy)*step(.1,diffuseColor.g)*.85);"}),A=[];for(let $ of u)A.every(m=>Math.hypot(m[0]-$[0],m[1]-$[1],m[2]-$[2])>1.7)&&n.d($[0],$[1]+2.6)>.6&&A.push($);this.thong=[],[3,8,19].forEach(($,m)=>{let k=A.filter((R,S)=>S%3===m),_=new dn(x($),l,k.length);k.forEach(([R,S,q],v)=>{d.set(R,S-.1,q),o.setFromEuler(h.set((i()-.5)*.12,i()*6.28,(i()-.5)*.14));let K=.55+i()*.85;c.set(K*(.9+i()*.3),K*(.9+i()*.4),K),_.setMatrixAt(v,a.compose(d,o,c))}),_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,this.canh.add(_),this.thong.push(_)});let f=()=>{let $=[],m=[],k=[];for(let R=0;R<7;R++){let S=(i()-.5)*.5,q=(i()-.5)*.4,v=.7+i()*1.3,K=.03+i()*.03,z=i()*6.28,E=S,N=q;for(let L=0;L<4;L++){let W=L/4,O=(L+1)/4,Q=S+Math.sin(z+O*3)*.06,Ut=q+Math.cos(z+O*3)*.05,bt=K*(1-W*.7),j=K*(1-O*.85);$.push(E-bt,-v*W,N,E+bt,-v*W,N,Q-j,-v*O,Ut,Q-j,-v*O,Ut,E+bt,-v*W,N,Q+j,-v*O,Ut),k.push(W*v,W*v,O*v,O*v,W*v,O*v);for(let H=0;H<6;H++)m.push(.2,.25,1);E=Q,N=Ut}}let _=new re;return _.setAttribute("position",new Pt($,3)),_.setAttribute("normal",new Pt(m,3)),_.setAttribute("aT",new Pt(k,1)),_},M=[];for(let $ of this.man.khoi){if($.m!==Lt&&$.m!==li||$.loi)continue;let[m,k,_,R]=$.hop;if(k<12||k>100||_-m>30)continue;let S=k>40?5:2;for(let q=m;q<_;q+=1/S){let v=q+i()*.3,K=k-1.5,z=0;for(;n.d(v,K)>.03&&z++<60&&K<R;)K+=.08;K<R&&n.d(v,K+.5)<0&&M.push([v,K+.12,(i()-.75)*2.4])}}let I=me(new he({side:Ce,roughness:.9}),{ten:"reu",rim:.5,vDau:"attribute float aT; varying float vC; varying float vGy;",vTG:"vC=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGy=g0.y; tgw.x+=(sin(uT*1.3+g0.x)*.5+sin(uT*2.9+g0.x*2.)*.25)*.09*uGio*aT*aT;",fDau:"varying float vC; varying float vGy;",fMau:"diffuseColor.rgb=mix(vec3(.10,.15,.03),vec3(.36,.42,.12),clamp(vC*.7,0.,1.)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.2,.85,.6),smoothstep(35.,75.,vGy)*.6);"}),Z=this.reu=new dn(f(),I,M.length);M.forEach(([$,m,k],_)=>{d.set($,m,k),o.setFromEuler(h.set(0,i()*6.28,0));let R=.5+i()*.9;c.set(R,R,R),Z.setMatrixAt(_,a.compose(d,o,c))}),Z.frustumCulled=!1,Z.receiveShadow=!0,this.canh.add(Z),this.dem={co:t.length,thong:A.length,reu:M.length}}mot(t,e){for(let[i,n]of this.dai)i.visible=Math.abs(n+6-t)<24,i.count=Math.floor(i.userData.tong*e);for(let i of this.manh)i.visible=Math.abs(i.position.y+8-t)<34}};var Jh=self.__B["nui-bin.bin"];var{sin:VB,cos:Th,min:Ud,max:sB,hypot:Gx,exp:Nx,PI:sd}=Math,ha=class B{static async tao(t,e){let i=new B;return await i.dung(t,e),i}async dung(t,e){this.man=t;let i=this.r=new sa({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1});i.shadowMap.enabled=!0,i.shadowMap.type=Dn,i.toneMapping=Si,i.outputColorSpace=Pn,i.info.autoReset=!1;let n=this.S=new bn;this.cam=new di(40,1,.5,2400),this.van=Gh(256),this.troi=new PU(n),this.den=new vU(16777215,3),this.den.castShadow=!0,this.datBong(2048),n.add(this.den,this.den.target),this.vom=new KU(16777215,8947848,1),n.add(this.vom),this.nui=new ca(n,await yh(Jh),this.van,t),this.hk=new da(i),this.vt={vt:new Jt,k:0},this.c={x:t.dau[0],y:t.dau[1],z:19,lx:0,ly:0,rung:0,nx:0,ny:0,lac:0,xa:1},this.dongBo=[],this.net=1,this.muc=1,this.lamMoiTruong()}datBong(t){let e=this.den.shadow;e.mapSize.set(t,t),e.map?.dispose(),e.map=null;let i=e.camera;i.left=-24,i.right=24,i.top=20,i.bottom=-20,i.near=1,i.far=120,e.bias=-6e-4,e.normalBias=.06,e.radius=3,i.updateProjectionMatrix()}lamMoiTruong(){let t=new PB(this.r);this.mt=[20,75,130,190].map(e=>{let i=new bn,n=new PU(i);n.bien.visible=!1,n.nui.forEach(s=>s[0].visible=!1),n.mot({position:new T(0,e,0)},e,0);let U=new jt(new ui(500,24,12,0,6.3,sd/2,sd/2),new Xi({color:n.t.suong.clone().lerp(n.t.hD,.4),side:ve}));return U.position.y=-4,i.add(U),t.fromScene(i,.02,.5,1200).texture}),t.dispose()}co(t,e,i){this.w=t,this.h=e,this.r.setPixelRatio(1);let n=sB(2,Math.round(t*i)),U=sB(2,Math.round(e*i));this.r.setSize(n,U,!1),this.hk.co(n,U),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.tl=i}khoangCach(){let t=this.w/this.h;return(t>1.2?13.6:sB(13.6,11.5/t))/2/Math.tan(this.cam.fov*sd/360)}may(t,e,i){let n=this.c,U=x=>1-Nx(-e*x),s=t.x+sB(-2.6,Ud(2.6,t.vx*.16))+(i.nhinMay?.[0]||0)*1.5,r=t.y+1.1+sB(-3.4,Ud(1.6,t.vy*.11))+(i.nhinMay?.[1]||0)*1.5;i.toi&&(s=i.toi[0],r=i.toi[1]);let a=i.nhanh||1;n.x+=(s-n.x)*U(4.2*a),n.y+=(r-n.y)*U((t.vy<-12?7:4.2)*a);let o=i.xa||1;n.xa+=(o-n.xa)*U(1.8),n.rung=sB(0,n.rung-e*2.4);let h=this.khoangCach()*n.xa,c=n.rung*n.rung*.5,d=ue.uT.value;n.lac+=((i.lac??VB(t.y*.05)*.16)-n.lac)*U(.8);let p=(VB(d*47)+VB(d*31.3))*c*.4,u=(Th(d*53)+VB(d*37.1))*c*.4;if(this.cam.position.set(n.x+VB(n.lac)*h+p,n.y+(i.cao??1.7)+u,Th(n.lac)*h),this.cam.lookAt(n.x+p*.6,n.y+u*.6,0),this.cam.rotateZ(VB(d*.23)*.004+p*.012),i.dat){let[x,l,A]=i.dat.p,[f,M,I]=i.dat.n,Z=this.khoangCach()*.05;this.cam.position.set(x+p*Z,l+u*Z,A),this.cam.lookAt(f+p*Z,M+u*Z,I),n.x=x,n.y=l}this.cam.updateMatrixWorld(),ue.uCam.value.copy(this.cam.position)}mot(t,e,i={}){ue.uT.value+=e,this.may(t,e,i);let n=this.c.y,U=this.troi.mot(this.cam,n,e);ue.uMat.value*=i.suong??1,this.hk.cuoi.uniforms.moXa.value=i.moXa??1,ue.uNguoi.value.set(t.x,t.y-.4,0),this.den.color.copy(U.den),this.den.intensity=U.kDen,this.den.target.position.set(this.c.x,this.c.y,-2),this.den.position.copy(this.den.target.position).addScaledVector(U.dDen,60),this.vom.color.copy(U.hT),this.vom.groundColor.copy(U.hD),this.vom.intensity=U.kH;let s=Ud(3,Math.round(U.chang));this.S.environment=this.mt[s],this.S.environmentIntensity=.55;let r=this.hk.cuoi.uniforms;r.phoi.value=U.phoi,r.nang.value.copy(U.nang),r.ha.value.copy(U.ha),r.toi.value=i.den||0,r.tia2.value.copy(U.mt);let a=this._v=this._v||new T;a.copy(U.dMT).multiplyScalar(800).add(this.cam.position).project(this.cam),this.vt.vt.set(a.x*.5+.5,a.y*.5+.5),this.vt.k=a.z<1?U.tia*sB(0,1.5-Gx(a.x,a.y)*.55):0,this.an||this.nui.mot(n,this.net);for(let o of this.dongBo)o(t,e,i);this.r.info.reset(),this.hk.ve(this.S,this.cam,this.vt)}};var Fh=self.__B["cu-bin.bin"];var ii={V:12931,F:37839,ten:["hong","lung1","lung2","co","dau","tay1T","tay2T","banT","duiT","cangT","chanT","tay1P","tay2P","banP","duiP","cangP","chanP","ta0","ta1","ta2","ta3"],cha:[-1,0,1,2,3,2,5,6,0,8,9,2,11,12,0,14,15,0,0,0,0],J:[[.0058,.8942,-.0545],[.0058,1.1281,-.0237],[.0058,1.3251,.0021],[.0058,1.5098,.0264],[.0058,1.5552,.06],[.1852,1.3954,-.0572],[.3772,1.1346,-.1036],[.5519,.8708,.0115],[.0986,.8342,-.0466],[.1238,.5033,.0095],[.1395,.1678,-.0699],[-.1705,1.3954,-.0758],[-.372,1.1346,-.1762],[-.5577,.8876,-.1051],[-.0871,.8342,-.0624],[-.1186,.5033,-.0154],[-.139,.1678,-.0932],[.13,.8942,.09],[-.13,.8942,.09],[.13,.8942,-.1],[-.13,.8942,-.1]],D:[[.0058,1.1281,-.0237],[.0058,1.3251,.0021],[.0058,1.5098,.0264],[.0058,1.5552,.06],[.0058,1.9063,.1263],[.3772,1.1346,-.1036],[.5519,.8708,.0115],[.7282,.7442,.0886],[.1238,.5033,.0095],[.1395,.1678,-.0699],[.2324,.03,.1301],[-.372,1.1346,-.1762],[-.5577,.8876,-.1051],[-.7135,.729,-.0747],[-.1186,.5033,-.0154],[-.139,.1678,-.0932],[-.2319,.03,.1068],[.13,.3942,.09],[-.13,.3942,.09],[.13,.3942,-.1],[-.13,.3942,-.1]]};var Wh=self.__B["cu-jpg.jpg"];var jh=self.__B["dau-bin.bin"];var zh=self.__B["dau-jpg.jpg"];var{sin:ze,cos:Nn,min:Aa,max:ln,abs:la,PI:Wi,exp:Hh,atan2:Lh,hypot:rd,acos:N$,sign:E$}=Math,pn=(B=0,t=0,e=0)=>new T(B,t,e),Oh=()=>new ti,Yi=(B,t,e)=>B<t?t:B>e?e:B;function VU(B){let t=new DataView(B.buffer,B.byteOffset,B.byteLength),e=t.getUint32(0,!0),i=t.getUint32(4,!0),n=new Float32Array(B.slice(8,8+e*32).buffer),U=new Uint32Array(B.slice(8+e*32,8+e*32+i*4).buffer),s=new re;return s.setAttribute("position",new Yt(n.subarray(0,e*3),3)),s.setAttribute("normal",new Yt(n.subarray(e*3,e*6),3)),s.setAttribute("uv",new Yt(n.subarray(e*6),2)),s.setIndex(new Yt(U,1)),s}function wB(B){let t=new SU().load(B);return t.colorSpace=oi,t.flipY=!1,t.anisotropy=8,t}var XU=class{constructor(t=200,e=.6){this.p=pn(),this.v=pn(),this.k=t,this.d=e,this.moi=!0}mot(t,e,i=this.k,n=this.d){if(this.moi)return this.p.copy(t),this.moi=!1,this.p;let U=ln(1,Math.ceil(e*120)),s=e/U,r=2*n*Math.sqrt(i);for(let a=0;a<U;a++)this.v.x+=((t.x-this.p.x)*i-this.v.x*r)*s,this.v.y+=((t.y-this.p.y)*i-this.v.y*r)*s,this.v.z+=((t.z-this.p.z)*i-this.v.z*r)*s,this.p.addScaledVector(this.v,s);return this.p}},pa=class{constructor(t){let e=Fh,i=ii.V,n=ii.F,U=new Float32Array(e.slice(0,i*32).buffer),s=new re;s.setAttribute("position",new Yt(U.subarray(0,i*3),3)),s.setAttribute("normal",new Yt(U.subarray(i*3,i*6),3)),s.setAttribute("uv",new Yt(U.subarray(i*6),2));let r=i*32;s.setAttribute("skinIndex",new Yt(new Uint8Array(e.slice(r,r+=i*4)),4)),s.setAttribute("skinWeight",new Yt(new Uint8Array(e.slice(r,r+=i*4)),4,!0)),s.setIndex(new Yt(new Uint16Array(e.slice(r,r+n*2).buffer),1)),this.vl=me(new he({map:wB(Wh),roughness:.78}),{ten:"cu",rim:1.1,fMau:"diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.92))*1.08;"}),this.goc=new qe,t.add(this.goc),this.J=ii.J.map(c=>pn(...c)),this.D=ii.D.map(c=>pn(...c)),this.i=Object.fromEntries(ii.ten.map((c,d)=>[c,d])),this.x=ii.ten.map(()=>new JB),ii.cha.forEach((c,d)=>{c<0?this.x[d].position.copy(this.J[d]):(this.x[d].position.copy(this.J[d]).sub(this.J[c]),this.x[c].add(this.x[d]))}),this.wq=this.x.map(Oh);let a=this.luoi=new xU(s,this.vl);a.add(this.x[0]),a.bind(new kU(this.x)),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,this.goc.add(a);let o=VU(jh),h=this.dau=new jt(o,me(new he({map:wB(zh),roughness:.62}),{ten:"dau",rim:.9,u:{gap:this.gap={value:0}},vDau:"varying vec3 vH; uniform float gap;",vThan:"vH=position; { float ca=smoothstep(.19,.05,position.y)*(1.-smoothstep(.02,.08,position.z)), a=gap*ca, cg=cos(a), sg=sin(a); vec2 q=transformed.yz-vec2(.185,-.05); transformed.yz=vec2(q.x*cg+q.y*sg,-q.x*sg+q.y*cg)+vec2(.185,-.05); }",fDau:"varying vec3 vH;",fMau:"float da=smoothstep(1.35,1.9,diffuseColor.r/max(diffuseColor.b,.001)); vec3 mau=vec3(.60,.32,.19)*(.8+.6*smoothstep(.0,.5,dot(diffuseColor.rgb,vec3(.5,.35,.15)))); diffuseColor.rgb=mix(diffuseColor.rgb,mau,da*.85*smoothstep(.10,-.06,vH.z)); diffuseColor.rgb*=1.12; vec2 mt=vec2(abs(vH.x-.001)-.078,vH.y-.287); float mr=length(mt); if(vH.z>.03){ diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.075,.02),smoothstep(.0205,.0185,mr)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.008),smoothstep(.0115,.0095,mr)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.4),smoothstep(.0055,.0040,length(vec2(vH.x-(vH.x>0.?.078:-.078)+.007,mt.y-.007)))); }"}));h.castShadow=h.receiveShadow=!0,this.x[this.i.dau].add(h),this.ganDau(h),this.xoay=1,this.ng=0,this.treo=0,this.lon=0,this.lonV=0,this.buocChan=0,this.lx={};for(let c of"TP")this.lx["tay"+c]=new XU,this.lx["chan"+c]=new XU;this.ta=[0,1,2,3].map(()=>new XU(90,.35)),this.nem=0,this.nhin=pn(1,0,0),this.tayThe=pn(),this.hon=0,this.nhun=0,this.nhunV=0,this._=Array.from({length:14},()=>pn()),this._q=Array.from({length:6},Oh),this.dt0=0}ganDau(t){let e=this.hopDau=new Ri().setFromBufferAttribute(t.geometry.attributes.position),i=.52/(e.max.y-e.min.y);t.scale.setScalar(i),t.position.set(0,-.175,.055);let n=me(new he({color:14673646,metalness:1,roughness:.16}),{ten:"guong",rim:1}),U=me(new he({color:2827040,roughness:.8}),{ten:"day",rim:.6}),s=new jt(new Qn(1,.055,8,48),U);s.rotation.x=Wi/2-.1,s.scale.set(.142,.178,.2),s.position.set(0,.425,-.03);let r=new qe,a=[[.012,-.002],[.03,.002],[.05,.012],[.066,.026],[.07,.025],[.068,.018],[.05,.002],[.012,-.01]].map(c=>new Jt(...c)),o=new jt(new wn(a,36),n),h=new jt(new MU(.013,16),new Xi({color:1182730}));o.rotation.x=Wi/2,h.position.z=.001,r.add(o,h),r.position.set(0,.455,.15),r.rotation.x=-.35;for(let c of[s,o])c.castShadow=!0;t.add(s,r)}dat(t,e,i){let n=this.wq[t],U=this._[12].copy(this.D[t]).sub(this.J[t]).normalize();n.setFromUnitVectors(U,this._[13].copy(e).normalize()),i&&n.multiply(i)}vt(t){let e=ii.cha[t];return e<0?this.g0:(this._w[t]||(this._w[t]=pn())).copy(this.J[t]).sub(this.J[e]).applyQuaternion(this.wq[e]).add(this.vtS[e])}chi(t,e,i,n){let U=this.vtS[t],s=this.J[e].distanceTo(this.J[t]),r=this.D[e].distanceTo(this.J[e]),a=this._[0].copy(i).sub(U),o=Yi(a.length(),.08,s+r-.004);a.normalize();let h=Yi((s*s+o*o-r*r)/(2*s*o),-1,1),c=Math.sqrt(1-h*h)*s,d=this._[1].copy(n).addScaledVector(a,-n.dot(a));d.lengthSq()<1e-5&&d.set(0,0,1),d.normalize();let p=this._[2].copy(U).addScaledVector(a,h*s).addScaledVector(d,c);this.dat(t,this._[3].copy(p).sub(U)),this.vtS[e].copy(this.J[e]).sub(this.J[t]).applyQuaternion(this.wq[t]).add(U),this.dat(e,this._[3].copy(U).addScaledVector(a,o).sub(this.vtS[e]))}mot(t,e,i){if(e<=0)return;let n=ue.uT.value,U=t.r,s=U.tt==="can"&&U.cang&&t.dat<=0,r=t.dat>0,a=H=>1-Hh(-e*H),o=t.te>0,h=this.lx,c=this.i;this.xoay+=(t.huong-this.xoay)*a(11),this.treo+=((s?1:0)-this.treo)*a(s?14:9),this.nem=ln(0,this.nem-e*3.2);let d=0,p=U.moc,u=p.length?p[p.length-1].x:U.x,x=p.length?p[p.length-1].y:U.y;s?(d=-Lh(u-t.x,x-t.y),d=Yi(d,-2.5,2.5)*.88):r?d=-t.vx*.03:d=-Yi(t.vx*.03,-.4,.4),o&&(d=t.huong*-1.35*Aa(1,t.te*4,(.95-t.te)*12));let l=d-this.ng;for(;l>Wi;)l-=2*Wi;for(;l<-Wi;)l+=2*Wi;if(this.ng+=l*a(o?20:11),r||s){let H=Math.round(this.lon/(2*Wi))*2*Wi;this.lon+=(H-this.lon)*a(16),this.lonV=0}else this.lon+=this.lonV*e,this.lonV*=Hh(-e*.5);r&&!this.datCu&&(this.nhunV-=Aa(7,ln(0,-(this.vyCu||0))*.42)),this.datCu=r,this.vyCu=t.vy;let A=ln(1,Math.ceil(e*120));for(let H=0;H<A;H++)this.nhunV+=(-this.nhun*260-this.nhunV*17)*e/A,this.nhun+=this.nhunV*e/A;this.nhun=Yi(this.nhun,-.32,.12);let f=this.goc,M=.5+this.treo*.55,I=this._q[0].setFromAxisAngle(this._[4].set(0,1,0),this.xoay*1.08*(1-this.treo*.25)),Z=this._q[1].setFromAxisAngle(this._[4].set(0,0,1),this.ng+this.lon);if(f.quaternion.copy(Z).multiply(I),f.position.set(t.x,t.y,.12).sub(this._[4].set(0,M,0).applyQuaternion(f.quaternion)),this.lon%(2*Wi)!==0&&!s){let H=this._[4].set(0,.95-M,0);f.position.add(H).sub(H.applyQuaternion(f.quaternion))}f.updateMatrixWorld();let $=(this._m=this._m||new Qt).copy(f.matrixWorld).invert(),m=(H,Bt)=>H.copy(Bt).applyMatrix4($);this.vtS=this.vtS||this.x.map(()=>pn()),this._w=this._w||[];let k=t.vx*t.ny-t.vy*t.nx,_=r?la(k):0;this.buocChan+=(r?k*t.huong:0)*e*3.9;let R=this.buocChan,S=Aa(1,_/2.4),q=ze(n*2.1)*.012,v=this.vtS;v[0].copy(this.J[0]),v[0].y+=this.nhun*.8+la(Nn(R))*.045*S-.035*S-(r?.03:0),v[0].x+=ze(R)*.015*S;let K=this._e=this._e||new hi,z=this.nem,E=r?.1+S*.12-this.nhun*1.4:s?-.12:.05;this.wq[0].setFromEuler(K.set(E*.4,ze(R)*.12*S,0));for(let[H,Bt]of[["lung1",1],["lung2",1.7]]){let at=c[H];v[at].copy(this.J[at]).sub(this.J[ii.cha[at]]).applyQuaternion(this.wq[ii.cha[at]]).add(v[ii.cha[at]]),v[at].y+=q*Bt,this.wq[at].setFromEuler(K.set(E*(.5+Bt*.35),-ze(R)*.13*S*Bt-z*.4*Bt,s?ze(n*2.3)*.05:0))}let N=H=>v[H].copy(this.J[H]).sub(this.J[ii.cha[H]]).applyQuaternion(this.wq[ii.cha[H]]).add(v[ii.cha[H]]);N(c.co);let L=this._[5].set(i.nhin?.[0]??t.huong,i.nhin?.[1]??0,.35);s&&L.set(u-t.x,x-t.y,1.5),o&&L.set(ze(n*9),.6,1),this.nhin.lerp(L.normalize(),a(9));let W=this._[6].copy(this.nhin).applyQuaternion(this._q[2].copy(f.quaternion).invert()),O=Yi(Lh(W.x,ln(.15,W.z)),-1,1),Q=Yi(-Math.asin(Yi(W.y,-1,1)),-.75,.55);this.wq[c.co].setFromEuler(K.set(E*.5+Q*.3,O*.35,0)),N(c.dau);let Ut=i.rung?ze(n*60)*.06*i.rung:0;this.gap.value=Q*.85*1.1,this.wq[c.dau].setFromEuler(K.set(Q*.85+Ut,O*.85,ze(R)*.05*S+ze(n*1.3)*.02+Ut));let bt=this._[7],j=this._[8];for(let H of"TP"){let Bt=H==="T"?1:-1,at=c["dui"+H],st=c["cang"+H],It=c["chan"+H];N(at);let zt=R+(H==="T"?0:Wi),ft=bt,yt=900,Nt=1;if(r&&!o){let Et=.13+.03*S;ft.set(Bt*Et,.17+ln(0,ze(zt+.6))*.2*S,0+Nn(zt)*.36*S+(S<.2?H==="T"?.05:-.05:0)),ft.applyMatrix4(f.matrixWorld)}else if(s||o)ft.set(v[at].x*1.25,v[at].y-.66,-.06).applyMatrix4(f.matrixWorld),ft.x+=-t.vx*.045+ze(n*5.2+Bt*1.4)*.09,ft.y+=Aa(.3,la(t.vx)*.02)+ln(0,t.vy)*-.012,ft.z+=Bt*.06,yt=120,Nt=.28;else{let Et=n*(t.vy>2?15:11)+Bt*1.57;ft.set(v[at].x*1.3,v[at].y-.5+Nn(Et)*.13,.05+ze(Et)*.42).applyMatrix4(f.matrixWorld),ft.x-=t.vx*.012,ft.y-=t.vy*.012,yt=260,Nt=.6}let Kt=h["chan"+H].mot(ft,e,yt,Nt);m(this._[9],Kt),j.set(Bt*.18,0,1),this.chi(at,st,this._[9],j),v[It].copy(this.J[It]).sub(this.J[st]).applyQuaternion(this.wq[st]).add(v[st]);let ee=this._[10];if(r&&!o){let Et=ln(0,ze(zt+.6))*S;ee.set(this.D[It].x-this.J[It].x,-.13-Et*.12,.26)}else ee.set(.02*Bt,-.2,.2).applyQuaternion(this.wq[st]).add(this._[11].set(0,.02,.05));this.dat(It,ee)}for(let H of"TP"){let Bt=H==="T"?1:-1,at=c["tay1"+H],st=c["tay2"+H],It=c["ban"+H];N(at);let zt=bt,ft=260,yt=.7;j.set(Bt*.7,-.5,-.6);let Nt=t.huong>0==(H==="P");if(s){let Et=rd(u-t.x,x-t.y)||1,Ze=H==="P"?.98:.84;zt.set(t.x+(u-t.x)/Et*Ze,t.y+(x-t.y)/Et*Ze,.12+(H==="P"?.05:-.03)),ft=1400,yt=1,j.set(Bt*1,.1,-.2)}else if(o)zt.set(Bt*.62,1.5,.2).applyMatrix4(f.matrixWorld);else if((z>0||U.tt==="bay"||U.tt==="can")&&!Nt){if(zt.set(t.x+(U.x-t.x)*.02+U.dx*.68,t.y+.82+U.dy*.6,.3),U.tt==="can"){let Et=rd(u-t.x,x-t.y-.8)||1;zt.set(t.x+(u-t.x)/Et*.62,t.y+.8+(x-t.y-.8)/Et*.6,.3)}ft=1100}else if(r){if(!Nt)zt.set(Bt*.22,1.06+ze(n*2.1)*.012+la(Nn(R))*.03*S,.42).applyMatrix4(f.matrixWorld);else{let Et=R+(H==="T"?Wi:0);zt.set(Bt*(.3+.04*S),.86+ln(0,Nn(Et))*.12*S,Nn(Et)*.34*S+.05).applyMatrix4(f.matrixWorld)}ft=300}else{let Et=n*(t.vy>2?14:17)*-Bt+Bt;zt.set(Bt*.46+Nn(Et)*.12,1.42+ze(Et)*.42,.18+Nn(Et)*.36).applyMatrix4(f.matrixWorld),zt.y-=t.vy*.014,ft=330,yt=.55}let Kt=h["tay"+H].mot(zt,e,ft,yt);this.chi(at,st,m(this._[9],Kt),j),v[It].copy(this.J[It]).sub(this.J[st]).applyQuaternion(this.wq[st]).add(v[st]);let ee=this._[10];s?ee.set(u-t.x,x-t.y,0).applyQuaternion(this._q[2]):ee.copy(v[It]).sub(v[st]),this.dat(It,ee),Nt||this.tayThe.copy(v[It]).addScaledVector(ee.normalize(),.12).applyMatrix4(f.matrixWorld)}for(let H=0;H<4;H++){let Bt=c["ta"+H];N(Bt);let at=this._[9].copy(v[Bt]).applyMatrix4(f.matrixWorld),st=bt,It=H%2?-1:1,zt=H<2?1:-1,ft=r?.1+S*.1*(H%2?ze(R):-ze(R))*zt:.24;st.set(It*ft*.7,0,zt*ft).applyQuaternion(f.quaternion).add(at);let yt=Yi(-t.vy*.05,-.35,1.1);if(st.x-=Yi(t.vx*.055,-.6,.6)-(t.gioX||0)*.005+ze(n*9+H)*.012*(1+rd(t.vx,t.vy)*.14),st.y-=.5*(1-yt*.75),yt>.3){let Kt=(yt-.3)*.5;st.x+=It*Kt*.6,st.z+=zt*Kt*.4}this.ta[H].mot(st,e,r?150:100,.34);let Nt=this._[10].copy(this.ta[H].p).sub(at).applyQuaternion(this._q[2]);Nt.x+=It*.03,zt>0&&Nt.z<.02&&(Nt.z=.02),zt<0&&Nt.z>-.02&&(Nt.z=-.02),this.dat(Bt,Nt)}for(let H=0;H<this.x.length;H++){let Bt=ii.cha[H];Bt<0?(this.x[H].quaternion.copy(this.wq[H]),this.x[H].position.copy(v[H])):this.x[H].quaternion.copy(this._q[3].copy(this.wq[Bt]).invert()).multiply(this.wq[H])}}lonNhao(t){this.lonV=t}dat0(){for(let t in this.lx)this.lx[t].moi=!0;this.ta.forEach(t=>t.moi=!0),this.lon=0,this.lonV=0}tay2(t){return t.copy(this.lx.tayT.p).add(this.lx.tayP.p).multiplyScalar(.5)}};var{sin:Ee,cos:ji,min:wU,max:ma,abs:En,PI:Ki,exp:Ph,hypot:Xh,atan2:ua}=Math;function Wx(B){let t=0,e=0;for(let o of B)t+=o.attributes.position.count,e+=o.index.count;let i=new Float32Array(t*3),n=new Float32Array(t*3),U=new Uint32Array(e),s=0,r=0;for(let o of B){i.set(o.attributes.position.array,s*3),n.set(o.attributes.normal.array,s*3);for(let h=0;h<o.index.count;h++)U[r+h]=o.index.array[h]+s;s+=o.attributes.position.count,r+=o.index.count}let a=new re;return a.setAttribute("position",new Yt(i,3)),a.setAttribute("normal",new Yt(n,3)),a.setIndex(new Yt(U,1)),a}function xa(B,t,e,i=.5,n=0){let U=new Vi(2,2,2,8,8,8),s=U.attributes.position;for(let r=0;r<s.count;r++){let a=s.getX(r),o=s.getY(r),h=s.getZ(r),c=4.2,d=(En(a)**c+En(o)**c+En(h)**c)**(1/c),p=ma(En(a),En(o),En(h));a*=p/d,o*=p/d,h*=p/d;let u=(o+1)/2,x=.82+.18*Ee(wU(1,u*1.15)*Ki*.62)-n*u*u;s.setXYZ(r,a*B*.5*x,u*t,h*e*.5*(x-u*u*.18))}return U.computeVertexNormals(),new re().copy(U)}var jx=()=>me(new he({color:16774882,roughness:.16,envMapIntensity:1.5}),{ten:"menrang",rim:1.1,fSang:"totalEmissiveRadiance+=vec3(.16,.14,.11);"}),zx=(B=16740230)=>me(new he({color:B,roughness:.24,envMapIntensity:1.3}),{ten:"loi",rim:1.2,fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.13;"}),Hx={nhua:[16740230,16774882],tho:[16752832,16777215],vang:[9056060,16762429],sat:[4871526,14016232]};function Lx(B="nhua"){let t=new qe,[e,i]=Hx[B],n=zx(e),U=jx();U.color.set(i),(B==="vang"||B==="sat")&&(U.metalness=1,U.roughness=.2);let s=a=>{let o=new qe,h=[],c=B==="tho"?8:10,d=.235,p=.3,u=_=>{let R=(_-.5)*Ki*1.04;return[ji(R)*p*1.05,Ee(R)*d,R]};for(let _=0;_<c;_++){let R=(_+.5)/c,[S,q,v]=u(R),K=1-En(R-.5)*2,z=.082+.035*K,E=(a?.135:.11)+.03*K+(B==="tho"&&a&&K>.7?.13:0),N=xa(z,E,.075,.5,K>.45&&K<.68?.3:.05);N.rotateY(-v+Ki/2),N.translate(S,.035,q),h.push(N)}let x=new jt(Wx(h),U),l=34,A=12,f=[],M=[],I=[];for(let _=0;_<=l;_++){let R=-.03+1.06*_/l,[S,q,v]=u(R),K=ji(v)*1,z=Ee(v)*1,E=1-ma(0,En(R-.5)*2-.92)*6;for(let N=0;N<=A;N++){let L=N/A*2*Ki,W=1+.12*ji(R*c*2*Ki),O=.066*E*(Ee(L)>0?W:1),Q=.06*E*(Ee(L)>0?W:1);f.push(S+K*ji(L)*O,Ee(L)*Q,q+z*ji(L)*O),M.push(K*ji(L),Ee(L),z*ji(L))}}for(let _=0;_<l;_++)for(let R=0;R<A;R++){let S=_*(A+1)+R,q=S+A+1;I.push(S,S+1,q,q,S+1,q+1)}let Z=new re;Z.setAttribute("position",new Pt(f,3)),Z.setAttribute("normal",new Pt(M,3)),Z.setIndex(I),Z.computeVertexNormals();let $=new jt(Z,n);n.side=Ce;let m=new jt(new ui(.2,20,10,0,6.3,0,1.2),n);m.scale.set(1.25,.28,.95),m.position.set(.07,-.045,0),o.add(x,$,m),o.children.forEach(_=>_.castShadow=!0);let k=new qe;return o.position.set(.05,0,0),a&&(o.scale.y=-1),k.add(o),k};t.tren=s(!0),t.duoi=s(!1),t.tren.position.y=.17,t.duoi.position.y=-.17;let r=new jt(new Qn(.06,.018,10,20),me(new he({color:13621472,metalness:1,roughness:.25}),{ten:"kl"}));return r.position.x=-.1,t.add(t.tren,t.duoi,r),t.mo=a=>{t.tren.rotation.z=a*.55,t.duoi.rotation.z=-a*.55;let o=.13+a*.05;t.tren.position.y=o,t.duoi.position.y=-o},t.mo(.4),t}var fa=class{constructor(t,e){this.canh=t,this.cu=e,this.doi("nhua");let i=this.n=60,n=this.g=new re;this.P=new Float32Array((i+1)*6),this.Uv=new Float32Array((i+1)*4),n.setAttribute("position",new Yt(this.P,3)),n.setAttribute("uv",new Yt(this.Uv,2));let U=[];for(let s=0;s<i;s++)U.push(s*2,s*2+1,s*2+2,s*2+2,s*2+1,s*2+3);n.setIndex(U),this.m=new jt(n,new be({side:Ce,toneMapped:!1,uniforms:{cang:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform float cang; void main(){ float x=abs(v.x-.5)*2.; float t=.5+.5*sin(v.y*46.+v.x*5.); vec3 c=mix(vec3(.62,.86,.82),vec3(1.,1.,.98),t*.6+.4*(1.-x)); gl_FragColor=vec4(c*(1.05+cang*.55)*(1.-x*x*.35),1.); }"})),this.m.frustumCulled=!1,t.add(this.m),this.goc=0,this.mo=.4,this.day=0,this.diem=[],this.tuT=new T,this.nay=0}doi(t){this.ham&&this.canh.remove(this.ham),this.ham=Lx(t),this.canh.add(this.ham)}mot(t,e,i){let n=t.r,U=this.ham,s=ue.uT.value,r=_=>1-Ph(-e*_),a,o,h=.25,c,d,p=this.cu.tayThe,x=n.tt==="can"&&n.cang&&t.dat<=0?this.cu.tay2(this.tuT):this.tuT.copy(p);if(n.tt==="nghi")a=p.x+t.huong*.12,o=p.y+.06,h=p.z+.1,c=t.huong>0?.15:Ki-.15,d=Ee(s*.7)+Ee(s*1.9)>.6?.35+.35*Ee(s*34):.22,U.scale.setScalar(1),i.an&&(U.visible=!1);else{if(U.visible=!0,a=n.x,o=n.y,n.tt==="can"){let _=wU(1,n.gio/n.han);c=n.vat?ua(n.y-t.y,n.x-t.x):ua(-n.ny,-n.nx),d=n.gio<.05?1-n.gio*20:.12+.05*Ee(s*20);let R=n.vat&&n.vat.loai!=="thu"?0:ma(0,_-.35)*.09;a+=(n.nx||0)*.03+Ee(s*71)*R,o+=(n.ny||0)*.03+ji(s*83)*R}else c=n.tt==="bay"?ua(n.dy,n.dx):ua(n.y-t.y,n.x-t.x)+Ee(s*30)*.5,d=n.tt==="bay"?1.5:.5+.4*Ee(s*40);h=n.vat?n.vat.zRang??.5:.3}let l=c-this.goc;for(;l>Ki;)l-=2*Ki;for(;l<-Ki;)l+=2*Ki;this.goc+=l*r(n.tt==="nghi"?14:60),this.mo+=(d-this.mo)*r(70),U.position.set(a-(n.tt==="can"?ji(this.goc)*.2:0),o-(n.tt==="can"?Ee(this.goc)*.2:0),h),U.rotation.set(0,0,this.goc),U.rotateX(ji(this.goc)<0?Ki+.25:.25),U.rotateY(-.25),U.mo(this.mo),this.vtHam=U.position;let A=this.diem;A.length=0,A.push(x.x,x.y,x.z);for(let _=n.moc.length-1;_>=0;_--)A.push(n.moc[_].x,n.moc[_].y,.35);A.push(U.position.x-ji(this.goc)*.12,U.position.y-Ee(this.goc)*.12,h);let f=this.n,M=n.tt==="nghi";if(this.m.visible=!M,M){this.nay=0;return}let I=0,Z=[];for(let _=3;_<A.length;_+=3){let R=Xh(A[_]-A[_-3],A[_+1]-A[_-2],A[_+2]-A[_-1]);Z.push(R),I+=R}let $=n.tt==="can"?n.cang?0:wU(1.4,ma(0,n.L-I)*.5+.05):n.tt==="ve"?.5:.12;this.day+=($-this.day)*r(18),n.tt==="can"&&n.gio<e*1.5&&(this.nay=.16),this.nay*=Ph(-e*6),this.m.material.uniforms.cang.value=n.cang?wU(1,n.gio/n.han)*.6+.3:0;let m=0,k=0;for(let _=0;_<=f;_++){let R=_/f*I;for(;m<Z.length-1&&R>k+Z[m];)k+=Z[m],m++;let S=Z[m]>1e-5?wU(1,(R-k)/Z[m]):0,q=m*3,v=A[q+3]-A[q],K=A[q+4]-A[q+1],z=Xh(v,K)||1,E=Ee(S*Ki),N=this.nay*E*Ee(s*90+S*9)+(n.tt==="ve"?Ee(S*14+s*30)*.12*E:0),L=A[q]+v*S-K/z*N,W=A[q+1]+K*S+v/z*N-E*this.day,O=A[q+2]+(A[q+5]-A[q+2])*S,Q=.021,Ut=_*6;this.P[Ut]=L-K/z*Q,this.P[Ut+1]=W+v/z*Q,this.P[Ut+2]=O,this.P[Ut+3]=L+K/z*Q,this.P[Ut+4]=W-v/z*Q,this.P[Ut+5]=O,this.Uv.set([0,R,1,R],_*4)}this.g.attributes.position.needsUpdate=!0,this.g.attributes.uv.needsUpdate=!0}};var Vh=self.__B["de-bin.bin"];var wh=self.__B["de-jpg.jpg"];var Qh=self.__B["khi-bin.bin"];var Yh=self.__B["khi-jpg.jpg"];var Dh=self.__B["trau-bin.bin"];var tA=self.__B["trau-jpg.jpg"];var eA=self.__B["coc-bin.bin"];var iA=self.__B["coc-jpg.jpg"];var nA=self.__B["cu-meo-bin.bin"];var BA=self.__B["cu-meo-jpg.jpg"];var UA=self.__B["tuyet-bin.bin"];var sA=self.__B["tuyet-jpg.jpg"];var rA=self.__B["co-bin.bin"];var aA=self.__B["co-jpg.jpg"];var oA=self.__B["nguoinui-bin.bin"];var dA=self.__B["nguoinui-jpg.jpg"];var{sin:He,cos:ka,min:ad,max:QU,abs:QB,PI:YU,exp:ak,hypot:od,atan2:ok}=Math,YB=(B=0,t=0,e=0)=>new T(B,t,e),dk={de:[Vh,wh,2,.55],khi:[Qh,Yh,1.7,.6],trau:[Dh,tA,2,.62],coc:[eA,iA,1.65,.7],"cu-meo":[nA,BA,1.6,.68],tuyet:[UA,sA,2,.62]},Ia=class{constructor(t,e){this.canh=t,this.man=e,this.thu=[],this.chim=[],this.rau=[],this.chuong=[];for(let h of e.vat){if(h.loai==="thu"){let[c,d,p,u]=dk[h.con],x=new qe,l=new jt(VU(c),me(new he({map:wB(d),roughness:.68}),{ten:"thu",rim:.9,fMau:"diffuseColor.rgb*=1.06;"}));l.castShadow=l.receiveShadow=!0,x.add(l),x.position.set(h.x,h.y-.05,-.1),x.rotation.y=h.huong*.45,t.add(x),h.zRang=.85;let A=new jt(xa(.17,.24,.13),me(new he({color:15779402,roughness:.25}),{ten:"rangsau",fSang:"totalEmissiveRadiance+=vec3(1.,.16,.05)*(.25+.35*(.5+.5*sin(uT*6.)));"}));A.rotation.z=YU,A.scale.setScalar(.72),A.position.set(h.rx,h.ry+.1,.85),t.add(A),this.thu.push({v:h,g:x,m:l,r:A,vui:0,x:x.position.x}),l.position.y=h.con==="coc"||h.con==="cu-meo"?-.08:0}if(h.loai==="chim"){let c=new jt(VU(rA),me(new he({map:wB(aA),roughness:.7,side:Ce}),{ten:"co2",rim:.9,vDau:"",vThan:"float cx=abs(position.x)-.16; if(cx>0.&&position.y>1.0){ float f=sin(uT*6.4-cx*1.5); float a=f*.95*smoothstep(0.,.5,cx)-.12; transformed.y=mix(position.y,1.52,.75)+sin(a)*cx; transformed.x=sign(position.x)*(.16+cos(a)*cx); }"}));c.castShadow=!0;let d=new qe;d.add(c),c.position.y=-.75,t.add(d),this.chim.push({v:h,g:d})}if(h.loai==="rau"){let d=new re,p=7,u=new Float32Array(15*p*3*5),x=new Float32Array(u.length),l=[],A=new Float32Array(15*p*5);for(let M=0;M<5;M++)for(let I=0;I<=14;I++)for(let Z=0;Z<p;Z++){let $=M*15*p+I*p+Z;if(A[$]=I/14,I<14){let m=(Z+1)%p,k=$,_=M*15*p+I*p+m;l.push(k,k+p,_,_,k+p,_+p)}}d.setAttribute("position",new Yt(u,3)),d.setAttribute("normal",new Yt(x,3)),d.setAttribute("aT",new Yt(A,1)),d.setIndex(l);let f=new jt(d,me(new he({roughness:.6,side:Ce}),{ten:"rau",rim:1.3,vDau:"attribute float aT; varying float vC;",vTG:"vC=aT;",fDau:"varying float vC;",fMau:"float vs=.5+.5*sin(vC*70.); diffuseColor.rgb=mix(vec3(.30,.15,.06),vec3(.78,.50,.20),smoothstep(.0,.9,vC))*(.78+.3*vs);"}));f.castShadow=!0,f.frustumCulled=!1,t.add(f),this.rau.push({v:h,m:f,n:14,S:p,lx:0,vx:0,ly:0,keo:0})}}let i=me(new he({color:12157506,metalness:1,roughness:.34}),{ten:"dong",rim:1}),n=me(new he({color:7224098,roughness:.75}),{ten:"go",rim:.7}),U=[[0,.98],[.12,.97],[.21,.9],[.25,.76],[.27,.55],[.3,.34],[.37,.14],[.46,0],[.42,-.02],[.34,.1],[.25,.3]].map(([h,c])=>new Jt(h,c)),s=new wn(U,32),r=new TB(.075,.1,2.5,10),a=new TB(.085,.085,2.3,10),o=new Vi(2.7,.09,.75,14,1,1);{let h=o.attributes.position;for(let c=0;c<h.count;c++)h.setY(c,h.getY(c)+(h.getX(c)/1.35)**2*.24-QB(h.getZ(c))*.45);o.computeVertexNormals()}e.chuong.forEach((h,c)=>{let d=new qe,p=new jt(r,n),u=new jt(r,n),x=new jt(a,n),l=new jt(o,me(new he({color:10238762,roughness:.6}),{ten:"mai",rim:.8})),A=new qe,f=new jt(s,i);p.position.set(-.95,1.2,0),u.position.set(.95,1.2,0),x.rotation.z=YU/2,x.position.y=2.2,l.position.y=2.52,f.position.y=-1.12,A.position.y=2.15,A.add(f);let M=new jt(new ui(.17,16,12),new Xi({color:3811874}));M.scale.y=1.25,M.position.set(1.2,1.95,.15),d.add(p,u,x,l,A,M),d.traverse(Z=>{Z.isMesh&&Z!==M&&(Z.castShadow=Z.receiveShadow=!0)});let I=h.y;for(;e.dh.d(h.x,I)>.02&&I>h.y-1.5;)I-=.03;d.position.set(h.x,I-.06,-1.15),t.add(d),this.chuong.push({q:A,den:M,v:0,a:0,sang:0})}),this.khongLo()}khongLo(){let t=VU(oA);this.uMat={mo:{value:0},vui:{value:0},so:{value:0},m1:{value:YB()},m2:{value:YB()},nhin:{value:YB(0,0,1)},con:{value:.35}};let e=this.uMat,i="float khe(vec3 p,vec3 m){ vec2 q=(p.xy-m.xy); q.y+=q.x*q.x*.018*sign(m.x)*0.; float a=1.-q.x*q.x/42.; float up=5.2*mo*max(a,0.), dn=(4.4*mo*(1.-vui*1.55))*max(a,0.); return max(q.y>0.?q.y-up:-q.y-dn, -a*4.); }";this.kl=new jt(t,me(new he({map:wB(dA),roughness:.9}),{ten:"klo",rim:.8,u:e,vDau:"varying vec3 vR; uniform float vui,so;",vThan:"vR=position; float ben=abs(position.x); float mm=exp(-pow((position.y-68.)/13.,2.))*smoothstep(16.,30.,position.z)*smoothstep(50.,28.,ben); transformed.y+=vui*mm*(min(ben*ben*.038,17.)-6.5); float my=exp(-pow((position.y-112.)/8.,2.))*smoothstep(12.,26.,position.z)*smoothstep(44.,30.,ben); transformed.y+=my*(so*6.5+vui*(8.5-ben*.16)); float ma=exp(-pow((position.y-82.)/9.,2.)-pow((ben-27.)/9.,2.))*smoothstep(8.,22.,position.z); transformed+=vec3(sign(position.x)*1.2,2.6,2.4)*ma*vui;",fDau:"varying vec3 vR; uniform float mo,vui; uniform vec3 m1,m2; "+i,fMau:"float kk=min(khe(vR,m1),khe(vR,m2)); if(mo>.02&&kk<0.&&vR.z>20.) discard; diffuseColor.rgb*=1.1; if(mo>.02&&vR.z>20.) diffuseColor.rgb*=mix(.25,1.,smoothstep(0.,1.3,kk)); "})),this.kl.position.set(0,85,-92),this.kl.frustumCulled=!1,this.canh.add(this.kl);let n=new GU;n.far=400,this.kl.updateMatrixWorld();let U=(h,c)=>{n.set(YB(h,c,100),YB(0,0,-1));let d=n.intersectObject(this.kl)[0];return d?d.point.z+92:30};this.matCau=[];let s=141;[[-.148,.725,"m1"],[.148,.725,"m2"]].forEach(([h,c,d])=>{let p=h*s,u=c*s,x=U(p,u+85);e[d].value.set(p,u,x);let l=8.2,A=new jt(new ui(l,48,32),new be({toneMapped:!1,uniforms:{...ue,...e},vertexShader:"varying vec3 n,w; void main(){ n=normalize(position); w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 n,w; uniform vec3 nhin; uniform float con,uT,mo,vui; ${UB} float b(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(b(i),b(i+vec2(1,0)),f.x),mix(b(i+vec2(0,1)),b(i+vec2(1,1)),f.x),f.y); }
 void main(){ vec3 N=normalize(n); vec3 F=normalize(nhin); vec3 X=normalize(cross(vec3(0,1,0),F)),Y=cross(F,X); vec2 p=vec2(dot(N,X),dot(N,Y)); float r=length(p),a=atan(p.y,p.x); vec3 c=mix(vec3(.92,.86,.74),vec3(.75,.35,.28),smoothstep(.62,1.,r)*.7); float gan=smoothstep(.62,.7,nh(vec2(a*9.,r*7.))) *smoothstep(.45,.9,r); c=mix(c,vec3(.7,.16,.12),gan*.6); float ir=.50; float t=nh(vec2(a*22.,r*5.)); vec3 k=mix(vec3(.95,.52,.08),vec3(.35,.12,.02),smoothstep(con,ir,r)+t*.35-.1); k=mix(k,vec3(1.,.82,.3),smoothstep(con+.12,con,r)*.8); c=mix(c,k,smoothstep(ir+.015,ir-.015,r)); c=mix(c,vec3(.06,.02,.01),smoothstep(.03,0.,abs(r-ir))*.8); c=mix(c,vec3(.01,.006,.01),smoothstep(con+.02,con-.02,r)); vec3 l=normalize(vec3(-.35,.75,.7)); c*=.35+.75*max(dot(N,l),0.); vec3 v=normalize(uCam-w),h=normalize(l+v); c+=vec3(1.)*pow(max(dot(N,h),0.),160.)*2.2+vec3(.6,.7,.9)*pow(max(dot(N,normalize(vec3(.4,.3,.8)+v)),0.),40.)*.25; c+=k*smoothstep(ir,.1,r)*.45; c*=mix(.4,1.,smoothstep(.95,.3,N.y+.25)); float yU=mix(-.25,.62,mo)+.12*vui-.35*N.x*N.x, yL=mix(-.3,-.62,mo)+.2*N.x*N.x; yL=mix(yL,-.1-.55*N.x*N.x,vui); float mi=max(smoothstep(yU-.012,yU+.012,N.y),smoothstep(yL+.012,yL-.012,N.y)); float mep=min(abs(N.y-yU),abs(N.y-yL)); vec3 da=mix(vec3(.62,.33,.2),vec3(.86,.55,.38),nh(N.xy*7.)*.5+.3)*(.42+.75*max(dot(N,l),0.)); da*=mix(.45,1.,smoothstep(0.,.07,mep)); da*=.9+.1*sin(mep*46.); c*=mix(.45,1.,smoothstep(0.,.13,yU-N.y)); c=mix(c,da,mi); gl_FragColor=vec4(suong(c,w),1.); }`}));A.position.set(p,u,x-l*.8);let f=new jt(new ui(l*1.5,24,16),me(new he({color:8014384,roughness:.95}),{ten:"hoc",rim:0}));f.position.set(p,u,x-l*1.9),this.kl.add(f),this.kl.add(A),this.matCau.push(A,f)});let r=xa(17,56,15,.5,.12);{let h=r.attributes.position;for(let c=0;c<h.count;c++){let d=h.getY(c),p=d/56,u=ok(h.getZ(c),h.getX(c)),x=1+.05*ka(u*4)*p;h.setX(c,h.getX(c)*x),h.setZ(c,h.getZ(c)*x),p>.86&&h.setY(c,d-2.4*QU(0,1-od(h.getX(c),h.getZ(c))/6))}r.computeVertexNormals()}this.dinh=new jt(r,me(new he({roughness:.25}),{ten:"dinh",kS:.4,rim:1,vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR;",fMau:"float hs=length((vR.xy-vec2(1.6,31.))/vec2(3.6,7.4)); float nn=sin(vR.x*2.1+vR.y)*.12+sin(vR.y*1.7)*.1; diffuseColor.rgb=mix(vec3(.9,.87,.8),vec3(.8,.66,.42),smoothstep(18.,2.,vR.y)*.8); if(vR.z>0.) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.04,.02),smoothstep(1.08,.92,hs+nn)); "})),this.dinh.frustumCulled=!1,this.canh.add(this.dinh);let a=new ui(1,32,20),o=a.attributes.position;for(let h=0;h<o.count;h++){let c=o.getX(h),d=o.getY(h),p=o.getZ(h),u=1+.16*He(c*5+d*3)+.1*He(d*9+p*6);o.setXYZ(h,c*u,d*u,p*u)}a.computeVertexNormals(),this.sau=new jt(a,me(new he({color:1837830,roughness:.28}),{ten:"sau",rim:1.4,fSang:"float np=.5+.5*sin(uT*5.); totalEmissiveRadiance+=vec3(1.,.11,.03)*(.42+.5*np*np)*(.35+.65*max(0.,normal.z));"})),this.sau.position.set(2.4,204.55,.95),this.sau.scale.set(.72,.62,.42),this.canh.add(this.sau)}mot(t,e,i,n){let U=ue.uT.value,s=l=>1-ak(-e*l),r=t.r,a=i.camY??t.y;for(let l of this.thu){let{v:A,g:f,m:M}=l,I=t.chua.includes(A.id);if(l.r.visible=!I&&QB(A.y-a)<30,f.visible=QB(A.y-a)<30,!f.visible)continue;let Z=r.tt==="can"&&r.vat===A,$=Z?r.gio/r.han:0,m=He(U*2.2+A.x)*.018;l.vui=QU(0,l.vui-e);let k=I?QB(He(U*3.2+A.x))*.1+(l.vui>0?QB(He(U*11))*.55:0):0;f.position.y=A.y-.05+k,f.position.x=l.x+(Z?He(U*68)*.05*$:0),M.scale.set(1-m*.6+$*.12,1+m-$*.1,1-m*.6+$*.12),M.rotation.z=Z?He(U*41)*.05*$:I?He(U*3.2+A.x)*.05:He(U*1.1)*.035,l.r.position.set(A.rx,A.ry+.1+m*2,.85),l.r.rotation.z=YU+He(U*(Z?50:7))*(Z?.3:.07),!I&&Math.random()<e*1.6&&n.nuocMat(A.rx-A.huong*.1,A.ry+.45,.8)}for(let l of this.chim){let A=l.v.o(t.t);l.g.position.set(A[0],A[1]+.35,.05);let f=A[2]>=0?1:-1;l.h=(l.h??f)+(f-(l.h??f))*s(5),l.g.rotation.set(.35,l.h*.95,-l.h*.08),l.v.zRang=.3}for(let l of this.rau){let A=l.v,f=A.an(t);if(l.m.visible=QB(A.y-a)<26,!l.m.visible)continue;let M=r.tt==="can"&&r.vat===A,I=0,Z=0,$=A.y-A.h*.7;if(M){let S=od(t.x-A.x,t.y-r.yc)||1,q=QU(0,S-r.L)*.35;I=(t.x-A.x)/S*q,Z=(t.y-r.yc)/S*q,$=r.yc,l.yc=$}else od(t.x-A.x,t.y-(A.y-A.h*.6))<1.3&&(I=-(t.x-A.x)*0+t.vx*.05);l.vx+=((I+He(U*1.1+A.x)*.1-l.lx)*130-l.vx*5)*ad(e,.02),l.lx+=l.vx*ad(e,.02),l.ly+=(Z-l.ly)*s(20);let m=A.h*(f?QU(.12,1-(t.t-t.dut[A.id])*5)*(t.t-t.dut[A.id]>3?(t.t-t.dut[A.id]-3)/2:1):1),k=l.m.geometry.attributes.position.array,_=l.m.geometry.attributes.normal.array,R=(A.y-(l.yc??$))/A.h;A.lx=l.lx,A.ly=l.ly;for(let S=0;S<5;S++)for(let q=0;q<=l.n;q++){let v=q/l.n,K=v*m,z=ad(1,v/QU(.1,R)),E=A.x+l.lx*z+He(U*1.4+v*3+A.x)*.05*v,N=A.y+.15-K+l.ly*z,L=S/5*2*YU+v*9,W=.085*(1-v*.35)+(v>.88?(v-.88)*.8:0),O=.062*(1-v*.45)*(v>.97?.4:1),Q=E+ka(L)*W,Ut=He(L)*W+.05;for(let bt=0;bt<l.S;bt++){let j=bt/l.S*2*YU,H=(S*(l.n+1)*l.S+q*l.S+bt)*3;k[H]=Q+ka(j)*O,k[H+1]=N,k[H+2]=Ut+He(j)*O,_[H]=ka(j),_[H+1]=.15,_[H+2]=He(j)}}l.m.geometry.attributes.position.needsUpdate=!0,l.m.geometry.attributes.normal.needsUpdate=!0}this.chuong.forEach((l,A)=>{l.v+=(-l.a*34-l.v*.9)*e,l.a+=l.v*e,l.q.rotation.z=l.a;let f=A<=t.chuong?1:0;l.sang+=(f-l.sang)*s(4),l.den.material.color.setRGB(.12+5.5*l.sang,.08+2.6*l.sang,.06+.7*l.sang)});let o=this.uMat,h=i.mat??(t.y>158||this.daMo?1:0);h&&!this.daMo&&i.mat===void 0&&(this.daMo=!0,i.sk?.("mat"));let c=h*(i.mat===void 0?.92:1),d=i.mat!==void 0||i.ketPhim?1:U%5.3<.16||U%11.7<.12?.6:1;o.mo.value+=(c*d-o.mo.value)*s(this.moXong?26:1.6),o.mo.value>.8&&(this.moXong=!0),h||(this.moXong=!1),o.vui.value+=((i.vui||0)-o.vui.value)*s(2.5),o.so.value+=((i.so?1:i.mat===void 0&&this.moXong?.35:0)-o.so.value)*s(9),this.kl.position.z=-92+(i.klz||0);let p=this._t=this._t||YB();p.set((i.nhinToi?.[0]??t.x)*1.6,((i.nhinToi?.[1]??t.y)-188)*1.2,60).normalize(),o.nhin.value.lerp(p,s(7)).normalize(),o.con.value+=((r.tt==="can"&&t.y>150||i.so?.17:.27)-o.con.value)*s(6),this.matCau.forEach(l=>l.visible=o.mo.value>.02),this.kl.visible=a>60||!!i.ketPhim,this.kl.position.y=85+He(U*.55)*.7;let u=this.sau;if(u.visible=!t.xong&&a>180&&!i.ketPhim,u.visible){let l=r.vat?.loai==="cuoi"?r.gio/r.han:0,A=1+.06*He(U*5)+l*.45;u.scale.set(.72*A,.62*A,.42*A),u.position.x=2.4+He(U*61)*.08*l,u.position.y=204.55+l*.35}let x=this.dinh;i.ketPhim||(x.visible=a<100,x.scale.setScalar(1.12),x.position.set(27+(i.camX||0)*.93,(i.cy??a)+3,-235),x.rotation.set(0,-.3,-.06))}};var{sin:un,cos:Ra,min:dd,max:Z4,PI:_4,hypot:S4,atan2:DB,random:Tt,exp:ck}=Math,ga=class{constructor(t){let e=this.n=1400;this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.c=new Float32Array(e*4),this.k=new Float32Array(e*3),this.t=new Float32Array(e),this.T=new Float32Array(e).fill(1),this.f=new Float32Array(e*3),this.mau=new Float32Array(e*4),this.i=0;let i=this.g=new re;i.setAttribute("position",new Yt(this.p,3)),i.setAttribute("c",new Yt(this.c,4)),i.setAttribute("k",new Yt(this.k,3)),this.m=new RU(i,new be({transparent:!0,depthWrite:!1,toneMapped:!1,blending:pr,blendSrc:ur,blendDst:NU,uniforms:{...ue,cao:{value:720}},vertexShader:"attribute vec4 c; attribute vec3 k; varying vec4 vc; varying vec3 vk; varying vec3 w; uniform float cao; void main(){ vc=c; vk=k; w=position; vec4 q=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=k.x*cao*projectionMatrix[1][1]*.5/-q.z; }",fragmentShader:`varying vec4 vc; varying vec3 vk; varying vec3 w; ${UB} void main(){ vec2 p=gl_PointCoord-.5; float a; float s=sin(vk.y),e=cos(vk.y); p=mat2(e,s,-s,e)*p; float l=length(p)*2.; if(vk.z<.5){ float n=sin(p.x*9.+vk.y*5.)*sin(p.y*11.+vk.y*3.)*.16; a=smoothstep(1.,.15,l+n); a*=a; } else if(vk.z<1.5){ a=smoothstep(1.,.5,l*.95); } else if(vk.z<2.5){ a=max(0.,1.-l)*max(max(0.,1.-abs(p.x)*16.),max(0.,1.-abs(p.y)*16.))+exp(-l*l*14.); } else { a=smoothstep(1.,.7,length(p*vec2(5.,2.))); } a*=vc.a; float ph=1.-vk.z*0.; vec3 k=vc.rgb; if(vk.z<.5) k*=.75+.5*smoothstep(.4,-.4,gl_PointCoord.y-.5); gl_FragColor=vec4(k*a, a*(vk.z>1.5&&vk.z<2.5?.0:1.)); }`})),this.m.frustumCulled=!1,this.m.renderOrder=20,t.add(this.m);let n=this.nM=90,U=this.vlM=me(new he({roughness:.9}),{ten:"manh",rim:.6}),s=new ZU(1,0);this.mn=new dn(s,U,n),this.mn.castShadow=!0,this.mn.frustumCulled=!1,this.mn.setColorAt(0,new Ht(1,1,1)),this.mp=Array.from({length:n},()=>({s:0,t:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,r:new hi,w:0})),this.im=0,t.add(this.mn),this.mt=new Qt,this.q=new ti,this.vv=new T,this.vs=new T;for(let a=0;a<n;a++)this.mn.setMatrixAt(a,this.mt.makeScale(0,0,0));let r=(a,o)=>{let h=new jt(new Ti(1,1),new be({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...ue,...o},vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:a}));return h.renderOrder=30,h.frustumCulled=!1,t.add(h),h};this.ngam=r("varying vec2 v; uniform float ok,a; uniform float uT; void main(){ float r=length(v)*2.; float g=atan(v.y,v.x); float k; vec3 c; if(ok>.5){ float rang=.5+.5*cos(g*12.); float vong=smoothstep(.06,.02,abs(r-.62+rang*.09))*step(.22,abs(sin(g))); k=vong+smoothstep(.13,.07,r); c=vec3(1.,1.,.96)*1.5; } else { vec2 q=abs(v); k=smoothstep(.05,.02,abs(q.x-q.y))*step(r,.62); c=vec3(.75,.78,.86); } float bong=smoothstep(.95,.5,r)*.28; gl_FragColor=vec4(mix(vec3(0.),c,k),max(k,bong)*a); }",{ok:{value:1},a:{value:1}}),this.ten=r("varying vec2 v; uniform float q,a; void main(){ float x=v.x+.5,y=abs(v.y); float than=step(x,.66)*smoothstep(.12,.10,y)*smoothstep(.0,.06,x); float dau=step(.62,x)*smoothstep(.0,.02,(1.-x)*.78-y); float k=max(than,dau); float vien=max(step(x,.68)*smoothstep(.17,.15,y),step(.58,x)*smoothstep(.0,.02,(1.05-x)*.86-y)); vec3 c=mix(vec3(1.,.96,.88),vec3(1.7,.16,.08),smoothstep(.15,.9,q)); float day=smoothstep(q+.02,q-.02,x); c=mix(vec3(.95,.93,.9)*.75,c,day); gl_FragColor=vec4(mix(vec3(.08,.03,.05),c,k),max(k,vien*.75)*a); }",{q:{value:0},a:{value:0}}),this.troi=0}mot1(t,e,i,n,U,s,r,a,o,h,c={}){let d=this.i=(this.i+1)%this.n,p=d*3;this.p[p]=t,this.p[p+1]=e,this.p[p+2]=i,this.v[p]=n,this.v[p+1]=U,this.v[p+2]=s,this.t[d]=0,this.T[d]=r,this.k[p]=a,this.k[p+1]=Tt()*6.28,this.k[p+2]=c.kieu??0,this.f[p]=c.g??0,this.f[p+1]=c.no??0,this.f[p+2]=c.can??1.5,this.mau.set([o[0],o[1],o[2],h],d*4)}bui(t,e,i,n,U=10,s=1,r=[.8,.64,.46]){for(let a=0;a<U;a++){let o=DB(n,i)+(Tt()-.5)*2.6,h=(.8+Tt()*3)*s;this.mot1(t,e,.3+(Tt()-.4)*1.2,Ra(o)*h,un(o)*h,(Tt()-.3)*1.6,.6+Tt()*.7,.35+Tt()*.5,r,.42,{no:1.6,can:3.4,g:-.4})}}manh(t,e,i,n,U=8,s=1,r=11039551){let a=this._c=this._c||new Ht;for(let o=0;o<U;o++){let h=this.mp[this.im=(this.im+1)%this.nM],c=DB(n,i)+(Tt()-.5)*2,d=(3+Tt()*6)*s;Object.assign(h,{s:.05+Tt()*.13,t:0,x:t,y:e,z:.3,vx:Ra(c)*d,vy:un(c)*d+2,vz:(Tt()-.2)*4,w:(Tt()-.5)*20}),this.mn.setColorAt(this.im,a.set(r).multiplyScalar(.7+Tt()*.6))}this.mn.instanceColor.needsUpdate=!0}lua(t,e,i,n,U=16){for(let s=0;s<U;s++){let r=DB(n,i)+(Tt()-.5)*2.2,a=3+Tt()*9;this.mot1(t,e,.4,Ra(r)*a,un(r)*a,Tt()*3,.2+Tt()*.3,.14+Tt()*.12,[6,3.4,1.2],1,{kieu:2,g:-14})}}lapLanh(t,e,i,n=14,U=[4,3.2,1.6]){for(let s=0;s<n;s++){let r=Tt()*6.28,a=1+Tt()*3.5;this.mot1(t,e,i,Ra(r)*a,un(r)*a+1,Tt()-.5,.5+Tt()*.8,.2+Tt()*.25,U,1,{kieu:2,g:-2,can:2})}}nuocMat(t,e,i){this.mot1(t,e,i,(Tt()-.5)*1.2,1.4,.3,.7,.09,[.7,.9,1.1],.9,{kieu:1,g:-9,can:.2})}mot(t,e,i,n,U){this.m.material.uniforms.cao.value=i.caoPx||720;let s=ue.uT.value,r=[n.position.x,n.position.y];this.troi+=e;let a=i.net??1;for(;this.troi>0;){this.troi-=.045/a;let _=r[0]+(Tt()-.5)*34,R=r[1]+(Tt()-.35)*20,S=-5+Tt()*9;if(U<.6)this.mot1(_,R,S,.3+Tt()*.4,(Tt()-.4)*.3,0,5,.06+Tt()*.05,[2.2,1.9,1.1],.8,{kieu:1,can:0});else if(U<1.6)this.mot1(_,R+4,S,.9+Tt(),-.6-Tt()*.5,0,6,.17+Tt()*.12,Tt()<.5?[.85,.32,.12]:[.9,.55,.16],.95,{kieu:3,can:0,g:0});else if(U<2.6)for(let q=0;q<2;q++)this.mot1(_+(q?Tt()*8:0),R+5,S,-1.2-Tt(),-1.3-Tt()*1.2,0,7,.07+Tt()*.09,[1,1.05,1.2],.9,{kieu:1,can:0});else this.mot1(_,R,S,.3,.25+Tt()*.4,0,5,.08+Tt()*.1,[3,2.3,1.2],.8,{kieu:2,can:0})}if(Math.abs(t.y-126)<24){let _=UU(t.t);if(Tt()<Math.abs(_)*e*95){let R=_>0;this.mot1(-6.4+Tt()*5.2,R?114+Tt()*14:121+Tt()*16,Tt()*1.6-.8,(Tt()-.5)*.4,_*(15+Tt()*6),0,.9,.7+Tt()*.8,[.75,.9,1.05],.17,{no:1.2,can:.4}),Tt()<.5&&this.mot1(-6.4+Tt()*5.2,R?114+Tt()*12:124+Tt()*13,.6,0,_*(18+Tt()*8),0,.7,.14,[1.4,1.6,1.9],.8,{kieu:1,can:0})}}let{p:o,v:h,c,k:d,f:p,mau:u}=this;for(let _=0;_<this.n;_++){if(this.t[_]>=this.T[_]){d[_*3]=0;continue}this.t[_]+=e;let R=_*3,S=dd(1,this.t[_]/this.T[_]),q=ck(-p[R+2]*e);h[R]*=q,h[R+1]=h[R+1]*q+p[R]*e,h[R+2]*=q,o[R]+=h[R]*e,o[R+1]+=h[R+1]*e,o[R+2]+=h[R+2]*e,d[R]+=p[R+1]*e*(1-S),d[R+2]>2.5&&(d[R+1]+=e*3,h[R]+=un(s*2+_)*e*2);let v=_*4,K=u[v+3]*dd(1,S*9)*(1-S*S);c[v]=u[v],c[v+1]=u[v+1],c[v+2]=u[v+2],c[v+3]=S>=1?0:K,S>=1&&(d[R]=0)}for(let _ of["position","c","k"])this.g.attributes[_].needsUpdate=!0;for(let _=0;_<this.nM;_++){let R=this.mp[_];if(R.t>1.6)continue;R.t+=e,R.vy-=20*e,R.x+=R.vx*e,R.y+=R.vy*e,R.z+=R.vz*e,R.r.x+=R.w*e,R.r.y+=R.w*.7*e;let S=R.t>1.6?0:R.s*dd(1,(1.6-R.t)*3);this.mn.setMatrixAt(_,this.mt.compose(this.vv.set(R.x,R.y,R.z),this.q.setFromEuler(R.r),this.vs.set(S,S*.75,S)))}this.mn.instanceMatrix.needsUpdate=!0;let x=this.ngam,l=i.ngam,A=t.r;if(x.visible=!!l&&A.tt==="nghi"&&!i.an,x.visible){let _=this.vn||(this.vn={x:l.x,y:l.y,g:0,t:-9}),R=s-_.t>.12,S=R?1:1-Math.exp(-(s-_.t)*26);if(_.t=s,_.x+=(l.x-_.x)*S,_.y+=(l.y-_.y)*S,l.huong){let v=DB(l.huong[1],l.huong[0])-_.g;v=DB(un(v),Math.cos(v)),_.g+=v*(R?1:S*.7)}x.position.set(_.x,_.y,.9);let q=.95+un(s*6)*.05;x.scale.setScalar(q),x.material.uniforms.ok.value=l.duoc?1:0,x.material.uniforms.a.value=.95}let f=this.ten;f.visible=!1;let M,I,Z=0,$=0,m,k;if(A.tt==="can"&&!A.vat&&A.m!==2?([M,I]=i.huongHat(A.nx,A.ny),Z=A.gio/A.han,$=1,m=A.x,k=A.y):x.visible&&l.duoc&&!l.vat&&l.m!==2&&l.huong&&(M=Math.cos(this.vn.g),I=un(this.vn.g),$=.6,m=this.vn.x,k=this.vn.y),$){f.visible=!0;let _=1.25+Z*.75+(Z>.7?un(s*40)*.08:0);f.scale.set(_,.85+Z*.3,1),f.position.set(m+M*(.55+_*.5),k+I*(.55+_*.5),1),f.rotation.z=DB(I,M),f.material.uniforms.q.value=Z,f.material.uniforms.a.value=$}}};var $a=class{constructor(t){this.kieu=matchMedia("(pointer:coarse)").matches?"cham":"chuot",this.ph={},this.mx=innerWidth*.6,this.my=innerHeight*.35,this.bam=!1,this.phai=!1,this.ngon=null,this.can2=null,this.tay=null,this.sk=[],this.tat=!0,this.rx=1,this.ry=.6;let e=(n,U)=>{if(n.repeat){/^(Key[AD]|Arrow(Left|Right))$/.test(n.code)&&(this.ph[n.code]=!0),/^(Space|Arrow)/.test(n.code)&&!(n.target.closest&&n.target.closest("button"))&&n.preventDefault();return}["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(n.code)&&!(n.target.closest&&n.target.closest("button"))&&n.preventDefault(),this.ph[n.code]=U,U&&(this.kieu==="cham"&&this.doiKieu("chuot"),(n.code==="Escape"||n.code==="KeyP")&&this.sk.push("dung"))};addEventListener("keydown",n=>e(n,!0)),addEventListener("keyup",n=>e(n,!1)),addEventListener("contextmenu",n=>n.preventDefault()),addEventListener("blur",()=>this.nhaHet()),document.addEventListener("visibilitychange",()=>document.hidden&&this.nhaHet()),t.addEventListener("pointerdown",n=>{if(n.pointerType==="touch"){this.doiKieu("cham");try{t.setPointerCapture(n.pointerId)}catch{}let U=innerWidth,s=innerHeight,r=Math.min(U*.46,300),a=Math.min(s*.52,300);if(!this.can2&&n.clientX<r&&n.clientY>s-a){this.can2={id:n.pointerId,x0:n.clientX,y0:n.clientY,x:0,y:0},this.veCan();return}this.ngon||(this.ngon={id:n.pointerId},this.mx=this.nx=n.clientX,this.my=this.ny=n.clientY,this.bam=!0);return}this.doiKieu("chuot"),this.mx=n.clientX,this.my=n.clientY,n.button===0&&(this.bam=!0),n.button===2&&(this.phai=!0)}),addEventListener("pointermove",n=>{if(n.pointerType==="touch"){if(this.can2?.id===n.pointerId){let U=this.can2,s=n.clientX-U.x0,r=n.clientY-U.y0,a=Math.hypot(s,r),o=44;if(a>o){let h=1-o/a;U.x0+=s*h,U.y0+=r*h,s-=s*h,r-=r*h}U.x=s/o,U.y=r/o,this.veCan()}else this.ngon?.id===n.pointerId&&this.bam&&(this.mx=n.clientX,this.my=n.clientY);return}this.mx=n.clientX,this.my=n.clientY,this.kieu==="cam"&&Math.hypot(n.movementX,n.movementY)>3&&this.doiKieu("chuot")});let i=n=>{if(n.pointerType==="touch"){this.can2?.id===n.pointerId&&(this.can2=null,this.veCan()),this.ngon?.id===n.pointerId&&(this.ngon=null,this.bam=!1);return}(n.type==="pointercancel"||n.button===0)&&(this.bam=!1),(n.type==="pointercancel"||n.button===2)&&(this.phai=!1)};addEventListener("pointerup",i),addEventListener("pointercancel",i)}doiKieu(t){this.kieu!==t&&(this.kieu=t,this.sk.push("kieu"))}nhaHet(){this.ph={},this.bam=this.phai=!1,this.ngon=this.can2=null,this.veCan()}veCan(){let t=this.eCan||(this.eCan=document.getElementById("can2"));if(!t)return;let e=this.can2,i=t.firstElementChild;if(t.classList.toggle("cam",!!e),!e){t.style.transform=i.style.transform="";return}t.style.transform=`translate(${e.x0-t.offsetLeft-t.offsetWidth/2}px,${e.y0-t.offsetTop-t.offsetHeight/2}px)`,i.style.transform=`translate(${e.x*44}px,${e.y*44}px)`}doc(t,e){let i=this.ph,n=(i.KeyD||i.ArrowRight?1:0)-(i.KeyA||i.ArrowLeft?1:0),U=this.bam||!!i.Space,s=!!(i.KeyS||i.ArrowDown||i.ShiftLeft||i.ShiftRight||this.phai);if(this.can2){let c=this.can2,d=Math.abs(c.x);d>.12&&(n=Math.sign(c.x)*Math.min(1,.25+(d-.12)*1.25)),c.y>.75&&d<.6&&(s=!0)}this.kieu==="cham"&&this.bam&&e.r.tt==="nghi"&&e.giu&&Math.hypot(this.mx-this.nx,this.my-this.ny)>18&&(this.nx=this.mx,this.ny=this.my,this.lai=!0),this.lai&&(e.giu&&this.bam?U=!1:this.lai=!1);let r=t(this.mx,this.my),a=r[0]-e.x,o=r[1]-e.y,h=navigator.getGamepads?[...navigator.getGamepads()].find(c=>c&&c.connected&&c.mapping==="standard"):null;if(h){let c=h.axes,d=M=>h.buttons[M]?.pressed,p=Math.abs(c[0])>.25?c[0]:0,u=Math.hypot(c[2],c[3])>.35,x=Math.hypot(c[0],c[1])>.4;(p||u||d(0)||d(7)||d(5))&&this.kieu!=="cam"&&this.doiKieu("cam"),this.kieu==="cam"&&(d(14)&&(n=-1),d(15)&&(n=1),p&&(n=Math.sign(p)*Math.min(1,Math.abs(p)*1.2)),u?(this.rx=c[2],this.ry=-c[3]):x&&!this.camCan&&(this.rx=c[0],this.ry=-c[1]),a=this.rx,o=this.ry,U=d(0)||d(7)||d(5),s=d(1)||d(6)||d(4),this.camCan=U);let A=d(9);A&&!this._st&&this.sk.push("dung"),this._st=A;let f=d(0);f&&!this._ok&&this.sk.push("ok"),this._ok=f;for(let[M,I]of[[12,"len"],[13,"xuong"]]){let Z=d(M);Z&&!this["_"+M]&&this.sk.push(I),this["_"+M]=Z}}return this.tat?{can:!1,ax:a,ay:o,x:0,tha:!1,cham:this.kieu==="cham"}:(Math.hypot(a,o)<.05&&(a=1,o=1),{can:U,ax:a,ay:o,x:n,tha:s,cham:this.kieu!=="chuot"})}};var ba=(B,t)=>{let e=t*Math.PI/180;return(68+B*Math.cos(e)).toFixed(1)+" "+(97+B*Math.sin(e)).toFixed(1)},cA=(B,t,e,i)=>`M${ba(B,e)}A${B} ${B} 0 0 ${i>e?1:0} ${ba(B,i)}L${ba(t,i)}A${t} ${t} 0 0 ${i>e?0:1} ${ba(t,e)}Z`,hA=(B,t)=>{let e="",i=[0,31,67,105,140],n=[30,26,29,25];for(let U=0;U<4;U++)e+=`<path class="r" d="${cA(54,n[U],180-B*(i[U]+1.8),180-B*(i[U+1]-1.8))}"/>`;return`<g class="${t}"><path class="l" d="${cA(75,48,180,180-B*143)}"/>${e}</g>`},AA="M137 161L176 41L215 39L257 159L222 161L214 135L177 136L169 160ZM184 109L208 108L196 68ZM268 160L267 40L301 39L331 99L330 41L362 40L363 160L331 161L299 101L300 159ZM404 159L405 41L437 40L469 101L467 40L499 39L500 160L468 160L436 100L437 160ZM513 41L545 40L546 111Q546 130 558 130Q570 130 570 111L569 40L602 39L603 113Q603 163 557 163Q513 162 514 113ZM618 41L651 39L652 160L617 161Z",lA="M170 13L183 10Q196 27 210 9L223 12Q212 37 196 36Q180 36 170 13ZM206 3L222 -25L248 -23L222 5ZM553 28L571 -3L600 -2L571 30Z",pA=`<svg class="chu" viewBox="-10 -30 666 206" role="img" aria-label="Cắn Núi"><g class="bong" transform="translate(-3 6)"><path fill-rule="evenodd" d="${AA}"/><path d="${lA}"/></g><g transform="translate(-8 0)"><path class="net" fill-rule="evenodd" d="${AA}"/><path class="net" d="${lA}"/></g>${hA(1,"hd")}${hA(-1,"ht")}</svg>`;var Ma=B=>{let t=document.createElement("div");return t.innerHTML=B.trim(),t.firstChild},uA=B=>{B=Math.floor(B);let t=Math.floor(B/3600),e=Math.floor(B/60)%60,i=B%60;return(t?t+":"+String(e).padStart(2,"0"):e)+":"+String(i).padStart(2,"0")},hk='<svg viewBox="0 0 24 28"><path d="M4 3c3-2 5 0 8 0s5-2 8 0c3 3 2 8 .5 12C19 19 19 26 16.500 26S14 18 12 18s-2 8-4.500 8S5 19 3.500 15C2 11 1 6 4 3z"/></svg>',Za=class{constructor(t,e){this.lam=e,this.g=t,t.innerHTML=`
<div class="lop mo" id="mo"><div class="treo"><i class="chi"></i><i class="chi"></i><div class="bien"><p class="hieu">Nha khoa cụ Móm</p><h1>${pA}</h1><div class="nut" id="mo-nut"></div></div><div class="ham" id="mo-ham"></div></div></div>
<div class="lop hud" id="hud"><div id="cao"><b>0</b><i>m</i></div><div id="rang"></div><button id="b-dung" aria-label="Tạm dừng"><span></span><span></span></button><div id="can2"><i></i></div></div>
<div id="chang"><small></small><b></b></div><div id="nhac2"></div><div id="nui"></div><div id="nhac"></div>
<div class="lop dung" id="dung"><h2>Nghỉ tí</h2><div class="nut" id="dung-nut"></div></div>
<div class="lop ket" id="ket"><h2></h2><div id="ket-so"></div><div class="nut" id="ket-nut"></div></div>
<div class="lop hoi" id="hoi"><p></p><div class="nut" id="hoi-nut"></div></div><div id="den"></div><button id="b-kin" aria-label="Phủ kín màn hình"><svg viewBox="0 0 24 24"><path class="ra" d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/><path class="vao" d="M9 3v6H3M21 9h-6V3M15 21v-6h6M3 15h6v6"/></svg></button>`,t.querySelector("#b-kin").onclick=i=>{i.currentTarget.blur(),e("kin")},this.q=i=>t.querySelector("#"+i),this.q("b-dung").onclick=()=>e("dung"),this.hang=[],this.tNhac=0}nut(t,e){let i=this.q(t);i.innerHTML="";for(let[n,U,s]of e){let r=Ma(`<button class="${s||""}" id="b-${n}">${U}</button>`);r.onclick=a=>{a.stopPropagation(),this.lam(n)},r.onpointerenter=()=>this.lam("ro"),i.append(r)}}lop(t,e){if(this.q(t).classList.toggle("hien",e),e){let i=this.q(t).querySelector(".nut button");i&&this.camTay&&i.focus()}}mo(t){this.nut("mo-nut",t.leo?[["tiep","Leo tiếp","chinh"],["moi","Leo lại từ đầu"]]:[["choi","Leo thôi","chinh"]]),this.ham(t),this.q("mo").classList.remove("roi"),this.lop("mo",!0),this.lop("hud",!1)}vao(){let t=this.q("mo");t.classList.contains("hien")&&(t.classList.add("roi"),this.lop("mo",!1),setTimeout(()=>t.classList.remove("roi"),1100))}ham(t){let e=this.q("mo-ham");if(e.innerHTML="",!t.xongLan)return;e.append(Ma("<p>Chọn hàm răng cho lượt mới</p>"));let i=Ma('<div class="hang"></div>');for(let n in tn){let U=Ma(`<button class="the ${t.ham===n?"chon":""}" id="b-ham-${n}"><b>${tn[n].ten}</b><span>${tn[n].ta}</span><em>${t.kyLuc[n]?"Nhanh nhất "+uA(t.kyLuc[n]):"Chưa leo tới đỉnh"}</em></button>`);U.onclick=()=>this.lam("ham-"+n),i.append(U)}e.append(i)}dung(t){this.nut("dung-nut",[["tiep2","Leo tiếp","chinh"],["tieng","Tiếng: "+(t.tieng?"bật":"tắt")],["nhac","Nhạc: "+(t.nhac?"bật":"tắt")],["rung","Rung màn hình: "+(t.rung?"bật":"tắt")],["ve","Về màn đầu"]])}hoi(t,e){this.q("hoi").querySelector("p").textContent=t,this.nut("hoi-nut",e),this.lop("hoi",!0)}ket(t,e,i){this.q("ket").querySelector("h2").textContent="Hết đau rồi",this.q("ket-so").innerHTML=`<div><b>${uA(t.gio)}</b><span>${i?"nhanh nhất!":"giờ leo"}</span></div><div><b>${t.nga}</b><span>lần rơi</span></div><div><b>${t.chua.length}/6</b><span>thú hết đau răng</span></div>`,this.nut("ket-nut",[["ve","Chọn hàm răng khác","chinh"]]),this.lop("ket",!0)}soCao(t){let e=Math.max(0,Math.round(t));e!==this._c&&(this._c=e,this.q("cao").firstChild.textContent=e)}soRang(t){if(t!==this._r){let e=this._r!==void 0&&t>this._r;this._r=t,this.q("rang").innerHTML=t?hk.repeat(t):"",e&&this.q("rang").lastChild.classList.add("moi")}}chang(t,e){let i=this.q("chang");i.innerHTML=`<small>${t}</small><b>${e}</b>`,i.style.animationDelay=this.q("mo").classList.contains("roi")?".85s":"",i.classList.remove("chay"),i.offsetWidth,i.classList.add("chay")}chuong(t){let e=this.q("nhac2");e.textContent=t,e.classList.remove("chay"),e.offsetWidth,e.classList.add("chay")}noi(t,e=3){this.hang.length<2&&this.hang.push([t,e])}nhac(t){if(t===this._n)return;this._n=t;let e=this.q("nhac");t&&(e.innerHTML=t),e.classList.toggle("hien",!!t)}mot(t){let e=this.q("nui");if(this.tNoi>0){this.tNoi-=t,this.tNoi<=.25&&e.classList.remove("hien");return}if(this.hang.length){let[i,n]=this.hang.shift();e.textContent=i,e.classList.add("hien"),this.tNoi=n+.25}}den(t,e){let i=this.q("den");i.style.transitionDuration=(e??.35)+"s",i.style.opacity=t}};var mA=self.__B["bang-mp3.mp3"];var fA=self.__B["bat-mp3.mp3"];var xA=self.__B["can0-mp3.mp3"];var kA=self.__B["can1-mp3.mp3"];var IA=self.__B["can2-mp3.mp3"];var RA=self.__B["chuong-mp3.mp3"];var gA=self.__B["chuong2-mp3.mp3"];var $A=self.__B["co0-mp3.mp3"];var bA=self.__B["co1-mp3.mp3"];var MA=self.__B["co2-mp3.mp3"];var ZA=self.__B["co3-mp3.mp3"];var _A=self.__B["co4-mp3.mp3"];var SA=self.__B["cot-mp3.mp3"];var CA=self.__B["cu0-mp3.mp3"];var KA=self.__B["cu1-mp3.mp3"];var qA=self.__B["cu2-mp3.mp3"];var vA=self.__B["dap0-mp3.mp3"];var GA=self.__B["dap1-mp3.mp3"];var NA=self.__B["dap2-mp3.mp3"];var EA=self.__B["dau0-mp3.mp3"];var yA=self.__B["dau1-mp3.mp3"];var JA=self.__B["dau2-mp3.mp3"];var TA=self.__B["dau3-mp3.mp3"];var FA=self.__B["gio-mp3.mp3"];var WA=self.__B["hoet-mp3.mp3"];var jA=self.__B["keng0-mp3.mp3"];var zA=self.__B["keng1-mp3.mp3"];var HA=self.__B["keng2-mp3.mp3"];var LA=self.__B["lo0-mp3.mp3"];var OA=self.__B["lo1-mp3.mp3"];var PA=self.__B["men0-mp3.mp3"];var XA=self.__B["men1-mp3.mp3"];var VA=self.__B["men2-mp3.mp3"];var wA=self.__B["men3-mp3.mp3"];var QA=self.__B["men4-mp3.mp3"];var YA=self.__B["n1-mp3.mp3"];var DA=self.__B["n2-mp3.mp3"];var tl=self.__B["n3-mp3.mp3"];var el=self.__B["n4-mp3.mp3"];var il=self.__B["n5-mp3.mp3"];var nl=self.__B["ngay-mp3.mp3"];var Bl=self.__B["nho-mp3.mp3"];var Ul=self.__B["nut-mp3.mp3"];var sl=self.__B["phong0-mp3.mp3"];var rl=self.__B["phong1-mp3.mp3"];var al=self.__B["phong2-mp3.mp3"];var ol=self.__B["rau-mp3.mp3"];var dl=self.__B["ren0-mp3.mp3"];var cl=self.__B["ren1-mp3.mp3"];var hl=self.__B["ren2-mp3.mp3"];var Al=self.__B["ren3-mp3.mp3"];var ll=self.__B["rung-mp3.mp3"];var pl=self.__B["tho-mp3.mp3"];var ul=self.__B["thu0-mp3.mp3"];var ml=self.__B["thu1-mp3.mp3"];var fl=self.__B["thu2-mp3.mp3"];var xl=self.__B["tiu-mp3.mp3"];var kl=self.__B["tuot-mp3.mp3"];var Il=self.__B["tuyet0-mp3.mp3"];var Rl=self.__B["tuyet1-mp3.mp3"];var gl=self.__B["tuyet2-mp3.mp3"];var $l=self.__B["tuyet3-mp3.mp3"];var bl=self.__B["tuyet4-mp3.mp3"];var Ml=self.__B["ua-mp3.mp3"];var Zl=self.__B["va0-mp3.mp3"];var _l=self.__B["va1-mp3.mp3"];var Sl=self.__B["va2-mp3.mp3"];var Cl=self.__B["vai-mp3.mp3"];var Kl=self.__B["vo-mp3.mp3"];var DU={bang:mA,bat:fA,can0:xA,can1:kA,can2:IA,chuong:RA,chuong2:gA,co0:$A,co1:bA,co2:MA,co3:ZA,co4:_A,cot:SA,cu0:CA,cu1:KA,cu2:qA,dap0:vA,dap1:GA,dap2:NA,dau0:EA,dau1:yA,dau2:JA,dau3:TA,gio:FA,hoet:WA,keng0:jA,keng1:zA,keng2:HA,lo0:LA,lo1:OA,men0:PA,men1:XA,men2:VA,men3:wA,men4:QA,n1:YA,n2:DA,n3:tl,n4:el,n5:il,ngay:nl,nho:Bl,nut:Ul,phong0:sl,phong1:rl,phong2:al,rau:ol,ren0:dl,ren1:cl,ren2:hl,ren3:Al,rung:ll,tho:pl,thu0:ul,thu1:ml,thu2:fl,tiu:xl,tuot:kl,tuyet0:Il,tuyet1:Rl,tuyet2:gl,tuyet3:$l,tuyet4:bl,ua:Ml,va0:Zl,va1:_l,va2:Sl,vai:Cl,vo:Kl};var ql=["gio","rung"],vl=["n1","n2","n3","n4","n5"],{min:_I,max:SI,random:Gl,abs:CI}=Math,Nl=B=>{let t=atob(B.slice(B.indexOf(",")+1)),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e.buffer},_a=class{constructor(t){this.d=t,this.b={},this.nhom={},this.cu={},this.n={},this.bai=null;for(let e in DU){if(vl.includes(e))continue;let i=e.replace(/\d+$/,"");e!=="chuong2"&&(this.nhom[i]||=[]).push(e)}this.nhom.chuong2=["chuong2"],document.addEventListener("visibilitychange",()=>{this.c&&(document.hidden?this.c.suspend():this.c.resume())})}mo(){if(this.c){this.c.state==="suspended"&&!document.hidden&&this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.chinh=t.createDynamicsCompressor(),this.chinh.threshold.value=-12,this.chinh.ratio.value=4,this.chinh.connect(t.destination),this.hu=t.createGain(),this.hu.connect(this.chinh),this.am=t.createGain(),this.am.connect(this.chinh),this.loc=t.createBiquadFilter(),this.loc.type="lowpass",this.loc.frequency.value=18e3,this.loc.connect(this.am),this.dat();for(let e in DU)vl.includes(e)||t.decodeAudioData(Nl(DU[e])).then(i=>{let n=i.getChannelData(0),U=0;for(;!ql.includes(e)&&U<n.length&&CI(n[U])<.004;)U++;if(this.b[e]=[i,U/i.sampleRate],ql.includes(e)){let s=t.createBufferSource(),r=t.createGain();s.buffer=i,s.loop=!0,s.loopStart=.06,s.loopEnd=i.duration-.06,r.gain.value=0,s.connect(r),r.connect(this.hu),s.start(),this[e]=r,this[e+"S"]=s}}).catch(()=>{});this.muon&&this.nhac(this.muon,!0)}dat(){if(!this.c)return;let t=this.c.currentTime;this.hu.gain.setTargetAtTime(this.d.tieng?.9:0,t,.05),this.am.gain.setTargetAtTime(this.d.nhac?.42:0,t,.1)}phat(t,{to:e=1,cao:i=1,lech:n=.06,tre:U=0,x:s=0}={}){let r=this.nhom[t];if(!r)return;let a=r[Gl()*r.length|0];if(r.length>1&&a===this.cu[t]&&(a=r[(r.indexOf(a)+1)%r.length]),this.cu[t]=a,this.so&&this.so.push(["p",this.luc,a,e,i,s,U]),!this.c||!this.d.tieng)return;let o=this.b[a];if(!o)return;let h=this.c,c=h.createBufferSource(),d=h.createGain(),p=h.createStereoPanner?h.createStereoPanner():null;c.buffer=o[0],c.playbackRate.value=i*(1+(Gl()-.5)*2*n),d.gain.value=e,c.connect(d),p?(p.pan.value=SI(-.7,_I(.7,s)),d.connect(p),p.connect(this.hu)):d.connect(this.hu),c.start(h.currentTime+U,o[1]),this.dem=(this.dem||0)+1}nhac(t,e){if(this.muon===t&&!e||(this.muon=t,this.so&&this.so.push(["n",this.luc,t]),!this.c))return;let i=this.c,n=this.bai;if(n&&(n.g.gain.setTargetAtTime(0,i.currentTime,.9),setTimeout(()=>n.a.pause(),5e3),this.bai=null),!t)return;let U=this.n[t];if(!U){let s=new Audio(URL.createObjectURL(new Blob([Nl(DU["n"+t])],{type:"audio/mpeg"})));s.loop=t!==5;let r=i.createGain();r.gain.value=0,i.createMediaElementSource(s).connect(r),r.connect(this.loc),U=this.n[t]={a:s,g:r}}U.a.currentTime=0,U.a.play().catch(()=>{}),U.g.gain.cancelScheduledValues(i.currentTime),U.g.gain.setTargetAtTime(1,i.currentTime+.3,1.2),this.bai=U}nen(t,e,i=1,n=0){if(this.so&&this.so.push(["g",this.luc,t,e,i]),!this.gio||!this.rung)return;let U=this.c.currentTime;this.gio.gain.setTargetAtTime(t,U,.12),this.gioS.playbackRate.setTargetAtTime(i,U,.15),this.rung.gain.setTargetAtTime(e,U,.8),this.loc.frequency.setTargetAtTime(n?700:18e3,U,.2)}};var{sin:rB,cos:KI,min:hd,max:Ad,PI:qI,exp:pM}=Math,cd=B=>(B=hd(1,Ad(0,B)),B*B*(3-2*B)),Sa=class{constructor(t){this.g=t,this.t=-1,this.lan={}}mot1(t){return this.lan[t]?!1:this.lan[t]=!0}bat(){this.t=0,this.lan={}}tat(){if(this.t<0)return;this.t=-1;let{c:t,cu:e,rang:i,vat:n}=this.g;t.nui.manh.forEach(U=>U.visible=!0),[...t.nui.dai.map(U=>U[0]),...t.nui.thong,t.nui.reu].forEach(U=>U.visible=!0),t.an=!1,e.goc.visible=!0,i.m.visible=i.ham.visible=!0,n.daMo=n.moXong=!1,n.chuong.forEach(U=>U.q.parent.visible=!0),t.cam.fov=40,t.cam.updateProjectionMatrix()}anNui(){let{c:t,vat:e}=this.g;t.an=!0,t.nui.manh.forEach(i=>i.visible=!1),[...t.nui.dai.map(i=>i[0]),...t.nui.thong,t.nui.reu].forEach(i=>i.visible=!1),e.chuong.forEach(i=>i.q.parent.visible=!1),[...e.thu,...e.chim].forEach(i=>{i.g.visible=!1,i.r&&(i.r.visible=!1)}),e.rau.forEach(i=>i.m.visible=!1)}mot(t,e,i){let{c:n,cu:U,rang:s,vat:r,hat:a,tieng:o,gd:h}=this.g,c=r.dinh,d=this.t+=t,p=r.uMat;if(i.ketPhim=!0,i.an=!0,i.suong=.22,i.moXa=0,this.mot1("hud")&&h.lop("hud",!1),d<1.25){i.xa=.72,c.visible=!1,this.mot1("no")&&(o.phat("vo"),o.phat("nho"),a.lapLanh(2.4,204.7,.5,60),a.bui(2.4,204,0,1,30,2,[1,.95,.85]),n.c.rung=1,o.nhac(0)),d>1&&this.mot1("toi")&&h.den(1,.18);return}this.mot1("rong")&&(this.anNui(),h.den(0,.3),U.goc.visible=!1,o.phat("ren",{cao:.8}),h.noi("Khoan! Đếm đến ba đã...",1.5),r.moXong=!0);let u={x:13,y:146,z:-46};if(i.vui=0,i.cy=118,d<6.2){let $=d-1.25,m=2.1;if(i.mat=$<.3?.35:$<m?.55:1,i.nhinToi=$<m?[u.x*.5,150]:[this.p?.x*.4||0,188+((this.p?.y||188)-188)*.35],i.so=$>m,c.visible=!0,$<m){let R=cd($/m),S=rB($*(12+$*9))*.16*R;c.scale.set(1,.58,.9),c.position.set(u.x,u.y+R*3.5+Math.abs(S)*6,u.z),c.rotation.set(.12,-.25,-.1+S),($*7|0)!==this.k7&&(this.k7=$*7|0,o.phat("tiu",{to:.5+R*.4,cao:.6+R*.5})),n.c.rung=Ad(n.c.rung,R*.75),this.p=c.position.clone(),this.v=null}else{if(!this.v){this.v=new T(20,66,34),o.phat("bat"),o.phat("vo",{cao:1.2}),o.phat("dau",{to:1.2}),o.nhac(5),h.noi("Á!",1.1),n.c.rung=1.5;for(let R=0;R<70;R++){let S=Math.random()*6.28,q=10+Math.random()*46;a.mot1(u.x,u.y+12,u.z+6,KI(S)*q,rB(S)*q+14,Math.random()*30,1+Math.random()*1.2,2+Math.random()*3.5,[4,3.3,1.9],1,{kieu:2,g:-20,can:1})}}this.v.y-=30*t,c.position.addScaledVector(this.v,t),c.rotation.z-=t*5,c.rotation.x+=t*2.4,this.p=c.position}let k=cd($/4.9),_=Ad(1,1.05/(n.w/n.h));i.dat={p:[rB(.3)*40-14+k*8,158+k*5,172*_-k*14-28],n:[2,161+($>m?hd(8,($-m)*6):0),-60]},d>5.95&&this.mot1("toi2")&&h.den(1,.2);return}let x=d-6.2;this.mot1("luot")&&(h.den(0,.45),U.goc.visible=!0,U.dat0(),U.xoay=1,e.huong=1),i.klz=-44;let l=-13,A=166+rB(x*1.5)*.35+(1-cd(x/1.6))*-7,f=0;e.x=l,e.y=A,e.vx=e.vy=0,e.dat=.09,e.te=0,e.nx=0,e.ny=1,e.huong=1,e.gioX=-75-rB(x*7)*12,e.t=x,e.r={tt:"nghi",moc:[],x:l,y:A,dx:1,dy:0,gio:0,han:1};let M=rB(x*1.5+.6)*.07;c.visible=!0,c.scale.setScalar(.088),c.rotation.set(.55,0,qI/2+M,"ZXY"),c.position.set(l+2.5,A-1.14+M*2.5,.1),i.mat=.98,i.vui=x>.9?1:0,i.nhinToi=[l*.45,200],i.nhin=[.9,.12],i.cy=128,Math.random()<t*34&&a.mot1(l-2.4-Math.random()*1.5,A-1.1+(Math.random()-.5)*1.6,Math.random()*.8,-9-Math.random()*5,Math.random()-.5,0,1.1,.18+Math.random()*.25,[3,2.4,1.3],1,{kieu:2,can:.3}),x>1.1&&this.mot1("l1")&&(h.noi("Ơ... hết đau rồi.",2.4),o.phat("ua",{cao:.42,to:1.1})),x>4.2&&this.mot1("l2")&&(h.noi("Còn ba mươi mốt cái nữa, bác sĩ ơi.",3.6),o.phat("thu",{cao:.4})),x>8.2&&this.mot1("xong")&&this.g.xongKet();let I=n.w/n.h<1,Z=x*.05;i.dat={p:[l+(I?2.5:4.3)+rB(Z)*.8,A+1.6,I?21:10.5+hd(2.5,x*.3)],n:[l+(I?2.5:4.6),A+(I?0:1.7),-4]}}};var yl="can-nui";var El=()=>({v:1,leo:null,ham:"nhua",xongLan:0,kyLuc:{},thuDaChua:[],tieng:1,nhac:1,rung:1,biet:{}});function Jl(){try{let B=JSON.parse(localStorage.getItem(yl));if(B&&B.v===1)return{...El(),...B}}catch{}return El()}function aB(B){try{localStorage.setItem(yl,JSON.stringify(B))}catch{}}var{hypot:oB,min:xi,max:Ca,abs:ld,sin:GI,random:ts,PI:NI}=Math,Tl=["Có con gì cắn mắt cá tôi.","Bác sĩ à? Răng tôi ở trên cơ.","Leo nhẹ thôi, thắt lưng yếu lắm.","Đừng giật râu. Đau.","Má tôi sưng to không?","Trăm năm chưa đánh răng.","Khò... khò...","Khò... ư... đau...","Ơ, dậy rồi. Tới nơi rồi à?","Nhẹ tay nhé. Tôi sợ lắm."],Fl=["Á! Ai cắn đấy?","Đau!","Lại nữa à!","Ui da!","Buồn. Buồn. Á!","Răng ai sắc thế!"];(async()=>{let B=performance.now(),t=Kd(),e=Jl(),i=document.getElementById("c"),n=location.hash.includes("chup"),U=ss(t),s="mo",r=await ha.tao(t,i),a=new pa(r.S),o=new fa(r.S,a),h=new Ia(r.S,t),c=new ga(r.S),d=new _a(e),p=new $a(i),u=new Za(document.getElementById("ui"),Ie),x={c:r,cu:a,rang:o,vat:h,hat:c,tieng:d,gd:u,xongKet:F},l=new Sa(x),A=matchMedia("(pointer:coarse)").matches,f=A?[[1,4,2048,.85],[.85,4,1024,.7],[.72,4,1024,.5],[.6,2,1024,.35],[.48,0,1024,.35]]:[[1,4,2048,1],[.85,4,2048,1],[.74,2,1024,.8],[.62,0,1024,.6],[.5,0,1024,.35]],M=(()=>{try{let J=r.r.getContext(),w=J.getExtension("WEBGL_debug_renderer_info");return w?J.getParameter(w.UNMASKED_RENDERER_WEBGL):""}catch{return""}})(),I=0,Z=!1,$=A?1:/Mali|Adreno|PowerVR|SwiftShader|Basic Render|Intel(?!.*Arc)/i.test(M)?3:0,m=0,k=0,_=0,R=!1,S=()=>{let J=innerWidth,w=innerHeight,rt=xi(devicePixelRatio||1,A?3:2,Math.sqrt((A?26e5:23e5)/(J*w))),$t=f[$];r.hk.msaa!==$t[1]&&(r.hk.msaa=$t[1]),r.den.shadow.mapSize.x!==$t[2]&&r.datBong($t[2]),r.net=$t[3],r.co(J,w,rt*$t[0]),r.hk.net(A)};S(),addEventListener("resize",S),addEventListener("orientationchange",()=>setTimeout(S,200));let q=J=>{if(R||J>250||document.hidden||(m++,m<=0)||(k+=J,m<($?70:90)&&!(A&&m>=25&&k/m>32)))return;let w=k/m;if(m=k=0,w<=20.5){_=0,I=w<17.6?I+1:0,A&&$&&!Z&&I>2&&($--,I=0,S(),m=-15);return}Z=!0,_||=w,$<f.length-1?($=xi(f.length-1,$+(w>32?2:1)),S(),m=-15):(R=!0,w>_*.9&&($=1,S()))},v=new r.cam.position.constructor,K=(J,w)=>{v.set(J/innerWidth*2-1,1-w/innerHeight*2,.5).unproject(r.cam).sub(r.cam.position);let rt=-r.cam.position.z/v.z;return[r.cam.position.x+v.x*rt,r.cam.position.y+v.y*rt]};r.dongBo.push((J,w,rt)=>{for(let $t=0;$t<6;$t++){let ht=J.dau[$t],Zt=ue.uDau.value[$t];ht?Zt.set(ht.x,ht.y,ht.v,0):Zt.z=0}rt.camX=r.c.x,rt.camY=rt.ketPhim?1e4:r.c.y,rt.cy=r.troi.u.cy.value,a.mot(J,w,rt),o.mot(J,w,rt),h.mot(J,w,rt,c),c.mot(J,w,rt,r.cam,r.troi.t.chang)});let z=Object.create(U),E=Object.create(U.r),N=U.x,L=U.y,W=0,O=0,Q=0,Ut=0,bt=1,j={can:!1,ax:1,ay:.5,x:0,tha:!1},H=0,Bt=0,at=-1,st=-9,It=0,zt=0,ft=0,yt=3,Nt=0,Kt=0,ee=0,Et=0,Ze=!0,le={},ni=[],Me=(J,w)=>ni.push([J,w]),Bi=()=>{z=Object.create(U),E=Object.create(U.r),N=U.x,L=U.y,a.dat0(),c.rong?.()};function Ui(J){l.tat(),(J||!e.leo)&&(e.leo={chuong:-1,chua:[],nga:0,gio:0,ham:e.ham},aB(e)),t.ham=e.leo.ham,U=ss(t,e.leo),e.leo.chuong<0&&(U.x=t.dau[0],U.y=t.dau[1]),o.doi(t.ham),Bi(),u.vao(),u.lop("hud",!0),u._r=void 0,u.soRang(U.chua.length),s="choi",p.tat=!1,p.nhaHet(),U.giu=!0,at=-1,e.leo.chuong>=0&&(r.c.x=U.x,r.c.y=U.y,u.den(1,0),Me(.06,()=>u.den(0,.6)))}function si(){l.tat(),u.lop("dung",!1),u.lop("ket",!1),u.lop("hoi",!1),U=ss(t),Bi(),U.x=t.dau[0],U.y=t.dau[1],s="mo",p.tat=!0,r.c.x=U.x-3,r.c.y=U.y+2,u.mo(e),u.hang=[],u.nhac(""),d.nhac(1),u.den(0,.8)}function F(){let J=t.ham,w=!e.kyLuc[J]||U.gio<e.kyLuc[J];w&&(e.kyLuc[J]=U.gio),e.xongLan++,e.leo=null,aB(e),u.ket(U,e,w)}let Le=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),pe=!1;function fe(J){let w=document.documentElement;try{J&&!Le()?(w.requestFullscreen||w.webkitRequestFullscreen)?.call(w,{navigationUI:"hide"})?.catch?.(()=>{}):!J&&Le()&&(pe=!0,(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch?.(()=>{}))}catch{}}let xt=()=>{let J=Le();document.getElementById("b-kin").classList.toggle("dang",J),!J&&!pe&&s==="choi"&&Ie("dung"),pe=!1};document.fullscreenEnabled||document.webkitFullscreenEnabled?(document.addEventListener("fullscreenchange",xt),document.addEventListener("webkitfullscreenchange",xt)):document.getElementById("b-kin").remove();function Ie(J){if(J==="ro"){d.phat("nut",{to:.25,cao:1.5});return}d.mo(),d.phat("nut"),J==="choi"||J==="tiep"?(e.kin!==0&&fe(!0),Ui(!1)):J==="kin"?(e.kin=Le()?0:1,fe(e.kin),aB(e)):J==="moi"?u.hoi("Bỏ lượt đang leo, leo lại từ chân núi?",[["thoi","Thôi","chinh"],["moi2","Leo lại"]]):J==="moi2"?(u.lop("hoi",!1),Ui(!0)):J==="thoi"?u.lop("hoi",!1):J==="dung"&&s==="choi"?(s="dung",p.tat=!0,p.nhaHet(),Gt(),u.dung(e),u.camTay=p.kieu==="cam",u.lop("dung",!0)):(J==="tiep2"||J==="dung")&&s==="dung"?(s="choi",p.tat=!1,U.giu=!0,u.lop("dung",!1)):J==="ve"?si():["tieng","nhac","rung"].includes(J)?(e[J]=e[J]?0:1,d.dat(),aB(e),u.dung(e)):J.startsWith("ham-")&&(e.ham=J.slice(4),aB(e),u.ham(e),o.doi(e.ham))}let Gt=()=>{e.leo&&!U.xong&&(Object.assign(e.leo,{chuong:U.chuong,chua:[...U.chua],nga:U.nga,gio:U.gio}),aB(e))},Ft=J=>{e.biet[J]=(e.biet[J]||0)+1},C=J=>(J-r.c.x)/14,g=J=>{e.rung&&(r.c.rung=Ca(r.c.rung,J))},P=(J,w)=>{if(p.kieu==="cham"&&e.rung&&navigator.vibrate)try{navigator.vibrate(w)}catch{}},ot=(J,w)=>J===li?[[.16,.17,.22],2764088]:J===Je?[[.75,.9,1.05],11066608]:J===Mi?[[.95,.92,.85],15788244]:J===Xe?[[.4,.2,.08],4858896]:J===zi?[[.95,.4,.35],13650490]:w>98&&w<152?[[.95,1,1.1],14674677]:[[.72,.56,.4],10118710];function nt(){for(let J of U.sk){let w=ot(J.m??Lt,U.y);switch(J.k){case"phong":d.phat("phong",{to:.7}),a.nem=1;break;case"can":d.phat("can",{x:C(J.x),to:.95}),J.vat==="rau"?d.phat("rau"):J.vat||(c.bui(J.x,J.y,J.nx,J.ny,7,.6,w[0]),c.manh(J.x,J.y,J.nx,J.ny,5,.6,w[1]),J.m===Je&&d.phat("bang",{to:.6})),Ut=.035,le.can1||Ft("can"),J.vat==="cuoi"&&(u.noi("Khoan khoan khoan...",2.4),d.phat("ren",{cao:1.2}));break;case"keng":(it[1]=(it[1]||0)+1)<5&&(ut=J.m===Mi?"Men răng trơn lắm, tìm chỗ sâu mà cắn":"Đá đen cứng quá, cắn không nổi",tt=1.8),d.phat("keng",{x:C(J.x),to:.8}),c.lua(J.x,J.y,J.nx,J.ny),g(.18);break;case"hut":(it[0]=(it[0]||0)+1)<6&&(ut="Xa quá, răng không tới",tt=1.6),d.phat("keng",{to:.2,cao:1.7});break;case"nha":d.phat("lo",{to:.16,cao:1.6}),U.dat<=0&&oB(U.vx,U.vy)>9&&(a.lonNhao(-(U.vx>=0?1:-1)*6.5),d.phat("vai",{to:.5}));break;case"hat":{d.phat("dau",{to:1}),d.phat("lo",{to:.55}),ts()<.6&&d.phat("cu",{to:.55,tre:.12}),g(J.m===zi?1.05:.85),P(1,40),Ut=.075,c.bui(J.x,J.y,J.dx,J.dy,20,1.5,w[0]),c.manh(J.x,J.y,J.dx,J.dy,14,1.2,w[1]),a.lonNhao((J.dx>=0?-1:1)*9.5),Ft("hat"),st=H,(Et<1||ts()<.22&&u.hang.length===0)&&(u.noi(Fl[Et%Fl.length],1.6),Et++);break}case"tuot":d.phat("tuot"),c.bui(J.x,J.y,0,1,8,.7,[.8,.95,1.1]);break;case"va":J.v>6&&(d.phat("va",{to:xi(1,J.v/16),x:C(J.x)}),c.bui(J.x,J.y,J.nx,J.ny,xi(16,J.v|0),xi(1.4,J.v/13),ot(Lt,U.y)[0]),J.v>11&&g(xi(.55,J.v/34)));break;case"dap":d.phat("dap"),d.phat("cu",{to:.8,cao:.9}),g(.8),P(1,60),c.manh(U.x,U.y-.5,0,1,10,.8,ot(Lt,U.y)[1]),Ut=.06;break;case"het":if(J.loai==="thu"){d.phat("bat"),d.phat("thu",{tre:.2}),c.lapLanh(J.x,J.y,.9,34),g(.5),Ut=.09,Ft("nho");let rt=h.thu.find($t=>$t.v.id===J.id);rt&&(rt.vui=2.2),u.soRang(U.chua.length),u.chuong("Chỉ dài thêm!"),Gt()}else J.loai==="rau"&&(d.phat("nho"),d.phat("dau",{to:.6,cao:1.3}));break;case"chuong":{let rt=h.chuong[J.i];rt.v=9*(U.vx>=0?1:-1)+2,d.phat("chuong",{to:1,lech:0}),d.phat("chuong2",{to:.4,tre:.42,lech:0}),c.lapLanh(t.chuong[J.i].x,t.chuong[J.i].y+1.4,-.3,26),u.chuong(t.chuong[J.i].ten),Tl[J.i]&&Me(1.5,()=>s==="choi"&&l.t<0&&u.noi(Tl[J.i],2.8)),Gt();break}case"roi":d.phat("hoet",{to:.5,cao:.8}),u.den(1,0),Me(.13,()=>u.den(0,.45)),a.dat0(),r.c.x=U.x,r.c.y=U.y+1,N=U.x,L=U.y,Gt();break}}U.sk.length=0}let dt=J=>`<kbd>${J}</kbd>`,ut="",tt=0,et=0,lt=-9,G=0,it=[];function D(){if(tt>0&&s==="choi")return ut;if(s!=="choi"||U.xong)return"";let J=e.biet,w=U.r,rt=p.kieu,$t=w.tt==="can"&&w.cang&&U.dat<=0,ht=rt==="cham"?"Giữ ngón tay":rt==="cam"?"Giữ "+dt("A"):dt("Giữ chuột");if(U.y>199)return w.tt==="can"||oB(2.4-U.x,204.7-U.y)>8.2+U.chua.length*Dt.themTam?"":ht+" vào cục sâu đỏ trên đỉnh, đừng thả!";if((J.nho||0)<2){for(let Zt of t.vat)if(Zt.loai==="thu"&&!U.chua.includes(Zt.id)&&oB(Zt.rx-U.x,Zt.ry-U.y)<7.5)return w.vat===Zt?"Giữ chặt!":"Cắn cái răng đang nhức, giữ tới khi bật ra"}if(U.chuong<0){let Zt=rt==="cham"?"Nút tròn: đi, và lái lúc đang bay":rt==="cam"?"Cần trái: đi, và lái lúc đang bay":dt("A")+" "+dt("D")+" đi, và lái lúc đang bay",ae=H-et;if((J.hat||0)<1)return w.tt==="can"?"Đừng thả, chờ núi giật mình!":ht+" xuống đất";if((J.di||0)<1)return Zt;if(U.dat>0&&w.tt!=="can"){if(U.y<6.5&&U.x<10.5&&ae>5)return"Cắn đất, bay lên thì lái sang phải";if(U.y>6.5&&U.y<8&&ae>5)return U.x<14.2?"Cắn bệ đất này, bay lên thì lái sang phải":"Lùi về bệ đất vàng rồi cắn xuống";if(U.x<0&&U.y>11&&ae>3)return"Cắn đất, bay lên thì lái sang trái";if(U.y>11&&U.y<13&&ae>6||U.y>15&&ae>6)return"Bay sang trái, cắn mép đá bên kia"}}return H-et>28&&H-et<34&&U.dat>0?"Mũi tên chỉ hướng núi sẽ hất":U.chuong<0&&U.x>4&&U.y<7.5&&U.y>3&&(J.hat||0)<3?w.tt==="can"?"Đừng thả, chờ núi giật mình!":"Cắn xuống đất cho núi hất lên":$t&&(J.du||0)<2?rt==="cham"?"Gạt nút tròn để đu":rt==="cam"?"Gạt cần trái để đu":dt("A")+" "+dt("D")+" để đu":$t&&U.y>48&&U.y<100&&(J.giu||0)<2?rt==="cham"?"Kéo nút tròn xuống: treo yên, không bị kéo lên":rt==="cam"?dt("B")+" treo yên, không bị kéo lên":dt("S")+" treo yên, không bị kéo lên":""}function pt(J){H+=J;for(let Vt of p.sk.splice(0))if(Vt==="dung")Ie("dung");else if(Vt==="kieu")document.getElementById("ui").className=p.kieu;else if(Vt==="ok"&&s!=="choi")document.activeElement?.click?.();else if(Vt==="len"||Vt==="xuong"){let Oe=[...document.querySelectorAll(".lop.hien .nut button,.lop.hien .the")],tU=Oe.indexOf(document.activeElement);Oe.length&&Oe[(tU+(Vt==="len"?-1:1)+Oe.length)%Oe.length].focus()}if(s==="dung")return;for(let Vt=ni.length-1;Vt>=0;Vt--)(ni[Vt][0]-=J)<=0&&ni.splice(Vt,1)[0][1]();j=p.doc(K,U);let w=tn[t.ham];x.may&&(j=x.may(U)||j);let rt=1;if(l.t>=0&&l.t<1.25&&(rt=.3),U.xong&&l.t<0&&l.bat(),l.t<1.25)for(Ut>0&&(Ut-=J,rt=.04),Q+=xi(J,.1)*rt;Q>=Dt.dt;){Q-=Dt.dt,N=U.x,L=U.y,W=U.r.x,O=U.r.y;let Vt=U.nga;x.tung&&(j=x.tung(U)||j),s==="choi"?os(t,U,j):(U.t+=Dt.dt,os(t,U,{can:!1,ax:1,ay:.4,x:0})),x.ghi&&x.ghi(U,j),U.sk.length&&nt(),U.nga>Vt&&(N=U.x,L=U.y)}let $t=Q/Dt.dt;z.x=N+(U.x-N)*$t,z.y=L+(U.y-L)*$t,(U.r.tt==="bay"||U.r.tt==="ve"||U.r.tt==="can"&&U.r.vat)&&oB(U.r.x-W,U.r.y-O)<1.5?(E.x=W+(U.r.x-W)*$t,E.y=O+(U.r.y-O)*$t):(E.x=U.r.x,E.y=U.r.y),z.r=E;let Zt={huongHat:rs,caoPx:r.h*r.tl,net:r.net},ae=oB(j.ax,j.ay)||1;Zt.nhin=[j.ax/ae,j.ay/ae];let Ai=xi(1,ae/6);if(Zt.nhinMay=[Zt.nhin[0]*Ai,Zt.nhin[1]*Ai],s==="choi"&&!U.xong&&U.r.tt==="nghi"){let Vt=as(t,U,w,j.ax,j.ay,j.cham?Dt.hoTroCham:Dt.hoTro);if(Vt){if(Vt.duoc&&!Vt.vat){let Oe=t.dh.phap(Vt.x,Vt.y);Vt.huong=rs(Oe[0],Oe[1])}Zt.ngam=Vt}p.kieu==="cham"&&!p.ngon&&(Zt.ngam=null)}if(s==="mo"){let Vt=r.w/r.h<1,Oe=e.xongLan>0;Zt.toi=Vt?[U.x+.4,U.y+(Oe?7.4:4.2)]:[U.x-6.4,U.y+(Oe?1.6:2.6)],Zt.xa=Vt?1:.86,Zt.nhin=[.75,.75],Zt.lac=.1+GI(H*.12)*.12,Zt.an=!1}if(U.r.tt==="can"&&U.r.vat&&U.r.vat.loai!=="rau"&&U.r.vat.loai!=="chim"&&(Zt.rung=xi(1,U.r.gio/U.r.han)),U.r.vat?.loai==="cuoi"&&(Zt.xa=.85-.2*xi(1,U.r.gio/5),g(.2+.5*U.r.gio/5)),U.y>176&&U.y<205&&!U.xong&&!Zt.xa&&(Zt.xa=1.12),U.r.tt==="can"&&!U.r.vat&&U.r.m!==Je&&(Zt.xa=(Zt.xa||1)-.05*xi(1,U.r.gio/U.r.han)),l.t>=0&&l.mot(J,z,Zt),ct(J,j),x.mu||r.mot(z,J,Zt),u.mot(J),s==="choi"){let Vt=Math.max(...Ga.map((Oe,tU)=>U.y>=Oe.y-1.5?tU:0));Vt>at?(U.dat>0||at<0)&&(at=Vt,l.t<0&&(u.chang("Chặng "+(Vt+1),Ga[Vt].ten),d.nhac(Vt+1))):Vt<at-1&&(at=Vt),u.soCao(U.y*10),Bt+=J,Bt>8&&(Bt=0,Gt()),U.r.tt==="can"&&U.r.cang&&U.dat<=0&&j.x&&(Kt+=J,Kt>.9&&(Kt=-1,Ft("du"))),U.r.tt==="can"&&j.tha&&U.dat<=0&&(ee+=J,ee>.8&&(ee=-2,Ft("giu"))),(U.y>lt+.6||U.y<lt-14)&&(lt=U.y,et=H),tt-=J,j.x&&(e.biet.hat||0)>0&&(G+=J,G>.7&&(G=-1e9,Ft("di"))),u.nhac(D()),U.y<5&&(le.mat=0),h.daMo&&!le.mat&&!U.xong&&U.r.vat?.loai!=="cuoi"&&(le.mat=1,g(.5),d.phat("ren",{cao:.7,to:1.2}),u.noi("Ơ. Bác sĩ bé thế này á?",2.8))}else u.nhac("")}function ct(J,w){if(!d.c&&!d.so)return;let rt=U.r,$t=oB(U.vx,U.vy),ht=U.y,Zt=UU(U.t),ae=Ca(0,1-ld(ht-126)/26),Ai=ae*ld(Zt);if(d.nen(xi(.75,.05+(U.dat>0?0:$t/30)+ht/1500+Ai*.55),l.t>1?0:Ca(0,.42-ht/220),.75+$t/45+Ai*.35,s==="dung"?1:0),ae>.02&&l.t<0&&(Zt>.04&&ft<=.04&&d.phat("ngay",{to:ae*1.1,lech:.02}),Zt<-.03&&ft>=-.03&&d.phat("tho",{to:ae*.7})),ft=Zt,rt.tt==="can"&&rt.v>.5&&!w.tha&&oB(U.vx,U.vy)>1.2&&(It+=rt.v*J,It>.46&&(It=0,d.phat("cot",{to:.16,cao:1+xi(.5,rt.gio*.3)}))),rt.tt==="can"){let Vt=rt.gio/rt.han;Vt>.4&&(!rt.vat||rt.vat.loai==="thu"||rt.vat.loai==="cuoi")&&rt.m!==Je&&(Nt-=J,Nt<=0&&(Nt=.11-Vt*.06,d.phat("cot",{to:.2+Vt*.3,cao:1.7+Vt*.6}))),rt.vat?.loai==="cuoi"&&ts()<J*2.4&&d.phat("tiu",{to:.8,cao:.6+Vt*.6})}if(U.dat>0){let Vt=Math.floor(a.buocChan/NI);Vt!==zt&&(zt=Vt,ld(U.vx)>.5&&d.phat(ht>150?"men":ht>98?"tuyet":"co",{to:.5}))}s==="mo"&&(yt-=J,yt<=0&&(yt=9+ts()*5,d.phat("ren",{to:.8}),g(.3),innerWidth>innerHeight&&u.noi(Ze?"Ư... ư... đau quá...":["Ư ư...","Ai cứu với...","Nhức quá..."][ts()*3|0],2.6),Ze=!1))}document.getElementById("ui").className=p.kieu,addEventListener("pointerdown",()=>{d.mo(),d.nhac(d.muon||1)},!0),addEventListener("keydown",()=>d.mo(),!0),addEventListener("beforeunload",Gt),document.addEventListener("visibilitychange",()=>{document.hidden&&s==="choi"&&!U.xong&&!n&&Ie("dung")}),r.r.compile(r.S,r.cam),si();let At=0,qt=J=>{if(requestAnimationFrame(qt),x.tay)return;let w=At?J-At:16.7;At=J,pt(xi(.1,w/1e3)),s!=="dung"&&q(w)};requestAnimationFrame(qt),Object.defineProperties(x,Object.getOwnPropertyDescriptors({man:t,d:e,get s(){return U},get tt(){return s},vao:()=>j,get muc(){return $},set muc(J){$=J,R=!0,S()},khoa(){R=!0},khung:pt,lam:Ie,nhap:p,ket:l,S:Dt,buoc:os,ngam:as,dat(J,w,rt={}){Object.assign(U,{x:J,y:w,vx:0,vy:0},rt),U.r.tt="nghi",U.r.moc=[],N=J,L=w,a.dat0(),r.c.x=J,r.c.y=w;for(let $t=t.chuong.length-1;$t>=0;$t--)if(t.chuong[$t].y<=w){U.chuong=Ca(U.chuong,$t);break}},t:performance.now()-B})),window.__g=x})();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
