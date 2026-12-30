(()=>{var Yt={dt:.008333333333333333,g:21,bk:.5,tam:8.2,themTam:.6,bay:52,ve:60,thu:7.2,thuNhanh:26,Lmin:.8,di:4.4,diGia:34,du:9.5,trenKhong:7.5,vmax:25,dau:1.6,hat:15.2,hatDo:20,bang:.85,chun:62,chunCan:1.6,rau:3.2,nguDau:17,roiXa:12,hoTro:.16,hoTroCham:.3},Xt=0,xi=1,He=2,Ki=3,wi=4,ti=5,Jd=[!0,!1,!0,!1,!0,!0],cn={nhua:{ten:"Răng nhựa",ta:"Hàm cũ của cụ. Cái gì cũng vừa phải."},tho:{ten:"Răng thỏ",ta:"Núi giật mình nhanh gấp đôi. Chỉ ngắn hơn.",dau:.5,tam:.82},vang:{ten:"Răng vàng",ta:"Hất mạnh hơn hẳn. Cụ nặng hơn, đu chậm.",hat:1.28,du:.6,g:1.12},sat:{ten:"Răng sắt",ta:"Cắn được cả đá đen. Băng thì tuột ngay.",den:!0,bang:.25}};var As=(B,t)=>{let e=B*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295};function Fd(B,t){let e=Math.floor(B),i=Math.floor(t),n=B-e,U=t-i;return n=n*n*(3-2*n),U=U*U*(3-2*U),(As(e,i)*(1-n)+As(e+1,i)*n)*(1-U)+(As(e,i+1)*(1-n)+As(e+1,i+1)*n)*U}function lp(B,t,e){let i=1e9,n=!1;for(let U=0,s=B.length,r=s-1;U<s;r=U++){let a=B[U][0],o=B[U][1],c=B[r][0]-a,h=B[r][1]-o,d=t-a,p=e-o,u=(d*c+p*h)/(c*c+h*h);u=u<0?0:u>1?1:u;let k=d-c*u,l=p-h*u,A=k*k+l*l;A<i&&(i=A),o>e!=B[r][1]>e&&t<(B[r][0]-a)*(e-o)/(B[r][1]-o)+a&&(n=!n)}return i=Math.sqrt(i),n?-i:i}var ls=class{constructor(t){this.khoi=t,this.o=new Map,t.forEach((e,i)=>{let n=1e9,U=1e9,s=-1e9,r=-1e9;for(let[o,c]of e.p)n=Math.min(n,o),U=Math.min(U,c),s=Math.max(s,o),r=Math.max(r,c);e.hop=[n,U,s,r];let a=5+e.r;for(let o=Math.floor((U-a)/4);o<=Math.floor((r+a)/4);o++)for(let c=Math.floor((n-a)/4);c<=Math.floor((s+a)/4);c++){let h=c+o*4096;this.o.has(h)||this.o.set(h,[]),this.o.get(h).push(e)}}),this.m=0,this.k=null}d(t,e){let i=this.o.get(Math.floor(t/4)+Math.floor(e/4)*4096),n=5;if(!i)return n;let U=null;for(let s of i){let r=lp(s.p,t,e)-s.r;r<n&&(n=r,U=s)}if(!U)return n;if(this.m=U.m,this.k=U,n<1.2&&n>-1.2){let s=U.go??.22;n+=((Fd(t*.55+31,e*.55+7)-.5)*1.5+(Fd(t*1.7,e*1.7+50)-.5)*.6)*s}return n}phap(t,e){let n=this.d(t+.06,e)-this.d(t-.06,e),U=this.d(t,e+.06)-this.d(t,e-.06),s=Math.hypot(n,U)||1;return[n/s,U/s]}tia(t,e,i,n,U,s=0){let r=s;for(let a=0;a<160&&r<U;a++){let o=t+i*r,c=e+n*r,h=this.d(o,c);if(h<.02)return{x:o,y:c,t:r,m:this.m};r+=Math.max(h*.75,.025)}return null}};var{hypot:lg,sin:AU,cos:pp,min:pg,max:up,PI:lU,floor:ug}=Math,Xa=[],Me=(B,t,e=.35,i={})=>{Xa.push({m:B,p:t,r:e,...i})},de=(B,t,e,i,n=1.6,U=0,s)=>{let r=e-t,a=.35,o=t+a,c=e-a,h=i-a;U<0?Me(B,[[o-2,h],[c,h],[c-.2,h-n*.35],[c-r*.35,h-n*.8],[o-2,h-n*1.7]],a,s):U>0?Me(B,[[c+2,h],[o,h],[o+.2,h-n*.35],[o+r*.35,h-n*.8],[c+2,h-n*1.7]],a,s):Me(B,[[o,h],[c,h],[c-.15,h-n*.4],[c-r*.25,h-n],[o+r*.3,h-n*1.05],[o+.1,h-n*.45]],a,s)},Ii=(B,t,e,i,n,U=.35,s)=>Me(B,[[t+U,e+U],[i-U,e+U],[i-U,n-U],[t+U,n-U]],U,s),pU=(B,t,e=.55)=>Me(wi,[[B-e*.7,t-e*.5],[B+e*.7,t-e*.5],[B+e*.5,t+e*.2],[B-e*.5,t+e*.2]],.42,{go:0}),Yn=[],zd=[],Yi=(B,t,e,i=0)=>zd.push({x:B,y:t,ten:e,tren:i}),kB={go:.16},ye=B=>Me(xi,B,.4,kB);Me(Xt,[[-60,-40],[3,-40],[3,-.4],[-9,-.4],[-14,.4],[-19,2.6],[-26,4],[-60,7]],.4);Ii(Xt,2.6,-40,11,3.1,.4);Ii(xi,10.5,-40,40,6.5,.4,kB);Ii(Xt,11,5.4,13.9,6.9,.4);ye([[23,6],[60,6],[60,30],[21.6,30],[22.6,20],[24,14]]);de(Xt,14.8,19.6,11.4,1.5,0);de(Xt,1.2,8.8,15.6,1.9,0);ye([[-60,9.4],[-17,8.2],[-12.4,9.4],[-11.2,12],[-11.6,14],[-60,14]]);ye([[-60,5],[-26,4],[-25,10],[-60,10]]);Ii(Xt,-34,13.4,-9.8,15.8,.4);Yi(-13,15.8,"Mắt cá");de(Xt,-8.8,-4,12.1,1.4,0);de(Xt,-7,-3,20,1.5,0);Ii(xi,1.4,21.8,8,23.8,.4,kB);de(Xt,12.5,18,21.2,1.7,0);de(Xt,9.6,13.8,32.8,1.7,0);ye([[-60,15],[-15,15],[-13,20],[-14.5,25],[-12,31],[-60,31]]);de(Xt,-4.6,3.4,32,2,0);Yi(-.6,32,"Đầu gối");ye([[-60,30],[-12.6,30],[-11,40],[-60,41]]);ye([[27.4,34],[60,34],[60,45],[16.8,45],[16.4,42.6],[19.4,39.4],[26.6,39]]);Ii(Xt,19.6,29,60,34.4,.4);Ii(Xt,15.4,44.4,60,46.2,.4);de(Xt,7.2,10.6,37,1.3,0);de(Xt,-6.6,-2.4,43,1.5,0);de(Xt,4,7.6,49.6,1.3,0);Yi(20,46.2,"Thắt lưng");ye([[-60,40],[-14,40],[-12,46],[-13,53],[-60,53]]);Ii(xi,-2.6,55,9.8,57,.45,kB);Me(Xt,[[-60,52],[-13.4,52],[-8.8,54.4],[-9.6,57],[-60,57.6]],.4);ye([[24,46],[60,46],[60,63],[21.6,63],[20.4,58],[22.8,52]]);de(Xt,-8.6,-5,50.2,1.3,0);pU(-10.6,58);de(Xt,-7.4,-4.4,61,1.2,0);de(Xt,-5,1.6,65.4,1.8,0);Yi(-1.8,65.4,"Cằm");Ii(xi,3.6,72.6,24,74.8,.45,kB);ye([[21.8,62],[60,62],[60,84],[21,84],[20.2,78]]);de(Xt,14.4,19,65,1.4,0);de(Xt,-2.4,1.4,79,1.4,0);pU(17.2,75.2);ye([[-60,58],[-22,58],[-21,62.4],[-15,63.6],[-13.4,68],[-14.6,76],[-60,77]]);de(Xt,-9.6,-5.2,73.4,1.5,0);de(Xt,9,15,86,1.8,0);Yi(12.4,86,"Môi dưới");Ii(xi,-5.8,91.4,5.6,93.6,.45,kB);ye([[20.4,84],[60,84],[60,98.6],[20,98.6],[18,94.6],[21,89]]);de(Xt,-14.4,-9.4,90.2,1.6,0);ye([[-60,77],[-16,77],[-15.4,88],[-16.4,100],[-60,100]]);de(Xt,-11.2,-6.2,97.3,1.3,0);de(Xt,-2,2.2,84.4,1.3,0);de(Xt,-4.4,4.8,102.2,2,0);Yi(.4,102.2,"Ria mép");de(He,9.4,14,107,1.5,0);ye([[27.6,98],[60,98],[60,112],[19,112],[18.4,109],[20,106.6],[26.8,106.2]]);Ii(He,17.8,98.4,60,101.4,.4);de(Xt,6.8,11.2,117.4,1.6,0);de(Xt,1.4,5,109.4,1.3,0);ye([[-60,100],[-17.6,100],[-16,108],[-17,113],[-60,113]]);de(He,-6.4,-1.4,113.4,1.5,0);Ii(Xt,-40,112.4,-13.4,115.2,.45);Yi(-16.6,115.2,"Khoé môi");ye([[-10.8,119],[-7.6,118],[-6.8,125],[-7.4,133],[-10.6,133.6],[-11.8,126]]);ye([[-.6,121.4],[3.2,122.4],[4.2,127],[3,133.6],[-.8,133],[-1.6,126]]);de(Xt,-.6,3.4,135.2,1.5,0);de(Xt,6.6,11.4,136.4,1.6,0);ye([[20.6,112],[60,112],[60,136],[19.4,136],[18.6,130],[21.6,121]]);Ii(Xt,17.2,135.4,60,137.6,.45);Yi(20,137.6,"Hơi ngáy");ye([[-60,115],[-20,115],[-18,127],[-19.4,139],[-60,139]]);Ii(Xt,-40,138.4,-17.4,140.4,.45);de(He,6.4,10.6,143.6,1.4,0);de(He,-7.6,-3.2,148.6,1.4,0);ye([[-60,140],[-24,140],[-23,145],[-18.4,146.4],[-17,149],[-18,152],[-60,152]]);de(Xt,-20,-11.4,153.6,1.9,-1);pU(-6,156,.6);pU(-.6,157.4,.6);pU(6.4,157.2,.6);Me(Xt,[[-6.8,152.4],[10,152.2],[11.8,154.2],[9.4,154.9],[6.4,154.3],[3,155],[-.4,154.4],[-3.8,154.9],[-7.4,153.9]],1.1,{loi:1,go:.1});Me(Ki,[[-3.4,157],[8.6,157],[10.6,165],[11.4,173],[11,178.4],[6.8,178.6],[6.2,173.6],[-.6,172.4],[-1.6,176],[-5,176.6],[-6.4,171],[-5.8,163]],.6,{go:.06,rang:1});Me(ti,[[-6.6,164],[-5.4,163.6],[-5.2,165.8],[-6.4,166]],.45,{go:.3});Me(ti,[[-6.6,174.6],[-5.6,174.4],[-5.2,176.2],[-6,176.4]],.45,{go:.3});de(Xt,-22.6,-18.2,160.3,1.5,0);Yi(-20.4,160.3,"Kẽ răng",1);de(Xt,-16.4,-11.6,164.4,1.5,0);de(Xt,-15.8,-11.2,175.4,1.5,0);Yi(-13.4,175.4,"Nướu");Me(ti,[[-.4,172.6],[6,173.8],[5.4,174.8],[2.6,174.2],[0,173.8]],.4,{go:.3});Me(Ki,[[-4.6,182.6],[-1.8,182.8],[-1.4,188],[-2.6,193],[-5.8,192],[-6.4,186]],.6,{go:.06,rang:1});Me(Ki,[[7.4,184.4],[11.2,184.2],[12,190],[10.6,195.6],[7.6,196.4],[6.6,190]],.6,{go:.06,rang:1});Me(ti,[[-1.6,185.4],[-.9,185.4],[-.9,187.4],[-1.6,187.6]],.4,{go:.3});Me(ti,[[6.4,189.6],[7,189.4],[7,192],[6.4,192]],.4,{go:.3});Me(ti,[[-3.6,193],[-2.4,193],[-2.4,193.6],[-3.4,193.6]],.4,{go:.3});Me(Ki,[[.2,201.6],[4.6,201.6],[5.2,203.4],[2.4,204],[-.4,203.4]],.6,{go:.06,rang:1});Me(ti,[[-1.1,202.3],[-.2,202.1],[.5,203.6],[-.4,203.6]],.45,{go:.3});Me(ti,[[4.8,202.7],[5.4,202.9],[5.1,203.6],[4.4,203.6]],.45,{go:.3});Me(ti,[[-6.7,187.6],[-6.1,187.4],[-6,189.6],[-6.5,189.6]],.4,{go:.3});Me(ti,[[1.4,200.9],[3.4,200.9],[3.2,201.4],[1.6,201.4]],.4,{go:.3});de(Xt,-13.4,-9.8,183,1.4,0);de(ti,-7.2,-4,198.8,1.3,0,{go:.3});Me(ti,[[8,195.9],[10.2,195.5],[10,196.5],[8.4,196.8]],.4,{go:.3});var Oa=(B,t,e,i,n,U,s)=>{let r=n-B,a=U-t,o=r*e+a*i,c=r*r+a*a-o*o;return o<0||c>s*s?null:up(0,o-Math.sqrt(s*s-c))},Wd={de:[.27,1.14],khi:[.15,.9],trau:[.24,.98],coc:[.25,1],"cu-meo":[.26,.99],tuyet:[.07,1.14]},mp={de:"Dê",khi:"Khỉ",trau:"Trâu",coc:"Cóc","cu-meo":"Cú",tuyet:"Người tuyết"},xB=(B,t,e,i,n=1)=>Yn.push({loai:"thu",id:B,con:t,ten:mp[t],x:e,y:i,huong:n,rx:e+n*Wd[t][0],ry:i+Wd[t][1],an:U=>U.chua.includes(B),cham(U,s,r,a,o){return Oa(s,r,a,o,this.rx,this.ry,.6)},vitri(){return[this.rx,this.ry]},han:()=>1.5,khongThu:!0,het(U){return U.chua.push(B),[n*9,10]}}),Sn=(B,t,e)=>{let i=Yn.length;Yn.push({loai:"rau",id:i,x:B,y:t,h:e,chun:!0,an:n=>(n.dut?.[i]||-9)>n.t-5,cham(n,U,s,r,a){if(Math.abs(r)<.02)return null;let o=(B-U)/r;if(o<.3)return null;let c=s+a*o;return c<t-.4&&c>t-e-.25?o:null},vitri(n,U){return[B,U.yc]},can(n,U){U.yc=U.y},han:()=>3.2,het(n){return n.dut={...n.dut||{},[i]:n.t},null}})},Ld=(B,t,e,i,n,U=0)=>Yn.push({loai:"chim",id:Yn.length,x0:B,y0:t,x1:e,y1:i,chu:n,pha:U,o(s){let r=(s/n+U)*2*lU,a=(1-pp(r))/2;return[B+(e-B)*a,t+(i-t)*a+AU(r*3)*.25,(e-B)*AU(r)/2*2*lU/n,(i-t)*AU(r)/2*2*lU/n]},cham(s,r,a,o,c){let h=this.o(s.t);return Oa(r,a,o,c,h[0],h[1],.75)},vitri(s){return this.o(s.t)},han:()=>n*.62,het(){return null}});xB("de","de",-6.7,0,1);xB("khi","khi",25.4,34.4,-1);xB("trau","trau",-18.4,57.6,1);xB("coc","coc",25,101.6,-1);xB("cu","cu-meo",-21,140.5,1);xB("tuyet","tuyet",25,137.6,-1);Sn(7.8,55,4.8);Sn(3.6,55,5.6);Sn(-.8,55,5);Sn(8.2,72.6,6.4);Sn(12.4,72.6,5);Sn(-4,91.4,5.2);Sn(.4,91.4,6.4);Sn(4.2,91.4,6);Ld(14,141.4,-4,151,9,.1);Ld(-10.8,182,-9.4,191,7,.4);var jd=6.4,uU=B=>{let t=B%jd/jd;return t<.5?AU(t/.5*lU):t<.62?0:-.45*AU((t-.62)/.38*lU)},fp=[{x0:-6.8,x1:-.9,y0:113.6,y1:137,luc(B){return B.x<this.x0||B.x>this.x1||B.y<this.y0||B.y>this.y1?null:[0,uU(B.t)*44]}}];Yn.push({loai:"cuoi",id:"cuoi",x:2.4,y:204.8,an:B=>B.xong,cham(B,t,e,i,n){return Oa(t,e,i,n,2.4,204.7,.7)},vitri(){return[2.4,204.7]},khongThu:!0,han:()=>5,het(B){return B.xong=!0,[0,12]}});var Va=[{y:-99,ten:"Chân núi"},{y:48,ten:"Râu"},{y:104,ten:"Miệng ngáy"},{y:155,ten:"Chiếc răng"}];function Hd(){return{dh:new ls(Xa),khoi:Xa,vat:Yn,chuong:zd,gio:fp,dau:[-2.5,1],day:-20,ham:"nhua"}}var{hypot:Ai,min:Qn,max:gB,abs:Pa,sign:IB,sin:kp,cos:xp,atan2:Ip,PI:kg}=Math;function us(B,t={}){let e=cn[t.ham||"nhua"],i={t:0,x:B.dau[0],y:B.dau[1],vx:0,vy:0,dat:0,nx:0,ny:1,huong:1,r:{tt:"nghi",x:0,y:0,dx:0,dy:0,di:0,nx:0,ny:1,m:0,L:0,v:0,gio:0,han:0,moc:[],ve:null,trat:0},dau:[],chuong:t.chuong??-1,chua:t.chua?[...t.chua]:[],nga:t.nga||0,gio:t.gio||0,caoNhat:t.caoNhat||0,te:0,giu:!1,sk:[],xong:!1,ket:0,lung:0};if(i.chuong>=0){let n=B.chuong[i.chuong];i.x=n.x,i.y=n.y+1}return i}var Xd=(B,t)=>(Yt.tam+B.chua.length*Yt.themTam)*(t.tam||1),ms=(B,t)=>{let e=t>-.35?t+.4:t,i=Ai(B,e)||1;return[B/i,e/i]};function fs(B,t,e,i,n,U=Yt.hoTro){let s=B.dh,r=Xd(t,e),a=Ip(n,i),o=null,c=h=>Jd[h.m]||e.den&&h.m===xi;for(let h of[0,.2,-.2,.4,-.4,.6,-.6,.8,-.8,1,-1]){let d=a+h*U,p=xp(d),u=kp(d),k=s.tia(t.x,t.y,p,u,r),l=null,A=k?k.t:r;for(let f of B.vat){if(f.an&&f.an(t))continue;let M=f.cham(t,t.x,t.y,p,u,A);M!==null&&M<A&&(A=M,l=f)}if(l)return{x:t.x+p*A,y:t.y+u*A,dx:p,dy:u,t:A,vat:l,m:-1,duoc:!0};if(k){if(k.dx=p,k.dy=u,k.duoc=c(k),k.duoc)return k;o||(o=k)}}return o}function ks(B,t,e){let i=Yt.dt,n=B.dh,U=cn[B.ham||"nhua"],s=t.r;t.t+=i,t.xong||(t.gio+=i);let r=t.te>0;r&&(t.te-=i);for(let A of B.vat)A.chay&&A.chay(t,i);let a=e.can&&!t.giu;if(t.giu=e.can,a&&s.tt==="nghi"&&!t.xong){let A=fs(B,t,U,e.ax,e.ay,e.cham?Yt.hoTroCham:Yt.hoTro),f=Ai(e.ax,e.ay)||1;s.tt="bay",s.di=0,s.dich=A,s.dx=A?A.dx:e.ax/f,s.dy=A?A.dy:e.ay/f,s.x=t.x,s.y=t.y,t.sk.push({k:"phong"}),Pa(s.dx)>.1&&(t.huong=IB(s.dx))}if(s.tt==="bay"){s.di+=Yt.bay*i;let A=s.dich,f=A?A.t:Xd(t,U);if(!e.can)Dn(t,"thoi");else if(s.di>=f)if(!A)Dn(t,"hut"),t.sk.push({k:"hut"});else if(A.duoc)Rp(B,t,U,A);else{s.x=A.x,s.y=A.y;let M=n.phap(A.x,A.y);t.sk.push({k:"keng",x:A.x,y:A.y,nx:M[0],ny:M[1],m:A.m}),Dn(t,"keng")}else s.x=t.x+s.dx*s.di,s.y=t.y+s.dy*s.di}else if(s.tt==="ve"){let A=t.x-s.x,f=t.y-s.y,M=Ai(A,f),I=Yt.ve*i;M<I+.3?s.tt="nghi":(s.x+=A/M*I,s.y+=f/M*I)}else if(s.tt==="can")if(!e.can)t.sk.push({k:"nha",som:s.gio/s.han}),Dn(t);else{s.gio+=i;let A=s.vat;if(A){let f=A.vitri(t,s);s.x=f[0],s.y=f[1],s.vx=f[2]||0,s.vy=f[3]||0}s.gio>=s.han&&$p(B,t,U)}let o=r?0:e.x||0;o&&s.tt!=="can"&&(t.huong=IB(o));let c=s.tt==="can"&&s.cang;if(t.dat>0&&!(c&&t.vy>.5)){let A=o*Yt.di,f=t.ny,M=-t.nx,I=t.vx*f+t.vy*M,Z=gB(-Yt.diGia*i,Qn(Yt.diGia*i,A-I))*(r?.35:1);t.vx+=f*Z,t.vy+=M*Z}else if(c){let[A,f]=ps(t),M=A-t.x,I=f-t.y,Z=Ai(M,I)||1,$=I/Z,m=-M/Z,x=o*Yt.du*(U.du||1)*i;(m*x<0||Pa($)>.25)&&(t.vx+=$*x,t.vy+=m*x)}else t.vx+=o*Yt.trenKhong*i*(IB(o)===IB(t.vx)&&Pa(t.vx)>7?.15:1);t.vy-=Yt.g*(U.g||1)*i;let h=0,d=0;for(let A of B.gio){let f=A.luc(t);f&&(h+=f[0],d+=f[1])}t.gioX=h,t.gioY=d,t.vx+=h*i,t.vy+=d*i;let p=d?.75:.06;t.vx-=t.vx*p*i,t.vy-=t.vy*p*i,s.cang=!1,s.tt==="can"&&bp(B,t,i,e);let u=Ai(t.vx,t.vy);u>Yt.vmax&&(t.vx*=Yt.vmax/u,t.vy*=Yt.vmax/u),t.x+=t.vx*i,t.y+=t.vy*i,s.tt==="can"&&Zp(t),t.dat=gB(0,t.dat-i);for(let A=0;A<3;A++){let f=n.d(t.x,t.y)-Yt.bk;if(f>=0)break;let[M,I]=n.phap(t.x,t.y);t.x-=M*f,t.y-=I*f;let Z=t.vx*M+t.vy*I;if(Z<0){Z<-5&&t.sk.push({k:"va",v:-Z,x:t.x-M*.5,y:t.y-I*.5,nx:M,ny:I}),I>.55&&Z<-Yt.nguDau&&t.te<=0&&(t.te=.9,t.sk.push({k:"dap",v:-Z}));let $=I>.55?0:.12;t.vx-=M*Z*(1+$),t.vy-=I*Z*(1+$),n.m===Ki||n.m===He||I<.55&&(t.vx*=.995,t.vy*=.995)}I>.55&&(t.dat=.09,t.nx=M,t.ny=I)}for(let A of t.dau)s.tt==="can"&&s.cho===A||(A.v-=i*.3);t.dau=t.dau.filter(A=>A.v>0||A===s.cho),s.tt==="can"&&s.cho&&(s.cho.v=Qn(1,s.gio/s.han)),B.chuong.forEach((A,f)=>{f>t.chuong&&(Ai(t.x-A.x,t.y-A.y-.8)<2.1||A.tren&&t.dat>0&&t.y>A.y+.3)&&(t.chuong=f,t.sk.push({k:"chuong",i:f}))}),t.y>t.caoNhat&&(t.caoNhat=t.y);let k=B.chuong[t.chuong],l=k?k.y:B.dau[1];(t.y<l-Yt.roiXa||t.y<B.day)&&(t.nga++,t.sk.push({k:"roi",xa:l-t.y}),gp(B,t))}function gp(B,t){let e=B.chuong[t.chuong];t.x=e?e.x:B.dau[0],t.y=(e?e.y:B.dau[1])+1,t.vx=t.vy=0,t.r.tt="nghi",t.te=0,t.dau=[],t.giu=!0}function Dn(B,t){B.r.tt="ve",B.r.vat=null,B.r.moc=[],B.r.cho=null,B.r.vi=t}function Rp(B,t,e,i){let n=t.r;if(n.tt="can",n.gio=0,n.v=2,n.moc=[],n.vat=i.vat||null,n.m=i.m,n.cho=null,n.vx=n.vy=0,n.vat)n.x=i.x,n.y=i.y,n.nx=0,n.ny=1,n.han=n.vat.han(t,n,e),n.chun=!!n.vat.chun,n.vat.can?.(t,n);else{let U=B.dh.phap(i.x,i.y);if(n.x=i.x+U[0]*.05,n.y=i.y+U[1]*.05,n.nx=U[0],n.ny=U[1],n.chun=!1,n.han=i.m===wi?.12:i.m===He?Yt.bang*(e.bang||1):Yt.dau*(e.dau||1),i.m!==He){let s=t.dau.find(r=>Ai(r.x-n.x,r.y-n.y)<1.3);s?(n.gio=s.v*n.han*.8,s.x=n.x,s.y=n.y,s.nx=n.nx,s.ny=n.ny):(s={x:n.x,y:n.y,nx:n.nx,ny:n.ny,v:0},t.dau.push(s),t.dau.length>6&&t.dau.shift()),n.cho=s}}n.L=gB(Yt.Lmin,Ai(t.x-n.x,t.y-n.y)),t.sk.push({k:"can",x:n.x,y:n.y,nx:n.nx,ny:n.ny,m:i.m,vat:n.vat?.loai})}function $p(B,t,e){let i=t.r,n=i.vat;if(n){let a=n.het(t,i);t.sk.push({k:"het",loai:n.loai,x:i.x,y:i.y,id:n.id}),a&&(t.vx=a[0],t.vy=a[1]),Dn(t,"het");return}if(i.m===He){t.sk.push({k:"tuot",x:i.x,y:i.y}),Dn(t,"tuot");return}let[U,s]=ms(i.nx,i.ny),r=(i.m===wi?Yt.hatDo:Yt.hat)*(e.hat||1);t.vx=U*r,t.vy=s*r,t.dat=0,t.lung=t.t,t.sk.push({k:"hat",x:i.x,y:i.y,dx:U,dy:s,m:i.m}),i.cho&&(i.cho.v=1),Dn(t,"hat")}var ps=B=>{let t=B.r.moc;return t.length?[t[t.length-1].x,t[t.length-1].y]:[B.r.x,B.r.y]};function Od(B){let t=0,e=B.x,i=B.y;for(let n of B.moc)t+=Ai(n.x-e,n.y-i),e=n.x,i=n.y;return t}function bp(B,t,e,i){let n=t.r,U=B.dh,s=i.tha;!s&&!(n.vat&&n.vat.khongThu)?(n.v=Qn(Yt.thu,n.v+Yt.thuNhanh*e),n.L=gB(Yt.Lmin,n.L-n.v*e)):n.v=0;for(let p=0;p<2;p++){let[u,k]=ps(t),l=t.x-u,A=t.y-k,f=Ai(l,A);if(f<.5||n.moc.length>6)break;let M=-.03,I=null,Z=Math.ceil(f/.15);for(let _=2;_<Z-2;_++){let g=u+l*_/Z,S=k+A*_/Z,K=U.d(g,S);K<M&&(M=K,I=[g,S])}if(!I)break;let[$,m]=I;for(let _=0;_<6;_++){let g=U.d($,m)-.05;if(g>=-.005)break;let S=U.phap($,m);$-=S[0]*g,m-=S[1]*g}if(Ai($-u,m-k)<.12||Ai($-t.x,m-t.y)<.12)break;let x=($-u)*(t.y-m)-(m-k)*(t.x-$);n.moc.push({x:$,y:m,ben:IB(x)||1})}for(;n.moc.length;){let p=n.moc[n.moc.length-1],u=n.moc.length>1?n.moc[n.moc.length-2]:n,k=(p.x-u.x)*(t.y-p.y)-(p.y-u.y)*(t.x-p.x);if(IB(k)!==p.ben&&!Mp(U,u,t))n.moc.pop();else break}let[r,a]=ps(t),o=r-t.x,c=a-t.y,h=Ai(o,c)||1e-6,d=gB(.15,n.L-Od(n));if(h>d-.02){n.cang=!0;let p=o/h,u=c/h,k=(t.vx-n.vx)*p+(t.vy-n.vy)*u;if(n.chun){let l=Qn(75,(h-d)*Yt.chun)-k*Yt.chunCan;l>0&&(t.vx+=p*l*e,t.vy+=u*l*e)}else{let l=Qn(Yt.thu+3,s?0:n.v)+Qn(6,(h-d)*6);if(k<l){let A=Qn(l-k,k<0?1e9:60*e);t.vx+=p*A,t.vy+=u*A}}}}function Mp(B,t,e){let i=e.x-t.x,n=e.y-t.y,U=Ai(i,n),s=Math.ceil(U/.15);for(let r=2;r<s-2;r++)if(B.d(t.x+i*r/s,t.y+n*r/s)<-.03)return!0;return!1}function Zp(B){let t=B.r;if(t.chun)return;let[e,i]=ps(B),n=e-B.x,U=i-B.y,s=Ai(n,U),r=gB(.15,t.L-Od(t));if(s>r+.6){let a=(s-r-.6)/s;B.x+=n*a,B.y+=U*a}}var $r="187";var Cc=0,qo=1,qc=2;var dB=1,Kc=2,YB=3,jn=0,Je=1,Ee=2,cB=0,QB=1,Ko=2,vo=3,Go=4,br=5;var hB=100,vc=101,Gc=102,Ec=103,Nc=104,yc=200,Mr=201,Tc=202,Jc=203,Eo=204,XU=205,Fc=206,Wc=207,jc=208,zc=209,Lc=210,Hc=211,Xc=212,Oc=213,Vc=214,Os=0,Vs=1,Ps=2,JB=3,ws=4,Ys=5,Qs=6,Ds=7,No=0,Pc=1,wc=2,Ei=0,yo=1,To=2,Jo=3,Fo=4,Wo=5,jo=6,zo=7,Io="attached",Yc="detached",Lo=300,AB=301,DB=302,Zr=303,_r=304,FB=1e3,Di=1001,tr=1002,Oe=1003,Qc=1004;var OU=1005;var ei=1006,Sr=1007;var Oi=1008;var Ri=1009,Ho=1010,Xo=1011,tU=1012,Cr=1013,Ci=1014,qi=1015,$i=1016,qr=1017,Kr=1018,lB=1020,Oo=35902,Vo=35899,Po=1021,wo=1022,Ni=1023,fn=1026,In=1027,vr=1028,Gr=1029,zn=1030,Er=1031;var Nr=1033,VU=33776,PU=33777,wU=33778,YU=33779,yr=35840,Tr=35841,Jr=35842,Fr=35843,Wr=36196,jr=37492,zr=37496,Lr=37488,Hr=37489,QU=37490,Xr=37491,Or=37808,Vr=37809,Pr=37810,wr=37811,Yr=37812,Qr=37813,Dr=37814,ta=37815,ea=37816,ia=37817,na=37818,Ba=37819,Ua=37820,sa=37821,ra=36492,aa=36494,oa=36495,da=36283,ca=36284,DU=36285,ha=36286;var bU=2300,er=2301,Ls=2302,go=2303,Ro=2400,$o=2401,bo=2402;var Dc=3200;var Aa=0,th=1,gn="",li="srgb",BB="srgb-linear",MU="linear",ue="srgb";var Hs=7680;var eh=519,ih=512,nh=513,Bh=514,Yo=515,Uh=516,sh=517,Qo=518,Do=519,td=35044;var ed="300 es",Gi=2e3,WB=2001;function _p(B){for(let t=B.length-1;t>=0;--t)if(B[t]>=65535)return!0;return!1}function Sp(B){return ArrayBuffer.isView(B)&&!(B instanceof DataView)}function jB(B){return document.createElementNS("http://www.w3.org/1999/xhtml",B)}function rh(){let B=jB("canvas");return B.style.display="block",B}var Vd={},zB=null;function id(...B){let t="THREE."+B.shift();zB?zB("log",t,...B):console.log(t,...B)}function ah(B){let t=B[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=B[1];e&&e.isStackTrace?B[0]+=" "+e.getLocation():B[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return B}function Wt(...B){B=ah(B);let t="THREE."+B.shift();if(zB)zB("warn",t,...B);else{let e=B[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...B)}}function Ot(...B){B=ah(B);let t="THREE."+B.shift();if(zB)zB("error",t,...B);else{let e=B[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...B)}}function $U(...B){let t=B.join(" ");t in Vd||(Vd[t]=!0,Wt(...B))}function oh(B,t,e){return new Promise(function(i,n){function U(){switch(B.clientWaitSync(t,B.SYNC_FLUSH_COMMANDS_BIT,0)){case B.WAIT_FAILED:n();break;case B.TIMEOUT_EXPIRED:setTimeout(U,e);break;default:i()}}setTimeout(U,e)})}var dh={[Os]:Os,[Ps]:Qs,[ws]:ws,[JB]:Ys,[Vs]:Vs,[Qs]:Ps,[Ds]:Ds,[Ys]:JB},tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let U=n.indexOf(e);U!==-1&&n.splice(U,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let U=0,s=n.length;U<s;U++)n[U].call(this,t);t.target=null}}},Ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wa=Math.PI/180,ir=180/Math.PI;function Ln(){let B=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ui[B&255]+Ui[B>>8&255]+Ui[B>>16&255]+Ui[B>>24&255]+"-"+Ui[t&255]+Ui[t>>8&255]+"-"+Ui[t>>16&15|64]+Ui[t>>24&255]+"-"+Ui[e&63|128]+Ui[e>>8&255]+"-"+Ui[e>>16&255]+Ui[e>>24&255]+Ui[i&255]+Ui[i>>8&255]+Ui[i>>16&255]+Ui[i>>24&255]).toLowerCase()}function ae(B,t,e){return Math.max(t,Math.min(e,B))}function Cp(B,t){return(B%t+t)%t}function Ya(B,t,e){return(1-e)*B+e*t}function ch(B){return Math.pow(2,Math.floor(Math.log(B)/Math.LN2))}function nd(B){switch(B.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qp(B,t){if(t.constructor===Float32Array)return B;let e=nd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(B/e,-1)}function Kp(B,t){if(t.constructor===Float32Array)return B;let e=nd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(B*e)}var Nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),U=this.x-t.x,s=this.y-t.y;return this.x=U*i-s*n+t.x,this.y=U*n+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,U,s,r){let a=i[n+0],o=i[n+1],c=i[n+2],h=i[n+3],d=U[s+0],p=U[s+1],u=U[s+2],k=U[s+3];if(h!==k||a!==d||o!==p||c!==u){let l=a*d+o*p+c*u+h*k;l<0&&(d=-d,p=-p,u=-u,k=-k,l=-l);let A=1-r;if(l<.9995){let f=Math.acos(l),M=Math.sin(f);A=Math.sin(A*f)/M,r=Math.sin(r*f)/M,a=a*A+d*r,o=o*A+p*r,c=c*A+u*r,h=h*A+k*r}else{a=a*A+d*r,o=o*A+p*r,c=c*A+u*r,h=h*A+k*r;let f=1/Math.sqrt(a*a+o*o+c*c+h*h);a*=f,o*=f,c*=f,h*=f}}t[e]=a,t[e+1]=o,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,U,s){let r=i[n],a=i[n+1],o=i[n+2],c=i[n+3],h=U[s],d=U[s+1],p=U[s+2],u=U[s+3];return t[e]=r*u+c*h+a*p-o*d,t[e+1]=a*u+c*d+o*h-r*p,t[e+2]=o*u+c*p+r*d-a*h,t[e+3]=c*u-r*h-a*d-o*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,U=t._z,s=t._order,r=Math.cos,a=Math.sin,o=r(i/2),c=r(n/2),h=r(U/2),d=a(i/2),p=a(n/2),u=a(U/2);switch(s){case"XYZ":this._x=d*c*h+o*p*u,this._y=o*p*h-d*c*u,this._z=o*c*u+d*p*h,this._w=o*c*h-d*p*u;break;case"YXZ":this._x=d*c*h+o*p*u,this._y=o*p*h-d*c*u,this._z=o*c*u-d*p*h,this._w=o*c*h+d*p*u;break;case"ZXY":this._x=d*c*h-o*p*u,this._y=o*p*h+d*c*u,this._z=o*c*u+d*p*h,this._w=o*c*h-d*p*u;break;case"ZYX":this._x=d*c*h-o*p*u,this._y=o*p*h+d*c*u,this._z=o*c*u-d*p*h,this._w=o*c*h+d*p*u;break;case"YZX":this._x=d*c*h+o*p*u,this._y=o*p*h+d*c*u,this._z=o*c*u-d*p*h,this._w=o*c*h-d*p*u;break;case"XZY":this._x=d*c*h-o*p*u,this._y=o*p*h-d*c*u,this._z=o*c*u+d*p*h,this._w=o*c*h+d*p*u;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],U=e[8],s=e[1],r=e[5],a=e[9],o=e[2],c=e[6],h=e[10],d=i+r+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-a)*p,this._y=(U-o)*p,this._z=(s-n)*p}else if(i>r&&i>h){let p=2*Math.sqrt(1+i-r-h);this._w=(c-a)/p,this._x=.25*p,this._y=(n+s)/p,this._z=(U+o)/p}else if(r>h){let p=2*Math.sqrt(1+r-i-h);this._w=(U-o)/p,this._x=(n+s)/p,this._y=.25*p,this._z=(a+c)/p}else{let p=2*Math.sqrt(1+h-i-r);this._w=(s-n)/p,this._x=(U+o)/p,this._y=(a+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,U=t._z,s=t._w,r=e._x,a=e._y,o=e._z,c=e._w;return this._x=i*c+s*r+n*o-U*a,this._y=n*c+s*a+U*r-i*o,this._z=U*c+s*o+i*a-n*r,this._w=s*c-i*r-n*a-U*o,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,U=t._z,s=t._w,r=this.dot(t);r<0&&(i=-i,n=-n,U=-U,s=-s,r=-r);let a=1-e;if(r<.9995){let o=Math.acos(r),c=Math.sin(o);a=Math.sin(a*o)/c,e=Math.sin(e*o)/c,this._x=this._x*a+i*e,this._y=this._y*a+n*e,this._z=this._z*a+U*e,this._w=this._w*a+s*e,this._onChangeCallback()}else this._x=this._x*a+i*e,this._y=this._y*a+n*e,this._z=this._z*a+U*e,this._w=this._w*a+s*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),U=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),U*Math.sin(e),U*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,U=t.elements;return this.x=U[0]*e+U[3]*i+U[6]*n,this.y=U[1]*e+U[4]*i+U[7]*n,this.z=U[2]*e+U[5]*i+U[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,U=t.elements,s=1/(U[3]*e+U[7]*i+U[11]*n+U[15]);return this.x=(U[0]*e+U[4]*i+U[8]*n+U[12])*s,this.y=(U[1]*e+U[5]*i+U[9]*n+U[13])*s,this.z=(U[2]*e+U[6]*i+U[10]*n+U[14])*s,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,U=t.x,s=t.y,r=t.z,a=t.w,o=2*(s*n-r*i),c=2*(r*e-U*n),h=2*(U*i-s*e);return this.x=e+a*o+s*h-r*c,this.y=i+a*c+r*o-U*h,this.z=n+a*h+U*c-s*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,U=t.elements;return this.x=U[0]*e+U[4]*i+U[8]*n,this.y=U[1]*e+U[5]*i+U[9]*n,this.z=U[2]*e+U[6]*i+U[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,U=t.z,s=e.x,r=e.y,a=e.z;return this.x=n*a-U*r,this.y=U*s-i*a,this.z=i*r-n*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qa=new J,Pd=new ri,Pt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,U,s,r,a,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,U,s,r,a,o)}set(t,e,i,n,U,s,r,a,o){let c=this.elements;return c[0]=t,c[1]=n,c[2]=r,c[3]=e,c[4]=U,c[5]=a,c[6]=i,c[7]=s,c[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,U=this.elements,s=i[0],r=i[3],a=i[6],o=i[1],c=i[4],h=i[7],d=i[2],p=i[5],u=i[8],k=n[0],l=n[3],A=n[6],f=n[1],M=n[4],I=n[7],Z=n[2],$=n[5],m=n[8];return U[0]=s*k+r*f+a*Z,U[3]=s*l+r*M+a*$,U[6]=s*A+r*I+a*m,U[1]=o*k+c*f+h*Z,U[4]=o*l+c*M+h*$,U[7]=o*A+c*I+h*m,U[2]=d*k+p*f+u*Z,U[5]=d*l+p*M+u*$,U[8]=d*A+p*I+u*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],U=t[3],s=t[4],r=t[5],a=t[6],o=t[7],c=t[8];return e*s*c-e*r*o-i*U*c+i*r*a+n*U*o-n*s*a}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],U=t[3],s=t[4],r=t[5],a=t[6],o=t[7],c=t[8],h=c*s-r*o,d=r*a-c*U,p=o*U-s*a,u=e*h+i*d+n*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let k=1/u;return t[0]=h*k,t[1]=(n*o-c*i)*k,t[2]=(r*i-n*s)*k,t[3]=d*k,t[4]=(c*e-n*a)*k,t[5]=(n*U-r*e)*k,t[6]=p*k,t[7]=(i*a-o*e)*k,t[8]=(s*e-i*U)*k,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,U,s,r){let a=Math.cos(U),o=Math.sin(U);return this.set(i*a,i*o,-i*(a*s+o*r)+s+t,-n*o,n*a,-n*(-o*s+a*r)+r+e,0,0,1),this}scale(t,e){return $U("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Da.makeScale(t,e)),this}rotate(t){return $U("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return $U("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Da=new Pt,wd=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vp(){let B={enabled:!0,workingColorSpace:BB,spaces:{},convert:function(n,U,s){return this.enabled===!1||U===s||!U||!s||(this.spaces[U].transfer===ue&&(n.r=mn(n.r),n.g=mn(n.g),n.b=mn(n.b)),this.spaces[U].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[U].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ue&&(n.r=TB(n.r),n.g=TB(n.g),n.b=TB(n.b))),n},workingToColorSpace:function(n,U){return this.convert(n,this.workingColorSpace,U)},colorSpaceToWorking:function(n,U){return this.convert(n,U,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===gn?MU:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,U=this.workingColorSpace){return n.fromArray(this.spaces[U].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,U,s){return n.copy(this.spaces[s].fromXYZ).multiply(this.spaces[U].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return B.define({[BB]:{primaries:t,whitePoint:i,transfer:MU,toXYZ:wd,fromXYZ:Yd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:wd,fromXYZ:Yd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),B}var re=vp();function mn(B){return B<.04045?B*.0773993808:Math.pow(B*.9478672986+.0521327014,2.4)}function TB(B){return B<.0031308?B*12.92:1.055*Math.pow(B,.41666)-.055}var RB,nr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{RB===void 0&&(RB=jB("canvas")),RB.width=t.width,RB.height=t.height;let n=RB.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=RB}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jB("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),U=n.data;for(let s=0;s<U.length;s++)U[s]=mn(U[s]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mn(e[i]/255)*255):e[i]=mn(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gp=0,LB=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ln(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let U;if(Array.isArray(n)){U=[];for(let s=0,r=n.length;s<r;s++)n[s].isDataTexture?U.push(to(n[s].image)):U.push(to(n[s]))}else U=to(n);i.url=U}return e||(t.images[this.uuid]=i),i}};function to(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap?nr.getDataURL(B):B.data?{data:Array.from(B.data),width:B.width,height:B.height,type:B.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Ep=0,eo=new J,ui=class B extends tn{constructor(t=B.DEFAULT_IMAGE,e=B.DEFAULT_MAPPING,i=Di,n=Di,U=ei,s=Oi,r=Ni,a=Ri,o=B.DEFAULT_ANISOTROPY,c=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Ln(),this.name="",this.source=new LB(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=U,this.minFilter=s,this.anisotropy=o,this.format=r,this.internalFormat=null,this.type=a,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eo).x}get height(){return this.source.getSize(eo).y}get depth(){return this.source.getSize(eo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case FB:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case tr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case FB:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case tr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=Lo;ui.DEFAULT_ANISOTROPY=1;var le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,U=this.w,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n+s[12]*U,this.y=s[1]*e+s[5]*i+s[9]*n+s[13]*U,this.z=s[2]*e+s[6]*i+s[10]*n+s[14]*U,this.w=s[3]*e+s[7]*i+s[11]*n+s[15]*U,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,U,a=t.elements,o=a[0],c=a[4],h=a[8],d=a[1],p=a[5],u=a[9],k=a[2],l=a[6],A=a[10];if(Math.abs(c-d)<.01&&Math.abs(h-k)<.01&&Math.abs(u-l)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+k)<.1&&Math.abs(u+l)<.1&&Math.abs(o+p+A-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(o+1)/2,I=(p+1)/2,Z=(A+1)/2,$=(c+d)/4,m=(h+k)/4,x=(u+l)/4;return M>I&&M>Z?M<.01?(i=0,n=.707106781,U=.707106781):(i=Math.sqrt(M),n=$/i,U=m/i):I>Z?I<.01?(i=.707106781,n=0,U=.707106781):(n=Math.sqrt(I),i=$/n,U=x/n):Z<.01?(i=.707106781,n=.707106781,U=0):(U=Math.sqrt(Z),i=m/U,n=x/U),this.set(i,n,U,e),this}let f=Math.sqrt((l-u)*(l-u)+(h-k)*(h-k)+(d-c)*(d-c));return Math.abs(f)<.001&&(f=1),this.x=(l-u)/f,this.y=(h-k)/f,this.z=(d-c)/f,this.w=Math.acos((o+p+A-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Br=class extends tn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let n=i.count;for(let U=0;U<n;U++)this.textures[U]=new ui({width:t,height:e,depth:i.depth}),this.textures[U].isRenderTargetTexture=!0,this.textures[U].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,U=this.textures.length;n<U;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new LB(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends Br{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ZU=class extends ui{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ur=class extends ui{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Dt=class B{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,U,s,r,a,o,c,h,d,p,u,k,l){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,U,s,r,a,o,c,h,d,p,u,k,l)}set(t,e,i,n,U,s,r,a,o,c,h,d,p,u,k,l){let A=this.elements;return A[0]=t,A[4]=e,A[8]=i,A[12]=n,A[1]=U,A[5]=s,A[9]=r,A[13]=a,A[2]=o,A[6]=c,A[10]=h,A[14]=d,A[3]=p,A[7]=u,A[11]=k,A[15]=l,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new B().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/$B.setFromMatrixColumn(t,0).length(),U=1/$B.setFromMatrixColumn(t,1).length(),s=1/$B.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*U,e[5]=i[5]*U,e[6]=i[6]*U,e[7]=0,e[8]=i[8]*s,e[9]=i[9]*s,e[10]=i[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,U=t.z,s=Math.cos(i),r=Math.sin(i),a=Math.cos(n),o=Math.sin(n),c=Math.cos(U),h=Math.sin(U);if(t.order==="XYZ"){let d=s*c,p=s*h,u=r*c,k=r*h;e[0]=a*c,e[4]=-a*h,e[8]=o,e[1]=p+u*o,e[5]=d-k*o,e[9]=-r*a,e[2]=k-d*o,e[6]=u+p*o,e[10]=s*a}else if(t.order==="YXZ"){let d=a*c,p=a*h,u=o*c,k=o*h;e[0]=d+k*r,e[4]=u*r-p,e[8]=s*o,e[1]=s*h,e[5]=s*c,e[9]=-r,e[2]=p*r-u,e[6]=k+d*r,e[10]=s*a}else if(t.order==="ZXY"){let d=a*c,p=a*h,u=o*c,k=o*h;e[0]=d-k*r,e[4]=-s*h,e[8]=u+p*r,e[1]=p+u*r,e[5]=s*c,e[9]=k-d*r,e[2]=-s*o,e[6]=r,e[10]=s*a}else if(t.order==="ZYX"){let d=s*c,p=s*h,u=r*c,k=r*h;e[0]=a*c,e[4]=u*o-p,e[8]=d*o+k,e[1]=a*h,e[5]=k*o+d,e[9]=p*o-u,e[2]=-o,e[6]=r*a,e[10]=s*a}else if(t.order==="YZX"){let d=s*a,p=s*o,u=r*a,k=r*o;e[0]=a*c,e[4]=k-d*h,e[8]=u*h+p,e[1]=h,e[5]=s*c,e[9]=-r*c,e[2]=-o*c,e[6]=p*h+u,e[10]=d-k*h}else if(t.order==="XZY"){let d=s*a,p=s*o,u=r*a,k=r*o;e[0]=a*c,e[4]=-h,e[8]=o*c,e[1]=d*h+k,e[5]=s*c,e[9]=p*h-u,e[2]=u*h-p,e[6]=r*c,e[10]=k*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,yp)}lookAt(t,e,i){let n=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Cn.crossVectors(i,Mi),Cn.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Cn.crossVectors(i,Mi)),Cn.normalize(),xs.crossVectors(Mi,Cn),n[0]=Cn.x,n[4]=xs.x,n[8]=Mi.x,n[1]=Cn.y,n[5]=xs.y,n[9]=Mi.y,n[2]=Cn.z,n[6]=xs.z,n[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,U=this.elements,s=i[0],r=i[4],a=i[8],o=i[12],c=i[1],h=i[5],d=i[9],p=i[13],u=i[2],k=i[6],l=i[10],A=i[14],f=i[3],M=i[7],I=i[11],Z=i[15],$=n[0],m=n[4],x=n[8],_=n[12],g=n[1],S=n[5],K=n[9],v=n[13],q=n[2],z=n[6],N=n[10],E=n[14],L=n[3],F=n[7],H=n[11],w=n[15];return U[0]=s*$+r*g+a*q+o*L,U[4]=s*m+r*S+a*z+o*F,U[8]=s*x+r*K+a*N+o*H,U[12]=s*_+r*v+a*E+o*w,U[1]=c*$+h*g+d*q+p*L,U[5]=c*m+h*S+d*z+p*F,U[9]=c*x+h*K+d*N+p*H,U[13]=c*_+h*v+d*E+p*w,U[2]=u*$+k*g+l*q+A*L,U[6]=u*m+k*S+l*z+A*F,U[10]=u*x+k*K+l*N+A*H,U[14]=u*_+k*v+l*E+A*w,U[3]=f*$+M*g+I*q+Z*L,U[7]=f*m+M*S+I*z+Z*F,U[11]=f*x+M*K+I*N+Z*H,U[15]=f*_+M*v+I*E+Z*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],U=t[12],s=t[1],r=t[5],a=t[9],o=t[13],c=t[2],h=t[6],d=t[10],p=t[14],u=t[3],k=t[7],l=t[11],A=t[15],f=a*p-o*d,M=r*p-o*h,I=r*d-a*h,Z=s*p-o*c,$=s*d-a*c,m=s*h-r*c;return e*(k*f-l*M+A*I)-i*(u*f-l*Z+A*$)+n*(u*M-k*Z+A*m)-U*(u*I-k*$+l*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],U=t[1],s=t[5],r=t[9],a=t[2],o=t[6],c=t[10];return e*(s*c-r*o)-i*(U*c-r*a)+n*(U*o-s*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],U=t[3],s=t[4],r=t[5],a=t[6],o=t[7],c=t[8],h=t[9],d=t[10],p=t[11],u=t[12],k=t[13],l=t[14],A=t[15],f=e*r-i*s,M=e*a-n*s,I=e*o-U*s,Z=i*a-n*r,$=i*o-U*r,m=n*o-U*a,x=c*k-h*u,_=c*l-d*u,g=c*A-p*u,S=h*l-d*k,K=h*A-p*k,v=d*A-p*l,q=f*v-M*K+I*S+Z*g-$*_+m*x;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/q;return t[0]=(r*v-a*K+o*S)*z,t[1]=(n*K-i*v-U*S)*z,t[2]=(k*m-l*$+A*Z)*z,t[3]=(d*$-h*m-p*Z)*z,t[4]=(a*g-s*v-o*_)*z,t[5]=(e*v-n*g+U*_)*z,t[6]=(l*I-u*m-A*M)*z,t[7]=(c*m-d*I+p*M)*z,t[8]=(s*K-r*g+o*x)*z,t[9]=(i*g-e*K-U*x)*z,t[10]=(u*$-k*I+A*f)*z,t[11]=(h*I-c*$-p*f)*z,t[12]=(r*_-s*S-a*x)*z,t[13]=(e*S-i*_+n*x)*z,t[14]=(k*M-u*Z-l*f)*z,t[15]=(c*Z-h*M+d*f)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,U=t.z;return e[0]*=i,e[4]*=n,e[8]*=U,e[1]*=i,e[5]*=n,e[9]*=U,e[2]*=i,e[6]*=n,e[10]*=U,e[3]*=i,e[7]*=n,e[11]*=U,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),U=1-i,s=t.x,r=t.y,a=t.z,o=U*s,c=U*r;return this.set(o*s+i,o*r-n*a,o*a+n*r,0,o*r+n*a,c*r+i,c*a-n*s,0,o*a-n*r,c*a+n*s,U*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,U,s){return this.set(1,i,U,0,t,1,s,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,U=e._x,s=e._y,r=e._z,a=e._w,o=U+U,c=s+s,h=r+r,d=U*o,p=U*c,u=U*h,k=s*c,l=s*h,A=r*h,f=a*o,M=a*c,I=a*h,Z=i.x,$=i.y,m=i.z;return n[0]=(1-(k+A))*Z,n[1]=(p+I)*Z,n[2]=(u-M)*Z,n[3]=0,n[4]=(p-I)*$,n[5]=(1-(d+A))*$,n[6]=(l+f)*$,n[7]=0,n[8]=(u+M)*m,n[9]=(l-f)*m,n[10]=(1-(d+k))*m,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let U=this.determinantAffine();if(U===0)return i.set(1,1,1),e.identity(),this;let s=$B.set(n[0],n[1],n[2]).length(),r=$B.set(n[4],n[5],n[6]).length(),a=$B.set(n[8],n[9],n[10]).length();U<0&&(s=-s),Fi.copy(this);let o=1/s,c=1/r,h=1/a;return Fi.elements[0]*=o,Fi.elements[1]*=o,Fi.elements[2]*=o,Fi.elements[4]*=c,Fi.elements[5]*=c,Fi.elements[6]*=c,Fi.elements[8]*=h,Fi.elements[9]*=h,Fi.elements[10]*=h,e.setFromRotationMatrix(Fi),i.x=s,i.y=r,i.z=a,this}makePerspective(t,e,i,n,U,s,r=Gi,a=!1){let o=this.elements,c=2*U/(e-t),h=2*U/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),u,k;if(a)u=U/(s-U),k=s*U/(s-U);else if(r===Gi)u=-(s+U)/(s-U),k=-2*s*U/(s-U);else if(r===WB)u=-s/(s-U),k=-s*U/(s-U);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return o[0]=c,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=h,o[9]=p,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=k,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,i,n,U,s,r=Gi,a=!1){let o=this.elements,c=2/(e-t),h=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),u,k;if(a)u=1/(s-U),k=s/(s-U);else if(r===Gi)u=-2/(s-U),k=-(s+U)/(s-U);else if(r===WB)u=-1/(s-U),k=-U/(s-U);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return o[0]=c,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=h,o[9]=0,o[13]=p,o[2]=0,o[6]=0,o[10]=u,o[14]=k,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},$B=new J,Fi=new Dt,Np=new J(0,0,0),yp=new J(1,1,1),Cn=new J,xs=new J,Mi=new J,Qd=new Dt,Dd=new ri,mi=class B{constructor(t=0,e=0,i=0,n=B.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,U=n[0],s=n[4],r=n[8],a=n[1],o=n[5],c=n[9],h=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,U)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(a,o)):(this._y=Math.atan2(-h,U),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,o)):(this._y=0,this._z=Math.atan2(a,U));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(a,U)):(this._x=0,this._z=Math.atan2(-s,o));break;case"YZX":this._z=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,o),this._y=Math.atan2(-h,U)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-ae(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(r,U)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var HB=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tp=0,tc=new J,bB=new ri,hn=new Dt,Is=new J,mU=new J,Jp=new J,Fp=new ri,ec=new J(1,0,0),ic=new J(0,1,0),nc=new J(0,0,1),Bc={type:"added"},Wp={type:"removed"},MB={type:"childadded",child:null},io={type:"childremoved",child:null},Pe=class B extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=B.DEFAULT_UP.clone();let t=new J,e=new mi,i=new ri,n=new J(1,1,1);function U(){i.setFromEuler(e,!1)}function s(){e.setFromQuaternion(i,void 0,!1)}e._onChange(U),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Pt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=B.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=B.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new HB,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bB.setFromAxisAngle(t,e),this.quaternion.multiply(bB),this}rotateOnWorldAxis(t,e){return bB.setFromAxisAngle(t,e),this.quaternion.premultiply(bB),this}rotateX(t){return this.rotateOnAxis(ec,t)}rotateY(t){return this.rotateOnAxis(ic,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,e){return tc.copy(t).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ec,t)}translateY(t){return this.translateOnAxis(ic,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Is.copy(t):Is.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),mU.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(mU,Is,this.up):hn.lookAt(Is,mU,this.up),this.quaternion.setFromRotationMatrix(hn),n&&(hn.extractRotation(n.matrixWorld),bB.setFromRotationMatrix(hn),this.quaternion.premultiply(bB.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bc),MB.child=t,this.dispatchEvent(MB),MB.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),io.child=t,this.dispatchEvent(io),io.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bc),MB.child=t,this.dispatchEvent(MB),MB.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let U=0,s=n.length;U<s;U++)n[U].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mU,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mU,Fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,U=this.matrix.elements;U[12]+=e-U[0]*e-U[4]*i-U[8]*n,U[13]+=i-U[1]*e-U[5]*i-U[9]*n,U[14]+=n-U[2]*e-U[6]*i-U[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let U=this.children;for(let s=0,r=U.length;s<r;s++)U[s].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(r=>({...r})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function U(r,a){return r[a.uuid]===void 0&&(r[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=U(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let a=r.shapes;if(Array.isArray(a))for(let o=0,c=a.length;o<c;o++){let h=a[o];U(t.shapes,h)}else U(t.shapes,a)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(U(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let a=0,o=this.material.length;a<o;a++)r.push(U(t.materials,this.material[a]));n.material=r}else n.material=U(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){let a=this.animations[r];n.animations.push(U(t.animations,a))}}if(e){let r=s(t.geometries),a=s(t.materials),o=s(t.textures),c=s(t.images),h=s(t.shapes),d=s(t.skeletons),p=s(t.animations),u=s(t.nodes);r.length>0&&(i.geometries=r),a.length>0&&(i.materials=a),o.length>0&&(i.textures=o),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),u.length>0&&(i.nodes=u)}return i.object=n,i;function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pe.DEFAULT_UP=new J(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Te=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},jp={type:"move"},XB=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,U=null,s=null,r=this._targetRay,a=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){s=!0;for(let k of t.hand.values()){let l=e.getJointPose(k,i),A=this._getHandJoint(o,k);l!==null&&(A.matrix.fromArray(l.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=l.radius),A.visible=l!==null}let c=o.joints["index-finger-tip"],h=o.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,u=.005;o.inputState.pinching&&d>p+u?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&d<=p-u&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(U=e.getPose(t.gripSpace,i),U!==null&&(a.matrix.fromArray(U.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,U.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(U.linearVelocity)):a.hasLinearVelocity=!1,U.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(U.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));r!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&U!==null&&(n=U),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return r!==null&&(r.visible=n!==null),a!==null&&(a.visible=U!==null),o!==null&&(o.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},gs={h:0,s:0,l:0};function no(B,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?B+(t-B)*6*e:e<1/2?t:e<2/3?B+(t-B)*6*(2/3-e):B}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=re.workingColorSpace){if(t=Cp(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let U=i<=.5?i*(1+e):i+e-i*e,s=2*i-U;this.r=no(s,U,t+1/3),this.g=no(s,U,t),this.b=no(s,U,t-1/3)}return re.colorSpaceToWorking(this,n),this}setStyle(t,e=li){function i(U){U!==void 0&&parseFloat(U)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let U,s=n[1],r=n[2];switch(s){case"rgb":case"rgba":if(U=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(U[4]),this.setRGB(Math.min(255,parseInt(U[1],10))/255,Math.min(255,parseInt(U[2],10))/255,Math.min(255,parseInt(U[3],10))/255,e);if(U=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(U[4]),this.setRGB(Math.min(100,parseFloat(U[1]))/100,Math.min(100,parseFloat(U[2]))/100,Math.min(100,parseFloat(U[3]))/100,e);break;case"hsl":case"hsla":if(U=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(U[4]),this.setHSL(parseFloat(U[1])/360,parseFloat(U[2])/100,parseFloat(U[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let U=n[1],s=U.length;if(s===3)return this.setRGB(parseInt(U.charAt(0),16)/15,parseInt(U.charAt(1),16)/15,parseInt(U.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(U,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){let i=hh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mn(t.r),this.g=mn(t.g),this.b=mn(t.b),this}copyLinearToSRGB(t){return this.r=TB(t.r),this.g=TB(t.g),this.b=TB(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return re.workingToColorSpace(si.copy(this),t),Math.round(ae(si.r*255,0,255))*65536+Math.round(ae(si.g*255,0,255))*256+Math.round(ae(si.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(si.copy(this),e);let i=si.r,n=si.g,U=si.b,s=Math.max(i,n,U),r=Math.min(i,n,U),a,o,c=(r+s)/2;if(r===s)a=0,o=0;else{let h=s-r;switch(o=c<=.5?h/(s+r):h/(2-s-r),s){case i:a=(n-U)/h+(n<U?6:0);break;case n:a=(U-i)/h+2;break;case U:a=(i-n)/h+4;break}a/=6}return t.h=a,t.s=o,t.l=c,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(si.copy(this),e),t.r=si.r,t.g=si.g,t.b=si.b,t}getStyle(t=li){re.workingToColorSpace(si.copy(this),t);let e=si.r,i=si.g,n=si.b;return t!==li?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(gs);let i=Ya(qn.h,gs.h,e),n=Ya(qn.s,gs.s,e),U=Ya(qn.l,gs.l,e);return this.setHSL(i,n,U),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,U=t.elements;return this.r=U[0]*e+U[3]*i+U[6]*n,this.g=U[1]*e+U[4]*i+U[7]*n,this.b=U[2]*e+U[5]*i+U[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Ht;Ht.NAMES=hh;var Nn=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wi=new J,An=new J,Bo=new J,ln=new J,ZB=new J,_B=new J,Uc=new J,Uo=new J,so=new J,ro=new J,ao=new le,oo=new le,co=new le,En=class B{constructor(t=new J,e=new J,i=new J){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Wi.subVectors(t,e),n.cross(Wi);let U=n.lengthSq();return U>0?n.multiplyScalar(1/Math.sqrt(U)):n.set(0,0,0)}static getBarycoord(t,e,i,n,U){Wi.subVectors(n,e),An.subVectors(i,e),Bo.subVectors(t,e);let s=Wi.dot(Wi),r=Wi.dot(An),a=Wi.dot(Bo),o=An.dot(An),c=An.dot(Bo),h=s*o-r*r;if(h===0)return U.set(0,0,0),null;let d=1/h,p=(o*a-r*c)*d,u=(s*c-r*a)*d;return U.set(1-p-u,u,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ln)===null?!1:ln.x>=0&&ln.y>=0&&ln.x+ln.y<=1}static getInterpolation(t,e,i,n,U,s,r,a){return this.getBarycoord(t,e,i,n,ln)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(U,ln.x),a.addScaledVector(s,ln.y),a.addScaledVector(r,ln.z),a)}static getInterpolatedAttribute(t,e,i,n,U,s){return ao.setScalar(0),oo.setScalar(0),co.setScalar(0),ao.fromBufferAttribute(t,e),oo.fromBufferAttribute(t,i),co.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(ao,U.x),s.addScaledVector(oo,U.y),s.addScaledVector(co,U.z),s}static isFrontFacing(t,e,i,n){return Wi.subVectors(i,e),An.subVectors(t,e),Wi.cross(An).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),An.subVectors(this.a,this.b),Wi.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return B.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return B.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,U){return B.getInterpolation(t,this.a,this.b,this.c,e,i,n,U)}containsPoint(t){return B.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return B.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,U=this.c,s,r;ZB.subVectors(n,i),_B.subVectors(U,i),Uo.subVectors(t,i);let a=ZB.dot(Uo),o=_B.dot(Uo);if(a<=0&&o<=0)return e.copy(i);so.subVectors(t,n);let c=ZB.dot(so),h=_B.dot(so);if(c>=0&&h<=c)return e.copy(n);let d=a*h-c*o;if(d<=0&&a>=0&&c<=0&&a-c>0)return s=a/(a-c),e.copy(i).addScaledVector(ZB,s);ro.subVectors(t,U);let p=ZB.dot(ro),u=_B.dot(ro);if(u>=0&&p<=u)return e.copy(U);let k=p*o-a*u;if(k<=0&&o>=0&&u<=0)return r=o/(o-u),e.copy(i).addScaledVector(_B,r);let l=c*u-p*h;if(l<=0&&h-c>=0&&p-u>=0)return Uc.subVectors(U,n),r=(h-c)/(h-c+(p-u)),e.copy(n).addScaledVector(Uc,r);let A=1/(l+k+d);return s=k*A,r=d*A,e.copy(i).addScaledVector(ZB,s).addScaledVector(_B,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_i=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let U=i.getAttribute("position");if(e===!0&&U!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let s=0,r=U.count;s<r;s++)t.isMesh===!0?t.getVertexPosition(s,ji):ji.fromBufferAttribute(U,s),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rs.copy(i.boundingBox)),Rs.applyMatrix4(t.matrixWorld),this.union(Rs)}let n=t.children;for(let U=0,s=n.length;U<s;U++)this.expandByObject(n[U],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fU),$s.subVectors(this.max,fU),SB.subVectors(t.a,fU),CB.subVectors(t.b,fU),qB.subVectors(t.c,fU),Kn.subVectors(CB,SB),vn.subVectors(qB,CB),tB.subVectors(SB,qB);let e=[0,-Kn.z,Kn.y,0,-vn.z,vn.y,0,-tB.z,tB.y,Kn.z,0,-Kn.x,vn.z,0,-vn.x,tB.z,0,-tB.x,-Kn.y,Kn.x,0,-vn.y,vn.x,0,-tB.y,tB.x,0];return!ho(e,SB,CB,qB,$s)||(e=[1,0,0,0,1,0,0,0,1],!ho(e,SB,CB,qB,$s))?!1:(bs.crossVectors(Kn,vn),e=[bs.x,bs.y,bs.z],ho(e,SB,CB,qB,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pn=[new J,new J,new J,new J,new J,new J,new J,new J],ji=new J,Rs=new _i,SB=new J,CB=new J,qB=new J,Kn=new J,vn=new J,tB=new J,fU=new J,$s=new J,bs=new J,eB=new J;function ho(B,t,e,i,n){for(let U=0,s=B.length-3;U<=s;U+=3){eB.fromArray(B,U);let r=n.x*Math.abs(eB.x)+n.y*Math.abs(eB.y)+n.z*Math.abs(eB.z),a=t.dot(eB),o=e.dot(eB),c=i.dot(eB);if(Math.max(-Math.max(a,o,c),Math.min(a,o,c))>r)return!1}return!0}var Ge=new J,Ms=new Nt,zp=0,te=class extends tn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=td,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=t!==void 0?nd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,U=this.itemSize;n<U;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ms.fromBufferAttribute(this,e),Ms.applyMatrix3(t),this.setXY(e,Ms.x,Ms.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,U){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),U=this._normalize(U)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=U,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kp(t,this.array)}};var _U=class extends te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var SU=class extends te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends te{constructor(t,e,i){super(new Float32Array(t),e,i)}},Lp=new _i,kU=new J,Ao=new J,Li=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Lp.setFromPoints(t).getCenter(i);let n=0;for(let U=0,s=t.length;U<s;U++)n=Math.max(n,i.distanceToSquared(t[U]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kU.subVectors(t,this.center);let e=kU.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(kU,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kU.copy(t.center).add(Ao)),this.expandByPoint(kU.copy(t.center).sub(Ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hp=0,vi=new Dt,lo=new Pe,KB=new J,Zi=new _i,xU=new _i,Xe=new J,ce=class B extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_p(t)?SU:_U)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let U=new Pt().getNormalMatrix(t);i.applyNormalMatrix(U),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,i){return vi.makeTranslation(t,e,i),this.applyMatrix4(vi),this}scale(t,e,i){return vi.makeScale(t,e,i),this.applyMatrix4(vi),this}lookAt(t){return lo.lookAt(t),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(KB).negate(),this.translate(KB.x,KB.y,KB.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,U=t.length;n<U;n++){let s=t[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let U=t[n];e.setXYZ(n,U.x,U.y,U.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let U=e[i];Zi.setFromBufferAttribute(U),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Zi.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Zi.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Zi.min),this.boundingBox.expandByPoint(Zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let i=this.boundingSphere.center;if(Zi.setFromBufferAttribute(t),e)for(let U=0,s=e.length;U<s;U++){let r=e[U];xU.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(Zi.min,xU.min),Zi.expandByPoint(Xe),Xe.addVectors(Zi.max,xU.max),Zi.expandByPoint(Xe)):(Zi.expandByPoint(xU.min),Zi.expandByPoint(xU.max))}Zi.getCenter(i);let n=0;for(let U=0,s=t.count;U<s;U++)Xe.fromBufferAttribute(t,U),n=Math.max(n,i.distanceToSquared(Xe));if(e)for(let U=0,s=e.length;U<s;U++){let r=e[U],a=this.morphTargetsRelative;for(let o=0,c=r.count;o<c;o++)Xe.fromBufferAttribute(r,o),a&&(KB.fromBufferAttribute(t,o),Xe.add(KB)),n=Math.max(n,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,U=e.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new te(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let r=[],a=[],o=new Uint8Array(i.count);for(let _=0;_<i.count;_++)r[_]=new J,a[_]=new J;let c=new J,h=new J,d=new J,p=new Nt,u=new Nt,k=new Nt,l=new J,A=new J;function f(_,g,S){o[_]=o[g]=o[S]=1,c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),d.fromBufferAttribute(i,S),p.fromBufferAttribute(U,_),u.fromBufferAttribute(U,g),k.fromBufferAttribute(U,S),h.sub(c),d.sub(c),u.sub(p),k.sub(p);let K=1/(u.x*k.y-k.x*u.y);isFinite(K)&&(l.copy(h).multiplyScalar(k.y).addScaledVector(d,-u.y).multiplyScalar(K),A.copy(d).multiplyScalar(u.x).addScaledVector(h,-k.x).multiplyScalar(K),r[_].add(l),r[g].add(l),r[S].add(l),a[_].add(A),a[g].add(A),a[S].add(A))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let _=0,g=M.length;_<g;++_){let S=M[_],K=S.start,v=S.count;for(let q=K,z=K+v;q<z;q+=3)f(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let I=new J,Z=new J,$=new J,m=new J;function x(_){$.fromBufferAttribute(n,_),m.copy($);let g=r[_];I.copy(g),I.sub($.multiplyScalar($.dot(g))).normalize(),Z.crossVectors(m,g);let K=Z.dot(a[_])<0?-1:1;s.setXYZW(_,I.x,I.y,I.z,K)}for(let _=0,g=i.count;_<g;++_)o[_]&&x(_);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new J,U=new J,s=new J,r=new J,a=new J,o=new J,c=new J,h=new J;if(t)for(let d=0,p=t.count;d<p;d+=3){let u=t.getX(d+0),k=t.getX(d+1),l=t.getX(d+2);n.fromBufferAttribute(e,u),U.fromBufferAttribute(e,k),s.fromBufferAttribute(e,l),c.subVectors(s,U),h.subVectors(n,U),c.cross(h),r.fromBufferAttribute(i,u),a.fromBufferAttribute(i,k),o.fromBufferAttribute(i,l),r.add(c),a.add(c),o.add(c),i.setXYZ(u,r.x,r.y,r.z),i.setXYZ(k,a.x,a.y,a.z),i.setXYZ(l,o.x,o.y,o.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),U.fromBufferAttribute(e,d+1),s.fromBufferAttribute(e,d+2),c.subVectors(s,U),h.subVectors(n,U),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(r,a){let o=r.array,c=r.itemSize,h=r.normalized,d=new o.constructor(a.length*c),p=0,u=0;for(let k=0,l=a.length;k<l;k++){r.isInterleavedBufferAttribute?p=a[k]*r.data.stride+r.offset:p=a[k]*c;for(let A=0;A<c;A++)d[u++]=o[p++]}return new te(d,c,h)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new B,i=this.index.array,n=this.attributes;for(let r in n){let a=n[r],o=t(a,i);e.setAttribute(r,o)}let U=this.morphAttributes;for(let r in U){let a=[],o=U[r];for(let c=0,h=o.length;c<h;c++){let d=o[c],p=t(d,i);a.push(p)}e.morphAttributes[r]=a}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let r=0,a=s.length;r<a;r++){let o=s[r];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let o in a)a[o]!==void 0&&(t[o]=a[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let a in i){let o=i[a];t.data.attributes[a]=o.toJSON(t.data)}let n={},U=!1;for(let a in this.morphAttributes){let o=this.morphAttributes[a],c=[];for(let h=0,d=o.length;h<d;h++){let p=o[h];c.push(p.toJSON(t.data))}c.length>0&&(n[a]=c,U=!0)}U&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let o in n){let c=n[o];this.setAttribute(o,c.clone(e))}let U=t.morphAttributes;for(let o in U){let c=[],h=U[o];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(e));this.morphAttributes[o]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let o=0,c=s.length;o<c;o++){let h=s[o];this.addGroup(h.start,h.count,h.materialIndex)}let r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},UB=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=td,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,U=this.stride;n<U;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function sc(B){return B.buffer._uuid===void 0&&(B.buffer._uuid=Ln()),B.byteOffset===0&&B.byteLength===B.buffer.byteLength?B.buffer._uuid:B.buffer._uuid+":"+B.byteOffset+":"+B.byteLength}var po=new J,Xp=new J,Op=new Pt,zi=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=po.subVectors(i,e).cross(Xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(po),U=this.normal.dot(n);if(U===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/U;return i===!0&&(s<0||s>1)?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Op.getNormalMatrix(t),n=this.coplanarPoint(po).applyMatrix4(t),U=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(U),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vp=0,kn=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=QB,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=XU,this.blendEquation=hB,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=JB,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(U=>U.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(U){let s=[];for(let r in U){let a=U[r];delete a.metadata,s.push(a)}return s}if(e){let U=n(t.textures),s=n(t.images);U.length>0&&(i.textures=U),s.length>0&&(i.images=s)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new zi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let U=0;U!==n;++U)i[U]=e[U].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var un=new J,uo=new J,Zs=new J,_s=new J,sB=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){uo.copy(t).add(e).multiplyScalar(.5),Zs.copy(e).sub(t).normalize(),_s.copy(this.origin).sub(uo);let U=t.distanceTo(e)*.5,s=-this.direction.dot(Zs),r=_s.dot(this.direction),a=-_s.dot(Zs),o=_s.lengthSq(),c=Math.abs(1-s*s),h,d,p,u;if(c>0)if(h=s*a-r,d=s*r-a,u=U*c,h>=0)if(d>=-u)if(d<=u){let k=1/c;h*=k,d*=k,p=h*(h+s*d+2*r)+d*(s*h+d+2*a)+o}else d=U,h=Math.max(0,-(s*d+r)),p=-h*h+d*(d+2*a)+o;else d=-U,h=Math.max(0,-(s*d+r)),p=-h*h+d*(d+2*a)+o;else d<=-u?(h=Math.max(0,-(-s*U+r)),d=h>0?-U:Math.min(Math.max(-U,-a),U),p=-h*h+d*(d+2*a)+o):d<=u?(h=0,d=Math.min(Math.max(-U,-a),U),p=d*(d+2*a)+o):(h=Math.max(0,-(s*U+r)),d=h>0?U:Math.min(Math.max(-U,-a),U),p=-h*h+d*(d+2*a)+o);else d=s>0?-U:U,h=Math.max(0,-(s*d+r)),p=-h*h+d*(d+2*a)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(uo).addScaledVector(Zs,d),p}intersectSphere(t,e){if(t.radius<0)return null;un.subVectors(t.center,this.origin);let i=un.dot(this.direction),n=un.dot(un)-i*i,U=t.radius*t.radius;if(n>U)return null;let s=Math.sqrt(U-n),r=i-s,a=i+s;return a<0?null:r<0?this.at(a,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,U,s,r,a,o=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return o>=0?(i=(t.min.x-d.x)*o,n=(t.max.x-d.x)*o):(i=(t.max.x-d.x)*o,n=(t.min.x-d.x)*o),c>=0?(U=(t.min.y-d.y)*c,s=(t.max.y-d.y)*c):(U=(t.max.y-d.y)*c,s=(t.min.y-d.y)*c),i>s||U>n||((U>i||isNaN(i))&&(i=U),(s<n||isNaN(n))&&(n=s),h>=0?(r=(t.min.z-d.z)*h,a=(t.max.z-d.z)*h):(r=(t.max.z-d.z)*h,a=(t.min.z-d.z)*h),i>a||r>n)||((r>i||i!==i)&&(i=r),(a<n||n!==n)&&(n=a),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,i,n,U){let s=this.origin,r=this.direction,a=r.x,o=r.y,c=r.z,h=t.x-s.x,d=t.y-s.y,p=t.z-s.z,u=e.x-s.x,k=e.y-s.y,l=e.z-s.z,A=i.x-s.x,f=i.y-s.y,M=i.z-s.z,I=Math.abs(a),Z=Math.abs(o),$=Math.abs(c),m,x,_,g,S,K,v,q,z,N,E,L;if(I>=Z&&I>=$?(_=a,K=h,z=u,L=A,a>=0?(m=o,x=c,g=d,S=p,v=k,q=l,N=f,E=M):(m=c,x=o,g=p,S=d,v=l,q=k,N=M,E=f)):Z>=$?(_=o,K=d,z=k,L=f,o>=0?(m=c,x=a,g=p,S=h,v=l,q=u,N=M,E=A):(m=a,x=c,g=h,S=p,v=u,q=l,N=A,E=M)):(_=c,K=p,z=l,L=M,c>=0?(m=a,x=o,g=h,S=d,v=u,q=k,N=A,E=f):(m=o,x=a,g=d,S=h,v=k,q=u,N=f,E=A)),_===0)return null;let F=m/_,H=x/_,w=1/_,Ut=g-F*K,gt=S-H*K,V=v-F*z,j=q-H*z,it=N-F*L,rt=E-H*L,Bt=it*j-rt*V,xt=Ut*rt-gt*it,Lt=V*gt-j*Ut;if(n){if(Bt<0||xt<0||Lt<0)return null}else if((Bt<0||xt<0||Lt<0)&&(Bt>0||xt>0||Lt>0))return null;let ft=Bt+xt+Lt;if(ft===0)return null;let yt=w*(Bt*K+xt*z+Lt*L);return(ft>0?yt<0:yt>0)?null:this.at(yt/ft,U)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rc=new Dt,iB=new sB,Ss=new Li,ac=new J,Cs=new J,qs=new J,Ks=new J,mo=new J,vs=new J,oc=new J,Gs=new J,jt=class extends Pe{constructor(t=new ce,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let U=0,s=n.length;U<s;U++){let r=n[U].name||String(U);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=U}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,U=i.morphAttributes.position,s=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let r=this.morphTargetInfluences;if(U&&r){vs.set(0,0,0);for(let a=0,o=U.length;a<o;a++){let c=r[a],h=U[a];c!==0&&(mo.fromBufferAttribute(h,t),s?vs.addScaledVector(mo,c):vs.addScaledVector(mo.sub(e),c))}e.add(vs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,U=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ss.copy(i.boundingSphere),Ss.applyMatrix4(U),iB.copy(t.ray).recast(t.near),!(Ss.containsPoint(iB.origin)===!1&&(iB.intersectSphere(Ss,ac)===null||iB.origin.distanceToSquared(ac)>(t.far-t.near)**2))&&(rc.copy(U).invert(),iB.copy(t.ray).applyMatrix4(rc),!(i.boundingBox!==null&&iB.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,iB)))}_computeIntersections(t,e,i){let n,U=this.geometry,s=this.material,r=U.index,a=U.attributes.position,o=U.attributes.uv,c=U.attributes.uv1,h=U.attributes.normal,d=U.groups,p=U.drawRange;if(r!==null)if(Array.isArray(s))for(let u=0,k=d.length;u<k;u++){let l=d[u],A=s[l.materialIndex],f=Math.max(l.start,p.start),M=Math.min(r.count,Math.min(l.start+l.count,p.start+p.count));for(let I=f,Z=M;I<Z;I+=3){let $=r.getX(I),m=r.getX(I+1),x=r.getX(I+2);n=Es(this,A,t,i,o,c,h,$,m,x),n&&(n.faceIndex=Math.floor(I/3),n.face.materialIndex=l.materialIndex,e.push(n))}}else{let u=Math.max(0,p.start),k=Math.min(r.count,p.start+p.count);for(let l=u,A=k;l<A;l+=3){let f=r.getX(l),M=r.getX(l+1),I=r.getX(l+2);n=Es(this,s,t,i,o,c,h,f,M,I),n&&(n.faceIndex=Math.floor(l/3),e.push(n))}}else if(a!==void 0)if(Array.isArray(s))for(let u=0,k=d.length;u<k;u++){let l=d[u],A=s[l.materialIndex],f=Math.max(l.start,p.start),M=Math.min(a.count,Math.min(l.start+l.count,p.start+p.count));for(let I=f,Z=M;I<Z;I+=3){let $=I,m=I+1,x=I+2;n=Es(this,A,t,i,o,c,h,$,m,x),n&&(n.faceIndex=Math.floor(I/3),n.face.materialIndex=l.materialIndex,e.push(n))}}else{let u=Math.max(0,p.start),k=Math.min(a.count,p.start+p.count);for(let l=u,A=k;l<A;l+=3){let f=l,M=l+1,I=l+2;n=Es(this,s,t,i,o,c,h,f,M,I),n&&(n.faceIndex=Math.floor(l/3),e.push(n))}}}};function Pp(B,t,e,i,n,U,s,r){let a;if(t.side===Je?a=i.intersectTriangle(s,U,n,!0,r):a=i.intersectTriangle(n,U,s,t.side===jn,r),a===null)return null;Gs.copy(r),Gs.applyMatrix4(B.matrixWorld);let o=e.ray.origin.distanceTo(Gs);return o<e.near||o>e.far?null:{distance:o,point:Gs.clone(),object:B}}function Es(B,t,e,i,n,U,s,r,a,o){B.getVertexPosition(r,Cs),B.getVertexPosition(a,qs),B.getVertexPosition(o,Ks);let c=Pp(B,t,e,i,Cs,qs,Ks,oc);if(c){let h=new J;En.getBarycoord(oc,Cs,qs,Ks,h),n&&(c.uv=En.getInterpolatedAttribute(n,r,a,o,h,new Nt)),U&&(c.uv1=En.getInterpolatedAttribute(U,r,a,o,h,new Nt)),s&&(c.normal=En.getInterpolatedAttribute(s,r,a,o,h,new J),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:r,b:a,c:o,normal:new J,materialIndex:0};En.getNormal(Cs,qs,Ks,d.normal),c.face=d,c.barycoord=h}return c}var IU=new le,dc=new le,cc=new le,wp=new le,hc=new Dt,Ns=new J,fo=new Li,Ac=new Dt,ko=new sB,CU=class extends jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Io,this.bindMatrix=new Dt,this.bindMatrixInverse=new Dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new _i),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ns),this.boundingBox.expandByPoint(Ns)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Li),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ns),this.boundingSphere.expandByPoint(Ns)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),t.ray.intersectsSphere(fo)!==!1&&(Ac.copy(n).invert(),ko.copy(t.ray).applyMatrix4(Ac),!(this.boundingBox!==null&&ko.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ko)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let U=1/t.manhattanLength();U!==1/0?t.multiplyScalar(U):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Io?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yc?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;dc.fromBufferAttribute(n.attributes.skinIndex,t),cc.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(IU.copy(e),e.set(0,0,0,0)):(IU.set(e.x,e.y,e.z,1),e.set(0,0,0)),IU.applyMatrix4(this.bindMatrix);for(let U=0;U<4;U++){let s=cc.getComponent(U);if(s!==0){let r=dc.getComponent(U);hc.multiplyMatrices(i.bones[r].matrixWorld,i.boneInverses[r]),e.addScaledVector(wp.copy(IU).applyMatrix4(hc),s)}}return e.isVector4&&(e.w=IU.w),e.applyMatrix4(this.bindMatrixInverse)}},OB=class extends Pe{constructor(){super(),this.isBone=!0,this.type="Bone"}},yn=class extends ui{constructor(t=null,e=1,i=1,n,U,s,r,a,o=Oe,c=Oe,h,d){super(null,s,r,a,o,c,n,U,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lc=new Dt,Yp=new Dt,qU=class B{constructor(t=[],e=[]){this.uuid=Ln(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Dt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Dt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let U=0,s=t.length;U<s;U++){let r=t[U]?t[U].matrixWorld:Yp;lc.multiplyMatrices(r,e[U]),lc.toArray(i,U*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new B(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new yn(e,t,t,Ni,qi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let U=t.bones[i],s=e[U];s===void 0&&(Wt("Skeleton: No bone found with UUID:",U),s=new OB),this.bones.push(s),this.boneInverses.push(new Dt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,U=e.length;n<U;n++){let s=e[n];t.bones.push(s.uuid);let r=i[n];t.boneInverses.push(r.toArray())}return t}},KU=class extends te{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vB=new Dt,pc=new Dt,ys=[],uc=new _i,Qp=new Dt,gU=new jt,RU=new Li,xn=class extends jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new KU(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Qp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vB),uc.copy(t.boundingBox).applyMatrix4(vB),this.boundingBox.union(uc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vB),RU.copy(t.boundingSphere).applyMatrix4(vB),this.boundingSphere.union(RU)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,U=i.length+1,s=t*U+1;for(let r=0;r<i.length;r++)i[r]=n[s+r]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(gU.geometry=this.geometry,gU.material=this.material,gU.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),RU.copy(this.boundingSphere),RU.applyMatrix4(i),t.ray.intersectsSphere(RU)!==!1))for(let U=0;U<n;U++){this.getMatrixAt(U,vB),pc.multiplyMatrices(i,vB),gU.matrixWorld=pc,gU.raycast(t,ys);for(let s=0,r=ys.length;s<r;s++){let a=ys[s];a.instanceId=U,a.object=this,e.push(a)}ys.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new KU(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new yn(new Float32Array(n*this.count),n,this.count,vr,qi));let U=this.morphTexture.source.data.data,s=0;for(let o=0;o<i.length;o++)s+=i[o];let r=this.geometry.morphTargetsRelative?1:1-s,a=n*t;return U[a]=r,U.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nB=new Li,Dp=new Nt(.5,.5),Ts=new J,Tn=class{constructor(t=new zi,e=new zi,i=new zi,n=new zi,U=new zi,s=new zi){this.planes=[t,e,i,n,U,s]}set(t,e,i,n,U,s){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(n),r[4].copy(U),r[5].copy(s),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){let n=this.planes,U=t.elements,s=U[0],r=U[1],a=U[2],o=U[3],c=U[4],h=U[5],d=U[6],p=U[7],u=U[8],k=U[9],l=U[10],A=U[11],f=U[12],M=U[13],I=U[14],Z=U[15];if(n[0].setComponents(o-s,p-c,A-u,Z-f).normalize(),n[1].setComponents(o+s,p+c,A+u,Z+f).normalize(),n[2].setComponents(o+r,p+h,A+k,Z+M).normalize(),n[3].setComponents(o-r,p-h,A-k,Z-M).normalize(),i)n[4].setComponents(a,d,l,I).normalize(),n[5].setComponents(o-a,p-d,A-l,Z-I).normalize();else if(n[4].setComponents(o-a,p-d,A-l,Z-I).normalize(),e===Gi)n[5].setComponents(o+a,p+d,A+l,Z+I).normalize();else if(e===WB)n[5].setComponents(a,d,l,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nB.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nB.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nB)}intersectsSprite(t){nB.center.set(0,0,0);let e=Dp.distanceTo(t.center);return nB.radius=.7071067811865476+e,nB.applyMatrix4(t.matrixWorld),this.intersectsSphere(nB)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let U=0;U<6;U++)if(e[U].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ts.x=n.normal.x>0?t.max.x:t.min.x,Ts.y=n.normal.y>0?t.max.y:t.min.y,Ts.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mc=new Dt,sr=class B{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let U=e[n];mc.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),i[n]===void 0&&(i[n]=new Tn),i[n].setFromProjectionMatrix(mc,U.coordinateSystem,U.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Tn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new B().copy(this)}};var rr=class extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fc=new Dt,Mo=new sB,Js=new Li,Fs=new J,vU=class extends Pe{constructor(t=new ce,e=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,U=t.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Js.copy(i.boundingSphere),Js.applyMatrix4(n),Js.radius+=U,t.ray.intersectsSphere(Js)===!1)return;fc.copy(n).invert(),Mo.copy(t.ray).applyMatrix4(fc);let r=U/((this.scale.x+this.scale.y+this.scale.z)/3),a=r*r,o=i.index,h=i.attributes.position;if(o!==null){let d=Math.max(0,s.start),p=Math.min(o.count,s.start+s.count);for(let u=d,k=p;u<k;u++){let l=o.getX(u);Fs.fromBufferAttribute(h,l),kc(Fs,l,a,n,t,e,this)}}else{let d=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let u=d,k=p;u<k;u++)Fs.fromBufferAttribute(h,u),kc(Fs,u,a,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let U=0,s=n.length;U<s;U++){let r=n[U].name||String(U);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=U}}}}};function kc(B,t,e,i,n,U,s){let r=Mo.distanceSqToPoint(B);if(r<e){let a=new J;Mo.closestPointToPoint(B,a),a.applyMatrix4(i);let o=n.ray.origin.distanceTo(a);if(o<n.near||o>n.far)return;U.push({distance:o,distanceToRay:Math.sqrt(r),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var GU=class extends ui{constructor(t=[],e=AB,i,n,U,s,r,a,o,c){super(t,e,i,n,U,s,r,a,o,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Hi=class extends ui{constructor(t,e,i=Ci,n,U,s,r=Oe,a=Oe,o,c=fn,h=1){if(c!==fn&&c!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,n,U,s,r,a,c,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new LB(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},EU=class extends Hi{constructor(t,e=Ci,i=AB,n,U,s=Oe,r=Oe,a,o=fn){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,n,U,s,r,a,o),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},NU=class extends ui{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nn=class B extends ce{constructor(t=1,e=1,i=1,n=1,U=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:U,depthSegments:s};let r=this;n=Math.floor(n),U=Math.floor(U),s=Math.floor(s);let a=[],o=[],c=[],h=[],d=0,p=0;u("z","y","x",-1,-1,i,e,t,s,U,0),u("z","y","x",1,-1,i,e,-t,s,U,1),u("x","z","y",1,1,t,i,e,n,s,2),u("x","z","y",1,-1,t,i,-e,n,s,3),u("x","y","z",1,-1,t,e,i,n,U,4),u("x","y","z",-1,-1,t,e,-i,n,U,5),this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2));function u(k,l,A,f,M,I,Z,$,m,x,_){let g=I/m,S=Z/x,K=I/2,v=Z/2,q=$/2,z=m+1,N=x+1,E=0,L=0,F=new J;for(let H=0;H<N;H++){let w=H*S-v;for(let Ut=0;Ut<z;Ut++){let gt=Ut*g-K;F[k]=gt*f,F[l]=w*M,F[A]=q,o.push(F.x,F.y,F.z),F[k]=0,F[l]=0,F[A]=$>0?1:-1,c.push(F.x,F.y,F.z),h.push(Ut/m),h.push(1-H/x),E+=1}}for(let H=0;H<x;H++)for(let w=0;w<m;w++){let Ut=d+w+z*H,gt=d+w+z*(H+1),V=d+(w+1)+z*(H+1),j=d+(w+1)+z*H;a.push(Ut,gt,j),a.push(gt,V,j),L+=6}r.addGroup(p,L,_),p+=L,d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yU=class B extends ce{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let U=[],s=[],r=[],a=[],o=new J,c=new Nt;s.push(0,0,0),r.push(0,0,1),a.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let p=i+h/e*n;o.x=t*Math.cos(p),o.y=t*Math.sin(p),s.push(o.x,o.y,o.z),r.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,a.push(c.x,c.y)}for(let h=1;h<=e;h++)U.push(h,h+1,0);this.setIndex(U),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.radius,t.segments,t.thetaStart,t.thetaLength)}},VB=class B extends ce{constructor(t=1,e=1,i=1,n=32,U=1,s=!1,r=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:U,openEnded:s,thetaStart:r,thetaLength:a};let o=this;n=Math.floor(n),U=Math.floor(U);let c=[],h=[],d=[],p=[],u=0,k=[],l=i/2,A=0;f(),s===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(p,2));function f(){let I=new J,Z=new J,$=0,m=(e-t)/i;for(let x=0;x<=U;x++){let _=[],g=x/U,S=g*(e-t)+t;for(let K=0;K<=n;K++){let v=K/n,q=v*a+r,z=Math.sin(q),N=Math.cos(q);Z.x=S*z,Z.y=-g*i+l,Z.z=S*N,h.push(Z.x,Z.y,Z.z),I.set(z,m,N).normalize(),d.push(I.x,I.y,I.z),p.push(v,1-g),_.push(u++)}k.push(_)}for(let x=0;x<n;x++)for(let _=0;_<U;_++){let g=k[_][x],S=k[_+1][x],K=k[_+1][x+1],v=k[_][x+1];(t>0||_!==0)&&(c.push(g,S,v),$+=3),(e>0||_!==U-1)&&(c.push(S,K,v),$+=3)}o.addGroup(A,$,0),A+=$}function M(I){let Z=u,$=new Nt,m=new J,x=0,_=I===!0?t:e,g=I===!0?1:-1;for(let K=1;K<=n;K++)h.push(0,l*g,0),d.push(0,g,0),p.push(.5,.5),u++;let S=u;for(let K=0;K<=n;K++){let q=K/n*a+r,z=Math.cos(q),N=Math.sin(q);m.x=_*N,m.y=l*g,m.z=_*z,h.push(m.x,m.y,m.z),d.push(0,g,0),$.x=z*.5+.5,$.y=N*.5*g+.5,p.push($.x,$.y),u++}for(let K=0;K<n;K++){let v=Z+K,q=S+K;I===!0?c.push(q,q+1,v):c.push(q+1,q,v),x+=3}o.addGroup(A,x,I===!0?1:2),A+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ar=class B extends ce{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let U=[],s=[];r(n),o(i),c(),this.setAttribute("position",new Vt(U,3)),this.setAttribute("normal",new Vt(U.slice(),3)),this.setAttribute("uv",new Vt(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(f){let M=new J,I=new J,Z=new J;for(let $=0;$<e.length;$+=3)p(e[$+0],M),p(e[$+1],I),p(e[$+2],Z),a(M,I,Z,f)}function a(f,M,I,Z){let $=Z+1,m=[];for(let x=0;x<=$;x++){m[x]=[];let _=f.clone().lerp(I,x/$),g=M.clone().lerp(I,x/$),S=$-x;for(let K=0;K<=S;K++)K===0&&x===$?m[x][K]=_:m[x][K]=_.clone().lerp(g,K/S)}for(let x=0;x<$;x++)for(let _=0;_<2*($-x)-1;_++){let g=Math.floor(_/2);_%2===0?(d(m[x][g+1]),d(m[x+1][g]),d(m[x][g])):(d(m[x][g+1]),d(m[x+1][g+1]),d(m[x+1][g]))}}function o(f){let M=new J;for(let I=0;I<U.length;I+=3)M.x=U[I+0],M.y=U[I+1],M.z=U[I+2],M.normalize().multiplyScalar(f),U[I+0]=M.x,U[I+1]=M.y,U[I+2]=M.z}function c(){let f=new J;for(let M=0;M<U.length;M+=3){f.x=U[M+0],f.y=U[M+1],f.z=U[M+2];let I=l(f)/2/Math.PI+.5,Z=A(f)/Math.PI+.5;s.push(I,1-Z)}u(),h()}function h(){for(let f=0;f<s.length;f+=6){let M=s[f+0],I=s[f+2],Z=s[f+4],$=Math.max(M,I,Z),m=Math.min(M,I,Z);$>.9&&m<.1&&(M<.2&&(s[f+0]+=1),I<.2&&(s[f+2]+=1),Z<.2&&(s[f+4]+=1))}}function d(f){U.push(f.x,f.y,f.z)}function p(f,M){let I=f*3;M.x=t[I+0],M.y=t[I+1],M.z=t[I+2]}function u(){let f=new J,M=new J,I=new J,Z=new J,$=new Nt,m=new Nt,x=new Nt;for(let _=0,g=0;_<U.length;_+=9,g+=6){f.set(U[_+0],U[_+1],U[_+2]),M.set(U[_+3],U[_+4],U[_+5]),I.set(U[_+6],U[_+7],U[_+8]),$.set(s[g+0],s[g+1]),m.set(s[g+2],s[g+3]),x.set(s[g+4],s[g+5]),Z.copy(f).add(M).add(I).divideScalar(3);let S=l(Z);k($,g+0,f,S),k(m,g+2,M,S),k(x,g+4,I,S)}}function k(f,M,I,Z){Z<0&&f.x===1&&(s[M]=f.x-1),I.x===0&&I.z===0&&(s[M]=Z/2/Math.PI+.5)}function l(f){return Math.atan2(f.z,-f.x)}function A(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.vertices,t.indices,t.radius,t.detail)}};var TU=class B extends ar{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],U=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,U,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new B(t.radius,t.detail)}},rB=class B extends ce{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ae(n,0,Math.PI*2);let U=[],s=[],r=[],a=[],o=[],c=1/e,h=new J,d=new Nt,p=new J,u=new J,k=new J,l=0,A=0;for(let f=0;f<=t.length-1;f++)switch(f){case 0:l=t[f+1].x-t[f].x,A=t[f+1].y-t[f].y,p.x=A*1,p.y=-l,p.z=A*0,k.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case t.length-1:k.normalize(),a.push(k.x,k.y,k.z);break;default:l=t[f+1].x-t[f].x,A=t[f+1].y-t[f].y,p.x=A*1,p.y=-l,p.z=A*0,u.copy(p),p.x+=k.x,p.y+=k.y,p.z+=k.z,p.normalize(),a.push(p.x,p.y,p.z),k.copy(u)}for(let f=0;f<=e;f++){let M=i+f*c*n,I=Math.sin(M),Z=Math.cos(M);for(let $=0;$<=t.length-1;$++){h.x=t[$].x*I,h.y=t[$].y,h.z=t[$].x*Z,s.push(h.x,h.y,h.z),d.x=f/e,d.y=$/(t.length-1),r.push(d.x,d.y);let m=a[3*$+0]*I,x=a[3*$+1],_=a[3*$+0]*Z;o.push(m,x,_)}}for(let f=0;f<e;f++)for(let M=0;M<t.length-1;M++){let I=M+f*t.length,Z=I,$=I+t.length,m=I+t.length+1,x=I+1;U.push(Z,$,x),U.push(m,x,$)}this.setIndex(U),this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.setAttribute("normal",new Vt(o,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.points,t.segments,t.phiStart,t.phiLength)}};var Xi=class B extends ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let U=t/2,s=e/2,r=Math.floor(i),a=Math.floor(n),o=r+1,c=a+1,h=t/r,d=e/a,p=[],u=[],k=[],l=[];for(let A=0;A<c;A++){let f=A*d-s;for(let M=0;M<o;M++){let I=M*h-U;u.push(I,-f,0),k.push(0,0,1),l.push(M/r),l.push(1-A/a)}}for(let A=0;A<a;A++)for(let f=0;f<r;f++){let M=f+o*A,I=f+o*(A+1),Z=f+1+o*(A+1),$=f+1+o*A;p.push(M,I,$),p.push(I,Z,$)}this.setIndex(p),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(k,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.width,t.height,t.widthSegments,t.heightSegments)}};var gi=class B extends ce{constructor(t=1,e=32,i=16,n=0,U=Math.PI*2,s=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:U,thetaStart:s,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let a=Math.min(s+r,Math.PI),o=0,c=[],h=new J,d=new J,p=[],u=[],k=[],l=[];for(let A=0;A<=i;A++){let f=[],M=A/i,I=s+M*r,Z=t*Math.cos(I),$=Math.sqrt(t*t-Z*Z),m=0;A===0&&s===0?m=.5/e:A===i&&a===Math.PI&&(m=-.5/e);for(let x=0;x<=e;x++){let _=x/e,g=n+_*U;h.x=-$*Math.cos(g),h.y=Z,h.z=$*Math.sin(g),u.push(h.x,h.y,h.z),d.copy(h).normalize(),k.push(d.x,d.y,d.z),l.push(_+m,1-M),f.push(o++)}c.push(f)}for(let A=0;A<i;A++)for(let f=0;f<e;f++){let M=c[A][f+1],I=c[A][f],Z=c[A+1][f],$=c[A+1][f+1];(A!==0||s>0)&&p.push(M,I,$),(A!==i-1||a<Math.PI)&&p.push(I,Z,$)}this.setIndex(p),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(k,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var aB=class B extends ce{constructor(t=1,e=.4,i=12,n=48,U=Math.PI*2,s=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:U,thetaStart:s,thetaLength:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],c=[],h=[],d=new J,p=new J,u=new J;for(let k=0;k<=i;k++){let l=s+k/i*r;for(let A=0;A<=n;A++){let f=A/n*U;p.x=(t+e*Math.cos(l))*Math.cos(f),p.y=(t+e*Math.cos(l))*Math.sin(f),p.z=e*Math.sin(l),o.push(p.x,p.y,p.z),d.x=t*Math.cos(f),d.y=t*Math.sin(f),u.subVectors(p,d).normalize(),c.push(u.x,u.y,u.z),h.push(A/n),h.push(k/i)}}for(let k=1;k<=i;k++)for(let l=1;l<=n;l++){let A=(n+1)*k+l-1,f=(n+1)*(k-1)+l-1,M=(n+1)*(k-1)+l,I=(n+1)*k+l;a.push(A,f,I),a.push(f,M,I)}this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function pB(B){let t={};for(let e in B){t[e]={};for(let i in B[e]){let n=B[e][i];if(xc(n))n.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(xc(n[0])){let U=[];for(let s=0,r=n.length;s<r;s++)U[s]=n[s].clone();t[e][i]=U}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ai(B){let t={};for(let e=0;e<B.length;e++){let i=pB(B[e]);for(let n in i)t[n]=i[n]}return t}function xc(B){return B&&(B.isColor||B.isMatrix3||B.isMatrix4||B.isVector2||B.isVector3||B.isVector4||B.isTexture||B.isQuaternion)}function tu(B){let t=[];for(let e=0;e<B.length;e++)t.push(B[e].clone());return t}function Bd(B){let t=B.getRenderTarget();return t===null?B.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Ah={clone:pB,merge:ai},eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Se=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eu,this.fragmentShader=iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pB(t.uniforms),this.uniformsGroups=tu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?e.uniforms[n]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[n]={type:"m4",value:s.toArray()}:e.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ht().setHex(n.value);break;case"v2":this.uniforms[i].value=new Nt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new J().fromArray(n.value);break;case"v4":this.uniforms[i].value=new le().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Pt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Dt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},or=class extends Se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pe=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dr=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cr=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function GB(B,t){return!B||B.constructor===t?B:typeof t.BYTES_PER_ELEMENT=="number"?new t(B):Array.prototype.slice.call(B)}function Ws(B){return B!==void 0&&B.inTangents!==void 0&&B.outTangents!==void 0}var Jn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],U=e[i-1];i:{t:{let s;e:{n:if(!(t<n)){for(let r=i+2;;){if(n===void 0){if(t<U)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===r)break;if(U=n,n=e[++i],t<n)break t}s=e.length;break e}if(!(t>=U)){let r=e[1];t<r&&(i=2,U=r);for(let a=i-2;;){if(U===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(n=U,U=e[--i-1],t>=U)break t}s=i,i=0;break e}break i}for(;i<s;){let r=i+s>>>1;t<e[r]?s=r:i=r+1}if(n=e[i],U=e[i-1],U===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,U,n)}return this.interpolate_(i,U,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,U=t*n;for(let s=0;s!==n;++s)e[s]=i[U+s];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hr=class extends Jn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ro,endingEnd:Ro}}intervalChanged_(t,e,i){let n=this.parameterPositions,U=t-2,s=t+1,r=n[U],a=n[s];if(r===void 0)switch(this.getSettings_().endingStart){case $o:U=t,r=2*e-i;break;case bo:U=n.length-2,r=e+n[U]-n[U+1];break;default:U=t,r=i}if(a===void 0)switch(this.getSettings_().endingEnd){case $o:s=t,a=2*i-e;break;case bo:s=1,a=i+n[1]-n[0];break;default:s=t-1,a=e}let o=(i-e)*.5,c=this.valueSize;this._weightPrev=o/(e-r),this._weightNext=o/(a-i),this._offsetPrev=U*c,this._offsetNext=s*c}interpolate_(t,e,i,n){let U=this.resultBuffer,s=this.sampleValues,r=this.valueSize,a=t*r,o=a-r,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,u=(i-e)/(n-e),k=u*u,l=k*u,A=-d*l+2*d*k-d*u,f=(1+d)*l+(-1.5-2*d)*k+(-.5+d)*u+1,M=(-1-p)*l+(1.5+p)*k+.5*u,I=p*l-p*k;for(let Z=0;Z!==r;++Z)U[Z]=A*s[c+Z]+f*s[o+Z]+M*s[a+Z]+I*s[h+Z];return U}},Ar=class extends Jn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let U=this.resultBuffer,s=this.sampleValues,r=this.valueSize,a=t*r,o=a-r,c=(i-e)/(n-e),h=1-c;for(let d=0;d!==r;++d)U[d]=s[o+d]*h+s[a+d]*c;return U}},lr=class extends Jn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},pr=class extends Jn{interpolate_(t,e,i,n){let U=this.resultBuffer,s=this.sampleValues,r=this.valueSize,a=t*r,o=a-r,c=this.inTangents,h=this.outTangents;if(!c||!h){let u=(i-e)/(n-e),k=1-u;for(let l=0;l!==r;++l)U[l]=s[o+l]*k+s[a+l]*u;return U}let d=r*2,p=t-1;for(let u=0;u!==r;++u){let k=s[o+u],l=s[a+u],A=p*d+u*2,f=h[A],M=h[A+1],I=t*d+u*2,Z=c[I],$=c[I+1],m=Bu(i,e,f,Z,n);U[u]=lh(m,k,M,$,l)}return U}};function lh(B,t,e,i,n){let U=1-B;return U*U*U*t+3*U*U*B*e+3*U*B*B*i+B*B*B*n}function nu(B,t,e,i,n){let U=1-B;return 3*U*U*(e-t)+6*U*B*(i-e)+3*B*B*(n-i)}function Bu(B,t,e,i,n){let U=(B-t)/(n-t);for(let s=0;s<8;s++){let r=lh(U,t,e,i,n)-B;if(Math.abs(r)<1e-10)break;let a=nu(U,t,e,i,n);if(Math.abs(a)<1e-10)break;U=Math.max(0,Math.min(1,U-r/a))}return U}var Si=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=GB(e,this.TimeBufferType),this.values=GB(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:GB(t.times,Array),values:GB(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Ws(t.settings)&&(i.settings={inTangents:GB(t.settings.inTangents,Array),outTangents:GB(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ar(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case bU:e=this.InterpolantFactoryMethodDiscrete;break;case er:e=this.InterpolantFactoryMethodLinear;break;case Ls:e=this.InterpolantFactoryMethodSmooth;break;case go:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bU;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return Ls;case this.InterpolantFactoryMethodBezier:return go}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Ws(this.settings)&&(Ic(this.settings.inTangents,t),Ic(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Ws(this.settings)&&(gc(this.settings.inTangents,t),gc(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,U=0,s=n-1;for(;U!==n&&i[U]<t;)++U;for(;s!==-1&&i[s]>e;)--s;if(++s,U!==0||s!==n){U>=s&&(s=Math.max(s,1),U=s-1);let r=this.getValueSize();this.times=i.slice(U,s),this.values=this.values.slice(U*r,s*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,U=i.length;U===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let r=0;r!==U;r++){let a=i[r];if(typeof a=="number"&&isNaN(a)){Ot("KeyframeTrack: Time is not a valid number.",this,r,a),t=!1;break}if(s!==null&&s>a){Ot("KeyframeTrack: Out of order keys.",this,r,a,s),t=!1;break}s=a}if(n!==void 0&&Sp(n))for(let r=0,a=n.length;r!==a;++r){let o=n[r];if(isNaN(o)){Ot("KeyframeTrack: Value is not a valid number.",this,r,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ls,U=t.length-1,s=1;for(let r=1;r<U;++r){let a=!1,o=t[r],c=t[r+1];if(o!==c&&(r!==1||o!==t[0]))if(n)a=!0;else{let h=r*i,d=h-i,p=h+i;for(let u=0;u!==i;++u){let k=e[h+u];if(k!==e[d+u]||k!==e[p+u]){a=!0;break}}}if(a){if(r!==s){t[s]=t[r];let h=r*i,d=s*i;for(let p=0;p!==i;++p)e[d+p]=e[h+p]}++s}}if(U>0){t[s]=t[U];for(let r=U*i,a=s*i,o=0;o!==i;++o)e[a+o]=e[r+o];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Ws(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ic(B,t){for(let e=0,i=B.length;e!==i;e+=2)B[e]+=t}function gc(B,t){for(let e=0,i=B.length;e!==i;e+=2)B[e]*=t}Si.prototype.ValueTypeName="";Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=er;var Fn=class extends Si{constructor(t,e,i){super(t,e,i)}};Fn.prototype.ValueTypeName="bool";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=bU;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends Si{constructor(t,e,i,n){super(t,e,i,n)}};ur.prototype.ValueTypeName="color";var mr=class extends Si{constructor(t,e,i,n){super(t,e,i,n)}};mr.prototype.ValueTypeName="number";var fr=class extends Jn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let U=this.resultBuffer,s=this.sampleValues,r=this.valueSize,a=(i-e)/(n-e),o=t*r;for(let c=o+r;o!==c;o+=4)ri.slerpFlat(U,0,s,o-r,s,o,a);return U}},JU=class extends Si{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new fr(this.times,this.values,this.getValueSize(),t)}};JU.prototype.ValueTypeName="quaternion";JU.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Si{constructor(t,e,i){super(t,e,i)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=bU;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends Si{constructor(t,e,i,n){super(t,e,i,n)}};kr.prototype.ValueTypeName="vector";var Xs={enabled:!1,files:{},add:function(B,t){this.enabled!==!1&&(Rc(B)||(this.files[B]=t))},get:function(B){if(this.enabled!==!1&&!Rc(B))return this.files[B]},remove:function(B){delete this.files[B]},clear:function(){this.files={}}};function Rc(B){try{let t=B.slice(B.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var xr=class{constructor(t,e,i){let n=this,U=!1,s=0,r=0,a,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){r++,U===!1&&n.onStart!==void 0&&n.onStart(c,s,r),U=!0},this.itemEnd=function(c){s++,n.onProgress!==void 0&&n.onProgress(c,s,r),s===r&&(U=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return o.push(c,h),this},this.removeHandler=function(c){let h=o.indexOf(c);return h!==-1&&o.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=o.length;h<d;h+=2){let p=o[h],u=o[h+1];if(p.global&&(p.lastIndex=0),p.test(c))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ph=new xr,PB=class{constructor(t){this.manager=t!==void 0?t:ph,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,U){i.load(t,n,e,U)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};PB.DEFAULT_MATERIAL_NAME="__DEFAULT";var EB=new WeakMap,Ir=class extends PB{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let U=this,s=Xs.get(`image:${t}`);if(s!==void 0){if(s.complete===!0)U.manager.itemStart(t),setTimeout(function(){e&&e(s),U.manager.itemEnd(t)},0);else{let h=EB.get(s);h===void 0&&(h=[],EB.set(s,h)),h.push({onLoad:e,onError:n})}return s}let r=jB("img");function a(){c(),e&&e(this);let h=EB.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}EB.delete(this),U.manager.itemEnd(t)}function o(h){c(),n&&n(h),Xs.remove(`image:${t}`);let d=EB.get(this)||[];for(let p=0;p<d.length;p++){let u=d[p];u.onError&&u.onError(h)}EB.delete(this),U.manager.itemError(t),U.manager.itemEnd(t)}function c(){r.removeEventListener("load",a,!1),r.removeEventListener("error",o,!1)}return r.addEventListener("load",a,!1),r.addEventListener("error",o,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),Xs.add(`image:${t}`,r),U.manager.itemStart(t),r.fetchPriority=this.priority,r.src=t,r}};var FU=class extends PB{constructor(t){super(t)}load(t,e,i,n){let U=new ui,s=new Ir(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(t,function(r){U.image=r,U.needsUpdate=!0,e!==void 0&&e(U)},i,n),U}},WU=class extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},jU=class extends WU{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xo=new Dt,$c=new J,bc=new J,gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tn,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$c.setFromMatrixPosition(t.matrixWorld),e.position.copy($c),bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){xo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(xo,t.coordinateSystem,t.reversedDepth);let U=this._frameExtents,s=n?n.z/U.x:1,r=n?n.w/U.y:1,a=n?n.x/U.x:0,o=n?n.y/U.y:0;t.coordinateSystem===WB||t.reversedDepth?e.set(.5*s,0,0,.5*s+a,0,.5*r,0,.5*r+o,0,0,1,0,0,0,0,1):e.set(.5*s,0,0,.5*s+a,0,.5*r,0,.5*r+o,0,0,.5,.5,0,0,0,1),e.multiply(xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},js=new J,zs=new ri,Qi=new J,zU=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(js,zs,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(js,zs,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(js,zs,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(js,zs,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gn=new J,Mc=new Nt,Zc=new Nt,pi=class extends zU{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,Mc,Zc),e.subVectors(Zc,Mc)}setViewOffset(t,e,i,n,U,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=U,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wa*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,U=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let a=s.fullWidth,o=s.fullHeight;U+=s.offsetX*n/a,e-=s.offsetY*i/o,n*=s.width/a,i*=s.height/o}let r=this.filmOffset;r!==0&&(U+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(U,U+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oB=class extends zU{constructor(t=-1,e=1,i=1,n=-1,U=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=U,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,U,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=U,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,U=i-t,s=i+t,r=n+e,a=n-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;U+=o*this.view.offsetX,s=U+o*this.view.width,r-=c*this.view.offsetY,a=r-c*this.view.height}this.projectionMatrix.makeOrthographic(U,s,r,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zo=class extends gr{constructor(){super(new oB(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},LU=class extends WU{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Zo}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var NB=-90,yB=1,wB=class extends Pe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new pi(NB,yB,t,e);n.layers=this.layers,this.add(n);let U=new pi(NB,yB,t,e);U.layers=this.layers,this.add(U);let s=new pi(NB,yB,t,e);s.layers=this.layers,this.add(s);let r=new pi(NB,yB,t,e);r.layers=this.layers,this.add(r);let a=new pi(NB,yB,t,e);a.layers=this.layers,this.add(a);let o=new pi(NB,yB,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,U,s,r,a]=e;for(let o of e)this.remove(o);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),U.up.set(0,0,-1),U.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===WB)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),U.up.set(0,0,1),U.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[U,s,r,a,o,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let k=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let l=!1;t.isWebGLRenderer===!0?l=t.state.buffers.depth.getReversed():l=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),l&&t.autoClear===!1&&t.clearDepth(),t.render(e,U),t.setRenderTarget(i,1,n),l&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,2,n),l&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,3,n),l&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,4,n),l&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),i.texture.mipmapsAutoUpdate=k,t.setRenderTarget(i,5,n),l&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,d,p),t.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},Rr=class extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ud="\\[\\]\\.:\\/",Uu=new RegExp("["+Ud+"]","g"),sd="[^"+Ud+"]",su="[^"+Ud.replace("\\.","")+"]",ru=/((?:WC+[\/:])*)/.source.replace("WC",sd),au=/(WCOD+)?/.source.replace("WCOD",su),ou=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sd),du=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sd),cu=new RegExp("^"+ru+au+ou+du+"$"),hu=["material","materials","bones","map"],_o=class{constructor(t,e,i){let n=i||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,U=i.length;n!==U;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},$e=class B{constructor(t,e,i){this.path=e,this.parsedPath=i||B.parseTrackName(e),this.node=B.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new B.Composite(t,e,i):new B(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Uu,"")}static parseTrackName(t){let e=cu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let U=i.nodeName.substring(n+1);hu.indexOf(U)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=U)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(U){for(let s=0;s<U.length;s++){let r=U[s];if(r.name===e||r.uuid===e)return r;let a=i(r.children);if(a)return a}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,U=i.length;n!==U;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,U=i.length;n!==U;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,U=i.length;n!==U;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,U=i.length;n!==U;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,U=e.propertyIndex;if(t||(t=B.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let o=e.objectIndex;switch(i){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===o){o=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(o!==void 0){if(t[o]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let s=t[n];if(s===void 0){let o=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+o+"."+n+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?r=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(U!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[U]!==void 0&&(U=t.morphTargetDictionary[U])}a=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=U}else s.fromArray!==void 0&&s.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(a=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=_o;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ig=new Float32Array(1);var _c=new Dt,HU=class{constructor(t,e,i=0,n=1/0){this.ray=new sB(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new HB,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _c.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_c),this}intersectObject(t,e=!0,i=[]){return So(t,this,i,e),i.sort(Sc),i}intersectObjects(t,e=!0,i=[]){for(let n=0,U=t.length;n<U;n++)So(t[n],this,i,e);return i.sort(Sc),i}};function Sc(B,t){return B.distance-t.distance}function So(B,t,e,i){let n=!0;if(B.layers.test(t.layers)&&B.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let U=B.children;for(let s=0,r=U.length;s<r;s++)So(U[s],t,e,!0)}}var Co=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let U=this.elements;return U[0]=t,U[2]=e,U[1]=i,U[3]=n,this}};function rd(B,t,e,i){let n=Au(i);switch(e){case Po:return B*t;case vr:return B*t/n.components*n.byteLength;case Gr:return B*t/n.components*n.byteLength;case zn:return B*t*2/n.components*n.byteLength;case Er:return B*t*2/n.components*n.byteLength;case wo:return B*t*3/n.components*n.byteLength;case Ni:return B*t*4/n.components*n.byteLength;case Nr:return B*t*4/n.components*n.byteLength;case VU:case PU:return Math.floor((B+3)/4)*Math.floor((t+3)/4)*8;case wU:case YU:return Math.floor((B+3)/4)*Math.floor((t+3)/4)*16;case Tr:case Fr:return Math.max(B,16)*Math.max(t,8)/4;case yr:case Jr:return Math.max(B,8)*Math.max(t,8)/2;case Wr:case jr:case Lr:case Hr:return Math.floor((B+3)/4)*Math.floor((t+3)/4)*8;case zr:case QU:case Xr:return Math.floor((B+3)/4)*Math.floor((t+3)/4)*16;case Or:return Math.floor((B+3)/4)*Math.floor((t+3)/4)*16;case Vr:return Math.floor((B+4)/5)*Math.floor((t+3)/4)*16;case Pr:return Math.floor((B+4)/5)*Math.floor((t+4)/5)*16;case wr:return Math.floor((B+5)/6)*Math.floor((t+4)/5)*16;case Yr:return Math.floor((B+5)/6)*Math.floor((t+5)/6)*16;case Qr:return Math.floor((B+7)/8)*Math.floor((t+4)/5)*16;case Dr:return Math.floor((B+7)/8)*Math.floor((t+5)/6)*16;case ta:return Math.floor((B+7)/8)*Math.floor((t+7)/8)*16;case ea:return Math.floor((B+9)/10)*Math.floor((t+4)/5)*16;case ia:return Math.floor((B+9)/10)*Math.floor((t+5)/6)*16;case na:return Math.floor((B+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((B+9)/10)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((B+11)/12)*Math.floor((t+9)/10)*16;case sa:return Math.floor((B+11)/12)*Math.floor((t+11)/12)*16;case ra:case aa:case oa:return Math.ceil(B/4)*Math.ceil(t/4)*16;case da:case ca:return Math.ceil(B/4)*Math.ceil(t/4)*8;case DU:case ha:return Math.ceil(B/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Au(B){switch(B){case Ri:case Ho:return{byteLength:1,components:1};case tU:case Xo:case $i:return{byteLength:2,components:1};case qr:case Kr:return{byteLength:2,components:4};case Ci:case Cr:case qi:return{byteLength:4,components:1};case Oo:case Vo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${B}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$r}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$r);function yh(){let B=null,t=!1,e=null,i=null;function n(U,s){i=B.requestAnimationFrame(n),e(U,s)}return{start:function(){t!==!0&&e!==null&&B!==null&&(i=B.requestAnimationFrame(n),t=!0)},stop:function(){B!==null&&B.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(U){e=U},setContext:function(U){B=U}}}function lu(B){let t=new WeakMap;function e(r,a){let o=r.array,c=r.usage,h=o.byteLength,d=B.createBuffer();B.bindBuffer(a,d),B.bufferData(a,o,c),r.onUploadCallback();let p;if(o instanceof Float32Array)p=B.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)p=B.HALF_FLOAT;else if(o instanceof Uint16Array)r.isFloat16BufferAttribute?p=B.HALF_FLOAT:p=B.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=B.SHORT;else if(o instanceof Uint32Array)p=B.UNSIGNED_INT;else if(o instanceof Int32Array)p=B.INT;else if(o instanceof Int8Array)p=B.BYTE;else if(o instanceof Uint8Array)p=B.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)p=B.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:d,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:h}}function i(r,a,o){let c=a.array,h=a.updateRanges;if(B.bindBuffer(o,r),h.length===0)B.bufferSubData(o,0,c);else{h.sort((p,u)=>p.start-u.start);let d=0;for(let p=1;p<h.length;p++){let u=h[d],k=h[p];k.start<=u.start+u.count+1?u.count=Math.max(u.count,k.start+k.count-u.start):(++d,h[d]=k)}h.length=d+1;for(let p=0,u=h.length;p<u;p++){let k=h[p];B.bufferSubData(o,k.start*c.BYTES_PER_ELEMENT,c,k.start,k.count)}a.clearUpdateRanges()}a.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function U(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=t.get(r);a&&(B.deleteBuffer(a.buffer),t.delete(r))}function s(r,a){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let c=t.get(r);(!c||c.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let o=t.get(r);if(o===void 0)t.set(r,e(r,a));else if(o.version<r.version){if(o.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(o.buffer,r,a),o.version=r.version}}return{get:n,remove:U,update:s}}var pu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uu=`#ifdef USE_ALPHAHASH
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
#endif`,mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iu=`#ifdef USE_AOMAP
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
#endif`,gu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ru=`#ifdef USE_BATCHING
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
#endif`,$u=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_u=`#ifdef USE_IRIDESCENCE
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
#endif`,Su=`#ifdef USE_BUMPMAP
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
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Eu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tu=`#define PI 3.141592653589793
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
} // validated`,Ju=`vec3 transformedNormal = objectNormal;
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
#endif`,Fu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xu=`#ifdef USE_ENVMAP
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
#endif`,Ou=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vu=`#ifdef USE_ENVMAP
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
#endif`,Pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wu=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Du=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
}`,A0=`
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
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
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D0=`float getShadowMask() {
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
}`,tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform float backgroundBlurriness;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
}`,gm=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,Km=`#define MATCAP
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
}`,vm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Em=`#define NORMAL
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
}`,Nm=`#define PHONG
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
}`,ym=`#define PHONG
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
}`,Tm=`#define STANDARD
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
}`,Jm=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,jm=`uniform float size;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Xm=`uniform float rotation;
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
}`,Om=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:pu,alphahash_pars_fragment:uu,alphamap_fragment:mu,alphamap_pars_fragment:fu,alphatest_fragment:ku,alphatest_pars_fragment:xu,aomap_fragment:Iu,aomap_pars_fragment:gu,batching_pars_vertex:Ru,batching_vertex:$u,begin_vertex:bu,beginnormal_vertex:Mu,bsdfs:Zu,iridescence_fragment:_u,bumpmap_pars_fragment:Su,clipping_planes_fragment:Cu,clipping_planes_pars_fragment:qu,clipping_planes_pars_vertex:Ku,clipping_planes_vertex:vu,color_fragment:Gu,color_pars_fragment:Eu,color_pars_vertex:Nu,color_vertex:yu,common:Tu,defaultnormal_vertex:Ju,displacementmap_pars_vertex:Fu,displacementmap_vertex:Wu,emissivemap_fragment:ju,emissivemap_pars_fragment:zu,colorspace_fragment:Lu,colorspace_pars_fragment:Hu,envmap_fragment:Xu,envmap_common_pars_fragment:Ou,envmap_pars_fragment:Vu,envmap_pars_vertex:Pu,envmap_physical_pars_fragment:s0,envmap_vertex:wu,fog_vertex:Yu,fog_pars_vertex:Qu,fog_fragment:Du,fog_pars_fragment:t0,gradientmap_pars_fragment:e0,lightmap_pars_fragment:i0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:B0,lights_pars_begin:U0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:d0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:A0,lights_fragment_maps:l0,lights_fragment_end:p0,lightprobes_pars_fragment:u0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:x0,map_fragment:I0,map_pars_fragment:g0,map_particle_fragment:R0,map_particle_pars_fragment:$0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:M0,morphinstance_vertex:Z0,morphcolor_vertex:_0,morphnormal_vertex:S0,morphtarget_pars_vertex:C0,morphtarget_vertex:q0,normal_fragment_begin:K0,normal_fragment_maps:v0,normal_pars_fragment:G0,normal_pars_vertex:E0,normal_vertex:N0,normalmap_pars_fragment:y0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:J0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:W0,opaque_fragment:j0,packing:z0,premultiplied_alpha_fragment:L0,project_vertex:H0,dithering_fragment:X0,dithering_pars_fragment:O0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:Y0,shadowmap_vertex:Q0,shadowmask_pars_fragment:D0,skinbase_vertex:tm,skinning_pars_vertex:em,skinning_vertex:im,skinnormal_vertex:nm,specularmap_fragment:Bm,specularmap_pars_fragment:Um,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:dm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:Am,background_vert:lm,background_frag:pm,backgroundCube_vert:um,backgroundCube_frag:mm,cube_vert:fm,cube_frag:km,depth_vert:xm,depth_frag:Im,distance_vert:gm,distance_frag:Rm,equirect_vert:$m,equirect_frag:bm,linedashed_vert:Mm,linedashed_frag:Zm,meshbasic_vert:_m,meshbasic_frag:Sm,meshlambert_vert:Cm,meshlambert_frag:qm,meshmatcap_vert:Km,meshmatcap_frag:vm,meshnormal_vert:Gm,meshnormal_frag:Em,meshphong_vert:Nm,meshphong_frag:ym,meshphysical_vert:Tm,meshphysical_frag:Jm,meshtoon_vert:Fm,meshtoon_frag:Wm,points_vert:jm,points_frag:zm,shadow_vert:Lm,shadow_frag:Hm,sprite_vert:Xm,sprite_frag:Om},Rt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Un={basic:{uniforms:ai([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:ai([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:ai([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:ai([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:ai([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:ai([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:ai([Rt.points,Rt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:ai([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:ai([Rt.common,Rt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:ai([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:ai([Rt.sprite,Rt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:ai([Rt.common,Rt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:ai([Rt.lights,Rt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Un.physical={uniforms:ai([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var la={r:0,b:0,g:0},Vm=new Dt,Th=new Pt;Th.set(-1,0,0,0,1,0,0,0,1);function Pm(B,t,e,i,n,U){let s=new Ht(0),r=n===!0?0:1,a,o,c=null,h=0,d=null;function p(f){let M=f.isScene===!0?f.background:null;if(M&&M.isTexture){let I=f.backgroundBlurriness>0;M=t.get(M,I)}return M}function u(f){let M=!1,I=p(f);I===null?l(s,r):I&&I.isColor&&(l(I,1),M=!0);let Z=B.xr.getEnvironmentBlendMode();Z==="additive"?e.buffers.color.setClear(0,0,0,1,U):Z==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,U),(B.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),B.clear(B.autoClearColor,B.autoClearDepth,B.autoClearStencil))}function k(f,M){let I=p(M);I&&I.isCubeTexture?(o===void 0&&(o=new jt(new nn(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:pB(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(Z,$,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=I,o.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(M.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Th),o.material.toneMapped=re.getTransfer(I.colorSpace)!==ue,(c!==I||h!==I.version||d!==B.toneMapping)&&(o.material.needsUpdate=!0,c=I,h=I.version,d=B.toneMapping),o.layers.enableAll(),f.unshift(o,o.geometry,o.material,0,0,null)):I&&I.isTexture&&(a===void 0&&(a=new jt(new Xi(2,2),new Se({name:"BackgroundMaterial",uniforms:pB(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=I,a.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,a.material.toneMapped=re.getTransfer(I.colorSpace)!==ue,I.matrixAutoUpdate===!0&&I.updateMatrix(),a.material.uniforms.uvTransform.value.copy(I.matrix),(c!==I||h!==I.version||d!==B.toneMapping)&&(a.material.needsUpdate=!0,c=I,h=I.version,d=B.toneMapping),a.layers.enableAll(),f.unshift(a,a.geometry,a.material,0,0,null))}function l(f,M){f.getRGB(la,Bd(B)),e.buffers.color.setClear(la.r,la.g,la.b,M,U)}function A(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return s},setClearColor:function(f,M=1){s.set(f),r=M,l(s,r)},getClearAlpha:function(){return r},setClearAlpha:function(f){r=f,l(s,r)},render:u,addToRenderList:k,dispose:A}}function wm(B,t){let e=B.getParameter(B.MAX_VERTEX_ATTRIBS),i={},n=d(null),U=n,s=!1;function r(S,K,v,q,z){let N=!1,E=h(S,q,v,K);U!==E&&(U=E,o(U.object)),N=p(S,q,v,z),N&&u(S,q,v,z),z!==null&&t.update(z,B.ELEMENT_ARRAY_BUFFER),(N||s)&&(s=!1,I(S,K,v,q),z!==null&&B.bindBuffer(B.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function a(){return B.createVertexArray()}function o(S){return B.bindVertexArray(S)}function c(S){return B.deleteVertexArray(S)}function h(S,K,v,q){let z=q.wireframe===!0,N=i[K.id];N===void 0&&(N={},i[K.id]=N);let E=S.isInstancedMesh===!0?S.id:0,L=N[E];L===void 0&&(L={},N[E]=L);let F=L[v.id];F===void 0&&(F={},L[v.id]=F);let H=F[z];return H===void 0&&(H=d(a()),F[z]=H),H}function d(S){let K=[],v=[],q=[];for(let z=0;z<e;z++)K[z]=0,v[z]=0,q[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:v,attributeDivisors:q,object:S,attributes:{},index:null}}function p(S,K,v,q){let z=U.attributes,N=K.attributes,E=0,L=v.getAttributes();for(let F in L)if(L[F].location>=0){let w=z[F],Ut=N[F];if(Ut===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(Ut=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(Ut=S.instanceColor)),w===void 0||w.attribute!==Ut||Ut&&w.data!==Ut.data)return!0;E++}return U.attributesNum!==E||U.index!==q}function u(S,K,v,q){let z={},N=K.attributes,E=0,L=v.getAttributes();for(let F in L)if(L[F].location>=0){let w=N[F];w===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(w=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(w=S.instanceColor));let Ut={};Ut.attribute=w,w&&w.data&&(Ut.data=w.data),z[F]=Ut,E++}U.attributes=z,U.attributesNum=E,U.index=q}function k(){let S=U.newAttributes;for(let K=0,v=S.length;K<v;K++)S[K]=0}function l(S){A(S,0)}function A(S,K){let v=U.newAttributes,q=U.enabledAttributes,z=U.attributeDivisors;v[S]=1,q[S]===0&&(B.enableVertexAttribArray(S),q[S]=1),z[S]!==K&&(B.vertexAttribDivisor(S,K),z[S]=K)}function f(){let S=U.newAttributes,K=U.enabledAttributes;for(let v=0,q=K.length;v<q;v++)K[v]!==S[v]&&(B.disableVertexAttribArray(v),K[v]=0)}function M(S,K,v,q,z,N,E){E===!0?B.vertexAttribIPointer(S,K,v,z,N):B.vertexAttribPointer(S,K,v,q,z,N)}function I(S,K,v,q){k();let z=q.attributes,N=v.getAttributes(),E=K.defaultAttributeValues;for(let L in N){let F=N[L];if(F.location>=0){let H=z[L];if(H===void 0&&(L==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),L==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),H!==void 0){let w=H.normalized,Ut=H.itemSize,gt=t.get(H);if(gt===void 0)continue;let V=gt.buffer,j=gt.type,it=gt.bytesPerElement,rt=j===B.INT||j===B.UNSIGNED_INT||H.gpuType===Cr;if(H.isInterleavedBufferAttribute){let Bt=H.data,xt=Bt.isInterleavedBuffer===!0?Bt.stride:Bt.itemSize,Lt=H.offset;if(Bt.isInstancedInterleavedBuffer||Bt.isInstancedBufferAttribute){for(let ft=0;ft<F.locationSize;ft++)A(F.location+ft,Bt.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Bt.meshPerAttribute*Bt.count)}else for(let ft=0;ft<F.locationSize;ft++)l(F.location+ft);B.bindBuffer(B.ARRAY_BUFFER,V);for(let ft=0;ft<F.locationSize;ft++)M(F.location+ft,Ut/F.locationSize,j,w,xt*it,(Lt+Ut/F.locationSize*ft)*it,rt)}else{if(H.isInstancedBufferAttribute){for(let Bt=0;Bt<F.locationSize;Bt++)A(F.location+Bt,H.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Bt=0;Bt<F.locationSize;Bt++)l(F.location+Bt);B.bindBuffer(B.ARRAY_BUFFER,V);for(let Bt=0;Bt<F.locationSize;Bt++)M(F.location+Bt,Ut/F.locationSize,j,w,Ut*it,Ut/F.locationSize*Bt*it,rt)}}else if(E!==void 0){let w=E[L];if(w!==void 0)switch(w.length){case 2:B.vertexAttrib2fv(F.location,w);break;case 3:B.vertexAttrib3fv(F.location,w);break;case 4:B.vertexAttrib4fv(F.location,w);break;default:B.vertexAttrib1fv(F.location,w)}}}}f()}function Z(){_();for(let S in i){let K=i[S];for(let v in K){let q=K[v];for(let z in q){let N=q[z];for(let E in N)c(N[E].object),delete N[E];delete q[z]}}delete i[S]}}function $(S){if(i[S.id]===void 0)return;let K=i[S.id];for(let v in K){let q=K[v];for(let z in q){let N=q[z];for(let E in N)c(N[E].object),delete N[E];delete q[z]}}delete i[S.id]}function m(S){for(let K in i){let v=i[K];for(let q in v){let z=v[q];if(z[S.id]===void 0)continue;let N=z[S.id];for(let E in N)c(N[E].object),delete N[E];delete z[S.id]}}}function x(S){for(let K in i){let v=i[K],q=S.isInstancedMesh===!0?S.id:0,z=v[q];if(z!==void 0){for(let N in z){let E=z[N];for(let L in E)c(E[L].object),delete E[L];delete z[N]}delete v[q],Object.keys(v).length===0&&delete i[K]}}}function _(){g(),s=!0,U!==n&&(U=n,o(U.object))}function g(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:_,resetDefaultState:g,dispose:Z,releaseStatesOfGeometry:$,releaseStatesOfObject:x,releaseStatesOfProgram:m,initAttributes:k,enableAttribute:l,disableUnusedAttributes:f}}function Ym(B,t,e){let i;function n(a){i=a}function U(a,o){B.drawArrays(i,a,o),e.update(o,i,1)}function s(a,o,c){c!==0&&(B.drawArraysInstanced(i,a,o,c),e.update(o,i,c))}function r(a,o,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,o,0,c);let d=0;for(let p=0;p<c;p++)d+=o[p];e.update(d,i,1)}this.setMode=n,this.render=U,this.renderInstances=s,this.renderMultiDraw=r}function Qm(B,t,e,i){let n;function U(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");n=B.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(m){return!(m!==Ni&&i.convert(m)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(m){let x=m===$i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Ri&&m!==qi&&!x&&i.convert(m)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE))}function a(m){if(m==="highp"){if(B.getShaderPrecisionFormat(B.VERTEX_SHADER,B.HIGH_FLOAT).precision>0&&B.getShaderPrecisionFormat(B.FRAGMENT_SHADER,B.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&B.getShaderPrecisionFormat(B.VERTEX_SHADER,B.MEDIUM_FLOAT).precision>0&&B.getShaderPrecisionFormat(B.FRAGMENT_SHADER,B.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",c=a(o);c!==o&&(Wt("WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=B.getParameter(B.MAX_TEXTURE_IMAGE_UNITS),u=B.getParameter(B.MAX_VERTEX_TEXTURE_IMAGE_UNITS),k=B.getParameter(B.MAX_TEXTURE_SIZE),l=B.getParameter(B.MAX_CUBE_MAP_TEXTURE_SIZE),A=B.getParameter(B.MAX_VERTEX_ATTRIBS),f=B.getParameter(B.MAX_VERTEX_UNIFORM_VECTORS),M=B.getParameter(B.MAX_VARYING_VECTORS),I=B.getParameter(B.MAX_FRAGMENT_UNIFORM_VECTORS),Z=B.getParameter(B.MAX_SAMPLES),$=B.getParameter(B.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:a,textureFormatReadable:s,textureTypeReadable:r,precision:o,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:u,maxTextureSize:k,maxCubemapSize:l,maxAttributes:A,maxVertexUniforms:f,maxVaryings:M,maxFragmentUniforms:I,maxSamples:Z,samples:$}}function Dm(B){let t=this,e=null,i=0,n=!1,U=!1,s=new zi,r=new Pt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||n;return n=d,i=h.length,p},this.beginShadows=function(){U=!0,c(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(h,d){e=c(h,d,0)},this.setState=function(h,d,p){let u=h.clippingPlanes,k=h.clipIntersection,l=h.clipShadows,A=B.get(h);if(!n||u===null||u.length===0||U&&!l)U?c(null):o();else{let f=U?0:i,M=f*4,I=A.clippingState||null;a.value=I,I=c(u,d,M,p);for(let Z=0;Z!==M;++Z)I[Z]=e[Z];A.clippingState=I,this.numIntersection=k?this.numPlanes:0,this.numPlanes+=f}};function o(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(h,d,p,u){let k=h!==null?h.length:0,l=null;if(k!==0){if(l=a.value,u!==!0||l===null){let A=p+k*4,f=d.matrixWorldInverse;r.getNormalMatrix(f),(l===null||l.length<A)&&(l=new Float32Array(A));for(let M=0,I=p;M!==k;++M,I+=4)s.copy(h[M]).applyMatrix4(f,r),s.normal.toArray(l,I),l[I+3]=s.constant}a.value=l,a.needsUpdate=!0}return t.numPlanes=k,t.numIntersection=0,l}}var is=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new GU(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new nn(5,5,5),U=new Se({name:"CubemapFromEquirect",uniforms:pB(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:cB});U.uniforms.tEquirect.value=e;let s=new jt(n,U),r=e.minFilter;return e.minFilter===Oi&&(e.minFilter=ei),new wB(1,10,this).update(t,s),e.minFilter=r,s.geometry.dispose(),s.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let U=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,i,n);t.setRenderTarget(U)}},uh=256,tf=3,ef=20,Jh=256,Fh=16,nf=3,Bf=new J,Uf=new Ht,iU=class B{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wB(1,10,null),this._boxMesh=new jt(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,U={}){let{size:s=256,position:r=Bf}=U,a=this._renderer;this._setSize(s);let o=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let h=a.autoClear,d=a.autoClearColor,p=a.autoClearDepth,u=a.autoClearStencil,k=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,k===null&&(t.background=a.getClearColor(Uf));let l=new wB(i,n,c);return l.position.copy(r),l.update(a,t),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=p,a.autoClearStencil=u,t.background=k,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(uh,ch(t))}_fromTexture(t,e){t.mapping===AB||t.mapping===DB?this._setSize(t.image.length===0?uh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=mh(t,!1,!1),i=Math.log2(t)-tf;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,U=this._cubeCamera;n.material=i,U.renderTarget=t,U.activeMipmapLevel=e;let s=t.width>>e;t.viewport.set(0,0,s,s),U.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===AB||t.mapping===DB?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sf(),this._integrationMaterial=rf());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let U=this._integrationMaterial.uniforms;U.envMap.value=this._sourceTarget.texture,U.sourceLod.value=Math.log2(e/Fh);for(let s=0;s<=i;s++){let r=B.lodToRoughness(s,i);if(s>i-nf)U.roughness.value=r,this._renderCube(t,s,this._integrationMaterial);else{let a=r>0?Math.log2(e)+.5*Math.log2(6/(Jh*Math.pow(r,4)))+.5:0;n.roughness.value=r,n.lodBias.value=a,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=af());let i=this._blurMaterial,n=i.uniforms,U=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=U.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(U,0,i)}};function mh(B,t,e){return new is(B,{minFilter:Oi,generateMipmaps:t,type:$i,colorSpace:BB,depthBuffer:e})}function ns(B,t,e){return new Se({name:B,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:Je,blending:cB,depthTest:!1,depthWrite:!1})}function sf(){return ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jh}u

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
	`)}function rf(){return ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fh}},`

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
	`)}function af(){return ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ef}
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
	`)}function fh(){return ns("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kh(){return ns("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function of(B){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?s(d):U(d)}function U(d){if(d&&d.isTexture){let p=d.mapping;if(p===Zr||p===_r)if(t.has(d)){let u=t.get(d).texture;return r(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let k=new is(u.height);return k.fromEquirectangularTexture(B,d),t.set(d,k),d.addEventListener("dispose",o),r(k.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,u=p===Zr||p===_r,k=p===AB||p===DB;if(u||k){let l=e.get(d),A=l!==void 0?l.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==A)return i===null&&(i=new iU(B)),l=u?i.fromEquirectangular(d,l):i.fromCubemap(d,l),l.texture.pmremVersion=d.pmremVersion,e.set(d,l),l.texture;if(l!==void 0)return l.texture;{let f=d.image;return u&&f&&f.height>0||k&&f&&a(f)?(i===null&&(i=new iU(B)),l=u?i.fromEquirectangular(d):i.fromCubemap(d),l.texture.pmremVersion=d.pmremVersion,e.set(d,l),d.addEventListener("dispose",c),l.texture):null}}}return d}function r(d,p){return p===Zr?d.mapping=AB:p===_r&&(d.mapping=DB),d}function a(d){let p=0,u=6;for(let k=0;k<u;k++)d[k]!==void 0&&p++;return p===u}function o(d){let p=d.target;p.removeEventListener("dispose",o);let u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function c(d){let p=d.target;p.removeEventListener("dispose",c);let u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function df(B){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=B.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&$U("WebGLRenderer: "+i+" extension not supported."),n}}}function cf(B,t,e,i){let n={},U=new WeakMap,s=new FinalizationRegistry(u=>delete n[u]);function r(u){a(u.target)}function a(u){u.index!==null&&t.remove(u.index);for(let l in u.attributes)t.remove(u.attributes[l]);u.removeEventListener("dispose",r),delete n[u.id],s.unregister(u);let k=U.get(u);k&&(t.remove(k),U.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(u,k){return n[k.id]!==void 0||(k.addEventListener("dispose",r),n[k.id]=new WeakRef(k),s.register(k,k.id,k),e.memory.geometries++),k}function c(u){let k=u.attributes;for(let l in k)t.update(k[l],B.ARRAY_BUFFER)}function h(u){let k=u.index,l=u.attributes.position,A=0;if(l===void 0)return;let f=k!==null?k.array.length:l.array.length/3-1,M=l.count>=65535?SU:_U,I=new M(Math.ceil(f/3)*6,1),Z=I.array;if(k!==null){let m=k.array;A=k.version;for(let x=0,_=0;x<f;x+=3){let g=m[x+0],S=m[x+1],K=m[x+2];Z[_++]=g,Z[_++]=S,Z[_++]=S,Z[_++]=K,Z[_++]=K,Z[_++]=g}}else{A=l.version;for(let m=0,x=0;m<f;m+=3){let _=m+0,g=m+1,S=m+2;Z[x++]=_,Z[x++]=g,Z[x++]=g,Z[x++]=S,Z[x++]=S,Z[x++]=_}}I.version=A;let $=U.get(u);$&&t.remove($),U.set(u,I)}function d(u){let k=U.get(u);if(k){let l=u.index;l!==null&&k.version<l.version&&h(u)}else h(u);return U.get(u)}function p(){for(let u in n){let k=n[u].deref();k!==void 0&&a(k)}}return{get:o,update:c,getWireframeAttribute:d,dispose:p}}function hf(B,t,e){let i;function n(h){i=h}let U,s;function r(h){U=h.type,s=h.bytesPerElement}function a(h,d){B.drawElements(i,d,U,h*s),e.update(d,i,1)}function o(h,d,p){p!==0&&(B.drawElementsInstanced(i,d,U,h*s,p),e.update(d,i,p))}function c(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,U,h,0,p);let k=0;for(let l=0;l<p;l++)k+=d[l];e.update(k,i,1)}this.setMode=n,this.setIndex=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=c}function Af(B){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(U,s,r){switch(e.calls++,s){case B.TRIANGLES:e.triangles+=r*(U/3);break;case B.LINES:e.lines+=r*(U/2);break;case B.LINE_STRIP:e.lines+=r*(U-1);break;case B.LINE_LOOP:e.lines+=r*U;break;case B.POINTS:e.points+=r*U;break;default:Ot("WebGLInfo: Unknown draw mode:",s);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function lf(B,t,e){let i=new WeakMap,n=new le;function U(s,r,a){let o=s.morphTargetInfluences,c=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(r);if(d===void 0||d.count!==h){let _=function(){m.dispose(),i.delete(r),r.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=r.morphAttributes.position!==void 0,u=r.morphAttributes.normal!==void 0,k=r.morphAttributes.color!==void 0,l=r.morphAttributes.position||[],A=r.morphAttributes.normal||[],f=r.morphAttributes.color||[],M=0;p===!0&&(M=1),u===!0&&(M=2),k===!0&&(M=3);let I=r.attributes.position.count*M,Z=1;I>t.maxTextureSize&&(Z=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let $=new Float32Array(I*Z*4*h),m=new ZU($,I,Z,h);m.type=qi,m.needsUpdate=!0;let x=M*4;for(let g=0;g<h;g++){let S=l[g],K=A[g],v=f[g],q=I*Z*4*g;for(let z=0;z<S.count;z++){let N=z*x;p===!0&&(n.fromBufferAttribute(S,z),$[q+N+0]=n.x,$[q+N+1]=n.y,$[q+N+2]=n.z,$[q+N+3]=0),u===!0&&(n.fromBufferAttribute(K,z),$[q+N+4]=n.x,$[q+N+5]=n.y,$[q+N+6]=n.z,$[q+N+7]=0),k===!0&&(n.fromBufferAttribute(v,z),$[q+N+8]=n.x,$[q+N+9]=n.y,$[q+N+10]=n.z,$[q+N+11]=v.itemSize===4?n.w:1)}}d={count:h,texture:m,size:new Nt(I,Z)},i.set(r,d),r.addEventListener("dispose",_)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)a.getUniforms().setValue(B,"morphTexture",s.morphTexture,e);else{let p=0;for(let k=0;k<o.length;k++)p+=o[k];let u=r.morphTargetsRelative?1:1-p;a.getUniforms().setValue(B,"morphTargetBaseInfluence",u),a.getUniforms().setValue(B,"morphTargetInfluences",o)}a.getUniforms().setValue(B,"morphTargetsTexture",d.texture,e),a.getUniforms().setValue(B,"morphTargetsTextureSize",d.size)}return{update:U}}function pf(B,t,e,i,n){let U=new WeakMap;function s(o){let c=n.render.frame,h=o.geometry,d=t.get(o,h);if(U.get(d)!==c&&(t.update(d),U.set(d,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),U.get(o)!==c&&(e.update(o.instanceMatrix,B.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,B.ARRAY_BUFFER),U.set(o,c))),o.isSkinnedMesh){let p=o.skeleton;U.get(p)!==c&&(p.update(),U.set(p,c))}return d}function r(){U=new WeakMap}function a(o){let c=o.target;c.removeEventListener("dispose",a),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}var uf={[yo]:"LINEAR_TONE_MAPPING",[To]:"REINHARD_TONE_MAPPING",[Jo]:"CINEON_TONE_MAPPING",[Fo]:"ACES_FILMIC_TONE_MAPPING",[jo]:"AGX_TONE_MAPPING",[zo]:"NEUTRAL_TONE_MAPPING",[Wo]:"CUSTOM_TONE_MAPPING"};function mf(B,t,e,i,n,U){let s=new Ve(t,e,{type:B,depthBuffer:n,stencilBuffer:U,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),r=null,a=null,o=null,c=new ce;c.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let h=new or({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new jt(c,h),p=new oB(-1,1,1,-1,0,1),u=null,k=null,l=!1,A,f=null,M=[],I=!1;this.setSize=function(Z,$){s.setSize(Z,$),r!==null&&r.setSize(Z,$),a!==null&&a.setSize(Z,$);for(let m=0;m<M.length;m++){let x=M[m];x.setSize&&x.setSize(Z,$)}},this.setEffects=function(Z){M=Z,I=M.length>0&&M[0].isRenderPass===!0;let $=s.width,m=s.height;M.length>0&&r===null&&(r=new Ve($,m,{type:$i,depthBuffer:!1,stencilBuffer:!1}),a=new Ve($,m,{type:$i,depthBuffer:!1,stencilBuffer:!1}));let x=n===!0&&M.some(_=>_.needsDepthTexture===!0);x!==(s.depthTexture!==null)&&(x===!0&&o===null&&(o=new Hi($,m),U===!0&&(o.format=In,o.type=lB)),s.dispose(),s.depthTexture=x?o:null,s.resolveDepthBuffer=x,s.storeMultisampledDepthBuffer=x);for(let _=0;_<M.length;_++){let g=M[_];g.setSize&&g.setSize($,m),x&&g.needsDepthTexture===!0&&g.setDepthTexture&&g.setDepthTexture(o)}},this.begin=function(Z,$){if(l||Z.toneMapping===Ei&&M.length===0)return!1;if(f=$,$!==null){let m=$.width,x=$.height;(s.width!==m||s.height!==x)&&this.setSize(m,x)}return I===!1&&Z.setRenderTarget(s),A=Z.toneMapping,Z.toneMapping=Ei,!0},this.hasRenderPass=function(){return I},this.end=function(Z,$){Z.toneMapping=A,l=!0;let m=s,x=r;for(let _=0;_<M.length;_++){let g=M[_];g.enabled!==!1&&(g.render(Z,x,m,$),g.needsSwap!==!1&&(m=x,x=x===r?a:r))}if(u!==Z.outputColorSpace||k!==Z.toneMapping){u=Z.outputColorSpace,k=Z.toneMapping,h.defines={},re.getTransfer(u)===ue&&(h.defines.SRGB_TRANSFER="");let _=uf[k];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=m.texture,Z.setRenderTarget(f),Z.render(d,p),f=null,l=!1},this.isCompositing=function(){return l},this.dispose=function(){s.dispose(),r!==null&&r.dispose(),a!==null&&a.dispose(),c.dispose(),h.dispose()}}var Wh=new ui,jh=new Hi(1,1),zh=new EU(1),Lh=new ZU,Hh=new Ur,Xh=new GU,xh=[],Ih=[],gh=new Float32Array(16),Rh=new Float32Array(9),$h=new Float32Array(4);function nU(B,t,e){let i=B[0];if(i<=0||i>0)return B;let n=t*e,U=xh[n];if(U===void 0&&(U=new Float32Array(n),xh[n]=U),t!==0){i.toArray(U,0);for(let s=1,r=0;s!==t;++s)r+=e,B[s].toArray(U,r)}return U}function Fe(B,t){if(B.length!==t.length)return!1;for(let e=0,i=B.length;e<i;e++)if(B[e]!==t[e])return!1;return!0}function We(B,t){for(let e=0,i=t.length;e<i;e++)B[e]=t[e]}function ma(B,t){let e=Ih[t];e===void 0&&(e=new Int32Array(t),Ih[t]=e);for(let i=0;i!==t;++i)e[i]=B.allocateTextureUnit();return e}function ff(B,t){let e=this.cache;e[0]!==t&&(B.uniform1f(this.addr,t),e[0]=t)}function kf(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(B.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;B.uniform2fv(this.addr,t),We(e,t)}}function xf(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(B.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(B.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;B.uniform3fv(this.addr,t),We(e,t)}}function If(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(B.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;B.uniform4fv(this.addr,t),We(e,t)}}function gf(B,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;B.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Fe(e,i))return;$h.set(i),B.uniformMatrix2fv(this.addr,!1,$h),We(e,i)}}function Rf(B,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;B.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Fe(e,i))return;Rh.set(i),B.uniformMatrix3fv(this.addr,!1,Rh),We(e,i)}}function $f(B,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;B.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Fe(e,i))return;gh.set(i),B.uniformMatrix4fv(this.addr,!1,gh),We(e,i)}}function bf(B,t){let e=this.cache;e[0]!==t&&(B.uniform1i(this.addr,t),e[0]=t)}function Mf(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(B.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;B.uniform2iv(this.addr,t),We(e,t)}}function Zf(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(B.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;B.uniform3iv(this.addr,t),We(e,t)}}function _f(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(B.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;B.uniform4iv(this.addr,t),We(e,t)}}function Sf(B,t){let e=this.cache;e[0]!==t&&(B.uniform1ui(this.addr,t),e[0]=t)}function Cf(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(B.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;B.uniform2uiv(this.addr,t),We(e,t)}}function qf(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(B.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;B.uniform3uiv(this.addr,t),We(e,t)}}function Kf(B,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(B.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;B.uniform4uiv(this.addr,t),We(e,t)}}function fa(B){return B.version===0&&(B.compareFunction=Do,B.needsUpdate=!0),B}function vf(B,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(B.uniform1i(this.addr,n),i[0]=n);let U;this.type===B.SAMPLER_2D_SHADOW?U=fa(jh):U=Wh,e.setTexture2D(t||U,n)}function Gf(B,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(B.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Hh,n)}function Ef(B,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(B.uniform1i(this.addr,n),i[0]=n);let U;this.type===B.SAMPLER_CUBE_SHADOW?U=fa(zh):U=Xh,e.setTextureCube(t||U,n)}function Nf(B,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(B.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Lh,n)}function yf(B){switch(B){case 5126:return ff;case 35664:return kf;case 35665:return xf;case 35666:return If;case 35674:return gf;case 35675:return Rf;case 35676:return $f;case 5124:case 35670:return bf;case 35667:case 35671:return Mf;case 35668:case 35672:return Zf;case 35669:case 35673:return _f;case 5125:return Sf;case 36294:return Cf;case 36295:return qf;case 36296:return Kf;case 35678:case 36198:case 36298:case 36306:case 35682:return vf;case 35679:case 36299:case 36307:return Gf;case 35680:case 36300:case 36308:case 36293:return Ef;case 36289:case 36303:case 36311:case 36292:return Nf}}function Tf(B,t){B.uniform1fv(this.addr,t)}function Jf(B,t){let e=nU(t,this.size,2);B.uniform2fv(this.addr,e)}function Ff(B,t){let e=nU(t,this.size,3);B.uniform3fv(this.addr,e)}function Wf(B,t){let e=nU(t,this.size,4);B.uniform4fv(this.addr,e)}function jf(B,t){let e=nU(t,this.size,4);B.uniformMatrix2fv(this.addr,!1,e)}function zf(B,t){let e=nU(t,this.size,9);B.uniformMatrix3fv(this.addr,!1,e)}function Lf(B,t){let e=nU(t,this.size,16);B.uniformMatrix4fv(this.addr,!1,e)}function Hf(B,t){B.uniform1iv(this.addr,t)}function Xf(B,t){B.uniform2iv(this.addr,t)}function Of(B,t){B.uniform3iv(this.addr,t)}function Vf(B,t){B.uniform4iv(this.addr,t)}function Pf(B,t){B.uniform1uiv(this.addr,t)}function wf(B,t){B.uniform2uiv(this.addr,t)}function Yf(B,t){B.uniform3uiv(this.addr,t)}function Qf(B,t){B.uniform4uiv(this.addr,t)}function Df(B,t,e){let i=this.cache,n=t.length,U=ma(e,n);Fe(i,U)||(B.uniform1iv(this.addr,U),We(i,U));let s;this.type===B.SAMPLER_2D_SHADOW?s=fa(jh):s=Wh;for(let r=0;r!==n;++r)e.setTexture2D(t[r]||s,U[r])}function tk(B,t,e){let i=this.cache,n=t.length,U=ma(e,n);Fe(i,U)||(B.uniform1iv(this.addr,U),We(i,U));for(let s=0;s!==n;++s)e.setTexture3D(t[s]||Hh,U[s])}function ek(B,t,e){let i=this.cache,n=t.length,U=ma(e,n);Fe(i,U)||(B.uniform1iv(this.addr,U),We(i,U));let s;this.type===B.SAMPLER_CUBE_SHADOW?s=fa(zh):s=Xh;for(let r=0;r!==n;++r)e.setTextureCube(t[r]||s,U[r])}function ik(B,t,e){let i=this.cache,n=t.length,U=ma(e,n);Fe(i,U)||(B.uniform1iv(this.addr,U),We(i,U));for(let s=0;s!==n;++s)e.setTexture2DArray(t[s]||Lh,U[s])}function nk(B){switch(B){case 5126:return Tf;case 35664:return Jf;case 35665:return Ff;case 35666:return Wf;case 35674:return jf;case 35675:return zf;case 35676:return Lf;case 5124:case 35670:return Hf;case 35667:case 35671:return Xf;case 35668:case 35672:return Of;case 35669:case 35673:return Vf;case 5125:return Pf;case 36294:return wf;case 36295:return Yf;case 36296:return Qf;case 35678:case 36198:case 36298:case 36306:case 35682:return Df;case 35679:case 36299:case 36307:return tk;case 35680:case 36300:case 36308:case 36293:return ek;case 36289:case 36303:case 36311:case 36292:return ik}}var dd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=yf(e.type)}},cd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nk(e.type)}},hd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let U=0,s=n.length;U!==s;++U){let r=n[U];r.setValue(t,e[r.id],i)}}},ad=/(\w+)(\])?(\[|\.)?/g;function bh(B,t){B.seq.push(t),B.map[t.id]=t}function Bk(B,t,e){let i=B.name,n=i.length;for(ad.lastIndex=0;;){let U=ad.exec(i),s=ad.lastIndex,r=U[1],a=U[2]==="]",o=U[3];if(a&&(r=r|0),o===void 0||o==="["&&s+2===n){bh(e,o===void 0?new dd(r,B,t):new cd(r,B,t));break}else{let h=e.map[r];h===void 0&&(h=new hd(r),bh(e,h)),e=h}}}var eU=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Bk(r,a,this)}let n=[],U=[];for(let s of this.seq)s.type===t.SAMPLER_2D_SHADOW||s.type===t.SAMPLER_CUBE_SHADOW||s.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(s):U.push(s);n.length>0&&(this.seq=n.concat(U))}setValue(t,e,i,n){let U=this.map[e];U!==void 0&&U.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let U=0,s=e.length;U!==s;++U){let r=e[U],a=i[r.id];a.needsUpdate!==!1&&r.setValue(t,a.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,U=t.length;n!==U;++n){let s=t[n];s.id in e&&i.push(s)}return i}};function Mh(B,t,e){let i=B.createShader(t);return B.shaderSource(i,e),B.compileShader(i),i}var Uk=37297,sk=0;function rk(B,t){let e=B.split(`
`),i=[],n=Math.max(t-6,0),U=Math.min(t+6,e.length);for(let s=n;s<U;s++){let r=s+1;i.push(`${r===t?">":" "} ${r}: ${e[s]}`)}return i.join(`
`)}var Zh=new Pt;function ak(B){re._getMatrix(Zh,re.workingColorSpace,B);let t=`mat3( ${Zh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(B)){case MU:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",B),[t,"LinearTransferOETF"]}}function _h(B,t,e){let i=B.getShaderParameter(t,B.COMPILE_STATUS),U=(B.getShaderInfoLog(t)||"").trim();if(i&&U==="")return"";let s=/ERROR: 0:(\d+)/.exec(U);if(s){let r=parseInt(s[1]);return e.toUpperCase()+`

`+U+`

`+rk(B.getShaderSource(t),r)}else return U}function ok(B,t){let e=ak(t);return[`vec4 ${B}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dk={[yo]:"Linear",[To]:"Reinhard",[Jo]:"Cineon",[Fo]:"ACESFilmic",[jo]:"AgX",[zo]:"Neutral",[Wo]:"Custom"};function ck(B,t){let e=dk[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+B+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+B+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pa=new J;function hk(){re.getLuminanceCoefficients(pa);let B=pa.x.toFixed(4),t=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${B}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ak(B){return[B.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",B.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)}function lk(B){let t=[];for(let e in B){let i=B[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function pk(B,t){let e={},i=B.getProgramParameter(t,B.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let U=B.getActiveAttrib(t,n),s=U.name,r=1;U.type===B.FLOAT_MAT2&&(r=2),U.type===B.FLOAT_MAT3&&(r=3),U.type===B.FLOAT_MAT4&&(r=4),e[s]={type:U.type,location:B.getAttribLocation(t,s),locationSize:r}}return e}function es(B){return B!==""}function Sh(B,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return B.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ch(B,t){return B.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uk=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(B){return B.replace(uk,mk)}function mk(B,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ad(e)}var fk=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(B){return B.replace(fk,kk)}function kk(B,t,e,i){let n="";for(let U=parseInt(t);U<parseInt(e);U++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return n}function Kh(B){let t=`precision ${B.precision} float;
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
#define LOW_PRECISION`),t}var xk={[dB]:"SHADOWMAP_TYPE_PCF",[YB]:"SHADOWMAP_TYPE_VSM"};function Ik(B){return xk[B.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gk={[DB]:"ENVMAP_MODE_REFRACTION"};function Rk(B){return B.envMap===!1?"ENVMAP_MODE_REFLECTION":gk[B.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $k={[No]:"ENVMAP_BLENDING_MULTIPLY",[Pc]:"ENVMAP_BLENDING_MIX",[wc]:"ENVMAP_BLENDING_ADD"};function bk(B){return B.envMap===!1?"ENVMAP_BLENDING_NONE":$k[B.combine]||"ENVMAP_BLENDING_NONE"}function Mk(B,t,e,i){let n=B.getContext(),U=e.defines,s=e.vertexShader,r=e.fragmentShader,a=Ik(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Rk(e),h=bk(e),d=Ak(e),p=lk(U),u=n.createProgram(),k,l,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(k=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(es).join(`
`),k.length>0&&(k+=`
`),l=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(es).join(`
`),l.length>0&&(l+=`
`)):(k=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),l=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?ne.tonemapping_pars_fragment:"",e.toneMapping!==Ei?ck("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,ok("linearToOutputTexel",e.outputColorSpace),hk(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(es).join(`
`)),s=Ad(s),s=Sh(s,e),s=Ch(s,e),r=Ad(r),r=Sh(r,e),r=Ch(r,e),s=qh(s),r=qh(r),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,k=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+k,l=["#define varying in",e.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);let f=A+k+s,M=A+l+r,I=Mh(n,n.VERTEX_SHADER,f),Z=Mh(n,n.FRAGMENT_SHADER,M);n.attachShader(u,I),n.attachShader(u,Z),e.index0AttributeName!==void 0?n.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(u,0,"position"),n.linkProgram(u);function $(g){if(B.debug.checkShaderErrors){let S=n.getProgramInfoLog(u)||"",K=n.getShaderInfoLog(I)||"",v=n.getShaderInfoLog(Z)||"",q=S.trim(),z=K.trim(),N=v.trim(),E=!0,L=!0;if(n.getProgramParameter(u,n.LINK_STATUS)===!1)if(E=!1,typeof B.debug.onShaderError=="function")B.debug.onShaderError(n,u,I,Z);else{let F=_h(n,I,"vertex"),H=_h(n,Z,"fragment");Ot("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(u,n.VALIDATE_STATUS)+`

Material Name: `+g.name+`
Material Type: `+g.type+`

Program Info Log: `+q+`
`+F+`
`+H)}else q!==""?Wt("WebGLProgram: Program Info Log:",q):(z===""||N==="")&&(L=!1);L&&(g.diagnostics={runnable:E,programLog:q,vertexShader:{log:z,prefix:k},fragmentShader:{log:N,prefix:l}})}n.deleteShader(I),n.deleteShader(Z),m=new eU(n,u),x=pk(n,u)}let m;this.getUniforms=function(){return m===void 0&&$(this),m};let x;this.getAttributes=function(){return x===void 0&&$(this),x};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(u,Uk)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sk++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=I,this.fragmentShader=Z,this}var Zk=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pd(t),e.set(t,i)),i}},pd=class{constructor(t){this.id=Zk++,this.code=t,this.usedTimes=0}};function _k(B){return B===zn||B===QU||B===DU}function Sk(B,t,e,i,n,U){let s=new HB,r=new ld,a=new Set,o=[],c=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return a.add(m),m===0?"uv":`uv${m}`}function u(m,x,_,g,S,K){let v=g.fog,q=S.geometry,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?g.environment:null,N=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,E=t.get(m.envMap||z,N),L=d[m.type],F=i.precision;m.precision!==null&&(F=i.getMaxPrecision(m.precision),F!==m.precision&&Wt("WebGLProgram.getParameters:",m.precision,"not supported, using",F,"instead."));let H=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,w=H!==void 0?H.length:0,Ut=0;q.morphAttributes.position!==void 0&&(Ut=1),q.morphAttributes.normal!==void 0&&(Ut=2),q.morphAttributes.color!==void 0&&(Ut=3);let gt,V,j,it;if(L){let It=Un[L];gt=It.vertexShader,V=It.fragmentShader}else{gt=m.vertexShader,V=m.fragmentShader;let It=r.getVertexShaderStage(m),T=r.getFragmentShaderStage(m);r.update(m,It,T),j=It.id,it=T.id}let rt=B.getRenderTarget(),Bt=B.state.buffers.depth.getReversed(),xt=S.isInstancedMesh===!0,Lt=S.isBatchedMesh===!0,ft=!!m.map,yt=!!m.matcap,vt=!!E,qt=vt&&E.isPMREMTexture===!0,Be=!!m.aoMap,Gt=!!m.lightMap,Ke=!!m.bumpMap&&m.wireframe===!1,xe=!!m.normalMap,bi=!!m.displacementMap,Ze=!!m.emissiveMap,Qe=!!m.metalnessMap,ii=!!m.roughnessMap,di=m.anisotropy>0,W=m.clearcoat>0,ci=m.diffuseRoughness>0,ge=m.dispersion>0,me=m.retroreflectivity>0,ut=m.iridescence>0,Ce=m.sheen>0,Tt=m.transmission>0,zt=di&&!!m.anisotropyMap,C=W&&!!m.clearcoatMap,R=W&&!!m.clearcoatNormalMap,X=W&&!!m.clearcoatRoughnessMap,st=ci&&!!m.diffuseRoughnessMap,nt=ut&&!!m.iridescenceMap,dt=ut&&!!m.iridescenceThicknessMap,lt=Ce&&!!m.sheenColorMap,D=Ce&&!!m.sheenRoughnessMap,et=!!m.specularMap,At=!!m.specularColorMap,G=!!m.specularIntensityMap,tt=Tt&&!!m.transmissionMap,Q=Tt&&!!m.thicknessMap,ct=!!m.gradientMap,ot=!!m.alphaMap,ht=m.alphaTest>0,St=!!m.alphaHash,ee=!!m.extensions,at=Ei;m.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(at=B.toneMapping);let Et=qt?E.isCompressedCubeTexture?E.image[0].mipmaps:E.mipmaps:null,wt={shaderID:L,shaderType:m.type,shaderName:m.name,vertexShader:gt,fragmentShader:V,defines:m.defines,customVertexShaderID:j,customFragmentShaderID:it,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:F,batching:Lt,batchingColor:Lt&&S._colorsTexture!==null,instancing:xt,instancingColor:xt&&S.instanceColor!==null,instancingMorph:xt&&S.morphTexture!==null,outputColorSpace:rt===null?B.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ft,matcap:yt,envMap:vt,envMapMode:vt&&E.mapping,envMapPMREM:qt,envMapMaxLod:qt?Et.length-1:null,envMapSize:qt?Et[0].width:null,aoMap:Be,lightMap:Gt,bumpMap:Ke,normalMap:xe,displacementMap:bi,emissiveMap:Ze,normalMapObjectSpace:xe&&m.normalMapType===th,normalMapTangentSpace:xe&&m.normalMapType===Aa,packedNormalMap:xe&&m.normalMapType===Aa&&_k(m.normalMap.format),metalnessMap:Qe,roughnessMap:ii,anisotropy:di,anisotropyMap:zt,clearcoat:W,clearcoatMap:C,clearcoatNormalMap:R,clearcoatRoughnessMap:X,diffuseRoughness:ci,diffuseRoughnessMap:st,dispersion:ge,retroreflection:me,iridescence:ut,iridescenceMap:nt,iridescenceThicknessMap:dt,sheen:Ce,sheenColorMap:lt,sheenRoughnessMap:D,specularMap:et,specularColorMap:At,specularIntensityMap:G,transmission:Tt,transmissionMap:tt,thicknessMap:Q,gradientMap:ct,opaque:m.transparent===!1&&m.blending===QB&&m.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:St,combine:m.combine,mapUv:ft&&p(m.map.channel),aoMapUv:Be&&p(m.aoMap.channel),lightMapUv:Gt&&p(m.lightMap.channel),bumpMapUv:Ke&&p(m.bumpMap.channel),normalMapUv:xe&&p(m.normalMap.channel),displacementMapUv:bi&&p(m.displacementMap.channel),emissiveMapUv:Ze&&p(m.emissiveMap.channel),metalnessMapUv:Qe&&p(m.metalnessMap.channel),roughnessMapUv:ii&&p(m.roughnessMap.channel),anisotropyMapUv:zt&&p(m.anisotropyMap.channel),clearcoatMapUv:C&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:D&&p(m.sheenRoughnessMap.channel),specularMapUv:et&&p(m.specularMap.channel),specularColorMapUv:At&&p(m.specularColorMap.channel),specularIntensityMapUv:G&&p(m.specularIntensityMap.channel),transmissionMapUv:tt&&p(m.transmissionMap.channel),thicknessMapUv:Q&&p(m.thicknessMap.channel),alphaMapUv:ot&&p(m.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(xe||di),vertexNormals:!!q.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!q.attributes.uv&&(ft||ot),fog:!!v,useFog:m.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||q.attributes.normal===void 0&&xe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Bt,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:Ut,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:K.filter(It=>It.texture!==null).length,numClippingPlanes:U.numPlanes,numClipIntersection:U.numIntersection,dithering:m.dithering,shadowMapEnabled:B.shadowMap.enabled&&_.length>0,shadowMapType:B.shadowMap.type,toneMapping:at,decodeVideoTexture:ft&&m.map.isVideoTexture===!0&&re.getTransfer(m.map.colorSpace)===ue,decodeVideoTextureEmissive:Ze&&m.emissiveMap.isVideoTexture===!0&&re.getTransfer(m.emissiveMap.colorSpace)===ue,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ee,flipSided:m.side===Je,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ee&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&m.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return wt.vertexUv1s=a.has(1),wt.vertexUv2s=a.has(2),wt.vertexUv3s=a.has(3),a.clear(),wt}function k(m){let x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)x.push(_),x.push(m.defines[_]);return m.isRawShaderMaterial===!1&&(l(x,m),A(x,m),x.push(B.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()}function l(m,x){m.push(x.precision),m.push(x.outputColorSpace),m.push(x.envMapMode),m.push(x.envMapPMREM),m.push(x.envMapMaxLod),m.push(x.envMapSize),m.push(x.mapUv),m.push(x.alphaMapUv),m.push(x.lightMapUv),m.push(x.aoMapUv),m.push(x.bumpMapUv),m.push(x.normalMapUv),m.push(x.displacementMapUv),m.push(x.emissiveMapUv),m.push(x.metalnessMapUv),m.push(x.roughnessMapUv),m.push(x.anisotropyMapUv),m.push(x.clearcoatMapUv),m.push(x.clearcoatNormalMapUv),m.push(x.clearcoatRoughnessMapUv),m.push(x.diffuseRoughnessMapUv),m.push(x.iridescenceMapUv),m.push(x.iridescenceThicknessMapUv),m.push(x.sheenColorMapUv),m.push(x.sheenRoughnessMapUv),m.push(x.specularMapUv),m.push(x.specularColorMapUv),m.push(x.specularIntensityMapUv),m.push(x.transmissionMapUv),m.push(x.thicknessMapUv),m.push(x.combine),m.push(x.fogExp2),m.push(x.sizeAttenuation),m.push(x.morphTargetsCount),m.push(x.numSunLights),m.push(x.numDirLights),m.push(x.numPointLights),m.push(x.numSpotLights),m.push(x.numSpotLightMaps),m.push(x.numHemiLights),m.push(x.numRectAreaLights),m.push(x.numSunLightShadows),m.push(x.numDirLightShadows),m.push(x.numPointLightShadows),m.push(x.numSpotLightShadows),m.push(x.numSpotLightShadowsWithMaps),m.push(x.numLightProbes),m.push(x.numLightProbeGrids),m.push(x.shadowMapType),m.push(x.toneMapping),m.push(x.numClippingPlanes),m.push(x.numClipIntersection),m.push(x.depthPacking)}function A(m,x){s.disableAll(),x.instancing&&s.enable(0),x.instancingColor&&s.enable(1),x.instancingMorph&&s.enable(2),x.matcap&&s.enable(3),x.envMap&&s.enable(4),x.normalMapObjectSpace&&s.enable(5),x.normalMapTangentSpace&&s.enable(6),x.clearcoat&&s.enable(7),x.iridescence&&s.enable(8),x.alphaTest&&s.enable(9),x.vertexColors&&s.enable(10),x.vertexAlphas&&s.enable(11),x.vertexUv1s&&s.enable(12),x.vertexUv2s&&s.enable(13),x.vertexUv3s&&s.enable(14),x.vertexTangents&&s.enable(15),x.anisotropy&&s.enable(16),x.alphaHash&&s.enable(17),x.batching&&s.enable(18),x.dispersion&&s.enable(19),x.retroreflection&&s.enable(24),x.diffuseRoughness&&s.enable(25),x.batchingColor&&s.enable(20),x.gradientMap&&s.enable(21),x.packedNormalMap&&s.enable(22),x.vertexNormals&&s.enable(23),m.push(s.mask),s.disableAll(),x.fog&&s.enable(0),x.useFog&&s.enable(1),x.flatShading&&s.enable(2),x.logarithmicDepthBuffer&&s.enable(3),x.reversedDepthBuffer&&s.enable(4),x.skinning&&s.enable(5),x.morphTargets&&s.enable(6),x.morphNormals&&s.enable(7),x.morphColors&&s.enable(8),x.premultipliedAlpha&&s.enable(9),x.shadowMapEnabled&&s.enable(10),x.doubleSided&&s.enable(11),x.flipSided&&s.enable(12),x.useDepthPacking&&s.enable(13),x.dithering&&s.enable(14),x.transmission&&s.enable(15),x.sheen&&s.enable(16),x.opaque&&s.enable(17),x.pointsUvs&&s.enable(18),x.decodeVideoTexture&&s.enable(19),x.decodeVideoTextureEmissive&&s.enable(20),x.alphaToCoverage&&s.enable(21),x.numLightProbeGrids>0&&s.enable(22),x.hasPositionAttribute&&s.enable(23),m.push(s.mask)}function f(m){let x=d[m.type],_;if(x){let g=Un[x];_=Ah.clone(g.uniforms)}else _=m.uniforms;return _}function M(m,x){let _=c.get(x);return _!==void 0?++_.usedTimes:(_=new Mk(B,x,m,n),o.push(_),c.set(x,_)),_}function I(m){if(--m.usedTimes===0){let x=o.indexOf(m);o[x]=o[o.length-1],o.pop(),c.delete(m.cacheKey),m.destroy()}}function Z(m){r.remove(m)}function $(){r.dispose()}return{getParameters:u,getProgramCacheKey:k,getUniforms:f,acquireProgram:M,releaseProgram:I,releaseShaderCache:Z,programs:o,dispose:$}}function Ck(){let B=new WeakMap;function t(s){return B.has(s)}function e(s){let r=B.get(s);return r===void 0&&(r={},B.set(s,r)),r}function i(s){B.delete(s)}function n(s,r,a){B.get(s)[r]=a}function U(){B=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:U}}function qk(B,t){return B.groupOrder!==t.groupOrder?B.groupOrder-t.groupOrder:B.renderOrder!==t.renderOrder?B.renderOrder-t.renderOrder:B.material.id!==t.material.id?B.material.id-t.material.id:B.materialVariant!==t.materialVariant?B.materialVariant-t.materialVariant:B.z!==t.z?B.z-t.z:B.id-t.id}function vh(B,t){return B.groupOrder!==t.groupOrder?B.groupOrder-t.groupOrder:B.renderOrder!==t.renderOrder?B.renderOrder-t.renderOrder:B.z!==t.z?t.z-B.z:B.id-t.id}function Gh(){let B=[],t=0,e=[],i=[],n=[];function U(){t=0,e.length=0,i.length=0,n.length=0}function s(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function r(d,p,u,k,l,A){let f=B[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,materialVariant:s(d),groupOrder:k,renderOrder:d.renderOrder,z:l,group:A},B[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.materialVariant=s(d),f.groupOrder=k,f.renderOrder=d.renderOrder,f.z=l,f.group=A),t++,f}function a(d,p,u,k,l,A,f){f.reversedDepth===!0&&(l=-l);let M=r(d,p,u,k,l,A);u.transmission>0?i.push(M):u.transparent===!0?n.push(M):e.push(M)}function o(d,p,u,k,l,A){let f=r(d,p,u,k,l,A);u.transmission>0?i.unshift(f):u.transparent===!0?n.unshift(f):e.unshift(f)}function c(d,p){e.length>1&&e.sort(d||qk),i.length>1&&i.sort(p||vh),n.length>1&&n.sort(p||vh)}function h(){for(let d=t,p=B.length;d<p;d++){let u=B[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:n,init:U,push:a,unshift:o,finish:h,sort:c}}function Kk(){let B=new WeakMap;function t(i,n){let U=B.get(i),s;return U===void 0?(s=new Gh,B.set(i,[s])):n>=U.length?(s=new Gh,U.push(s)):s=U[n],s}function e(){B=new WeakMap}return{get:t,dispose:e}}function vk(){let B={};return{get:function(t){if(B[t.id]!==void 0)return B[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new Ht};break;case"SpotLight":e={position:new J,direction:new J,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new J,halfWidth:new J,halfHeight:new J};break}return B[t.id]=e,e}}}function Gk(){let B={};return{get:function(t){if(B[t.id]!==void 0)return B[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return B[t.id]=e,e}}}var Ek=0;function Nk(B,t){return(t.castShadow?2:0)-(B.castShadow?2:0)+(t.map?1:0)-(B.map?1:0)}function yk(B){let t=new vk,e=Gk(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new J);let n=new J,U=new Dt,s=new Dt;function r(o){let c=0,h=0,d=0;for(let K=0;K<9;K++)i.probe[K].set(0,0,0);let p=0,u=0,k=0,l=0,A=0,f=0,M=0,I=0,Z=0,$=0,m=0,x=0,_=0,g=0;o.sort(Nk);for(let K=0,v=o.length;K<v;K++){let q=o[K],z=q.color,N=q.intensity,E=q.distance,L=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===zn?L=q.shadow.map.texture:L=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)c+=z.r*N,h+=z.g*N,d+=z.b*N;else if(q.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(q.sh.coefficients[F],N);g++}else if(q.isSunLight){let F=t.get(q);if(F.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let H=q.shadow,w=e.get(q);w.shadowIntensity=H.intensity,w.shadowBias=H.bias,w.shadowNormalBias=H.normalBias,w.shadowRadius=H.radius,w.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[u]=w,i.sunShadowMap[u]=L;let Ut=H.getViewportCount();for(let gt=0;gt<Ut;gt++)i.sunShadowMatrix[k+gt]=H.getMatrix(gt),i.sunShadowCascade[k+gt]=H._cascadeData[gt];k+=Ut,u++}i.sun[p]=F,p++}else if(q.isDirectionalLight){let F=t.get(q);if(F.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let H=q.shadow,w=e.get(q);w.shadowIntensity=H.intensity,w.shadowBias=H.bias,w.shadowNormalBias=H.normalBias,w.shadowRadius=H.radius,w.shadowMapSize=H.mapSize,i.directionalShadow[l]=w,i.directionalShadowMap[l]=L,i.directionalShadowMatrix[l]=q.shadow.matrix,Z++}i.directional[l]=F,l++}else if(q.isSpotLight){let F=t.get(q);F.position.setFromMatrixPosition(q.matrixWorld),F.color.copy(z).multiplyScalar(N),F.distance=E,F.coneCos=Math.cos(q.angle),F.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),F.decay=q.decay,i.spot[f]=F;let H=q.shadow;if(q.map&&(i.spotLightMap[x]=q.map,x++,H.updateMatrices(q),q.castShadow&&_++),i.spotLightMatrix[f]=H.matrix,q.castShadow){let w=e.get(q);w.shadowIntensity=H.intensity,w.shadowBias=H.bias,w.shadowNormalBias=H.normalBias,w.shadowRadius=H.radius,w.shadowMapSize=H.mapSize,i.spotShadow[f]=w,i.spotShadowMap[f]=L,m++}f++}else if(q.isRectAreaLight){let F=t.get(q);F.color.copy(z).multiplyScalar(N),F.halfWidth.set(q.width*.5,0,0),F.halfHeight.set(0,q.height*.5,0),i.rectArea[M]=F,M++}else if(q.isPointLight){let F=t.get(q);if(F.color.copy(q.color).multiplyScalar(q.intensity),F.distance=q.distance,F.decay=q.decay,q.castShadow){let H=q.shadow,w=e.get(q);w.shadowIntensity=H.intensity,w.shadowBias=H.bias,w.shadowNormalBias=H.normalBias,w.shadowRadius=H.radius,w.shadowMapSize=H.mapSize,w.shadowCameraNear=H.camera.near,w.shadowCameraFar=H.camera.far,i.pointShadow[A]=w,i.pointShadowMap[A]=L,i.pointShadowMatrix[A]=q.shadow.matrix,$++}i.point[A]=F,A++}else if(q.isHemisphereLight){let F=t.get(q);F.skyColor.copy(q.color).multiplyScalar(N),F.groundColor.copy(q.groundColor).multiplyScalar(N),i.hemi[I]=F,I++}}M>0&&(B.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;let S=i.hash;(S.sunLength!==p||S.directionalLength!==l||S.pointLength!==A||S.spotLength!==f||S.rectAreaLength!==M||S.hemiLength!==I||S.numSunShadows!==u||S.numDirectionalShadows!==Z||S.numPointShadows!==$||S.numSpotShadows!==m||S.numSpotMaps!==x||S.numLightProbes!==g)&&(i.sun.length=p,i.directional.length=l,i.spot.length=f,i.rectArea.length=M,i.point.length=A,i.hemi.length=I,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=k,i.sunShadowCascade.length=k,i.directionalShadow.length=Z,i.directionalShadowMap.length=Z,i.directionalShadowMatrix.length=Z,i.pointShadow.length=$,i.pointShadowMap.length=$,i.pointShadowMatrix.length=$,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+x-_,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=g,S.sunLength=p,S.directionalLength=l,S.pointLength=A,S.spotLength=f,S.rectAreaLength=M,S.hemiLength=I,S.numSunShadows=u,S.numDirectionalShadows=Z,S.numPointShadows=$,S.numSpotShadows=m,S.numSpotMaps=x,S.numLightProbes=g,i.version=Ek++)}function a(o,c){let h=0,d=0,p=0,u=0,k=0,l=0,A=c.matrixWorldInverse;for(let f=0,M=o.length;f<M;f++){let I=o[f];if(I.isSunLight){let Z=i.sun[h];Z.direction.setFromMatrixPosition(I.matrixWorld),Z.direction.transformDirection(A),h++}else if(I.isDirectionalLight){let Z=i.directional[d];Z.direction.setFromMatrixPosition(I.matrixWorld),n.setFromMatrixPosition(I.target.matrixWorld),Z.direction.sub(n),Z.direction.transformDirection(A),d++}else if(I.isSpotLight){let Z=i.spot[u];Z.position.setFromMatrixPosition(I.matrixWorld),Z.position.applyMatrix4(A),Z.direction.setFromMatrixPosition(I.matrixWorld),n.setFromMatrixPosition(I.target.matrixWorld),Z.direction.sub(n),Z.direction.transformDirection(A),u++}else if(I.isRectAreaLight){let Z=i.rectArea[k];Z.position.setFromMatrixPosition(I.matrixWorld),Z.position.applyMatrix4(A),s.identity(),U.copy(I.matrixWorld),U.premultiply(A),s.extractRotation(U),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),Z.halfWidth.applyMatrix4(s),Z.halfHeight.applyMatrix4(s),k++}else if(I.isPointLight){let Z=i.point[p];Z.position.setFromMatrixPosition(I.matrixWorld),Z.position.applyMatrix4(A),p++}else if(I.isHemisphereLight){let Z=i.hemi[l];Z.direction.setFromMatrixPosition(I.matrixWorld),Z.direction.transformDirection(A),l++}}}return{setup:r,setupView:a,state:i}}function Eh(B){let t=new yk(B),e=[],i=[],n=[];function U(h){c.camera=h,e.length=0,i.length=0,n.length=0}function s(h){h.isLightProbeGrid?n.push(h):e.push(h)}function r(h){i.push(h)}function a(){t.setup(e),n.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function o(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:U,state:c,setupLights:a,setupLightsView:o,pushLight:s,pushShadow:r}}function Tk(B){let t=new WeakMap;function e(n,U=0){let s=t.get(n),r;return s===void 0?(r=new Eh(B),t.set(n,[r])):U>=s.length?(r=new Eh(B),s.push(r)):r=s[U],r}function i(){t=new WeakMap}return{get:e,dispose:i}}var Jk=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fk=`uniform sampler2D shadow_pass;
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
}`,Wk=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],jk=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Nh=new Dt,ts=new J,od=new J;function zk(B,t,e){let i=new Tn,n=new Nt,U=new Nt,s=new le,r=new dr,a=new cr,o={},c=e.maxTextureSize,h={[jn]:Je,[Je]:jn,[Ee]:Ee},d=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Jk,fragmentShader:Fk}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let u=new ce;u.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let k=new jt(u,d),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dB;let A=this.type;this.render=function($,m,x){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||$.length===0)return;this.type===Kc&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dB);let _=B.getRenderTarget(),g=B.getActiveCubeFace(),S=B.getActiveMipmapLevel(),K=B.state;K.setBlending(cB),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let v=A!==this.type;v&&m.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(z=>z.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,z=$.length;q<z;q++){let N=$[q],E=N.shadow;if(E===void 0){Wt("WebGLShadowMap:",N,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;n.copy(E.mapSize);let L=E.getFrameExtents();n.multiply(L),U.copy(E.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(U.x=Math.floor(c/L.x),n.x=U.x*L.x,E.mapSize.x=U.x),n.y>c&&(U.y=Math.floor(c/L.y),n.y=U.y*L.y,E.mapSize.y=U.y));let F=B.state.buffers.depth.getReversed();if(E.camera._reversedDepth=F,E.map===null||v===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===YB){if(N.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new Ve(n.x,n.y,{format:zn,type:$i,minFilter:ei,magFilter:ei,generateMipmaps:!1}),E.map.texture.name=N.name+".shadowMap",E.map.depthTexture=new Hi(n.x,n.y,qi),E.map.depthTexture.name=N.name+".shadowMapDepth",E.map.depthTexture.format=fn,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=Oe,E.map.depthTexture.magFilter=Oe}else N.isPointLight?(E.map=new is(n.x),E.map.depthTexture=new EU(n.x,Ci)):(E.map=new Ve(n.x,n.y),E.map.depthTexture=new Hi(n.x,n.y,Ci)),E.map.depthTexture.name=N.name+".shadowMap",E.map.depthTexture.format=fn,this.type===dB?(E.map.depthTexture.compareFunction=F?Qo:Yo,E.map.depthTexture.minFilter=ei,E.map.depthTexture.magFilter=ei):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=Oe,E.map.depthTexture.magFilter=Oe);E.camera.updateProjectionMatrix()}E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==n.x||E.map.height!==n.y)&&E.map.setSize(n.x,n.y);let H=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();N.isPointLight!==!0&&E.updateMatrices(N,x);let w=(E.camera.layers.mask&4294967294)!==0?E.camera.layers:x.layers;for(let Ut=0;Ut<H;Ut++){let gt=E.getCamera(Ut);if(N.isPointLight){let V=E.camera,j=E.matrix,it=N.distance||V.far;it!==V.far&&(V.far=it,V.updateProjectionMatrix()),ts.setFromMatrixPosition(N.matrixWorld),V.position.copy(ts),od.copy(V.position),od.add(Wk[Ut]),V.up.copy(jk[Ut]),V.lookAt(od),V.updateMatrixWorld(),j.makeTranslation(-ts.x,-ts.y,-ts.z),Nh.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),E._frustum.setFromProjectionMatrix(Nh,V.coordinateSystem,V.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)B.setRenderTarget(E.map,Ut),B.clear();else{Ut===0&&(B.setRenderTarget(E.map),B.clear());let V=E.getViewport(Ut);s.set(U.x*V.x,U.y*V.y,U.x*V.z,U.y*V.w),K.viewport(s)}i=E.getFrustum(Ut),I(m,x,gt,N,w,this.type)}E.isPointLightShadow!==!0&&this.type===YB&&f(E,x),E.needsUpdate=!1}A=this.type,l.needsUpdate=!1,B.setRenderTarget(_,g,S)};function f($,m){let x=t.update(k);d.defines.VSM_SAMPLES!==$.blurSamples&&(d.defines.VSM_SAMPLES=$.blurSamples,p.defines.VSM_SAMPLES=$.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),$.mapPass===null?$.mapPass=new Ve(n.x,n.y,{format:zn,type:$i}):($.mapPass.width!==$.map.width||$.mapPass.height!==$.map.height)&&$.mapPass.setSize($.map.width,$.map.height),d.uniforms.shadow_pass.value=$.map.depthTexture,d.uniforms.resolution.value.set($.map.width,$.map.height),d.uniforms.radius.value=$.radius,B.setRenderTarget($.mapPass),B.clear(),B.renderBufferDirect(m,null,x,d,k,null),p.uniforms.shadow_pass.value=$.mapPass.texture,p.uniforms.resolution.value.set($.map.width,$.map.height),p.uniforms.radius.value=$.radius,B.setRenderTarget($.map),B.clear(),B.renderBufferDirect(m,null,x,p,k,null)}function M($,m,x,_){let g=null,S=x.isPointLight===!0?$.customDistanceMaterial:$.customDepthMaterial;if(S!==void 0)g=S;else if(g=x.isPointLight===!0?a:r,B.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let K=g.uuid,v=m.uuid,q=o[K];q===void 0&&(q={},o[K]=q);let z=q[v];z===void 0&&(z=g.clone(),q[v]=z,m.addEventListener("dispose",Z)),g=z}if(g.visible=m.visible,g.wireframe=m.wireframe,_===YB?g.side=m.shadowSide!==null?m.shadowSide:m.side:g.side=m.shadowSide!==null?m.shadowSide:h[m.side],g.alphaMap=m.alphaMap,g.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,g.map=m.map,g.clipShadows=m.clipShadows,g.clippingPlanes=m.clippingPlanes,g.clipIntersection=m.clipIntersection,g.displacementMap=m.displacementMap,g.displacementScale=m.displacementScale,g.displacementBias=m.displacementBias,g.wireframeLinewidth=m.wireframeLinewidth,g.linewidth=m.linewidth,x.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let K=B.properties.get(g);K.light=x}return g}function I($,m,x,_,g,S){if($.visible===!1)return;if($.layers.test(g)&&($.isMesh||$.isLine||$.isPoints)&&($.castShadow||$.receiveShadow&&S===YB)&&(!$.frustumCulled||$.intersectsFrustum(i))){$.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,$.matrixWorld);let q=t.update($),z=$.material;if(Array.isArray(z)){let N=q.groups;for(let E=0,L=N.length;E<L;E++){let F=N[E],H=z[F.materialIndex];if(H&&H.visible){let w=M($,H,_,S);$.onBeforeShadow(B,$,m,x,q,w,F),B.renderBufferDirect(x,null,q,w,$,F),$.onAfterShadow(B,$,m,x,q,w,F)}}}else if(z.visible){let N=M($,z,_,S);$.onBeforeShadow(B,$,m,x,q,N,null),B.renderBufferDirect(x,null,q,N,$,null),$.onAfterShadow(B,$,m,x,q,N,null)}}let v=$.children;for(let q=0,z=v.length;q<z;q++)I(v[q],m,x,_,g,S)}function Z($){$.target.removeEventListener("dispose",Z);for(let x in o){let _=o[x],g=$.target.uuid;g in _&&(_[g].dispose(),delete _[g])}}}function Lk(B,t){function e(){let G=!1,tt=new le,Q=null,ct=new le(0,0,0,0);return{setMask:function(ot){Q!==ot&&!G&&(B.colorMask(ot,ot,ot,ot),Q=ot)},setLocked:function(ot){G=ot},setClear:function(ot,ht,St,ee,at){at===!0&&(ot*=ee,ht*=ee,St*=ee),tt.set(ot,ht,St,ee),ct.equals(tt)===!1&&(B.clearColor(ot,ht,St,ee),ct.copy(tt))},reset:function(){G=!1,Q=null,ct.set(-1,0,0,0)}}}function i(){let G=!1,tt=!1,Q=null,ct=null,ot=null;return{setReversed:function(ht){if(tt!==ht){let St=t.get("EXT_clip_control");ht?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),tt=ht;let ee=ot;ot=null,this.setClear(ee)}},getReversed:function(){return tt},setTest:function(ht){ht?Bt(B.DEPTH_TEST):xt(B.DEPTH_TEST)},setMask:function(ht){Q!==ht&&!G&&(B.depthMask(ht),Q=ht)},setFunc:function(ht){if(tt&&(ht=dh[ht]),ct!==ht){switch(ht){case Os:B.depthFunc(B.NEVER);break;case Vs:B.depthFunc(B.ALWAYS);break;case Ps:B.depthFunc(B.LESS);break;case JB:B.depthFunc(B.LEQUAL);break;case ws:B.depthFunc(B.EQUAL);break;case Ys:B.depthFunc(B.GEQUAL);break;case Qs:B.depthFunc(B.GREATER);break;case Ds:B.depthFunc(B.NOTEQUAL);break;default:B.depthFunc(B.LEQUAL)}ct=ht}},setLocked:function(ht){G=ht},setClear:function(ht){ot!==ht&&(ot=ht,tt&&(ht=1-ht),B.clearDepth(ht))},reset:function(){G=!1,Q=null,ct=null,ot=null,tt=!1}}}function n(){let G=!1,tt=null,Q=null,ct=null,ot=null,ht=null,St=null,ee=null,at=null;return{setTest:function(Et){G||(Et?Bt(B.STENCIL_TEST):xt(B.STENCIL_TEST))},setMask:function(Et){tt!==Et&&!G&&(B.stencilMask(Et),tt=Et)},setFunc:function(Et,wt,It){(Q!==Et||ct!==wt||ot!==It)&&(B.stencilFunc(Et,wt,It),Q=Et,ct=wt,ot=It)},setOp:function(Et,wt,It){(ht!==Et||St!==wt||ee!==It)&&(B.stencilOp(Et,wt,It),ht=Et,St=wt,ee=It)},setLocked:function(Et){G=Et},setClear:function(Et){at!==Et&&(B.clearStencil(Et),at=Et)},reset:function(){G=!1,tt=null,Q=null,ct=null,ot=null,ht=null,St=null,ee=null,at=null}}}let U=new e,s=new i,r=new n,a={},o=new WeakMap,c={},h={},d={},p=new WeakMap,u=[],k=null,l=!1,A=null,f=null,M=null,I=null,Z=null,$=null,m=null,x=new Ht(0,0,0),_=0,g=!1,S=null,K=null,v=null,q=null,z=null,N=B.getParameter(B.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,L=0,F=B.getParameter(B.VERSION);F.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(F)[1]),E=L>=1):F.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),E=L>=2);let H=null,w={},Ut=B.getParameter(B.SCISSOR_BOX),gt=B.getParameter(B.VIEWPORT),V=new le().fromArray(Ut),j=new le().fromArray(gt);function it(G,tt,Q,ct){let ot=new Uint8Array(4),ht=B.createTexture();B.bindTexture(G,ht),B.texParameteri(G,B.TEXTURE_MIN_FILTER,B.NEAREST),B.texParameteri(G,B.TEXTURE_MAG_FILTER,B.NEAREST);for(let St=0;St<Q;St++)G===B.TEXTURE_3D||G===B.TEXTURE_2D_ARRAY?B.texImage3D(tt,0,B.RGBA,1,1,ct,0,B.RGBA,B.UNSIGNED_BYTE,ot):B.texImage2D(tt+St,0,B.RGBA,1,1,0,B.RGBA,B.UNSIGNED_BYTE,ot);return ht}let rt={};rt[B.TEXTURE_2D]=it(B.TEXTURE_2D,B.TEXTURE_2D,1),rt[B.TEXTURE_CUBE_MAP]=it(B.TEXTURE_CUBE_MAP,B.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[B.TEXTURE_2D_ARRAY]=it(B.TEXTURE_2D_ARRAY,B.TEXTURE_2D_ARRAY,1,1),rt[B.TEXTURE_3D]=it(B.TEXTURE_3D,B.TEXTURE_3D,1,1),U.setClear(0,0,0,1),s.setClear(1),r.setClear(0),Bt(B.DEPTH_TEST),s.setFunc(JB),Ke(!1),xe(qo),Bt(B.CULL_FACE),Be(cB);function Bt(G){c[G]!==!0&&(B.enable(G),c[G]=!0)}function xt(G){c[G]!==!1&&(B.disable(G),c[G]=!1)}function Lt(G,tt){return d[G]!==tt?(B.bindFramebuffer(G,tt),d[G]=tt,G===B.DRAW_FRAMEBUFFER&&(d[B.FRAMEBUFFER]=tt),G===B.FRAMEBUFFER&&(d[B.DRAW_FRAMEBUFFER]=tt),!0):!1}function ft(G,tt){let Q=u,ct=!1;if(G){Q=p.get(tt),Q===void 0&&(Q=[],p.set(tt,Q));let ot=G.textures;if(Q.length!==ot.length||Q[0]!==B.COLOR_ATTACHMENT0){for(let ht=0,St=ot.length;ht<St;ht++)Q[ht]=B.COLOR_ATTACHMENT0+ht;Q.length=ot.length,ct=!0}}else Q[0]!==B.BACK&&(Q[0]=B.BACK,ct=!0);ct&&B.drawBuffers(Q)}function yt(G){return k!==G?(B.useProgram(G),k=G,!0):!1}let vt={[hB]:B.FUNC_ADD,[vc]:B.FUNC_SUBTRACT,[Gc]:B.FUNC_REVERSE_SUBTRACT};vt[Ec]=B.MIN,vt[Nc]=B.MAX;let qt={[yc]:B.ZERO,[Mr]:B.ONE,[Tc]:B.SRC_COLOR,[Eo]:B.SRC_ALPHA,[Lc]:B.SRC_ALPHA_SATURATE,[jc]:B.DST_COLOR,[Fc]:B.DST_ALPHA,[Jc]:B.ONE_MINUS_SRC_COLOR,[XU]:B.ONE_MINUS_SRC_ALPHA,[zc]:B.ONE_MINUS_DST_COLOR,[Wc]:B.ONE_MINUS_DST_ALPHA,[Hc]:B.CONSTANT_COLOR,[Xc]:B.ONE_MINUS_CONSTANT_COLOR,[Oc]:B.CONSTANT_ALPHA,[Vc]:B.ONE_MINUS_CONSTANT_ALPHA};function Be(G,tt,Q,ct,ot,ht,St,ee,at,Et){if(G===cB){l===!0&&(xt(B.BLEND),l=!1);return}if(l===!1&&(Bt(B.BLEND),l=!0),G!==br){if(G!==A||Et!==g){if((f!==hB||Z!==hB)&&(B.blendEquation(B.FUNC_ADD),f=hB,Z=hB),Et)switch(G){case QB:B.blendFuncSeparate(B.ONE,B.ONE_MINUS_SRC_ALPHA,B.ONE,B.ONE_MINUS_SRC_ALPHA);break;case Ko:B.blendFunc(B.ONE,B.ONE);break;case vo:B.blendFuncSeparate(B.ZERO,B.ONE_MINUS_SRC_COLOR,B.ZERO,B.ONE);break;case Go:B.blendFuncSeparate(B.DST_COLOR,B.ONE_MINUS_SRC_ALPHA,B.ZERO,B.ONE);break;default:Ot("WebGLState: Invalid blending: ",G);break}else switch(G){case QB:B.blendFuncSeparate(B.SRC_ALPHA,B.ONE_MINUS_SRC_ALPHA,B.ONE,B.ONE_MINUS_SRC_ALPHA);break;case Ko:B.blendFuncSeparate(B.SRC_ALPHA,B.ONE,B.ONE,B.ONE);break;case vo:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Go:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",G);break}M=null,I=null,$=null,m=null,x.set(0,0,0),_=0,A=G,g=Et}return}ot=ot||tt,ht=ht||Q,St=St||ct,(tt!==f||ot!==Z)&&(B.blendEquationSeparate(vt[tt],vt[ot]),f=tt,Z=ot),(Q!==M||ct!==I||ht!==$||St!==m)&&(B.blendFuncSeparate(qt[Q],qt[ct],qt[ht],qt[St]),M=Q,I=ct,$=ht,m=St),(ee.equals(x)===!1||at!==_)&&(B.blendColor(ee.r,ee.g,ee.b,at),x.copy(ee),_=at),A=G,g=!1}function Gt(G,tt){G.side===Ee?xt(B.CULL_FACE):Bt(B.CULL_FACE);let Q=G.side===Je;tt&&(Q=!Q),Ke(Q),G.blending===QB&&G.transparent===!1?Be(cB):Be(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),s.setFunc(G.depthFunc),s.setTest(G.depthTest),s.setMask(G.depthWrite),U.setMask(G.colorWrite);let ct=G.stencilWrite;r.setTest(ct),ct&&(r.setMask(G.stencilWriteMask),r.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),r.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ze(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Bt(B.SAMPLE_ALPHA_TO_COVERAGE):xt(B.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(G){S!==G&&(G?B.frontFace(B.CW):B.frontFace(B.CCW),S=G)}function xe(G){G!==Cc?(Bt(B.CULL_FACE),G!==K&&(G===qo?B.cullFace(B.BACK):G===qc?B.cullFace(B.FRONT):B.cullFace(B.FRONT_AND_BACK))):xt(B.CULL_FACE),K=G}function bi(G){G!==v&&(E&&B.lineWidth(G),v=G)}function Ze(G,tt,Q){G?(Bt(B.POLYGON_OFFSET_FILL),(q!==tt||z!==Q)&&(q=tt,z=Q,s.getReversed()&&(tt=-tt,Q=-Q),B.polygonOffset(tt,Q))):xt(B.POLYGON_OFFSET_FILL)}function Qe(G){G?Bt(B.SCISSOR_TEST):xt(B.SCISSOR_TEST)}function ii(G){G===void 0&&(G=B.TEXTURE0+N-1),H!==G&&(B.activeTexture(G),H=G)}function di(G,tt,Q){Q===void 0&&(H===null?Q=B.TEXTURE0+N-1:Q=H);let ct=w[Q];ct===void 0&&(ct={type:void 0,texture:void 0},w[Q]=ct),(ct.type!==G||ct.texture!==tt)&&(H!==Q&&(B.activeTexture(Q),H=Q),B.bindTexture(G,tt||rt[G]),ct.type=G,ct.texture=tt)}function W(){let G=w[H];G!==void 0&&G.type!==void 0&&(B.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ci(){try{B.compressedTexImage2D(...arguments)}catch(G){Ot("WebGLState:",G)}}function ge(){try{B.compressedTexImage3D(...arguments)}catch(G){Ot("WebGLState:",G)}}function me(){try{B.texSubImage2D(...arguments)}catch(G){Ot("WebGLState:",G)}}function ut(){try{B.texSubImage3D(...arguments)}catch(G){Ot("WebGLState:",G)}}function Ce(){try{B.compressedTexSubImage2D(...arguments)}catch(G){Ot("WebGLState:",G)}}function Tt(){try{B.compressedTexSubImage3D(...arguments)}catch(G){Ot("WebGLState:",G)}}function zt(){try{B.texStorage2D(...arguments)}catch(G){Ot("WebGLState:",G)}}function C(){try{B.texStorage3D(...arguments)}catch(G){Ot("WebGLState:",G)}}function R(){try{B.texImage2D(...arguments)}catch(G){Ot("WebGLState:",G)}}function X(){try{B.texImage3D(...arguments)}catch(G){Ot("WebGLState:",G)}}function st(G){return h[G]!==void 0?h[G]:B.getParameter(G)}function nt(G,tt){h[G]!==tt&&(B.pixelStorei(G,tt),h[G]=tt)}function dt(G){V.equals(G)===!1&&(B.scissor(G.x,G.y,G.z,G.w),V.copy(G))}function lt(G){j.equals(G)===!1&&(B.viewport(G.x,G.y,G.z,G.w),j.copy(G))}function D(G,tt){let Q=o.get(tt);Q===void 0&&(Q=new WeakMap,o.set(tt,Q));let ct=Q.get(G);ct===void 0&&(ct=B.getUniformBlockIndex(tt,G.name),B.uniformBlockBinding(tt,ct,ct),Q.set(G,ct))}function et(G,tt,Q){let ot=o.get(tt).get(G);a[ot]!==Q&&(B.bindBufferBase(B.UNIFORM_BUFFER,ot,Q),a[ot]=Q)}function At(){B.disable(B.BLEND),B.disable(B.CULL_FACE),B.disable(B.DEPTH_TEST),B.disable(B.POLYGON_OFFSET_FILL),B.disable(B.SCISSOR_TEST),B.disable(B.STENCIL_TEST),B.disable(B.SAMPLE_ALPHA_TO_COVERAGE),B.blendEquation(B.FUNC_ADD),B.blendFunc(B.ONE,B.ZERO),B.blendFuncSeparate(B.ONE,B.ZERO,B.ONE,B.ZERO),B.blendColor(0,0,0,0),B.colorMask(!0,!0,!0,!0),B.clearColor(0,0,0,0),B.depthMask(!0),B.depthFunc(B.LESS),s.setReversed(!1),B.clearDepth(1),B.stencilMask(4294967295),B.stencilFunc(B.ALWAYS,0,4294967295),B.stencilOp(B.KEEP,B.KEEP,B.KEEP),B.clearStencil(0),B.cullFace(B.BACK),B.frontFace(B.CCW),B.polygonOffset(0,0),B.activeTexture(B.TEXTURE0),B.bindFramebuffer(B.FRAMEBUFFER,null),B.bindFramebuffer(B.DRAW_FRAMEBUFFER,null),B.bindFramebuffer(B.READ_FRAMEBUFFER,null),B.useProgram(null),B.lineWidth(1),B.scissor(0,0,B.canvas.width,B.canvas.height),B.viewport(0,0,B.canvas.width,B.canvas.height),B.pixelStorei(B.PACK_ALIGNMENT,4),B.pixelStorei(B.UNPACK_ALIGNMENT,4),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,!1),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),B.pixelStorei(B.UNPACK_COLORSPACE_CONVERSION_WEBGL,B.BROWSER_DEFAULT_WEBGL),B.pixelStorei(B.PACK_ROW_LENGTH,0),B.pixelStorei(B.PACK_SKIP_PIXELS,0),B.pixelStorei(B.PACK_SKIP_ROWS,0),B.pixelStorei(B.UNPACK_ROW_LENGTH,0),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,0),B.pixelStorei(B.UNPACK_SKIP_PIXELS,0),B.pixelStorei(B.UNPACK_SKIP_ROWS,0),B.pixelStorei(B.UNPACK_SKIP_IMAGES,0),c={},h={},H=null,w={},d={},a={},p=new WeakMap,u=[],k=null,l=!1,A=null,f=null,M=null,I=null,Z=null,$=null,m=null,x=new Ht(0,0,0),_=0,g=!1,S=null,K=null,v=null,q=null,z=null,V.set(0,0,B.canvas.width,B.canvas.height),j.set(0,0,B.canvas.width,B.canvas.height),U.reset(),s.reset(),r.reset()}return{buffers:{color:U,depth:s,stencil:r},enable:Bt,disable:xt,bindFramebuffer:Lt,drawBuffers:ft,useProgram:yt,setBlending:Be,setMaterial:Gt,setFlipSided:Ke,setCullFace:xe,setLineWidth:bi,setPolygonOffset:Ze,setScissorTest:Qe,activeTexture:ii,bindTexture:di,unbindTexture:W,compressedTexImage2D:ci,compressedTexImage3D:ge,texImage2D:R,texImage3D:X,pixelStorei:nt,getParameter:st,updateUBOMapping:D,uniformBlockBinding:et,texStorage2D:zt,texStorage3D:C,texSubImage2D:me,texSubImage3D:ut,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Tt,scissor:dt,viewport:lt,reset:At}}function Hk(B,t,e,i,n,U,s){let r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new Nt,c=new WeakMap,h=new Set,d,p=new WeakMap,u=new Set,k=new FinalizationRegistry(C=>u.delete(C)),l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(C,R){return l?new OffscreenCanvas(C,R):jB("canvas")}function f(C,R,X){let st=1,nt=zt(C);if((nt.width>X||nt.height>X)&&(st=X/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(st*nt.width),lt=Math.floor(st*nt.height);d===void 0&&(d=A(dt,lt));let D=R?A(dt,lt):d;return D.width=dt,D.height=lt,D.getContext("2d").drawImage(C,0,0,dt,lt),Wt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+dt+"x"+lt+")."),D}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function M(C){return C.generateMipmaps}function I(C){B.generateMipmap(C)}function Z(C){return C.isWebGLCubeRenderTarget?B.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?B.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?B.TEXTURE_2D_ARRAY:B.TEXTURE_2D}function $(C,R,X,st,nt,dt=!1){if(C!==null){if(B[C]!==void 0)return B[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let lt;st&&(lt=t.get("EXT_texture_norm16"),lt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=R;if(R===B.RED&&(X===B.FLOAT&&(D=B.R32F),X===B.HALF_FLOAT&&(D=B.R16F),X===B.UNSIGNED_BYTE&&(D=B.R8),X===B.UNSIGNED_SHORT&&lt&&(D=lt.R16_EXT),X===B.SHORT&&lt&&(D=lt.R16_SNORM_EXT)),R===B.RED_INTEGER&&(X===B.UNSIGNED_BYTE&&(D=B.R8UI),X===B.UNSIGNED_SHORT&&(D=B.R16UI),X===B.UNSIGNED_INT&&(D=B.R32UI),X===B.BYTE&&(D=B.R8I),X===B.SHORT&&(D=B.R16I),X===B.INT&&(D=B.R32I)),R===B.RG&&(X===B.FLOAT&&(D=B.RG32F),X===B.HALF_FLOAT&&(D=B.RG16F),X===B.UNSIGNED_BYTE&&(D=B.RG8),X===B.UNSIGNED_SHORT&&lt&&(D=lt.RG16_EXT),X===B.SHORT&&lt&&(D=lt.RG16_SNORM_EXT)),R===B.RG_INTEGER&&(X===B.UNSIGNED_BYTE&&(D=B.RG8UI),X===B.UNSIGNED_SHORT&&(D=B.RG16UI),X===B.UNSIGNED_INT&&(D=B.RG32UI),X===B.BYTE&&(D=B.RG8I),X===B.SHORT&&(D=B.RG16I),X===B.INT&&(D=B.RG32I)),R===B.RGB_INTEGER&&(X===B.UNSIGNED_BYTE&&(D=B.RGB8UI),X===B.UNSIGNED_SHORT&&(D=B.RGB16UI),X===B.UNSIGNED_INT&&(D=B.RGB32UI),X===B.BYTE&&(D=B.RGB8I),X===B.SHORT&&(D=B.RGB16I),X===B.INT&&(D=B.RGB32I)),R===B.RGBA_INTEGER&&(X===B.UNSIGNED_BYTE&&(D=B.RGBA8UI),X===B.UNSIGNED_SHORT&&(D=B.RGBA16UI),X===B.UNSIGNED_INT&&(D=B.RGBA32UI),X===B.BYTE&&(D=B.RGBA8I),X===B.SHORT&&(D=B.RGBA16I),X===B.INT&&(D=B.RGBA32I)),R===B.RGB&&(X===B.UNSIGNED_SHORT&&lt&&(D=lt.RGB16_EXT),X===B.SHORT&&lt&&(D=lt.RGB16_SNORM_EXT),X===B.UNSIGNED_INT_5_9_9_9_REV&&(D=B.RGB9_E5),X===B.UNSIGNED_INT_10F_11F_11F_REV&&(D=B.R11F_G11F_B10F)),R===B.RGBA){let et=dt?MU:re.getTransfer(nt);X===B.FLOAT&&(D=B.RGBA32F),X===B.HALF_FLOAT&&(D=B.RGBA16F),X===B.UNSIGNED_BYTE&&(D=et===ue?B.SRGB8_ALPHA8:B.RGBA8),X===B.UNSIGNED_SHORT&&lt&&(D=lt.RGBA16_EXT),X===B.SHORT&&lt&&(D=lt.RGBA16_SNORM_EXT),X===B.UNSIGNED_SHORT_4_4_4_4&&(D=B.RGBA4),X===B.UNSIGNED_SHORT_5_5_5_1&&(D=B.RGB5_A1)}return(D===B.R16F||D===B.R32F||D===B.RG16F||D===B.RG32F||D===B.RGBA16F||D===B.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function m(C,R){let X;return C?R===null||R===Ci||R===lB?X=B.DEPTH24_STENCIL8:R===qi?X=B.DEPTH32F_STENCIL8:R===tU&&(X=B.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ci||R===lB?X=B.DEPTH_COMPONENT24:R===qi?X=B.DEPTH_COMPONENT32F:R===tU&&(X=B.DEPTH_COMPONENT16),X}function x(C,R){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Oe&&C.minFilter!==ei?Math.log2(Math.max(R.width,R.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?R.mipmaps.length:1}function _(C){let R=new WeakRef(C);i.get(C).__ref=R,u.add(R),k.register(C,R,R)}function g(C){let R=i.get(C).__ref;R!==void 0&&(u.delete(R),k.unregister(R))}function S(C){v(C.target)}function K(C){q(C.target)}function v(C){C.removeEventListener("dispose",S),g(C),N(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&h.delete(C)}function q(C){C.removeEventListener("dispose",K),g(C),L(C)}function z(){for(let C of u){let R=C.deref();R!==void 0&&(R.isRenderTarget===!0?q(R):v(R))}u.clear(),h.clear()}function N(C){let R=i.get(C);if(R.__webglInit===void 0)return;let X=C.source,st=p.get(X);if(st){let nt=st[R.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&E(C),Object.keys(st).length===0&&p.delete(X)}i.remove(C)}function E(C){let R=i.get(C);B.deleteTexture(R.__webglTexture);let X=C.source,st=p.get(X);delete st[R.__cacheKey],s.memory.textures--}function L(C){let R=i.get(C);R.__depthDisposeCallback&&R.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&v(X),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(R.__webglFramebuffer[nt]))for(let dt=0;dt<R.__webglFramebuffer[nt].length;dt++)B.deleteFramebuffer(R.__webglFramebuffer[nt][dt]);else B.deleteFramebuffer(R.__webglFramebuffer[nt]);R.__webglDepthbuffer&&B.deleteRenderbuffer(R.__webglDepthbuffer[nt])}else{if(Array.isArray(R.__webglFramebuffer))for(let nt=0;nt<R.__webglFramebuffer.length;nt++)B.deleteFramebuffer(R.__webglFramebuffer[nt]);else B.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&B.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&B.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let nt=0;nt<R.__webglColorRenderbuffer.length;nt++)R.__webglColorRenderbuffer[nt]&&B.deleteRenderbuffer(R.__webglColorRenderbuffer[nt]);R.__webglDepthRenderbuffer&&B.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let st=C.textures;for(let nt=0,dt=st.length;nt<dt;nt++){let lt=i.get(st[nt]);lt.__webglTexture&&(B.deleteTexture(lt.__webglTexture),s.memory.textures--),i.remove(st[nt])}i.remove(C)}let F=0;function H(){F=0}function w(){return F}function Ut(C){F=C}function gt(){let C=F;return C>=n.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),F+=1,C}function V(C){let R=[];return R.push(C.wrapS),R.push(C.wrapT),R.push(C.wrapR||0),R.push(C.magFilter),R.push(C.minFilter),R.push(C.anisotropy),R.push(C.internalFormat),R.push(C.format),R.push(C.type),R.push(C.generateMipmaps),R.push(C.mipmapsAutoUpdate),R.push(C.premultiplyAlpha),R.push(C.flipY),R.push(C.unpackAlignment),R.push(C.colorSpace),R.join()}function j(C,R){let X=i.get(C);if(C.isVideoTexture&&Ce(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let st=C.image;if(st===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(X,C,R);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(B.TEXTURE_2D,X.__webglTexture,B.TEXTURE0+R)}function it(C,R){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Gt(X,C,R);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(B.TEXTURE_2D_ARRAY,X.__webglTexture,B.TEXTURE0+R)}function rt(C,R){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Gt(X,C,R);return}e.bindTexture(B.TEXTURE_3D,X.__webglTexture,B.TEXTURE0+R)}function Bt(C,R){let X=i.get(C);if(C.version>0&&X.__version!==C.version){Ke(X,C,R);return}e.bindTexture(B.TEXTURE_CUBE_MAP,X.__webglTexture,B.TEXTURE0+R)}let xt={[FB]:B.REPEAT,[Di]:B.CLAMP_TO_EDGE,[tr]:B.MIRRORED_REPEAT},Lt={[Oe]:B.NEAREST,[Qc]:B.NEAREST_MIPMAP_NEAREST,[OU]:B.NEAREST_MIPMAP_LINEAR,[ei]:B.LINEAR,[Sr]:B.LINEAR_MIPMAP_NEAREST,[Oi]:B.LINEAR_MIPMAP_LINEAR},ft={[ih]:B.NEVER,[Do]:B.ALWAYS,[nh]:B.LESS,[Yo]:B.LEQUAL,[Bh]:B.EQUAL,[Qo]:B.GEQUAL,[Uh]:B.GREATER,[sh]:B.NOTEQUAL};function yt(C,R){if(R.type===qi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ei||R.magFilter===Sr||R.magFilter===OU||R.magFilter===Oi||R.minFilter===ei||R.minFilter===Sr||R.minFilter===OU||R.minFilter===Oi)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),B.texParameteri(C,B.TEXTURE_WRAP_S,xt[R.wrapS]),B.texParameteri(C,B.TEXTURE_WRAP_T,xt[R.wrapT]),(C===B.TEXTURE_3D||C===B.TEXTURE_2D_ARRAY)&&B.texParameteri(C,B.TEXTURE_WRAP_R,xt[R.wrapR]),B.texParameteri(C,B.TEXTURE_MAG_FILTER,Lt[R.magFilter]),B.texParameteri(C,B.TEXTURE_MIN_FILTER,Lt[R.minFilter]),R.compareFunction&&(B.texParameteri(C,B.TEXTURE_COMPARE_MODE,B.COMPARE_REF_TO_TEXTURE),B.texParameteri(C,B.TEXTURE_COMPARE_FUNC,ft[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Oe||R.minFilter!==OU&&R.minFilter!==Oi||R.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");B.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,n.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function vt(C,R){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,R.addEventListener("dispose",S),_(R));let st=R.source,nt=p.get(st);nt===void 0&&(nt={},p.set(st,nt));let dt=V(R);if(dt!==C.__cacheKey){nt[dt]===void 0&&(nt[dt]={texture:B.createTexture(),usedTimes:0},s.memory.textures++,X=!0),nt[dt].usedTimes++;let lt=nt[C.__cacheKey];lt!==void 0&&(nt[C.__cacheKey].usedTimes--,lt.usedTimes===0&&E(R)),C.__cacheKey=dt,C.__webglTexture=nt[dt].texture}return X}function qt(C,R,X){return Math.floor(Math.floor(C/X)/R)}function Be(C,R,X,st){let dt=C.updateRanges;if(dt.length===0)e.texSubImage2D(B.TEXTURE_2D,0,0,0,R.width,R.height,X,st,R.data);else{dt.sort((G,tt)=>G.start-tt.start);let lt=0;for(let G=1;G<dt.length;G++){let tt=dt[lt],Q=dt[G],ct=tt.start+tt.count,ot=qt(Q.start,R.width,4),ht=qt(tt.start,R.width,4);Q.start<=ct+1&&ot===ht&&qt(Q.start+Q.count-1,R.width,4)===ot?tt.count=Math.max(tt.count,Q.start+Q.count-tt.start):(++lt,dt[lt]=Q)}dt.length=lt+1;let D=e.getParameter(B.UNPACK_ROW_LENGTH),et=e.getParameter(B.UNPACK_SKIP_PIXELS),At=e.getParameter(B.UNPACK_SKIP_ROWS);e.pixelStorei(B.UNPACK_ROW_LENGTH,R.width);for(let G=0,tt=dt.length;G<tt;G++){let Q=dt[G],ct=Math.floor(Q.start/4),ot=Math.ceil(Q.count/4),ht=ct%R.width,St=Math.floor(ct/R.width),ee=ot,at=1;e.pixelStorei(B.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(B.UNPACK_SKIP_ROWS,St),e.texSubImage2D(B.TEXTURE_2D,0,ht,St,ee,at,X,st,R.data)}C.clearUpdateRanges(),e.pixelStorei(B.UNPACK_ROW_LENGTH,D),e.pixelStorei(B.UNPACK_SKIP_PIXELS,et),e.pixelStorei(B.UNPACK_SKIP_ROWS,At)}}function Gt(C,R,X){let st=B.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(st=B.TEXTURE_2D_ARRAY),R.isData3DTexture&&(st=B.TEXTURE_3D);let nt=vt(C,R),dt=R.source;e.bindTexture(st,C.__webglTexture,B.TEXTURE0+X);let lt=i.get(dt);if(dt.version!==lt.__version||nt===!0){if(e.activeTexture(B.TEXTURE0+X),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let at=re.getPrimaries(re.workingColorSpace),Et=R.colorSpace===gn?null:re.getPrimaries(R.colorSpace),wt=R.colorSpace===gn||at===Et?B.NONE:B.BROWSER_DEFAULT_WEBGL;e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(B.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(B.UNPACK_ALIGNMENT,R.unpackAlignment);let et=f(R.image,!1,n.maxTextureSize);et=Tt(R,et);let At=U.convert(R.format,R.colorSpace),G=U.convert(R.type),tt=$(R.internalFormat,At,G,R.normalized,R.colorSpace,R.isVideoTexture);yt(st,R);let Q,ct=R.mipmaps,ot=R.isVideoTexture!==!0,ht=lt.__version===void 0||nt===!0,St=dt.dataReady,ee=x(R,et);if(R.isDepthTexture)tt=m(R.format===In,R.type),ht&&(ot?e.texStorage2D(B.TEXTURE_2D,1,tt,et.width,et.height):e.texImage2D(B.TEXTURE_2D,0,tt,et.width,et.height,0,At,G,null));else if(R.isDataTexture)if(ct.length>0){ot&&ht&&e.texStorage2D(B.TEXTURE_2D,ee,tt,ct[0].width,ct[0].height);for(let at=0,Et=ct.length;at<Et;at++)Q=ct[at],ot?St&&e.texSubImage2D(B.TEXTURE_2D,at,0,0,Q.width,Q.height,At,G,Q.data):e.texImage2D(B.TEXTURE_2D,at,tt,Q.width,Q.height,0,At,G,Q.data);R.generateMipmaps=!1}else ot?(ht&&e.texStorage2D(B.TEXTURE_2D,ee,tt,et.width,et.height),St&&Be(R,et,At,G)):e.texImage2D(B.TEXTURE_2D,0,tt,et.width,et.height,0,At,G,et.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ot&&ht&&e.texStorage3D(B.TEXTURE_2D_ARRAY,ee,tt,ct[0].width,ct[0].height,et.depth);for(let at=0,Et=ct.length;at<Et;at++)if(Q=ct[at],R.format!==Ni)if(At!==null)if(ot){if(St)if(R.layerUpdates.size>0){let wt=rd(Q.width,Q.height,R.format,R.type);for(let It of R.layerUpdates){let T=Q.data.subarray(It*wt/Q.data.BYTES_PER_ELEMENT,(It+1)*wt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(B.TEXTURE_2D_ARRAY,at,0,0,It,Q.width,Q.height,1,At,T)}}else e.compressedTexSubImage3D(B.TEXTURE_2D_ARRAY,at,0,0,0,Q.width,Q.height,et.depth,At,Q.data)}else e.compressedTexImage3D(B.TEXTURE_2D_ARRAY,at,tt,Q.width,Q.height,et.depth,0,Q.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?St&&e.texSubImage3D(B.TEXTURE_2D_ARRAY,at,0,0,0,Q.width,Q.height,et.depth,At,G,Q.data):e.texImage3D(B.TEXTURE_2D_ARRAY,at,tt,Q.width,Q.height,et.depth,0,At,G,Q.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{ot&&ht&&e.texStorage2D(B.TEXTURE_2D,ee,tt,ct[0].width,ct[0].height);for(let at=0,Et=ct.length;at<Et;at++)Q=ct[at],R.format!==Ni?At!==null?ot?St&&e.compressedTexSubImage2D(B.TEXTURE_2D,at,0,0,Q.width,Q.height,At,Q.data):e.compressedTexImage2D(B.TEXTURE_2D,at,tt,Q.width,Q.height,0,Q.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?St&&e.texSubImage2D(B.TEXTURE_2D,at,0,0,Q.width,Q.height,At,G,Q.data):e.texImage2D(B.TEXTURE_2D,at,tt,Q.width,Q.height,0,At,G,Q.data)}else if(R.isDataArrayTexture)if(ot){if(ht&&e.texStorage3D(B.TEXTURE_2D_ARRAY,ee,tt,et.width,et.height,et.depth),St)if(R.layerUpdates.size>0){let at=rd(et.width,et.height,R.format,R.type);for(let Et of R.layerUpdates){let wt=et.data.subarray(Et*at/et.data.BYTES_PER_ELEMENT,(Et+1)*at/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(B.TEXTURE_2D_ARRAY,0,0,0,Et,et.width,et.height,1,At,G,wt)}R.clearLayerUpdates()}else e.texSubImage3D(B.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,At,G,et.data)}else e.texImage3D(B.TEXTURE_2D_ARRAY,0,tt,et.width,et.height,et.depth,0,At,G,et.data);else if(R.isData3DTexture)ot?(ht&&e.texStorage3D(B.TEXTURE_3D,ee,tt,et.width,et.height,et.depth),St&&e.texSubImage3D(B.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,At,G,et.data)):e.texImage3D(B.TEXTURE_3D,0,tt,et.width,et.height,et.depth,0,At,G,et.data);else if(R.isFramebufferTexture){if(ht)if(ot)e.texStorage2D(B.TEXTURE_2D,ee,tt,et.width,et.height);else{let at=et.width,Et=et.height;for(let wt=0;wt<ee;wt++)e.texImage2D(B.TEXTURE_2D,wt,tt,at,Et,0,At,G,null),at>>=1,Et>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in B){let at=B.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),et.parentNode!==at){at.appendChild(et),h.add(R),at.onpaint=Et=>{let wt=Et.changedElements;for(let It of h)wt.includes(It.image)&&(It.needsUpdate=!0)},at.requestPaint();return}if(B.texElementImage2D.length===3)B.texElementImage2D(B.TEXTURE_2D,B.RGBA8,et);else{let wt=B.RGBA,It=B.RGBA,T=B.UNSIGNED_BYTE;B.texElementImage2D(B.TEXTURE_2D,0,wt,It,T,et)}B.texParameteri(B.TEXTURE_2D,B.TEXTURE_MIN_FILTER,B.LINEAR),B.texParameteri(B.TEXTURE_2D,B.TEXTURE_WRAP_S,B.CLAMP_TO_EDGE),B.texParameteri(B.TEXTURE_2D,B.TEXTURE_WRAP_T,B.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ot&&ht){let at=zt(ct[0]);e.texStorage2D(B.TEXTURE_2D,ee,tt,at.width,at.height)}for(let at=0,Et=ct.length;at<Et;at++)Q=ct[at],ot?St&&e.texSubImage2D(B.TEXTURE_2D,at,0,0,At,G,Q):e.texImage2D(B.TEXTURE_2D,at,tt,At,G,Q);R.generateMipmaps=!1}else if(ot){if(ht){let at=zt(et);e.texStorage2D(B.TEXTURE_2D,ee,tt,at.width,at.height)}St&&e.texSubImage2D(B.TEXTURE_2D,0,0,0,At,G,et)}else e.texImage2D(B.TEXTURE_2D,0,tt,At,G,et);M(R)&&R.mipmapsAutoUpdate===!0&&I(st),lt.__version=dt.version,R.onUpdate&&R.onUpdate(R)}C.__version=R.version}function Ke(C,R,X){if(R.image.length!==6)return;let st=vt(C,R),nt=R.source;e.bindTexture(B.TEXTURE_CUBE_MAP,C.__webglTexture,B.TEXTURE0+X);let dt=i.get(nt);if(nt.version!==dt.__version||st===!0){e.activeTexture(B.TEXTURE0+X);let lt=re.getPrimaries(re.workingColorSpace),D=R.colorSpace===gn?null:re.getPrimaries(R.colorSpace),et=R.colorSpace===gn||lt===D?B.NONE:B.BROWSER_DEFAULT_WEBGL;e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(B.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(B.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let At=R.isCompressedTexture||R.image[0].isCompressedTexture,G=R.image[0]&&R.image[0].isDataTexture,tt=[];for(let It=0;It<6;It++)!At&&!G?tt[It]=f(R.image[It],!0,n.maxCubemapSize):tt[It]=G?R.image[It].image:R.image[It],tt[It]=Tt(R,tt[It]);let Q=tt[0],ct=U.convert(R.format,R.colorSpace),ot=U.convert(R.type),ht=$(R.internalFormat,ct,ot,R.normalized,R.colorSpace),St=R.isVideoTexture!==!0,ee=dt.__version===void 0||st===!0,at=nt.dataReady,Et=x(R,Q);yt(B.TEXTURE_CUBE_MAP,R);let wt;if(R.isDepthTexture){if(ht=m(R.format===In,R.type),ee)if(St)e.texStorage2D(B.TEXTURE_CUBE_MAP,1,ht,Q.width,Q.height);else for(let It=0;It<6;It++)e.texImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,ht,Q.width,Q.height,0,ct,ot,null)}else if(At){St&&ee&&e.texStorage2D(B.TEXTURE_CUBE_MAP,Et,ht,Q.width,Q.height);for(let It=0;It<6;It++){wt=tt[It].mipmaps;for(let T=0;T<wt.length;T++){let pt=wt[T];R.format!==Ni?ct!==null?St?at&&e.compressedTexSubImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+It,T,0,0,pt.width,pt.height,ct,pt.data):e.compressedTexImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+It,T,ht,pt.width,pt.height,0,pt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?at&&e.texSubImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+It,T,0,0,pt.width,pt.height,ct,ot,pt.data):e.texImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+It,T,ht,pt.width,pt.height,0,ct,ot,pt.data)}}}else{if(wt=R.mipmaps,St&&ee){wt.length>0&&Et++;let It=zt(tt[0]);e.texStorage2D(B.TEXTURE_CUBE_MAP,Et,ht,It.width,It.height)}for(let It=0;It<6;It++)if(G){St?at&&e.texSubImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,tt[It].width,tt[It].height,ct,ot,tt[It].data):e.texImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,ht,tt[It].width,tt[It].height,0,ct,ot,tt[It].data);for(let T=0;T<wt.length;T++){let Ct=wt[T].image[It].image;St?at&&e.texSubImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+It,T+1,0,0,Ct.width,Ct.height,ct,ot,Ct.data):e.texImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+It,T+1,ht,Ct.width,Ct.height,0,ct,ot,Ct.data)}}else{St?at&&e.texSubImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,ct,ot,tt[It]):e.texImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,ht,ct,ot,tt[It]);for(let T=0;T<wt.length;T++){let pt=wt[T];St?at&&e.texSubImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+It,T+1,0,0,ct,ot,pt.image[It]):e.texImage2D(B.TEXTURE_CUBE_MAP_POSITIVE_X+It,T+1,ht,ct,ot,pt.image[It])}}}M(R)&&R.mipmapsAutoUpdate===!0&&I(B.TEXTURE_CUBE_MAP),dt.__version=nt.version,R.onUpdate&&R.onUpdate(R)}C.__version=R.version}function xe(C,R,X,st,nt,dt){let lt=U.convert(X.format,X.colorSpace),D=U.convert(X.type),et=$(X.internalFormat,lt,D,X.normalized,X.colorSpace),At=i.get(R),G=i.get(X);if(G.__renderTarget=R,!At.__hasExternalTextures){let tt=Math.max(1,R.width>>dt),Q=Math.max(1,R.height>>dt);nt===B.TEXTURE_3D||nt===B.TEXTURE_2D_ARRAY?e.texImage3D(nt,dt,et,tt,Q,R.depth,0,lt,D,null):e.texImage2D(nt,dt,et,tt,Q,0,lt,D,null)}e.bindFramebuffer(B.FRAMEBUFFER,C),ut(R)?r.framebufferTexture2DMultisampleEXT(B.FRAMEBUFFER,st,nt,G.__webglTexture,0,me(R)):(nt===B.TEXTURE_2D||nt>=B.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=B.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&B.framebufferTexture2D(B.FRAMEBUFFER,st,nt,G.__webglTexture,dt),e.bindFramebuffer(B.FRAMEBUFFER,null)}function bi(C,R,X){if(B.bindRenderbuffer(B.RENDERBUFFER,C),R.depthBuffer){let st=R.depthTexture,nt=st&&st.isDepthTexture?st.type:null,dt=m(R.stencilBuffer,nt),lt=R.stencilBuffer?B.DEPTH_STENCIL_ATTACHMENT:B.DEPTH_ATTACHMENT;ut(R)?r.renderbufferStorageMultisampleEXT(B.RENDERBUFFER,me(R),dt,R.width,R.height):X?B.renderbufferStorageMultisample(B.RENDERBUFFER,me(R),dt,R.width,R.height):B.renderbufferStorage(B.RENDERBUFFER,dt,R.width,R.height),B.framebufferRenderbuffer(B.FRAMEBUFFER,lt,B.RENDERBUFFER,C)}else{let st=R.textures;for(let nt=0;nt<st.length;nt++){let dt=st[nt],lt=U.convert(dt.format,dt.colorSpace),D=U.convert(dt.type),et=$(dt.internalFormat,lt,D,dt.normalized,dt.colorSpace);ut(R)?r.renderbufferStorageMultisampleEXT(B.RENDERBUFFER,me(R),et,R.width,R.height):X?B.renderbufferStorageMultisample(B.RENDERBUFFER,me(R),et,R.width,R.height):B.renderbufferStorage(B.RENDERBUFFER,et,R.width,R.height)}}B.bindRenderbuffer(B.RENDERBUFFER,null)}function Ze(C,R,X){let st=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(B.FRAMEBUFFER,C),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(R.depthTexture);nt.__renderTarget=R;let dt=st?R.depthTexture.image[0]:R.depthTexture.image;(!nt.__webglTexture||dt.width!==R.width||dt.height!==R.height)&&(dt.width=R.width,dt.height=R.height,R.depthTexture.needsUpdate=!0),st?Bt(R.depthTexture,0):j(R.depthTexture,0);let lt=nt.__webglTexture,D=me(R),et=st?B.TEXTURE_CUBE_MAP_POSITIVE_X+X:B.TEXTURE_2D,At=R.depthTexture.format===In?B.DEPTH_STENCIL_ATTACHMENT:B.DEPTH_ATTACHMENT;if(R.depthTexture.format===fn)ut(R)?r.framebufferTexture2DMultisampleEXT(B.FRAMEBUFFER,At,et,lt,0,D):B.framebufferTexture2D(B.FRAMEBUFFER,At,et,lt,0);else if(R.depthTexture.format===In)ut(R)?r.framebufferTexture2DMultisampleEXT(B.FRAMEBUFFER,At,et,lt,0,D):B.framebufferTexture2D(B.FRAMEBUFFER,At,et,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(C){let R=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),st){let nt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),R.__depthDisposeCallback=nt}R.__boundDepthTexture=st}if(C.depthTexture&&!R.__autoAllocateDepthBuffer)if(X)for(let st=0;st<6;st++)Ze(R.__webglFramebuffer[st],C,st);else C.texture.mipmaps.length>0?Ze(R.__webglFramebuffer[0],C,0):Ze(R.__webglFramebuffer,C,0);else if(X){R.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(B.FRAMEBUFFER,R.__webglFramebuffer[st]),R.__webglDepthbuffer[st]===void 0)R.__webglDepthbuffer[st]=B.createRenderbuffer(),bi(R.__webglDepthbuffer[st],C,!1);else{let nt=C.stencilBuffer?B.DEPTH_STENCIL_ATTACHMENT:B.DEPTH_ATTACHMENT,dt=R.__webglDepthbuffer[st];B.bindRenderbuffer(B.RENDERBUFFER,dt),B.framebufferRenderbuffer(B.FRAMEBUFFER,nt,B.RENDERBUFFER,dt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(B.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(B.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=B.createRenderbuffer(),bi(R.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?B.DEPTH_STENCIL_ATTACHMENT:B.DEPTH_ATTACHMENT,dt=R.__webglDepthbuffer;B.bindRenderbuffer(B.RENDERBUFFER,dt),B.framebufferRenderbuffer(B.FRAMEBUFFER,nt,B.RENDERBUFFER,dt)}e.bindFramebuffer(B.FRAMEBUFFER,null)}function ii(C,R,X){let st=i.get(C);R!==void 0&&xe(st.__webglFramebuffer,C,C.texture,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,0),X!==void 0&&Qe(C)}function di(C){let R=C.texture,X=i.get(C),st=i.get(R);C.addEventListener("dispose",K),_(C);let nt=C.textures,dt=C.isWebGLCubeRenderTarget===!0,lt=nt.length>1;if(lt||(st.__webglTexture===void 0&&(st.__webglTexture=B.createTexture()),st.__version=R.version,s.memory.textures++),dt){X.__webglFramebuffer=[];for(let D=0;D<6;D++)if(R.mipmaps.length>0){X.__webglFramebuffer[D]=[];for(let et=0;et<R.mipmaps.length;et++)X.__webglFramebuffer[D][et]=B.createFramebuffer()}else X.__webglFramebuffer[D]=B.createFramebuffer()}else{if(R.mipmaps.length>0){X.__webglFramebuffer=[];for(let D=0;D<R.mipmaps.length;D++)X.__webglFramebuffer[D]=B.createFramebuffer()}else X.__webglFramebuffer=B.createFramebuffer();if(lt)for(let D=0,et=nt.length;D<et;D++){let At=i.get(nt[D]);At.__webglTexture===void 0&&(At.__webglTexture=B.createTexture(),s.memory.textures++)}if(C.samples>0&&ut(C)===!1){X.__webglMultisampledFramebuffer=B.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(B.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let D=0;D<nt.length;D++){let et=nt[D];X.__webglColorRenderbuffer[D]=B.createRenderbuffer(),B.bindRenderbuffer(B.RENDERBUFFER,X.__webglColorRenderbuffer[D]);let At=U.convert(et.format,et.colorSpace),G=U.convert(et.type),tt=$(et.internalFormat,At,G,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),Q=me(C);B.renderbufferStorageMultisample(B.RENDERBUFFER,Q,tt,C.width,C.height),B.framebufferRenderbuffer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+D,B.RENDERBUFFER,X.__webglColorRenderbuffer[D])}B.bindRenderbuffer(B.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=B.createRenderbuffer(),bi(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(B.FRAMEBUFFER,null)}}if(dt){e.bindTexture(B.TEXTURE_CUBE_MAP,st.__webglTexture),yt(B.TEXTURE_CUBE_MAP,R);for(let D=0;D<6;D++)if(R.mipmaps.length>0)for(let et=0;et<R.mipmaps.length;et++)xe(X.__webglFramebuffer[D][et],C,R,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+D,et);else xe(X.__webglFramebuffer[D],C,R,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);M(R)?I(B.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&B.texParameteri(B.TEXTURE_CUBE_MAP,B.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let D=0,et=nt.length;D<et;D++){let At=nt[D],G=i.get(At),tt=B.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?B.TEXTURE_3D:B.TEXTURE_2D_ARRAY),e.bindTexture(tt,G.__webglTexture),yt(tt,At),xe(X.__webglFramebuffer,C,At,B.COLOR_ATTACHMENT0+D,tt,0),M(At)&&I(tt)}e.unbindTexture()}else{let D=B.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?B.TEXTURE_3D:B.TEXTURE_2D_ARRAY),e.bindTexture(D,st.__webglTexture),yt(D,R),R.mipmaps.length>0)for(let et=0;et<R.mipmaps.length;et++)xe(X.__webglFramebuffer[et],C,R,B.COLOR_ATTACHMENT0,D,et);else xe(X.__webglFramebuffer,C,R,B.COLOR_ATTACHMENT0,D,0);M(R)?I(D):R.mipmaps.length>0&&B.texParameteri(D,B.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Qe(C)}function W(C){let R=C.textures;for(let X=0,st=R.length;X<st;X++){let nt=R[X];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let dt=Z(C),lt=i.get(nt).__webglTexture;e.bindTexture(dt,lt),I(dt),e.unbindTexture()}}}let ci=[];function ge(C){if(C.samples>0){if(ut(C)===!1){let R=C.textures,X=C.width,st=C.height,nt=B.COLOR_BUFFER_BIT,dt=C.stencilBuffer?B.DEPTH_STENCIL_ATTACHMENT:B.DEPTH_ATTACHMENT,lt=i.get(C),D=R.length>1;if(D)for(let At=0;At<R.length;At++)e.bindFramebuffer(B.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),B.framebufferRenderbuffer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+At,B.RENDERBUFFER,null),e.bindFramebuffer(B.FRAMEBUFFER,lt.__webglFramebuffer),B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0+At,B.TEXTURE_2D,null,0);e.bindFramebuffer(B.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(B.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(B.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let At=0;At<R.length;At++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=B.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=B.STENCIL_BUFFER_BIT)),D){B.framebufferRenderbuffer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.RENDERBUFFER,lt.__webglColorRenderbuffer[At]);let G=i.get(R[At]).__webglTexture;B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,G,0)}B.blitFramebuffer(0,0,X,st,0,0,X,st,nt,B.NEAREST),a===!0&&(ci.length=0,ci.push(B.COLOR_ATTACHMENT0+At),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ci.push(dt),B.invalidateFramebuffer(B.READ_FRAMEBUFFER,ci))}if(e.bindFramebuffer(B.READ_FRAMEBUFFER,null),e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null),D)for(let At=0;At<R.length;At++){e.bindFramebuffer(B.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),B.framebufferRenderbuffer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+At,B.RENDERBUFFER,lt.__webglColorRenderbuffer[At]);let G=i.get(R[At]).__webglTexture;e.bindFramebuffer(B.FRAMEBUFFER,lt.__webglFramebuffer),B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0+At,B.TEXTURE_2D,G,0)}e.bindFramebuffer(B.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&a){let R=C.stencilBuffer?B.DEPTH_STENCIL_ATTACHMENT:B.DEPTH_ATTACHMENT;B.invalidateFramebuffer(B.DRAW_FRAMEBUFFER,[R])}}}function me(C){return Math.min(n.maxSamples,C.samples)}function ut(C){let R=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ce(C){let R=s.render.frame;c.get(C)!==R&&(c.set(C,R),C.update())}function Tt(C,R){let X=C.colorSpace,st=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==BB&&X!==gn&&(re.getTransfer(X)===ue?(st!==Ni||nt!==Ri)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",X)),R}function zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(o.width=C.naturalWidth||C.width,o.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(o.width=C.displayWidth,o.height=C.displayHeight):(o.width=C.width,o.height=C.height),o}this.allocateTextureUnit=gt,this.resetTextureUnits=H,this.getTextureUnits=w,this.setTextureUnits=Ut,this.setTexture2D=j,this.setTexture2DArray=it,this.setTexture3D=rt,this.setTextureCube=Bt,this.rebindTextures=ii,this.setupRenderTarget=di,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ut,this.dispose=z}function Xk(B,t){function e(i,n=gn){let U,s=re.getTransfer(n);if(i===Ri)return B.UNSIGNED_BYTE;if(i===qr)return B.UNSIGNED_SHORT_4_4_4_4;if(i===Kr)return B.UNSIGNED_SHORT_5_5_5_1;if(i===Oo)return B.UNSIGNED_INT_5_9_9_9_REV;if(i===Vo)return B.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ho)return B.BYTE;if(i===Xo)return B.SHORT;if(i===tU)return B.UNSIGNED_SHORT;if(i===Cr)return B.INT;if(i===Ci)return B.UNSIGNED_INT;if(i===qi)return B.FLOAT;if(i===$i)return B.HALF_FLOAT;if(i===Po)return B.ALPHA;if(i===wo)return B.RGB;if(i===Ni)return B.RGBA;if(i===fn)return B.DEPTH_COMPONENT;if(i===In)return B.DEPTH_STENCIL;if(i===vr)return B.RED;if(i===Gr)return B.RED_INTEGER;if(i===zn)return B.RG;if(i===Er)return B.RG_INTEGER;if(i===Nr)return B.RGBA_INTEGER;if(i===VU||i===PU||i===wU||i===YU)if(s===ue)if(U=t.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(i===VU)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===PU)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wU)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===YU)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=t.get("WEBGL_compressed_texture_s3tc"),U!==null){if(i===VU)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===PU)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wU)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===YU)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yr||i===Tr||i===Jr||i===Fr)if(U=t.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(i===yr)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tr)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jr)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fr)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wr||i===jr||i===zr||i===Lr||i===Hr||i===QU||i===Xr)if(U=t.get("WEBGL_compressed_texture_etc"),U!==null){if(i===Wr||i===jr)return s===ue?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(i===zr)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lr)return U.COMPRESSED_R11_EAC;if(i===Hr)return U.COMPRESSED_SIGNED_R11_EAC;if(i===QU)return U.COMPRESSED_RG11_EAC;if(i===Xr)return U.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Or||i===Vr||i===Pr||i===wr||i===Yr||i===Qr||i===Dr||i===ta||i===ea||i===ia||i===na||i===Ba||i===Ua||i===sa)if(U=t.get("WEBGL_compressed_texture_astc"),U!==null){if(i===Or)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vr)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pr)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wr)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yr)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qr)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dr)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ta)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ea)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ia)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===na)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ba)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ua)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sa)return s===ue?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ra||i===aa||i===oa)if(U=t.get("EXT_texture_compression_bptc"),U!==null){if(i===ra)return s===ue?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===aa)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oa)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===da||i===ca||i===DU||i===ha)if(U=t.get("EXT_texture_compression_rgtc"),U!==null){if(i===da)return U.COMPRESSED_RED_RGTC1_EXT;if(i===ca)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===DU)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ha)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lB?B.UNSIGNED_INT_24_8:B[i]!==void 0?B[i]:null}return{convert:e}}var Ok=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vk=`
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

}`,ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new NU(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Se({vertexShader:Ok,fragmentShader:Vk,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends tn{constructor(t,e){super();let i=this,n=null,U=1,s=null,r="local-floor",a=1,o=null,c=null,h=null,d=null,p=null,u=null,k=typeof XRWebGLBinding<"u",l=new ud,A={},f=e.getContextAttributes(),M=null,I=null,Z=[],$=[],m=new Nt,x=null,_=null,g=new pi;g.viewport=new le;let S=new pi;S.viewport=new le;let K=[g,S],v=new Rr,q=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let j=Z[V];return j===void 0&&(j=new XB,Z[V]=j),j.getTargetRaySpace()},this.getControllerGrip=function(V){let j=Z[V];return j===void 0&&(j=new XB,Z[V]=j),j.getGripSpace()},this.getHand=function(V){let j=Z[V];return j===void 0&&(j=new XB,Z[V]=j),j.getHandSpace()};function N(V){let j=$.indexOf(V.inputSource);if(j===-1)return;let it=Z[j];it!==void 0&&(it.update(V.inputSource,V.frame,o||s),it.dispatchEvent({type:V.type,data:V.inputSource}))}function E(){n.removeEventListener("select",N),n.removeEventListener("selectstart",N),n.removeEventListener("selectend",N),n.removeEventListener("squeeze",N),n.removeEventListener("squeezestart",N),n.removeEventListener("squeezeend",N),n.removeEventListener("end",E),n.removeEventListener("inputsourceschange",L);for(let V=0;V<Z.length;V++){let j=$[V];j!==null&&($[V]=null,Z[V].disconnect(j))}q=null,z=null,l.reset();for(let V in A)delete A[V];if(t.setRenderTarget(M),p=null,d=null,h=null,n=null,I=null,gt.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(m.width,m.height,!1),_!==null){let V=_.camera;V.fov=_.fov,V.zoom=_.zoom,V.updateProjectionMatrix(),_=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){U=V,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){r=V,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||s},this.setReferenceSpace=function(V){o=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&k&&(h=new XRWebGLBinding(n,e)),h},this.getFrame=function(){return u},this.getSession=function(){return n},this.setSession=async function(V){if(n=V,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",N),n.addEventListener("selectstart",N),n.addEventListener("selectend",N),n.addEventListener("squeeze",N),n.addEventListener("squeezestart",N),n.addEventListener("squeezeend",N),n.addEventListener("end",E),n.addEventListener("inputsourceschange",L),f.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(m),k&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,rt=null,Bt=null;f.depth&&(Bt=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=f.stencil?In:fn,rt=f.stencil?lB:Ci);let xt={colorFormat:e.RGBA8,depthFormat:Bt,scaleFactor:U};h=this.getBinding(),d=h.createProjectionLayer(xt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),I=new Ve(d.textureWidth,d.textureHeight,{format:Ni,type:Ri,depthTexture:new Hi(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let it={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:U};p=new XRWebGLLayer(n,e,it),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),I=new Ve(p.framebufferWidth,p.framebufferHeight,{format:Ni,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(a),o=null,s=await n.requestReferenceSpace(r),gt.setContext(n),gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return l.getDepthTexture()};function L(V){for(let j=0;j<V.removed.length;j++){let it=V.removed[j],rt=$.indexOf(it);rt>=0&&($[rt]=null,Z[rt].disconnect(it))}for(let j=0;j<V.added.length;j++){let it=V.added[j],rt=$.indexOf(it);if(rt===-1){for(let xt=0;xt<Z.length;xt++)if(xt>=$.length){$.push(it),rt=xt;break}else if($[xt]===null){$[xt]=it,rt=xt;break}if(rt===-1)break}let Bt=Z[rt];Bt&&Bt.connect(it)}}function F(V,j){j===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(j.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(n===null)return;let j=V.near,it=V.far;l.texture!==null&&(l.depthNear>0&&(j=l.depthNear),l.depthFar>0&&(it=l.depthFar)),v.near=S.near=g.near=j,v.far=S.far=g.far=it,(q!==v.near||z!==v.far)&&(n.updateRenderState({depthNear:v.near,depthFar:v.far}),q=v.near,z=v.far),v.layers.mask=V.layers.mask|6,g.layers.mask=v.layers.mask&-5,S.layers.mask=v.layers.mask&-3;let rt=V.parent,Bt=v.cameras;F(v,rt);for(let xt=0;xt<Bt.length;xt++)F(Bt[xt],rt);v.projectionMatrix.copy(g.projectionMatrix),v.projectionMatrixInverse.copy(g.projectionMatrixInverse),_===null&&V.isPerspectiveCamera&&(_={camera:V,fov:V.fov,zoom:V.zoom}),H(V,v,rt)};function H(V,j,it){it===null?V.matrix.copy(j.matrixWorld):(V.matrix.copy(it.matrixWorld),V.matrix.invert(),V.matrix.multiply(j.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(j.projectionMatrix),V.projectionMatrixInverse.copy(j.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=ir*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return a},this.setFoveation=function(V){a=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return l.texture!==null},this.getDepthSensingMesh=function(){return l.getMesh(v)},this.getCameraTexture=function(V){return A[V]};let w=null;function Ut(V,j){if(c=j.getViewerPose(o||s),u=j,c!==null){let it=c.views;p!==null&&(t.setRenderTargetFramebuffer(I,p.framebuffer),t.setRenderTarget(I));let rt=!1;it.length!==v.cameras.length&&(v.cameras.length=0,rt=!0);for(let ft=0;ft<it.length;ft++){let yt=it[ft],vt=null;if(p!==null)vt=p.getViewport(yt);else{let Be=h.getViewSubImage(d,yt);vt=Be.viewport,ft===0&&(t.setRenderTargetTextures(I,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(I))}let qt=K[ft];qt===void 0&&(qt=new pi,qt.layers.enable(ft),qt.viewport=new le,K[ft]=qt),qt.matrix.fromArray(yt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(yt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(vt.x,vt.y,vt.width,vt.height),ft===0&&(v.matrix.copy(qt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),rt===!0&&v.cameras.push(qt)}let Bt=n.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&k){h=i.getBinding();let ft=h.getDepthInformation(it[0]);ft&&ft.isValid&&ft.texture&&l.init(ft,n.renderState)}if(Bt&&Bt.includes("camera-access")&&k){t.state.unbindTexture(),h=i.getBinding();for(let ft=0;ft<it.length;ft++){let yt=it[ft].camera;if(yt){let vt=A[yt];vt||(vt=new NU,A[yt]=vt);let qt=h.getCameraImage(yt);vt.sourceTexture=qt}}}}for(let it=0;it<Z.length;it++){let rt=$[it],Bt=Z[it];rt!==null&&Bt!==void 0&&Bt.update(rt,j,o||s)}w&&w(V,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),u=null}let gt=new yh;gt.setAnimationLoop(Ut),this.setAnimationLoop=function(V){w=V},this.dispose=function(){}}},Pk=new Dt,Oh=new Pt;Oh.set(-1,0,0,0,1,0,0,0,1);function wk(B,t){function e(l,A){l.matrixAutoUpdate===!0&&l.updateMatrix(),A.value.copy(l.matrix)}function i(l,A){A.color.getRGB(l.fogColor.value,Bd(B)),A.isFog?(l.fogNear.value=A.near,l.fogFar.value=A.far):A.isFogExp2&&(l.fogDensity.value=A.density)}function n(l,A,f,M,I){A.isNodeMaterial?A.uniformsNeedUpdate=!1:A.isMeshBasicMaterial?U(l,A):A.isMeshLambertMaterial?(U(l,A),A.envMap&&(l.envMapIntensity.value=A.envMapIntensity)):A.isMeshToonMaterial?(U(l,A),h(l,A)):A.isMeshPhongMaterial?(U(l,A),c(l,A),A.envMap&&(l.envMapIntensity.value=A.envMapIntensity)):A.isMeshStandardMaterial?(U(l,A),d(l,A),A.isMeshPhysicalMaterial&&p(l,A,I)):A.isMeshMatcapMaterial?(U(l,A),u(l,A)):A.isMeshDepthMaterial?U(l,A):A.isMeshDistanceMaterial?(U(l,A),k(l,A)):A.isMeshNormalMaterial?U(l,A):A.isLineBasicMaterial?(s(l,A),A.isLineDashedMaterial&&r(l,A)):A.isPointsMaterial?a(l,A,f,M):A.isSpriteMaterial?o(l,A):A.isShadowMaterial?(l.color.value.copy(A.color),l.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function U(l,A){l.opacity.value=A.opacity,A.color&&l.diffuse.value.copy(A.color),A.emissive&&l.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(l.map.value=A.map,e(A.map,l.mapTransform)),A.alphaMap&&(l.alphaMap.value=A.alphaMap,e(A.alphaMap,l.alphaMapTransform)),A.bumpMap&&(l.bumpMap.value=A.bumpMap,e(A.bumpMap,l.bumpMapTransform),l.bumpScale.value=A.bumpScale,A.side===Je&&(l.bumpScale.value*=-1)),A.normalMap&&(l.normalMap.value=A.normalMap,e(A.normalMap,l.normalMapTransform),l.normalScale.value.copy(A.normalScale),A.side===Je&&l.normalScale.value.negate()),A.displacementMap&&(l.displacementMap.value=A.displacementMap,e(A.displacementMap,l.displacementMapTransform),l.displacementScale.value=A.displacementScale,l.displacementBias.value=A.displacementBias),A.emissiveMap&&(l.emissiveMap.value=A.emissiveMap,e(A.emissiveMap,l.emissiveMapTransform)),A.specularMap&&(l.specularMap.value=A.specularMap,e(A.specularMap,l.specularMapTransform)),A.alphaTest>0&&(l.alphaTest.value=A.alphaTest);let f=t.get(A),M=f.envMap,I=f.envMapRotation;M&&(l.envMap.value=M,l.envMapRotation.value.setFromMatrix4(Pk.makeRotationFromEuler(I)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&l.envMapRotation.value.premultiply(Oh),l.reflectivity.value=A.reflectivity,l.ior.value=A.ior,l.refractionRatio.value=A.refractionRatio),A.lightMap&&(l.lightMap.value=A.lightMap,l.lightMapIntensity.value=A.lightMapIntensity,e(A.lightMap,l.lightMapTransform)),A.aoMap&&(l.aoMap.value=A.aoMap,l.aoMapIntensity.value=A.aoMapIntensity,e(A.aoMap,l.aoMapTransform))}function s(l,A){l.diffuse.value.copy(A.color),l.opacity.value=A.opacity,A.map&&(l.map.value=A.map,e(A.map,l.mapTransform))}function r(l,A){l.dashSize.value=A.dashSize,l.totalSize.value=A.dashSize+A.gapSize,l.scale.value=A.scale}function a(l,A,f,M){l.diffuse.value.copy(A.color),l.opacity.value=A.opacity,l.size.value=A.size*f,l.scale.value=M*.5,A.map&&(l.map.value=A.map,e(A.map,l.uvTransform)),A.alphaMap&&(l.alphaMap.value=A.alphaMap,e(A.alphaMap,l.alphaMapTransform)),A.alphaTest>0&&(l.alphaTest.value=A.alphaTest)}function o(l,A){l.diffuse.value.copy(A.color),l.opacity.value=A.opacity,l.rotation.value=A.rotation,A.map&&(l.map.value=A.map,e(A.map,l.mapTransform)),A.alphaMap&&(l.alphaMap.value=A.alphaMap,e(A.alphaMap,l.alphaMapTransform)),A.alphaTest>0&&(l.alphaTest.value=A.alphaTest)}function c(l,A){l.specular.value.copy(A.specular),l.shininess.value=Math.max(A.shininess,1e-4)}function h(l,A){A.gradientMap&&(l.gradientMap.value=A.gradientMap)}function d(l,A){l.metalness.value=A.metalness,A.metalnessMap&&(l.metalnessMap.value=A.metalnessMap,e(A.metalnessMap,l.metalnessMapTransform)),l.roughness.value=A.roughness,A.roughnessMap&&(l.roughnessMap.value=A.roughnessMap,e(A.roughnessMap,l.roughnessMapTransform)),A.envMap&&(l.envMapIntensity.value=A.envMapIntensity)}function p(l,A,f){l.ior.value=A.ior,A.diffuseRoughness>0&&(l.diffuseRoughness.value=A.diffuseRoughness,A.diffuseRoughnessMap&&(l.diffuseRoughnessMap.value=A.diffuseRoughnessMap,e(A.diffuseRoughnessMap,l.diffuseRoughnessMapTransform))),A.sheen>0&&(l.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),l.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(l.sheenColorMap.value=A.sheenColorMap,e(A.sheenColorMap,l.sheenColorMapTransform)),A.sheenRoughnessMap&&(l.sheenRoughnessMap.value=A.sheenRoughnessMap,e(A.sheenRoughnessMap,l.sheenRoughnessMapTransform))),A.clearcoat>0&&(l.clearcoat.value=A.clearcoat,l.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(l.clearcoatMap.value=A.clearcoatMap,e(A.clearcoatMap,l.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,e(A.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(l.clearcoatNormalMap.value=A.clearcoatNormalMap,e(A.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===Je&&l.clearcoatNormalScale.value.negate())),A.dispersion>0&&(l.dispersion.value=A.dispersion),A.retroreflectivity>0&&(l.retroreflectivity.value=A.retroreflectivity),A.iridescence>0&&(l.iridescence.value=A.iridescence,l.iridescenceIOR.value=A.iridescenceIOR,l.iridescenceThicknessMinimum.value=A.iridescenceThicknessMinimum,l.iridescenceThicknessMaximum.value=A.iridescenceThicknessMaximum,A.iridescenceMap&&(l.iridescenceMap.value=A.iridescenceMap,e(A.iridescenceMap,l.iridescenceMapTransform)),A.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=A.iridescenceThicknessMap,e(A.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),A.transmission>0&&(l.transmission.value=A.transmission,l.transmissionSamplerMap.value=f.texture,l.transmissionSamplerSize.value.set(f.width,f.height),A.transmissionMap&&(l.transmissionMap.value=A.transmissionMap,e(A.transmissionMap,l.transmissionMapTransform)),l.thickness.value=A.thickness,A.thicknessMap&&(l.thicknessMap.value=A.thicknessMap,e(A.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=A.attenuationDistance,l.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(l.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(l.anisotropyMap.value=A.anisotropyMap,e(A.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=A.specularIntensity,l.specularColor.value.copy(A.specularColor),A.specularColorMap&&(l.specularColorMap.value=A.specularColorMap,e(A.specularColorMap,l.specularColorMapTransform)),A.specularIntensityMap&&(l.specularIntensityMap.value=A.specularIntensityMap,e(A.specularIntensityMap,l.specularIntensityMapTransform))}function u(l,A){A.matcap&&(l.matcap.value=A.matcap)}function k(l,A){let f=t.get(A).light;l.referencePosition.value.setFromMatrixPosition(f.matrixWorld),l.nearDistance.value=f.shadow.camera.near,l.farDistance.value=f.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Yk(B,t,e,i){let n={},U={};function s(f,M){let I=M.program;i.uniformBlockBinding(f,I,n[f.id])}function r(f,M){let I=n[f.id];I===void 0&&(u(f),I=a(f),n[f.id]=I,f.addEventListener("dispose",l));let Z=M.program;i.updateUBOMapping(f,Z);let $=t.render.frame;U[f.id]!==$&&(o(f),U[f.id]=$)}function a(f){let M=B.createBuffer(),I=f.__size,Z=f.usage;return B.bindBuffer(B.UNIFORM_BUFFER,M),B.bufferData(B.UNIFORM_BUFFER,I,Z),B.bindBuffer(B.UNIFORM_BUFFER,null),M}function o(f){let M=n[f.id],I=f.uniforms,Z=f.__cache;B.bindBuffer(B.UNIFORM_BUFFER,M);for(let $=0,m=I.length;$<m;$++){let x=I[$];if(Array.isArray(x))for(let _=0,g=x.length;_<g;_++)c(x[_],$,_,Z);else c(x,$,0,Z)}B.bindBuffer(B.UNIFORM_BUFFER,null)}function c(f,M,I,Z){if(d(f,M,I,Z)===!0){let $=f.__offset,m=f.value;if(Array.isArray(m)){let x=0;for(let _=0;_<m.length;_++){let g=m[_],S=k(g,!0);h(g,f.__data,x),x+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,f.__data,0);B.bufferSubData(B.UNIFORM_BUFFER,$,f.__data)}}function h(f,M,I){typeof f=="number"||typeof f=="boolean"?M[I]=f:f.isMatrix3?(M[I]=f.elements[0],M[I+1]=f.elements[1],M[I+2]=f.elements[2],M[I+3]=0,M[I+4]=f.elements[3],M[I+5]=f.elements[4],M[I+6]=f.elements[5],M[I+7]=0,M[I+8]=f.elements[6],M[I+9]=f.elements[7],M[I+10]=f.elements[8],M[I+11]=0):ArrayBuffer.isView(f)?M.set(f.subarray(0,M.length-I),I):f.toArray(M,I)}function d(f,M,I,Z){let $=f.value,m=M+"_"+I;if(Array.isArray($)){Z[m]===void 0&&(Z[m]=[]);let x=Z[m],_=!1;for(let g=0;g<$.length;g++)p($[g],x,g)===!0&&(_=!0);return _}return p($,Z,m)}function p(f,M,I){if(M[I]===void 0)return typeof f=="number"||typeof f=="boolean"?M[I]=f:ArrayBuffer.isView(f)?M[I]=f.slice():M[I]=f.clone(),!0;{let Z=M[I];if(typeof f=="number"||typeof f=="boolean"){if(Z!==f)return M[I]=f,!0}else{if(ArrayBuffer.isView(f))return!0;if(Z.equals(f)===!1)return Z.copy(f),!0}}return!1}function u(f){let M=f.uniforms,I=0,Z=16;for(let m=0,x=M.length;m<x;m++){let _=Array.isArray(M[m])?M[m]:[M[m]];for(let g=0,S=_.length;g<S;g++){let K=_[g],v=Array.isArray(K.value)?K.value:[K.value],q=Array.isArray(M[m])||Array.isArray(K.value),z=I;for(let E=0,L=v.length;E<L;E++){let F=v[E],H=k(F,q),w=I%Z,Ut=w%H.boundary,gt=w+Ut;I+=Ut,gt!==0&&Z-gt<H.storage&&(I+=Z-gt),E===0&&(z=I),I+=H.storage}let N=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new N((I-z)/Float32Array.BYTES_PER_ELEMENT),K.__offset=z}}let $=I%Z;return $>0&&(I+=Z-$),f.__size=I,f.__cache={},this}function k(f,M){let I={boundary:0,storage:0};return typeof f=="number"||typeof f=="boolean"?(I.boundary=4,I.storage=4):f.isVector2?(I.boundary=8,I.storage=8):f.isVector3||f.isColor?(I.boundary=16,I.storage=12):f.isVector4?(I.boundary=16,I.storage=16):f.isMatrix3?(I.boundary=16,I.storage=48):f.isMatrix4?(I.boundary=16,I.storage=64):f.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(f)?(I.boundary=16,I.storage=f.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",f),M===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function l(f){let M=f.target;M.removeEventListener("dispose",l),B.deleteBuffer(n[M.id]),delete n[M.id],delete U[M.id]}function A(){for(let f in n)B.deleteBuffer(n[f]);n={},U={}}return{bind:s,update:r,dispose:A}}var Qk=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function Dk(){return Bn===null&&(Bn=new yn(Qk,16,16,zn,$i),Bn.name="DFG_LUT",Bn.minFilter=ei,Bn.magFilter=ei,Bn.wrapS=Di,Bn.wrapT=Di,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var ua=class{constructor(t={}){let{canvas:e=rh(),context:i=null,depth:n=!0,stencil:U=!1,alpha:s=!1,antialias:r=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:o=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ri}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=s;let k=p,l=new Set([Nr,Er,Gr]),A=new Set([Ri,Ci,tU,lB,qr,Kr]),f=new Uint32Array(4),M=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},Z=null,$=null,m=[],x=[],_=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,S=!1,K=null,v=null,q=null,z=null;this._outputColorSpace=li;let N=0,E=0,L=null,F=-1,H=null,w=new le,Ut=new le,gt=null,V=new Ht(0),j=0,it=e.width,rt=e.height,Bt=1,xt=null,Lt=null,ft=new le(0,0,it,rt),yt=new le(0,0,it,rt),vt=!1,qt=new Tn,Be=new sr,Gt=!1,Ke=!1,xe=new Dt,bi=new J,Ze=new le,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ii=!1;function di(){return L===null?Bt:1}let W=i;function ci(b,y){return e.getContext(b,y)}let ge,me,ut,Ce,Tt,zt,C,R,X,st,nt,dt,lt,D,et,At,G,tt,Q,ct,ot,ht,St;try{let b={alpha:!0,depth:n,stencil:U,antialias:r,premultipliedAlpha:a,preserveDrawingBuffer:o,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$r}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",It,!1),W===null){let y="webgl2";if(W=ci(y,b),W===null)throw ci(y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(b){throw e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Ot("WebGLRenderer: "+b.message),b}function ee(){ge=new df(W),ge.init(),ot=new Xk(W,ge),me=new Qm(W,ge,t,ot),ut=new Lk(W,ge),me.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),v=W.createFramebuffer(),q=W.createFramebuffer(),z=W.createFramebuffer(),Ce=new Af(W),Tt=new Ck,zt=new Hk(W,ge,ut,Tt,me,ot,Ce),C=new of(g),R=new lu(W),ht=new wm(W,R),X=new cf(W,R,Ce,ht),st=new pf(W,X,R,ht,Ce),tt=new lf(W,me,zt),et=new Dm(Tt),nt=new Sk(g,C,ge,me,ht,et),dt=new wk(g,Tt),lt=new Kk,D=new Tk(ge),G=new Pm(g,C,ut,st,u,a),At=new zk(g,st,me),St=new Yk(W,Ce,me,ut),Q=new Ym(W,ge,Ce),ct=new hf(W,ge,Ce),Ce.programs=nt.programs,g.capabilities=me,g.extensions=ge,g.properties=Tt,g.renderLists=lt,g.shadowMap=At,g.state=ut,g.info=Ce}k!==Ri&&(_=new mf(k,e.width,e.height,r,n,U));let at=new md(g,W);this.xr=at,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let b=ge.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ge.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Bt},this.setPixelRatio=function(b){b!==void 0&&(Bt=b,this.setSize(it,rt,!1))},this.getSize=function(b){return b.set(it,rt)},this.setSize=function(b,y,Y=!0){if(at.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=b,rt=y,e.width=Math.floor(b*Bt),e.height=Math.floor(y*Bt),Y===!0&&(e.style.width=b+"px",e.style.height=y+"px"),_!==null&&_.setSize(e.width,e.height),this.setViewport(0,0,b,y)},this.getDrawingBufferSize=function(b){return b.set(it*Bt,rt*Bt).floor()},this.setDrawingBufferSize=function(b,y,Y){it=b,rt=y,Bt=Y,e.width=Math.floor(b*Y),e.height=Math.floor(y*Y),this.setViewport(0,0,b,y)},this.setEffects=function(b){if(k===Ri){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let y=0;y<b.length;y++)if(b[y].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(w)},this.getViewport=function(b){return b.copy(ft)},this.setViewport=function(b,y,Y,O){b.isVector4?ft.set(b.x,b.y,b.z,b.w):ft.set(b,y,Y,O),ut.viewport(w.copy(ft).multiplyScalar(di()).round())},this.getScissor=function(b){return b.copy(yt)},this.setScissor=function(b,y,Y,O){b.isVector4?yt.set(b.x,b.y,b.z,b.w):yt.set(b,y,Y,O),ut.scissor(Ut.copy(yt).multiplyScalar(di()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(b){ut.setScissorTest(vt=b)},this.setOpaqueSort=function(b){xt=b},this.setTransparentSort=function(b){Lt=b},this.getClearColor=function(b){return b.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(b=!0,y=!0,Y=!0){let O=0;if(b){let P=!1;if(L!==null){let kt=L.texture.format;P=l.has(kt)}if(P){let kt=L.texture.type,Mt=A.has(kt),mt=G.getClearColor(),$t=G.getClearAlpha(),Kt=mt.r,Qt=mt.g,Ue=mt.b;Mt?(f[0]=Kt,f[1]=Qt,f[2]=Ue,f[3]=$t,W.clearBufferuiv(W.COLOR,0,f)):(M[0]=Kt,M[1]=Qt,M[2]=Ue,M[3]=$t,W.clearBufferiv(W.COLOR,0,M))}else O|=W.COLOR_BUFFER_BIT}y&&(O|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(O|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&W.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),K=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),G.dispose(),lt.dispose(),D.dispose(),zt.dispose(),Tt.dispose(),C.dispose(),st.dispose(),X.dispose(),ht.dispose(),St.dispose(),nt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Ne),at.removeEventListener("sessionend",Ti),Ft.stop()};function Et(b){b.preventDefault(),id("WebGLRenderer: Context Lost."),S=!0}function wt(){id("WebGLRenderer: Context Restored."),S=!1;let b=Ce.autoReset,y=At.enabled,Y=At.autoUpdate,O=At.needsUpdate,P=At.type;ee(),Ce.autoReset=b,At.enabled=y,At.autoUpdate=Y,At.needsUpdate=O,At.type=P}function It(b){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function T(b){let y=b.target;y.removeEventListener("dispose",T),pt(y)}function pt(b){Ct(b),Tt.remove(b)}function Ct(b){let y=Tt.get(b).programs;y!==void 0&&(y.forEach(function(Y){nt.releaseProgram(Y)}),b.isShaderMaterial&&nt.releaseShaderCache(b))}this.renderBufferDirect=function(b,y,Y,O,P,kt){y===null&&(y=Qe);let Mt=P.isMesh&&P.matrixWorld.determinantAffine()<0,mt=cp(b,y,Y,O,P);ut.setMaterial(O,Mt);let $t=Y.index,Kt=1;if(O.wireframe===!0){if($t=X.getWireframeAttribute(Y),$t===void 0)return;Kt=2}let Qt=Y.drawRange,Ue=Y.attributes.position,Zt=Qt.start*Kt,se=(Qt.start+Qt.count)*Kt;kt!==null&&(Zt=Math.max(Zt,kt.start*Kt),se=Math.min(se,(kt.start+kt.count)*Kt)),$t!==null?(Zt=Math.max(Zt,0),se=Math.min(se,$t.count)):Ue!=null&&(Zt=Math.max(Zt,0),se=Math.min(se,Ue.count));let ve=se-Zt;if(ve<0||ve===1/0)return;ht.setup(P,O,mt,Y,$t);let Re,Ie=Q;if($t!==null&&(Re=R.get($t),Ie=ct,Ie.setIndex(Re)),P.isMesh)O.wireframe===!0?(ut.setLineWidth(O.wireframeLinewidth*di()),Ie.setMode(W.LINES)):Ie.setMode(W.TRIANGLES);else if(P.isLine){let ni=O.linewidth;ni===void 0&&(ni=1),ut.setLineWidth(ni*di()),P.isLineSegments?Ie.setMode(W.LINES):P.isLineLoop?Ie.setMode(W.LINE_LOOP):Ie.setMode(W.LINE_STRIP)}else P.isPoints?Ie.setMode(W.POINTS):P.isSprite&&Ie.setMode(W.TRIANGLES);if(P.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Ie.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let ni=P._multiDrawStarts,_t=P._multiDrawCounts,hi=P._multiDrawCount,Ae=$t?R.get($t).bytesPerElement:1,Pn=Tt.get(O).currentProgram.getUniforms();for(let Bi=0;Bi<hi;Bi++)Pn.setValue(W,"_gl_DrawID",Bi),Ie.render(ni[Bi]/Ae,_t[Bi])}else if(P.isInstancedMesh)Ie.renderInstances(Zt,ve,P.count);else if(Y.isInstancedBufferGeometry){let ni=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,_t=Math.min(Y.instanceCount,ni);Ie.renderInstances(Zt,ve,_t)}else Ie.render(Zt,ve)};function oe(b,y,Y,O){K!==null&&b.isNodeMaterial&&K.setObject(O,b),Gt===!0&&et.setState(b,Y,!1),b.transparent===!0&&b.side===Ee&&b.forceSinglePass===!1?(b.side=Je,b.needsUpdate=!0,hU(b,y,O),b.side=jn,b.needsUpdate=!0,hU(b,y,O),b.side=Ee):hU(b,y,O)}this.compile=function(b,y,Y=null){Y===null&&(Y=b),K!==null&&K.renderStart(b,y,Y),$=D.get(Y),$.init(y),x.push($),Y.traverseVisible(function(P){P.isLight&&P.layers.test(y.layers)&&($.pushLight(P),P.castShadow&&$.pushShadow(P))}),b!==Y&&b.traverseVisible(function(P){P.isLight&&P.layers.test(y.layers)&&($.pushLight(P),P.castShadow&&$.pushShadow(P))}),$.setupLights(),K!==null&&K.updateLights($.state.lightsArray),Ke=this.localClippingEnabled,Gt=et.init(this.clippingPlanes,Ke),Gt===!0&&et.setGlobalState(this.clippingPlanes,y),K!==null&&At.render($.state.shadowsArray,Y,y);let O=new Set;return b.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let kt=P.material;if(kt)if(Array.isArray(kt))for(let Mt=0;Mt<kt.length;Mt++){let mt=kt[Mt];oe(mt,Y,y,P),O.add(mt)}else oe(kt,Y,y,P),O.add(kt)}),$=x.pop(),K!==null&&K.renderEnd(),O},this.compileAsync=function(b,y,Y=null){let O=this.compile(b,y,Y);return new Promise(P=>{function kt(){if(O.forEach(function(Mt){let $t=Tt.get(Mt).currentProgram;($t===void 0||$t.isReady())&&O.delete(Mt)}),O.size===0){P(b);return}setTimeout(kt,10)}ge.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let be=null;function ie(b){be&&be(b)}function Ne(){Ft.stop()}function Ti(){Ft.start()}let Ft=new yh;Ft.setAnimationLoop(ie),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(b){be=b,at.setAnimationLoop(b),b===null?Ft.stop():Ft.start()},at.addEventListener("sessionstart",Ne),at.addEventListener("sessionend",Ti),this.render=function(b,y){if(y!==void 0&&y.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;K!==null&&K.renderStart(b,y);let Y=at.enabled===!0&&at.isPresenting===!0,O=_!==null&&(L===null||Y)&&_.begin(g,L);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(y),y=at.getCamera()),b.isScene===!0&&b.onBeforeRender(g,b,y,L),$=D.get(b,x.length),$.init(y),$.state.textureUnits=zt.getTextureUnits(),x.push($),xe.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera?Be.setFromArrayCamera(y):qt.setFromProjectionMatrix(xe,Gi,y.reversedDepth),Ke=this.localClippingEnabled,Gt=et.init(this.clippingPlanes,Ke),Z=lt.get(b,m.length),Z.init(),m.push(Z),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Mt=g.xr.getDepthSensingMesh();Mt!==null&&qe(Mt,y,-1/0,g.sortObjects)}qe(b,y,0,g.sortObjects),Z.finish(),K!==null&&K.updateLights($.state.lightsArray),g.sortObjects===!0&&Z.sort(xt,Lt),ii=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ii&&G.addToRenderList(Z,b),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&et.beginShadows();let P=$.state.shadowsArray;if(At.render(P,b,y),Gt===!0&&et.endShadows(),(O&&_.hasRenderPass())===!1){let Mt=Z.opaque,mt=Z.transmissive;if($.setupLights(),y.isArrayCamera){let $t=y.cameras;if(mt.length>0)for(let Kt=0,Qt=$t.length;Kt<Qt;Kt++){let Ue=$t[Kt];ki(Mt,mt,b,Ue)}ii&&G.render(b);for(let Kt=0,Qt=$t.length;Kt<Qt;Kt++){let Ue=$t[Kt];Zn(Z,b,Ue,Ue.viewport)}}else mt.length>0&&ki(Mt,mt,b,y),ii&&G.render(b),Zn(Z,b,y)}L!==null&&E===0&&(zt.updateMultisampleRenderTarget(L),zt.updateRenderTargetMipmap(L)),O&&_.end(g),b.isScene===!0&&b.onAfterRender(g,b,y),ht.resetDefaultState(),F=-1,H=null,x.pop(),x.length>0?($=x[x.length-1],zt.setTextureUnits($.state.textureUnits),Gt===!0&&et.setGlobalState(g.clippingPlanes,$.state.camera)):$=null,m.pop(),m.length>0?Z=m[m.length-1]:Z=null,K!==null&&K.renderEnd()};function qe(b,y,Y,O){if(b.visible===!1)return;if(b.layers.test(y.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(y);else if(b.isLight)$.pushLight(b),b.castShadow&&$.pushShadow(b);else if(b.isSprite){let Mt=y.isArrayCamera?Be:qt;if(!b.frustumCulled||b.intersectsFrustum(Mt)){O&&Ze.setFromMatrixPosition(b.matrixWorld).applyMatrix4(xe);let mt=st.update(b),$t=b.material;$t.visible&&Z.push(b,mt,$t,Y,Ze.z,null,y)}}else if(b.isMesh||b.isLine||b.isPoints){let Mt=y.isArrayCamera?Be:qt;if(!b.frustumCulled||b.intersectsFrustum(Mt)){let mt=st.update(b),$t=b.material;if(O&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ze.copy(b.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ze.copy(mt.boundingSphere.center)),Ze.applyMatrix4(b.matrixWorld).applyMatrix4(xe)),Array.isArray($t)){let Kt=mt.groups;for(let Qt=0,Ue=Kt.length;Qt<Ue;Qt++){let Zt=Kt[Qt],se=$t[Zt.materialIndex];se&&se.visible&&Z.push(b,mt,se,Y,Ze.z,Zt,y)}}else $t.visible&&Z.push(b,mt,$t,Y,Ze.z,null,y)}}}let kt=b.children;for(let Mt=0,mt=kt.length;Mt<mt;Mt++)qe(kt[Mt],y,Y,O)}function Zn(b,y,Y,O){let{opaque:P,transmissive:kt,transparent:Mt}=b;$.setupLightsView(Y),Gt===!0&&et.setGlobalState(g.clippingPlanes,Y),O&&ut.viewport(w.copy(O)),P.length>0&&on(P,y,Y),kt.length>0&&on(kt,y,Y),Mt.length>0&&on(Mt,y,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function ki(b,y,Y,O){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if($.state.transmissionRenderTarget[O.id]===void 0){let Zt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");$.state.transmissionRenderTarget[O.id]=new Ve(1,1,{generateMipmaps:!0,type:Zt?$i:Ri,minFilter:Oi,samples:Math.max(4,me.samples),stencilBuffer:U,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let kt=$.state.transmissionRenderTarget[O.id],Mt=O.viewport||w;kt.setSize(Mt.z*g.transmissionResolutionScale,Mt.w*g.transmissionResolutionScale);let mt=g.getRenderTarget(),$t=g.getActiveCubeFace(),Kt=g.getActiveMipmapLevel();g.setRenderTarget(kt),g.getClearColor(V),j=g.getClearAlpha(),j<1&&g.setClearColor(16777215,.5),g.clear(),ii&&G.render(Y);let Qt=g.toneMapping;g.toneMapping=Ei;let Ue=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),$.setupLightsView(O),Gt===!0&&et.setGlobalState(g.clippingPlanes,O),on(b,Y,O),zt.updateMultisampleRenderTarget(kt),zt.updateRenderTargetMipmap(kt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let se=0,ve=y.length;se<ve;se++){let Re=y[se],{object:Ie,geometry:ni,material:_t,group:hi}=Re;if(_t.side===Ee&&Ie.layers.test(O.layers)){let Ae=_t.side;_t.side=Je,_t.needsUpdate=!0,vd(Ie,Y,O,ni,_t,hi),_t.side=Ae,_t.needsUpdate=!0,Zt=!0}}Zt===!0&&(zt.updateMultisampleRenderTarget(kt),zt.updateRenderTargetMipmap(kt))}g.setRenderTarget(mt,$t,Kt),g.setClearColor(V,j),Ue!==void 0&&(O.viewport=Ue),g.toneMapping=Qt}function on(b,y,Y){let O=y.isScene===!0?y.overrideMaterial:null;for(let P=0,kt=b.length;P<kt;P++){let Mt=b[P],{object:mt,geometry:$t,group:Kt}=Mt,Qt=Mt.material;Qt.allowOverride===!0&&O!==null&&(Qt=O),mt.layers.test(Y.layers)&&vd(mt,y,Y,$t,Qt,Kt)}}function vd(b,y,Y,O,P,kt){K!==null&&P.isNodeMaterial&&K.setObject(b,P),b.onBeforeRender(g,y,Y,O,P,kt),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),P.onBeforeRender(g,y,Y,O,b,kt),P.transparent===!0&&P.side===Ee&&P.forceSinglePass===!1?(P.side=Je,P.needsUpdate=!0,g.renderBufferDirect(Y,y,O,P,b,kt),P.side=jn,P.needsUpdate=!0,g.renderBufferDirect(Y,y,O,P,b,kt),P.side=Ee):g.renderBufferDirect(Y,y,O,P,b,kt),b.onAfterRender(g,y,Y,O,P,kt)}function Gd(b){let y=0;for(let Y of b)Y.texture!==null&&y++;return y}function hU(b,y,Y){y.isScene!==!0&&(y=Qe);let O=Tt.get(b),P=$.state.lights,kt=$.state.shadowsArray,Mt=P.state.version,mt=nt.getParameters(b,P.state,kt,y,Y,$.state.lightProbeGridArray),$t=nt.getProgramCacheKey(mt),Kt=O.programs;O.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?y.environment:null,O.fog=y.fog;let Qt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;O.envMap=C.get(b.envMap||O.environment,Qt),O.envMapRotation=O.environment!==null&&b.envMap===null?y.environmentRotation:b.envMapRotation,Kt===void 0&&(b.addEventListener("dispose",T),Kt=new Map,O.programs=Kt,O.programVariants=new Map);let Ue=Kt.get($t);if(Ue!==void 0){if(O.currentProgram===Ue&&O.lightsStateVersion===Mt)return Nd(b,mt),Ue}else mt.uniforms=nt.getUniforms(b),K!==null&&b.isNodeMaterial&&K.build(b,Y,mt),b.onBeforeCompile(mt,g),Ue=nt.acquireProgram(mt,$t),Kt.set($t,Ue),O.uniforms=mt.uniforms;let Zt=O.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Zt.clippingPlanes=et.uniform),Nd(b,mt),O.needsLights=Ap(b),O.lightsStateVersion=Mt,O.needsLights&&(Zt.ambientLightColor.value=P.state.ambient,Zt.lightProbe.value=P.state.probe,Zt.sunLights.value=P.state.sun,Zt.sunLightShadows.value=P.state.sunShadow,Zt.directionalLights.value=P.state.directional,Zt.directionalLightShadows.value=P.state.directionalShadow,Zt.spotLights.value=P.state.spot,Zt.spotLightShadows.value=P.state.spotShadow,Zt.rectAreaLights.value=P.state.rectArea,Zt.ltc_1.value=P.state.rectAreaLTC1,Zt.ltc_2.value=P.state.rectAreaLTC2,Zt.pointLights.value=P.state.point,Zt.pointLightShadows.value=P.state.pointShadow,Zt.hemisphereLights.value=P.state.hemi,Zt.sunShadowMatrix.value=P.state.sunShadowMatrix,Zt.sunShadowCascade.value=P.state.sunShadowCascade,Zt.directionalShadowMatrix.value=P.state.directionalShadowMatrix,Zt.spotLightMatrix.value=P.state.spotLightMatrix,Zt.spotLightMap.value=P.state.spotLightMap,Zt.pointShadowMatrix.value=P.state.pointShadowMatrix),O.numLightProbeGrids=Gd($.state.lightProbeGridArray),O.currentProgram=Ue,O.uniformsList=null,Ue}function dp(b,y,Y,O,P){let kt=Tt.get(b),Mt=kt.currentProgram.id+","+O+","+P,mt=kt.programVariants.get(Mt);return mt===void 0?(mt=hU(b,y,Y),kt.programVariants.set(Mt,mt)):(kt.currentProgram=mt,kt.uniformsList=null,kt.outputColorSpace=O,kt.toneMapping=P),mt}function Ed(b){if(b.uniformsList===null){let y=b.currentProgram.getUniforms();b.uniformsList=eU.seqWithValue(y.seq,b.uniforms)}return b.uniformsList}function Nd(b,y){let Y=Tt.get(b);Y.outputColorSpace=y.outputColorSpace,Y.batching=y.batching,Y.batchingColor=y.batchingColor,Y.instancing=y.instancing,Y.instancingColor=y.instancingColor,Y.instancingMorph=y.instancingMorph,Y.skinning=y.skinning,Y.morphTargets=y.morphTargets,Y.morphNormals=y.morphNormals,Y.morphColors=y.morphColors,Y.morphTargetsCount=y.morphTargetsCount,Y.numClippingPlanes=y.numClippingPlanes,Y.numIntersection=y.numClipIntersection,Y.vertexAlphas=y.vertexAlphas,Y.vertexTangents=y.vertexTangents,Y.toneMapping=y.toneMapping}function cp(b,y,Y,O,P){y.isScene!==!0&&(y=Qe),zt.resetTextureUnits();let kt=y.fog,Mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?y.environment:null,mt=L===null?g.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:re.workingColorSpace,$t=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Kt=C.get(O.envMap||Mt,$t),Qt=O.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ue=!!Y.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Zt=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,ve=!!Y.morphAttributes.color,Re=Ei;O.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Re=g.toneMapping);let Ie=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ni=Ie!==void 0?Ie.length:0,_t=Tt.get(O),hi=$.state.lights;if(Gt===!0&&(Ke===!0||b!==H)){let _e=b===H&&O.id===F;et.setState(O,b,_e)}let Ae=!1,Pn=!1;O.version===_t.__version?_t.needsLights&&_t.lightsStateVersion!==hi.state.version||P.isBatchedMesh&&_t.batching===!1||!P.isBatchedMesh&&_t.batching===!0||P.isBatchedMesh&&_t.batchingColor===!0&&P._colorsTexture===null||P.isBatchedMesh&&_t.batchingColor===!1&&P._colorsTexture!==null||P.isInstancedMesh&&_t.instancing===!1||!P.isInstancedMesh&&_t.instancing===!0||P.isSkinnedMesh&&_t.skinning===!1||!P.isSkinnedMesh&&_t.skinning===!0||P.isInstancedMesh&&_t.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&_t.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&_t.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&_t.instancingMorph===!1&&P.morphTexture!==null||_t.envMap!==Kt||O.fog===!0&&_t.fog!==kt||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==et.numPlanes||_t.numIntersection!==et.numIntersection)||_t.vertexAlphas!==Qt||_t.vertexTangents!==Ue||_t.morphTargets!==Zt||_t.morphNormals!==se||_t.morphColors!==ve||_t.morphTargetsCount!==ni||_t.numLightProbeGrids!==Gd($.state.lightProbeGridArray)?Ae=!0:(_t.outputColorSpace!==mt||_t.toneMapping!==Re)&&(Pn=!0):(Ae=!0,_t.__version=O.version);let Bi=_t.currentProgram;(Ae===!0||Pn===!0)&&(Bi=Pn===!0?dp(O,y,P,mt,Re):hU(O,y,P),K&&O.isNodeMaterial&&K.onUpdateProgram(O,Bi,_t));let hs=!1,_n=!1,wn=!1,he=Bi.getUniforms(),De=_t.uniforms;if(ut.useProgram(Bi.program)&&(hs=!0,_n=!0,wn=!0),O.id!==F&&(F=O.id,_n=!0),hs||H!==b){ut.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),he.setValue(W,"projectionMatrix",b.projectionMatrix),he.setValue(W,"viewMatrix",b.matrixWorldInverse);let Le=he.map.cameraPosition;Le!==void 0&&Le.setValue(W,bi.setFromMatrixPosition(b.matrixWorld)),me.logarithmicDepthBuffer&&he.setValue(W,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&he.setValue(W,"isOrthographic",b.isOrthographicCamera===!0),H!==b&&(H=b,_n=!0,wn=!0)}if(_t.needsLights&&(hi.state.sunShadowMap.length>0&&he.setValue(W,"sunShadowMap",hi.state.sunShadowMap,zt),hi.state.directionalShadowMap.length>0&&he.setValue(W,"directionalShadowMap",hi.state.directionalShadowMap,zt),hi.state.spotShadowMap.length>0&&he.setValue(W,"spotShadowMap",hi.state.spotShadowMap,zt),hi.state.pointShadowMap.length>0&&he.setValue(W,"pointShadowMap",hi.state.pointShadowMap,zt)),P.isSkinnedMesh){he.setOptional(W,P,"bindMatrix"),he.setOptional(W,P,"bindMatrixInverse");let _e=P.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),he.setValue(W,"boneTexture",_e.boneTexture,zt))}P.isBatchedMesh&&(he.setOptional(W,P,"batchingTexture"),he.setValue(W,"batchingTexture",P._matricesTexture,zt),he.setOptional(W,P,"batchingIdTexture"),he.setValue(W,"batchingIdTexture",P._indirectTexture,zt),he.setOptional(W,P,"batchingColorTexture"),P._colorsTexture!==null&&he.setValue(W,"batchingColorTexture",P._colorsTexture,zt));let Ji=Y.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&tt.update(P,Y,Bi),(_n||_t.receiveShadow!==P.receiveShadow)&&(_t.receiveShadow=P.receiveShadow,he.setValue(W,"receiveShadow",P.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&y.environment!==null&&(De.envMapIntensity.value=y.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=Dk()),_n){if(he.setValue(W,"toneMappingExposure",g.toneMappingExposure),_t.needsLights&&hp(De,wn),kt&&O.fog===!0&&dt.refreshFogUniforms(De,kt),dt.refreshMaterialUniforms(De,O,Bt,rt,$.state.transmissionRenderTarget[b.id]),_t.needsLights&&_t.numLightProbeGrids>0){let _e=I,Le=0;for(let dn of $.state.lightProbeGridArray)dn.texture!==null&&(_e.textures[Le]=dn.texture,_e.min[Le]=dn.boundingBox.min,_e.max[Le]=dn.boundingBox.max,_e.resolution[Le]=dn.resolution,Le++);for(let dn in _e)_e[dn].length=Le;De.probesSH.value=_e.textures,De.probesMin.value=_e.min,De.probesMax.value=_e.max,De.probesResolution.value=_e.resolution}eU.upload(W,Ed(_t),De,zt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(eU.upload(W,Ed(_t),De,zt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&he.setValue(W,"center",P.center),he.setValue(W,"modelViewMatrix",P.modelViewMatrix),he.setValue(W,"normalMatrix",P.normalMatrix),he.setValue(W,"modelMatrix",P.matrixWorld),O.uniformsGroups!==void 0){let _e=O.uniformsGroups;for(let Le=0,dn=_e.length;Le<dn;Le++){let Td=_e[Le];St.update(Td,Bi),St.bind(Td,Bi)}}return Bi}function hp(b,y){b.ambientLightColor.needsUpdate=y,b.lightProbe.needsUpdate=y,b.sunLights.needsUpdate=y,b.sunLightShadows.needsUpdate=y,b.directionalLights.needsUpdate=y,b.directionalLightShadows.needsUpdate=y,b.pointLights.needsUpdate=y,b.pointLightShadows.needsUpdate=y,b.spotLights.needsUpdate=y,b.spotLightShadows.needsUpdate=y,b.rectAreaLights.needsUpdate=y,b.hemisphereLights.needsUpdate=y}function Ap(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,y,Y){let O=Tt.get(b);O.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Tt.get(b.texture).__webglTexture=y,Tt.get(b.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:Y,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,y){let Y=Tt.get(b);Y.__webglFramebuffer=y,Y.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(b,y=0,Y=0){L=b,N=y,E=Y;let O=null,P=!1,kt=!1;if(b){let mt=Tt.get(b);if(mt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(W.FRAMEBUFFER,mt.__webglFramebuffer),w.copy(b.viewport),Ut.copy(b.scissor),gt=b.scissorTest,ut.viewport(w),ut.scissor(Ut),ut.setScissorTest(gt),F=-1;return}else if(mt.__webglFramebuffer===void 0)zt.setupRenderTarget(b);else if(mt.__hasExternalTextures)zt.rebindTextures(b,Tt.get(b.texture).__webglTexture,Tt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Qt=b.depthTexture;if(mt.__boundDepthTexture!==Qt){if(Qt!==null&&Tt.has(Qt)&&(b.width!==Qt.image.width||b.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(b)}}let $t=b.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(kt=!0);let Kt=Tt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Kt[y])?O=Kt[y][Y]:O=Kt[y],P=!0):b.samples>0&&zt.useMultisampledRTT(b)===!1?O=Tt.get(b).__webglMultisampledFramebuffer:Array.isArray(Kt)?O=Kt[Y]:O=Kt,w.copy(b.viewport),Ut.copy(b.scissor),gt=b.scissorTest}else w.copy(ft).multiplyScalar(Bt).floor(),Ut.copy(yt).multiplyScalar(Bt).floor(),gt=vt;if(Y!==0&&(O=v),ut.bindFramebuffer(W.FRAMEBUFFER,O)&&ut.drawBuffers(b,O),ut.viewport(w),ut.scissor(Ut),ut.setScissorTest(gt),P){let mt=Tt.get(b.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+y,mt.__webglTexture,Y)}else if(kt){let mt=y;for(let $t=0;$t<b.textures.length;$t++){let Kt=Tt.get(b.textures[$t]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+$t,Kt.__webglTexture,Y,mt)}}else if(b!==null&&Y!==0){let mt=Tt.get(b.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,mt.__webglTexture,Y)}F=-1};function yd(b){let y=Tt.get(b);return(y.__readFormat!==b.format||y.__readType!==b.type)&&(y.__readFormat=b.format,y.__readType=b.type,y.__formatReadable=me.textureFormatReadable(b.format),y.__typeReadable=me.textureTypeReadable(b.type)),y}this.readRenderTargetPixels=function(b,y,Y,O,P,kt,Mt,mt=0){if(!(b&&b.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&($t=$t[Mt],Array.isArray($t)&&($t=$t[0])),$t){ut.bindFramebuffer(W.FRAMEBUFFER,$t);try{let Kt=b.textures[mt],Qt=Kt.format,Ue=Kt.type;b.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+mt);let Zt=yd(Kt);if(Zt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=b.width-O&&Y>=0&&Y<=b.height-P&&W.readPixels(y,Y,O,P,ot.convert(Qt),ot.convert(Ue),kt)}finally{let Kt=L!==null?Tt.get(L).__webglFramebuffer:null;ut.bindFramebuffer(W.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(b,y,Y,O,P,kt,Mt,mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&($t=$t[Mt],Array.isArray($t)&&($t=$t[0])),$t)if(y>=0&&y<=b.width-O&&Y>=0&&Y<=b.height-P){ut.bindFramebuffer(W.FRAMEBUFFER,$t);let Kt=b.textures[mt],Qt=Kt.format,Ue=Kt.type;b.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+mt);let Zt=yd(Kt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,se),W.bufferData(W.PIXEL_PACK_BUFFER,kt.byteLength,W.STREAM_READ),W.readPixels(y,Y,O,P,ot.convert(Qt),ot.convert(Ue),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let ve=L!==null?Tt.get(L).__webglFramebuffer:null;ut.bindFramebuffer(W.FRAMEBUFFER,ve);let Re=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await oh(W,Re,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,se),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,kt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(se),W.deleteSync(Re),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,y=null,Y=0){let O=Math.pow(2,-Y),P=Math.floor(b.image.width*O),kt=Math.floor(b.image.height*O),Mt=y!==null?y.x:0,mt=y!==null?y.y:0;zt.setTexture2D(b,0),W.copyTexSubImage2D(W.TEXTURE_2D,Y,0,0,Mt,mt,P,kt),ut.unbindTexture()},this.copyTextureToTexture=function(b,y,Y=null,O=null,P=0,kt=0){let Mt,mt,$t,Kt,Qt,Ue,Zt,se,ve,Re=b.isCompressedTexture?b.mipmaps[kt]:b.image;if(Y!==null)Mt=Y.max.x-Y.min.x,mt=Y.max.y-Y.min.y,$t=Y.isBox3?Y.max.z-Y.min.z:1,Kt=Y.min.x,Qt=Y.min.y,Ue=Y.isBox3?Y.min.z:0;else{let he=Math.pow(2,-P);Mt=Math.floor(Re.width*he),mt=Math.floor(Re.height*he),b.isDataArrayTexture?$t=Re.depth:b.isData3DTexture?$t=Math.floor(Re.depth*he):$t=1,Kt=0,Qt=0,Ue=0}O!==null?(Zt=O.x,se=O.y,ve=O.z):(Zt=0,se=0,ve=0);let Ie=ot.convert(y.format),ni=ot.convert(y.type),_t;y.isData3DTexture?(zt.setTexture3D(y,0),_t=W.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(zt.setTexture2DArray(y,0),_t=W.TEXTURE_2D_ARRAY):(zt.setTexture2D(y,0),_t=W.TEXTURE_2D),ut.activeTexture(W.TEXTURE0),ut.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,y.flipY),ut.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),ut.pixelStorei(W.UNPACK_ALIGNMENT,y.unpackAlignment);let hi=ut.getParameter(W.UNPACK_ROW_LENGTH),Ae=ut.getParameter(W.UNPACK_IMAGE_HEIGHT),Pn=ut.getParameter(W.UNPACK_SKIP_PIXELS),Bi=ut.getParameter(W.UNPACK_SKIP_ROWS),hs=ut.getParameter(W.UNPACK_SKIP_IMAGES);ut.pixelStorei(W.UNPACK_ROW_LENGTH,Re.width),ut.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Re.height),ut.pixelStorei(W.UNPACK_SKIP_PIXELS,Kt),ut.pixelStorei(W.UNPACK_SKIP_ROWS,Qt),ut.pixelStorei(W.UNPACK_SKIP_IMAGES,Ue);let _n=b.isDataArrayTexture||b.isData3DTexture,wn=y.isDataArrayTexture||y.isData3DTexture;if(b.isDepthTexture){let he=Tt.get(b),De=Tt.get(y),Ji=Tt.get(he.__renderTarget),_e=Tt.get(De.__renderTarget);ut.bindFramebuffer(W.READ_FRAMEBUFFER,Ji.__webglFramebuffer),ut.bindFramebuffer(W.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Le=0;Le<$t;Le++)_n&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Tt.get(b).__webglTexture,P,Ue+Le),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Tt.get(y).__webglTexture,kt,ve+Le)),W.blitFramebuffer(Kt,Qt,Kt+Mt,Qt+mt,Zt,se,Zt+Mt,se+mt,W.DEPTH_BUFFER_BIT,W.NEAREST);ut.bindFramebuffer(W.READ_FRAMEBUFFER,null),ut.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(P!==0||b.isRenderTargetTexture||Tt.has(b)){let he=Tt.get(b),De=Tt.get(y);ut.bindFramebuffer(W.READ_FRAMEBUFFER,q),ut.bindFramebuffer(W.DRAW_FRAMEBUFFER,z);for(let Ji=0;Ji<$t;Ji++)_n?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,he.__webglTexture,P,Ue+Ji):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,he.__webglTexture,P),wn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,De.__webglTexture,kt,ve+Ji):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,De.__webglTexture,kt),P!==0?W.blitFramebuffer(Kt,Qt,Kt+Mt,Qt+mt,Zt,se,Zt+Mt,se+mt,W.COLOR_BUFFER_BIT,W.NEAREST):wn?W.copyTexSubImage3D(_t,kt,Zt,se,ve+Ji,Kt,Qt,Mt,mt):W.copyTexSubImage2D(_t,kt,Zt,se,Kt,Qt,Mt,mt);ut.bindFramebuffer(W.READ_FRAMEBUFFER,null),ut.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else wn?b.isDataTexture||b.isData3DTexture?W.texSubImage3D(_t,kt,Zt,se,ve,Mt,mt,$t,Ie,ni,Re.data):y.isCompressedArrayTexture?W.compressedTexSubImage3D(_t,kt,Zt,se,ve,Mt,mt,$t,Ie,Re.data):W.texSubImage3D(_t,kt,Zt,se,ve,Mt,mt,$t,Ie,ni,Re):b.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,kt,Zt,se,Mt,mt,Ie,ni,Re.data):b.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,kt,Zt,se,Re.width,Re.height,Ie,Re.data):W.texSubImage2D(W.TEXTURE_2D,kt,Zt,se,Mt,mt,Ie,ni,Re);ut.pixelStorei(W.UNPACK_ROW_LENGTH,hi),ut.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ae),ut.pixelStorei(W.UNPACK_SKIP_PIXELS,Pn),ut.pixelStorei(W.UNPACK_SKIP_ROWS,Bi),ut.pixelStorei(W.UNPACK_SKIP_IMAGES,hs),kt===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0&&W.generateMipmap(_t),ut.unbindTexture()},this.initRenderTarget=function(b){Tt.get(b).__webglFramebuffer===void 0&&zt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?zt.setTextureCube(b,0):b.isData3DTexture?zt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?zt.setTexture2DArray(b,0):zt.setTexture2D(b,0),ut.unbindTexture()},this.resetState=function(){N=0,E=0,L=null,ut.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var fe={uT:{value:0},uSuong:{value:new Ht},uSuongN:{value:new Ht},uMat:{value:.01},uNangTroi:{value:new J(-.5,.1,-1).normalize()},uCam:{value:new J},uNguoi:{value:new J},uDau:{value:Array.from({length:6},()=>new le(0,0,0,0))},uGio:{value:.4},uRim:{value:new Ht},uTuyet:{value:0},uRung:{value:0}},uB=`
uniform vec3 uSuong,uSuongN,uNangTroi,uCam; uniform float uMat;
vec3 suong(vec3 c, vec3 w){ vec3 v=w-uCam; float d=length(v); v/=d; float x=max(d-15.,0.); float f=1.-exp(-pow(x*uMat,1.25)); f=max(f, smoothstep(-2.3,-5.4,w.z)*.46*smoothstep(200.,30.,d)); f=max(f, smoothstep(9.,26.,uCam.y-w.y)*.85*smoothstep(140.,40.,d));
 float s=pow(max(dot(v,uNangTroi),0.),5.); return mix(c, mix(uSuong,uSuongN,s*.85), clamp(f,0.,1.)); }`;function ke(B,t={}){return B.onBeforeCompile=e=>{Object.assign(e.uniforms,fe,t.u||{}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTG; uniform float uT,uGio; ${t.vDau||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vThan||""}`).replace("#include <project_vertex>",`vec4 tgw=vec4(transformed,1.);
#ifdef USE_INSTANCING
 tgw=instanceMatrix*tgw;
#endif
 tgw=modelMatrix*tgw; ${t.vTG||""} vTG=tgw.xyz; vec4 mvPosition=viewMatrix*tgw; gl_Position=projectionMatrix*mvPosition;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTG; uniform float uT; uniform vec3 uRim; ${uB} ${t.fDau||""}`).replace("#include <map_fragment>",`#include <map_fragment>
${t.fMau||""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${t.fNham||""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${t.fPhap||""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${t.fSang||""}`).replace("#include <opaque_fragment>",`{ vec3 nW=inverseTransformDirection(normal,viewMatrix); float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.); outgoingLight+=uRim*rm*(.35+.65*saturate(nW.y+.3))*${(t.rim??.6).toFixed(2)}; } ${t.fCuoi||""}
#include <opaque_fragment>
 gl_FragColor.rgb=${t.kS===void 0?"suong(gl_FragColor.rgb,vTG)":`mix(gl_FragColor.rgb,suong(gl_FragColor.rgb,vTG),${t.kS.toFixed(2)})`};`)},B.customProgramCacheKey=()=>t.ten||"chung",B}var tx="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",ka=(B,t)=>new Se({vertexShader:tx,fragmentShader:B,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),xa=class{constructor(t){this.r=t,this.canh=new Nn,this.cam=new oB(-1,1,1,-1,0,1),this.o=new jt(new Xi(2,2)),this.o.frustumCulled=!1,this.canh.add(this.o),this.msaa=4,this.muc=[],this.xuong=ka("varying vec2 v; uniform sampler2D a; uniform vec2 p; uniform float dau; void main(){ vec3 c=texture2D(a,v).rgb*4.; c+=(texture2D(a,v+p*vec2(1,1)).rgb+texture2D(a,v+p*vec2(-1,1)).rgb+texture2D(a,v+p*vec2(1,-1)).rgb+texture2D(a,v+p*vec2(-1,-1)).rgb); c/=8.; if(dau>.5) c=min(c,vec3(14.)); gl_FragColor=vec4(c,1.); }",{a:{value:null},p:{value:new Nt},dau:{value:0}}),this.len=ka("varying vec2 v; uniform sampler2D a,b; uniform vec2 p; uniform float k; void main(){ vec3 c=vec3(0.); for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){ float w=(i==0?2.:1.)*(j==0?2.:1.); c+=texture2D(a,v+p*vec2(i,j)).rgb*w; } gl_FragColor=vec4(mix(texture2D(b,v).rgb,c/16.,k),1.); }",{a:{value:null},b:{value:null},p:{value:new Nt},k:{value:.6}}),this.tia=ka("varying vec2 v; uniform sampler2D a,z; uniform vec2 m; uniform float k; void main(){ vec2 d=(m-v)/28.; vec2 p=v; float w=1.; vec3 c=vec3(0.); float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5); p+=d*j; for(int i=0;i<28;i++){ if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.) c+=min(texture2D(a,p).rgb,vec3(3.))*step(.9999,texture2D(z,p).r)*w; w*=.955; p+=d; } gl_FragColor=vec4(c/28.*k,1.); }",{a:{value:null},z:{value:null},m:{value:new Nt},k:{value:0}}),this.cuoi=ka(`varying vec2 v; uniform sampler2D a,b,mo,tia,z; uniform float sac,moXa,t,gan,xa,phoi,toi,rung,lech; uniform vec3 nang,ha,tia2; uniform vec2 kt;
 float sau(float d){ return gan*xa/(xa-d*(xa-gan)); }
 vec3 aces(vec3 x){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(B*x,0.,1.); }
 void main(){ vec2 q=v-.5; float r2=dot(q,q); vec2 ca=q*r2*lech; vec3 g0=texture2D(a,v).rgb, c=vec3(texture2D(a,v+ca).r,g0.g,texture2D(a,v-ca).b);
 if(sac>0.){ vec3 n1=texture2D(a,v+vec2(kt.x,0.)).rgb,n2=texture2D(a,v-vec2(kt.x,0.)).rgb,n3=texture2D(a,v+vec2(0.,kt.y)).rgb,n4=texture2D(a,v-vec2(0.,kt.y)).rgb; vec3 lo=min(g0,min(min(n1,n2),min(n3,n4))),hi=max(g0,max(max(n1,n2),max(n3,n4))); c=clamp(c+(g0*4.-n1-n2-n3-n4)*sac,lo*.86,hi*1.1); }
 float d=sau(texture2D(z,v).r); float m=smoothstep(34.,120.,d)*.8*moXa; m=max(m,smoothstep(10.5,7.,d)*.9); c=mix(c,texture2D(mo,v).rgb,m);
 c+=texture2D(b,v).rgb*.075; vec3 g=texture2D(tia,v).rgb; c+=g*tia2; c*=phoi; c=aces(c*1.16); c=mix(c,c*c*(3.-2.*c),.32);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.14); c=mix(c,c*nang,smoothstep(.25,.95,l)); c+=ha*(1.-smoothstep(0.,.45,l))*.5; c*=1.-r2*.75*smoothstep(.0,.5,r2+.12); c*=1.-toi;
 c=pow(clamp(c,0.,1.),vec3(1./2.2)); c+=(fract(sin(dot(gl_FragCoord.xy+fract(t)*91.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; gl_FragColor=vec4(c,1.); }`,{a:{value:null},b:{value:null},mo:{value:null},tia:{value:null},z:{value:null},t:{value:0},gan:{value:1},xa:{value:1},phoi:{value:1},toi:{value:0},rung:{value:0},lech:{value:.006},moXa:{value:1},nang:{value:new Ht(1,1,1)},ha:{value:new Ht(0,0,0)},tia2:{value:new Ht(1,1,1)},kt:{value:new Nt},sac:{value:0}})}co(t,e){this.chinh?.dispose(),this.muc.forEach(s=>s.forEach(r=>r.dispose())),this.tt?.dispose();let i={type:$i,depthBuffer:!1};this.chinh=new Ve(t,e,{type:$i,samples:this.msaa,depthTexture:new Hi(t,e,Ci)}),this.muc=[];let n=t,U=e;for(let s=0;s<6;s++)n=Math.max(2,n>>1),U=Math.max(2,U>>1),this.muc.push([new Ve(n,U,i),new Ve(n,U,i)]);this.tt=new Ve(Math.max(2,t>>2),Math.max(2,e>>2),i)}net(t){let e=this.cuoi.uniforms;e.kt.value.set(1/this.chinh.width,1/this.chinh.height),e.sac.value=t?.2:.12,e.lech.value=t?.002:.006}qua(t,e){this.o.material=t,this.r.setRenderTarget(e),this.r.render(this.canh,this.cam)}ve(t,e,i){let n=this.r,U=this.muc;n.setRenderTarget(this.chinh),n.render(t,e);let s=this.chinh.texture,r=this.xuong.uniforms,a=this.len.uniforms;U.forEach(([d],p)=>{r.a.value=s,r.p.value.set(1/d.width,1/d.height).multiplyScalar(.5),r.dau.value=p===0?1:0,this.qua(this.xuong,d),s=d.texture});let o=U[5][0].texture;for(let d=4;d>=0;d--)a.a.value=o,a.b.value=U[d][0].texture,a.p.value.set(1/U[d+1][0].width,1/U[d+1][0].height),a.k.value=.68,this.qua(this.len,U[d][1]),o=U[d][1].texture;let c=this.tia.uniforms;c.a.value=U[1][0].texture,c.z.value=this.chinh.depthTexture,c.m.value.copy(i.vt),c.k.value=i.k,this.qua(this.tia,this.tt);let h=this.cuoi.uniforms;h.a.value=this.chinh.texture,h.b.value=o,h.mo.value=U[1][0].texture,h.tia.value=this.tt.texture,h.z.value=this.chinh.depthTexture,h.gan.value=e.near,h.xa.value=e.far,h.t.value=fe.uT.value,this.qua(this.cuoi,null)}};function Vh(B=256){let t=(r,a)=>{let o=Array.from({length:r*r},(c,h)=>{let d=Math.sin(h*127.1+a*311.7)*43758.5453;return d-Math.floor(d)});return(c,h)=>{c*=r,h*=r;let d=Math.floor(c),p=Math.floor(h),u=c-d,k=h-p;u=u*u*(3-2*u),k=k*k*(3-2*k);let l=(A,f)=>o[(d+A)%r+(p+f)%r*r];return(l(0,0)*(1-u)+l(1,0)*u)*(1-k)+(l(0,1)*(1-u)+l(1,1)*u)*k}},e=[4,8,16,32,64].map((r,a)=>[t(r,a+1),.5**a]),i=t(128,9),n=new Float32Array(B*B),U=new Uint8Array(B*B*4);for(let r=0;r<B;r++)for(let a=0;a<B;a++){let o=0,c=0;for(let[h,d]of e)o+=h(a/B,r/B)*d,c+=d;n[a+r*B]=o/c}for(let r=0;r<B;r++)for(let a=0;a<B;a++){let o=(a+r*B)*4,c=n[(a+1)%B+r*B]-n[(a+B-1)%B+r*B],h=n[a+(r+1)%B*B]-n[a+(r+B-1)%B*B];U[o]=128+c*900,U[o+1]=128+h*900,U[o+2]=Math.max(0,Math.min(255,(n[a+r*B]-.2)/.6*255)),U[o+3]=i(a/B,r/B)*255}let s=new yn(U,B,B);return s.wrapS=s.wrapT=FB,s.magFilter=ei,s.minFilter=Oi,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var bt=B=>new Ht(B),Hn=(B,t,e)=>new J(B,t,e).normalize(),Ph=[{tren:bt("#3f86c9"),giua:bt("#a9cfe0"),duoi:bt("#ffe2ad"),mt:bt("#fff0c4"),tia:.62,dMT:Hn(-.62,.17,-1),suong:bt("#c3d5de"),suongN:bt("#ffdca0"),mat:.0105,den:bt("#ffe0b0"),kDen:4.4,dDen:Hn(-.6,.66,.42),hT:bt("#9fc6f0"),hD:bt("#a5794e"),kH:.95,sao:0,may:bt("#fff4e2"),mayT:bt("#9fb6d4"),rim:bt("#ffd9a0"),phoi:.98,nang:bt("#fff6e6"),ha:bt("#0b1420"),xa:bt("#7f9fc0")},{tren:bt("#4a3c86"),giua:bt("#c8688f"),duoi:bt("#ffae62"),mt:bt("#ffcf87"),tia:.8,dMT:Hn(.5,.075,-1),suong:bt("#b0789d"),suongN:bt("#ffa964"),mat:.013,den:bt("#ffb070"),kDen:4.3,dDen:Hn(.66,.52,.42),hT:bt("#a57fd0"),hD:bt("#8a4a50"),kH:.95,sao:.12,may:bt("#ffc7a6"),mayT:bt("#7b5f9f"),rim:bt("#ff9f6e"),phoi:.98,nang:bt("#ffeedd"),ha:bt("#170c22"),xa:bt("#7c5a92")},{tren:bt("#071736"),giua:bt("#1c4676"),duoi:bt("#5f9cc0"),mt:bt("#dcecff"),tia:.3,dMT:Hn(-.36,.34,-1),suong:bt("#2f6088"),suongN:bt("#8fc0dd"),mat:.013,den:bt("#bcd8ff"),kDen:3.4,dDen:Hn(-.55,.7,.42),hT:bt("#5f95d2"),hD:bt("#2c3f66"),kH:1.15,sao:1,may:bt("#93b9d8"),mayT:bt("#1d3a63"),rim:bt("#9fd4ff"),phoi:1.12,nang:bt("#eaf4ff"),ha:bt("#06101f"),xa:bt("#234a72")},{tren:bt("#4c7fd0"),giua:bt("#f0b3c0"),duoi:bt("#ffe9b8"),mt:bt("#fff3cf"),tia:.75,dMT:Hn(.42,.13,-1),suong:bt("#e6c3c9"),suongN:bt("#ffe3ad"),mat:.0095,den:bt("#ffe2b8"),kDen:3.7,dDen:Hn(.72,.6,.3),hT:bt("#a9bff5"),hD:bt("#c08a86"),kH:.8,sao:.06,may:bt("#fff1e6"),mayT:bt("#c79bb8"),rim:bt("#ffdcb4"),phoi:.94,nang:bt("#fff7ea"),ha:bt("#140f20"),xa:bt("#a98fb8")}];function ex(B,t){let e=0,i=0;B<40?e=0:B<60?(e=0,i=(B-40)/20):B<94?e=1:B<112?(e=1,i=(B-94)/18):B<146?e=2:B<164?(e=2,i=(B-146)/18):e=3,i=i*i*(3-2*i);let n=Ph[e],U=Ph[Math.min(3,e+1)];for(let s in n){let r=n[s];typeof r=="number"?t[s]=r+(U[s]-r)*i:(t[s]||(t[s]=r.clone()),t[s].copy(r).lerp(U[s],i),r.isVector3&&t[s].normalize())}return t.chang=e+i,t}var fd="float bm(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(bm(i),bm(i+vec2(1,0)),f.x),mix(bm(i+vec2(0,1)),bm(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ float a=0.,w=.5; for(int i=0;i<5;i++){ a+=nh(p)*w; p=p*2.03+17.1; w*=.5; } return a; }",Bs=class{constructor(t){this.t={};let e=this.u={tren:{value:bt("#000")},giua:{value:bt("#000")},duoi:{value:bt("#000")},mt:{value:bt("#000")},may:{value:bt("#000")},mayT:{value:bt("#000")},xa:{value:bt("#000")},sao:{value:0},dMT:{value:new J},cy:{value:0},...fe};this.vom=new jt(new gi(900,48,32),new Se({side:Je,depthWrite:!1,toneMapped:!1,uniforms:e,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`varying vec3 d; uniform vec3 tren,giua,duoi,mt,may,mayT,dMT; uniform vec3 uSuong; uniform float sao,uT; ${fd}
 void main(){ vec3 n=normalize(d); float h=n.y; vec3 k=mix(duoi,giua,smoothstep(-.02,.2,h)); k=mix(k,tren,smoothstep(.14,.75,h)); k=mix(k,mix(uSuong,may,.35),smoothstep(0.,-.12,h)); float s=max(dot(n,dMT),0.); k+=mt*(pow(s,9.)*.28+pow(s,60.)*.42); float dia=smoothstep(.99905,.99935,s); k=mix(k,mt*7.,dia);
 if(sao>.01){ vec2 q=vec2(atan(n.x,-n.z),n.y)*62.; vec2 i=floor(q); float r=bm(i); vec2 f=fract(q)-.5-(vec2(bm(i+3.),bm(i+7.))-.5)*.7; float st=smoothstep(.09,.0,length(f))*step(.86,r)*(.5+.5*sin(uT*2.+r*90.)); k+=vec3(.9,.95,1.)*st*sao*smoothstep(.02,.35,h)*(.6+r*2.); vec2 g=vec2(n.x*2.2-n.y*1.3,n.y*2.+n.x); float nn=fb(g*3.); k+=vec3(.25,.36,.62)*sao*exp(-pow((g.y-.9-nn*.4)*2.6,2.))*nn*.55;
  float a=exp(-pow((h-.36-.09*sin(n.x*5.+uT*.12))*7.,2.)); float b=.5+.5*sin(n.x*42.+fb(vec2(n.x*7.,uT*.14))*9.); k+=mix(vec3(.12,.9,.62),vec3(.35,.4,1.),smoothstep(.3,.5,h))*a*(.35+.65*b)*sao*.34*step(.5,sao); }
 float hh=max(h,.012); vec2 p=n.xz/(hh+.16)*1.15; p.x+=uT*.006; float f=fb(p*1.5+vec2(0.,uT*.002)); float m=smoothstep(.47,.74,f)*smoothstep(.015,.14,h); float f2=fb(p*1.5+dMT.xz*.18+vec2(0.,uT*.002)); float ls=clamp(.55+(f-f2)*3.2,0.,1.); vec3 mc=mix(mayT,may,ls)+mt*pow(s,14.)*.7; k=mix(k,mc,m*.86); gl_FragColor=vec4(k,1.); }`})),this.vom.renderOrder=-10,this.vom.frustumCulled=!1,t.add(this.vom);let i=new Xi(1,1,200,110);i.rotateX(-Math.PI/2),i.translate(0,0,-.5),this.bien=new jt(i,new Se({toneMapped:!1,uniforms:e,transparent:!0,vertexShader:`varying vec3 w; varying float cao; varying vec3 nn; uniform float uT,cy; ${fd} float ca(vec2 p){ p+=vec2(uT*.35,0.); float a=nh(p*.028)*.55+nh(p*.066+9.)*.28+nh(p*.15+4.)*.13+nh(p*.36)*.05; a=pow(a,1.5); return a*24.; }
 void main(){ vec2 p=vec2(position.x*(260.+(-position.z)*1500.), position.z*position.z*-760.-26.); vec2 q=p+vec2(cameraPosition.x*.6,0.); float h=ca(q), e=1.6+(-p.y)*.012; cao=h/16.; nn=normalize(vec3(h-ca(q+vec2(e,0.)),e*1.0,h-ca(q+vec2(0.,e)))); w=vec3(p.x+cameraPosition.x,cy+h,p.y+max(0.,cameraPosition.z-20.)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`varying vec3 w; varying float cao; varying vec3 nn; uniform vec3 may,mayT,mt,dMT; ${uB} void main(){ vec3 n=normalize(nn); vec3 l=normalize(dMT+vec3(0.,.25,0.)); float a=dot(n,l)*.5+.5; float s=pow(max(dot(normalize(w-uCam),dMT),0.),8.); vec3 k=mix(mayT,may,smoothstep(.3,.95,a)*.75+cao*.4)+mt*s*(.25+cao*.7); float d=length(w-uCam); float f=1.-exp(-pow(d*.0028,1.5)); k=mix(k,mix(uSuong,uSuongN,.35+s*.6),f*.92); gl_FragColor=vec4(k,smoothstep(43.,65.,uCam.z-w.z)); }`})),this.bien.frustumCulled=!1,this.bien.renderOrder=-4,t.add(this.bien),this.nui=[],[[-190,38,.55,3],[-330,66,.72,11],[-560,105,.86,23]].forEach(([n,U,s,r],a)=>{let h=[],d=[],p=[];for(let l=0;l<=220;l++){let A=(l/220-.5)*1500,f=0,M=1,I=.007+a*.001;for(let Z=0;Z<5;Z++){let $=A*I+r*(Z+1)*3.1,m=Math.floor($),x=$-m,_=K=>{let v=Math.sin(K*91.7+Z*13.1+r)*43758.5;return v-Math.floor(v)},g=x*x*(3-2*x),S=_(m)*(1-g)+_(m+1)*g;f+=M*(1-Math.abs(S*2-1)),M*=.5,I*=2.05}f=Math.max(4,(f-.55)*U),h.push(A,f,0,A,-500,0),p.push(f/U,0),l<220&&d.push(l*2,l*2+1,l*2+2,l*2+2,l*2+1,l*2+3)}let u=new ce;u.setAttribute("position",new Vt(h,3)),u.setAttribute("h",new Vt(p,1)),u.setIndex(d);let k=new jt(u,new Se({toneMapped:!1,uniforms:{...e,mo:{value:s},cao:{value:U}},vertexShader:"varying vec3 w; attribute float h; varying float hh; void main(){ hh=h; w=position; vec4 q=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 w; varying float hh; uniform vec3 xa,duoi,giua,may; uniform float mo,cao; ${fd} void main(){ float r=fb(vec2(w.x*.035+w.y*.03,w.y*.05)); float r2=fb(vec2(w.x*.035+w.y*.03+.25,w.y*.05+.1)); float s=clamp(.5+(r-r2)*3.,0.,1.); vec3 k=xa*(.62+.5*s); float t=smoothstep(cao*.52,cao*.72,w.y+(r-.5)*cao*.5); k=mix(k,mix(xa*1.15,may,.35+.6*s),t*.9); k=mix(k,mix(giua,duoi,.55),mo*.72+(1.-smoothstep(-20.,cao*.45,w.y))*.28); gl_FragColor=vec4(k,1.); }`}));k.position.set(0,0,n),k.frustumCulled=!1,k.renderOrder=-6-a,t.add(k),this.nui.push([k,n])})}mot(t,e,i){let n=ex(e,this.t),U=this.u;for(let r of["tren","giua","duoi","mt","may","mayT","xa"])U[r].value.copy(n[r]);U.sao.value=n.sao,U.dMT.value.copy(n.dMT),fe.uNangTroi.value.copy(n.dMT),fe.uSuong.value.copy(n.suong),fe.uSuongN.value.copy(n.suongN),fe.uMat.value=n.mat,fe.uRim.value.copy(n.rim);let s=t.position.y-17-Math.min(26,e*.17);U.cy.value=s;for(let[r,a]of this.nui)r.position.y=s+8+a/-560*6-e*.12,r.position.x=t.position.x*.9;return n}};var wh=B=>()=>(B=B*16807%2147483647)/2147483647;async function Yh(B){return new Response(new Blob([B]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}function ix(B){return ke(new pe({roughness:.92,metalness:0}),{ten:"da",rim:.75,u:{van:{value:B}},vDau:"attribute vec2 aDa; attribute vec4 aVl; attribute vec2 aVk; varying float vAo,vDo,vLoi,vPhong; varying vec4 vVl; varying vec3 vNg; uniform vec4 uDau[6]; uniform float uRung;",vThan:`vAo=aDa.x; vVl=aVl; vDo=aVk.x; vLoi=aVk.y; vNg=normal;
 vPhong=0.; vec3 pw=(modelMatrix*vec4(position,1.)).xyz; for(int i=0;i<6;i++){ vec4 d=uDau[i]; if(d.z<=0.) continue; float r=length(vec3(pw.xy-d.xy,pw.z*.7)); float k=exp(-r*r*1.1)*d.z; vPhong=max(vPhong,k); } float mach=vDo*(.5+.5*sin(uT*3.2)); transformed+=normal*(vPhong*(.2+.07*sin(uT*46.)*smoothstep(.45,1.,vPhong))+mach*.06);`,fDau:`varying float vAo,vDo,vLoi,vPhong; varying vec4 vVl; varying vec3 vNg; uniform sampler2D van; uniform float uTuyet; vec4 g_a,g_b,g_c,g_vl; vec3 g_n; float g_tuyet,g_co;
 vec4 ba(sampler2D t, vec3 p, vec3 n, float s){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; return texture2D(t,p.zy*s)*w.x+texture2D(t,p.xz*s)*w.y+texture2D(t,p.xy*s)*w.z; }`,fMau:`vec3 n0=normalize(vNg); g_a=ba(van,vTG,n0,.075); g_b=ba(van,vTG+3.,n0,.31); g_c=ba(van,mat3(.80,.60,0.,-.60,.80,0.,.28,.0,.96)*(vTG+vec3(g_b.b,g_b.r,g_b.g)*.55),n0,.83); g_n=vec3(g_b.rg-.5,0.)*1.1+vec3(g_a.rg-.5,0.)*.8; float y=vTG.y; g_vl=smoothstep(.34,.66,vVl+(vec4(g_b.b,g_b.r,g_b.g,g_b.b)-.5)*.55); g_n+=vec3(g_c.rg-.5,0.)*1.15*(1.-max(max(g_vl.y*.7,g_vl.z),max(vDo,vLoi)));
 float lop=texture2D(van,vec2(vTG.x*.006+vTG.z*.01,y*.055+g_a.b*.09)).b; vec3 d1=vec3(.62,.37,.19),d2=vec3(.47,.26,.135),d3=vec3(.78,.53,.31); vec3 da=mix(d2,d1,smoothstep(.3,.62,lop)); da=mix(da,d3,smoothstep(.62,.86,lop)*.8); da*=.72+.55*g_a.b; da*=.88+.24*g_b.b; da*=.93+.14*g_c.b; da*=.9+.2*g_c.a; da*=1.+clamp((g_c.g-g_c.r)*.55,-.16,.16); float toa=smoothstep(35.,75.,y); da=mix(da,da*vec3(.95,.76,.78),toa); da=mix(da,mix(vec3(dot(da,vec3(.33))),da,.5)*vec3(.78,.9,1.12),smoothstep(94.,116.,y)*(1.-smoothstep(150.,170.,y)*.6));
 vec3 den=mix(vec3(.045,.05,.068),vec3(.105,.115,.15),g_a.b)*(.75+.5*g_b.b); den=mix(den,vec3(.15,.13,.24),.22*smoothstep(.5,.9,lop)); vec3 bang=mix(vec3(.36,.66,.83),vec3(.75,.92,.98),smoothstep(.25,.8,g_a.b*.6+g_b.b*.4));
 float vach=texture2D(van,vec2(vTG.x*.32+vTG.z*.2,y*.012)).b; vec3 men=mix(vec3(.84,.80,.71),vec3(.91,.89,.84),smoothstep(.3,.7,vach)); men=mix(men,vec3(.86,.68,.36),smoothstep(.66,.95,g_a.b)*.3); men=mix(men,vec3(.8,.62,.35),(1.-smoothstep(156.,164.,y))*.5); vec3 sau=mix(vec3(.10,.045,.022),vec3(.34,.17,.06),smoothstep(.3,.75,g_b.b*.35+g_a.b*.25+texture2D(van,vTG.xy*.021+.3).b*.4));
 vec3 kc=da; kc=mix(kc,den,g_vl.x); kc=mix(kc,bang,g_vl.y); kc=mix(kc,men,g_vl.z); kc=mix(kc,sau,g_vl.w); vec3 thit=mix(vec3(.62,.12,.11),vec3(.86,.29,.25),g_a.b); kc=mix(kc,thit,max(vDo,vLoi));
 float mem=1.-max(max(g_vl.x,g_vl.y),max(max(g_vl.z,g_vl.w),max(vDo,vLoi))); g_co=smoothstep(.52,.8,n0.y+(g_b.b-.5)*.5)*mem*(1.-smoothstep(92.,106.,y)); vec3 co=mix(vec3(.13,.24,.045),vec3(.36,.47,.10),g_b.b); co=mix(co,co*vec3(1.05,.82,.6),toa*.7); kc=mix(kc,co,g_co); float reu=smoothstep(.55,.8,g_a.b)*smoothstep(-.2,.6,n0.y)*mem*(1.-smoothstep(90.,110.,y)); kc=mix(kc,vec3(.23,.29,.09),reu*.55);
 g_tuyet=smoothstep(.36,.62,n0.y+(g_b.b-.5)*.45)*(1.-max(g_vl.z,max(g_vl.w,max(vDo,vLoi))))*smoothstep(98.,110.,y)*(1.-smoothstep(150.,158.,y))*smoothstep(.3,.6,vAo); kc=mix(kc,vec3(.86,.93,1.),g_tuyet);
 kc*=1.-.4*smoothstep(-1.5,-3.1,vTG.z)*smoothstep(.15,.7,n0.z)*(1.-max(g_vl.z,g_vl.w)); float ps=smoothstep(.02,.75,vPhong+(g_b.b-.5)*.25*step(.02,vPhong)); kc=mix(kc,mix(vec3(.75,.16,.12),vec3(.95,.09,.07),ps),ps*.9); float kh=mix(.42,1.,smoothstep(.2,.95,vAo)); kc*=mix(vec3(kh)*mix(vec3(1.05,.8,.72),vec3(1.),kh),vec3(1.),.12); diffuseColor.rgb=kc;`,fNham:"roughnessFactor=mix(.92,.34+g_b.b*.3,g_vl.x); roughnessFactor=mix(roughnessFactor,.14+g_b.b*.2,g_vl.y); roughnessFactor=mix(roughnessFactor,.2+g_a.b*.22,g_vl.z); roughnessFactor=mix(roughnessFactor,.32,g_vl.w); roughnessFactor=mix(roughnessFactor,.3,max(vDo,vLoi)); roughnessFactor=mix(roughnessFactor,.75,g_tuyet); roughnessFactor=mix(roughnessFactor,.45,smoothstep(.1,.8,vPhong));",fPhap:"float pm=mix(1.,.35,max(g_vl.z,g_tuyet)); normal=normalize(normal+(viewMatrix*vec4(g_n.x,g_n.y,g_n.x*.6,0.)).xyz*pm);",fSang:"totalEmissiveRadiance+=vec3(1.,.12,.05)*pow(max(vPhong,0.),1.6)*(.75+.35*sin(uT*30.))*1.25; totalEmissiveRadiance+=vec3(.8,.1,.06)*vDo*(.12+.14*(.5+.5*sin(uT*3.2))); totalEmissiveRadiance+=g_vl.y*vec3(.05,.2,.32)*.55*(1.-g_tuyet); totalEmissiveRadiance+=g_vl.z*vec3(.05,.035,.03); totalEmissiveRadiance+=g_vl.w*vec3(.35,.13,.02)*smoothstep(.7,.95,g_b.b)*.5;",fCuoi:"outgoingLight*=mix(.5,1.,smoothstep(.0,.75,vAo));"})}var Ia=class{constructor(t,e,i,n){this.canh=t,this.man=n;let U=new DataView(e),s=8,r=U.getUint32(0,!0),a=U.getFloat32(4,!0);this.vl=ix(i),this.manh=[];let o=[];for(let c=0;c<r;c++){let h=U.getFloat32(s,!0),d=U.getFloat32(s+4,!0),p=U.getFloat32(s+8,!0),u=U.getUint32(s+12,!0),k=U.getUint32(s+16,!0);s+=20;let l=new UB(new Uint16Array(e,s,u*6),6),A=new UB(new Int8Array(e,s,u*12),12),f=new UB(new Uint8Array(e,s,u*12),12),M=new Float32Array(u*3),I=new Int8Array(u*4),Z=new Float32Array(u*2),$=new Float32Array(u);for(let g=0;g<u;g++){M[g*3]=(l.array[g*6]/800-2)*a,M[g*3+1]=(l.array[g*6+1]/800-2)*a,M[g*3+2]=(l.array[g*6+2]/800-2)*a,I[g*4]=A.array[g*12+8],I[g*4+1]=A.array[g*12+9],I[g*4+2]=A.array[g*12+10],Z[g*2]=f.array[g*12+6]/255,Z[g*2+1]=f.array[g*12+7],$[g]=f.array[g*12+11];let S=I[g*4+1]/127,K=Z[g*2+1];S>.8&&K===Xt&&$[g]===0&&o.push([M[g*3]+h,M[g*3+1]+d,M[g*3+2]+p,Z[g*2]])}s+=u*12;let m=new Uint16Array(e.slice(s,s+k*2));s+=k*2,s+=(4-k*2%4)%4;let x=new ce;x.setAttribute("position",new te(M,3)),x.setAttribute("normal",new te(I,4,!0)),x.setAttribute("aDa",new te(Z,2));{let g=new Float32Array(u*6),S=new Uint16Array(u);for(let N=0;N<u;N++){let E=Z[N*2+1],L=E===xi?0:E===He?1:E===Ki?2:E===ti?3:E===wi?4:-1;L>=0&&(g[N*6+L]=1),$[N]===1&&(g[N*6+5]=1)}for(let N=0;N<k;N+=3)S[m[N]]+=2,S[m[N+1]]+=2,S[m[N+2]]+=2;for(let N=0;N<2;N++){let E=new Float32Array(u*6);for(let L=0;L<k;L+=3){let F=m[L]*6,H=m[L+1]*6,w=m[L+2]*6;for(let Ut=0;Ut<6;Ut++){let gt=g[F+Ut],V=g[H+Ut],j=g[w+Ut];E[F+Ut]+=V+j,E[H+Ut]+=gt+j,E[w+Ut]+=gt+V}}for(let L=0;L<u;L++)for(let F=0;F<6;F++)E[L*6+F]=g[L*6+F]*.35+(S[L]?E[L*6+F]/S[L]:g[L*6+F])*.65;g=E}let K=new Float32Array(u*4),v=new Float32Array(u*4);for(let N=0;N<u;N++)v[N*4]=I[N*4]/127,v[N*4+1]=I[N*4+1]/127,v[N*4+2]=I[N*4+2]/127,v[N*4+3]=Z[N*2];for(let N=0;N<k;N+=3){let E=m[N]*4,L=m[N+1]*4,F=m[N+2]*4;for(let H=0;H<4;H++)K[E+H]+=v[L+H]+v[F+H],K[L+H]+=v[E+H]+v[F+H],K[F+H]+=v[E+H]+v[L+H]}for(let N=0;N<u;N++){let E=N*4,L=Math.hypot(K[E],K[E+1],K[E+2])||1,F=(v[E]*K[E]+v[E+1]*K[E+1]+v[E+2]*K[E+2])/L,H=S[N]?K[E+3]/S[N]:v[E+3];if(F<.45)for(let w=0;w<3;w++)I[E+w]=K[E+w]/L*127;Math.abs(H-v[E+3])>.22&&(Z[N*2]=H)}let q=new Uint8Array(u*4),z=new Uint8Array(u*2);for(let N=0;N<u;N++){for(let E=0;E<4;E++)q[N*4+E]=g[N*6+E]*255;z[N*2]=g[N*6+4]*255,z[N*2+1]=g[N*6+5]*255}x.setAttribute("aVl",new te(q,4,!0)),x.setAttribute("aVk",new te(z,2,!0))}x.setIndex(new te(m,1)),x.computeBoundingSphere(),x.computeBoundingBox();let _=new jt(x,this.vl);_.position.set(h,d,p),_.castShadow=_.receiveShadow=!0,_.matrixAutoUpdate=!1,_.updateMatrix(),t.add(_),this.manh.push(_)}this.trong(o,i)}trong(t,e){let i=wh(77),n=this.man.dh,s=(($,m,x)=>{let _=[],g=[],S=[];for(let v=0;v<$;v++){let q=i()*6.28,z=i()*.17,N=Math.cos(q)*z,E=Math.sin(q)*z,L=i()*6.28,F=m*(.55+i()*.6),H=.35+i()*.5,w=Math.cos(L),Ut=Math.sin(L),gt=x*(.7+i()*.5),V=N,j=0,it=E,rt=gt;for(let Bt=1;Bt<=3;Bt++){let xt=Bt/3,Lt=N+w*H*F*xt*xt*.7,ft=E+Ut*H*F*xt*xt*.7,yt=F*xt*(1-H*.22*xt),vt=gt*(1-xt*xt);_.push(V-Ut*rt,j,it+w*rt,V+Ut*rt,j,it-w*rt,Lt-Ut*vt,yt,ft+w*vt,Lt-Ut*vt,yt,ft+w*vt,V+Ut*rt,j,it-w*rt,Lt+Ut*vt,yt,ft-w*vt);let qt=(Bt-1)/3;S.push(qt,qt,xt,xt,qt,xt);for(let Be=0;Be<6;Be++)g.push(w*.35,1,Ut*.35+.35);V=Lt,j=yt,it=ft,rt=vt}}let K=new ce;return K.setAttribute("position",new Vt(_,3)),K.setAttribute("normal",new Vt(g,3)),K.setAttribute("aT",new Vt(S,1)),K})(9,.5,.022),r=ke(new pe({side:Ee,roughness:.75}),{ten:"co",rim:.5,vDau:"attribute float aT; varying float vCao; varying vec3 vGoc; uniform vec3 uNguoi;",vTG:"vCao=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGoc=g0; float gi=sin(uT*1.7+g0.x*.5+g0.z*.4)*.5+sin(uT*3.9+g0.x*1.3)*.25; tgw.x+=(gi*.16*uGio+.05)*aT*aT; vec3 dn=g0-uNguoi; float dd=length(dn); if(dd<1.1) tgw.xyz+=normalize(dn+vec3(.001))*vec3(1.,.0,1.)*(1.1-dd)*.45*aT-vec3(0.,(1.1-dd)*.22*aT,0.);",fDau:"varying float vCao; varying vec3 vGoc; uniform sampler2D van;",u:{van:{value:e}},fMau:"float q=texture2D(van,vGoc.xz*.09+vGoc.y*.03).b; vec3 k1=mix(vec3(.06,.13,.02),vec3(.12,.17,.03),q), k2=mix(vec3(.30,.47,.09),vec3(.58,.60,.16),q); vec3 kk=mix(k1,k2,vCao); kk=mix(kk,kk*vec3(1.12,.78,.55),smoothstep(35.,75.,vGoc.y)*.75); kk=mix(kk,vec3(.72,.83,.9)*(.45+.55*vCao),smoothstep(96.,106.,vGoc.y)); diffuseColor.rgb=kk;",fCuoi:"outgoingLight*=mix(.55,1.,vCao);"}),a=new Dt,o=new ri,c=new mi,h=new J,d=new J,p=new Map;this.dai=[];let u=[];for(let[$,m,x,_]of t){if(m>104||_<.25)continue;let g=i();if((g<.0045&&x<-1.8&&x>-8.5&&m<100||g<.002&&x<-2.2&&m>=100)&&u.push([$,m,x]),x<-7.5||i()>(x>-2?.5:.3))continue;let S=Math.floor(m/12);p.has(S)||p.set(S,[]),p.get(S).push([$,m,x])}for(let[$,m]of p){let x=new xn(s,r,m.length);m.forEach(([_,g,S],K)=>{d.set(_+(i()-.5)*.25,g-.05,S+(i()-.5)*.25),o.setFromEuler(c.set(0,i()*6.28,0));let v=(.5+i()*.75)*(S>.3?.62:1);h.set(v,v*(.8+i()*.5),v),x.setMatrixAt(K,a.compose(d,o,h))}),x.receiveShadow=!0,x.computeBoundingSphere(),x.userData.tong=m.length,this.canh.add(x),this.dai.push([x,$*12])}let k=$=>{let m=wh($),x=[],_=[],g=[],S=(N,E,L,F,H,w,Ut,gt,V)=>{x.push(...N,...E,...L),g.push(...F,...H,...w);for(let j=0;j<3;j++)_.push(Ut,gt,V)},K=[.16,.085,.045],v=(m()-.5)*.3;for(let N=0;N<7;N++){let E=N/7*6.283,L=(N+1)/7*6.283,F=.09;S([Math.cos(E)*F,-.3,Math.sin(E)*F],[v,3.6,0],[Math.cos(L)*F,-.3,Math.sin(L)*F],K,K,K,Math.cos(E+.4),.2,Math.sin(E+.4))}let q=8;for(let N=0;N<q;N++){let E=N/(q-1),L=.75+E*2.75,F=(1.25*(1-E)+.16)*(.9+m()*.25),H=11-Math.floor(E*4),w=v*L/3.6;for(let Ut=0;Ut<H;Ut++){let gt=(Ut+m()*.5)/H*6.283+N,V=F*(.8+m()*.35),j=.34*(1-E*.5)+.05,it=Math.cos(gt),rt=Math.sin(gt),Bt=[w,L+.16,0],xt=[w+it*V*.55-rt*j,L-V*.1-.03,rt*V*.55+it*j],Lt=[w+it*V*.55+rt*j,L-V*.1-.03,rt*V*.55-it*j],ft=[w+it*V,L-V*.34-.1,rt*V],yt=[w+it*V*.6,L-V*.02+.05,rt*V*.6],vt=[.05,.12,.06],qt=[.09,.2,.08],Be=[.2,.34,.11],Gt=[it*.6,.75,rt*.6];S(Bt,xt,yt,vt,qt,qt,Gt[0]-rt*.35,Gt[1],Gt[2]+it*.35),S(Bt,yt,Lt,vt,qt,qt,Gt[0]+rt*.35,Gt[1],Gt[2]-it*.35),S(xt,ft,yt,qt,Be,qt,Gt[0]-rt*.35,Gt[1],Gt[2]+it*.35),S(yt,ft,Lt,qt,Be,qt,Gt[0]+rt*.35,Gt[1],Gt[2]-it*.35)}}let z=new ce;return z.setAttribute("position",new Vt(x,3)),z.setAttribute("normal",new Vt(_,3)),z.setAttribute("color",new Vt(g,3)),z},l=ke(new pe({vertexColors:!0,side:Ee,roughness:.85}),{ten:"thong",rim:.45,vDau:"varying float vNy; varying float vGy;",vTG:"vNy=normal.y; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGy=g0.y; float gi=sin(uT*1.1+g0.x*.3)*.6+sin(uT*2.7+g0.x+position.y)*.3; tgw.x+=gi*.022*uGio*position.y*position.y;",fDau:"varying float vNy; varying float vGy;",fMau:"diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.5,.85,.6),smoothstep(35.,75.,vGy)*.6); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.92,1.),smoothstep(96.,108.,vGy)*smoothstep(.55,.8,vNy)*step(.1,diffuseColor.g)*.85);"}),A=[];for(let $ of u)A.every(m=>Math.hypot(m[0]-$[0],m[1]-$[1],m[2]-$[2])>1.7)&&n.d($[0],$[1]+2.6)>.6&&A.push($);this.thong=[],[3,8,19].forEach(($,m)=>{let x=A.filter((g,S)=>S%3===m),_=new xn(k($),l,x.length);x.forEach(([g,S,K],v)=>{d.set(g,S-.1,K),o.setFromEuler(c.set((i()-.5)*.12,i()*6.28,(i()-.5)*.14));let q=.55+i()*.85;h.set(q*(.9+i()*.3),q*(.9+i()*.4),q),_.setMatrixAt(v,a.compose(d,o,h))}),_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,this.canh.add(_),this.thong.push(_)});let f=()=>{let $=[],m=[],x=[];for(let g=0;g<7;g++){let S=(i()-.5)*.5,K=(i()-.5)*.4,v=.7+i()*1.3,q=.03+i()*.03,z=i()*6.28,N=S,E=K;for(let L=0;L<4;L++){let F=L/4,H=(L+1)/4,w=S+Math.sin(z+H*3)*.06,Ut=K+Math.cos(z+H*3)*.05,gt=q*(1-F*.7),V=q*(1-H*.85);$.push(N-gt,-v*F,E,N+gt,-v*F,E,w-V,-v*H,Ut,w-V,-v*H,Ut,N+gt,-v*F,E,w+V,-v*H,Ut),x.push(F*v,F*v,H*v,H*v,F*v,H*v);for(let j=0;j<6;j++)m.push(.2,.25,1);N=w,E=Ut}}let _=new ce;return _.setAttribute("position",new Vt($,3)),_.setAttribute("normal",new Vt(m,3)),_.setAttribute("aT",new Vt(x,1)),_},M=[];for(let $ of this.man.khoi){if($.m!==Xt&&$.m!==xi||$.loi)continue;let[m,x,_,g]=$.hop;if(x<12||x>100||_-m>30)continue;let S=x>40?5:2;for(let K=m;K<_;K+=1/S){let v=K+i()*.3,q=x-1.5,z=0;for(;n.d(v,q)>.03&&z++<60&&q<g;)q+=.08;q<g&&n.d(v,q+.5)<0&&M.push([v,q+.12,(i()-.75)*2.4])}}let I=ke(new pe({side:Ee,roughness:.9}),{ten:"reu",rim:.5,vDau:"attribute float aT; varying float vC; varying float vGy;",vTG:"vC=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGy=g0.y; tgw.x+=(sin(uT*1.3+g0.x)*.5+sin(uT*2.9+g0.x*2.)*.25)*.09*uGio*aT*aT;",fDau:"varying float vC; varying float vGy;",fMau:"diffuseColor.rgb=mix(vec3(.10,.15,.03),vec3(.36,.42,.12),clamp(vC*.7,0.,1.)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.2,.85,.6),smoothstep(35.,75.,vGy)*.6);"}),Z=this.reu=new xn(f(),I,M.length);M.forEach(([$,m,x],_)=>{d.set($,m,x),o.setFromEuler(c.set(0,i()*6.28,0));let g=.5+i()*.9;h.set(g,g,g),Z.setMatrixAt(_,a.compose(d,o,h))}),Z.frustumCulled=!1,Z.receiveShadow=!0,this.canh.add(Z),this.dem={co:t.length,thong:A.length,reu:M.length}}mot(t,e){for(let[i,n]of this.dai)i.visible=Math.abs(n+6-t)<24,i.count=Math.floor(i.userData.tong*e);for(let i of this.manh)i.visible=Math.abs(i.position.y+8-t)<34}};var Qh=self.__B["nui-bin.bin"];var{sin:BU,cos:Dh,min:kd,max:mB,hypot:Bx,exp:Ux,PI:xd}=Math,ga=class B{static async tao(t,e){let i=new B;return await i.dung(t,e),i}async dung(t,e){this.man=t;let i=this.r=new ua({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1});i.shadowMap.enabled=!0,i.shadowMap.type=dB,i.toneMapping=Ei,i.outputColorSpace=BB,i.info.autoReset=!1;let n=this.S=new Nn;this.cam=new pi(40,1,.5,2400),this.van=Vh(256),this.troi=new Bs(n),this.den=new LU(16777215,3),this.den.castShadow=!0,this.datBong(2048),n.add(this.den,this.den.target),this.vom=new jU(16777215,8947848,1),n.add(this.vom),this.nui=new Ia(n,await Yh(Qh),this.van,t),this.hk=new xa(i),this.vt={vt:new Nt,k:0},this.c={x:t.dau[0],y:t.dau[1],z:19,lx:0,ly:0,rung:0,nx:0,ny:0,lac:0,xa:1},this.dongBo=[],this.net=1,this.muc=1,this.lamMoiTruong()}datBong(t){let e=this.den.shadow;e.mapSize.set(t,t),e.map?.dispose(),e.map=null;let i=e.camera;i.left=-24,i.right=24,i.top=20,i.bottom=-20,i.near=1,i.far=120,e.bias=-6e-4,e.normalBias=.06,e.radius=3,i.updateProjectionMatrix()}lamMoiTruong(){let t=new iU(this.r);this.mt=[20,75,130,190].map(e=>{let i=new Nn,n=new Bs(i);n.bien.visible=!1,n.nui.forEach(s=>s[0].visible=!1),n.mot({position:new J(0,e,0)},e,0);let U=new jt(new gi(500,24,12,0,6.3,xd/2,xd/2),new en({color:n.t.suong.clone().lerp(n.t.hD,.4),side:Je}));return U.position.y=-4,i.add(U),t.fromScene(i,.02,.5,1200).texture}),t.dispose()}co(t,e,i){this.w=t,this.h=e,this.r.setPixelRatio(1);let n=mB(2,Math.round(t*i)),U=mB(2,Math.round(e*i));this.r.setSize(n,U,!1),this.hk.co(n,U),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.tl=i}khoangCach(){let t=this.w/this.h;return(t>1.2?13.6:mB(13.6,11.5/t))/2/Math.tan(this.cam.fov*xd/360)}may(t,e,i){let n=this.c,U=k=>1-Ux(-e*k),s=t.x+mB(-2.6,kd(2.6,t.vx*.16))+(i.nhinMay?.[0]||0)*1.5,r=t.y+1.1+mB(-3.4,kd(1.6,t.vy*.11))+(i.nhinMay?.[1]||0)*1.5;i.toi&&(s=i.toi[0],r=i.toi[1]);let a=i.nhanh||1;n.x+=(s-n.x)*U(4.2*a),n.y+=(r-n.y)*U((t.vy<-12?7:4.2)*a);let o=i.xa||1;n.xa+=(o-n.xa)*U(1.8),n.rung=mB(0,n.rung-e*2.4);let c=this.khoangCach()*n.xa,h=n.rung*n.rung*.5,d=fe.uT.value;n.lac+=((i.lac??BU(t.y*.05)*.16)-n.lac)*U(.8);let p=(BU(d*47)+BU(d*31.3))*h*.4,u=(Dh(d*53)+BU(d*37.1))*h*.4;if(this.cam.position.set(n.x+BU(n.lac)*c+p,n.y+(i.cao??1.7)+u,Dh(n.lac)*c),this.cam.lookAt(n.x+p*.6,n.y+u*.6,0),this.cam.rotateZ(BU(d*.23)*.004+p*.012),i.dat){let[k,l,A]=i.dat.p,[f,M,I]=i.dat.n,Z=this.khoangCach()*.05;this.cam.position.set(k+p*Z,l+u*Z,A),this.cam.lookAt(f+p*Z,M+u*Z,I),n.x=k,n.y=l}this.cam.updateMatrixWorld(),fe.uCam.value.copy(this.cam.position)}mot(t,e,i={}){fe.uT.value+=e,this.may(t,e,i);let n=this.c.y,U=this.troi.mot(this.cam,n,e);fe.uMat.value*=i.suong??1,this.hk.cuoi.uniforms.moXa.value=i.moXa??1,fe.uNguoi.value.set(t.x,t.y-.4,0),this.den.color.copy(U.den),this.den.intensity=U.kDen,this.den.target.position.set(this.c.x,this.c.y,-2),this.den.position.copy(this.den.target.position).addScaledVector(U.dDen,60),this.vom.color.copy(U.hT),this.vom.groundColor.copy(U.hD),this.vom.intensity=U.kH;let s=kd(3,Math.round(U.chang));this.S.environment=this.mt[s],this.S.environmentIntensity=.55;let r=this.hk.cuoi.uniforms;r.phoi.value=U.phoi,r.nang.value.copy(U.nang),r.ha.value.copy(U.ha),r.toi.value=i.den||0,r.tia2.value.copy(U.mt);let a=this._v=this._v||new J;a.copy(U.dMT).multiplyScalar(800).add(this.cam.position).project(this.cam),this.vt.vt.set(a.x*.5+.5,a.y*.5+.5),this.vt.k=a.z<1?U.tia*mB(0,1.5-Bx(a.x,a.y)*.55):0,this.an||this.nui.mot(n,this.net);for(let o of this.dongBo)o(t,e,i);this.r.info.reset(),this.hk.ve(this.S,this.cam,this.vt)}};var tA=self.__B["cu-bin.bin"];var oi={V:12931,F:37839,ten:["hong","lung1","lung2","co","dau","tay1T","tay2T","banT","duiT","cangT","chanT","tay1P","tay2P","banP","duiP","cangP","chanP","ta0","ta1","ta2","ta3"],cha:[-1,0,1,2,3,2,5,6,0,8,9,2,11,12,0,14,15,0,0,0,0],J:[[.0058,.8942,-.0545],[.0058,1.1281,-.0237],[.0058,1.3251,.0021],[.0058,1.5098,.0264],[.0058,1.5552,.06],[.1852,1.3954,-.0572],[.3772,1.1346,-.1036],[.5519,.8708,.0115],[.0986,.8342,-.0466],[.1238,.5033,.0095],[.1395,.1678,-.0699],[-.1705,1.3954,-.0758],[-.372,1.1346,-.1762],[-.5577,.8876,-.1051],[-.0871,.8342,-.0624],[-.1186,.5033,-.0154],[-.139,.1678,-.0932],[.13,.8942,.09],[-.13,.8942,.09],[.13,.8942,-.1],[-.13,.8942,-.1]],D:[[.0058,1.1281,-.0237],[.0058,1.3251,.0021],[.0058,1.5098,.0264],[.0058,1.5552,.06],[.0058,1.9063,.1263],[.3772,1.1346,-.1036],[.5519,.8708,.0115],[.7282,.7442,.0886],[.1238,.5033,.0095],[.1395,.1678,-.0699],[.2324,.03,.1301],[-.372,1.1346,-.1762],[-.5577,.8876,-.1051],[-.7135,.729,-.0747],[-.1186,.5033,-.0154],[-.139,.1678,-.0932],[-.2319,.03,.1068],[.13,.3942,.09],[-.13,.3942,.09],[.13,.3942,-.1],[-.13,.3942,-.1]]};var eA=self.__B["cu-jpg.jpg"];var iA=self.__B["dau-bin.bin"];var nA=self.__B["dau-jpg.jpg"];var{sin:we,cos:Xn,min:Ra,max:$n,abs:$a,PI:Vi,exp:BA,atan2:UA,hypot:Id,acos:o8,sign:d8}=Math,bn=(B=0,t=0,e=0)=>new J(B,t,e),sA=()=>new ri,sn=(B,t,e)=>B<t?t:B>e?e:B;function ss(B){let t=new DataView(B.buffer,B.byteOffset,B.byteLength),e=t.getUint32(0,!0),i=t.getUint32(4,!0),n=new Float32Array(B.slice(8,8+e*32).buffer),U=new Uint32Array(B.slice(8+e*32,8+e*32+i*4).buffer),s=new ce;return s.setAttribute("position",new te(n.subarray(0,e*3),3)),s.setAttribute("normal",new te(n.subarray(e*3,e*6),3)),s.setAttribute("uv",new te(n.subarray(e*6),2)),s.setIndex(new te(U,1)),s}function UU(B){let t=new FU().load(B);return t.colorSpace=li,t.flipY=!1,t.anisotropy=8,t}var Us=class{constructor(t=200,e=.6){this.p=bn(),this.v=bn(),this.k=t,this.d=e,this.moi=!0}mot(t,e,i=this.k,n=this.d){if(this.moi)return this.p.copy(t),this.moi=!1,this.p;let U=$n(1,Math.ceil(e*120)),s=e/U,r=2*n*Math.sqrt(i);for(let a=0;a<U;a++)this.v.x+=((t.x-this.p.x)*i-this.v.x*r)*s,this.v.y+=((t.y-this.p.y)*i-this.v.y*r)*s,this.v.z+=((t.z-this.p.z)*i-this.v.z*r)*s,this.p.addScaledVector(this.v,s);return this.p}},ba=class{constructor(t){let e=tA,i=oi.V,n=oi.F,U=new Float32Array(e.slice(0,i*32).buffer),s=new ce;s.setAttribute("position",new te(U.subarray(0,i*3),3)),s.setAttribute("normal",new te(U.subarray(i*3,i*6),3)),s.setAttribute("uv",new te(U.subarray(i*6),2));let r=i*32;s.setAttribute("skinIndex",new te(new Uint8Array(e.slice(r,r+=i*4)),4)),s.setAttribute("skinWeight",new te(new Uint8Array(e.slice(r,r+=i*4)),4,!0)),s.setIndex(new te(new Uint16Array(e.slice(r,r+n*2).buffer),1)),this.vl=ke(new pe({map:UU(eA),roughness:.78}),{ten:"cu",rim:1.1,fMau:"diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.92))*1.08;"}),this.goc=new Te,t.add(this.goc),this.J=oi.J.map(h=>bn(...h)),this.D=oi.D.map(h=>bn(...h)),this.i=Object.fromEntries(oi.ten.map((h,d)=>[h,d])),this.x=oi.ten.map(()=>new OB),oi.cha.forEach((h,d)=>{h<0?this.x[d].position.copy(this.J[d]):(this.x[d].position.copy(this.J[d]).sub(this.J[h]),this.x[h].add(this.x[d]))}),this.wq=this.x.map(sA);let a=this.luoi=new CU(s,this.vl);a.add(this.x[0]),a.bind(new qU(this.x)),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,this.goc.add(a);let o=ss(iA),c=this.dau=new jt(o,ke(new pe({map:UU(nA),roughness:.62}),{ten:"dau",rim:.9,u:{gap:this.gap={value:0}},vDau:"varying vec3 vH; uniform float gap;",vThan:"vH=position; { float ca=smoothstep(.19,.05,position.y)*(1.-smoothstep(.02,.08,position.z)), a=gap*ca, cg=cos(a), sg=sin(a); vec2 q=transformed.yz-vec2(.185,-.05); transformed.yz=vec2(q.x*cg+q.y*sg,-q.x*sg+q.y*cg)+vec2(.185,-.05); }",fDau:"varying vec3 vH;",fMau:"float da=smoothstep(1.35,1.9,diffuseColor.r/max(diffuseColor.b,.001)); vec3 mau=vec3(.60,.32,.19)*(.8+.6*smoothstep(.0,.5,dot(diffuseColor.rgb,vec3(.5,.35,.15)))); diffuseColor.rgb=mix(diffuseColor.rgb,mau,da*.85*smoothstep(.10,-.06,vH.z)); diffuseColor.rgb*=1.12; vec2 mt=vec2(abs(vH.x-.001)-.078,vH.y-.287); float mr=length(mt); if(vH.z>.03){ diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.075,.02),smoothstep(.0205,.0185,mr)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.008),smoothstep(.0115,.0095,mr)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.4),smoothstep(.0055,.0040,length(vec2(vH.x-(vH.x>0.?.078:-.078)+.007,mt.y-.007)))); }"}));c.castShadow=c.receiveShadow=!0,this.x[this.i.dau].add(c),this.ganDau(c),this.xoay=1,this.ng=0,this.treo=0,this.lon=0,this.lonV=0,this.buocChan=0,this.lx={};for(let h of"TP")this.lx["tay"+h]=new Us,this.lx["chan"+h]=new Us;this.ta=[0,1,2,3].map(()=>new Us(90,.35)),this.nem=0,this.nhin=bn(1,0,0),this.tayThe=bn(),this.hon=0,this.nhun=0,this.nhunV=0,this._=Array.from({length:14},()=>bn()),this._q=Array.from({length:6},sA),this.dt0=0}ganDau(t){let e=this.hopDau=new _i().setFromBufferAttribute(t.geometry.attributes.position),i=.52/(e.max.y-e.min.y);t.scale.setScalar(i),t.position.set(0,-.175,.055);let n=ke(new pe({color:14673646,metalness:1,roughness:.16}),{ten:"guong",rim:1}),U=ke(new pe({color:2827040,roughness:.8}),{ten:"day",rim:.6}),s=new jt(new aB(1,.055,8,48),U);s.rotation.x=Vi/2-.1,s.scale.set(.142,.178,.2),s.position.set(0,.425,-.03);let r=new Te,a=[[.012,-.002],[.03,.002],[.05,.012],[.066,.026],[.07,.025],[.068,.018],[.05,.002],[.012,-.01]].map(h=>new Nt(...h)),o=new jt(new rB(a,36),n),c=new jt(new yU(.013,16),new en({color:1182730}));o.rotation.x=Vi/2,c.position.z=.001,r.add(o,c),r.position.set(0,.455,.15),r.rotation.x=-.35;for(let h of[s,o])h.castShadow=!0;t.add(s,r)}dat(t,e,i){let n=this.wq[t],U=this._[12].copy(this.D[t]).sub(this.J[t]).normalize();n.setFromUnitVectors(U,this._[13].copy(e).normalize()),i&&n.multiply(i)}vt(t){let e=oi.cha[t];return e<0?this.g0:(this._w[t]||(this._w[t]=bn())).copy(this.J[t]).sub(this.J[e]).applyQuaternion(this.wq[e]).add(this.vtS[e])}chi(t,e,i,n){let U=this.vtS[t],s=this.J[e].distanceTo(this.J[t]),r=this.D[e].distanceTo(this.J[e]),a=this._[0].copy(i).sub(U),o=sn(a.length(),.08,s+r-.004);a.normalize();let c=sn((s*s+o*o-r*r)/(2*s*o),-1,1),h=Math.sqrt(1-c*c)*s,d=this._[1].copy(n).addScaledVector(a,-n.dot(a));d.lengthSq()<1e-5&&d.set(0,0,1),d.normalize();let p=this._[2].copy(U).addScaledVector(a,c*s).addScaledVector(d,h);this.dat(t,this._[3].copy(p).sub(U)),this.vtS[e].copy(this.J[e]).sub(this.J[t]).applyQuaternion(this.wq[t]).add(U),this.dat(e,this._[3].copy(U).addScaledVector(a,o).sub(this.vtS[e]))}mot(t,e,i){if(e<=0)return;let n=fe.uT.value,U=t.r,s=U.tt==="can"&&U.cang&&t.dat<=0,r=t.dat>0,a=j=>1-BA(-e*j),o=t.te>0,c=this.lx,h=this.i;this.xoay+=(t.huong-this.xoay)*a(11),this.treo+=((s?1:0)-this.treo)*a(s?14:9),this.nem=$n(0,this.nem-e*3.2);let d=0,p=U.moc,u=p.length?p[p.length-1].x:U.x,k=p.length?p[p.length-1].y:U.y;s?(d=-UA(u-t.x,k-t.y),d=sn(d,-2.5,2.5)*.88):r?d=-t.vx*.03:d=-sn(t.vx*.03,-.4,.4),o&&(d=t.huong*-1.35*Ra(1,t.te*4,(.95-t.te)*12));let l=d-this.ng;for(;l>Vi;)l-=2*Vi;for(;l<-Vi;)l+=2*Vi;if(this.ng+=l*a(o?20:11),r||s){let j=Math.round(this.lon/(2*Vi))*2*Vi;this.lon+=(j-this.lon)*a(16),this.lonV=0}else this.lon+=this.lonV*e,this.lonV*=BA(-e*.5);r&&!this.datCu&&(this.nhunV-=Ra(7,$n(0,-(this.vyCu||0))*.42)),this.datCu=r,this.vyCu=t.vy;let A=$n(1,Math.ceil(e*120));for(let j=0;j<A;j++)this.nhunV+=(-this.nhun*260-this.nhunV*17)*e/A,this.nhun+=this.nhunV*e/A;this.nhun=sn(this.nhun,-.32,.12);let f=this.goc,M=.5+this.treo*.55,I=this._q[0].setFromAxisAngle(this._[4].set(0,1,0),this.xoay*1.08*(1-this.treo*.25)),Z=this._q[1].setFromAxisAngle(this._[4].set(0,0,1),this.ng+this.lon);if(f.quaternion.copy(Z).multiply(I),f.position.set(t.x,t.y,.12).sub(this._[4].set(0,M,0).applyQuaternion(f.quaternion)),this.lon%(2*Vi)!==0&&!s){let j=this._[4].set(0,.95-M,0);f.position.add(j).sub(j.applyQuaternion(f.quaternion))}f.updateMatrixWorld();let $=(this._m=this._m||new Dt).copy(f.matrixWorld).invert(),m=(j,it)=>j.copy(it).applyMatrix4($);this.vtS=this.vtS||this.x.map(()=>bn()),this._w=this._w||[];let x=t.vx*t.ny-t.vy*t.nx,_=r?$a(x):0;this.buocChan+=(r?x*t.huong:0)*e*3.9;let g=this.buocChan,S=Ra(1,_/2.4),K=we(n*2.1)*.012,v=this.vtS;v[0].copy(this.J[0]),v[0].y+=this.nhun*.8+$a(Xn(g))*.045*S-.035*S-(r?.03:0),v[0].x+=we(g)*.015*S;let q=this._e=this._e||new mi,z=this.nem,N=r?.1+S*.12-this.nhun*1.4:s?-.12:.05;this.wq[0].setFromEuler(q.set(N*.4,we(g)*.12*S,0));for(let[j,it]of[["lung1",1],["lung2",1.7]]){let rt=h[j];v[rt].copy(this.J[rt]).sub(this.J[oi.cha[rt]]).applyQuaternion(this.wq[oi.cha[rt]]).add(v[oi.cha[rt]]),v[rt].y+=K*it,this.wq[rt].setFromEuler(q.set(N*(.5+it*.35),-we(g)*.13*S*it-z*.4*it,s?we(n*2.3)*.05:0))}let E=j=>v[j].copy(this.J[j]).sub(this.J[oi.cha[j]]).applyQuaternion(this.wq[oi.cha[j]]).add(v[oi.cha[j]]);E(h.co);let L=this._[5].set(i.nhin?.[0]??t.huong,i.nhin?.[1]??0,.35);s&&L.set(u-t.x,k-t.y,1.5),o&&L.set(we(n*9),.6,1),this.nhin.lerp(L.normalize(),a(9));let F=this._[6].copy(this.nhin).applyQuaternion(this._q[2].copy(f.quaternion).invert()),H=sn(UA(F.x,$n(.15,F.z)),-1,1),w=sn(-Math.asin(sn(F.y,-1,1)),-.75,.55);this.wq[h.co].setFromEuler(q.set(N*.5+w*.3,H*.35,0)),E(h.dau);let Ut=i.rung?we(n*60)*.06*i.rung:0;this.gap.value=w*.85*1.1,this.wq[h.dau].setFromEuler(q.set(w*.85+Ut,H*.85,we(g)*.05*S+we(n*1.3)*.02+Ut));let gt=this._[7],V=this._[8];for(let j of"TP"){let it=j==="T"?1:-1,rt=h["dui"+j],Bt=h["cang"+j],xt=h["chan"+j];E(rt);let Lt=g+(j==="T"?0:Vi),ft=gt,yt=900,vt=1;if(r&&!o){let Gt=.13+.03*S;ft.set(it*Gt,.17+$n(0,we(Lt+.6))*.2*S,0+Xn(Lt)*.36*S+(S<.2?j==="T"?.05:-.05:0)),ft.applyMatrix4(f.matrixWorld)}else if(s||o)ft.set(v[rt].x*1.25,v[rt].y-.66,-.06).applyMatrix4(f.matrixWorld),ft.x+=-t.vx*.045+we(n*5.2+it*1.4)*.09,ft.y+=Ra(.3,$a(t.vx)*.02)+$n(0,t.vy)*-.012,ft.z+=it*.06,yt=120,vt=.28;else{let Gt=n*(t.vy>2?15:11)+it*1.57;ft.set(v[rt].x*1.3,v[rt].y-.5+Xn(Gt)*.13,.05+we(Gt)*.42).applyMatrix4(f.matrixWorld),ft.x-=t.vx*.012,ft.y-=t.vy*.012,yt=260,vt=.6}let qt=c["chan"+j].mot(ft,e,yt,vt);m(this._[9],qt),V.set(it*.18,0,1),this.chi(rt,Bt,this._[9],V),v[xt].copy(this.J[xt]).sub(this.J[Bt]).applyQuaternion(this.wq[Bt]).add(v[Bt]);let Be=this._[10];if(r&&!o){let Gt=$n(0,we(Lt+.6))*S;Be.set(this.D[xt].x-this.J[xt].x,-.13-Gt*.12,.26)}else Be.set(.02*it,-.2,.2).applyQuaternion(this.wq[Bt]).add(this._[11].set(0,.02,.05));this.dat(xt,Be)}for(let j of"TP"){let it=j==="T"?1:-1,rt=h["tay1"+j],Bt=h["tay2"+j],xt=h["ban"+j];E(rt);let Lt=gt,ft=260,yt=.7;V.set(it*.7,-.5,-.6);let vt=t.huong>0==(j==="P");if(s){let Gt=Id(u-t.x,k-t.y)||1,Ke=j==="P"?.98:.84;Lt.set(t.x+(u-t.x)/Gt*Ke,t.y+(k-t.y)/Gt*Ke,.12+(j==="P"?.05:-.03)),ft=1400,yt=1,V.set(it*1,.1,-.2)}else if(o)Lt.set(it*.62,1.5,.2).applyMatrix4(f.matrixWorld);else if((z>0||U.tt==="bay"||U.tt==="can")&&!vt){if(Lt.set(t.x+(U.x-t.x)*.02+U.dx*.68,t.y+.82+U.dy*.6,.3),U.tt==="can"){let Gt=Id(u-t.x,k-t.y-.8)||1;Lt.set(t.x+(u-t.x)/Gt*.62,t.y+.8+(k-t.y-.8)/Gt*.6,.3)}ft=1100}else if(r){if(!vt)Lt.set(it*.22,1.06+we(n*2.1)*.012+$a(Xn(g))*.03*S,.42).applyMatrix4(f.matrixWorld);else{let Gt=g+(j==="T"?Vi:0);Lt.set(it*(.3+.04*S),.86+$n(0,Xn(Gt))*.12*S,Xn(Gt)*.34*S+.05).applyMatrix4(f.matrixWorld)}ft=300}else{let Gt=n*(t.vy>2?14:17)*-it+it;Lt.set(it*.46+Xn(Gt)*.12,1.42+we(Gt)*.42,.18+Xn(Gt)*.36).applyMatrix4(f.matrixWorld),Lt.y-=t.vy*.014,ft=330,yt=.55}let qt=c["tay"+j].mot(Lt,e,ft,yt);this.chi(rt,Bt,m(this._[9],qt),V),v[xt].copy(this.J[xt]).sub(this.J[Bt]).applyQuaternion(this.wq[Bt]).add(v[Bt]);let Be=this._[10];s?Be.set(u-t.x,k-t.y,0).applyQuaternion(this._q[2]):Be.copy(v[xt]).sub(v[Bt]),this.dat(xt,Be),vt||this.tayThe.copy(v[xt]).addScaledVector(Be.normalize(),.12).applyMatrix4(f.matrixWorld)}for(let j=0;j<4;j++){let it=h["ta"+j];E(it);let rt=this._[9].copy(v[it]).applyMatrix4(f.matrixWorld),Bt=gt,xt=j%2?-1:1,Lt=j<2?1:-1,ft=r?.1+S*.1*(j%2?we(g):-we(g))*Lt:.24;Bt.set(xt*ft*.7,0,Lt*ft).applyQuaternion(f.quaternion).add(rt);let yt=sn(-t.vy*.05,-.35,1.1);if(Bt.x-=sn(t.vx*.055,-.6,.6)-(t.gioX||0)*.005+we(n*9+j)*.012*(1+Id(t.vx,t.vy)*.14),Bt.y-=.5*(1-yt*.75),yt>.3){let qt=(yt-.3)*.5;Bt.x+=xt*qt*.6,Bt.z+=Lt*qt*.4}this.ta[j].mot(Bt,e,r?150:100,.34);let vt=this._[10].copy(this.ta[j].p).sub(rt).applyQuaternion(this._q[2]);vt.x+=xt*.03,Lt>0&&vt.z<.02&&(vt.z=.02),Lt<0&&vt.z>-.02&&(vt.z=-.02),this.dat(it,vt)}for(let j=0;j<this.x.length;j++){let it=oi.cha[j];it<0?(this.x[j].quaternion.copy(this.wq[j]),this.x[j].position.copy(v[j])):this.x[j].quaternion.copy(this._q[3].copy(this.wq[it]).invert()).multiply(this.wq[j])}}lonNhao(t){this.lonV=t}dat0(){for(let t in this.lx)this.lx[t].moi=!0;this.ta.forEach(t=>t.moi=!0),this.lon=0,this.lonV=0}tay2(t){return t.copy(this.lx.tayT.p).add(this.lx.tayP.p).multiplyScalar(.5)}};var{sin:je,cos:Pi,min:rs,max:Za,abs:On,PI:yi,exp:rA,hypot:aA,atan2:Ma}=Math;function cx(B){let t=0,e=0;for(let o of B)t+=o.attributes.position.count,e+=o.index.count;let i=new Float32Array(t*3),n=new Float32Array(t*3),U=new Uint32Array(e),s=0,r=0;for(let o of B){i.set(o.attributes.position.array,s*3),n.set(o.attributes.normal.array,s*3);for(let c=0;c<o.index.count;c++)U[r+c]=o.index.array[c]+s;s+=o.attributes.position.count,r+=o.index.count}let a=new ce;return a.setAttribute("position",new te(i,3)),a.setAttribute("normal",new te(n,3)),a.setIndex(new te(U,1)),a}function Sa(B,t,e,i=.5,n=0){let U=new nn(2,2,2,8,8,8),s=U.attributes.position;for(let r=0;r<s.count;r++){let a=s.getX(r),o=s.getY(r),c=s.getZ(r),h=4.2,d=(On(a)**h+On(o)**h+On(c)**h)**(1/h),p=Za(On(a),On(o),On(c));a*=p/d,o*=p/d,c*=p/d;let u=(o+1)/2,k=.82+.18*je(rs(1,u*1.15)*yi*.62)-n*u*u;s.setXYZ(r,a*B*.5*k,u*t,c*e*.5*(k-u*u*.18))}return U.computeVertexNormals(),new ce().copy(U)}var hx=()=>ke(new pe({color:16774882,roughness:.16,envMapIntensity:1.5}),{ten:"menrang",rim:1.1,fSang:"totalEmissiveRadiance+=vec3(.16,.14,.11);"}),Ax=(B=16740230)=>ke(new pe({color:B,roughness:.24,envMapIntensity:1.3}),{ten:"loi",rim:1.2,fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.13;"}),lx={nhua:[16740230,16774882],tho:[16752832,16777215],vang:[9056060,16762429],sat:[4871526,14016232]};function px(B="nhua"){let t=new Te,[e,i]=lx[B],n=Ax(e),U=hx();U.color.set(i),(B==="vang"||B==="sat")&&(U.metalness=1,U.roughness=.2);let s=a=>{let o=new Te,c=[],h=B==="tho"?8:10,d=.235,p=.3,u=_=>{let g=(_-.5)*yi*1.04;return[Pi(g)*p*1.05,je(g)*d,g]};for(let _=0;_<h;_++){let g=(_+.5)/h,[S,K,v]=u(g),q=1-On(g-.5)*2,z=.082+.035*q,N=(a?.135:.11)+.03*q+(B==="tho"&&a&&q>.7?.13:0),E=Sa(z,N,.075,.5,q>.45&&q<.68?.3:.05);E.rotateY(-v+yi/2),E.translate(S,.035,K),c.push(E)}let k=new jt(cx(c),U),l=34,A=12,f=[],M=[],I=[];for(let _=0;_<=l;_++){let g=-.03+1.06*_/l,[S,K,v]=u(g),q=Pi(v)*1,z=je(v)*1,N=1-Za(0,On(g-.5)*2-.92)*6;for(let E=0;E<=A;E++){let L=E/A*2*yi,F=1+.12*Pi(g*h*2*yi),H=.066*N*(je(L)>0?F:1),w=.06*N*(je(L)>0?F:1);f.push(S+q*Pi(L)*H,je(L)*w,K+z*Pi(L)*H),M.push(q*Pi(L),je(L),z*Pi(L))}}for(let _=0;_<l;_++)for(let g=0;g<A;g++){let S=_*(A+1)+g,K=S+A+1;I.push(S,S+1,K,K,S+1,K+1)}let Z=new ce;Z.setAttribute("position",new Vt(f,3)),Z.setAttribute("normal",new Vt(M,3)),Z.setIndex(I),Z.computeVertexNormals();let $=new jt(Z,n);n.side=Ee;let m=new jt(new gi(.2,20,10,0,6.3,0,1.2),n);m.scale.set(1.25,.28,.95),m.position.set(.07,-.045,0),o.add(k,$,m),o.children.forEach(_=>_.castShadow=!0);let x=new Te;return o.position.set(.05,0,0),a&&(o.scale.y=-1),x.add(o),x};t.tren=s(!0),t.duoi=s(!1),t.tren.position.y=.17,t.duoi.position.y=-.17;let r=new jt(new aB(.06,.018,10,20),ke(new pe({color:13621472,metalness:1,roughness:.25}),{ten:"kl"}));return r.position.x=-.1,t.add(t.tren,t.duoi,r),t.mo=a=>{t.tren.rotation.z=a*.55,t.duoi.rotation.z=-a*.55;let o=.13+a*.05;t.tren.position.y=o,t.duoi.position.y=-o},t.mo(.4),t}var _a=class{constructor(t,e){this.canh=t,this.cu=e,this.doi("nhua");let i=this.n=60,n=this.g=new ce;this.P=new Float32Array((i+1)*6),this.Uv=new Float32Array((i+1)*4),n.setAttribute("position",new te(this.P,3)),n.setAttribute("uv",new te(this.Uv,2));let U=[];for(let s=0;s<i;s++)U.push(s*2,s*2+1,s*2+2,s*2+2,s*2+1,s*2+3);n.setIndex(U),this.m=new jt(n,new Se({side:Ee,toneMapped:!1,uniforms:{cang:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform float cang; void main(){ float x=abs(v.x-.5)*2.; float t=.5+.5*sin(v.y*46.+v.x*5.); vec3 c=mix(vec3(.62,.86,.82),vec3(1.,1.,.98),t*.6+.4*(1.-x)); gl_FragColor=vec4(c*(1.05+cang*.55)*(1.-x*x*.35),1.); }"})),this.m.frustumCulled=!1,t.add(this.m),this.goc=0,this.mo=.4,this.day=0,this.diem=[],this.tuT=new J,this.nay=0}doi(t){this.ham&&this.canh.remove(this.ham),this.ham=px(t),this.canh.add(this.ham)}mot(t,e,i){let n=t.r,U=this.ham,s=fe.uT.value,r=_=>1-rA(-e*_),a,o,c=.25,h,d,p=this.cu.tayThe,k=n.tt==="can"&&n.cang&&t.dat<=0?this.cu.tay2(this.tuT):this.tuT.copy(p);if(n.tt==="nghi")a=p.x+t.huong*.12,o=p.y+.06,c=p.z+.1,h=t.huong>0?.15:yi-.15,d=je(s*.7)+je(s*1.9)>.6?.35+.35*je(s*34):.22,U.scale.setScalar(1),i.an&&(U.visible=!1);else{if(U.visible=!0,a=n.x,o=n.y,n.tt==="can"){let _=rs(1,n.gio/n.han);h=n.vat?Ma(n.y-t.y,n.x-t.x):Ma(-n.ny,-n.nx),d=n.gio<.05?1-n.gio*20:.12+.05*je(s*20);let g=n.vat&&n.vat.loai!=="thu"?0:Za(0,_-.35)*.09;a+=(n.nx||0)*.03+je(s*71)*g,o+=(n.ny||0)*.03+Pi(s*83)*g}else h=n.tt==="bay"?Ma(n.dy,n.dx):Ma(n.y-t.y,n.x-t.x)+je(s*30)*.5,d=n.tt==="bay"?1.5:.5+.4*je(s*40);c=n.vat?n.vat.zRang??.5:.3}let l=h-this.goc;for(;l>yi;)l-=2*yi;for(;l<-yi;)l+=2*yi;this.goc+=l*r(n.tt==="nghi"?14:60),this.mo+=(d-this.mo)*r(70),U.position.set(a-(n.tt==="can"?Pi(this.goc)*.2:0),o-(n.tt==="can"?je(this.goc)*.2:0),c),U.rotation.set(0,0,this.goc),U.rotateX(Pi(this.goc)<0?yi+.25:.25),U.rotateY(-.25),U.mo(this.mo),this.vtHam=U.position;let A=this.diem;A.length=0,A.push(k.x,k.y,k.z);for(let _=n.moc.length-1;_>=0;_--)A.push(n.moc[_].x,n.moc[_].y,.35);A.push(U.position.x-Pi(this.goc)*.12,U.position.y-je(this.goc)*.12,c);let f=this.n,M=n.tt==="nghi";if(this.m.visible=!M,M){this.nay=0;return}let I=0,Z=[];for(let _=3;_<A.length;_+=3){let g=aA(A[_]-A[_-3],A[_+1]-A[_-2],A[_+2]-A[_-1]);Z.push(g),I+=g}let $=n.tt==="can"?n.cang?0:rs(1.4,Za(0,n.L-I)*.5+.05):n.tt==="ve"?.5:.12;this.day+=($-this.day)*r(18),n.tt==="can"&&n.gio<e*1.5&&(this.nay=.16),this.nay*=rA(-e*6),this.m.material.uniforms.cang.value=n.cang?rs(1,n.gio/n.han)*.6+.3:0;let m=0,x=0;for(let _=0;_<=f;_++){let g=_/f*I;for(;m<Z.length-1&&g>x+Z[m];)x+=Z[m],m++;let S=Z[m]>1e-5?rs(1,(g-x)/Z[m]):0,K=m*3,v=A[K+3]-A[K],q=A[K+4]-A[K+1],z=aA(v,q)||1,N=je(S*yi),E=this.nay*N*je(s*90+S*9)+(n.tt==="ve"?je(S*14+s*30)*.12*N:0),L=A[K]+v*S-q/z*E,F=A[K+1]+q*S+v/z*E-N*this.day,H=A[K+2]+(A[K+5]-A[K+2])*S,w=.021,Ut=_*6;this.P[Ut]=L-q/z*w,this.P[Ut+1]=F+v/z*w,this.P[Ut+2]=H,this.P[Ut+3]=L+q/z*w,this.P[Ut+4]=F-v/z*w,this.P[Ut+5]=H,this.Uv.set([0,g,1,g],_*4)}this.g.attributes.position.needsUpdate=!0,this.g.attributes.uv.needsUpdate=!0}};var oA=self.__B["de-bin.bin"];var dA=self.__B["de-jpg.jpg"];var cA=self.__B["khi-bin.bin"];var hA=self.__B["khi-jpg.jpg"];var AA=self.__B["trau-bin.bin"];var lA=self.__B["trau-jpg.jpg"];var pA=self.__B["coc-bin.bin"];var uA=self.__B["coc-jpg.jpg"];var mA=self.__B["cu-meo-bin.bin"];var fA=self.__B["cu-meo-jpg.jpg"];var kA=self.__B["tuyet-bin.bin"];var xA=self.__B["tuyet-jpg.jpg"];var IA=self.__B["co-bin.bin"];var gA=self.__B["co-jpg.jpg"];var RA=self.__B["nguoinui-bin.bin"];var $A=self.__B["nguoinui-jpg.jpg"];var{sin:Ye,cos:Ca,min:gd,max:as,abs:sU,PI:os,exp:Kx,hypot:Rd,atan2:vx}=Math,rU=(B=0,t=0,e=0)=>new J(B,t,e),Gx={de:[oA,dA,2,.55],khi:[cA,hA,1.7,.6],trau:[AA,lA,2,.62],coc:[pA,uA,1.65,.7],"cu-meo":[mA,fA,1.6,.68],tuyet:[kA,xA,2,.62]},qa=class{constructor(t,e){this.canh=t,this.man=e,this.thu=[],this.chim=[],this.rau=[],this.chuong=[];for(let c of e.vat){if(c.loai==="thu"){let[h,d,p,u]=Gx[c.con],k=new Te,l=new jt(ss(h),ke(new pe({map:UU(d),roughness:.68}),{ten:"thu",rim:.9,fMau:"diffuseColor.rgb*=1.06;"}));l.castShadow=l.receiveShadow=!0,k.add(l),k.position.set(c.x,c.y-.05,-.1),k.rotation.y=c.huong*.45,t.add(k),c.zRang=.85;let A=new jt(Sa(.17,.24,.13),ke(new pe({color:15779402,roughness:.25}),{ten:"rangsau",fSang:"totalEmissiveRadiance+=vec3(1.,.16,.05)*(.25+.35*(.5+.5*sin(uT*6.)));"}));A.rotation.z=os,A.scale.setScalar(.72),A.position.set(c.rx,c.ry+.1,.85),t.add(A),this.thu.push({v:c,g:k,m:l,r:A,vui:0,x:k.position.x}),l.position.y=c.con==="coc"||c.con==="cu-meo"?-.08:0}if(c.loai==="chim"){let h=new jt(ss(IA),ke(new pe({map:UU(gA),roughness:.7,side:Ee}),{ten:"co2",rim:.9,vDau:"",vThan:"float cx=abs(position.x)-.16; if(cx>0.&&position.y>1.0){ float f=sin(uT*6.4-cx*1.5); float a=f*.95*smoothstep(0.,.5,cx)-.12; transformed.y=mix(position.y,1.52,.75)+sin(a)*cx; transformed.x=sign(position.x)*(.16+cos(a)*cx); }"}));h.castShadow=!0;let d=new Te;d.add(h),h.position.y=-.75,t.add(d),this.chim.push({v:c,g:d})}if(c.loai==="rau"){let d=new ce,p=7,u=new Float32Array(15*p*3*5),k=new Float32Array(u.length),l=[],A=new Float32Array(15*p*5);for(let M=0;M<5;M++)for(let I=0;I<=14;I++)for(let Z=0;Z<p;Z++){let $=M*15*p+I*p+Z;if(A[$]=I/14,I<14){let m=(Z+1)%p,x=$,_=M*15*p+I*p+m;l.push(x,x+p,_,_,x+p,_+p)}}d.setAttribute("position",new te(u,3)),d.setAttribute("normal",new te(k,3)),d.setAttribute("aT",new te(A,1)),d.setIndex(l);let f=new jt(d,ke(new pe({roughness:.6,side:Ee}),{ten:"rau",rim:1.3,vDau:"attribute float aT; varying float vC;",vTG:"vC=aT;",fDau:"varying float vC;",fMau:"float vs=.5+.5*sin(vC*70.); diffuseColor.rgb=mix(vec3(.30,.15,.06),vec3(.78,.50,.20),smoothstep(.0,.9,vC))*(.78+.3*vs);"}));f.castShadow=!0,f.frustumCulled=!1,t.add(f),this.rau.push({v:c,m:f,n:14,S:p,lx:0,vx:0,ly:0,keo:0})}}let i=ke(new pe({color:12157506,metalness:1,roughness:.34}),{ten:"dong",rim:1}),n=ke(new pe({color:7224098,roughness:.75}),{ten:"go",rim:.7}),U=[[0,.98],[.12,.97],[.21,.9],[.25,.76],[.27,.55],[.3,.34],[.37,.14],[.46,0],[.42,-.02],[.34,.1],[.25,.3]].map(([c,h])=>new Nt(c,h)),s=new rB(U,32),r=new VB(.075,.1,2.5,10),a=new VB(.085,.085,2.3,10),o=new nn(2.7,.09,.75,14,1,1);{let c=o.attributes.position;for(let h=0;h<c.count;h++)c.setY(h,c.getY(h)+(c.getX(h)/1.35)**2*.24-sU(c.getZ(h))*.45);o.computeVertexNormals()}e.chuong.forEach((c,h)=>{let d=new Te,p=new jt(r,n),u=new jt(r,n),k=new jt(a,n),l=new jt(o,ke(new pe({color:10238762,roughness:.6}),{ten:"mai",rim:.8})),A=new Te,f=new jt(s,i);p.position.set(-.95,1.2,0),u.position.set(.95,1.2,0),k.rotation.z=os/2,k.position.y=2.2,l.position.y=2.52,f.position.y=-1.12,A.position.y=2.15,A.add(f);let M=new jt(new gi(.17,16,12),new en({color:3811874}));M.scale.y=1.25,M.position.set(1.2,1.95,.15),d.add(p,u,k,l,A,M),d.traverse(Z=>{Z.isMesh&&Z!==M&&(Z.castShadow=Z.receiveShadow=!0)});let I=c.y;for(;e.dh.d(c.x,I)>.02&&I>c.y-1.5;)I-=.03;d.position.set(c.x,I-.06,-1.15),t.add(d),this.chuong.push({q:A,den:M,v:0,a:0,sang:0})}),this.khongLo()}khongLo(){let t=ss(RA);this.uMat={mo:{value:0},vui:{value:0},so:{value:0},m1:{value:rU()},m2:{value:rU()},nhin:{value:rU(0,0,1)},con:{value:.35}};let e=this.uMat,i="float khe(vec3 p,vec3 m){ vec2 q=(p.xy-m.xy); q.y+=q.x*q.x*.018*sign(m.x)*0.; float a=1.-q.x*q.x/42.; float up=5.2*mo*max(a,0.), dn=(4.4*mo*(1.-vui*1.55))*max(a,0.); return max(q.y>0.?q.y-up:-q.y-dn, -a*4.); }";this.kl=new jt(t,ke(new pe({map:UU($A),roughness:.9}),{ten:"klo",rim:.8,u:e,vDau:"varying vec3 vR; uniform float vui,so;",vThan:"vR=position; float ben=abs(position.x); float mm=exp(-pow((position.y-68.)/13.,2.))*smoothstep(16.,30.,position.z)*smoothstep(50.,28.,ben); transformed.y+=vui*mm*(min(ben*ben*.038,17.)-6.5); float my=exp(-pow((position.y-112.)/8.,2.))*smoothstep(12.,26.,position.z)*smoothstep(44.,30.,ben); transformed.y+=my*(so*6.5+vui*(8.5-ben*.16)); float ma=exp(-pow((position.y-82.)/9.,2.)-pow((ben-27.)/9.,2.))*smoothstep(8.,22.,position.z); transformed+=vec3(sign(position.x)*1.2,2.6,2.4)*ma*vui;",fDau:"varying vec3 vR; uniform float mo,vui; uniform vec3 m1,m2; "+i,fMau:"float kk=min(khe(vR,m1),khe(vR,m2)); if(mo>.02&&kk<0.&&vR.z>20.) discard; diffuseColor.rgb*=1.1; if(mo>.02&&vR.z>20.) diffuseColor.rgb*=mix(.25,1.,smoothstep(0.,1.3,kk)); "})),this.kl.position.set(0,85,-92),this.kl.frustumCulled=!1,this.canh.add(this.kl);let n=new HU;n.far=400,this.kl.updateMatrixWorld();let U=(c,h)=>{n.set(rU(c,h,100),rU(0,0,-1));let d=n.intersectObject(this.kl)[0];return d?d.point.z+92:30};this.matCau=[];let s=141;[[-.148,.725,"m1"],[.148,.725,"m2"]].forEach(([c,h,d])=>{let p=c*s,u=h*s,k=U(p,u+85);e[d].value.set(p,u,k);let l=8.2,A=new jt(new gi(l,48,32),new Se({toneMapped:!1,uniforms:{...fe,...e},vertexShader:"varying vec3 n,w; void main(){ n=normalize(position); w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 n,w; uniform vec3 nhin; uniform float con,uT,mo,vui; ${uB} float b(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(b(i),b(i+vec2(1,0)),f.x),mix(b(i+vec2(0,1)),b(i+vec2(1,1)),f.x),f.y); }
 void main(){ vec3 N=normalize(n); vec3 F=normalize(nhin); vec3 X=normalize(cross(vec3(0,1,0),F)),Y=cross(F,X); vec2 p=vec2(dot(N,X),dot(N,Y)); float r=length(p),a=atan(p.y,p.x); vec3 c=mix(vec3(.92,.86,.74),vec3(.75,.35,.28),smoothstep(.62,1.,r)*.7); float gan=smoothstep(.62,.7,nh(vec2(a*9.,r*7.))) *smoothstep(.45,.9,r); c=mix(c,vec3(.7,.16,.12),gan*.6); float ir=.50; float t=nh(vec2(a*22.,r*5.)); vec3 k=mix(vec3(.95,.52,.08),vec3(.35,.12,.02),smoothstep(con,ir,r)+t*.35-.1); k=mix(k,vec3(1.,.82,.3),smoothstep(con+.12,con,r)*.8); c=mix(c,k,smoothstep(ir+.015,ir-.015,r)); c=mix(c,vec3(.06,.02,.01),smoothstep(.03,0.,abs(r-ir))*.8); c=mix(c,vec3(.01,.006,.01),smoothstep(con+.02,con-.02,r)); vec3 l=normalize(vec3(-.35,.75,.7)); c*=.35+.75*max(dot(N,l),0.); vec3 v=normalize(uCam-w),h=normalize(l+v); c+=vec3(1.)*pow(max(dot(N,h),0.),160.)*2.2+vec3(.6,.7,.9)*pow(max(dot(N,normalize(vec3(.4,.3,.8)+v)),0.),40.)*.25; c+=k*smoothstep(ir,.1,r)*.45; c*=mix(.4,1.,smoothstep(.95,.3,N.y+.25)); float yU=mix(-.25,.62,mo)+.12*vui-.35*N.x*N.x, yL=mix(-.3,-.62,mo)+.2*N.x*N.x; yL=mix(yL,-.1-.55*N.x*N.x,vui); float mi=max(smoothstep(yU-.012,yU+.012,N.y),smoothstep(yL+.012,yL-.012,N.y)); float mep=min(abs(N.y-yU),abs(N.y-yL)); vec3 da=mix(vec3(.62,.33,.2),vec3(.86,.55,.38),nh(N.xy*7.)*.5+.3)*(.42+.75*max(dot(N,l),0.)); da*=mix(.45,1.,smoothstep(0.,.07,mep)); da*=.9+.1*sin(mep*46.); c*=mix(.45,1.,smoothstep(0.,.13,yU-N.y)); c=mix(c,da,mi); gl_FragColor=vec4(suong(c,w),1.); }`}));A.position.set(p,u,k-l*.8);let f=new jt(new gi(l*1.5,24,16),ke(new pe({color:8014384,roughness:.95}),{ten:"hoc",rim:0}));f.position.set(p,u,k-l*1.9),this.kl.add(f),this.kl.add(A),this.matCau.push(A,f)});let r=Sa(17,56,15,.5,.12);{let c=r.attributes.position;for(let h=0;h<c.count;h++){let d=c.getY(h),p=d/56,u=vx(c.getZ(h),c.getX(h)),k=1+.05*Ca(u*4)*p;c.setX(h,c.getX(h)*k),c.setZ(h,c.getZ(h)*k),p>.86&&c.setY(h,d-2.4*as(0,1-Rd(c.getX(h),c.getZ(h))/6))}r.computeVertexNormals()}this.dinh=new jt(r,ke(new pe({roughness:.25}),{ten:"dinh",kS:.4,rim:1,vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR;",fMau:"float hs=length((vR.xy-vec2(1.6,31.))/vec2(3.6,7.4)); float nn=sin(vR.x*2.1+vR.y)*.12+sin(vR.y*1.7)*.1; diffuseColor.rgb=mix(vec3(.9,.87,.8),vec3(.8,.66,.42),smoothstep(18.,2.,vR.y)*.8); if(vR.z>0.) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.04,.02),smoothstep(1.08,.92,hs+nn)); "})),this.dinh.frustumCulled=!1,this.canh.add(this.dinh);let a=new gi(1,32,20),o=a.attributes.position;for(let c=0;c<o.count;c++){let h=o.getX(c),d=o.getY(c),p=o.getZ(c),u=1+.16*Ye(h*5+d*3)+.1*Ye(d*9+p*6);o.setXYZ(c,h*u,d*u,p*u)}a.computeVertexNormals(),this.sau=new jt(a,ke(new pe({color:1837830,roughness:.28}),{ten:"sau",rim:1.4,fSang:"float np=.5+.5*sin(uT*5.); totalEmissiveRadiance+=vec3(1.,.11,.03)*(.42+.5*np*np)*(.35+.65*max(0.,normal.z));"})),this.sau.position.set(2.4,204.55,.95),this.sau.scale.set(.72,.62,.42),this.canh.add(this.sau)}mot(t,e,i,n){let U=fe.uT.value,s=l=>1-Kx(-e*l),r=t.r,a=i.camY??t.y;for(let l of this.thu){let{v:A,g:f,m:M}=l,I=t.chua.includes(A.id);if(l.r.visible=!I&&sU(A.y-a)<30,f.visible=sU(A.y-a)<30,!f.visible)continue;let Z=r.tt==="can"&&r.vat===A,$=Z?r.gio/r.han:0,m=Ye(U*2.2+A.x)*.018;l.vui=as(0,l.vui-e);let x=I?sU(Ye(U*3.2+A.x))*.1+(l.vui>0?sU(Ye(U*11))*.55:0):0;f.position.y=A.y-.05+x,f.position.x=l.x+(Z?Ye(U*68)*.05*$:0),M.scale.set(1-m*.6+$*.12,1+m-$*.1,1-m*.6+$*.12),M.rotation.z=Z?Ye(U*41)*.05*$:I?Ye(U*3.2+A.x)*.05:Ye(U*1.1)*.035,l.r.position.set(A.rx,A.ry+.1+m*2,.85),l.r.rotation.z=os+Ye(U*(Z?50:7))*(Z?.3:.07),!I&&Math.random()<e*1.6&&n.nuocMat(A.rx-A.huong*.1,A.ry+.45,.8)}for(let l of this.chim){let A=l.v.o(t.t);l.g.position.set(A[0],A[1]+.35,.05);let f=A[2]>=0?1:-1;l.h=(l.h??f)+(f-(l.h??f))*s(5),l.g.rotation.set(.35,l.h*.95,-l.h*.08),l.v.zRang=.3}for(let l of this.rau){let A=l.v,f=A.an(t);if(l.m.visible=sU(A.y-a)<26,!l.m.visible)continue;let M=r.tt==="can"&&r.vat===A,I=0,Z=0,$=A.y-A.h*.7;if(M){let S=Rd(t.x-A.x,t.y-r.yc)||1,K=as(0,S-r.L)*.35;I=(t.x-A.x)/S*K,Z=(t.y-r.yc)/S*K,$=r.yc,l.yc=$}else Rd(t.x-A.x,t.y-(A.y-A.h*.6))<1.3&&(I=-(t.x-A.x)*0+t.vx*.05);l.vx+=((I+Ye(U*1.1+A.x)*.1-l.lx)*130-l.vx*5)*gd(e,.02),l.lx+=l.vx*gd(e,.02),l.ly+=(Z-l.ly)*s(20);let m=A.h*(f?as(.12,1-(t.t-t.dut[A.id])*5)*(t.t-t.dut[A.id]>3?(t.t-t.dut[A.id]-3)/2:1):1),x=l.m.geometry.attributes.position.array,_=l.m.geometry.attributes.normal.array,g=(A.y-(l.yc??$))/A.h;A.lx=l.lx,A.ly=l.ly;for(let S=0;S<5;S++)for(let K=0;K<=l.n;K++){let v=K/l.n,q=v*m,z=gd(1,v/as(.1,g)),N=A.x+l.lx*z+Ye(U*1.4+v*3+A.x)*.05*v,E=A.y+.15-q+l.ly*z,L=S/5*2*os+v*9,F=.085*(1-v*.35)+(v>.88?(v-.88)*.8:0),H=.062*(1-v*.45)*(v>.97?.4:1),w=N+Ca(L)*F,Ut=Ye(L)*F+.05;for(let gt=0;gt<l.S;gt++){let V=gt/l.S*2*os,j=(S*(l.n+1)*l.S+K*l.S+gt)*3;x[j]=w+Ca(V)*H,x[j+1]=E,x[j+2]=Ut+Ye(V)*H,_[j]=Ca(V),_[j+1]=.15,_[j+2]=Ye(V)}}l.m.geometry.attributes.position.needsUpdate=!0,l.m.geometry.attributes.normal.needsUpdate=!0}this.chuong.forEach((l,A)=>{l.v+=(-l.a*34-l.v*.9)*e,l.a+=l.v*e,l.q.rotation.z=l.a;let f=A<=t.chuong?1:0;l.sang+=(f-l.sang)*s(4),l.den.material.color.setRGB(.12+5.5*l.sang,.08+2.6*l.sang,.06+.7*l.sang)});let o=this.uMat,c=i.mat??(t.y>158||this.daMo?1:0);c&&!this.daMo&&i.mat===void 0&&(this.daMo=!0,i.sk?.("mat"));let h=c*(i.mat===void 0?.92:1),d=i.mat!==void 0||i.ketPhim?1:U%5.3<.16||U%11.7<.12?.6:1;o.mo.value+=(h*d-o.mo.value)*s(this.moXong?26:1.6),o.mo.value>.8&&(this.moXong=!0),c||(this.moXong=!1),o.vui.value+=((i.vui||0)-o.vui.value)*s(2.5),o.so.value+=((i.so?1:i.mat===void 0&&this.moXong?.35:0)-o.so.value)*s(9),this.kl.position.z=-92+(i.klz||0);let p=this._t=this._t||rU();p.set((i.nhinToi?.[0]??t.x)*1.6,((i.nhinToi?.[1]??t.y)-188)*1.2,60).normalize(),o.nhin.value.lerp(p,s(7)).normalize(),o.con.value+=((r.tt==="can"&&t.y>150||i.so?.17:.27)-o.con.value)*s(6),this.matCau.forEach(l=>l.visible=o.mo.value>.02),this.kl.visible=a>60||!!i.ketPhim,this.kl.position.y=85+Ye(U*.55)*.7;let u=this.sau;if(u.visible=!t.xong&&a>180&&!i.ketPhim,u.visible){let l=r.vat?.loai==="cuoi"?r.gio/r.han:0,A=1+.06*Ye(U*5)+l*.45;u.scale.set(.72*A,.62*A,.42*A),u.position.x=2.4+Ye(U*61)*.08*l,u.position.y=204.55+l*.35}let k=this.dinh;i.ketPhim||(k.visible=a<100,k.scale.setScalar(1.12),k.position.set(27+(i.camX||0)*.93,(i.cy??a)+3,-235),k.rotation.set(0,-.3,-.06))}};var{sin:Mn,cos:Ka,min:$d,max:e4,PI:i4,hypot:n4,atan2:aU,random:Jt,exp:Ex}=Math,va=class{constructor(t){let e=this.n=1400;this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.c=new Float32Array(e*4),this.k=new Float32Array(e*3),this.t=new Float32Array(e),this.T=new Float32Array(e).fill(1),this.f=new Float32Array(e*3),this.mau=new Float32Array(e*4),this.i=0;let i=this.g=new ce;i.setAttribute("position",new te(this.p,3)),i.setAttribute("c",new te(this.c,4)),i.setAttribute("k",new te(this.k,3)),this.m=new vU(i,new Se({transparent:!0,depthWrite:!1,toneMapped:!1,blending:br,blendSrc:Mr,blendDst:XU,uniforms:{...fe,cao:{value:720}},vertexShader:"attribute vec4 c; attribute vec3 k; varying vec4 vc; varying vec3 vk; varying vec3 w; uniform float cao; void main(){ vc=c; vk=k; w=position; vec4 q=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=k.x*cao*projectionMatrix[1][1]*.5/-q.z; }",fragmentShader:`varying vec4 vc; varying vec3 vk; varying vec3 w; ${uB} void main(){ vec2 p=gl_PointCoord-.5; float a; float s=sin(vk.y),e=cos(vk.y); p=mat2(e,s,-s,e)*p; float l=length(p)*2.; if(vk.z<.5){ float n=sin(p.x*9.+vk.y*5.)*sin(p.y*11.+vk.y*3.)*.16; a=smoothstep(1.,.15,l+n); a*=a; } else if(vk.z<1.5){ a=smoothstep(1.,.5,l*.95); } else if(vk.z<2.5){ a=max(0.,1.-l)*max(max(0.,1.-abs(p.x)*16.),max(0.,1.-abs(p.y)*16.))+exp(-l*l*14.); } else { a=smoothstep(1.,.7,length(p*vec2(5.,2.))); } a*=vc.a; float ph=1.-vk.z*0.; vec3 k=vc.rgb; if(vk.z<.5) k*=.75+.5*smoothstep(.4,-.4,gl_PointCoord.y-.5); gl_FragColor=vec4(k*a, a*(vk.z>1.5&&vk.z<2.5?.0:1.)); }`})),this.m.frustumCulled=!1,this.m.renderOrder=20,t.add(this.m);let n=this.nM=90,U=this.vlM=ke(new pe({roughness:.9}),{ten:"manh",rim:.6}),s=new TU(1,0);this.mn=new xn(s,U,n),this.mn.castShadow=!0,this.mn.frustumCulled=!1,this.mn.setColorAt(0,new Ht(1,1,1)),this.mp=Array.from({length:n},()=>({s:0,t:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,r:new mi,w:0})),this.im=0,t.add(this.mn),this.mt=new Dt,this.q=new ri,this.vv=new J,this.vs=new J;for(let a=0;a<n;a++)this.mn.setMatrixAt(a,this.mt.makeScale(0,0,0));let r=(a,o)=>{let c=new jt(new Xi(1,1),new Se({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...fe,...o},vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:a}));return c.renderOrder=30,c.frustumCulled=!1,t.add(c),c};this.ngam=r("varying vec2 v; uniform float ok,a; uniform float uT; void main(){ float r=length(v)*2.; float g=atan(v.y,v.x); float k; vec3 c; if(ok>.5){ float rang=.5+.5*cos(g*12.); float vong=smoothstep(.06,.02,abs(r-.62+rang*.09))*step(.22,abs(sin(g))); k=vong+smoothstep(.13,.07,r); c=vec3(1.,1.,.96)*1.5; } else { vec2 q=abs(v); k=smoothstep(.05,.02,abs(q.x-q.y))*step(r,.62); c=vec3(.75,.78,.86); } float bong=smoothstep(.95,.5,r)*.28; gl_FragColor=vec4(mix(vec3(0.),c,k),max(k,bong)*a); }",{ok:{value:1},a:{value:1}}),this.ten=r("varying vec2 v; uniform float q,a; void main(){ float x=v.x+.5,y=abs(v.y); float than=step(x,.66)*smoothstep(.12,.10,y)*smoothstep(.0,.06,x); float dau=step(.62,x)*smoothstep(.0,.02,(1.-x)*.78-y); float k=max(than,dau); float vien=max(step(x,.68)*smoothstep(.17,.15,y),step(.58,x)*smoothstep(.0,.02,(1.05-x)*.86-y)); vec3 c=mix(vec3(1.,.96,.88),vec3(1.7,.16,.08),smoothstep(.15,.9,q)); float day=smoothstep(q+.02,q-.02,x); c=mix(vec3(.95,.93,.9)*.75,c,day); gl_FragColor=vec4(mix(vec3(.08,.03,.05),c,k),max(k,vien*.75)*a); }",{q:{value:0},a:{value:0}}),this.troi=0}mot1(t,e,i,n,U,s,r,a,o,c,h={}){let d=this.i=(this.i+1)%this.n,p=d*3;this.p[p]=t,this.p[p+1]=e,this.p[p+2]=i,this.v[p]=n,this.v[p+1]=U,this.v[p+2]=s,this.t[d]=0,this.T[d]=r,this.k[p]=a,this.k[p+1]=Jt()*6.28,this.k[p+2]=h.kieu??0,this.f[p]=h.g??0,this.f[p+1]=h.no??0,this.f[p+2]=h.can??1.5,this.mau.set([o[0],o[1],o[2],c],d*4)}bui(t,e,i,n,U=10,s=1,r=[.8,.64,.46]){for(let a=0;a<U;a++){let o=aU(n,i)+(Jt()-.5)*2.6,c=(.8+Jt()*3)*s;this.mot1(t,e,.3+(Jt()-.4)*1.2,Ka(o)*c,Mn(o)*c,(Jt()-.3)*1.6,.6+Jt()*.7,.35+Jt()*.5,r,.42,{no:1.6,can:3.4,g:-.4})}}manh(t,e,i,n,U=8,s=1,r=11039551){let a=this._c=this._c||new Ht;for(let o=0;o<U;o++){let c=this.mp[this.im=(this.im+1)%this.nM],h=aU(n,i)+(Jt()-.5)*2,d=(3+Jt()*6)*s;Object.assign(c,{s:.05+Jt()*.13,t:0,x:t,y:e,z:.3,vx:Ka(h)*d,vy:Mn(h)*d+2,vz:(Jt()-.2)*4,w:(Jt()-.5)*20}),this.mn.setColorAt(this.im,a.set(r).multiplyScalar(.7+Jt()*.6))}this.mn.instanceColor.needsUpdate=!0}lua(t,e,i,n,U=16){for(let s=0;s<U;s++){let r=aU(n,i)+(Jt()-.5)*2.2,a=3+Jt()*9;this.mot1(t,e,.4,Ka(r)*a,Mn(r)*a,Jt()*3,.2+Jt()*.3,.14+Jt()*.12,[6,3.4,1.2],1,{kieu:2,g:-14})}}lapLanh(t,e,i,n=14,U=[4,3.2,1.6]){for(let s=0;s<n;s++){let r=Jt()*6.28,a=1+Jt()*3.5;this.mot1(t,e,i,Ka(r)*a,Mn(r)*a+1,Jt()-.5,.5+Jt()*.8,.2+Jt()*.25,U,1,{kieu:2,g:-2,can:2})}}nuocMat(t,e,i){this.mot1(t,e,i,(Jt()-.5)*1.2,1.4,.3,.7,.09,[.7,.9,1.1],.9,{kieu:1,g:-9,can:.2})}mot(t,e,i,n,U){this.m.material.uniforms.cao.value=i.caoPx||720;let s=fe.uT.value,r=[n.position.x,n.position.y];this.troi+=e;let a=i.net??1;for(;this.troi>0;){this.troi-=.045/a;let _=r[0]+(Jt()-.5)*34,g=r[1]+(Jt()-.35)*20,S=-5+Jt()*9;if(U<.6)this.mot1(_,g,S,.3+Jt()*.4,(Jt()-.4)*.3,0,5,.06+Jt()*.05,[2.2,1.9,1.1],.8,{kieu:1,can:0});else if(U<1.6)this.mot1(_,g+4,S,.9+Jt(),-.6-Jt()*.5,0,6,.17+Jt()*.12,Jt()<.5?[.85,.32,.12]:[.9,.55,.16],.95,{kieu:3,can:0,g:0});else if(U<2.6)for(let K=0;K<2;K++)this.mot1(_+(K?Jt()*8:0),g+5,S,-1.2-Jt(),-1.3-Jt()*1.2,0,7,.07+Jt()*.09,[1,1.05,1.2],.9,{kieu:1,can:0});else this.mot1(_,g,S,.3,.25+Jt()*.4,0,5,.08+Jt()*.1,[3,2.3,1.2],.8,{kieu:2,can:0})}if(Math.abs(t.y-126)<24){let _=uU(t.t);if(Jt()<Math.abs(_)*e*95){let g=_>0;this.mot1(-6.4+Jt()*5.2,g?114+Jt()*14:121+Jt()*16,Jt()*1.6-.8,(Jt()-.5)*.4,_*(15+Jt()*6),0,.9,.7+Jt()*.8,[.75,.9,1.05],.17,{no:1.2,can:.4}),Jt()<.5&&this.mot1(-6.4+Jt()*5.2,g?114+Jt()*12:124+Jt()*13,.6,0,_*(18+Jt()*8),0,.7,.14,[1.4,1.6,1.9],.8,{kieu:1,can:0})}}let{p:o,v:c,c:h,k:d,f:p,mau:u}=this;for(let _=0;_<this.n;_++){if(this.t[_]>=this.T[_]){d[_*3]=0;continue}this.t[_]+=e;let g=_*3,S=$d(1,this.t[_]/this.T[_]),K=Ex(-p[g+2]*e);c[g]*=K,c[g+1]=c[g+1]*K+p[g]*e,c[g+2]*=K,o[g]+=c[g]*e,o[g+1]+=c[g+1]*e,o[g+2]+=c[g+2]*e,d[g]+=p[g+1]*e*(1-S),d[g+2]>2.5&&(d[g+1]+=e*3,c[g]+=Mn(s*2+_)*e*2);let v=_*4,q=u[v+3]*$d(1,S*9)*(1-S*S);h[v]=u[v],h[v+1]=u[v+1],h[v+2]=u[v+2],h[v+3]=S>=1?0:q,S>=1&&(d[g]=0)}for(let _ of["position","c","k"])this.g.attributes[_].needsUpdate=!0;for(let _=0;_<this.nM;_++){let g=this.mp[_];if(g.t>1.6)continue;g.t+=e,g.vy-=20*e,g.x+=g.vx*e,g.y+=g.vy*e,g.z+=g.vz*e,g.r.x+=g.w*e,g.r.y+=g.w*.7*e;let S=g.t>1.6?0:g.s*$d(1,(1.6-g.t)*3);this.mn.setMatrixAt(_,this.mt.compose(this.vv.set(g.x,g.y,g.z),this.q.setFromEuler(g.r),this.vs.set(S,S*.75,S)))}this.mn.instanceMatrix.needsUpdate=!0;let k=this.ngam,l=i.ngam,A=t.r;if(k.visible=!!l&&A.tt==="nghi"&&!i.an,k.visible){let _=this.vn||(this.vn={x:l.x,y:l.y,g:0,t:-9}),g=s-_.t>.12,S=g?1:1-Math.exp(-(s-_.t)*26);if(_.t=s,_.x+=(l.x-_.x)*S,_.y+=(l.y-_.y)*S,l.huong){let v=aU(l.huong[1],l.huong[0])-_.g;v=aU(Mn(v),Math.cos(v)),_.g+=v*(g?1:S*.7)}k.position.set(_.x,_.y,.9);let K=.95+Mn(s*6)*.05;k.scale.setScalar(K),k.material.uniforms.ok.value=l.duoc?1:0,k.material.uniforms.a.value=.95}let f=this.ten;f.visible=!1;let M,I,Z=0,$=0,m,x;if(A.tt==="can"&&!A.vat&&A.m!==2?([M,I]=i.huongHat(A.nx,A.ny),Z=A.gio/A.han,$=1,m=A.x,x=A.y):k.visible&&l.duoc&&!l.vat&&l.m!==2&&l.huong&&(M=Math.cos(this.vn.g),I=Mn(this.vn.g),$=.6,m=this.vn.x,x=this.vn.y),$){f.visible=!0;let _=1.25+Z*.75+(Z>.7?Mn(s*40)*.08:0);f.scale.set(_,.85+Z*.3,1),f.position.set(m+M*(.55+_*.5),x+I*(.55+_*.5),1),f.rotation.z=aU(I,M),f.material.uniforms.q.value=Z,f.material.uniforms.a.value=$}}};var Ga=class{constructor(t){this.kieu=matchMedia("(pointer:coarse)").matches?"cham":"chuot",this.ph={},this.mx=innerWidth*.6,this.my=innerHeight*.35,this.bam=!1,this.phai=!1,this.ngon=null,this.can2=null,this.tay=null,this.sk=[],this.tat=!0,this.rx=1,this.ry=.6;let e=(n,U)=>{if(n.repeat){/^(Key[AD]|Arrow(Left|Right))$/.test(n.code)&&(this.ph[n.code]=!0),/^(Space|Arrow)/.test(n.code)&&!(n.target.closest&&n.target.closest("button"))&&n.preventDefault();return}["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(n.code)&&!(n.target.closest&&n.target.closest("button"))&&n.preventDefault(),this.ph[n.code]=U,U&&(this.kieu==="cham"&&this.doiKieu("chuot"),(n.code==="Escape"||n.code==="KeyP")&&this.sk.push("dung"))};addEventListener("keydown",n=>e(n,!0)),addEventListener("keyup",n=>e(n,!1)),addEventListener("contextmenu",n=>n.preventDefault()),addEventListener("blur",()=>this.nhaHet()),document.addEventListener("visibilitychange",()=>document.hidden&&this.nhaHet()),t.addEventListener("pointerdown",n=>{if(n.pointerType==="touch"){this.doiKieu("cham");try{t.setPointerCapture(n.pointerId)}catch{}let U=innerWidth,s=innerHeight,r=Math.min(U*.46,300),a=Math.min(s*.52,300);if(!this.anDi&&!this.can2&&n.clientX<r&&n.clientY>s-a){this.can2={id:n.pointerId,x0:n.clientX,y0:n.clientY,x:0,y:0},this.veCan();return}this.ngon||(this.ngon={id:n.pointerId},this.mx=this.nx=n.clientX,this.my=this.ny=n.clientY,this.bam=!0);return}this.doiKieu("chuot"),this.mx=n.clientX,this.my=n.clientY,n.button===0&&(this.bam=!0),n.button===2&&(this.phai=!0)}),addEventListener("pointermove",n=>{if(n.pointerType==="touch"){if(this.can2?.id===n.pointerId){let U=this.can2,s=n.clientX-U.x0,r=n.clientY-U.y0,a=Math.hypot(s,r),o=44;if(a>o){let c=1-o/a;U.x0+=s*c,U.y0+=r*c,s-=s*c,r-=r*c}U.x=s/o,U.y=r/o,this.veCan()}else this.ngon?.id===n.pointerId&&this.bam&&(this.mx=n.clientX,this.my=n.clientY);return}this.mx=n.clientX,this.my=n.clientY,this.kieu==="cam"&&Math.hypot(n.movementX,n.movementY)>3&&this.doiKieu("chuot")});let i=n=>{if(n.pointerType==="touch"){this.can2?.id===n.pointerId&&(this.can2=null,this.veCan()),this.ngon?.id===n.pointerId&&(this.ngon=null,this.bam=!1);return}(n.type==="pointercancel"||n.button===0)&&(this.bam=!1),(n.type==="pointercancel"||n.button===2)&&(this.phai=!1)};addEventListener("pointerup",i),addEventListener("pointercancel",i)}doiKieu(t){this.kieu!==t&&(this.kieu=t,this.sk.push("kieu"))}an(t){this.anDi=!!t,document.getElementById("can2").classList.toggle("an",this.anDi),t&&(this.can2=null,this.veCan())}nhaHet(){this.ph={},this.bam=this.phai=!1,this.ngon=this.can2=null,this.veCan()}veCan(){let t=this.eCan||(this.eCan=document.getElementById("can2"));if(!t)return;let e=this.can2,i=t.firstElementChild;if(t.classList.toggle("cam",!!e),!e){t.style.transform=i.style.transform="";return}t.style.transform=`translate(${e.x0-t.offsetLeft-t.offsetWidth/2}px,${e.y0-t.offsetTop-t.offsetHeight/2}px)`,i.style.transform=`translate(${e.x*44}px,${e.y*44}px)`}doc(t,e){let i=this.ph,n=(i.KeyD||i.ArrowRight?1:0)-(i.KeyA||i.ArrowLeft?1:0),U=this.bam||!!i.Space,s=!!(i.KeyS||i.ArrowDown||i.ShiftLeft||i.ShiftRight||this.phai);if(this.can2){let h=this.can2,d=Math.abs(h.x);d>.12&&(n=Math.sign(h.x)*Math.min(1,.25+(d-.12)*1.25)),h.y>.75&&d<.6&&(s=!0)}this.kieu==="cham"&&this.bam&&e.r.tt==="nghi"&&e.giu&&Math.hypot(this.mx-this.nx,this.my-this.ny)>18&&(this.nx=this.mx,this.ny=this.my,this.lai=!0),this.lai&&(e.giu&&this.bam?U=!1:this.lai=!1);let r=t(this.mx,this.my),a=r[0]-e.x,o=r[1]-e.y,c=navigator.getGamepads?[...navigator.getGamepads()].find(h=>h&&h.connected&&h.mapping==="standard"):null;if(c){let h=c.axes,d=M=>c.buttons[M]?.pressed,p=Math.abs(h[0])>.25?h[0]:0,u=Math.hypot(h[2],h[3])>.35,k=Math.hypot(h[0],h[1])>.4;(p||u||d(0)||d(7)||d(5))&&this.kieu!=="cam"&&this.doiKieu("cam"),this.kieu==="cam"&&(d(14)&&(n=-1),d(15)&&(n=1),p&&(n=Math.sign(p)*Math.min(1,Math.abs(p)*1.2)),u?(this.rx=h[2],this.ry=-h[3]):k&&!this.camCan&&(this.rx=h[0],this.ry=-h[1]),a=this.rx,o=this.ry,U=d(0)||d(7)||d(5),s=d(1)||d(6)||d(4),this.camCan=U);let A=d(9);A&&!this._st&&this.sk.push("dung"),this._st=A;let f=d(0);f&&!this._ok&&this.sk.push("ok"),this._ok=f;for(let[M,I]of[[12,"len"],[13,"xuong"]]){let Z=d(M);Z&&!this["_"+M]&&this.sk.push(I),this["_"+M]=Z}}return this.tat?{can:!1,ax:a,ay:o,x:0,tha:!1,cham:this.kieu==="cham"}:(Math.hypot(a,o)<.05&&(a=1,o=1),{can:U,ax:a,ay:o,x:n,tha:s,cham:this.kieu!=="chuot"})}};var Ea=(B,t)=>{let e=t*Math.PI/180;return(68+B*Math.cos(e)).toFixed(1)+" "+(97+B*Math.sin(e)).toFixed(1)},bA=(B,t,e,i)=>`M${Ea(B,e)}A${B} ${B} 0 0 ${i>e?1:0} ${Ea(B,i)}L${Ea(t,i)}A${t} ${t} 0 0 ${i>e?0:1} ${Ea(t,e)}Z`,MA=(B,t)=>{let e="",i=[0,31,67,105,140],n=[30,26,29,25];for(let U=0;U<4;U++)e+=`<path class="r" d="${bA(54,n[U],180-B*(i[U]+1.8),180-B*(i[U+1]-1.8))}"/>`;return`<g class="${t}"><path class="l" d="${bA(75,48,180,180-B*143)}"/>${e}</g>`},ZA="M137 161L176 41L215 39L257 159L222 161L214 135L177 136L169 160ZM184 109L208 108L196 68ZM268 160L267 40L301 39L331 99L330 41L362 40L363 160L331 161L299 101L300 159ZM404 159L405 41L437 40L469 101L467 40L499 39L500 160L468 160L436 100L437 160ZM513 41L545 40L546 111Q546 130 558 130Q570 130 570 111L569 40L602 39L603 113Q603 163 557 163Q513 162 514 113ZM618 41L651 39L652 160L617 161Z",_A="M170 13L183 10Q196 27 210 9L223 12Q212 37 196 36Q180 36 170 13ZM206 3L222 -25L248 -23L222 5ZM553 28L571 -3L600 -2L571 30Z",SA=`<svg class="chu" viewBox="-10 -30 666 206" role="img" aria-label="Cắn Núi"><g class="bong" transform="translate(-3 6)"><path fill-rule="evenodd" d="${ZA}"/><path d="${_A}"/></g><g transform="translate(-8 0)"><path class="net" fill-rule="evenodd" d="${ZA}"/><path class="net" d="${_A}"/></g>${MA(1,"hd")}${MA(-1,"ht")}</svg>`;var oU=B=>{let t=document.createElement("div");return t.innerHTML=B.trim(),t.firstChild},bd=B=>{B=Math.floor(B);let t=Math.floor(B/3600),e=Math.floor(B/60)%60,i=B%60;return(t?t+":"+String(e).padStart(2,"0"):e)+":"+String(i).padStart(2,"0")},CA='<svg viewBox="0 0 24 28"><path d="M4 3c3-2 5 0 8 0s5-2 8 0c3 3 2 8 .5 12C19 19 19 26 16.500 26S14 18 12 18s-2 8-4.500 8S5 19 3.500 15C2 11 1 6 4 3z"/></svg>',Na=class{constructor(t,e){this.lam=e,this.g=t,t.innerHTML=`
<div class="lop mo" id="mo"><div class="treo"><i class="chi"></i><i class="chi"></i><div class="bien"><p class="hieu">Nha khoa cụ Móm</p><h1>${SA}</h1><div class="nut" id="mo-nut"></div></div><div class="ham" id="mo-ham"></div></div></div>
<div class="lop hud" id="hud"><div id="cao"><b>0</b><i>m</i></div><div id="rang"></div><button id="b-dung" aria-label="Tạm dừng"><span></span><span></span></button><div id="can2"><i></i></div></div>
<div id="chang"><small></small><b></b></div><div id="nhac2"></div><div id="moc"><i></i>${CA}<b></b></div><div id="nui"></div><div id="nhac"></div>
<div class="lop dung" id="dung"><h2>Nghỉ tí</h2><div class="nut" id="dung-nut"></div></div>
<div class="lop ket" id="ket"><h2></h2><div id="ket-so"></div><div class="nut" id="ket-nut"></div></div>
<div class="lop hoi" id="hoi"><p></p><div class="nut" id="hoi-nut"></div></div>
<div class="lop bang" id="bang"><div class="bien"><h2>Bảng vàng leo núi</h2><ol id="bang-ds"></ol><p id="bang-duoi"></p><div class="nut" id="bang-nut"></div></div></div><button id="xep"><svg viewBox="0 0 24 24"><path d="M2 21v-8h6v8M9 21V4h6v17M16 21V10h6v11"/></svg>Xếp hạng</button><div id="den"></div><button id="b-kin" aria-label="Phủ kín màn hình"><svg viewBox="0 0 24 24"><path class="ra" d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/><path class="vao" d="M9 3v6H3M21 9h-6V3M15 21v-6h6M3 15h6v6"/></svg></button>`,t.querySelector("#b-kin").onclick=i=>{i.currentTarget.blur(),e("kin")},t.querySelector("#xep").onclick=i=>{i.currentTarget.blur(),e("bang")},this.q=i=>t.querySelector("#"+i),this.q("b-dung").onclick=()=>e("dung"),this.hang=[],this.tNhac=0}nut(t,e){let i=this.q(t);i.innerHTML="";for(let[n,U,s]of e){let r=oU(`<button class="${s||""}" id="b-${n}">${U}</button>`);r.onclick=a=>{a.stopPropagation(),this.lam(n)},r.onpointerenter=()=>this.lam("ro"),i.append(r)}}lop(t,e){if(this.q(t).classList.toggle("hien",e),e){let i=this.q(t).querySelector(".nut button");i&&this.camTay&&i.focus()}}mo(t){this.nut("mo-nut",t.leo?[["tiep","Leo tiếp","chinh"],["moi","Leo lại từ đầu"]]:[["choi","Leo thôi","chinh"]]),this.q("xep").classList.toggle("hien",this.bx.bat);let e=this.q("mo-nut"),i=!this.bx.coTen;e.classList.toggle("dien",i),i&&e.prepend(this.o("",t.leo?"tiep":"choi")),this.ham(t),this.q("mo").classList.remove("roi"),this.lop("mo",!0),this.lop("hud",!1)}vao(){let t=this.q("mo");t.classList.contains("hien")&&(t.classList.add("roi"),this.lop("mo",!1),setTimeout(()=>t.classList.remove("roi"),1100))}ham(t){let e=this.q("mo-ham");if(e.innerHTML="",!t.xongLan)return;e.append(oU("<p>Chọn hàm răng cho lượt mới</p>"));let i=oU('<div class="hang"></div>');for(let n in cn){let U=oU(`<button class="the ${t.ham===n?"chon":""}" id="b-ham-${n}"><b>${cn[n].ten}</b><span>${cn[n].ta}</span><em>${t.kyLuc[n]?"Nhanh nhất "+bd(t.kyLuc[n]):"Chưa leo tới đỉnh"}</em></button>`);U.onclick=()=>this.lam("ham-"+n),i.append(U)}e.append(i)}o(t,e){let i=oU('<input id="o-ten" class="o-ten" maxlength="16" placeholder="Tên lên bảng vàng" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go">');i.value=t;for(let n of["keydown","keyup"])i.addEventListener(n,U=>{U.stopPropagation(),n==="keydown"&&U.key==="Enter"&&!U.isComposing&&(i.blur(),this.lam(e))});return i.oninput=()=>i.classList.remove("thieu"),i}layTen(){let t=this.g.querySelector("#o-ten");return t?this.bx.datTen(t.value)?(t.blur(),t.removeAttribute("id"),!0):(t.value="",t.placeholder="Điền tên đã nhé",t.classList.remove("thieu"),t.offsetWidth,t.classList.add("thieu"),t.focus(),!1):!0}bang(t){t&&(this.nut("bang-nut",[["dongbang","Đóng","chinh"],...this.bx.d.ten?[["doiten","Đổi tên"]]:[]]),this.q("bang-nut").classList.remove("dien"),this.veBang()),this.lop("bang",t),this.bangMo=t}doiTen(){this.nut("bang-nut",[["luuten","Lưu tên","chinh"],["bang","Thôi"]]);let t=this.q("bang-nut"),e=this.o(this.bx.d.ten,"luuten");t.classList.add("dien"),t.prepend(e),e.focus(),e.select()}veBang(){let t=this.bx.bang,e=this.q("bang-ds"),i=this.q("bang-duoi");if(e.innerHTML="",!t){i.textContent=this.bx.loi?"Chưa lấy được bảng, lát nữa mở lại nhé":"Đang chép sổ...";return}let n=s=>{let r=oU("<li><i></i><b></b><span></span></li>");r.classList.toggle("toi",s.toi),r.classList.toggle("dinh",!!s.gio),r.children[0].textContent=s.hang,r.children[1].textContent=s.ten,r.children[2].textContent=s.gio?"Lên đỉnh "+bd(s.gio):s.cao.toLocaleString("vi-VN")+" m",e.append(r)};t.top.forEach(n),t.toi&&t.toi.hang>t.top.length&&n(t.toi),i.textContent=t.tong?t.tong+" người đã leo"+(t.dinh?", "+t.dinh+" người lên đỉnh":". Đỉnh cao 2.047 m"):"Chưa ai leo. Mở hàng đi!";let U=e.querySelector(".toi");U&&(e.scrollTop=U.offsetTop-e.offsetTop-e.clientHeight/2)}dung(t){this.nut("dung-nut",[["tiep2","Leo tiếp","chinh"],...this.bx.bat?[["bang","Bảng xếp hạng"]]:[],["tieng","Tiếng: "+(t.tieng?"bật":"tắt")],["nhac","Nhạc: "+(t.nhac?"bật":"tắt")],["rung","Rung màn hình: "+(t.rung?"bật":"tắt")],...this.g.className==="cham"?[["di","Nút đi: "+(t.anDi?"ẩn":"hiện")]]:[],["ve","Về màn đầu"]])}hoi(t,e){this.q("hoi").querySelector("p").textContent=t,this.nut("hoi-nut",e),this.lop("hoi",!0)}ket(t,e,i){this.q("ket").querySelector("h2").textContent="Hết đau rồi",this.q("ket-so").innerHTML=`<div><b>${bd(t.gio)}</b><span>${i?"nhanh nhất!":"giờ leo"}</span></div><div><b>${t.nga}</b><span>lần rơi</span></div><div><b>${t.chua.length}/6</b><span>thú hết đau răng</span></div>`,this.nut("ket-nut",[["ve","Chọn hàm răng khác","chinh"],...this.bx.bat?[["bang","Bảng xếp hạng"]]:[]]),this.lop("ket",!0)}soCao(t){let e=Math.max(0,Math.round(t));e!==this._c&&(this._c=e,this.q("cao").firstChild.textContent=e)}soRang(t){if(t!==this._r){let e=this._r!==void 0&&t>this._r;this._r=t;let i=this.q("rang");i.innerHTML=CA.repeat(6),[...i.children].forEach((n,U)=>n.classList.toggle("co",U<t)),e&&i.children[t-1].classList.add("moi")}}moc(t,e,i,n,U,s){let r=this.q("moc");if(r.classList.toggle("hien",!!t),!t)return;(this._m!==t.id||!this._w)&&(this._m=t.id,r.lastChild.textContent="Răng "+t.ten.toLowerCase()+": chỉ dài thêm "+Math.round(Yt.themTam*10)+" m",this._w=r.offsetWidth/2);let a=this._w+18,o=17,c=e>30&&e<n-30&&i>40&&i<U-40,h=Math.min(n-a,Math.max(a,e)),d=c?Math.min(U-s,Math.max(76,i-12)):Math.min(U-s,Math.max(122,i));if(r.classList.toggle("ria",!c),r.style.transform=`translate(${h.toFixed(1)}px,${d.toFixed(1)}px) translate(-50%,-50%)`,!c){let p=Math.atan2(i-d,e-h),u=Math.cos(p),k=Math.sin(p),l=Math.min((this._w-1)/Math.max(.01,Math.abs(u)),o/Math.max(.01,Math.abs(k)));r.firstChild.style.transform=`translate(${(u*l).toFixed(1)}px,${(k*l).toFixed(1)}px) rotate(${p.toFixed(2)}rad)`}}chang(t,e){let i=this.q("chang");i.innerHTML=`<small>${t}</small><b>${e}</b>`,i.style.animationDelay=this.q("mo").classList.contains("roi")?".85s":"",i.classList.remove("chay"),i.offsetWidth,i.classList.add("chay")}chuong(t){let e=this.q("nhac2"),i=this.hc||=[];if(e.onanimationend=()=>{e.classList.remove("chay"),i.length&&this.chuong(i.shift())},e.classList.contains("chay")){i[Math.min(i.length,1)]=t;return}e.textContent=t,e.classList.remove("chay"),e.offsetWidth,e.classList.add("chay")}noi(t,e=3){this.hang.length<2&&this.hang.push([t,e])}nhac(t){if(t===this._n)return;this._n=t;let e=this.q("nhac");t&&(e.innerHTML=t),e.classList.toggle("hien",!!t)}mot(t){let e=this.q("nui");if(this.tNoi>0){this.tNoi-=t,this.tNoi<=.25&&e.classList.remove("hien");return}if(this.hang.length){let[i,n]=this.hang.shift();e.textContent=i,e.classList.add("hien"),this.tNoi=n+.25}}den(t,e){let i=this.q("den");i.style.transitionDuration=(e??.35)+"s",i.style.opacity=t}};var qA=self.__B["bang-mp3.mp3"];var KA=self.__B["bat-mp3.mp3"];var vA=self.__B["can0-mp3.mp3"];var GA=self.__B["can1-mp3.mp3"];var EA=self.__B["can2-mp3.mp3"];var NA=self.__B["chuong-mp3.mp3"];var yA=self.__B["chuong2-mp3.mp3"];var TA=self.__B["co0-mp3.mp3"];var JA=self.__B["co1-mp3.mp3"];var FA=self.__B["co2-mp3.mp3"];var WA=self.__B["co3-mp3.mp3"];var jA=self.__B["co4-mp3.mp3"];var zA=self.__B["cot-mp3.mp3"];var LA=self.__B["cu0-mp3.mp3"];var HA=self.__B["cu1-mp3.mp3"];var XA=self.__B["cu2-mp3.mp3"];var OA=self.__B["dap0-mp3.mp3"];var VA=self.__B["dap1-mp3.mp3"];var PA=self.__B["dap2-mp3.mp3"];var wA=self.__B["dau0-mp3.mp3"];var YA=self.__B["dau1-mp3.mp3"];var QA=self.__B["dau2-mp3.mp3"];var DA=self.__B["dau3-mp3.mp3"];var tl=self.__B["gio-mp3.mp3"];var el=self.__B["hoet-mp3.mp3"];var il=self.__B["keng0-mp3.mp3"];var nl=self.__B["keng1-mp3.mp3"];var Bl=self.__B["keng2-mp3.mp3"];var Ul=self.__B["lo0-mp3.mp3"];var sl=self.__B["lo1-mp3.mp3"];var rl=self.__B["men0-mp3.mp3"];var al=self.__B["men1-mp3.mp3"];var ol=self.__B["men2-mp3.mp3"];var dl=self.__B["men3-mp3.mp3"];var cl=self.__B["men4-mp3.mp3"];var hl=self.__B["n1-mp3.mp3"];var Al=self.__B["n2-mp3.mp3"];var ll=self.__B["n3-mp3.mp3"];var pl=self.__B["n4-mp3.mp3"];var ul=self.__B["n5-mp3.mp3"];var ml=self.__B["ngay-mp3.mp3"];var fl=self.__B["nho-mp3.mp3"];var kl=self.__B["nut-mp3.mp3"];var xl=self.__B["phong0-mp3.mp3"];var Il=self.__B["phong1-mp3.mp3"];var gl=self.__B["phong2-mp3.mp3"];var Rl=self.__B["rau-mp3.mp3"];var $l=self.__B["ren0-mp3.mp3"];var bl=self.__B["ren1-mp3.mp3"];var Ml=self.__B["ren2-mp3.mp3"];var Zl=self.__B["ren3-mp3.mp3"];var _l=self.__B["rung-mp3.mp3"];var Sl=self.__B["tho-mp3.mp3"];var Cl=self.__B["thu0-mp3.mp3"];var ql=self.__B["thu1-mp3.mp3"];var Kl=self.__B["thu2-mp3.mp3"];var vl=self.__B["tiu-mp3.mp3"];var Gl=self.__B["tuot-mp3.mp3"];var El=self.__B["tuyet0-mp3.mp3"];var Nl=self.__B["tuyet1-mp3.mp3"];var yl=self.__B["tuyet2-mp3.mp3"];var Tl=self.__B["tuyet3-mp3.mp3"];var Jl=self.__B["tuyet4-mp3.mp3"];var Fl=self.__B["ua-mp3.mp3"];var Wl=self.__B["va0-mp3.mp3"];var jl=self.__B["va1-mp3.mp3"];var zl=self.__B["va2-mp3.mp3"];var Ll=self.__B["vai-mp3.mp3"];var Hl=self.__B["vo-mp3.mp3"];var ds={bang:qA,bat:KA,can0:vA,can1:GA,can2:EA,chuong:NA,chuong2:yA,co0:TA,co1:JA,co2:FA,co3:WA,co4:jA,cot:zA,cu0:LA,cu1:HA,cu2:XA,dap0:OA,dap1:VA,dap2:PA,dau0:wA,dau1:YA,dau2:QA,dau3:DA,gio:tl,hoet:el,keng0:il,keng1:nl,keng2:Bl,lo0:Ul,lo1:sl,men0:rl,men1:al,men2:ol,men3:dl,men4:cl,n1:hl,n2:Al,n3:ll,n4:pl,n5:ul,ngay:ml,nho:fl,nut:kl,phong0:xl,phong1:Il,phong2:gl,rau:Rl,ren0:$l,ren1:bl,ren2:Ml,ren3:Zl,rung:_l,tho:Sl,thu0:Cl,thu1:ql,thu2:Kl,tiu:vl,tuot:Gl,tuyet0:El,tuyet1:Nl,tuyet2:yl,tuyet3:Tl,tuyet4:Jl,ua:Fl,va0:Wl,va1:jl,va2:zl,vai:Ll,vo:Hl};var Xl=["gio","rung"],Ol=["n1","n2","n3","n4","n5"],{min:YI,max:QI,random:Vl,abs:DI}=Math,Pl=B=>{let t=atob(B.slice(B.indexOf(",")+1)),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e.buffer},ya=class{constructor(t){this.d=t,this.b={},this.nhom={},this.cu={},this.n={},this.bai=null;for(let e in ds){if(Ol.includes(e))continue;let i=e.replace(/\d+$/,"");e!=="chuong2"&&(this.nhom[i]||=[]).push(e)}this.nhom.chuong2=["chuong2"],document.addEventListener("visibilitychange",()=>{this.c&&(document.hidden?this.c.suspend():this.c.resume())})}mo(){if(this.c){this.c.state==="suspended"&&!document.hidden&&this.c.resume();return}let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.chinh=t.createDynamicsCompressor(),this.chinh.threshold.value=-12,this.chinh.ratio.value=4,this.chinh.connect(t.destination),this.hu=t.createGain(),this.hu.connect(this.chinh),this.am=t.createGain(),this.am.connect(this.chinh),this.loc=t.createBiquadFilter(),this.loc.type="lowpass",this.loc.frequency.value=18e3,this.loc.connect(this.am),this.dat();for(let e in ds)Ol.includes(e)||t.decodeAudioData(Pl(ds[e])).then(i=>{let n=i.getChannelData(0),U=0;for(;!Xl.includes(e)&&U<n.length&&DI(n[U])<.004;)U++;if(this.b[e]=[i,U/i.sampleRate],Xl.includes(e)){let s=t.createBufferSource(),r=t.createGain();s.buffer=i,s.loop=!0,s.loopStart=.06,s.loopEnd=i.duration-.06,r.gain.value=0,s.connect(r),r.connect(this.hu),s.start(),this[e]=r,this[e+"S"]=s}}).catch(()=>{});this.muon&&this.nhac(this.muon,!0)}dat(){if(!this.c)return;let t=this.c.currentTime;this.hu.gain.setTargetAtTime(this.d.tieng?.9:0,t,.05),this.am.gain.setTargetAtTime(this.d.nhac?.42:0,t,.1)}phat(t,{to:e=1,cao:i=1,lech:n=.06,tre:U=0,x:s=0}={}){let r=this.nhom[t];if(!r)return;let a=r[Vl()*r.length|0];if(r.length>1&&a===this.cu[t]&&(a=r[(r.indexOf(a)+1)%r.length]),this.cu[t]=a,this.so&&this.so.push(["p",this.luc,a,e,i,s,U]),!this.c||!this.d.tieng)return;let o=this.b[a];if(!o)return;let c=this.c,h=c.createBufferSource(),d=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():null;h.buffer=o[0],h.playbackRate.value=i*(1+(Vl()-.5)*2*n),d.gain.value=e,h.connect(d),p?(p.pan.value=QI(-.7,YI(.7,s)),d.connect(p),p.connect(this.hu)):d.connect(this.hu),h.start(c.currentTime+U,o[1]),this.dem=(this.dem||0)+1}nhac(t,e){if(this.muon===t&&!e||(this.muon=t,this.so&&this.so.push(["n",this.luc,t]),!this.c))return;let i=this.c,n=this.bai;if(n&&(n.g.gain.setTargetAtTime(0,i.currentTime,.9),setTimeout(()=>n.a.pause(),5e3),this.bai=null),!t)return;let U=this.n[t];if(!U){let s=new Audio(URL.createObjectURL(new Blob([Pl(ds["n"+t])],{type:"audio/mpeg"})));s.loop=t!==5;let r=i.createGain();r.gain.value=0,i.createMediaElementSource(s).connect(r),r.connect(this.loc),U=this.n[t]={a:s,g:r}}U.a.currentTime=0,U.a.play().catch(()=>{}),U.g.gain.cancelScheduledValues(i.currentTime),U.g.gain.setTargetAtTime(1,i.currentTime+.3,1.2),this.bai=U}nen(t,e,i=1,n=0){if(this.so&&this.so.push(["g",this.luc,t,e,i]),!this.gio||!this.rung)return;let U=this.c.currentTime;this.gio.gain.setTargetAtTime(t,U,.12),this.gioS.playbackRate.setTargetAtTime(i,U,.15),this.rung.gain.setTargetAtTime(e,U,.8),this.loc.frequency.setTargetAtTime(n?700:18e3,U,.2)}};var{sin:fB,cos:tg,min:Zd,max:_d,PI:eg,exp:zM}=Math,Md=B=>(B=Zd(1,_d(0,B)),B*B*(3-2*B)),Ta=class{constructor(t){this.g=t,this.t=-1,this.lan={}}mot1(t){return this.lan[t]?!1:this.lan[t]=!0}bat(){this.t=0,this.lan={}}tat(){if(this.t<0)return;this.t=-1;let{c:t,cu:e,rang:i,vat:n}=this.g;t.nui.manh.forEach(U=>U.visible=!0),[...t.nui.dai.map(U=>U[0]),...t.nui.thong,t.nui.reu].forEach(U=>U.visible=!0),t.an=!1,e.goc.visible=!0,i.m.visible=i.ham.visible=!0,n.daMo=n.moXong=!1,n.chuong.forEach(U=>U.q.parent.visible=!0),t.cam.fov=40,t.cam.updateProjectionMatrix()}anNui(){let{c:t,vat:e}=this.g;t.an=!0,t.nui.manh.forEach(i=>i.visible=!1),[...t.nui.dai.map(i=>i[0]),...t.nui.thong,t.nui.reu].forEach(i=>i.visible=!1),e.chuong.forEach(i=>i.q.parent.visible=!1),[...e.thu,...e.chim].forEach(i=>{i.g.visible=!1,i.r&&(i.r.visible=!1)}),e.rau.forEach(i=>i.m.visible=!1)}mot(t,e,i){let{c:n,cu:U,rang:s,vat:r,hat:a,tieng:o,gd:c}=this.g,h=r.dinh,d=this.t+=t,p=r.uMat;if(i.ketPhim=!0,i.an=!0,i.suong=.22,i.moXa=0,this.mot1("hud")&&c.lop("hud",!1),d<1.25){i.xa=.72,h.visible=!1,this.mot1("no")&&(o.phat("vo"),o.phat("nho"),a.lapLanh(2.4,204.7,.5,60),a.bui(2.4,204,0,1,30,2,[1,.95,.85]),n.c.rung=1,o.nhac(0)),d>1&&this.mot1("toi")&&c.den(1,.18);return}this.mot1("rong")&&(this.anNui(),c.den(0,.3),U.goc.visible=!1,o.phat("ren",{cao:.8}),c.noi("Khoan! Đếm đến ba đã...",1.5),r.moXong=!0);let u={x:13,y:146,z:-46};if(i.vui=0,i.cy=118,d<6.2){let $=d-1.25,m=2.1;if(i.mat=$<.3?.35:$<m?.55:1,i.nhinToi=$<m?[u.x*.5,150]:[this.p?.x*.4||0,188+((this.p?.y||188)-188)*.35],i.so=$>m,h.visible=!0,$<m){let g=Md($/m),S=fB($*(12+$*9))*.16*g;h.scale.set(1,.58,.9),h.position.set(u.x,u.y+g*3.5+Math.abs(S)*6,u.z),h.rotation.set(.12,-.25,-.1+S),($*7|0)!==this.k7&&(this.k7=$*7|0,o.phat("tiu",{to:.5+g*.4,cao:.6+g*.5})),n.c.rung=_d(n.c.rung,g*.75),this.p=h.position.clone(),this.v=null}else{if(!this.v){this.v=new J(20,66,34),o.phat("bat"),o.phat("vo",{cao:1.2}),o.phat("dau",{to:1.2}),o.nhac(5),c.noi("Á!",1.1),n.c.rung=1.5;for(let g=0;g<70;g++){let S=Math.random()*6.28,K=10+Math.random()*46;a.mot1(u.x,u.y+12,u.z+6,tg(S)*K,fB(S)*K+14,Math.random()*30,1+Math.random()*1.2,2+Math.random()*3.5,[4,3.3,1.9],1,{kieu:2,g:-20,can:1})}}this.v.y-=30*t,h.position.addScaledVector(this.v,t),h.rotation.z-=t*5,h.rotation.x+=t*2.4,this.p=h.position}let x=Md($/4.9),_=_d(1,1.05/(n.w/n.h));i.dat={p:[fB(.3)*40-14+x*8,158+x*5,172*_-x*14-28],n:[2,161+($>m?Zd(8,($-m)*6):0),-60]},d>5.95&&this.mot1("toi2")&&c.den(1,.2);return}let k=d-6.2;this.mot1("luot")&&(c.den(0,.45),U.goc.visible=!0,U.dat0(),U.xoay=1,e.huong=1),i.klz=-44;let l=-13,A=166+fB(k*1.5)*.35+(1-Md(k/1.6))*-7,f=0;e.x=l,e.y=A,e.vx=e.vy=0,e.dat=.09,e.te=0,e.nx=0,e.ny=1,e.huong=1,e.gioX=-75-fB(k*7)*12,e.t=k,e.r={tt:"nghi",moc:[],x:l,y:A,dx:1,dy:0,gio:0,han:1};let M=fB(k*1.5+.6)*.07;h.visible=!0,h.scale.setScalar(.088),h.rotation.set(.55,0,eg/2+M,"ZXY"),h.position.set(l+2.5,A-1.14+M*2.5,.1),i.mat=.98,i.vui=k>.9?1:0,i.nhinToi=[l*.45,200],i.nhin=[.9,.12],i.cy=128,Math.random()<t*34&&a.mot1(l-2.4-Math.random()*1.5,A-1.1+(Math.random()-.5)*1.6,Math.random()*.8,-9-Math.random()*5,Math.random()-.5,0,1.1,.18+Math.random()*.25,[3,2.4,1.3],1,{kieu:2,can:.3}),k>1.1&&this.mot1("l1")&&(c.noi("Ơ... hết đau rồi.",2.4),o.phat("ua",{cao:.42,to:1.1})),k>4.2&&this.mot1("l2")&&(c.noi("Còn ba mươi mốt cái nữa, bác sĩ ơi.",3.6),o.phat("thu",{cao:.4})),k>8.2&&this.mot1("xong")&&this.g.xongKet();let I=n.w/n.h<1,Z=k*.05;i.dat={p:[l+(I?2.5:4.3)+fB(Z)*.8,A+1.6,I?21:10.5+Zd(2.5,k*.3)],n:[l+(I?2.5:4.6),A+(I?0:1.7),-4]}}};var Yl="can-nui";var wl=()=>({v:1,leo:null,ham:"nhua",xongLan:0,kyLuc:{},thuDaChua:[],tieng:1,nhac:1,rung:1,biet:{},anDi:null,soChuong:10});function Ql(B=10){try{let t=JSON.parse(localStorage.getItem(Yl));if(t&&t.v===1)return t.soChuong===11&&t.leo?.chuong>=9&&t.leo.chuong--,{...wl(),...t,soChuong:B}}catch{}return wl()}function rn(B){try{localStorage.setItem(Yl,JSON.stringify(B))}catch{}}var ze=2n**256n-2n**32n-977n,dU=0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,ng=[0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,1n],an=(B,t=ze)=>(B%t+t)%t,Bg=(B,t,e)=>{let i=1n;for(B=an(B,e);t;t>>=1n)t&1n&&(i=i*B%e),B=B*B%e;return i},Dl=([B,t,e])=>{if(!t||!e)return[0n,1n,0n];let i=4n*B*t*t%ze,n=3n*B*B%ze,U=an(n*n-2n*i);return[U,an(n*(i-U)-8n*t**4n),2n*t*e%ze]},Ug=(B,t)=>{if(!B[2])return t;if(!t[2])return B;let e=B[2]*B[2]%ze,i=t[2]*t[2]%ze,n=B[0]*i%ze,U=t[0]*e%ze,s=B[1]*i*t[2]%ze,r=t[1]*e*B[2]%ze;if(n===U)return s===r?Dl(B):[0n,1n,0n];let a=an(U-n),o=an(r-s),c=a*a%ze,h=a*c%ze,d=n*c%ze,p=an(o*o-h-2n*d);return[p,an(o*(d-p)-s*h),a*B[2]*t[2]%ze]},Cd=async B=>{let t=[0n,1n,0n],e=ng,i=0;for(;B;B>>=1n)B&1n&&(t=Ug(t,e)),e=Dl(e),++i%8===0&&!globalThis.document?.hidden&&await new Promise(s=>setTimeout(s));let n=Bg(t[2],ze-2n,ze),U=n*n%ze;return[t[0]*U%ze,t[1]*U*n%ze]},Kd=B=>[...B].map(t=>t.toString(16).padStart(2,"0")).join(""),cU=B=>B.toString(16).padStart(64,"0"),Ja=B=>Uint8Array.from(B.match(/../g),t=>parseInt(t,16)),Fa=B=>BigInt("0x"+Kd(B)),qd=async(...B)=>{let t=new Uint8Array(B.reduce((i,n)=>i+n.length,0)),e=0;for(let i of B)t.set(i,e),e+=i.length;return new Uint8Array(await crypto.subtle.digest("SHA-256",t))},Sd=async(B,...t)=>{let e=await qd(new TextEncoder().encode(B));return qd(e,e,...t)},tp=()=>{for(;;){let B=crypto.getRandomValues(new Uint8Array(32)),t=Fa(B);if(t>0n&&t<dU)return Kd(B)}},Wa=async B=>cU((await Cd(BigInt("0x"+B)))[0]);async function sg(B,t,e=crypto.getRandomValues(new Uint8Array(32))){let i=BigInt("0x"+B),n=await Cd(i),U=n[1]&1n?dU-i:i,s=Ja(cU(n[0])),r=Ja(t),a=Ja(cU(U^Fa(await Sd("BIP0340/aux",e)))),o=an(Fa(await Sd("BIP0340/nonce",a,s,r)),dU),c=await Cd(o),h=c[1]&1n?dU-o:o,d=Ja(cU(c[0])),p=an(Fa(await Sd("BIP0340/challenge",d,s,r)),dU);return cU(c[0])+cU(an(h+p*U,dU))}async function ep(B,t,e,i,n){let U={pubkey:n||await Wa(B),created_at:i,kind:30078,tags:[["d",t],["t",t]],content:JSON.stringify(e)};return U.id=Kd(await qd(new TextEncoder().encode(JSON.stringify([0,U.pubkey,U.created_at,U.kind,U.tags,U.content])))),U.sig=await sg(B,U.id),U}var ip=(B,t,e=9e3)=>new Promise(i=>{let n,U=r=>{clearTimeout(s);try{n.close()}catch{}i(r)},s=setTimeout(()=>U(!1),e);try{n=new WebSocket(B)}catch{return U(!1)}n.onopen=()=>n.send(JSON.stringify(["EVENT",t])),n.onerror=n.onclose=()=>U(!1),n.onmessage=r=>{try{let a=JSON.parse(r.data);a[0]==="OK"&&a[1]===t.id&&U(a[2]===!0||/duplicate|newer/i.test(a[3]||""))}catch{}}}),np=(B,t,e=9e3)=>new Promise(i=>{let n=new Map,U,s=!1,r=0,a=0,o=0,c=()=>{clearTimeout(h);try{U.close()}catch{}i(s?[...n.values()]:null)},h=setTimeout(c,e);try{U=new WebSocket(B)}catch{return c()}let d=()=>{a=0;let p={kinds:[30078],"#t":[t],limit:500};r&&(p.until=r),U.send(JSON.stringify(["REQ","b"+o,p]))};U.onopen=d,U.onerror=U.onclose=c,U.onmessage=p=>{try{let u=JSON.parse(p.data);u[0]==="EVENT"&&u[2].kind===30078?(a++,n.set(u[2].id,u[2]),r=r?Math.min(r,u[2].created_at):u[2].created_at):u[0]==="EOSE"?(s=!0,U.send(JSON.stringify(["CLOSE","b"+o])),a>=100&&o<12?(o++,r--,d()):c()):u[0]==="CLOSED"&&c()}catch{}}});var rg={may:["wss://nos.lol","wss://relay.primal.net","wss://relay.snort.social","wss://nostr.mom","wss://offchain.pub"],nhan:"bang-f8d3ed4d66baa093"},Bp=2047,ja=(B,t)=>typeof B=="number"&&B>0?Math.min(Math.round(B),t):0,rp=B=>(typeof B=="string"?B.slice(0,200):"").replace(/[<>\p{C}]/gu,"").replace(/\s+/g," ").trim().replace(/^[=+@'-]+/,"").trim().slice(0,16).trim();function Up(B,t=new Map){for(let e of B)try{let i=JSON.parse(e.content);if(typeof e.pubkey!="string"||typeof e.created_at!="number")continue;let n=rp(i?.ten);if(!n)continue;let U=ja(i.gio,36e4),s=U>=90,r=t.get(e.pubkey)||{k:e.pubkey,ten:n,cao:0,gio:0,luc:0,vao:0,nga:0};e.created_at>=r.luc&&(r.ten=n,r.luc=e.created_at),s&&(r.gio=r.gio?Math.min(r.gio,U):U),r.cao=Math.max(r.cao,s?Bp:ja(i.cao,Bp-1)),r.vao=Math.max(r.vao,ja(i.vao,99999)),r.nga=Math.max(r.nga,ja(i.nga,99999)),t.set(e.pubkey,r)}catch{}return t}function sp(B,t,e=[]){let i=[...B.values()].filter(s=>s.cao>0&&!e.some(r=>r===s.ten||r.length>=8&&s.k.startsWith(r))).sort((s,r)=>(s.gio||1e9)-(r.gio||1e9)||r.cao-s.cao||s.luc-r.luc),n=(s,r)=>({hang:r+1,ten:s.ten,cao:s.cao,gio:s.gio,toi:s.k===t}),U=i.findIndex(s=>s.k===t);return{ok:!0,top:i.slice(0,20).map(n),toi:U>=0?n(i[U],U):null,tong:i.length,dinh:i.filter(s=>s.gio).length}}var za=class{constructor(t,e){this.d=t,this.ghi=e,this.noi="__NOI"in self?self.__NOI:/github\.io$|cannui/.test(location.hostname)?rg:"",this.bat=!!this.noi,this.M=new Map,this.an=[],this.bang=null,this.loi=!1,this.tGui=0,this.khi=()=>{},this.bat&&(t.id||(t.id=[...crypto.getRandomValues(new Uint8Array(12))].map(i=>i.toString(16).padStart(2,"0")).join("")),t.cao||=0,t.caoGui??=-1,this.noi.may&&(t.rieng||=tp(),/^http/.test(location.protocol)&&fetch("an.txt").then(i=>i.ok?i.text():"").then(i=>{this.an=i.split(`
`).map(n=>n.trim()).filter(Boolean)}).catch(()=>{})),e(t),this.lay(),addEventListener("online",()=>this.lay()))}get coTen(){return!this.bat||!!this.d.ten}datTen(t){return t=rp(t),t?(this.d.ten=t,this.ghi(this.d),!0):!1}nhan(t){if(!t||!t.ok)throw 0;this.bang=t,this.loi=!1,this.khi()}get no(){return this.d.cao>this.d.caoGui||(this.d.gioDinh||0)!==(this.d.gioGui||0)}async layChung(){let t=this.d.chung||=await Wa(this.d.rieng),e=0,i=!1;if(await Promise.all(this.noi.may.map(async n=>{let U=await np(n,this.noi.nhan);U&&(e++,i||=U.some(s=>s.pubkey===t),Up(U,this.M),this.nhan(sp(this.M,t,this.an)))})),!e)throw 0;this.d.ten&&(!i||this.no)&&this.gui()}async guiChung(t,e,i){let n=this.d,U=n.chung||=await Wa(n.rieng);t.vao&&(n.vaoLan=(n.vaoLan||0)+1);let s=n.lucGui=Math.max(Math.floor(Date.now()/1e3),(n.lucGui||0)+1),r=await ep(n.rieng,this.noi.nhan,{ten:n.ten,cao:e,gio:i,nga:n.leo?.nga||0,vao:n.vaoLan||0},s,U);if(!(await Promise.all(this.noi.may.map(o=>ip(o,r)))).some(Boolean))throw 0;Up([r],this.M),this.nhan(sp(this.M,U,this.an))}async lay(){if(this.bat){if(this.noi.may){if(this.dangLay)return;this.dangLay=!0;try{await this.layChung()}catch{this.loi=!0,this.khi()}this.dangLay=!1;return}try{this.nhan(await(await fetch(this.noi+"?id="+this.d.id,{signal:AbortSignal.timeout(12e3)})).json()),this.no&&this.gui()}catch{this.loi=!0,this.khi()}}}async gui(t={}){if(!this.bat||!this.d.ten)return;if(this.dang){this.cho={...this.cho,...t};return}this.dang=!0;let e=this.d.cao,i=this.d.gioDinh||0;this.tGui=performance.now();try{this.noi.may?await this.guiChung(t,e,i):this.nhan(await(await fetch(this.noi,{method:"POST",body:JSON.stringify({id:this.d.id,ten:this.d.ten,cao:e,gio:i,nga:this.d.leo?.nga||0,...t}),signal:AbortSignal.timeout(15e3),keepalive:!0})).json()),this.d.caoGui=e,this.d.gioGui=i,this.ghi(this.d)}catch{this.loi=!0,this.khi()}if(this.dang=!1,this.cho){let n=this.cho;this.cho=null,this.gui(n)}}leo(t){if(!this.bat||t<=this.d.cao)return null;let e=this.d.cao;if(this.d.cao=Math.min(2046,Math.floor(t)),this.d.cao<=e||(performance.now()-this.tGui>6e4&&this.d.cao-this.d.caoGui>=20&&this.gui(),this.d.gioDinh))return null;let i=(this.bang?.top||[]).filter(n=>!n.toi&&!n.gio&&n.cao>e&&n.cao<=this.d.cao);return i.length?i[0].ten:null}luu(){this.bat&&this.no&&this.gui()}xong(t){!this.bat||t<90||(this.d.gioDinh=Math.min(this.d.gioDinh||1e9,Math.round(t)),this.gui())}};var{hypot:Vn,min:fi,max:La,abs:Ha,sin:ag,random:cs,PI:og}=Math,ap=["Có con gì cắn mắt cá tôi.","Bác sĩ à? Răng tôi ở trên cơ.","Leo nhẹ thôi, thắt lưng yếu lắm.","Đừng giật râu. Đau.","Má tôi sưng to không?","Trăm năm chưa đánh răng.","Khò... khò...","Khò... ư... đau...","Ơ, dậy rồi. Tới nơi rồi à?","Nhẹ tay nhé. Tôi sợ lắm."],op=["Á! Ai cắn đấy?","Đau!","Lại nữa à!","Ui da!","Buồn. Buồn. Á!","Răng ai sắc thế!"];(async()=>{let B=performance.now(),t=Hd(),e=Ql(t.chuong.length),i=document.getElementById("c"),n=location.hash.includes("chup"),U=us(t),s="mo",r=await ga.tao(t,i),a=new ba(r.S),o=new _a(r.S,a),c=new qa(r.S,t),h=new va(r.S),d=new ya(e),p=new Ga(i),u=new Na(document.getElementById("ui"),zt),k={c:r,cu:a,rang:o,vat:c,hat:h,tieng:d,gd:u,xongKet:ge},l=new Ta(k),A=new za(e,rn);if(k.bx=u.bx=A,A.khi=()=>u.veBang(),A.bat&&!e.cao){e.cao=e.xongLan?2046:e.leo?.chuong>=0?Math.floor(t.chuong[e.leo.chuong].y*10):0;let T=Object.values(e.kyLuc);T.length&&(e.gioDinh=Math.round(fi(...T)))}let f=matchMedia("(pointer:coarse)").matches,M=f?[[1,4,2048,.85],[.85,4,1024,.7],[.72,4,1024,.5],[.6,2,1024,.35],[.48,0,1024,.35]]:[[1,4,2048,1],[.85,4,2048,1],[.74,2,1024,.8],[.62,0,1024,.6],[.5,0,1024,.35]],I=(()=>{try{let T=r.r.getContext(),pt=T.getExtension("WEBGL_debug_renderer_info");return pt?T.getParameter(pt.UNMASKED_RENDERER_WEBGL):""}catch{return""}})(),Z=0,$=!1,m=f?1:/Mali|Adreno|PowerVR|SwiftShader|Basic Render|Intel(?!.*Arc)/i.test(I)?3:0,x=0,_=0,g=0,S=!1,K=()=>{let T=innerWidth,pt=innerHeight,Ct=fi(devicePixelRatio||1,f?3:2,Math.sqrt((f?26e5:23e5)/(T*pt))),oe=M[m];r.hk.msaa!==oe[1]&&(r.hk.msaa=oe[1]),r.den.shadow.mapSize.x!==oe[2]&&r.datBong(oe[2]),r.net=oe[3],r.co(T,pt,Ct*oe[0]),r.hk.net(f)};K(),addEventListener("resize",K),addEventListener("orientationchange",()=>setTimeout(K,200));let v=T=>{if(S||T>250||document.hidden||(x++,x<=0)||(_+=T,x<(m?70:90)&&!(f&&x>=25&&_/x>32)))return;let pt=_/x;if(x=_=0,pt<=20.5){g=0,Z=pt<17.6?Z+1:0,f&&m&&!$&&Z>2&&(m--,Z=0,K(),x=-15);return}$=!0,g||=pt,m<M.length-1?(m=fi(M.length-1,m+(pt>32?2:1)),K(),x=-15):(S=!0,pt>g*.9&&(m=1,K()))},q=new r.cam.position.constructor,z=(T,pt)=>{q.set(T/innerWidth*2-1,1-pt/innerHeight*2,.5).unproject(r.cam).sub(r.cam.position);let Ct=-r.cam.position.z/q.z;return[r.cam.position.x+q.x*Ct,r.cam.position.y+q.y*Ct]};r.dongBo.push((T,pt,Ct)=>{for(let oe=0;oe<6;oe++){let be=T.dau[oe],ie=fe.uDau.value[oe];be?ie.set(be.x,be.y,be.v,0):ie.z=0}Ct.camX=r.c.x,Ct.camY=Ct.ketPhim?1e4:r.c.y,Ct.cy=r.troi.u.cy.value,a.mot(T,pt,Ct),o.mot(T,pt,Ct),c.mot(T,pt,Ct,h),h.mot(T,pt,Ct,r.cam,r.troi.t.chang)});let N=Object.create(U),E=Object.create(U.r),L=U.x,F=U.y,H=0,w=0,Ut=0,gt=0,V=1,j={can:!1,ax:1,ay:.5,x:0,tha:!1},it=0,rt=0,Bt=-1,xt=-9,Lt=-9,ft=0,yt=0,vt=0,qt=3,Be=0,Gt=0,Ke=0,xe=0,bi=!0,Ze={},Qe=[],ii=(T,pt)=>Qe.push([T,pt]),di=()=>{N=Object.create(U),E=Object.create(U.r),L=U.x,F=U.y,a.dat0(),h.rong?.()};function W(T){l.tat(),(T||!e.leo)&&(e.leo={chuong:-1,chua:[],nga:0,gio:0,ham:e.ham},rn(e)),t.ham=e.leo.ham,U=us(t,e.leo),e.leo.chuong<0&&(U.x=t.dau[0],U.y=t.dau[1]),o.doi(t.ham),di(),u.vao(),u.lop("hud",!0),u._r=void 0,u.soRang(U.chua.length),s="choi",p.tat=!1,p.nhaHet(),U.giu=!0,Bt=-1,xt=it,e.leo.chuong>=0&&(r.c.x=U.x,r.c.y=U.y,u.den(1,0),ii(.06,()=>u.den(0,.6)))}function ci(){l.tat(),u.lop("dung",!1),u.lop("ket",!1),u.lop("hoi",!1),U=us(t),di(),U.x=t.dau[0],U.y=t.dau[1],s="mo",p.tat=!0,r.c.x=U.x-3,r.c.y=U.y+2,u.mo(e),u.hang=[],u.nhac(""),d.nhac(1),u.den(0,.8)}function ge(){let T=t.ham,pt=!e.kyLuc[T]||U.gio<e.kyLuc[T];pt&&(e.kyLuc[T]=U.gio),e.xongLan++,A.xong(U.gio),e.leo=null,rn(e),u.ket(U,e,pt)}let me=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),ut=!1;function Ce(T){let pt=document.documentElement;try{T&&!me()?(pt.requestFullscreen||pt.webkitRequestFullscreen)?.call(pt,{navigationUI:"hide"})?.catch?.(()=>{}):!T&&me()&&(ut=!0,(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch?.(()=>{}))}catch{}}let Tt=()=>{let T=me();document.getElementById("b-kin").classList.toggle("dang",T),!T&&!ut&&s==="choi"&&zt("dung"),ut=!1};document.fullscreenEnabled||document.webkitFullscreenEnabled?(document.addEventListener("fullscreenchange",Tt),document.addEventListener("webkitfullscreenchange",Tt)):document.getElementById("b-kin").remove();function zt(T){let pt=u.bangMo;if(T==="ro"){d.phat("nut",{to:.25,cao:1.5});return}if(d.mo(),d.phat("nut"),T==="dung"&&u.bangMo)u.bang(!1);else if(T==="bang")A.lay(),u.bang(!0);else if(T==="dongbang")u.bang(!1);else if(T==="doiten")u.doiTen();else if(T==="luuten")u.layTen()&&(A.gui(),u.bang(!0));else if(T==="choi"||T==="tiep"){if(!u.layTen())return;A.gui({vao:1}),e.kin!==0&&Ce(!0),W(!1)}else if(T==="kin")e.kin=me()?0:1,Ce(e.kin),rn(e);else if(T==="moi")u.hoi("Bỏ lượt đang leo, leo lại từ chân núi?",[["thoi","Thôi","chinh"],["moi2","Leo lại"]]);else if(T==="moi2"){if(u.lop("hoi",!1),!u.layTen())return;A.gui({vao:1}),W(!0)}else T==="thoi"&&u.lop("hoi",!1);T==="dung"&&pt||(T==="dung"&&s==="choi"?(s="dung",p.tat=!0,p.nhaHet(),C(),A.luu(),u.dung(e),u.camTay=p.kieu==="cam",u.lop("dung",!0)):(T==="tiep2"||T==="dung")&&s==="dung"?(s="choi",p.tat=!1,U.giu=!0,u.lop("dung",!1)):T==="ve"?ci():T==="di"?(e.anDi=e.anDi?0:1,p.an(e.anDi),rn(e),u.dung(e)):["tieng","nhac","rung"].includes(T)?(e[T]=e[T]?0:1,d.dat(),rn(e),u.dung(e)):T.startsWith("ham-")&&(e.ham=T.slice(4),rn(e),u.ham(e),o.doi(e.ham)))}let C=()=>{e.leo&&!U.xong&&(Object.assign(e.leo,{chuong:U.chuong,chua:[...U.chua],nga:U.nga,gio:U.gio}),rn(e))},R=T=>{e.biet[T]=(e.biet[T]||0)+1},X=T=>(T-r.c.x)/14,st=T=>{e.rung&&(r.c.rung=La(r.c.rung,T))},nt=(T,pt)=>{if(p.kieu==="cham"&&e.rung&&navigator.vibrate)try{navigator.vibrate(pt)}catch{}},dt=(T,pt)=>T===xi?[[.16,.17,.22],2764088]:T===He?[[.75,.9,1.05],11066608]:T===Ki?[[.95,.92,.85],15788244]:T===ti?[[.4,.2,.08],4858896]:T===wi?[[.95,.4,.35],13650490]:pt>98&&pt<152?[[.95,1,1.1],14674677]:[[.72,.56,.4],10118710];function lt(){for(let T of U.sk){let pt=dt(T.m??Xt,U.y);switch(T.k){case"phong":d.phat("phong",{to:.7}),a.nem=1;break;case"can":p.kieu==="cham"&&e.anDi===null&&++G>=14&&(e.anDi=1,p.an(1),rn(e),tt="Nút đi ẩn rồi, bật lại trong Tạm dừng",Q=4.5),d.phat("can",{x:X(T.x),to:.95}),T.vat==="rau"?d.phat("rau"):T.vat||(h.bui(T.x,T.y,T.nx,T.ny,7,.6,pt[0]),h.manh(T.x,T.y,T.nx,T.ny,5,.6,pt[1]),T.m===He&&d.phat("bang",{to:.6})),gt=.035,Ze.can1||R("can"),T.vat==="cuoi"&&(u.noi("Khoan khoan khoan...",2.4),d.phat("ren",{cao:1.2}));break;case"keng":(St[1]=(St[1]||0)+1)<5&&(tt=T.m===Ki?"Men răng trơn lắm, tìm chỗ sâu mà cắn":"Đá đen cứng quá, cắn không nổi",Q=1.8),d.phat("keng",{x:X(T.x),to:.8}),h.lua(T.x,T.y,T.nx,T.ny),st(.18);break;case"hut":(St[0]=(St[0]||0)+1)<6&&(tt="Xa quá, răng không tới",Q=1.6),d.phat("keng",{to:.2,cao:1.7});break;case"nha":d.phat("lo",{to:.16,cao:1.6}),U.dat<=0&&Vn(U.vx,U.vy)>9&&(a.lonNhao(-(U.vx>=0?1:-1)*6.5),d.phat("vai",{to:.5}));break;case"hat":{d.phat("dau",{to:1}),d.phat("lo",{to:.55}),cs()<.6&&d.phat("cu",{to:.55,tre:.12}),st(T.m===wi?1.05:.85),nt(1,40),gt=.075,h.bui(T.x,T.y,T.dx,T.dy,20,1.5,pt[0]),h.manh(T.x,T.y,T.dx,T.dy,14,1.2,pt[1]),a.lonNhao((T.dx>=0?-1:1)*9.5),R("hat"),Lt=it,(xe<1||cs()<.22&&u.hang.length===0)&&(u.noi(op[xe%op.length],1.6),xe++);break}case"tuot":d.phat("tuot"),h.bui(T.x,T.y,0,1,8,.7,[.8,.95,1.1]);break;case"va":T.v>6&&(d.phat("va",{to:fi(1,T.v/16),x:X(T.x)}),h.bui(T.x,T.y,T.nx,T.ny,fi(16,T.v|0),fi(1.4,T.v/13),dt(Xt,U.y)[0]),T.v>11&&st(fi(.55,T.v/34)));break;case"dap":d.phat("dap"),d.phat("cu",{to:.8,cao:.9}),st(.8),nt(1,60),h.manh(U.x,U.y-.5,0,1,10,.8,dt(Xt,U.y)[1]),gt=.06;break;case"het":if(T.loai==="thu"){d.phat("bat"),d.phat("thu",{tre:.2}),h.lapLanh(T.x,T.y,.9,34),st(.5),gt=.09,R("nho");let Ct=c.thu.find(oe=>oe.v.id===T.id);Ct&&(Ct.vui=2.2),u.soRang(U.chua.length),u.chuong("Chỉ dài thêm "+Math.round(Yt.themTam*10)+" m!"),C()}else T.loai==="rau"&&(d.phat("nho"),d.phat("dau",{to:.6,cao:1.3}));break;case"chuong":{let Ct=c.chuong[T.i];Ct.v=9*(U.vx>=0?1:-1)+2,d.phat("chuong",{to:1,lech:0}),d.phat("chuong2",{to:.4,tre:.42,lech:0}),h.lapLanh(t.chuong[T.i].x,t.chuong[T.i].y+1.4,-.3,26),u.chuong(t.chuong[T.i].ten),ap[T.i]&&ii(1.5,()=>s==="choi"&&l.t<0&&u.noi(ap[T.i],2.8)),C(),A.luu();break}case"roi":d.phat("hoet",{to:.5,cao:.8}),u.den(1,0),ii(.13,()=>u.den(0,.45)),a.dat0(),r.c.x=U.x,r.c.y=U.y+1,L=U.x,F=U.y,C();break}}U.sk.length=0}let D=T=>`<kbd>${T}</kbd>`;function et(){let T=null,pt=30,Ct=null,oe=0;if(s==="choi"&&!U.xong&&it-xt>3.4&&U.r.vat?.loai!=="thu"&&U.y<199){let Zn=(t.chuong[U.chuong]?.y??-9)-11;for(let ki of t.vat)if(ki.loai==="thu"&&(ki.id==="de"||(e.biet.hat||0)>1)&&!U.chua.includes(ki.id)&&ki.y>Zn&&ki.y>U.y-13&&ki.y<U.y+17){let on=Vn(ki.rx-U.x,ki.ry-U.y);ki===At&&on<32&&(Ct=ki,oe=on),on<pt&&(pt=on,T=ki)}}if(Ct&&pt>oe*.6&&(T=Ct),At=T,!T)return u.moc(null);let be=innerWidth,ie=innerHeight,Ne=p.kieu==="cham",Ti=q.set(T.rx,T.ry+1.25,.8).project(r.cam),Ft=(Ti.x+1)/2*be,qe=(1-Ti.y)/2*ie;u.moc(T,Ft,qe,be,ie,!Ne||p.anDi?80:be<ie?250:Ft<240?172:80)}let At=null,G=0,tt="",Q=0,ct=0,ot=-9,ht=0,St=[];function ee(){if(Q>0&&s==="choi")return tt;if(s!=="choi"||U.xong)return"";let T=e.biet,pt=U.r,Ct=p.kieu,oe=pt.tt==="can"&&pt.cang&&U.dat<=0,be=Ct==="cham"?"Giữ ngón tay":Ct==="cam"?"Giữ "+D("A"):D("Giữ chuột");if(U.y>199)return pt.tt==="can"||Vn(2.4-U.x,204.7-U.y)>8.2+U.chua.length*Yt.themTam?"":be+" vào cục sâu đỏ trên đỉnh, đừng thả!";if((T.nho||0)<2){for(let ie of t.vat)if(ie.loai==="thu"&&!U.chua.includes(ie.id)&&Vn(ie.rx-U.x,ie.ry-U.y)<7.5)return pt.vat===ie?"Giữ chặt!":be+" vào răng "+ie.ten.toLowerCase()+": chỉ dài thêm "+Math.round(Yt.themTam*10)+" m"}if(p.anDi&&Ct==="cham")return U.chuong<0&&(T.hat||0)<1?pt.tt==="can"?"Đừng thả, chờ núi giật mình!":be+" xuống đất":"";if(U.chuong<0){let ie=Ct==="cham"?"Nút tròn: đi, và lái lúc đang bay":Ct==="cam"?"Cần trái: đi, và lái lúc đang bay":D("A")+" "+D("D")+" đi, và lái lúc đang bay",Ne=it-ct;if((T.hat||0)<1)return pt.tt==="can"?"Đừng thả, chờ núi giật mình!":be+" xuống đất";if((T.di||0)<1)return ie;if(U.dat>0&&pt.tt!=="can"){if(U.y<6.5&&U.x<10.5&&Ne>5)return"Cắn đất, bay lên thì lái sang phải";if(U.y>6.5&&U.y<8&&Ne>5)return U.x<14.2?"Cắn bệ đất này, bay lên thì lái sang phải":"Lùi về bệ đất vàng rồi cắn xuống";if(U.x<0&&U.y>11&&Ne>3)return"Cắn đất, bay lên thì lái sang trái";if(U.y>11&&U.y<13&&Ne>6||U.y>15&&Ne>6)return"Bay sang trái, cắn mép đá bên kia"}}return it-ct>28&&it-ct<34&&U.dat>0?"Mũi tên chỉ hướng núi sẽ hất":U.chuong<0&&U.x>4&&U.y<7.5&&U.y>3&&(T.hat||0)<3?pt.tt==="can"?"Đừng thả, chờ núi giật mình!":"Cắn xuống đất cho núi hất lên":oe&&(T.du||0)<2?Ct==="cham"?"Gạt nút tròn để đu":Ct==="cam"?"Gạt cần trái để đu":D("A")+" "+D("D")+" để đu":oe&&U.y>48&&U.y<100&&(T.giu||0)<2?Ct==="cham"?"Kéo nút tròn xuống: treo yên, không bị kéo lên":Ct==="cam"?D("B")+" treo yên, không bị kéo lên":D("S")+" treo yên, không bị kéo lên":""}function at(T){it+=T;for(let Ft of p.sk.splice(0))if(Ft==="dung")zt("dung");else if(Ft==="kieu")document.getElementById("ui").className=p.kieu;else if(Ft==="ok"&&s!=="choi")document.activeElement?.click?.();else if(Ft==="len"||Ft==="xuong"){let qe=[...document.querySelectorAll(".lop.hien .nut button,.lop.hien .the")],Zn=qe.indexOf(document.activeElement);qe.length&&qe[(Zn+(Ft==="len"?-1:1)+qe.length)%qe.length].focus()}if(s==="dung")return;for(let Ft=Qe.length-1;Ft>=0;Ft--)(Qe[Ft][0]-=T)<=0&&Qe.splice(Ft,1)[0][1]();j=p.doc(z,U);let pt=cn[t.ham];k.may&&(j=k.may(U)||j);let Ct=1;if(l.t>=0&&l.t<1.25&&(Ct=.3),U.xong&&l.t<0&&l.bat(),l.t<1.25)for(gt>0&&(gt-=T,Ct=.04),Ut+=fi(T,.1)*Ct;Ut>=Yt.dt;){Ut-=Yt.dt,L=U.x,F=U.y,H=U.r.x,w=U.r.y;let Ft=U.nga;k.tung&&(j=k.tung(U)||j),s==="choi"?ks(t,U,j):(U.t+=Yt.dt,ks(t,U,{can:!1,ax:1,ay:.4,x:0})),k.ghi&&k.ghi(U,j),U.sk.length&&lt(),U.nga>Ft&&(L=U.x,F=U.y)}let oe=Ut/Yt.dt;N.x=L+(U.x-L)*oe,N.y=F+(U.y-F)*oe,(U.r.tt==="bay"||U.r.tt==="ve"||U.r.tt==="can"&&U.r.vat)&&Vn(U.r.x-H,U.r.y-w)<1.5?(E.x=H+(U.r.x-H)*oe,E.y=w+(U.r.y-w)*oe):(E.x=U.r.x,E.y=U.r.y),N.r=E;let ie={huongHat:ms,caoPx:r.h*r.tl,net:r.net},Ne=Vn(j.ax,j.ay)||1;ie.nhin=[j.ax/Ne,j.ay/Ne];let Ti=fi(1,Ne/6);if(ie.nhinMay=[ie.nhin[0]*Ti,ie.nhin[1]*Ti],s==="choi"&&!U.xong&&U.r.tt==="nghi"){let Ft=fs(t,U,pt,j.ax,j.ay,j.cham?Yt.hoTroCham:Yt.hoTro);if(Ft){if(Ft.duoc&&!Ft.vat){let qe=t.dh.phap(Ft.x,Ft.y);Ft.huong=ms(qe[0],qe[1])}ie.ngam=Ft}p.kieu==="cham"&&!p.ngon&&(ie.ngam=null)}if(s==="mo"){let Ft=r.w/r.h<1,qe=e.xongLan>0;ie.toi=Ft?[U.x+.4,U.y+(qe?7.4:4.2)]:[U.x-6.4,U.y+(qe?1.6:2.6)],ie.xa=Ft?1:.86,ie.nhin=[.75,.75],ie.lac=.1+ag(it*.12)*.12,ie.an=!1}if(U.r.tt==="can"&&U.r.vat&&U.r.vat.loai!=="rau"&&U.r.vat.loai!=="chim"&&(ie.rung=fi(1,U.r.gio/U.r.han)),U.r.vat?.loai==="cuoi"&&(ie.xa=.85-.2*fi(1,U.r.gio/5),st(.2+.5*U.r.gio/5)),U.y>176&&U.y<205&&!U.xong&&!ie.xa&&(ie.xa=1.12),U.r.tt==="can"&&!U.r.vat&&U.r.m!==He&&(ie.xa=(ie.xa||1)-.05*fi(1,U.r.gio/U.r.han)),l.t>=0&&l.mot(T,N,ie),Et(T,j),k.mu||r.mot(N,T,ie),u.mot(T),s==="choi"){let Ft=Math.max(...Va.map((qe,Zn)=>U.y>=qe.y-1.5?Zn:0));if(Ft>Bt?(U.dat>0||Bt<0)&&(Bt=Ft,l.t<0&&(xt=it,u.chang("Chặng "+(Ft+1),Va[Ft].ten),d.nhac(Ft+1))):Ft<Bt-1&&(Bt=Ft),u.soCao(U.y*10),!U.xong&&(U.dat>0||U.r.tt==="can")){let qe=A.leo(U.y*10);qe&&u.chuong("Vượt "+qe+"!")}rt+=T,rt>8&&(rt=0,C()),U.r.tt==="can"&&U.r.cang&&U.dat<=0&&j.x&&(Gt+=T,Gt>.9&&(Gt=-1,R("du"))),U.r.tt==="can"&&j.tha&&U.dat<=0&&(Ke+=T,Ke>.8&&(Ke=-2,R("giu"))),(U.y>ot+.6||U.y<ot-14)&&(ot=U.y,ct=it),Q-=T,j.x&&(e.biet.hat||0)>0&&(ht+=T,ht>.7&&(ht=-1e9,R("di"))),p.can2&&Ha(p.can2.x)>.3&&(G=-1e9),u.nhac(ee()),U.y<5&&(Ze.mat=0),c.daMo&&!Ze.mat&&!U.xong&&U.r.vat?.loai!=="cuoi"&&(Ze.mat=1,st(.5),d.phat("ren",{cao:.7,to:1.2}),u.noi("Ơ. Bác sĩ bé thế này á?",2.8))}else u.nhac("");et()}function Et(T,pt){if(!d.c&&!d.so)return;let Ct=U.r,oe=Vn(U.vx,U.vy),be=U.y,ie=uU(U.t),Ne=La(0,1-Ha(be-126)/26),Ti=Ne*Ha(ie);if(d.nen(fi(.75,.05+(U.dat>0?0:oe/30)+be/1500+Ti*.55),l.t>1?0:La(0,.42-be/220),.75+oe/45+Ti*.35,s==="dung"?1:0),Ne>.02&&l.t<0&&(ie>.04&&vt<=.04&&d.phat("ngay",{to:Ne*1.1,lech:.02}),ie<-.03&&vt>=-.03&&d.phat("tho",{to:Ne*.7})),vt=ie,Ct.tt==="can"&&Ct.v>.5&&!pt.tha&&Vn(U.vx,U.vy)>1.2&&(ft+=Ct.v*T,ft>.46&&(ft=0,d.phat("cot",{to:.16,cao:1+fi(.5,Ct.gio*.3)}))),Ct.tt==="can"){let Ft=Ct.gio/Ct.han;Ft>.4&&(!Ct.vat||Ct.vat.loai==="thu"||Ct.vat.loai==="cuoi")&&Ct.m!==He&&(Be-=T,Be<=0&&(Be=.11-Ft*.06,d.phat("cot",{to:.2+Ft*.3,cao:1.7+Ft*.6}))),Ct.vat?.loai==="cuoi"&&cs()<T*2.4&&d.phat("tiu",{to:.8,cao:.6+Ft*.6})}if(U.dat>0){let Ft=Math.floor(a.buocChan/og);Ft!==yt&&(yt=Ft,Ha(U.vx)>.5&&d.phat(be>150?"men":be>98?"tuyet":"co",{to:.5}))}s==="mo"&&(qt-=T,qt<=0&&(qt=9+cs()*5,d.phat("ren",{to:.8}),st(.3),innerWidth>innerHeight&&u.noi(bi?"Ư... ư... đau quá...":["Ư ư...","Ai cứu với...","Nhức quá..."][cs()*3|0],2.6),bi=!1))}document.getElementById("ui").className=p.kieu,addEventListener("pointerdown",()=>{d.mo(),d.nhac(d.muon||1)},!0),addEventListener("keydown",()=>d.mo(),!0),addEventListener("beforeunload",C),document.addEventListener("visibilitychange",()=>{document.hidden&&s==="choi"&&!U.xong&&!n&&zt("dung")}),p.an(e.anDi),r.r.compile(r.S,r.cam),ci();let wt=0,It=T=>{if(requestAnimationFrame(It),k.tay)return;let pt=wt?T-wt:16.7;wt=T,at(fi(.1,pt/1e3)),s!=="dung"&&v(pt)};requestAnimationFrame(It),Object.defineProperties(k,Object.getOwnPropertyDescriptors({man:t,d:e,get s(){return U},get tt(){return s},vao:()=>j,get muc(){return m},set muc(T){m=T,S=!0,K()},khoa(){S=!0},khung:at,lam:zt,nhap:p,ket:l,S:Yt,buoc:ks,ngam:fs,dat(T,pt,Ct={}){Object.assign(U,{x:T,y:pt,vx:0,vy:0},Ct),U.r.tt="nghi",U.r.moc=[],L=T,F=pt,a.dat0(),r.c.x=T,r.c.y=pt;for(let oe=t.chuong.length-1;oe>=0;oe--)if(t.chuong[oe].y<=pt){U.chuong=La(U.chuong,oe);break}},t:performance.now()-B})),window.__g=k})();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
