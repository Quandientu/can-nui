(()=>{var iU={dt:.008333333333333333,g:21,bk:.5,tam:8.2,themTam:.6,bay:52,ve:60,thu:7.2,thuNhanh:26,Lmin:.8,di:4.4,diGia:34,du:9.5,trenKhong:7.5,vmax:25,dau:1.6,hat:15.2,hatDo:20,bang:.85,chun:62,chunCan:1.6,rau:3.2,nam:13.5,namMax:21,thach:9,thachMax:19,thachHat:17,thachDau:.7,bong:19,nguDau:17,roiXa:12,hoTro:.16,hoTroCham:.3},oB=0,NU=1,At=2,QU=3,Vt=4,jU=5,Ws=6,Pe=7,Sh=[!0,!1,!0,!1,!0,!0,!0,!0],Mi={nhua:{ten:"Răng nhựa",ta:"Hàm cũ của cụ, cái gì cũng vừa phải"},tho:{ten:"Răng thỏ",ta:"Thả ra là bật nhảy. Chỉ hơi ngắn",nhay:9.5,tam:.88},ca:{ten:"Răng cá mập",ta:"Cắn được cả đá đen, kéo vèo vèo. Chỉ hơi ngắn",den:!0,keo:1.75,tam:.88},ma:{ten:"Răng ma cà rồng",ta:"Rơi thì lượn như dơi. Núi hất yếu hơn",luon:.36,hat:.96},cot:{ten:"Răng cót",ta:"Chỉ co giãn như dây chun, nảy tưng tưng",chun:!0,keo:.8},vang:{ten:"Răng vàng",ta:"Núi hất như pháo. Cụ nặng, đu chậm",hat:1.28,du:.6,g:1.12}};var ra=(e,B)=>{let U=e*374761393+B*668265263|0;return U=Math.imul(U^U>>>13,1274126177),((U^U>>>16)>>>0)/4294967295};function Jh(e,B){let U=Math.floor(e),t=Math.floor(B),i=e-U,A=B-t;return i=i*i*(3-2*i),A=A*A*(3-2*A),(ra(U,t)*(1-i)+ra(U+1,t)*i)*(1-A)+(ra(U,t+1)*(1-i)+ra(U+1,t+1)*i)*A}function d8(e,B,U){let t=1e9,i=!1;for(let A=0,s=e.length,n=s-1;A<s;n=A++){let a=e[A][0],r=e[A][1],d=e[n][0]-a,o=e[n][1]-r,c=B-a,h=U-r,p=(c*d+h*o)/(d*d+o*o);p=p<0?0:p>1?1:p;let I=c-d*p,Z=h-o*p,k=I*I+Z*Z;k<t&&(t=k),r>U!=e[n][1]>U&&B<(e[n][0]-a)*(U-r)/(e[n][1]-r)+a&&(i=!i)}return t=Math.sqrt(t),i?-t:t}var da=class{constructor(B){this.khoi=B,this.o=new Map,B.forEach((U,t)=>{let i=1e9,A=1e9,s=-1e9,n=-1e9;for(let[r,d]of U.p)i=Math.min(i,r),A=Math.min(A,d),s=Math.max(s,r),n=Math.max(n,d);U.hop=[i,A,s,n];let a=5+U.r;for(let r=Math.floor((A-a)/4);r<=Math.floor((n+a)/4);r++)for(let d=Math.floor((i-a)/4);d<=Math.floor((s+a)/4);d++){let o=d+r*4096;this.o.has(o)||this.o.set(o,[]),this.o.get(o).push(U)}}),this.m=0,this.k=null}d(B,U){let t=this.o.get(Math.floor(B/4)+Math.floor(U/4)*4096),i=5;if(!t)return i;let A=null;for(let s of t){let n=d8(s.p,B,U)-s.r;n<i&&(i=n,A=s)}if(!A)return i;if(this.m=A.m,this.k=A,i<1.2&&i>-1.2){let s=A.go??.22;i+=((Jh(B*.55+31,U*.55+7)-.5)*1.5+(Jh(B*1.7,U*1.7+50)-.5)*.6)*s}return i}phap(B,U){let i=this.d(B+.06,U)-this.d(B-.06,U),A=this.d(B,U+.06)-this.d(B,U-.06),s=Math.hypot(i,A)||1;return[i/s,A/s]}tia(B,U,t,i,A,s=0){let n=s;for(let a=0;a<160&&n<A;a++){let r=B+t*n,d=U+i*n,o=this.d(r,d);if(o<.02)return{x:r,y:d,t:n,m:this.m};n+=Math.max(o*.75,.025)}return null}};var{sin:$i,cos:Ye,max:BA,PI:ie,sqrt:o8,abs:Nh,floor:c8}=Math,De=(e,B,U,t,i,A,s)=>{let n=i-e,a=A-B,r=n*U+a*t,d=n*n+a*a-r*r;return r<0||d>s*s?null:BA(0,r-o8(s*s-d))},jh={de:[.27,1.14],khi:[.15,.9],trau:[.24,.98],coc:[.25,1],"cu-meo":[.26,.99],tuyet:[.07,1.14],heo:[.31,1.07],"ha-ma":[.27,1.06],chui:[.28,1.1],nhim:[.23,1],"ky-nhong":[.2,1.1],rong:[.2,1],kien:[.27,1.28],gau:[.21,1.28],soc:[.54,1.29],tho:[.25,1.3],meo:[.27,1.31],"ca-sau":[.44,1.36]},h8={de:"Dê",khi:"Khỉ",trau:"Trâu",coc:"Cóc","cu-meo":"Cú",tuyet:"Người tuyết",heo:"Heo","ha-ma":"Hà mã",chui:"Chuột chũi",nhim:"Nhím","ky-nhong":"Kỳ nhông",rong:"Rồng con",kien:"Kiến",gau:"Gấu",soc:"Sóc",tho:"Thỏ",meo:"Mèo","ca-sau":"Cá sấu"};function CA(){let e=[],B=[],U=[],t=[],i=(l,K,M=.35,m={})=>{e.push({m:l,p:K,r:M,...m})},A=(l,K,M,m,u=1.6,q=0,$)=>{let C=M-K,J=.35,N=K+J,g=M-J,G=m-J;q<0?i(l,[[N-2,G],[g,G],[g-.2,G-u*.35],[g-C*.35,G-u*.8],[N-2,G-u*1.7]],J,$):q>0?i(l,[[g+2,G],[N,G],[N+.2,G-u*.35],[N+C*.35,G-u*.8],[g+2,G-u*1.7]],J,$):i(l,[[N,G],[g,G],[g-.15,G-u*.4],[g-C*.25,G-u],[N+C*.3,G-u*1.05],[N+.1,G-u*.45]],J,$)},s=(l,K,M,m,u,q=.35,$)=>i(l,[[K+q,M+q],[m-q,M+q],[m-q,u-q],[K+q,u-q]],q,$),n=(l,K,M=.55)=>i(Vt,[[l-M*.7,K-M*.5],[l+M*.7,K-M*.5],[l+M*.5,K+M*.2],[l-M*.5,K+M*.2]],.42,{go:0}),a=(l,K,M,m=0)=>U.push({x:l,y:K,ten:M,tren:m}),r={go:.16};return{K:e,V:B,C:U,G:t,k:i,go:A,hop:s,not:n,chuong:a,D12:r,vach:l=>i(NU,l,.4,r),thu:(l,K,M,m,u=1)=>B.push({loai:"thu",id:l,con:K,ten:h8[K],x:M,y:m,huong:u,rx:M+u*jh[K][0],ry:m+jh[K][1],an:q=>q.chua.includes(l),cham(q,$,C,J,N){return De($,C,J,N,this.rx,this.ry,.6)},vitri(){return[this.rx,this.ry]},han:()=>1.5,khongThu:!0,het(q){return q.chua.push(l),[u*9,10]}}),rau:(l,K,M)=>{let m=B.length;B.push({loai:"rau",id:m,x:l,y:K,h:M,chun:!0,an:u=>(u.dut?.[m]||-9)>u.t-5,cham(u,q,$,C,J){if(Nh(C)<.02)return null;let N=(l-q)/C;if(N<.3)return null;let g=$+J*N;return g<K-.4&&g>K-M-.25?N:null},vitri(u,q){return[l,q.yc]},can(u,q){q.yc=q.y},han:()=>3.2,het(u){return u.dut={...u.dut||{},[m]:u.t},null}})},chim:(l,K,M,m,u,q=0)=>B.push({loai:"chim",id:B.length,x0:l,y0:K,x1:M,y1:m,chu:u,pha:q,o($){let C=($/u+q)*2*ie,J=(1-Ye(C))/2;return[l+(M-l)*J,K+(m-K)*J+$i(C*3)*.25,(M-l)*$i(C)/2*2*ie/u,(m-K)*$i(C)/2*2*ie/u]},cham($,C,J,N,g){let G=this.o($.t);return De(C,J,N,g,G[0],G[1],.75)},vitri($){return this.o($.t)},han:()=>u*.62,het(){return null}}),bong:(l,K,M,m=3.4,u=0,{len:q=3.6,giu:$=2.6,kieu:C="bong"}={})=>{let J=B.length,N=(M-K)/q;B.push({loai:"bong",kieu:C,id:J,x:l,y0:K,y1:M,chu:m,pha:u,song:N,bk:.85,qua(g,G){let z=g-(G+u)*m;return z<0||z>N?null:z},o(g,G){return[l+$i(G*1.7+J)*.35,K+G*q,Ye(G*1.7+J)*.6,q]},moi(g){let G=[],z=c8(g.t/m-u);for(let f=z;f>=0&&f>z-8;f--){let b=this.qua(g.t,f);if(b===null)break;g.vo?.[J]!==f&&G.push([f,b])}return G},cham(g,G,z,f,b){let y=null;this._n=-1;for(let[W,v]of this.moi(g)){let BB=this.o(g.t,v),aB=De(G,z,f,b,BB[0],BB[1],.95);aB!==null&&(y===null||aB<y)&&(y=aB,this._n=W)}return y},can(g,G){let z=9,f=0;for(let[y,W]of this.moi(g)){let v=this.o(g.t,W),BB=Math.hypot(v[0]-G.x,v[1]-G.y);BB<z&&(z=BB,f=y)}G.nb=f;let b=this.qua(g.t,f)??0;G.han=Math.min($,N-b)},vitri(g,G){let z=this.qua(g.t,G.nb);return this.o(g.t,z??N)},han:()=>$,het(g,G){return g.vo={...g.vo||{},[J]:G.nb},[g.vx*.7,BA(g.vy,0)*.4+11]},nha(g,G){g.vo={...g.vo||{},[J]:G.nb}}})},quay:(l,K,M,m=4,u=5,q=1,$=0)=>B.push({loai:"quay",id:B.length,x:l,y:K,R:M,n:m,chu:u,chieu:q,pha:$,goc(C,J){return q*2*ie*(C/u+$)+J*2*ie/m},o(C,J){let N=this.goc(C,J),g=q*2*ie/u;return[l+Ye(N)*M,K+$i(N)*M,-$i(N)*M*g,Ye(N)*M*g]},cham(C,J,N,g,G){let z=null;for(let f=0;f<m;f++){let b=this.o(C.t,f),y=De(J,N,g,G,b[0],b[1],.85);y!==null&&(z===null||y<z)&&(z=y)}return z},can(C,J){let N=9;for(let g=0;g<m;g++){let G=this.o(C.t,g),z=Math.hypot(G[0]-J.x,G[1]-J.y);z<N&&(N=z,J.nb=g)}},vitri(C,J){return this.o(C.t,J.nb||0)},han:()=>u*1.25,het(){return null}}),may:(l,K,M=1.2)=>{let m=B.length,u=q=>{q.tan={...q.tan||{},[m]:q.t}};B.push({loai:"may",id:m,x:l,y:K,b:M,an:q=>(q.tan?.[m]??-9)>q.t-3.2,o(q){return[l+$i(q*.8+m)*.35,K+$i(q*1.1+m*2)*.22]},cham(q,$,C,J,N){let g=this.o(q.t);return De($,C,J,N,g[0],g[1],M*.9)},vitri(q){return this.o(q.t)},han:()=>1.35,het(q){return u(q),[q.vx,BA(q.vy,0)+3]},nha(q,$){$.gio>.25&&u(q)}})},den:(l,K,M,m=.9,u=3.6,q=0)=>B.push({loai:"den",id:B.length,x:l,y:K,dai:M,bien:m,chu:u,pha:q,goc($){return m*$i(2*ie*($/u+q))},o($){let C=2*ie/u,J=this.goc($),N=m*C*Ye(2*ie*($/u+q));return[l+$i(J)*M,K-Ye(J)*M,Ye(J)*M*N,$i(J)*M*N]},cham($,C,J,N,g){let G=this.o($.t);return De(C,J,N,g,G[0],G[1],.95)},vitri($){return this.o($.t)},han:()=>u*1.3,het(){return null}}),ray:(l,K=9,M=9)=>{let m=[0];for(let q=1;q<l.length;q++)m.push(m[q-1]+Math.hypot(l[q][0]-l[q-1][0],l[q][1]-l[q-1][1]));let u=m[m.length-1];B.push({loai:"ray",id:B.length,p:l,v:K,dai:u,o(q){let $=1;for(;$<l.length-1&&m[$]<q;)$++;let C=BA(0,Math.min(1,(q-m[$-1])/(m[$]-m[$-1]))),J=l[$-1],N=l[$],g=m[$]-m[$-1];return[J[0]+(N[0]-J[0])*C,J[1]+(N[1]-J[1])*C,(N[0]-J[0])/g*K,(N[1]-J[1])/g*K]},cham(q,$,C,J,N){let g=null;for(let G=1;G<l.length;G++){let[z,f]=l[G-1],b=l[G][0]-z,y=l[G][1]-f,W=J*y-N*b;if(Nh(W)<1e-6)continue;let v=((z-$)*y-(f-C)*b)/W,BB=((z-$)*N-(f-C)*J)/W;v>.3&&BB>=0&&BB<=1&&(g===null||v<g)&&(g=v)}return g},can(q,$){let C=9;for(let J=1;J<l.length;J++){let[N,g]=l[J-1],G=l[J][0]-N,z=l[J][1]-g,f=m[J]-m[J-1],b=BA(0,Math.min(1,(($.x-N)*G+($.y-g)*z)/f/f)),y=Math.hypot(N+G*b-$.x,g+z*b-$.y);y<C&&(C=y,$.q0=m[J-1]+f*b)}$.han=BA(.15,(u-$.q0)/K)},vitri(q,$){return this.o(Math.min(u,$.q0+$.gio*K))},han:()=>u/K,het(){let q=this.o(u);return[q[2]*.9,BA(0,q[3])*.6+M]}})},cuoi:(l,K,M=.7)=>B.push({loai:"cuoi",id:"cuoi",x:l,y:K,an:m=>m.xong,cham(m,u,q,$,C){return De(u,q,$,C,l,K,M)},vitri(){return[l,K]},khongThu:!0,han:()=>5,het(m){return m.xong=!0,[0,12]}}),DA:oB}}var{sin:Gh,PI:zh}=Math,{K:p8,V:Z8,C:m8,G:Oh,k:pt,go:qU,hop:Lt,not:Es,chuong:Wi,D12:Xs,vach:st,thu:SA,rau:Me,chim:yh,cuoi:k8}=CA();pt(oB,[[-60,-40],[3,-40],[3,-.4],[-9,-.4],[-14,.4],[-19,2.6],[-26,4],[-60,7]],.4);Lt(oB,2.6,-40,11,3.1,.4);Lt(NU,10.5,-40,40,6.5,.4,Xs);Lt(oB,11,5.4,13.9,6.9,.4);st([[23,6],[60,6],[60,30],[21.6,30],[22.6,20],[24,14]]);qU(oB,14.8,19.6,11.4,1.5,0);qU(oB,1.2,8.8,15.6,1.9,0);st([[-60,9.4],[-17,8.2],[-12.4,9.4],[-11.2,12],[-11.6,14],[-60,14]]);st([[-60,5],[-26,4],[-25,10],[-60,10]]);Lt(oB,-34,13.4,-9.8,15.8,.4);Wi(-13,15.8,"Mắt cá");qU(oB,-8.8,-4,12.1,1.4,0);qU(oB,-7,-3,20,1.5,0);Lt(NU,1.4,21.8,8,23.8,.4,Xs);qU(oB,12.5,18,21.2,1.7,0);qU(oB,9.6,13.8,32.8,1.7,0);st([[-60,15],[-15,15],[-13,20],[-14.5,25],[-12,31],[-60,31]]);qU(oB,-4.6,3.4,32,2,0);Wi(-.6,32,"Đầu gối");st([[-60,30],[-12.6,30],[-11,40],[-60,41]]);st([[27.4,34],[60,34],[60,45],[16.8,45],[16.4,42.6],[19.4,39.4],[26.6,39]]);Lt(oB,19.6,29,60,34.4,.4);Lt(oB,15.4,44.4,60,46.2,.4);qU(oB,7.2,10.6,37,1.3,0);qU(oB,-6.6,-2.4,43,1.5,0);qU(oB,4,7.6,49.6,1.3,0);Wi(20,46.2,"Thắt lưng");st([[-60,40],[-14,40],[-12,46],[-13,53],[-60,53]]);Lt(NU,-2.6,55,9.8,57,.45,Xs);pt(oB,[[-60,52],[-13.4,52],[-8.8,54.4],[-9.6,57],[-60,57.6]],.4);st([[24,46],[60,46],[60,63],[21.6,63],[20.4,58],[22.8,52]]);qU(oB,-8.6,-5,50.2,1.3,0);Es(-10.6,58);qU(oB,-7.4,-4.4,61,1.2,0);qU(oB,-5,1.6,65.4,1.8,0);Wi(-1.8,65.4,"Cằm");Lt(NU,3.6,72.6,24,74.8,.45,Xs);st([[21.8,62],[60,62],[60,84],[21,84],[20.2,78]]);qU(oB,14.4,19,65,1.4,0);qU(oB,-2.4,1.4,79,1.4,0);Es(17.2,75.2);st([[-60,58],[-22,58],[-21,62.4],[-15,63.6],[-13.4,68],[-14.6,76],[-60,77]]);qU(oB,-9.6,-5.2,73.4,1.5,0);qU(oB,9,15,86,1.8,0);Wi(12.4,86,"Môi dưới");Lt(NU,-5.8,91.4,5.6,93.6,.45,Xs);st([[20.4,84],[60,84],[60,98.6],[20,98.6],[18,94.6],[21,89]]);qU(oB,-14.4,-9.4,90.2,1.6,0);st([[-60,77],[-16,77],[-15.4,88],[-16.4,100],[-60,100]]);qU(oB,-11.2,-6.2,97.3,1.3,0);qU(oB,-2,2.2,84.4,1.3,0);qU(oB,-4.4,4.8,102.2,2,0);Wi(.4,102.2,"Ria mép");qU(At,9.4,14,107,1.5,0);st([[27.6,98],[60,98],[60,112],[19,112],[18.4,109],[20,106.6],[26.8,106.2]]);Lt(At,17.8,98.4,60,101.4,.4);qU(oB,6.8,11.2,117.4,1.6,0);qU(oB,1.4,5,109.4,1.3,0);st([[-60,100],[-17.6,100],[-16,108],[-17,113],[-60,113]]);qU(At,-6.4,-1.4,113.4,1.5,0);Lt(oB,-40,112.4,-13.4,115.2,.45);Wi(-16.6,115.2,"Khoé môi");st([[-10.8,119],[-7.6,118],[-6.8,125],[-7.4,133],[-10.6,133.6],[-11.8,126]]);st([[-.6,121.4],[3.2,122.4],[4.2,127],[3,133.6],[-.8,133],[-1.6,126]]);qU(oB,-.6,3.4,135.2,1.5,0);qU(oB,6.6,11.4,136.4,1.6,0);st([[20.6,112],[60,112],[60,136],[19.4,136],[18.6,130],[21.6,121]]);Lt(oB,17.2,135.4,60,137.6,.45);Wi(20,137.6,"Hơi ngáy");st([[-60,115],[-20,115],[-18,127],[-19.4,139],[-60,139]]);Lt(oB,-40,138.4,-17.4,140.4,.45);qU(At,6.4,10.6,143.6,1.4,0);qU(At,-7.6,-3.2,148.6,1.4,0);st([[-60,140],[-24,140],[-23,145],[-18.4,146.4],[-17,149],[-18,152],[-60,152]]);qU(oB,-20,-11.4,153.6,1.9,-1);Es(-6,156,.6);Es(-.6,157.4,.6);Es(6.4,157.2,.6);pt(oB,[[-6.8,152.4],[10,152.2],[11.8,154.2],[9.4,154.9],[6.4,154.3],[3,155],[-.4,154.4],[-3.8,154.9],[-7.4,153.9]],1.1,{loi:1,go:.1});pt(QU,[[-3.4,157],[8.6,157],[10.6,165],[11.4,173],[11,178.4],[6.8,178.6],[6.2,173.6],[-.6,172.4],[-1.6,176],[-5,176.6],[-6.4,171],[-5.8,163]],.6,{go:.06,rang:1});pt(jU,[[-6.6,164],[-5.4,163.6],[-5.2,165.8],[-6.4,166]],.45,{go:.3});pt(jU,[[-6.6,174.6],[-5.6,174.4],[-5.2,176.2],[-6,176.4]],.45,{go:.3});qU(oB,-22.6,-18.2,160.3,1.5,0);Wi(-20.4,160.3,"Kẽ răng",1);qU(oB,-16.4,-11.6,164.4,1.5,0);qU(oB,-15.8,-11.2,175.4,1.5,0);Wi(-13.4,175.4,"Nướu");pt(jU,[[-.4,172.6],[6,173.8],[5.4,174.8],[2.6,174.2],[0,173.8]],.4,{go:.3});pt(QU,[[-4.6,182.6],[-1.8,182.8],[-1.4,188],[-2.6,193],[-5.8,192],[-6.4,186]],.6,{go:.06,rang:1});pt(QU,[[7.4,184.4],[11.2,184.2],[12,190],[10.6,195.6],[7.6,196.4],[6.6,190]],.6,{go:.06,rang:1});pt(jU,[[-1.6,185.4],[-.9,185.4],[-.9,187.4],[-1.6,187.6]],.4,{go:.3});pt(jU,[[6.4,189.6],[7,189.4],[7,192],[6.4,192]],.4,{go:.3});pt(jU,[[-3.6,193],[-2.4,193],[-2.4,193.6],[-3.4,193.6]],.4,{go:.3});pt(QU,[[.2,201.6],[4.6,201.6],[5.2,203.4],[2.4,204],[-.4,203.4]],.6,{go:.06,rang:1});pt(jU,[[-1.1,202.3],[-.2,202.1],[.5,203.6],[-.4,203.6]],.45,{go:.3});pt(jU,[[4.8,202.7],[5.4,202.9],[5.1,203.6],[4.4,203.6]],.45,{go:.3});pt(jU,[[-6.7,187.6],[-6.1,187.4],[-6,189.6],[-6.5,189.6]],.4,{go:.3});pt(jU,[[1.4,200.9],[3.4,200.9],[3.2,201.4],[1.6,201.4]],.4,{go:.3});qU(oB,-13.4,-9.8,183,1.4,0);qU(jU,-7.2,-4,198.8,1.3,0,{go:.3});pt(jU,[[8,195.9],[10.2,195.5],[10,196.5],[8.4,196.8]],.4,{go:.3});var l8=[{m:QU,r:1.2,go:.2,p:[[-4.6,156],[9.6,156],[11.6,166],[12.6,180],[11.4,192],[8.4,200],[4.4,204.4],[0,204.2],[-3.6,199],[-6.2,190],[-6.8,176],[-6,165]]},{m:jU,r:.8,go:1.6,p:[[-1.2,175.4],[6.6,176],[7.2,184],[6.4,192],[4.6,197.4],[.6,197.4],[-1.6,190],[-1.6,182]]}];SA("de","de",-6.7,0,1);SA("khi","khi",25.4,34.4,-1);SA("trau","trau",-18.4,57.6,1);SA("coc","coc",25,101.6,-1);SA("cu","cu-meo",-21,140.5,1);SA("tuyet","tuyet",25,137.6,-1);Me(7.8,55,4.8);Me(3.6,55,5.6);Me(-.8,55,5);Me(8.2,72.6,6.4);Me(12.4,72.6,5);Me(-4,91.4,5.2);Me(.4,91.4,6.4);Me(4.2,91.4,6);yh(14,141.4,-4,151,9,.1);yh(-10.8,182,-9.4,191,7,.4);var fh=6.4,bh=e=>{let B=e%fh/fh;return B<.5?Gh(B/.5*zh):B<.62?0:-.45*Gh((B-.62)/.38*zh)};Oh.push({x0:-6.8,x1:-.9,y0:113.6,y1:137,luc(e){return e.x<this.x0||e.x>this.x1||e.y<this.y0||e.y>this.y1?null:[0,bh(e.t)*44]}});k8(2.4,204.7);var x8=[[[6,3.6],[12.4,7.4],[17,11.9],[5,16.1],[-13,16.4]],[[-5,20.5],[-.6,32.5]],[[9,37.5],[17.5,46.7]],[[5.8,50.1],[-6.8,50.7],[-9.6,58],[-5.9,61.5],[-1.8,65.9]],[[-7.4,73.9],[-.5,79.5],[8,75.3],[16,75.8],[12.4,86.5]],[[4.2,88],[0,84.9],[-4,88.6],[-12,90.7],[-8.7,97.8],[.4,102.7]],[[3.2,109.9],[-4,113.9],[-15,115.7]],[[-4,113.9],[1.4,135.7],[9,136.9],[18.6,138.1]],[[8.5,144.1],[-5.4,149.1],[-13,154.1]],[[-20.4,160.7]],[[-14,164.9],[-13.4,175.9]],[[-11.6,183.5],[-3.4,193.9],[-5.6,199.3],[2.4,204.7]]],I8=[{y:-99,ten:"Chân núi"},{y:48,ten:"Râu"},{y:104,ten:"Miệng ngáy"},{y:155,ten:"Chiếc răng"}],Wh={so:1,ten:"Núi Đau Răng",dinh:2047,khoi:p8,vat:Z8,chuong:m8,gio:Oh,dau:[-2.5,1],day:-20,lung:l8,moc:x8,chang:I8,nhip:bh,dich:[2.4,204.7],dungDich:199,moMat:158,thuDau:"de",nhac:[1,1,2,3,4],xongChu:"Hết đau rồi",loi:["Có con gì cắn mắt cá tôi.","Bác sĩ à? Răng tôi ở trên cơ.","Leo nhẹ thôi, thắt lưng yếu lắm.","Đừng giật râu. Đau.","Má tôi sưng to không?","Trăm năm chưa đánh răng.","Khò... khò...","Khò... ư... đau...","Ơ, dậy rồi. Tới nơi rồi à?","Nhẹ tay nhé. Tôi sợ lắm."],loiHat:["Á! Ai cắn đấy?","Đau!","Lại nữa à!","Ui da!","Buồn. Buồn. Á!","Răng ai sắc thế!"],loiMat:"Ơ. Bác sĩ bé thế này á?",loiCho:["Ư... ư... đau quá...","Ư ư...","Ai cứu với...","Nhức quá..."],loiNho:"Khoan khoan khoan..."};var{sin:oa,PI:oo,max:Fh}=Math,{K:u8,V:R8,C:M8,G:Vh,k:Rt,go:yU,hop:vt,not:co,chuong:Ei,D12:ee,vach:ti,thu:JA,chim:$8,bong:ho,cuoi:q8}=CA(),Lh=[],NA=(e,B,U=1.7,t=0)=>{Lh.push({x:e,y:B,r:U,mau:t}),Rt(Ws,[[e-U*.72,B-.95],[e+U*.72,B-.95],[e+U*.5,B-.62],[e,B-.5],[e-U*.5,B-.62]],.5,{go:0,rieng:1})},vh=[],po=(e,B,U,t,i=4.2,A=1.9,s=46,n=0,a="nuoc")=>{let r={x0:e,x1:B,y0:U,y1:t,chu:i,lau:A,pha:n,kieu:a,suc(d){let o=(d/i+n)%1*i;return o<A?oa(o/A*oo)**.6:0},sap(d){let o=(d/i+n)%1*i;return o>i-.8?1-(i-o)/.8:0},luc(d){if(d.x<e||d.x>B||d.y<U||d.y>t)return null;let o=this.suc(d.t);return o?[0,o*s]:null}};vh.push(r),Vh.push(r)};Rt(oB,[[-60,-40],[13.6,-40],[13.6,-.4],[9,-.4],[8.4,-1.4],[4.8,-1.4],[4.2,-.4],[-11,-.4],[-15,.8],[-60,2.4]],.4);po(4.6,8.6,-1.6,12.6,4.2,1.9,46);ti([[15.4,-40],[60,-40],[60,30],[17,30],[15.8,18],[16.6,8]]);yU(oB,9.6,16.4,10.4,1.6,1);vt(NU,-14,6.2,-5.4,8.2,.4,ee);yU(oB,-1.6,3.4,14.6,1.7,0);ti([[-60,1],[-18.6,1],[-16.4,9],[-17.4,16.5],[-60,16.5]]);vt(oB,-40,15.6,-8.4,18.2,.4);Ei(-12,18.2,"Gót chân");ho(-4.6,17.4,33.5,3.3,0);ho(2.4,19.5,37,3.6,.5);ti([[-60,18],[-18.4,18],[-16.8,26],[-18.8,36],[-17,46],[-17.6,53],[-60,53]]);yU(oB,6.8,11.8,26.6,1.6,0);vt(NU,-12.6,27.8,-7.2,29.6,.4,ee);ti([[18,28],[60,28],[60,52],[17.2,52],[18.8,42]]);yU(oB,8.8,19,36.4,1.9,1);Ei(13.4,36.4,"Bụng nước");yU(oB,-.4,5.6,38.4,1.7,0);po(.4,4.6,38,52.5,4,1.8,46,.4);vt(NU,7.4,46.4,14,48.4,.4,ee);yU(oB,-11.6,-7,44.6,1.4,0);vt(oB,-40,52.2,-6.4,54.4,.45);Ei(-10.4,54.4,"Cửa hang");ti([[-60,54],[-17.6,54],[-16,62],[-17.8,72],[-60,72]]);NA(-1.4,54,1.8,0);NA(5,57.6,1.7,1);NA(11.2,61,1.7,0);ti([[20.4,50],[60,50],[60,81],[21.2,81],[19.6,70],[21.4,60]]);vt(NU,-7.6,63.4,3.6,65.4,.45,ee);yU(oB,14.4,21,66,1.7,1);yU(oB,4.4,8.8,70.4,1.5,0);yU(oB,-5.8,.8,74.2,1.9,0);Ei(-2.6,74.2,"Tổ nấm");ti([[-60,72],[-16.6,72],[-14.8,80],[-16,90],[-60,90]]);NA(7.6,74.4,2.3,1);yU(oB,14,21,80.6,1.7,1);ti([[20.6,80],[60,80],[60,106],[21.4,106],[19.4,97],[21,88]]);vt(NU,-4.2,82.4,5.6,84.4,.45,ee);$8(13,86,-4.6,90.6,9,.1);NA(-9.4,85.6,1.7,0);yU(oB,6.6,10.8,91,1.4,0);vt(oB,-40,91.6,-8.2,94,.45);Ei(-12,94,"Ngã ba hang");NA(-3.2,93.4,1.7,1);yU(oB,1.4,6.2,99,1.5,0);yU(oB,8.8,13.2,103.8,1.5,0);ti([[-60,94],[-18,94],[-17,104],[-60,108]]);vt(oB,15.6,107.6,60,110.2,.45);Ei(18.6,110.2,"Cuống họng");Rt(NU,[[-60,104],[-16,104],[-12,106.2],[-7,106.9],[5.2,106.9],[7.2,107.8],[7.4,110],[6.7,110.2],[6.1,108.6],[-3,108.3],[-60,108.6]],.4,ee);var Eh=9.5,Xh=e=>{let B=e%Eh/Eh;return B<.45?0:B<.62?oa((B-.45)/.17*oo/2):B<.76?1:Fh(0,1-(B-.76)/.2)},ro=-18,_h=6.6,K8=[{x0:ro,x1:_h,y0:108.8,cao:6.6,muc:(e,B=-6)=>109.9+Xh(e)*6.6*Fh(0,oa((B-ro)/(_h-ro)*oo))**.7+oa(e*1.3)*.12,dang:Xh}];yU(oB,8,12.2,113.6,1.4,0);yU(oB,.4,5,118.2,1.5,0);vt(NU,9.8,121,16,123,.45,ee);ti([[20.4,110],[60,110],[60,134],[19.6,134],[18.2,126],[20.6,117]]);co(-2.8,121.4);yU(oB,-9.6,-5,121.6,1.5,0);ti([[-60,108],[-18.4,108],[-16.6,116],[-18,125],[-60,125]]);vt(oB,-40,125.4,-11.8,128,.45);Ei(-15,128,"Ợ nóng");yU(oB,-7.4,-3,132.8,1.4,0);po(1.6,5.4,127,146,4.4,2,46,.2,"hoi");vt(NU,-5,139.4,.8,141.4,.45,ee);ti([[-60,128],[-19,128],[-16.8,137],[-18.6,148],[-60,148]]);yU(oB,7.6,12.8,140.2,1.6,0);ti([[19.8,134],[60,134],[60,158],[20.6,158],[18.4,148]]);yU(oB,.8,5.2,146.8,1.4,0);co(-3.2,148);vt(oB,-40,148.4,-8.2,151,.45);Ei(-12.6,151,"Lưỡi gà");ho(-3,150.5,164,3.4,.3);yU(oB,3.6,8.4,157,1.5,0);vt(NU,-2.4,166,4.4,167.8,.45,ee);yU(oB,11.4,17.4,162.4,1.7,0);yU(oB,6.4,10.4,168.6,1.4,0);yU(oB,-12.6,-2.6,172.6,2.2,0);Ei(-8,172.6,"Miệng núi");yU(oB,1.2,5.6,178,1.5,0);yU(oB,9.6,14.4,182.8,1.6,0);Rt(QU,[[-9.6,186.6],[-4,185.2],[2,186.4],[9.8,187.4],[10.4,190.4],[6,193.2],[-2,194.6],[-8.6,194.2],[-10.6,190.6]],.7,{go:.06,rang:1});Rt(jU,[[-1,185],[1,185.4],[.8,186],[-.8,185.8]],.4,{go:.3});Rt(jU,[[10.4,188.2],[11,188.4],[11,190.2],[10.4,190.2]],.4,{go:.3});Rt(jU,[[2.4,194],[4.8,193.4],[4.6,194.2],[2.6,194.8]],.4,{go:.3});Rt(jU,[[-11.2,189.2],[-10.7,189],[-10.6,191.2],[-11.1,191.2]],.4,{go:.3});yU(oB,14.8,20,191.6,1.7,0);Ei(17.4,191.6,"Lợi sưng");yU(oB,7.6,11.6,197,1.4,0);co(-3.4,196.6,.6);Rt(QU,[[2.6,201.6],[5.4,201.4],[6.2,206],[5.2,211],[2.6,210.6],[1.6,206]],.6,{go:.06,rang:1});Rt(jU,[[1.2,203.4],[1.8,203.4],[1.7,205.6],[1.1,205.6]],.4,{go:.3});Rt(jU,[[6.2,206.4],[6.8,206.4],[6.6,208.8],[6.1,208.8]],.4,{go:.3});yU(oB,-8.6,-4,204,1.5,0);Rt(QU,[[-10.6,209.4],[-7.8,209.2],[-7,214],[-8.2,218],[-10.8,217.4],[-11.6,213]],.6,{go:.06,rang:1});Rt(jU,[[-7,211],[-6.4,211],[-6.4,213.2],[-7,213.4]],.4,{go:.3});yU(jU,5.4,8.8,214.6,1.3,0,{go:.3});Rt(QU,[[-3.4,219],[1.6,219],[2.4,220.8],[-.8,221.6],[-4,220.8]],.6,{go:.06,rang:1});Rt(jU,[[-4.7,219.8],[-3.9,219.6],[-3.4,221],[-4.2,221]],.45,{go:.3});Rt(jU,[[2,220],[2.7,220.2],[2.4,221],[1.6,221]],.45,{go:.3});Rt(jU,[[-2,218.3],[.2,218.3],[0,218.9],[-1.8,218.9]],.4,{go:.3});var g8=[{m:QU,r:1.4,go:.2,p:[[-11.5,182.4],[-7,181.6],[-5,189],[-1.4,195],[3.4,195],[6.6,189.4],[8.2,183],[12.6,183.4],[14.6,191],[15,200],[16.6,208],[15.4,215],[10.6,219],[5.4,217.4],[0,220.6],[-5.4,217.6],[-10.4,219.2],[-15.4,215.4],[-16.8,207],[-14.8,198],[-13.6,190]]},{m:jU,r:.8,go:.2,p:[[-8.6,197],[2,197.6],[6,203],[4.6,211],[-1,216.4],[-7.6,213],[-10,204]]}];JA("heo","heo",-1,0,-1);JA("ha-ma","ha-ma",10.4,26.6,-1);JA("chui","chui",17.6,66,-1);JA("nhim","nhim",17.6,80.6,-1);JA("ky-nhong","ky-nhong",11.4,140.2,-1);JA("rong","rong",13,182.8,-1);q8(-.8,222.3);var Th={so:2,ten:"Núi Nóng",dinh:2223,khoi:u8,vat:R8,chuong:M8,gio:Vh,dau:[-5.6,1],day:-20,lung:g8,nam:Lh,phut:vh,lua:K8,nhip:()=>0,dich:[-.8,222.3],dungDich:217,moMat:180,thuDau:"heo",nhac:[2,2,3,7,6],xongChu:"Mát rồi",chang:[{y:-99,ten:"Suối nóng"},{y:52,ten:"Hang nấm"},{y:106,ten:"Họng lửa"},{y:170,ten:"Răng khôn"}],loi:["Ai gãi chân bà đấy?","Nóng. Nóng hết cả người.","Bà nhiệt miệng cả tháng nay rồi.","Đừng nhảy trên nấm. Nhột.","Tại hôm nọ ăn cay quá.","Coi chừng. Bà sắp ợ.","Ợ... Xin lỗi cháu.","Đấy là lưỡi gà, đừng đu!","Răng khôn to thế đấy cháu.","Nhẹ thôi, sưng cả lợi rồi."],loiHat:["Ái! Con nào cắn bà?","Rát!","Lại cắn à!","Ui da nóng!","Hỗn!","Đau, bà phun bây giờ!"],loiMat:"Bác sĩ đây á? Bé như cái tăm.",loiCho:["Nóng quá... nóng quá...","Ư... nhiệt miệng...","Ai cho bà cốc nước..."],loiNho:"Từ từ, bà chưa sẵn sàng..."};var C8=(e,B,U)=>(U=Math.min(1,Math.max(0,(U-e)/(B-e))),U*U*(3-2*U)),Zo=e=>.62+.38*C8(0,.62,e);function Hh(e,B,U,t){let i=[];for(let s=0;s<28;s++){let n=s/28*2*Math.PI,a=Math.cos(n),r=Math.sin(n),d=(Math.abs(a)**3.2+Math.abs(r)**3.2)**(1/3.2),o=(r/d+1)/2;i.push([e+a/d*Zo(o)*U/2,B+o*t])}return i}var{K:S8,V:J8,C:N8,G:j8,k:ca,go:nt,hop:Tt,chuong:mo,D12:G8,vach:qi,thu:jA,rau:Ph,bong:z8,quay:_s,may:UA,den:Fs,ray:ha,cuoi:f8}=CA(),pa={...G8,nen:oB},Xi={loi:1,go:.12},O8={go:.3},Yh=[],Dh=(e,B,U,t)=>{Yh.push({x:e,y:B,w:U,h:t}),ca(QU,Hh(e,B,U,t),.05,{go:0,rang:1,rieng:1})},Bp=[],Za=(e,B,U,t,i=0)=>{Bp.push({x0:e,y0:B,x1:U,y1:t,mau:i}),Tt(Pe,e,B,U,t,.4,{go:0,rieng:1})},Up=(e,B,U,t,i=0)=>z8(e,B,U,t,i,{len:3.1,giu:4.6,kieu:"troi"}),tA=(e,B,U,t)=>ca(jU,[-3,-1,1,3,5,7,9,11].map(i=>{let A=i*Math.PI/8,s=Math.cos(A),n=Math.sin(A);return[e+Math.sign(s)*Math.abs(s)**.7*U*.5,B+Math.sign(n)*Math.abs(n)**.7*t*.5]}),.35,O8);ca(oB,[[-60,-40],[60,-40],[60,.8],[17,.8],[13,-.4],[-11,-.4],[-15,.8],[-60,2.4]],.4);qi([[-60,1],[-19,1],[-17.6,9],[-18.6,17],[-17.4,26],[-60,26]]);qi([[19.4,-2],[60,-2],[60,34],[19,34],[18.2,24],[19.6,12]]);_s(1.5,11.2,4,4,5.2,-1);nt(oB,-19,-9.6,11,1.8,-1);nt(oB,10.4,20,15.6,1.8,1);_s(-.6,22.6,4.2,5,4.4,1);Tt(NU,9.4,22.8,15,24.6,.4,pa);Tt(oB,-40,26.4,-8.6,29,.45);Tt(NU,1.6,30.6,9,32.4,.4,pa);nt(oB,11.4,20,34.8,1.8,1);qi([[-60,29],[-18.6,29],[-17.2,37],[-18.8,47],[-17.4,57],[-60,63]]);qi([[20,34],[60,34],[60,60],[19.6,60],[18.2,47]]);_s(1.4,41.4,4.6,5,4,-1);nt(oB,-19,-11,46.4,1.7,-1);nt(oB,10.4,15,47,1.5,0);_s(-3.4,53.6,3.5,3,3.4,1);_s(6.6,56.8,3.4,3,3.2,-1);Tt(oB,13.2,58.8,60,61.2,.45);nt(oB,.4,5.2,65,1.5,0);Tt(oB,-40,63.8,-6.6,66.6,.45);mo(-10.6,66.6,"Hết vé vòng quay");qi([[-60,66],[-19,66],[-17.4,75],[-18.8,86],[-17.8,97],[-19,110],[-60,110]]);qi([[20.4,61],[60,61],[60,92],[20,92],[18.8,78]]);UA(-2.6,73.2,1.35);UA(3.8,77.4,1.25);Za(5.6,69.6,11.4,71.2,0);nt(oB,11.6,21,82,1.8,1);UA(5.4,87.4,1.25);UA(-1.2,90.6,1.2);nt(oB,-19,-8.4,90,1.8,-1);Za(-13.6,94.4,-11.4,105.4,1);Za(-4.8,96,-2.6,107,0);Tt(NU,5.4,96.4,12.4,98.2,.4,pa);nt(oB,-2.4,3.6,109.6,1.6,0);nt(oB,13.6,22,103.6,1.8,1);qi([[21,92],[60,92],[60,124],[20.6,124],[19.4,111]]);Za(5.6,108.2,11.4,109.8,2);UA(-3.4,116.4,1.3);UA(2.6,120.6,1.2);Tt(oB,8.2,123.8,60,126.6,.45);mo(12,126.6,"Tan hết mây");qi([[-60,110],[-19,110],[-17.6,121],[-19,133],[-17.8,146],[-19,160],[-60,160]]);qi([[21,127],[60,127],[60,147],[20.4,147],[19.4,137]]);Fs(3.4,140.6,10.2,.95,3.8);nt(oB,-20,-9.6,135.4,1.8,-1);Up(-5.4,134,153,5);Fs(3.6,153.4,6.6,.85,3.5,.3);Tt(oB,10.4,147.2,60,149.8,.45);Tt(NU,-6.6,154.6,1.2,156.4,.4,pa);Fs(5.6,166.2,7.4,1,4,.2);nt(oB,-20,-10.4,162.6,1.8,-1);Fs(-3.2,175.4,7.6,.95,3.8,.6);Up(9.6,163,183,5.4,.4);nt(oB,12.8,21,173,1.8,1);qi([[20.8,150],[60,150],[60,186],[20.2,186],[19.2,164]]);Fs(3.8,186.8,7,.9,3.6,.1);qi([[-60,162],[-19.4,162],[-18,173],[-60,184]]);Tt(oB,-40,183.8,-6,186.6,.45);mo(-10,186.6,"Nghỉ chân trên lợi");ha([[-2.4,190.4],[2.6,192],[6.4,195.6],[8.2,201]],9,8);Tt(oB,10.4,196.2,60,198.8,.5,Xi);ha([[8,203.6],[3,206],[-2.4,209],[-5.8,214.4]],9,8);tA(1.4,201.6,2.6,1.3);nt(oB,-19,-9.4,211.8,2.2,-1,Xi);Dh(2.5,215,10.2,12.2);Tt(oB,-1.4,213.2,6.4,215.7,.6,Xi);tA(-2.3,219.8,1.1,2.4);tA(7.4,221.8,1.1,2.4);ha([[-7.2,217.4],[-7.6,223],[-5.8,228],[-1,231.4]],10,8);nt(oB,12.2,22,223.4,2.2,1,Xi);Ph(9.4,238.6,7);Ph(-3.2,243.4,6.6);nt(oB,-18,-9.8,236.4,2.2,-1,Xi);Dh(5.5,240,7.8,10.2);Tt(oB,2.4,238.4,8.6,240.7,.6,Xi);tA(1.8,243.8,1.1,2.2);tA(9.3,245.8,1.1,2.2);nt(oB,12.8,22,244,2.2,1,Xi);ha([[-5.4,243.6],[-6.8,248.4],[-5,253.4],[.6,256.4]],10,7);nt(oB,-14.6,-9,251.6,1.8,0,Xi);nt(oB,7.4,12,256.6,1.6,0,Xi);UA(-5.6,259.8,1.3);ca(oB,[[-2.4,262],[2.4,262],[3.4,263.2],[2.6,264.4],[-2.6,264.4],[-3.4,263.2]],.6,Xi);tA(-4.2,263.2,1.1,1.3);tA(4.2,263.2,1.1,1.3);var tp=6.3,y8=[{y:194.8,h:11.8,len:1,lech:0},{y:224.6,h:13.8,len:-1,lech:.5},{y:229.6,h:11.2,len:1,lech:0}],wh=(e,B)=>1.9*(1-Math.abs(Math.cos((e/tp-B)*Math.PI)))**1.3,Qh=(e,B,U,t)=>{let i=[];for(let A=-34;A<=38;A+=.7)i.push([A,e-(U===null?0:wh(A,U))]);for(let A=38;A>=-34;A-=.7)i.push([A,B+wh(A,t)]);return{m:oB,r:.3,go:.2,p:i}},b8=[Qh(191.4,195.8,null,0),Qh(223.6,230.6,.5,0)];jA("kien","kien",-1,0,-1);jA("gau","gau",17.4,34.8,-1);jA("soc","soc",17.6,82,-1);jA("meo","meo",19,103.6,-1);jA("tho","tho",17.6,173,-1);jA("ca-sau","ca-sau",18,223.4,-1);f8(0,266.6);var ip={so:3,ten:"Núi Kẹo",dinh:2666,khoi:S8,vat:J8,chuong:N8,gio:j8,dau:[-5.6,1],day:-20,lung:b8,nam:[],phut:[],lua:[],thach:Bp,rang:Yh,hangRang:{buoc:tp,hang:y8},nhip:()=>0,dich:[0,266.6],dungDich:260.5,moMat:226,thuDau:"kien",nhac:[8,8,4,3,2],xongChu:"Sún rồi!",nac:[[15,15.6],[-12,29],[15,34.8],[16,61.2],[15,82],[-10,90],[.6,109.6],[-13,135.4],[14,149.8],[-13,162.6],[16,173],[14,198.8],[-12.5,211.8],[2.4,226.4],[-12.6,236.4],[5.4,250],[9.6,256.6]],chang:[{y:-99,ten:"Vòng kẹo mút"},{y:66,ten:"Mây kẹo bông"},{y:126,ten:"Đêm trăng"},{y:186,ten:"Hàm niềng"}],loi:["Ông ơi, ăn kẹo không?","Cháu có ăn vụng đâu.","Trăng tròn như cái bánh ông nhỉ."],loiHat:["Á! Ông cắn cháu!","Cháu mách mẹ!","Đau!","Nhột quá ông ơi!","Ông không có kẹo à?","Oa!"],loiMat:"Ông là ông Tiên ạ?",loiCho:["Nhai... nhai... nhai...","Răng con lung lay rồi...","Con không đánh răng đâu..."],loiNho:"Buộc chỉ rồi giật ạ? Đếm đến ba nhé!"};var W8={1:Wh,2:Th,3:ip},ko=1550,lo=1730,E8={};function ii(e=1){let B=W8[e];return{...B,dh:E8[e]||=new da(B.khoi),ham:"nhua"}}var ep="@b2-nui-bin.bin";var Ap="@b2-ba-bin.bin";var sp="@b2-ba-jpg.jpg";var np="@b2-heo-bin.bin";var ap="@b2-heo-jpg.jpg";var rp="@b2-ha-ma-bin.bin";var dp="@b2-ha-ma-jpg.jpg";var op="@b2-chui-bin.bin";var cp="@b2-chui-jpg.jpg";var hp="@b2-nhim-bin.bin";var pp="@b2-nhim-jpg.jpg";var Zp="@b2-ky-nhong-bin.bin";var mp="@b2-ky-nhong-jpg.jpg";var kp="@b2-rong-bin.bin";var lp="@b2-rong-jpg.jpg";var xp="@b2-rangkhon-bin.bin";var Ip="@b2-rangkhon-jpg.jpg";var up="@b2-hobac-bin.bin";var Rp="@b2-hobac-jpg.jpg";var Mp="@b2-mienghoi-bin.bin";var $p="@b2-mienghoi-jpg.jpg";var qp="@b3-nui-bin.bin";var Kp="@b3-ti-bin.bin";var gp="@b3-ti-jpg.jpg";var Cp="@b3-kien-bin.bin";var Sp="@b3-kien-jpg.jpg";var Jp="@b3-gau-bin.bin";var Np="@b3-gau-jpg.jpg";var jp="@b3-soc-bin.bin";var Gp="@b3-soc-jpg.jpg";var zp="@b3-tho-bin.bin";var fp="@b3-tho-jpg.jpg";var Op="@b3-meo-bin.bin";var yp="@b3-meo-jpg.jpg";var bp="@b3-ca-sau-bin.bin";var Wp="@b3-ca-sau-jpg.jpg";var Ep="@b3-rang-sua-bin.bin";var Xp="@b3-rang-sua-jpg.jpg";var Ht=e=>typeof e=="string"&&e[0]==="@"?self.__B[e.slice(1)]:e,xo=(e,B)=>e===2?self.__tai2?.(B):e===3?self.__tai3?.(B):void 0,Vs={nui:qp,ti:[Kp,gp],kien:[Cp,Sp],gau:[Jp,Np],soc:[jp,Gp],tho:[zp,fp],meo:[Op,yp],"ca-sau":[bp,Wp],"rang-sua":[Ep,Xp]},_i={nui:ep,ba:[Ap,sp],heo:[np,ap],"ha-ma":[rp,dp],chui:[op,cp],nhim:[hp,pp],"ky-nhong":[Zp,mp],rong:[kp,lp],rangkhon:[xp,Ip],hobac:[up,Rp],mienghoi:[Mp,$p]};var{hypot:ft,min:Fi,max:ci,abs:ma,sign:GA,sin:ql,cos:Kl,atan2:gl,PI:WK}=Math;function la(e,B={}){let U=Mi[B.ham||"nhua"],t={t:0,x:e.dau[0],y:e.dau[1],vx:0,vy:0,dat:0,nx:0,ny:1,huong:1,r:{tt:"nghi",x:0,y:0,dx:0,dy:0,di:0,nx:0,ny:1,m:0,L:0,v:0,gio:0,han:0,moc:[],ve:null,trat:0},dau:[],chuong:B.chuong??-1,chua:B.chua?[...B.chua]:[],nga:B.nga||0,gio:B.gio||0,caoNhat:B.caoNhat||0,te:0,giu:!1,sk:[],xong:!1,ket:0,lung:0};if(t.chuong>=0){let i=e.chuong[t.chuong];t.x=i.x,t.y=i.y+1}return t}var _p=(e,B)=>(iU.tam+e.chua.length*iU.themTam)*(B.tam||1),xa=(e,B)=>{let U=B>-.35?B+.4:B,t=ft(e,U)||1;return[e/t,U/t]};function Ia(e,B,U,t,i,A=iU.hoTro){let s=e.dh,n=_p(B,U),a=gl(i,t),r=null,d=o=>Sh[o.m]||U.den&&o.m===NU;for(let o of[0,.2,-.2,.4,-.4,.6,-.6,.8,-.8,1,-1]){let c=a+o*A,h=Kl(c),p=ql(c),I=s.tia(B.x,B.y,h,p,n),Z=null,k=I?I.t:n;for(let x of e.vat){if(x.an&&x.an(B))continue;let R=x.cham(B,B.x,B.y,h,p,k);R!==null&&R<k&&(k=R,Z=x)}if(Z)return{x:B.x+h*k,y:B.y+p*k,dx:h,dy:p,t:k,vat:Z,m:-1,duoc:!0};if(I){if(I.dx=h,I.dy=p,I.duoc=d(I),I.duoc)return I;r||(r=I)}}return r}function ua(e,B,U){let t=iU.dt,i=e.dh,A=Mi[e.ham||"nhua"],s=B.r;B.t+=t,B.xong||(B.gio+=t);let n=B.te>0;n&&(B.te-=t);for(let x of e.vat)x.chay&&x.chay(B,t);let a=U.can&&!B.giu;if(B.giu=U.can,a&&s.tt==="nghi"&&!B.xong){let x=Ia(e,B,A,U.ax,U.ay,U.cham?iU.hoTroCham:iU.hoTro),R=ft(U.ax,U.ay)||1;s.tt="bay",s.di=0,s.dich=x,s.dx=x?x.dx:U.ax/R,s.dy=x?x.dy:U.ay/R,s.x=B.x,s.y=B.y,B.sk.push({k:"phong"}),ma(s.dx)>.1&&(B.huong=GA(s.dx))}if(s.tt==="bay"){s.di+=iU.bay*t;let x=s.dich,R=x?x.t:_p(B,A);if(!U.can)$e(B,"thoi");else if(s.di>=R)if(!x)$e(B,"hut"),B.sk.push({k:"hut"});else if(x.duoc)Sl(e,B,A,x);else{s.x=x.x,s.y=x.y;let l=i.phap(x.x,x.y);B.sk.push({k:"keng",x:x.x,y:x.y,nx:l[0],ny:l[1],m:x.m}),$e(B,"keng")}else s.x=B.x+s.dx*s.di,s.y=B.y+s.dy*s.di}else if(s.tt==="ve"){let x=B.x-s.x,R=B.y-s.y,l=ft(x,R),K=iU.ve*t;l<K+.3?s.tt="nghi":(s.x+=x/l*K,s.y+=R/l*K)}else if(s.tt==="can")if(!U.can)B.sk.push({k:"nha",som:s.gio/s.han}),s.vat?.nha?.(B,s),A.nhay&&!s.vat&&s.gio>.1&&B.t-(B.tNhay??-9)>.45&&(B.tNhay=B.t,B.vy=ci(B.vy,0)*.5+A.nhay,B.dat=0,B.sk.push({k:"nhay"})),$e(B);else{s.gio+=t;let x=s.vat;if(x){let R=x.vitri(B,s);s.x=R[0],s.y=R[1],s.vx=R[2]||0,s.vy=R[3]||0}s.gio>=s.han&&Jl(e,B,A)}let r=n?0:U.x||0;r&&s.tt!=="can"&&(B.huong=GA(r));let d=s.tt==="can"&&s.cang;if(B.dat>0&&!(d&&B.vy>.5)){let x=r*iU.di,R=B.ny,l=-B.nx,K=B.vx*R+B.vy*l,M=ci(-iU.diGia*t,Fi(iU.diGia*t,x-K))*(n?.35:1);B.vx+=R*M,B.vy+=l*M}else if(d){let[x,R]=ka(B),l=x-B.x,K=R-B.y,M=ft(l,K)||1,m=K/M,u=-l/M,q=r*iU.du*(A.du||1)*t;(u*q<0||ma(m)>.25)&&(B.vx+=m*q,B.vy+=u*q)}else B.vx+=r*iU.trenKhong*t*(GA(r)===GA(B.vx)&&ma(B.vx)>7?.15:1);let o=A.luon&&B.vy<0&&s.tt!=="can"&&B.dat<=0&&!n&&!U.tha;B.luon=!!o,B.vy-=iU.g*(A.g||1)*(o?A.luon:1)*t,o&&B.vy<-7.5&&(B.vy+=(-7.5-B.vy)*Fi(1,t*5));let c=0,h=0;for(let x of e.gio){let R=x.luc(B);R&&(c+=R[0],h+=R[1])}B.gioX=c,B.gioY=h,B.vx+=c*t,B.vy+=h*t;let p=h?.75:.06;B.vx-=B.vx*p*t,B.vy-=B.vy*p*t,s.cang=!1,s.tt==="can"&&Nl(e,B,t,U,A);let I=ft(B.vx,B.vy);I>iU.vmax&&(B.vx*=iU.vmax/I,B.vy*=iU.vmax/I),B.x+=B.vx*t,B.y+=B.vy*t,s.tt==="can"&&Gl(B),B.dat=ci(0,B.dat-t);for(let x=0;x<3;x++){let R=i.d(B.x,B.y)-iU.bk;if(R>=0)break;let[l,K]=i.phap(B.x,B.y);B.x-=l*R,B.y-=K*R;let M=B.vx*l+B.vy*K;if(M<0){M<-5&&B.sk.push({k:"va",v:-M,x:B.x-l*.5,y:B.y-K*.5,nx:l,ny:K}),K>.55&&M<-iU.nguDau&&B.te<=0&&i.m!==Ws&&i.m!==Pe&&(B.te=.9,B.sk.push({k:"dap",v:-M}));let m=K>.55?0:.12;B.vx-=l*M*(1+m),B.vy-=K*M*(1+m),i.m===QU||i.m===At||K<.55&&(B.vx*=.995,B.vy*=.995)}if(i.m===Ws&&K>.4&&M<-2.5){let m=Fi(iU.namMax,ci(iU.nam,-M*.92));B.vx+=l*m,B.vy+=K*m-ci(0,B.vy),B.dat=0,B.te=0,B.sk.push({k:"nay",v:m,x:B.x-l*.5,y:B.y-K*.5});break}if(i.m===Pe&&M<-3.5){let m=Fi(iU.thachMax,ci(iU.thach,-M*.95));B.vx+=l*m,B.vy+=K*m-(K>.4?ci(0,B.vy):0)+(ma(K)<.4?3:0),B.dat=0,B.te=0,B.sk.push({k:"nay",v:m,x:B.x-l*.5,y:B.y-K*.5,thach:1});break}K>.55&&(B.dat=.09,B.nx=l,B.ny=K)}for(let x of e.lua||[])B.x>x.x0&&B.x<x.x1&&B.y>x.y0-1.6&&B.y-iU.bk<x.muc(B.t,B.x)&&(B.y=ci(B.y,x.muc(B.t,B.x)+iU.bk),B.vy=iU.bong,B.vx=B.vx*.4+(x.day||0)*((x.x0+x.x1)/2>B.x?1:-1),s.tt!=="nghi"&&(s.vat?.nha?.(B,s),$e(B)),B.giu=!0,B.te=.35,B.chay=1.6,B.sk.push({k:"bong",x:B.x,y:B.y-.5}));B.chay>0&&(B.chay-=t);for(let x of B.dau)s.tt==="can"&&s.cho===x||(x.v-=t*.3);B.dau=B.dau.filter(x=>x.v>0||x===s.cho),s.tt==="can"&&s.cho&&(s.cho.v=Fi(1,s.gio/s.han)),e.chuong.forEach((x,R)=>{R>B.chuong&&(ft(B.x-x.x,B.y-x.y-.8)<2.1||x.tren&&B.dat>0&&B.y>x.y+.3)&&(B.chuong=R,B.sk.push({k:"chuong",i:R}))}),B.y>B.caoNhat&&(B.caoNhat=B.y);let Z=e.chuong[B.chuong],k=Z?Z.y:e.dau[1];(B.y<k-iU.roiXa||B.y<e.day)&&(B.nga++,B.sk.push({k:"roi",xa:k-B.y}),Cl(e,B))}function Cl(e,B){let U=e.chuong[B.chuong];B.x=U?U.x:e.dau[0],B.y=(U?U.y:e.dau[1])+1,B.vx=B.vy=0,B.r.tt="nghi",B.te=0,B.dau=[],B.giu=!0}function $e(e,B){e.r.tt="ve",e.r.vat=null,e.r.moc=[],e.r.cho=null,e.r.vi=B}function Sl(e,B,U,t){let i=B.r;if(i.tt="can",i.gio=0,i.v=2,i.moc=[],i.vat=t.vat||null,i.m=t.m,i.cho=null,i.vx=i.vy=0,i.vat)i.x=t.x,i.y=t.y,i.nx=0,i.ny=1,i.han=i.vat.han(B,i,U),i.chun=!!i.vat.chun,i.vat.can?.(B,i);else{let A=e.dh.phap(t.x,t.y);if(i.x=t.x+A[0]*.05,i.y=t.y+A[1]*.05,i.nx=A[0],i.ny=A[1],i.chun=!!U.chun,i.han=t.m===Vt?.12:t.m===At?iU.bang*(U.bang||1):t.m===Pe?iU.thachDau:iU.dau*(U.dau||1),t.m!==At){let s=B.dau.find(n=>ft(n.x-i.x,n.y-i.y)<1.3);s?(i.gio=s.v*i.han*.8,s.x=i.x,s.y=i.y,s.nx=i.nx,s.ny=i.ny):(s={x:i.x,y:i.y,nx:i.nx,ny:i.ny,v:0},B.dau.push(s),B.dau.length>6&&B.dau.shift()),i.cho=s}}i.L=ci(iU.Lmin,ft(B.x-i.x,B.y-i.y)),B.sk.push({k:"can",x:i.x,y:i.y,nx:i.nx,ny:i.ny,m:t.m,vat:i.vat?.loai})}function Jl(e,B,U){let t=B.r,i=t.vat;if(i){let a=i.het(B,t);B.sk.push({k:"het",loai:i.loai,x:t.x,y:t.y,id:i.id}),a&&(B.vx=a[0],B.vy=a[1]),$e(B,"het");return}if(t.m===At){B.sk.push({k:"tuot",x:t.x,y:t.y}),$e(B,"tuot");return}let[A,s]=xa(t.nx,t.ny),n=(t.m===Vt?iU.hatDo:t.m===Pe?iU.thachHat:iU.hat)*(U.hat||1);B.vx=A*n,B.vy=s*n,B.dat=0,B.lung=B.t,B.sk.push({k:"hat",x:t.x,y:t.y,dx:A,dy:s,m:t.m}),t.cho&&(t.cho.v=1),$e(B,"hat")}var ka=e=>{let B=e.r.moc;return B.length?[B[B.length-1].x,B[B.length-1].y]:[e.r.x,e.r.y]};function Fp(e){let B=0,U=e.x,t=e.y;for(let i of e.moc)B+=ft(i.x-U,i.y-t),U=i.x,t=i.y;return B}function Nl(e,B,U,t,i){let A=B.r,s=e.dh,n=t.tha;!n&&!(A.vat&&A.vat.khongThu)?(A.v=Fi(iU.thu*(i.keo||1),A.v+iU.thuNhanh*(i.keo||1)*U),A.L=ci(iU.Lmin,A.L-A.v*U)):A.v=0;for(let p=0;p<2;p++){let[I,Z]=ka(B),k=B.x-I,x=B.y-Z,R=ft(k,x);if(R<.5||A.moc.length>6)break;let l=-.03,K=null,M=Math.ceil(R/.15);for(let $=2;$<M-2;$++){let C=I+k*$/M,J=Z+x*$/M,N=s.d(C,J);N<l&&(l=N,K=[C,J])}if(!K)break;let[m,u]=K;for(let $=0;$<6;$++){let C=s.d(m,u)-.05;if(C>=-.005)break;let J=s.phap(m,u);m-=J[0]*C,u-=J[1]*C}if(ft(m-I,u-Z)<.12||ft(m-B.x,u-B.y)<.12)break;let q=(m-I)*(B.y-u)-(u-Z)*(B.x-m);A.moc.push({x:m,y:u,ben:GA(q)||1})}for(;A.moc.length;){let p=A.moc[A.moc.length-1],I=A.moc.length>1?A.moc[A.moc.length-2]:A,Z=(p.x-I.x)*(B.y-p.y)-(p.y-I.y)*(B.x-p.x);if(GA(Z)!==p.ben&&!jl(s,I,B))A.moc.pop();else break}let[a,r]=ka(B),d=a-B.x,o=r-B.y,c=ft(d,o)||1e-6,h=ci(.15,A.L-Fp(A));if(c>h-.02){A.cang=!0;let p=d/c,I=o/c,Z=(B.vx-A.vx)*p+(B.vy-A.vy)*I;if(A.chun){let k=Fi(75,(c-h)*iU.chun)-Z*iU.chunCan;k>0&&(B.vx+=p*k*U,B.vy+=I*k*U)}else{let k=Fi(iU.thu*(i.keo||1)+3,n?0:A.v)+Fi(6,(c-h)*6);if(Z<k){let x=Fi(k-Z,Z<0?1e9:60*U);B.vx+=p*x,B.vy+=I*x}}}}function jl(e,B,U){let t=U.x-B.x,i=U.y-B.y,A=ft(t,i),s=Math.ceil(A/.15);for(let n=2;n<s-2;n++)if(e.d(B.x+t*n/s,B.y+i*n/s)<-.03)return!0;return!1}function Gl(e){let B=e.r;if(B.chun)return;let[U,t]=ka(e),i=U-e.x,A=t-e.y,s=ft(i,A),n=ci(.15,B.L-Fp(B));if(s>n+.6){let a=(s-n-.6)/s;e.x+=i*a,e.y+=A*a}}var Jr="187";var j4=0,sc=1,G4=2;var pA=1,z4=2,cs=3,be=0,YU=1,aU=2,ZA=0,hs=1,zn=2,nc=3,ac=4,Nr=5;var mA=100,f4=101,O4=102,y4=103,b4=104,W4=200,jr=201,E4=202,X4=203,rc=204,fn=205,_4=206,F4=207,V4=208,L4=209,v4=210,T4=211,H4=212,w4=213,Q4=214,Pa=0,Ya=1,Da=2,QA=3,Br=4,Ur=5,tr=6,ir=7,dc=0,P4=1,Y4=2,ki=0,oc=1,cc=2,hc=3,pc=4,Zc=5,mc=6,kc=7,To="attached",D4="detached",lc=300,kA=301,ps=302,Gr=303,zr=304,PA=1e3,Li=1001,er=1002,mt=1003,B0=1004;var On=1005;var Mt=1006,fr=1007;var zi=1008;var Qt=1009,xc=1010,Ic=1011,Zs=1012,Or=1013,ai=1014,ri=1015,Jt=1016,yr=1017,br=1018,lA=1020,uc=35902,Rc=35899,Mc=1021,$c=1022,li=1023,oe=1026,pe=1027,Wr=1028,Er=1029,We=1030,Xr=1031;var _r=1033,yn=33776,bn=33777,Wn=33778,En=33779,Fr=35840,Vr=35841,Lr=35842,vr=35843,Tr=36196,Hr=37492,wr=37496,Qr=37488,Pr=37489,Xn=37490,Yr=37491,Dr=37808,Bd=37809,Ud=37810,td=37811,id=37812,ed=37813,Ad=37814,sd=37815,nd=37816,ad=37817,rd=37818,dd=37819,od=37820,cd=37821,hd=36492,pd=36494,Zd=36495,md=36283,kd=36284,_n=36285,ld=36286;var tn=2300,Ar=2301,Ha=2302,Ho=2303,wo=2400,Qo=2401,Po=2402;var U0=3200;var xd=0,t0=1,Ze="",Ot="srgb",aA="srgb-linear",en="linear",OU="srgb";var wa=7680;var i0=519,e0=512,A0=513,s0=514,qc=515,n0=516,a0=517,Kc=518,gc=519,Cc=35044;var Sc="300 es",pi=2e3,YA=2001;function zl(e){for(let B=e.length-1;B>=0;--B)if(e[B]>=65535)return!0;return!1}function fl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function DA(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function r0(){let e=DA("canvas");return e.style.display="block",e}var Vp={},Bs=null;function Jc(...e){let B="THREE."+e.shift();Bs?Bs("log",B,...e):console.log(B,...e)}function d0(e){let B=e[0];if(typeof B=="string"&&B.startsWith("TSL:")){let U=e[1];U&&U.isStackTrace?e[0]+=" "+U.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function sU(...e){e=d0(e);let B="THREE."+e.shift();if(Bs)Bs("warn",B,...e);else{let U=e[0];U&&U.isStackTrace?console.warn(U.getError(B)):console.warn(B,...e)}}function dU(...e){e=d0(e);let B="THREE."+e.shift();if(Bs)Bs("error",B,...e);else{let U=e[0];U&&U.isStackTrace?console.error(U.getError(B)):console.error(B,...e)}}function Ds(...e){let B=e.join(" ");B in Vp||(Vp[B]=!0,sU(...e))}function o0(e,B,U){return new Promise(function(t,i){function A(){switch(e.clientWaitSync(B,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(A,U);break;default:t()}}setTimeout(A,U)})}var c0={[Pa]:Pa,[Da]:tr,[Br]:Br,[QA]:Ur,[Ya]:Ya,[tr]:Da,[ir]:ir,[Ur]:QA},vi=class{addEventListener(B,U){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[B]===void 0&&(t[B]=[]),t[B].indexOf(U)===-1&&t[B].push(U)}hasEventListener(B,U){let t=this._listeners;return t===void 0?!1:t[B]!==void 0&&t[B].indexOf(U)!==-1}removeEventListener(B,U){let t=this._listeners;if(t===void 0)return;let i=t[B];if(i!==void 0){let A=i.indexOf(U);A!==-1&&i.splice(A,1)}}dispatchEvent(B){let U=this._listeners;if(U===void 0)return;let t=U[B.type];if(t!==void 0){B.target=this;let i=t.slice(0);for(let A=0,s=i.length;A<s;A++)i[A].call(this,B);B.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Io=Math.PI/180,sr=180/Math.PI;function me(){let e=Math.random()*4294967295|0,B=Math.random()*4294967295|0,U=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(Ct[e&255]+Ct[e>>8&255]+Ct[e>>16&255]+Ct[e>>24&255]+"-"+Ct[B&255]+Ct[B>>8&255]+"-"+Ct[B>>16&15|64]+Ct[B>>24&255]+"-"+Ct[U&63|128]+Ct[U>>8&255]+"-"+Ct[U>>16&255]+Ct[U>>24&255]+Ct[t&255]+Ct[t>>8&255]+Ct[t>>16&255]+Ct[t>>24&255]).toLowerCase()}function uU(e,B,U){return Math.max(B,Math.min(U,e))}function Ol(e,B){return(e%B+B)%B}function uo(e,B,U){return(1-U)*e+U*B}function h0(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Nc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yl(e,B){if(B.constructor===Float32Array)return e;let U=Nc(B);if(U===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/U,-1)}function bl(e,B){if(B.constructor===Float32Array)return e;let U=Nc(B);if(U===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*U)}var mB=class{static{this.prototype.isVector2=!0}constructor(B=0,U=0){this.x=B,this.y=U}get width(){return this.x}set width(B){this.x=B}get height(){return this.y}set height(B){this.y=B}set(B,U){return this.x=B,this.y=U,this}setScalar(B){return this.x=B,this.y=B,this}setX(B){return this.x=B,this}setY(B){return this.y=B,this}setComponent(B,U){switch(B){case 0:this.x=U;break;case 1:this.y=U;break;default:throw new Error("THREE.Vector2: index is out of range: "+B)}return this}getComponent(B){switch(B){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+B)}}clone(){return new this.constructor(this.x,this.y)}copy(B){return this.x=B.x,this.y=B.y,this}add(B){return this.x+=B.x,this.y+=B.y,this}addScalar(B){return this.x+=B,this.y+=B,this}addVectors(B,U){return this.x=B.x+U.x,this.y=B.y+U.y,this}addScaledVector(B,U){return this.x+=B.x*U,this.y+=B.y*U,this}sub(B){return this.x-=B.x,this.y-=B.y,this}subScalar(B){return this.x-=B,this.y-=B,this}subVectors(B,U){return this.x=B.x-U.x,this.y=B.y-U.y,this}multiply(B){return this.x*=B.x,this.y*=B.y,this}multiplyScalar(B){return this.x*=B,this.y*=B,this}divide(B){return this.x/=B.x,this.y/=B.y,this}divideScalar(B){return this.multiplyScalar(1/B)}applyMatrix3(B){let U=this.x,t=this.y,i=B.elements;return this.x=i[0]*U+i[3]*t+i[6],this.y=i[1]*U+i[4]*t+i[7],this}min(B){return this.x=Math.min(this.x,B.x),this.y=Math.min(this.y,B.y),this}max(B){return this.x=Math.max(this.x,B.x),this.y=Math.max(this.y,B.y),this}clamp(B,U){return this.x=uU(this.x,B.x,U.x),this.y=uU(this.y,B.y,U.y),this}clampScalar(B,U){return this.x=uU(this.x,B,U),this.y=uU(this.y,B,U),this}clampLength(B,U){let t=this.length();return this.divideScalar(t||1).multiplyScalar(uU(t,B,U))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(B){return this.x*B.x+this.y*B.y}cross(B){return this.x*B.y-this.y*B.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(B){let U=Math.sqrt(this.lengthSq()*B.lengthSq());if(U===0)return Math.PI/2;let t=this.dot(B)/U;return Math.acos(uU(t,-1,1))}distanceTo(B){return Math.sqrt(this.distanceToSquared(B))}distanceToSquared(B){let U=this.x-B.x,t=this.y-B.y;return U*U+t*t}manhattanDistanceTo(B){return Math.abs(this.x-B.x)+Math.abs(this.y-B.y)}setLength(B){return this.normalize().multiplyScalar(B)}lerp(B,U){return this.x+=(B.x-this.x)*U,this.y+=(B.y-this.y)*U,this}lerpVectors(B,U,t){return this.x=B.x+(U.x-B.x)*t,this.y=B.y+(U.y-B.y)*t,this}equals(B){return B.x===this.x&&B.y===this.y}fromArray(B,U=0){return this.x=B[U],this.y=B[U+1],this}toArray(B=[],U=0){return B[U]=this.x,B[U+1]=this.y,B}fromBufferAttribute(B,U){return this.x=B.getX(U),this.y=B.getY(U),this}rotateAround(B,U){let t=Math.cos(U),i=Math.sin(U),A=this.x-B.x,s=this.y-B.y;return this.x=A*t-s*i+B.x,this.y=A*i+s*t+B.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_U=class{constructor(B=0,U=0,t=0,i=1){this.isQuaternion=!0,this._x=B,this._y=U,this._z=t,this._w=i}static slerpFlat(B,U,t,i,A,s,n){let a=t[i+0],r=t[i+1],d=t[i+2],o=t[i+3],c=A[s+0],h=A[s+1],p=A[s+2],I=A[s+3];if(o!==I||a!==c||r!==h||d!==p){let Z=a*c+r*h+d*p+o*I;Z<0&&(c=-c,h=-h,p=-p,I=-I,Z=-Z);let k=1-n;if(Z<.9995){let x=Math.acos(Z),R=Math.sin(x);k=Math.sin(k*x)/R,n=Math.sin(n*x)/R,a=a*k+c*n,r=r*k+h*n,d=d*k+p*n,o=o*k+I*n}else{a=a*k+c*n,r=r*k+h*n,d=d*k+p*n,o=o*k+I*n;let x=1/Math.sqrt(a*a+r*r+d*d+o*o);a*=x,r*=x,d*=x,o*=x}}B[U]=a,B[U+1]=r,B[U+2]=d,B[U+3]=o}static multiplyQuaternionsFlat(B,U,t,i,A,s){let n=t[i],a=t[i+1],r=t[i+2],d=t[i+3],o=A[s],c=A[s+1],h=A[s+2],p=A[s+3];return B[U]=n*p+d*o+a*h-r*c,B[U+1]=a*p+d*c+r*o-n*h,B[U+2]=r*p+d*h+n*c-a*o,B[U+3]=d*p-n*o-a*c-r*h,B}get x(){return this._x}set x(B){this._x=B,this._onChangeCallback()}get y(){return this._y}set y(B){this._y=B,this._onChangeCallback()}get z(){return this._z}set z(B){this._z=B,this._onChangeCallback()}get w(){return this._w}set w(B){this._w=B,this._onChangeCallback()}set(B,U,t,i){return this._x=B,this._y=U,this._z=t,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(B){return this._x=B.x,this._y=B.y,this._z=B.z,this._w=B.w,this._onChangeCallback(),this}setFromEuler(B,U=!0){let t=B._x,i=B._y,A=B._z,s=B._order,n=Math.cos,a=Math.sin,r=n(t/2),d=n(i/2),o=n(A/2),c=a(t/2),h=a(i/2),p=a(A/2);switch(s){case"XYZ":this._x=c*d*o+r*h*p,this._y=r*h*o-c*d*p,this._z=r*d*p+c*h*o,this._w=r*d*o-c*h*p;break;case"YXZ":this._x=c*d*o+r*h*p,this._y=r*h*o-c*d*p,this._z=r*d*p-c*h*o,this._w=r*d*o+c*h*p;break;case"ZXY":this._x=c*d*o-r*h*p,this._y=r*h*o+c*d*p,this._z=r*d*p+c*h*o,this._w=r*d*o-c*h*p;break;case"ZYX":this._x=c*d*o-r*h*p,this._y=r*h*o+c*d*p,this._z=r*d*p-c*h*o,this._w=r*d*o+c*h*p;break;case"YZX":this._x=c*d*o+r*h*p,this._y=r*h*o+c*d*p,this._z=r*d*p-c*h*o,this._w=r*d*o-c*h*p;break;case"XZY":this._x=c*d*o-r*h*p,this._y=r*h*o-c*d*p,this._z=r*d*p+c*h*o,this._w=r*d*o+c*h*p;break;default:sU("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return U===!0&&this._onChangeCallback(),this}setFromAxisAngle(B,U){let t=U/2,i=Math.sin(t);return this._x=B.x*i,this._y=B.y*i,this._z=B.z*i,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(B){let U=B.elements,t=U[0],i=U[4],A=U[8],s=U[1],n=U[5],a=U[9],r=U[2],d=U[6],o=U[10],c=t+n+o;if(c>0){let h=.5/Math.sqrt(c+1);this._w=.25/h,this._x=(d-a)*h,this._y=(A-r)*h,this._z=(s-i)*h}else if(t>n&&t>o){let h=2*Math.sqrt(1+t-n-o);this._w=(d-a)/h,this._x=.25*h,this._y=(i+s)/h,this._z=(A+r)/h}else if(n>o){let h=2*Math.sqrt(1+n-t-o);this._w=(A-r)/h,this._x=(i+s)/h,this._y=.25*h,this._z=(a+d)/h}else{let h=2*Math.sqrt(1+o-t-n);this._w=(s-i)/h,this._x=(A+r)/h,this._y=(a+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(B,U){let t=B.dot(U)+1;return t<1e-8?(t=0,Math.abs(B.x)>Math.abs(B.z)?(this._x=-B.y,this._y=B.x,this._z=0,this._w=t):(this._x=0,this._y=-B.z,this._z=B.y,this._w=t)):(this._x=B.y*U.z-B.z*U.y,this._y=B.z*U.x-B.x*U.z,this._z=B.x*U.y-B.y*U.x,this._w=t),this.normalize()}angleTo(B){return 2*Math.acos(Math.abs(uU(this.dot(B),-1,1)))}rotateTowards(B,U){let t=this.angleTo(B);if(t===0)return this;let i=Math.min(1,U/t);return this.slerp(B,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(B){return this._x*B._x+this._y*B._y+this._z*B._z+this._w*B._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let B=this.length();return B===0?(this._x=0,this._y=0,this._z=0,this._w=1):(B=1/B,this._x=this._x*B,this._y=this._y*B,this._z=this._z*B,this._w=this._w*B),this._onChangeCallback(),this}multiply(B){return this.multiplyQuaternions(this,B)}premultiply(B){return this.multiplyQuaternions(B,this)}multiplyQuaternions(B,U){let t=B._x,i=B._y,A=B._z,s=B._w,n=U._x,a=U._y,r=U._z,d=U._w;return this._x=t*d+s*n+i*r-A*a,this._y=i*d+s*a+A*n-t*r,this._z=A*d+s*r+t*a-i*n,this._w=s*d-t*n-i*a-A*r,this._onChangeCallback(),this}slerp(B,U){let t=B._x,i=B._y,A=B._z,s=B._w,n=this.dot(B);n<0&&(t=-t,i=-i,A=-A,s=-s,n=-n);let a=1-U;if(n<.9995){let r=Math.acos(n),d=Math.sin(r);a=Math.sin(a*r)/d,U=Math.sin(U*r)/d,this._x=this._x*a+t*U,this._y=this._y*a+i*U,this._z=this._z*a+A*U,this._w=this._w*a+s*U,this._onChangeCallback()}else this._x=this._x*a+t*U,this._y=this._y*a+i*U,this._z=this._z*a+A*U,this._w=this._w*a+s*U,this.normalize();return this}slerpQuaternions(B,U,t){return this.copy(B).slerp(U,t)}random(){let B=2*Math.PI*Math.random(),U=2*Math.PI*Math.random(),t=Math.random(),i=Math.sqrt(1-t),A=Math.sqrt(t);return this.set(i*Math.sin(B),i*Math.cos(B),A*Math.sin(U),A*Math.cos(U))}equals(B){return B._x===this._x&&B._y===this._y&&B._z===this._z&&B._w===this._w}fromArray(B,U=0){return this._x=B[U],this._y=B[U+1],this._z=B[U+2],this._w=B[U+3],this._onChangeCallback(),this}toArray(B=[],U=0){return B[U]=this._x,B[U+1]=this._y,B[U+2]=this._z,B[U+3]=this._w,B}fromBufferAttribute(B,U){return this._x=B.getX(U),this._y=B.getY(U),this._z=B.getZ(U),this._w=B.getW(U),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(B){return this._onChangeCallback=B,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class{static{this.prototype.isVector3=!0}constructor(B=0,U=0,t=0){this.x=B,this.y=U,this.z=t}set(B,U,t){return t===void 0&&(t=this.z),this.x=B,this.y=U,this.z=t,this}setScalar(B){return this.x=B,this.y=B,this.z=B,this}setX(B){return this.x=B,this}setY(B){return this.y=B,this}setZ(B){return this.z=B,this}setComponent(B,U){switch(B){case 0:this.x=U;break;case 1:this.y=U;break;case 2:this.z=U;break;default:throw new Error("THREE.Vector3: index is out of range: "+B)}return this}getComponent(B){switch(B){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+B)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(B){return this.x=B.x,this.y=B.y,this.z=B.z,this}add(B){return this.x+=B.x,this.y+=B.y,this.z+=B.z,this}addScalar(B){return this.x+=B,this.y+=B,this.z+=B,this}addVectors(B,U){return this.x=B.x+U.x,this.y=B.y+U.y,this.z=B.z+U.z,this}addScaledVector(B,U){return this.x+=B.x*U,this.y+=B.y*U,this.z+=B.z*U,this}sub(B){return this.x-=B.x,this.y-=B.y,this.z-=B.z,this}subScalar(B){return this.x-=B,this.y-=B,this.z-=B,this}subVectors(B,U){return this.x=B.x-U.x,this.y=B.y-U.y,this.z=B.z-U.z,this}multiply(B){return this.x*=B.x,this.y*=B.y,this.z*=B.z,this}multiplyScalar(B){return this.x*=B,this.y*=B,this.z*=B,this}multiplyVectors(B,U){return this.x=B.x*U.x,this.y=B.y*U.y,this.z=B.z*U.z,this}applyEuler(B){return this.applyQuaternion(Lp.setFromEuler(B))}applyAxisAngle(B,U){return this.applyQuaternion(Lp.setFromAxisAngle(B,U))}applyMatrix3(B){let U=this.x,t=this.y,i=this.z,A=B.elements;return this.x=A[0]*U+A[3]*t+A[6]*i,this.y=A[1]*U+A[4]*t+A[7]*i,this.z=A[2]*U+A[5]*t+A[8]*i,this}applyNormalMatrix(B){return this.applyMatrix3(B).normalize()}applyMatrix4(B){let U=this.x,t=this.y,i=this.z,A=B.elements,s=1/(A[3]*U+A[7]*t+A[11]*i+A[15]);return this.x=(A[0]*U+A[4]*t+A[8]*i+A[12])*s,this.y=(A[1]*U+A[5]*t+A[9]*i+A[13])*s,this.z=(A[2]*U+A[6]*t+A[10]*i+A[14])*s,this}applyQuaternion(B){let U=this.x,t=this.y,i=this.z,A=B.x,s=B.y,n=B.z,a=B.w,r=2*(s*i-n*t),d=2*(n*U-A*i),o=2*(A*t-s*U);return this.x=U+a*r+s*o-n*d,this.y=t+a*d+n*r-A*o,this.z=i+a*o+A*d-s*r,this}project(B){return this.applyMatrix4(B.matrixWorldInverse).applyMatrix4(B.projectionMatrix)}unproject(B){return this.applyMatrix4(B.projectionMatrixInverse).applyMatrix4(B.matrixWorld)}transformDirection(B){let U=this.x,t=this.y,i=this.z,A=B.elements;return this.x=A[0]*U+A[4]*t+A[8]*i,this.y=A[1]*U+A[5]*t+A[9]*i,this.z=A[2]*U+A[6]*t+A[10]*i,this.normalize()}divide(B){return this.x/=B.x,this.y/=B.y,this.z/=B.z,this}divideScalar(B){return this.multiplyScalar(1/B)}min(B){return this.x=Math.min(this.x,B.x),this.y=Math.min(this.y,B.y),this.z=Math.min(this.z,B.z),this}max(B){return this.x=Math.max(this.x,B.x),this.y=Math.max(this.y,B.y),this.z=Math.max(this.z,B.z),this}clamp(B,U){return this.x=uU(this.x,B.x,U.x),this.y=uU(this.y,B.y,U.y),this.z=uU(this.z,B.z,U.z),this}clampScalar(B,U){return this.x=uU(this.x,B,U),this.y=uU(this.y,B,U),this.z=uU(this.z,B,U),this}clampLength(B,U){let t=this.length();return this.divideScalar(t||1).multiplyScalar(uU(t,B,U))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(B){return this.x*B.x+this.y*B.y+this.z*B.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(B){return this.normalize().multiplyScalar(B)}lerp(B,U){return this.x+=(B.x-this.x)*U,this.y+=(B.y-this.y)*U,this.z+=(B.z-this.z)*U,this}lerpVectors(B,U,t){return this.x=B.x+(U.x-B.x)*t,this.y=B.y+(U.y-B.y)*t,this.z=B.z+(U.z-B.z)*t,this}cross(B){return this.crossVectors(this,B)}crossVectors(B,U){let t=B.x,i=B.y,A=B.z,s=U.x,n=U.y,a=U.z;return this.x=i*a-A*n,this.y=A*s-t*a,this.z=t*n-i*s,this}projectOnVector(B){let U=B.lengthSq();if(U===0)return this.set(0,0,0);let t=B.dot(this)/U;return this.copy(B).multiplyScalar(t)}projectOnPlane(B){return Ro.copy(this).projectOnVector(B),this.sub(Ro)}reflect(B){return this.sub(Ro.copy(B).multiplyScalar(2*this.dot(B)))}angleTo(B){let U=Math.sqrt(this.lengthSq()*B.lengthSq());if(U===0)return Math.PI/2;let t=this.dot(B)/U;return Math.acos(uU(t,-1,1))}distanceTo(B){return Math.sqrt(this.distanceToSquared(B))}distanceToSquared(B){let U=this.x-B.x,t=this.y-B.y,i=this.z-B.z;return U*U+t*t+i*i}manhattanDistanceTo(B){return Math.abs(this.x-B.x)+Math.abs(this.y-B.y)+Math.abs(this.z-B.z)}setFromSpherical(B){return this.setFromSphericalCoords(B.radius,B.phi,B.theta)}setFromSphericalCoords(B,U,t){let i=Math.sin(U)*B;return this.x=i*Math.sin(t),this.y=Math.cos(U)*B,this.z=i*Math.cos(t),this}setFromCylindrical(B){return this.setFromCylindricalCoords(B.radius,B.theta,B.y)}setFromCylindricalCoords(B,U,t){return this.x=B*Math.sin(U),this.y=t,this.z=B*Math.cos(U),this}setFromMatrixPosition(B){let U=B.elements;return this.x=U[12],this.y=U[13],this.z=U[14],this}setFromMatrixScale(B){let U=this.setFromMatrixColumn(B,0).length(),t=this.setFromMatrixColumn(B,1).length(),i=this.setFromMatrixColumn(B,2).length();return this.x=U,this.y=t,this.z=i,this}setFromMatrixColumn(B,U){return this.fromArray(B.elements,U*4)}setFromMatrix3Column(B,U){return this.fromArray(B.elements,U*3)}setFromEuler(B){return this.x=B._x,this.y=B._y,this.z=B._z,this}setFromColor(B){return this.x=B.r,this.y=B.g,this.z=B.b,this}equals(B){return B.x===this.x&&B.y===this.y&&B.z===this.z}fromArray(B,U=0){return this.x=B[U],this.y=B[U+1],this.z=B[U+2],this}toArray(B=[],U=0){return B[U]=this.x,B[U+1]=this.y,B[U+2]=this.z,B}fromBufferAttribute(B,U){return this.x=B.getX(U),this.y=B.getY(U),this.z=B.getZ(U),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let B=Math.random()*Math.PI*2,U=Math.random()*2-1,t=Math.sqrt(1-U*U);return this.x=t*Math.cos(B),this.y=U,this.z=t*Math.sin(B),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ro=new _,Lp=new _U,cU=class{static{this.prototype.isMatrix3=!0}constructor(B,U,t,i,A,s,n,a,r){this.elements=[1,0,0,0,1,0,0,0,1],B!==void 0&&this.set(B,U,t,i,A,s,n,a,r)}set(B,U,t,i,A,s,n,a,r){let d=this.elements;return d[0]=B,d[1]=i,d[2]=n,d[3]=U,d[4]=A,d[5]=a,d[6]=t,d[7]=s,d[8]=r,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(B){let U=this.elements,t=B.elements;return U[0]=t[0],U[1]=t[1],U[2]=t[2],U[3]=t[3],U[4]=t[4],U[5]=t[5],U[6]=t[6],U[7]=t[7],U[8]=t[8],this}extractBasis(B,U,t){return B.setFromMatrix3Column(this,0),U.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(B){let U=B.elements;return this.set(U[0],U[4],U[8],U[1],U[5],U[9],U[2],U[6],U[10]),this}multiply(B){return this.multiplyMatrices(this,B)}premultiply(B){return this.multiplyMatrices(B,this)}multiplyMatrices(B,U){let t=B.elements,i=U.elements,A=this.elements,s=t[0],n=t[3],a=t[6],r=t[1],d=t[4],o=t[7],c=t[2],h=t[5],p=t[8],I=i[0],Z=i[3],k=i[6],x=i[1],R=i[4],l=i[7],K=i[2],M=i[5],m=i[8];return A[0]=s*I+n*x+a*K,A[3]=s*Z+n*R+a*M,A[6]=s*k+n*l+a*m,A[1]=r*I+d*x+o*K,A[4]=r*Z+d*R+o*M,A[7]=r*k+d*l+o*m,A[2]=c*I+h*x+p*K,A[5]=c*Z+h*R+p*M,A[8]=c*k+h*l+p*m,this}multiplyScalar(B){let U=this.elements;return U[0]*=B,U[3]*=B,U[6]*=B,U[1]*=B,U[4]*=B,U[7]*=B,U[2]*=B,U[5]*=B,U[8]*=B,this}determinant(){let B=this.elements,U=B[0],t=B[1],i=B[2],A=B[3],s=B[4],n=B[5],a=B[6],r=B[7],d=B[8];return U*s*d-U*n*r-t*A*d+t*n*a+i*A*r-i*s*a}invert(){let B=this.elements,U=B[0],t=B[1],i=B[2],A=B[3],s=B[4],n=B[5],a=B[6],r=B[7],d=B[8],o=d*s-n*r,c=n*a-d*A,h=r*A-s*a,p=U*o+t*c+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/p;return B[0]=o*I,B[1]=(i*r-d*t)*I,B[2]=(n*t-i*s)*I,B[3]=c*I,B[4]=(d*U-i*a)*I,B[5]=(i*A-n*U)*I,B[6]=h*I,B[7]=(t*a-r*U)*I,B[8]=(s*U-t*A)*I,this}transpose(){let B,U=this.elements;return B=U[1],U[1]=U[3],U[3]=B,B=U[2],U[2]=U[6],U[6]=B,B=U[5],U[5]=U[7],U[7]=B,this}getNormalMatrix(B){return this.setFromMatrix4(B).invert().transpose()}transposeIntoArray(B){let U=this.elements;return B[0]=U[0],B[1]=U[3],B[2]=U[6],B[3]=U[1],B[4]=U[4],B[5]=U[7],B[6]=U[2],B[7]=U[5],B[8]=U[8],this}setUvTransform(B,U,t,i,A,s,n){let a=Math.cos(A),r=Math.sin(A);return this.set(t*a,t*r,-t*(a*s+r*n)+s+B,-i*r,i*a,-i*(-r*s+a*n)+n+U,0,0,1),this}scale(B,U){return Ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mo.makeScale(B,U)),this}rotate(B){return Ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mo.makeRotation(-B)),this}translate(B,U){return Ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mo.makeTranslation(B,U)),this}makeTranslation(B,U){return B.isVector2?this.set(1,0,B.x,0,1,B.y,0,0,1):this.set(1,0,B,0,1,U,0,0,1),this}makeRotation(B){let U=Math.cos(B),t=Math.sin(B);return this.set(U,-t,0,t,U,0,0,0,1),this}makeScale(B,U){return this.set(B,0,0,0,U,0,0,0,1),this}equals(B){let U=this.elements,t=B.elements;for(let i=0;i<9;i++)if(U[i]!==t[i])return!1;return!0}fromArray(B,U=0){for(let t=0;t<9;t++)this.elements[t]=B[t+U];return this}toArray(B=[],U=0){let t=this.elements;return B[U]=t[0],B[U+1]=t[1],B[U+2]=t[2],B[U+3]=t[3],B[U+4]=t[4],B[U+5]=t[5],B[U+6]=t[6],B[U+7]=t[7],B[U+8]=t[8],B}clone(){return new this.constructor().fromArray(this.elements)}},Mo=new cU,vp=new cU().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tp=new cU().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wl(){let e={enabled:!0,workingColorSpace:aA,spaces:{},convert:function(i,A,s){return this.enabled===!1||A===s||!A||!s||(this.spaces[A].transfer===OU&&(i.r=de(i.r),i.g=de(i.g),i.b=de(i.b)),this.spaces[A].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[A].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===OU&&(i.r=wA(i.r),i.g=wA(i.g),i.b=wA(i.b))),i},workingToColorSpace:function(i,A){return this.convert(i,this.workingColorSpace,A)},colorSpaceToWorking:function(i,A){return this.convert(i,A,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ze?en:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,A=this.workingColorSpace){return i.fromArray(this.spaces[A].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,A,s){return i.copy(this.spaces[s].fromXYZ).multiply(this.spaces[A].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},B=[.64,.33,.3,.6,.15,.06],U=[.2126,.7152,.0722],t=[.3127,.329];return e.define({[aA]:{primaries:B,whitePoint:t,transfer:en,toXYZ:vp,fromXYZ:Tp,luminanceCoefficients:U,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:B,whitePoint:t,transfer:OU,toXYZ:vp,fromXYZ:Tp,luminanceCoefficients:U,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),e}var $U=Wl();function de(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function wA(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var zA,nr=class{static getDataURL(B,U="image/png"){if(/^data:/i.test(B.src)||typeof HTMLCanvasElement>"u")return B.src;let t;if(B instanceof HTMLCanvasElement)t=B;else{zA===void 0&&(zA=DA("canvas")),zA.width=B.width,zA.height=B.height;let i=zA.getContext("2d");B instanceof ImageData?i.putImageData(B,0,0):i.drawImage(B,0,0,B.width,B.height),t=zA}return t.toDataURL(U)}static sRGBToLinear(B){if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap){let U=DA("canvas");U.width=B.width,U.height=B.height;let t=U.getContext("2d");t.drawImage(B,0,0,B.width,B.height);let i=t.getImageData(0,0,B.width,B.height),A=i.data;for(let s=0;s<A.length;s++)A[s]=de(A[s]/255)*255;return t.putImageData(i,0,0),U}else if(B.data){let U=B.data.slice(0);for(let t=0;t<U.length;t++)U instanceof Uint8Array||U instanceof Uint8ClampedArray?U[t]=Math.floor(de(U[t]/255)*255):U[t]=de(U[t]);return{data:U,width:B.width,height:B.height}}else return sU("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),B}},El=0,Us=class{constructor(B=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:El++}),this.uuid=me(),this.data=B,this.dataReady=!0,this.version=0}getSize(B){let U=this.data;return typeof HTMLVideoElement<"u"&&U instanceof HTMLVideoElement?B.set(U.videoWidth,U.videoHeight,0):typeof VideoFrame<"u"&&U instanceof VideoFrame?B.set(U.displayWidth,U.displayHeight,0):U!==null?B.set(U.width||0,U.height||0,U.depth||0):B.set(0,0,0),B}set needsUpdate(B){B===!0&&this.version++}toJSON(B){let U=B===void 0||typeof B=="string";if(!U&&B.images[this.uuid]!==void 0)return B.images[this.uuid];let t={uuid:this.uuid,url:""},i=this.data;if(i!==null){let A;if(Array.isArray(i)){A=[];for(let s=0,n=i.length;s<n;s++)i[s].isDataTexture?A.push($o(i[s].image)):A.push($o(i[s]))}else A=$o(i);t.url=A}return U||(B.images[this.uuid]=t),t}};function $o(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?nr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(sU("Texture: Unable to serialize Texture."),{})}var Xl=0,qo=new _,bt=class e extends vi{constructor(B=e.DEFAULT_IMAGE,U=e.DEFAULT_MAPPING,t=Li,i=Li,A=Mt,s=zi,n=li,a=Qt,r=e.DEFAULT_ANISOTROPY,d=Ze){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xl++}),this.uuid=me(),this.name="",this.source=new Us(B),this.mipmaps=[],this.mapping=U,this.channel=0,this.wrapS=t,this.wrapT=i,this.magFilter=A,this.minFilter=s,this.anisotropy=r,this.format=n,this.internalFormat=null,this.type=a,this.offset=new mB(0,0),this.repeat=new mB(1,1),this.center=new mB(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new cU,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(B&&B.depth&&B.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qo).x}get height(){return this.source.getSize(qo).y}get depth(){return this.source.getSize(qo).z}get image(){return this.source.data}set image(B){this.source.data=B}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(B,U){this.updateRanges.push({start:B,count:U})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(B){return this.name=B.name,this.source=B.source,this.mipmaps=B.mipmaps.slice(0),this.mapping=B.mapping,this.channel=B.channel,this.wrapS=B.wrapS,this.wrapT=B.wrapT,this.magFilter=B.magFilter,this.minFilter=B.minFilter,this.anisotropy=B.anisotropy,this.format=B.format,this.internalFormat=B.internalFormat,this.type=B.type,this.normalized=B.normalized,this.offset.copy(B.offset),this.repeat.copy(B.repeat),this.center.copy(B.center),this.rotation=B.rotation,this.matrixAutoUpdate=B.matrixAutoUpdate,this.matrix.copy(B.matrix),this.generateMipmaps=B.generateMipmaps,this.mipmapsAutoUpdate=B.mipmapsAutoUpdate,this.premultiplyAlpha=B.premultiplyAlpha,this.flipY=B.flipY,this.unpackAlignment=B.unpackAlignment,this.colorSpace=B.colorSpace,this.renderTarget=B.renderTarget,this.isRenderTargetTexture=B.isRenderTargetTexture,this.isPMREMTexture=B.isPMREMTexture,this.isArrayTexture=B.isArrayTexture,this.userData=JSON.parse(JSON.stringify(B.userData)),this.needsUpdate=!0,this}setValues(B){for(let U in B){let t=B[U];if(t===void 0){sU(`Texture.setValues(): parameter '${U}' has value of undefined.`);continue}let i=this[U];if(i===void 0){sU(`Texture.setValues(): property '${U}' does not exist.`);continue}i&&t&&i.isVector2&&t.isVector2||i&&t&&i.isVector3&&t.isVector3||i&&t&&i.isMatrix3&&t.isMatrix3?i.copy(t):this[U]=t}}toJSON(B){let U=B===void 0||typeof B=="string";if(!U&&B.textures[this.uuid]!==void 0)return B.textures[this.uuid];let t={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(B).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),U||(B.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(B){if(this.mapping!==lc)return B;if(B.applyMatrix3(this.matrix),B.x<0||B.x>1)switch(this.wrapS){case PA:B.x=B.x-Math.floor(B.x);break;case Li:B.x=B.x<0?0:1;break;case er:Math.abs(Math.floor(B.x)%2)===1?B.x=Math.ceil(B.x)-B.x:B.x=B.x-Math.floor(B.x);break}if(B.y<0||B.y>1)switch(this.wrapT){case PA:B.y=B.y-Math.floor(B.y);break;case Li:B.y=B.y<0?0:1;break;case er:Math.abs(Math.floor(B.y)%2)===1?B.y=Math.ceil(B.y)-B.y:B.y=B.y-Math.floor(B.y);break}return this.flipY&&(B.y=1-B.y),B}set needsUpdate(B){B===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(B){B===!0&&this.pmremVersion++}};bt.DEFAULT_IMAGE=null;bt.DEFAULT_MAPPING=lc;bt.DEFAULT_ANISOTROPY=1;var GU=class{static{this.prototype.isVector4=!0}constructor(B=0,U=0,t=0,i=1){this.x=B,this.y=U,this.z=t,this.w=i}get width(){return this.z}set width(B){this.z=B}get height(){return this.w}set height(B){this.w=B}set(B,U,t,i){return this.x=B,this.y=U,this.z=t,this.w=i,this}setScalar(B){return this.x=B,this.y=B,this.z=B,this.w=B,this}setX(B){return this.x=B,this}setY(B){return this.y=B,this}setZ(B){return this.z=B,this}setW(B){return this.w=B,this}setComponent(B,U){switch(B){case 0:this.x=U;break;case 1:this.y=U;break;case 2:this.z=U;break;case 3:this.w=U;break;default:throw new Error("THREE.Vector4: index is out of range: "+B)}return this}getComponent(B){switch(B){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+B)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(B){return this.x=B.x,this.y=B.y,this.z=B.z,this.w=B.w!==void 0?B.w:1,this}add(B){return this.x+=B.x,this.y+=B.y,this.z+=B.z,this.w+=B.w,this}addScalar(B){return this.x+=B,this.y+=B,this.z+=B,this.w+=B,this}addVectors(B,U){return this.x=B.x+U.x,this.y=B.y+U.y,this.z=B.z+U.z,this.w=B.w+U.w,this}addScaledVector(B,U){return this.x+=B.x*U,this.y+=B.y*U,this.z+=B.z*U,this.w+=B.w*U,this}sub(B){return this.x-=B.x,this.y-=B.y,this.z-=B.z,this.w-=B.w,this}subScalar(B){return this.x-=B,this.y-=B,this.z-=B,this.w-=B,this}subVectors(B,U){return this.x=B.x-U.x,this.y=B.y-U.y,this.z=B.z-U.z,this.w=B.w-U.w,this}multiply(B){return this.x*=B.x,this.y*=B.y,this.z*=B.z,this.w*=B.w,this}multiplyScalar(B){return this.x*=B,this.y*=B,this.z*=B,this.w*=B,this}applyMatrix4(B){let U=this.x,t=this.y,i=this.z,A=this.w,s=B.elements;return this.x=s[0]*U+s[4]*t+s[8]*i+s[12]*A,this.y=s[1]*U+s[5]*t+s[9]*i+s[13]*A,this.z=s[2]*U+s[6]*t+s[10]*i+s[14]*A,this.w=s[3]*U+s[7]*t+s[11]*i+s[15]*A,this}divide(B){return this.x/=B.x,this.y/=B.y,this.z/=B.z,this.w/=B.w,this}divideScalar(B){return this.multiplyScalar(1/B)}setAxisAngleFromQuaternion(B){this.w=2*Math.acos(B.w);let U=Math.sqrt(1-B.w*B.w);return U<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=B.x/U,this.y=B.y/U,this.z=B.z/U),this}setAxisAngleFromRotationMatrix(B){let U,t,i,A,a=B.elements,r=a[0],d=a[4],o=a[8],c=a[1],h=a[5],p=a[9],I=a[2],Z=a[6],k=a[10];if(Math.abs(d-c)<.01&&Math.abs(o-I)<.01&&Math.abs(p-Z)<.01){if(Math.abs(d+c)<.1&&Math.abs(o+I)<.1&&Math.abs(p+Z)<.1&&Math.abs(r+h+k-3)<.1)return this.set(1,0,0,0),this;U=Math.PI;let R=(r+1)/2,l=(h+1)/2,K=(k+1)/2,M=(d+c)/4,m=(o+I)/4,u=(p+Z)/4;return R>l&&R>K?R<.01?(t=0,i=.707106781,A=.707106781):(t=Math.sqrt(R),i=M/t,A=m/t):l>K?l<.01?(t=.707106781,i=0,A=.707106781):(i=Math.sqrt(l),t=M/i,A=u/i):K<.01?(t=.707106781,i=.707106781,A=0):(A=Math.sqrt(K),t=m/A,i=u/A),this.set(t,i,A,U),this}let x=Math.sqrt((Z-p)*(Z-p)+(o-I)*(o-I)+(c-d)*(c-d));return Math.abs(x)<.001&&(x=1),this.x=(Z-p)/x,this.y=(o-I)/x,this.z=(c-d)/x,this.w=Math.acos((r+h+k-1)/2),this}setFromMatrixPosition(B){let U=B.elements;return this.x=U[12],this.y=U[13],this.z=U[14],this.w=U[15],this}min(B){return this.x=Math.min(this.x,B.x),this.y=Math.min(this.y,B.y),this.z=Math.min(this.z,B.z),this.w=Math.min(this.w,B.w),this}max(B){return this.x=Math.max(this.x,B.x),this.y=Math.max(this.y,B.y),this.z=Math.max(this.z,B.z),this.w=Math.max(this.w,B.w),this}clamp(B,U){return this.x=uU(this.x,B.x,U.x),this.y=uU(this.y,B.y,U.y),this.z=uU(this.z,B.z,U.z),this.w=uU(this.w,B.w,U.w),this}clampScalar(B,U){return this.x=uU(this.x,B,U),this.y=uU(this.y,B,U),this.z=uU(this.z,B,U),this.w=uU(this.w,B,U),this}clampLength(B,U){let t=this.length();return this.divideScalar(t||1).multiplyScalar(uU(t,B,U))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(B){return this.x*B.x+this.y*B.y+this.z*B.z+this.w*B.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(B){return this.normalize().multiplyScalar(B)}lerp(B,U){return this.x+=(B.x-this.x)*U,this.y+=(B.y-this.y)*U,this.z+=(B.z-this.z)*U,this.w+=(B.w-this.w)*U,this}lerpVectors(B,U,t){return this.x=B.x+(U.x-B.x)*t,this.y=B.y+(U.y-B.y)*t,this.z=B.z+(U.z-B.z)*t,this.w=B.w+(U.w-B.w)*t,this}equals(B){return B.x===this.x&&B.y===this.y&&B.z===this.z&&B.w===this.w}fromArray(B,U=0){return this.x=B[U],this.y=B[U+1],this.z=B[U+2],this.w=B[U+3],this}toArray(B=[],U=0){return B[U]=this.x,B[U+1]=this.y,B[U+2]=this.z,B[U+3]=this.w,B}fromBufferAttribute(B,U){return this.x=B.getX(U),this.y=B.getY(U),this.z=B.getZ(U),this.w=B.getW(U),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends vi{constructor(B=1,U=1,t={}){super(),t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},t),this.isRenderTarget=!0,this.width=B,this.height=U,this.depth=t.depth,this.scissor=new GU(0,0,B,U),this.scissorTest=!1,this.viewport=new GU(0,0,B,U),this.textures=[];let i=t.count;for(let A=0;A<i;A++)this.textures[A]=new bt({width:B,height:U,depth:t.depth}),this.textures[A].isRenderTargetTexture=!0,this.textures[A].renderTarget=this;this._setTextureOptions(t),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=t.depthTexture,this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture}_setTextureOptions(B={}){let U={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};B.mapping!==void 0&&(U.mapping=B.mapping),B.wrapS!==void 0&&(U.wrapS=B.wrapS),B.wrapT!==void 0&&(U.wrapT=B.wrapT),B.wrapR!==void 0&&(U.wrapR=B.wrapR),B.magFilter!==void 0&&(U.magFilter=B.magFilter),B.minFilter!==void 0&&(U.minFilter=B.minFilter),B.format!==void 0&&(U.format=B.format),B.type!==void 0&&(U.type=B.type),B.anisotropy!==void 0&&(U.anisotropy=B.anisotropy),B.colorSpace!==void 0&&(U.colorSpace=B.colorSpace),B.flipY!==void 0&&(U.flipY=B.flipY),B.generateMipmaps!==void 0&&(U.generateMipmaps=B.generateMipmaps),B.mipmapsAutoUpdate!==void 0&&(U.mipmapsAutoUpdate=B.mipmapsAutoUpdate),B.internalFormat!==void 0&&(U.internalFormat=B.internalFormat);for(let t=0;t<this.textures.length;t++)this.textures[t].setValues(U)}get texture(){return this.textures[0]}set texture(B){this.textures[0]=B}set depthTexture(B){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),B!==null&&B.renderTarget===null&&(B.renderTarget=this),this._depthTexture=B}get depthTexture(){return this._depthTexture}setSize(B,U,t=1){if(this.width!==B||this.height!==U||this.depth!==t){this.width=B,this.height=U,this.depth=t;for(let i=0,A=this.textures.length;i<A;i++)this.textures[i].image.width=B,this.textures[i].image.height=U,this.textures[i].image.depth=t,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,B,U),this.scissor.set(0,0,B,U)}clone(){return new this.constructor().copy(this)}copy(B){this.width=B.width,this.height=B.height,this.depth=B.depth,this.scissor.copy(B.scissor),this.scissorTest=B.scissorTest,this.viewport.copy(B.viewport),this.textures.length=0;for(let U=0,t=B.textures.length;U<t;U++){this.textures[U]=B.textures[U].clone(),this.textures[U].isRenderTargetTexture=!0,this.textures[U].renderTarget=this;let i=Object.assign({},B.textures[U].image);this.textures[U].source=new Us(i)}if(this.depthBuffer=B.depthBuffer,this.stencilBuffer=B.stencilBuffer,this.resolveColorBuffer=B.resolveColorBuffer,this.resolveDepthBuffer=B.resolveDepthBuffer,this.resolveStencilBuffer=B.resolveStencilBuffer,this.storeMultisampledColorBuffer=B.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=B.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=B.storeMultisampledStencilBuffer,B.depthTexture!==null)if(B.depthTexture.renderTarget===B){let U=B.depthTexture.clone();U.renderTarget=null,this.depthTexture=U}else this.depthTexture=B.depthTexture;else this.depthTexture=null;return this.samples=B.samples,this.multiview=B.multiview,this.useArrayDepthTexture=B.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends ar{constructor(B=1,U=1,t={}){super(B,U,t),this.isWebGLRenderTarget=!0}},An=class extends bt{constructor(B=null,U=1,t=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:B,width:U,height:t,depth:i},this.magFilter=mt,this.minFilter=mt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(B){return super.copy(B),this.wrapR=B.wrapR,this}addLayerUpdate(B){this.layerUpdates.add(B)}clearLayerUpdates(){this.layerUpdates.clear()}};var rr=class extends bt{constructor(B=null,U=1,t=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:B,width:U,height:t,depth:i},this.magFilter=mt,this.minFilter=mt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(B){return super.copy(B),this.wrapR=B.wrapR,this}};var nU=class e{static{this.prototype.isMatrix4=!0}constructor(B,U,t,i,A,s,n,a,r,d,o,c,h,p,I,Z){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],B!==void 0&&this.set(B,U,t,i,A,s,n,a,r,d,o,c,h,p,I,Z)}set(B,U,t,i,A,s,n,a,r,d,o,c,h,p,I,Z){let k=this.elements;return k[0]=B,k[4]=U,k[8]=t,k[12]=i,k[1]=A,k[5]=s,k[9]=n,k[13]=a,k[2]=r,k[6]=d,k[10]=o,k[14]=c,k[3]=h,k[7]=p,k[11]=I,k[15]=Z,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(B){let U=this.elements,t=B.elements;return U[0]=t[0],U[1]=t[1],U[2]=t[2],U[3]=t[3],U[4]=t[4],U[5]=t[5],U[6]=t[6],U[7]=t[7],U[8]=t[8],U[9]=t[9],U[10]=t[10],U[11]=t[11],U[12]=t[12],U[13]=t[13],U[14]=t[14],U[15]=t[15],this}copyPosition(B){let U=this.elements,t=B.elements;return U[12]=t[12],U[13]=t[13],U[14]=t[14],this}setFromMatrix3(B){let U=B.elements;return this.set(U[0],U[3],U[6],0,U[1],U[4],U[7],0,U[2],U[5],U[8],0,0,0,0,1),this}extractBasis(B,U,t){return this.determinantAffine()===0?(B.set(1,0,0),U.set(0,1,0),t.set(0,0,1),this):(B.setFromMatrixColumn(this,0),U.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this)}makeBasis(B,U,t){return this.set(B.x,U.x,t.x,0,B.y,U.y,t.y,0,B.z,U.z,t.z,0,0,0,0,1),this}extractRotation(B){if(B.determinantAffine()===0)return this.identity();let U=this.elements,t=B.elements,i=1/fA.setFromMatrixColumn(B,0).length(),A=1/fA.setFromMatrixColumn(B,1).length(),s=1/fA.setFromMatrixColumn(B,2).length();return U[0]=t[0]*i,U[1]=t[1]*i,U[2]=t[2]*i,U[3]=0,U[4]=t[4]*A,U[5]=t[5]*A,U[6]=t[6]*A,U[7]=0,U[8]=t[8]*s,U[9]=t[9]*s,U[10]=t[10]*s,U[11]=0,U[12]=0,U[13]=0,U[14]=0,U[15]=1,this}makeRotationFromEuler(B){let U=this.elements,t=B.x,i=B.y,A=B.z,s=Math.cos(t),n=Math.sin(t),a=Math.cos(i),r=Math.sin(i),d=Math.cos(A),o=Math.sin(A);if(B.order==="XYZ"){let c=s*d,h=s*o,p=n*d,I=n*o;U[0]=a*d,U[4]=-a*o,U[8]=r,U[1]=h+p*r,U[5]=c-I*r,U[9]=-n*a,U[2]=I-c*r,U[6]=p+h*r,U[10]=s*a}else if(B.order==="YXZ"){let c=a*d,h=a*o,p=r*d,I=r*o;U[0]=c+I*n,U[4]=p*n-h,U[8]=s*r,U[1]=s*o,U[5]=s*d,U[9]=-n,U[2]=h*n-p,U[6]=I+c*n,U[10]=s*a}else if(B.order==="ZXY"){let c=a*d,h=a*o,p=r*d,I=r*o;U[0]=c-I*n,U[4]=-s*o,U[8]=p+h*n,U[1]=h+p*n,U[5]=s*d,U[9]=I-c*n,U[2]=-s*r,U[6]=n,U[10]=s*a}else if(B.order==="ZYX"){let c=s*d,h=s*o,p=n*d,I=n*o;U[0]=a*d,U[4]=p*r-h,U[8]=c*r+I,U[1]=a*o,U[5]=I*r+c,U[9]=h*r-p,U[2]=-r,U[6]=n*a,U[10]=s*a}else if(B.order==="YZX"){let c=s*a,h=s*r,p=n*a,I=n*r;U[0]=a*d,U[4]=I-c*o,U[8]=p*o+h,U[1]=o,U[5]=s*d,U[9]=-n*d,U[2]=-r*d,U[6]=h*o+p,U[10]=c-I*o}else if(B.order==="XZY"){let c=s*a,h=s*r,p=n*a,I=n*r;U[0]=a*d,U[4]=-o,U[8]=r*d,U[1]=c*o+I,U[5]=s*d,U[9]=h*o-p,U[2]=p*o-h,U[6]=n*d,U[10]=I*o+c}return U[3]=0,U[7]=0,U[11]=0,U[12]=0,U[13]=0,U[14]=0,U[15]=1,this}makeRotationFromQuaternion(B){return this.compose(_l,B,Fl)}lookAt(B,U,t){let i=this.elements;return ei.subVectors(B,U),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),qe.crossVectors(t,ei),qe.lengthSq()===0&&(Math.abs(t.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),qe.crossVectors(t,ei)),qe.normalize(),Ra.crossVectors(ei,qe),i[0]=qe.x,i[4]=Ra.x,i[8]=ei.x,i[1]=qe.y,i[5]=Ra.y,i[9]=ei.y,i[2]=qe.z,i[6]=Ra.z,i[10]=ei.z,this}multiply(B){return this.multiplyMatrices(this,B)}premultiply(B){return this.multiplyMatrices(B,this)}multiplyMatrices(B,U){let t=B.elements,i=U.elements,A=this.elements,s=t[0],n=t[4],a=t[8],r=t[12],d=t[1],o=t[5],c=t[9],h=t[13],p=t[2],I=t[6],Z=t[10],k=t[14],x=t[3],R=t[7],l=t[11],K=t[15],M=i[0],m=i[4],u=i[8],q=i[12],$=i[1],C=i[5],J=i[9],N=i[13],g=i[2],G=i[6],z=i[10],f=i[14],b=i[3],y=i[7],W=i[11],v=i[15];return A[0]=s*M+n*$+a*g+r*b,A[4]=s*m+n*C+a*G+r*y,A[8]=s*u+n*J+a*z+r*W,A[12]=s*q+n*N+a*f+r*v,A[1]=d*M+o*$+c*g+h*b,A[5]=d*m+o*C+c*G+h*y,A[9]=d*u+o*J+c*z+h*W,A[13]=d*q+o*N+c*f+h*v,A[2]=p*M+I*$+Z*g+k*b,A[6]=p*m+I*C+Z*G+k*y,A[10]=p*u+I*J+Z*z+k*W,A[14]=p*q+I*N+Z*f+k*v,A[3]=x*M+R*$+l*g+K*b,A[7]=x*m+R*C+l*G+K*y,A[11]=x*u+R*J+l*z+K*W,A[15]=x*q+R*N+l*f+K*v,this}multiplyScalar(B){let U=this.elements;return U[0]*=B,U[4]*=B,U[8]*=B,U[12]*=B,U[1]*=B,U[5]*=B,U[9]*=B,U[13]*=B,U[2]*=B,U[6]*=B,U[10]*=B,U[14]*=B,U[3]*=B,U[7]*=B,U[11]*=B,U[15]*=B,this}determinant(){let B=this.elements,U=B[0],t=B[4],i=B[8],A=B[12],s=B[1],n=B[5],a=B[9],r=B[13],d=B[2],o=B[6],c=B[10],h=B[14],p=B[3],I=B[7],Z=B[11],k=B[15],x=a*h-r*c,R=n*h-r*o,l=n*c-a*o,K=s*h-r*d,M=s*c-a*d,m=s*o-n*d;return U*(I*x-Z*R+k*l)-t*(p*x-Z*K+k*M)+i*(p*R-I*K+k*m)-A*(p*l-I*M+Z*m)}determinantAffine(){let B=this.elements,U=B[0],t=B[4],i=B[8],A=B[1],s=B[5],n=B[9],a=B[2],r=B[6],d=B[10];return U*(s*d-n*r)-t*(A*d-n*a)+i*(A*r-s*a)}transpose(){let B=this.elements,U;return U=B[1],B[1]=B[4],B[4]=U,U=B[2],B[2]=B[8],B[8]=U,U=B[6],B[6]=B[9],B[9]=U,U=B[3],B[3]=B[12],B[12]=U,U=B[7],B[7]=B[13],B[13]=U,U=B[11],B[11]=B[14],B[14]=U,this}setPosition(B,U,t){let i=this.elements;return B.isVector3?(i[12]=B.x,i[13]=B.y,i[14]=B.z):(i[12]=B,i[13]=U,i[14]=t),this}invert(){let B=this.elements,U=B[0],t=B[1],i=B[2],A=B[3],s=B[4],n=B[5],a=B[6],r=B[7],d=B[8],o=B[9],c=B[10],h=B[11],p=B[12],I=B[13],Z=B[14],k=B[15],x=U*n-t*s,R=U*a-i*s,l=U*r-A*s,K=t*a-i*n,M=t*r-A*n,m=i*r-A*a,u=d*I-o*p,q=d*Z-c*p,$=d*k-h*p,C=o*Z-c*I,J=o*k-h*I,N=c*k-h*Z,g=x*N-R*J+l*C+K*$-M*q+m*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/g;return B[0]=(n*N-a*J+r*C)*G,B[1]=(i*J-t*N-A*C)*G,B[2]=(I*m-Z*M+k*K)*G,B[3]=(c*M-o*m-h*K)*G,B[4]=(a*$-s*N-r*q)*G,B[5]=(U*N-i*$+A*q)*G,B[6]=(Z*l-p*m-k*R)*G,B[7]=(d*m-c*l+h*R)*G,B[8]=(s*J-n*$+r*u)*G,B[9]=(t*$-U*J-A*u)*G,B[10]=(p*M-I*l+k*x)*G,B[11]=(o*l-d*M-h*x)*G,B[12]=(n*q-s*C-a*u)*G,B[13]=(U*C-t*q+i*u)*G,B[14]=(I*R-p*K-Z*x)*G,B[15]=(d*K-o*R+c*x)*G,this}scale(B){let U=this.elements,t=B.x,i=B.y,A=B.z;return U[0]*=t,U[4]*=i,U[8]*=A,U[1]*=t,U[5]*=i,U[9]*=A,U[2]*=t,U[6]*=i,U[10]*=A,U[3]*=t,U[7]*=i,U[11]*=A,this}getMaxScaleOnAxis(){let B=this.elements,U=B[0]*B[0]+B[1]*B[1]+B[2]*B[2],t=B[4]*B[4]+B[5]*B[5]+B[6]*B[6],i=B[8]*B[8]+B[9]*B[9]+B[10]*B[10];return Math.sqrt(Math.max(U,t,i))}makeTranslation(B,U,t){return B.isVector3?this.set(1,0,0,B.x,0,1,0,B.y,0,0,1,B.z,0,0,0,1):this.set(1,0,0,B,0,1,0,U,0,0,1,t,0,0,0,1),this}makeRotationX(B){let U=Math.cos(B),t=Math.sin(B);return this.set(1,0,0,0,0,U,-t,0,0,t,U,0,0,0,0,1),this}makeRotationY(B){let U=Math.cos(B),t=Math.sin(B);return this.set(U,0,t,0,0,1,0,0,-t,0,U,0,0,0,0,1),this}makeRotationZ(B){let U=Math.cos(B),t=Math.sin(B);return this.set(U,-t,0,0,t,U,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(B,U){let t=Math.cos(U),i=Math.sin(U),A=1-t,s=B.x,n=B.y,a=B.z,r=A*s,d=A*n;return this.set(r*s+t,r*n-i*a,r*a+i*n,0,r*n+i*a,d*n+t,d*a-i*s,0,r*a-i*n,d*a+i*s,A*a*a+t,0,0,0,0,1),this}makeScale(B,U,t){return this.set(B,0,0,0,0,U,0,0,0,0,t,0,0,0,0,1),this}makeShear(B,U,t,i,A,s){return this.set(1,t,A,0,B,1,s,0,U,i,1,0,0,0,0,1),this}compose(B,U,t){let i=this.elements,A=U._x,s=U._y,n=U._z,a=U._w,r=A+A,d=s+s,o=n+n,c=A*r,h=A*d,p=A*o,I=s*d,Z=s*o,k=n*o,x=a*r,R=a*d,l=a*o,K=t.x,M=t.y,m=t.z;return i[0]=(1-(I+k))*K,i[1]=(h+l)*K,i[2]=(p-R)*K,i[3]=0,i[4]=(h-l)*M,i[5]=(1-(c+k))*M,i[6]=(Z+x)*M,i[7]=0,i[8]=(p+R)*m,i[9]=(Z-x)*m,i[10]=(1-(c+I))*m,i[11]=0,i[12]=B.x,i[13]=B.y,i[14]=B.z,i[15]=1,this}decompose(B,U,t){let i=this.elements;B.x=i[12],B.y=i[13],B.z=i[14];let A=this.determinantAffine();if(A===0)return t.set(1,1,1),U.identity(),this;let s=fA.set(i[0],i[1],i[2]).length(),n=fA.set(i[4],i[5],i[6]).length(),a=fA.set(i[8],i[9],i[10]).length();A<0&&(s=-s),Ki.copy(this);let r=1/s,d=1/n,o=1/a;return Ki.elements[0]*=r,Ki.elements[1]*=r,Ki.elements[2]*=r,Ki.elements[4]*=d,Ki.elements[5]*=d,Ki.elements[6]*=d,Ki.elements[8]*=o,Ki.elements[9]*=o,Ki.elements[10]*=o,U.setFromRotationMatrix(Ki),t.x=s,t.y=n,t.z=a,this}makePerspective(B,U,t,i,A,s,n=pi,a=!1){let r=this.elements,d=2*A/(U-B),o=2*A/(t-i),c=(U+B)/(U-B),h=(t+i)/(t-i),p,I;if(a)p=A/(s-A),I=s*A/(s-A);else if(n===pi)p=-(s+A)/(s-A),I=-2*s*A/(s-A);else if(n===YA)p=-s/(s-A),I=-s*A/(s-A);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+n);return r[0]=d,r[4]=0,r[8]=c,r[12]=0,r[1]=0,r[5]=o,r[9]=h,r[13]=0,r[2]=0,r[6]=0,r[10]=p,r[14]=I,r[3]=0,r[7]=0,r[11]=-1,r[15]=0,this}makeOrthographic(B,U,t,i,A,s,n=pi,a=!1){let r=this.elements,d=2/(U-B),o=2/(t-i),c=-(U+B)/(U-B),h=-(t+i)/(t-i),p,I;if(a)p=1/(s-A),I=s/(s-A);else if(n===pi)p=-2/(s-A),I=-(s+A)/(s-A);else if(n===YA)p=-1/(s-A),I=-A/(s-A);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+n);return r[0]=d,r[4]=0,r[8]=0,r[12]=c,r[1]=0,r[5]=o,r[9]=0,r[13]=h,r[2]=0,r[6]=0,r[10]=p,r[14]=I,r[3]=0,r[7]=0,r[11]=0,r[15]=1,this}equals(B){let U=this.elements,t=B.elements;for(let i=0;i<16;i++)if(U[i]!==t[i])return!1;return!0}fromArray(B,U=0){for(let t=0;t<16;t++)this.elements[t]=B[t+U];return this}toArray(B=[],U=0){let t=this.elements;return B[U]=t[0],B[U+1]=t[1],B[U+2]=t[2],B[U+3]=t[3],B[U+4]=t[4],B[U+5]=t[5],B[U+6]=t[6],B[U+7]=t[7],B[U+8]=t[8],B[U+9]=t[9],B[U+10]=t[10],B[U+11]=t[11],B[U+12]=t[12],B[U+13]=t[13],B[U+14]=t[14],B[U+15]=t[15],B}},fA=new _,Ki=new nU,_l=new _(0,0,0),Fl=new _(1,1,1),qe=new _,Ra=new _,ei=new _,Hp=new nU,wp=new _U,at=class e{constructor(B=0,U=0,t=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=B,this._y=U,this._z=t,this._order=i}get x(){return this._x}set x(B){this._x=B,this._onChangeCallback()}get y(){return this._y}set y(B){this._y=B,this._onChangeCallback()}get z(){return this._z}set z(B){this._z=B,this._onChangeCallback()}get order(){return this._order}set order(B){this._order=B,this._onChangeCallback()}set(B,U,t,i=this._order){return this._x=B,this._y=U,this._z=t,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(B){return this._x=B._x,this._y=B._y,this._z=B._z,this._order=B._order,this._onChangeCallback(),this}setFromRotationMatrix(B,U=this._order,t=!0){let i=B.elements,A=i[0],s=i[4],n=i[8],a=i[1],r=i[5],d=i[9],o=i[2],c=i[6],h=i[10];switch(U){case"XYZ":this._y=Math.asin(uU(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-s,A)):(this._x=Math.atan2(c,r),this._z=0);break;case"YXZ":this._x=Math.asin(-uU(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(n,h),this._z=Math.atan2(a,r)):(this._y=Math.atan2(-o,A),this._z=0);break;case"ZXY":this._x=Math.asin(uU(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-o,h),this._z=Math.atan2(-s,r)):(this._y=0,this._z=Math.atan2(a,A));break;case"ZYX":this._y=Math.asin(-uU(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,h),this._z=Math.atan2(a,A)):(this._x=0,this._z=Math.atan2(-s,r));break;case"YZX":this._z=Math.asin(uU(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,r),this._y=Math.atan2(-o,A)):(this._x=0,this._y=Math.atan2(n,h));break;case"XZY":this._z=Math.asin(-uU(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(c,r),this._y=Math.atan2(n,A)):(this._x=Math.atan2(-d,h),this._y=0);break;default:sU("Euler: .setFromRotationMatrix() encountered an unknown order: "+U)}return this._order=U,t===!0&&this._onChangeCallback(),this}setFromQuaternion(B,U,t){return Hp.makeRotationFromQuaternion(B),this.setFromRotationMatrix(Hp,U,t)}setFromVector3(B,U=this._order){return this.set(B.x,B.y,B.z,U)}reorder(B){return wp.setFromEuler(this),this.setFromQuaternion(wp,B)}equals(B){return B._x===this._x&&B._y===this._y&&B._z===this._z&&B._order===this._order}fromArray(B){return this._x=B[0],this._y=B[1],this._z=B[2],B[3]!==void 0&&(this._order=B[3]),this._onChangeCallback(),this}toArray(B=[],U=0){return B[U]=this._x,B[U+1]=this._y,B[U+2]=this._z,B[U+3]=this._order,B}_onChange(B){return this._onChangeCallback=B,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};at.DEFAULT_ORDER="XYZ";var ts=class{constructor(){this.mask=1}set(B){this.mask=(1<<B|0)>>>0}enable(B){this.mask|=1<<B|0}enableAll(){this.mask=-1}toggle(B){this.mask^=1<<B|0}disable(B){this.mask&=~(1<<B|0)}disableAll(){this.mask=0}test(B){return(this.mask&B.mask)!==0}isEnabled(B){return(this.mask&(1<<B|0))!==0}},Vl=0,Qp=new _,OA=new _U,Ae=new nU,Ma=new _,Ls=new _,Ll=new _,vl=new _U,Pp=new _(1,0,0),Yp=new _(0,1,0),Dp=new _(0,0,1),B4={type:"added"},Tl={type:"removed"},yA={type:"childadded",child:null},Ko={type:"childremoved",child:null},tt=class e extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vl++}),this.uuid=me(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let B=new _,U=new at,t=new _U,i=new _(1,1,1);function A(){t.setFromEuler(U,!1)}function s(){U.setFromQuaternion(t,void 0,!1)}U._onChange(A),t._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:B},rotation:{configurable:!0,enumerable:!0,value:U},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nU},normalMatrix:{value:new cU}}),this.matrix=new nU,this.matrixWorld=new nU,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(B){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(B),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(B){return this.quaternion.premultiply(B),this}setRotationFromAxisAngle(B,U){this.quaternion.setFromAxisAngle(B,U)}setRotationFromEuler(B){this.quaternion.setFromEuler(B,!0)}setRotationFromMatrix(B){this.quaternion.setFromRotationMatrix(B)}setRotationFromQuaternion(B){this.quaternion.copy(B)}rotateOnAxis(B,U){return OA.setFromAxisAngle(B,U),this.quaternion.multiply(OA),this}rotateOnWorldAxis(B,U){return OA.setFromAxisAngle(B,U),this.quaternion.premultiply(OA),this}rotateX(B){return this.rotateOnAxis(Pp,B)}rotateY(B){return this.rotateOnAxis(Yp,B)}rotateZ(B){return this.rotateOnAxis(Dp,B)}translateOnAxis(B,U){return Qp.copy(B).applyQuaternion(this.quaternion),this.position.add(Qp.multiplyScalar(U)),this}translateX(B){return this.translateOnAxis(Pp,B)}translateY(B){return this.translateOnAxis(Yp,B)}translateZ(B){return this.translateOnAxis(Dp,B)}localToWorld(B){return this.updateWorldMatrix(!0,!1),B.applyMatrix4(this.matrixWorld)}worldToLocal(B){return this.updateWorldMatrix(!0,!1),B.applyMatrix4(Ae.copy(this.matrixWorld).invert())}lookAt(B,U,t){B.isVector3?Ma.copy(B):Ma.set(B,U,t);let i=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ae.lookAt(Ls,Ma,this.up):Ae.lookAt(Ma,Ls,this.up),this.quaternion.setFromRotationMatrix(Ae),i&&(Ae.extractRotation(i.matrixWorld),OA.setFromRotationMatrix(Ae),this.quaternion.premultiply(OA.invert()))}add(B){if(arguments.length>1){for(let U=0;U<arguments.length;U++)this.add(arguments[U]);return this}return B===this?(dU("Object3D.add: object can't be added as a child of itself.",B),this):(B&&B.isObject3D?(B.removeFromParent(),B.parent=this,this.children.push(B),B.dispatchEvent(B4),yA.child=B,this.dispatchEvent(yA),yA.child=null):dU("Object3D.add: object not an instance of THREE.Object3D.",B),this)}remove(B){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let U=this.children.indexOf(B);return U!==-1&&(B.parent=null,this.children.splice(U,1),B.dispatchEvent(Tl),Ko.child=B,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){let B=this.parent;return B!==null&&B.remove(this),this}clear(){return this.remove(...this.children)}attach(B){return this.updateWorldMatrix(!0,!1),Ae.copy(this.matrixWorld).invert(),B.parent!==null&&(B.parent.updateWorldMatrix(!0,!1),Ae.multiply(B.parent.matrixWorld)),B.applyMatrix4(Ae),B.removeFromParent(),B.parent=this,this.children.push(B),B.updateWorldMatrix(!1,!0),B.dispatchEvent(B4),yA.child=B,this.dispatchEvent(yA),yA.child=null,this}getObjectById(B){return this.getObjectByProperty("id",B)}getObjectByName(B){return this.getObjectByProperty("name",B)}getObjectByProperty(B,U){if(this[B]===U)return this;for(let t=0,i=this.children.length;t<i;t++){let s=this.children[t].getObjectByProperty(B,U);if(s!==void 0)return s}}getObjectsByProperty(B,U,t=[]){this[B]===U&&t.push(this);let i=this.children;for(let A=0,s=i.length;A<s;A++)i[A].getObjectsByProperty(B,U,t);return t}getWorldPosition(B){return this.updateWorldMatrix(!0,!1),B.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(B){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,B,Ll),B}getWorldScale(B){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,vl,B),B}getWorldDirection(B){this.updateWorldMatrix(!0,!1);let U=this.matrixWorld.elements;return B.set(U[8],U[9],U[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(B){B(this);let U=this.children;for(let t=0,i=U.length;t<i;t++)U[t].traverse(B)}traverseVisible(B){if(this.visible===!1)return;B(this);let U=this.children;for(let t=0,i=U.length;t<i;t++)U[t].traverseVisible(B)}traverseAncestors(B){let U=this.parent;U!==null&&(B(U),U.traverseAncestors(B))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let B=this.pivot;if(B!==null){let U=B.x,t=B.y,i=B.z,A=this.matrix.elements;A[12]+=U-A[0]*U-A[4]*t-A[8]*i,A[13]+=t-A[1]*U-A[5]*t-A[9]*i,A[14]+=i-A[2]*U-A[6]*t-A[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(B){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||B)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,B=!0);let U=this.children;for(let t=0,i=U.length;t<i;t++)U[t].updateMatrixWorld(B)}updateWorldMatrix(B,U,t=!1){let i=this.parent;if(B===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0),U===!0){let A=this.children;for(let s=0,n=A.length;s<n;s++)A[s].updateWorldMatrix(!1,!0,t)}}toJSON(B){let U=B===void 0||typeof B=="string",t={};U&&(B={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox?n.boundingBox.toJSON():void 0,boundingSphere:n.boundingSphere?n.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(n=>({...n})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(B),i.indirectTexture=this._indirectTexture.toJSON(B),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(B)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function A(n,a){return n[a.uuid]===void 0&&(n[a.uuid]=a.toJSON(B)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(B).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(B).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=A(B.geometries,this.geometry);let n=this.geometry.parameters;if(n!==void 0&&n.shapes!==void 0){let a=n.shapes;if(Array.isArray(a))for(let r=0,d=a.length;r<d;r++){let o=a[r];A(B.shapes,o)}else A(B.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(A(B.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let n=[];for(let a=0,r=this.material.length;a<r;a++)n.push(A(B.materials,this.material[a]));i.material=n}else i.material=A(B.materials,this.material);if(this.children.length>0){i.children=[];for(let n=0;n<this.children.length;n++)i.children.push(this.children[n].toJSON(B).object)}if(this.animations.length>0){i.animations=[];for(let n=0;n<this.animations.length;n++){let a=this.animations[n];i.animations.push(A(B.animations,a))}}if(U){let n=s(B.geometries),a=s(B.materials),r=s(B.textures),d=s(B.images),o=s(B.shapes),c=s(B.skeletons),h=s(B.animations),p=s(B.nodes);n.length>0&&(t.geometries=n),a.length>0&&(t.materials=a),r.length>0&&(t.textures=r),d.length>0&&(t.images=d),o.length>0&&(t.shapes=o),c.length>0&&(t.skeletons=c),h.length>0&&(t.animations=h),p.length>0&&(t.nodes=p)}return t.object=i,t;function s(n){let a=[];for(let r in n){let d=n[r];delete d.metadata,a.push(d)}return a}}clone(B){return new this.constructor().copy(this,B)}copy(B,U=!0){if(this.name=B.name,this.up.copy(B.up),this.position.copy(B.position),this.rotation.order=B.rotation.order,this.quaternion.copy(B.quaternion),this.scale.copy(B.scale),this.pivot=B.pivot!==null?B.pivot.clone():null,this.matrix.copy(B.matrix),this.matrixWorld.copy(B.matrixWorld),this.matrixAutoUpdate=B.matrixAutoUpdate,this.matrixWorldAutoUpdate=B.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=B.matrixWorldNeedsUpdate,this.layers.mask=B.layers.mask,this.visible=B.visible,this.castShadow=B.castShadow,this.receiveShadow=B.receiveShadow,this.frustumCulled=B.frustumCulled,this.renderOrder=B.renderOrder,this.static=B.static,this.animations=B.animations.slice(),this.userData=JSON.parse(JSON.stringify(B.userData)),U===!0)for(let t=0;t<B.children.length;t++){let i=B.children[t];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tt.DEFAULT_UP=new _(0,1,0);tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var DB=class extends tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hl={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new DB,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new DB,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new DB,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(B){return this._targetRay!==null&&this._targetRay.dispatchEvent(B),this._grip!==null&&this._grip.dispatchEvent(B),this._hand!==null&&this._hand.dispatchEvent(B),this}connect(B){if(B&&B.hand){let U=this._hand;if(U)for(let t of B.hand.values())this._getHandJoint(U,t)}return this.dispatchEvent({type:"connected",data:B}),this}disconnect(B){return this.dispatchEvent({type:"disconnected",data:B}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(B,U,t){let i=null,A=null,s=null,n=this._targetRay,a=this._grip,r=this._hand;if(B&&U.session.visibilityState!=="visible-blurred"){if(r&&B.hand){s=!0;for(let I of B.hand.values()){let Z=U.getJointPose(I,t),k=this._getHandJoint(r,I);Z!==null&&(k.matrix.fromArray(Z.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.matrixWorldNeedsUpdate=!0,k.jointRadius=Z.radius),k.visible=Z!==null}let d=r.joints["index-finger-tip"],o=r.joints["thumb-tip"],c=d.position.distanceTo(o.position),h=.02,p=.005;r.inputState.pinching&&c>h+p?(r.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:B.handedness,target:this})):!r.inputState.pinching&&c<=h-p&&(r.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:B.handedness,target:this}))}else a!==null&&B.gripSpace&&(A=U.getPose(B.gripSpace,t),A!==null&&(a.matrix.fromArray(A.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,A.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(A.linearVelocity)):a.hasLinearVelocity=!1,A.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(A.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:B,target:this})));n!==null&&(i=U.getPose(B.targetRaySpace,t),i===null&&A!==null&&(i=A),i!==null&&(n.matrix.fromArray(i.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,i.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(i.linearVelocity)):n.hasLinearVelocity=!1,i.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(i.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent(Hl)))}return n!==null&&(n.visible=i!==null),a!==null&&(a.visible=A!==null),r!==null&&(r.visible=s!==null),this}_getHandJoint(B,U){if(B.joints[U.jointName]===void 0){let t=new DB;t.matrixAutoUpdate=!1,t.visible=!1,B.joints[U.jointName]=t,B.add(t)}return B.joints[U.jointName]}},p0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ke={h:0,s:0,l:0},$a={h:0,s:0,l:0};function go(e,B,U){return U<0&&(U+=1),U>1&&(U-=1),U<1/6?e+(B-e)*6*U:U<1/2?B:U<2/3?e+(B-e)*6*(2/3-U):e}var TB=class{constructor(B,U,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(B,U,t)}set(B,U,t){if(U===void 0&&t===void 0){let i=B;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(B,U,t);return this}setScalar(B){return this.r=B,this.g=B,this.b=B,this}setHex(B,U=Ot){return B=Math.floor(B),this.r=(B>>16&255)/255,this.g=(B>>8&255)/255,this.b=(B&255)/255,$U.colorSpaceToWorking(this,U),this}setRGB(B,U,t,i=$U.workingColorSpace){return this.r=B,this.g=U,this.b=t,$U.colorSpaceToWorking(this,i),this}setHSL(B,U,t,i=$U.workingColorSpace){if(B=Ol(B,1),U=uU(U,0,1),t=uU(t,0,1),U===0)this.r=this.g=this.b=t;else{let A=t<=.5?t*(1+U):t+U-t*U,s=2*t-A;this.r=go(s,A,B+1/3),this.g=go(s,A,B),this.b=go(s,A,B-1/3)}return $U.colorSpaceToWorking(this,i),this}setStyle(B,U=Ot){function t(A){A!==void 0&&parseFloat(A)<1&&sU("Color: Alpha component of "+B+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(B)){let A,s=i[1],n=i[2];switch(s){case"rgb":case"rgba":if(A=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return t(A[4]),this.setRGB(Math.min(255,parseInt(A[1],10))/255,Math.min(255,parseInt(A[2],10))/255,Math.min(255,parseInt(A[3],10))/255,U);if(A=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return t(A[4]),this.setRGB(Math.min(100,parseFloat(A[1]))/100,Math.min(100,parseFloat(A[2]))/100,Math.min(100,parseFloat(A[3]))/100,U);break;case"hsl":case"hsla":if(A=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return t(A[4]),this.setHSL(parseFloat(A[1])/360,parseFloat(A[2])/100,parseFloat(A[3])/100,U);break;default:sU("Color: Unknown color model "+B)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(B)){let A=i[1],s=A.length;if(s===3)return this.setRGB(parseInt(A.charAt(0),16)/15,parseInt(A.charAt(1),16)/15,parseInt(A.charAt(2),16)/15,U);if(s===6)return this.setHex(parseInt(A,16),U);sU("Color: Invalid hex color "+B)}else if(B&&B.length>0)return this.setColorName(B,U);return this}setColorName(B,U=Ot){let t=p0[B.toLowerCase()];return t!==void 0?this.setHex(t,U):sU("Color: Unknown color "+B),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(B){return this.r=B.r,this.g=B.g,this.b=B.b,this}copySRGBToLinear(B){return this.r=de(B.r),this.g=de(B.g),this.b=de(B.b),this}copyLinearToSRGB(B){return this.r=wA(B.r),this.g=wA(B.g),this.b=wA(B.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(B=Ot){return $U.workingToColorSpace(St.copy(this),B),Math.round(uU(St.r*255,0,255))*65536+Math.round(uU(St.g*255,0,255))*256+Math.round(uU(St.b*255,0,255))}getHexString(B=Ot){return("000000"+this.getHex(B).toString(16)).slice(-6)}getHSL(B,U=$U.workingColorSpace){$U.workingToColorSpace(St.copy(this),U);let t=St.r,i=St.g,A=St.b,s=Math.max(t,i,A),n=Math.min(t,i,A),a,r,d=(n+s)/2;if(n===s)a=0,r=0;else{let o=s-n;switch(r=d<=.5?o/(s+n):o/(2-s-n),s){case t:a=(i-A)/o+(i<A?6:0);break;case i:a=(A-t)/o+2;break;case A:a=(t-i)/o+4;break}a/=6}return B.h=a,B.s=r,B.l=d,B}getRGB(B,U=$U.workingColorSpace){return $U.workingToColorSpace(St.copy(this),U),B.r=St.r,B.g=St.g,B.b=St.b,B}getStyle(B=Ot){$U.workingToColorSpace(St.copy(this),B);let U=St.r,t=St.g,i=St.b;return B!==Ot?`color(${B} ${U.toFixed(3)} ${t.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(U*255)},${Math.round(t*255)},${Math.round(i*255)})`}offsetHSL(B,U,t){return this.getHSL(Ke),this.setHSL(Ke.h+B,Ke.s+U,Ke.l+t)}add(B){return this.r+=B.r,this.g+=B.g,this.b+=B.b,this}addColors(B,U){return this.r=B.r+U.r,this.g=B.g+U.g,this.b=B.b+U.b,this}addScalar(B){return this.r+=B,this.g+=B,this.b+=B,this}sub(B){return this.r=Math.max(0,this.r-B.r),this.g=Math.max(0,this.g-B.g),this.b=Math.max(0,this.b-B.b),this}multiply(B){return this.r*=B.r,this.g*=B.g,this.b*=B.b,this}multiplyScalar(B){return this.r*=B,this.g*=B,this.b*=B,this}lerp(B,U){return this.r+=(B.r-this.r)*U,this.g+=(B.g-this.g)*U,this.b+=(B.b-this.b)*U,this}lerpColors(B,U,t){return this.r=B.r+(U.r-B.r)*t,this.g=B.g+(U.g-B.g)*t,this.b=B.b+(U.b-B.b)*t,this}lerpHSL(B,U){this.getHSL(Ke),B.getHSL($a);let t=uo(Ke.h,$a.h,U),i=uo(Ke.s,$a.s,U),A=uo(Ke.l,$a.l,U);return this.setHSL(t,i,A),this}setFromVector3(B){return this.r=B.x,this.g=B.y,this.b=B.z,this}applyMatrix3(B){let U=this.r,t=this.g,i=this.b,A=B.elements;return this.r=A[0]*U+A[3]*t+A[6]*i,this.g=A[1]*U+A[4]*t+A[7]*i,this.b=A[2]*U+A[5]*t+A[8]*i,this}equals(B){return B.r===this.r&&B.g===this.g&&B.b===this.b}fromArray(B,U=0){return this.r=B[U],this.g=B[U+1],this.b=B[U+2],this}toArray(B=[],U=0){return B[U]=this.r,B[U+1]=this.g,B[U+2]=this.b,B}fromBufferAttribute(B,U){return this.r=B.getX(U),this.g=B.getY(U),this.b=B.getZ(U),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},St=new TB;TB.NAMES=p0;var Ne=class extends tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new at,this.environmentIntensity=1,this.environmentRotation=new at,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(B,U){return super.copy(B,U),this.background=B.background!==null?B.background.clone():null,this.environment=B.environment!==null?B.environment.clone():null,this.fog=B.fog!==null?B.fog.clone():null,this.backgroundBlurriness=B.backgroundBlurriness,this.backgroundIntensity=B.backgroundIntensity,this.backgroundRotation.copy(B.backgroundRotation),this.environmentIntensity=B.environmentIntensity,this.environmentRotation.copy(B.environmentRotation),this.overrideMaterial=B.overrideMaterial!==null?B.overrideMaterial.clone():null,this.matrixAutoUpdate=B.matrixAutoUpdate,this}toJSON(B){let U=super.toJSON(B);return this.fog!==null&&(U.object.fog=this.fog.toJSON()),U.object.backgroundBlurriness=this.backgroundBlurriness,U.object.backgroundIntensity=this.backgroundIntensity,U.object.backgroundRotation=this.backgroundRotation.toArray(),U.object.environmentIntensity=this.environmentIntensity,U.object.environmentRotation=this.environmentRotation.toArray(),U}},gi=new _,se=new _,Co=new _,ne=new _,bA=new _,WA=new _,U4=new _,So=new _,Jo=new _,No=new _,jo=new GU,Go=new GU,zo=new GU,Je=class e{constructor(B=new _,U=new _,t=new _){this.a=B,this.b=U,this.c=t}static getNormal(B,U,t,i){i.subVectors(t,U),gi.subVectors(B,U),i.cross(gi);let A=i.lengthSq();return A>0?i.multiplyScalar(1/Math.sqrt(A)):i.set(0,0,0)}static getBarycoord(B,U,t,i,A){gi.subVectors(i,U),se.subVectors(t,U),Co.subVectors(B,U);let s=gi.dot(gi),n=gi.dot(se),a=gi.dot(Co),r=se.dot(se),d=se.dot(Co),o=s*r-n*n;if(o===0)return A.set(0,0,0),null;let c=1/o,h=(r*a-n*d)*c,p=(s*d-n*a)*c;return A.set(1-h-p,p,h)}static containsPoint(B,U,t,i){return this.getBarycoord(B,U,t,i,ne)===null?!1:ne.x>=0&&ne.y>=0&&ne.x+ne.y<=1}static getInterpolation(B,U,t,i,A,s,n,a){return this.getBarycoord(B,U,t,i,ne)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(A,ne.x),a.addScaledVector(s,ne.y),a.addScaledVector(n,ne.z),a)}static getInterpolatedAttribute(B,U,t,i,A,s){return jo.setScalar(0),Go.setScalar(0),zo.setScalar(0),jo.fromBufferAttribute(B,U),Go.fromBufferAttribute(B,t),zo.fromBufferAttribute(B,i),s.setScalar(0),s.addScaledVector(jo,A.x),s.addScaledVector(Go,A.y),s.addScaledVector(zo,A.z),s}static isFrontFacing(B,U,t,i){return gi.subVectors(t,U),se.subVectors(B,U),gi.cross(se).dot(i)<0}set(B,U,t){return this.a.copy(B),this.b.copy(U),this.c.copy(t),this}setFromPointsAndIndices(B,U,t,i){return this.a.copy(B[U]),this.b.copy(B[t]),this.c.copy(B[i]),this}setFromAttributeAndIndices(B,U,t,i){return this.a.fromBufferAttribute(B,U),this.b.fromBufferAttribute(B,t),this.c.fromBufferAttribute(B,i),this}clone(){return new this.constructor().copy(this)}copy(B){return this.a.copy(B.a),this.b.copy(B.b),this.c.copy(B.c),this}getArea(){return gi.subVectors(this.c,this.b),se.subVectors(this.a,this.b),gi.cross(se).length()*.5}getMidpoint(B){return B.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(B){return e.getNormal(this.a,this.b,this.c,B)}getPlane(B){return B.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(B,U){return e.getBarycoord(B,this.a,this.b,this.c,U)}getInterpolation(B,U,t,i,A){return e.getInterpolation(B,this.a,this.b,this.c,U,t,i,A)}containsPoint(B){return e.containsPoint(B,this.a,this.b,this.c)}isFrontFacing(B){return e.isFrontFacing(this.a,this.b,this.c,B)}intersectsBox(B){return B.intersectsTriangle(this)}closestPointToPoint(B,U){let t=this.a,i=this.b,A=this.c,s,n;bA.subVectors(i,t),WA.subVectors(A,t),So.subVectors(B,t);let a=bA.dot(So),r=WA.dot(So);if(a<=0&&r<=0)return U.copy(t);Jo.subVectors(B,i);let d=bA.dot(Jo),o=WA.dot(Jo);if(d>=0&&o<=d)return U.copy(i);let c=a*o-d*r;if(c<=0&&a>=0&&d<=0&&a-d>0)return s=a/(a-d),U.copy(t).addScaledVector(bA,s);No.subVectors(B,A);let h=bA.dot(No),p=WA.dot(No);if(p>=0&&h<=p)return U.copy(A);let I=h*r-a*p;if(I<=0&&r>=0&&p<=0)return n=r/(r-p),U.copy(t).addScaledVector(WA,n);let Z=d*p-h*o;if(Z<=0&&o-d>=0&&h-p>=0)return U4.subVectors(A,i),n=(o-d)/(o-d+(h-p)),U.copy(i).addScaledVector(U4,n);let k=1/(Z+I+c);return s=I*k,n=c*k,U.copy(t).addScaledVector(bA,s).addScaledVector(WA,n)}equals(B){return B.a.equals(this.a)&&B.b.equals(this.b)&&B.c.equals(this.c)}},si=class{constructor(B=new _(1/0,1/0,1/0),U=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=B,this.max=U}set(B,U){return this.min.copy(B),this.max.copy(U),this}setFromArray(B){this.makeEmpty();for(let U=0,t=B.length;U<t;U+=3)this.expandByPoint(Ci.fromArray(B,U));return this}setFromBufferAttribute(B){this.makeEmpty();for(let U=0,t=B.count;U<t;U++)this.expandByPoint(Ci.fromBufferAttribute(B,U));return this}setFromPoints(B){this.makeEmpty();for(let U=0,t=B.length;U<t;U++)this.expandByPoint(B[U]);return this}setFromCenterAndSize(B,U){let t=Ci.copy(U).multiplyScalar(.5);return this.min.copy(B).sub(t),this.max.copy(B).add(t),this}setFromObject(B,U=!1){return this.makeEmpty(),this.expandByObject(B,U)}clone(){return new this.constructor().copy(this)}copy(B){return this.min.copy(B.min),this.max.copy(B.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(B){return this.isEmpty()?B.set(0,0,0):B.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(B){return this.isEmpty()?B.set(0,0,0):B.subVectors(this.max,this.min)}expandByPoint(B){return this.min.min(B),this.max.max(B),this}expandByVector(B){return this.min.sub(B),this.max.add(B),this}expandByScalar(B){return this.min.addScalar(-B),this.max.addScalar(B),this}expandByObject(B,U=!1){B.updateWorldMatrix(!1,!1);let t=B.geometry;if(t!==void 0){let A=t.getAttribute("position");if(U===!0&&A!==void 0&&B.isInstancedMesh!==!0&&B.isBatchedMesh!==!0)for(let s=0,n=A.count;s<n;s++)B.isMesh===!0?B.getVertexPosition(s,Ci):Ci.fromBufferAttribute(A,s),Ci.applyMatrix4(B.matrixWorld),this.expandByPoint(Ci);else B.boundingBox!==void 0?(B.boundingBox===null&&B.computeBoundingBox(),qa.copy(B.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)),qa.applyMatrix4(B.matrixWorld),this.union(qa)}let i=B.children;for(let A=0,s=i.length;A<s;A++)this.expandByObject(i[A],U);return this}containsPoint(B){return B.x>=this.min.x&&B.x<=this.max.x&&B.y>=this.min.y&&B.y<=this.max.y&&B.z>=this.min.z&&B.z<=this.max.z}containsBox(B){return this.min.x<=B.min.x&&B.max.x<=this.max.x&&this.min.y<=B.min.y&&B.max.y<=this.max.y&&this.min.z<=B.min.z&&B.max.z<=this.max.z}getParameter(B,U){return U.set((B.x-this.min.x)/(this.max.x-this.min.x),(B.y-this.min.y)/(this.max.y-this.min.y),(B.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(B){return B.max.x>=this.min.x&&B.min.x<=this.max.x&&B.max.y>=this.min.y&&B.min.y<=this.max.y&&B.max.z>=this.min.z&&B.min.z<=this.max.z}intersectsSphere(B){return this.clampPoint(B.center,Ci),Ci.distanceToSquared(B.center)<=B.radius*B.radius}intersectsPlane(B){let U,t;return B.normal.x>0?(U=B.normal.x*this.min.x,t=B.normal.x*this.max.x):(U=B.normal.x*this.max.x,t=B.normal.x*this.min.x),B.normal.y>0?(U+=B.normal.y*this.min.y,t+=B.normal.y*this.max.y):(U+=B.normal.y*this.max.y,t+=B.normal.y*this.min.y),B.normal.z>0?(U+=B.normal.z*this.min.z,t+=B.normal.z*this.max.z):(U+=B.normal.z*this.max.z,t+=B.normal.z*this.min.z),U<=-B.constant&&t>=-B.constant}intersectsTriangle(B){if(this.isEmpty())return!1;this.getCenter(vs),Ka.subVectors(this.max,vs),EA.subVectors(B.a,vs),XA.subVectors(B.b,vs),_A.subVectors(B.c,vs),ge.subVectors(XA,EA),Ce.subVectors(_A,XA),iA.subVectors(EA,_A);let U=[0,-ge.z,ge.y,0,-Ce.z,Ce.y,0,-iA.z,iA.y,ge.z,0,-ge.x,Ce.z,0,-Ce.x,iA.z,0,-iA.x,-ge.y,ge.x,0,-Ce.y,Ce.x,0,-iA.y,iA.x,0];return!fo(U,EA,XA,_A,Ka)||(U=[1,0,0,0,1,0,0,0,1],!fo(U,EA,XA,_A,Ka))?!1:(ga.crossVectors(ge,Ce),U=[ga.x,ga.y,ga.z],fo(U,EA,XA,_A,Ka))}clampPoint(B,U){return U.copy(B).clamp(this.min,this.max)}distanceToPoint(B){return this.clampPoint(B,Ci).distanceTo(B)}getBoundingSphere(B){return this.isEmpty()?B.makeEmpty():(this.getCenter(B.center),B.radius=this.getSize(Ci).length()*.5),B}intersect(B){return this.min.max(B.min),this.max.min(B.max),this.isEmpty()&&this.makeEmpty(),this}union(B){return this.min.min(B.min),this.max.max(B.max),this}applyMatrix4(B){return this.isEmpty()?this:(ae[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(B),ae[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(B),ae[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(B),ae[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(B),ae[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(B),ae[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(B),ae[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(B),ae[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(B),this.setFromPoints(ae),this)}translate(B){return this.min.add(B),this.max.add(B),this}equals(B){return B.min.equals(this.min)&&B.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(B){return this.min.fromArray(B.min),this.max.fromArray(B.max),this}},ae=[new _,new _,new _,new _,new _,new _,new _,new _],Ci=new _,qa=new si,EA=new _,XA=new _,_A=new _,ge=new _,Ce=new _,iA=new _,vs=new _,Ka=new _,ga=new _,eA=new _;function fo(e,B,U,t,i){for(let A=0,s=e.length-3;A<=s;A+=3){eA.fromArray(e,A);let n=i.x*Math.abs(eA.x)+i.y*Math.abs(eA.y)+i.z*Math.abs(eA.z),a=B.dot(eA),r=U.dot(eA),d=t.dot(eA);if(Math.max(-Math.max(a,r,d),Math.min(a,r,d))>n)return!1}return!0}var Bt=new _,Ca=new mB,wl=0,oU=class extends vi{constructor(B,U,t=!1){if(super(),Array.isArray(B))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wl++}),this.name="",this.array=B,this.itemSize=U,this.count=B!==void 0?B.length/U:0,this.normalized=t,this.usage=Cc,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=B!==void 0?Nc(B):void 0}onUploadCallback(){}set needsUpdate(B){B===!0&&this.version++}setUsage(B){return this.usage=B,this}addUpdateRange(B,U){this.updateRanges.push({start:B,count:U})}clearUpdateRanges(){this.updateRanges.length=0}copy(B){return this.name=B.name,this.array=new B.array.constructor(B.array),this.itemSize=B.itemSize,this.count=B.count,this.normalized=B.normalized,this.usage=B.usage,this.gpuType=B.gpuType,this._normalizationScale=B._normalizationScale,this}copyAt(B,U,t){B*=this.itemSize,t*=U.itemSize;for(let i=0,A=this.itemSize;i<A;i++)this.array[B+i]=U.array[t+i];return this}copyArray(B){return this.array.set(B),this}applyMatrix3(B){if(this.itemSize===2)for(let U=0,t=this.count;U<t;U++)Ca.fromBufferAttribute(this,U),Ca.applyMatrix3(B),this.setXY(U,Ca.x,Ca.y);else if(this.itemSize===3)for(let U=0,t=this.count;U<t;U++)Bt.fromBufferAttribute(this,U),Bt.applyMatrix3(B),this.setXYZ(U,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(B){for(let U=0,t=this.count;U<t;U++)Bt.fromBufferAttribute(this,U),Bt.applyMatrix4(B),this.setXYZ(U,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(B){for(let U=0,t=this.count;U<t;U++)Bt.fromBufferAttribute(this,U),Bt.applyNormalMatrix(B),this.setXYZ(U,Bt.x,Bt.y,Bt.z);return this}transformDirection(B){for(let U=0,t=this.count;U<t;U++)Bt.fromBufferAttribute(this,U),Bt.transformDirection(B),this.setXYZ(U,Bt.x,Bt.y,Bt.z);return this}set(B,U=0){return this.array.set(B,U),this}getComponent(B,U){let t=this.array[B*this.itemSize+U];return this.normalized&&(t=this._denormalize(t)),t}setComponent(B,U,t){return this.normalized&&(t=this._normalize(t)),this.array[B*this.itemSize+U]=t,this}getX(B){let U=this.array[B*this.itemSize];return this.normalized&&(U=this._denormalize(U)),U}setX(B,U){return this.normalized&&(U=this._normalize(U)),this.array[B*this.itemSize]=U,this}getY(B){let U=this.array[B*this.itemSize+1];return this.normalized&&(U=this._denormalize(U)),U}setY(B,U){return this.normalized&&(U=this._normalize(U)),this.array[B*this.itemSize+1]=U,this}getZ(B){let U=this.array[B*this.itemSize+2];return this.normalized&&(U=this._denormalize(U)),U}setZ(B,U){return this.normalized&&(U=this._normalize(U)),this.array[B*this.itemSize+2]=U,this}getW(B){let U=this.array[B*this.itemSize+3];return this.normalized&&(U=this._denormalize(U)),U}setW(B,U){return this.normalized&&(U=this._normalize(U)),this.array[B*this.itemSize+3]=U,this}setXY(B,U,t){return B*=this.itemSize,this.normalized&&(U=this._normalize(U),t=this._normalize(t)),this.array[B+0]=U,this.array[B+1]=t,this}setXYZ(B,U,t,i){return B*=this.itemSize,this.normalized&&(U=this._normalize(U),t=this._normalize(t),i=this._normalize(i)),this.array[B+0]=U,this.array[B+1]=t,this.array[B+2]=i,this}setXYZW(B,U,t,i,A){return B*=this.itemSize,this.normalized&&(U=this._normalize(U),t=this._normalize(t),i=this._normalize(i),A=this._normalize(A)),this.array[B+0]=U,this.array[B+1]=t,this.array[B+2]=i,this.array[B+3]=A,this}onUpload(B){return this.onUploadCallback=B,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let B={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return B.name=this.name,B.usage=this.usage,B.gpuType=this.gpuType,B}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(B){let U=this._normalizationScale;return U!==void 0?Math.max(B/U,-1):yl(B,this.array)}_normalize(B){let U=this._normalizationScale;return U!==void 0?Math.round(B*U):bl(B,this.array)}};var sn=class extends oU{constructor(B,U,t){super(new Uint16Array(B),U,t)}};var nn=class extends oU{constructor(B,U,t){super(new Uint32Array(B),U,t)}};var _B=class extends oU{constructor(B,U,t){super(new Float32Array(B),U,t)}},Ql=new si,Ts=new _,Oo=new _,Ji=class{constructor(B=new _,U=-1){this.isSphere=!0,this.center=B,this.radius=U}set(B,U){return this.center.copy(B),this.radius=U,this}setFromPoints(B,U){let t=this.center;U!==void 0?t.copy(U):Ql.setFromPoints(B).getCenter(t);let i=0;for(let A=0,s=B.length;A<s;A++)i=Math.max(i,t.distanceToSquared(B[A]));return this.radius=Math.sqrt(i),this}copy(B){return this.center.copy(B.center),this.radius=B.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(B){return B.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(B){return B.distanceTo(this.center)-this.radius}intersectsSphere(B){let U=this.radius+B.radius;return B.center.distanceToSquared(this.center)<=U*U}intersectsBox(B){return B.intersectsSphere(this)}intersectsPlane(B){return Math.abs(B.distanceToPoint(this.center))<=this.radius}clampPoint(B,U){let t=this.center.distanceToSquared(B);return U.copy(B),t>this.radius*this.radius&&(U.sub(this.center).normalize(),U.multiplyScalar(this.radius).add(this.center)),U}getBoundingBox(B){return this.isEmpty()?(B.makeEmpty(),B):(B.set(this.center,this.center),B.expandByScalar(this.radius),B)}applyMatrix4(B){return this.center.applyMatrix4(B),this.radius=this.radius*B.getMaxScaleOnAxis(),this}translate(B){return this.center.add(B),this}expandByPoint(B){if(this.isEmpty())return this.center.copy(B),this.radius=0,this;Ts.subVectors(B,this.center);let U=Ts.lengthSq();if(U>this.radius*this.radius){let t=Math.sqrt(U),i=(t-this.radius)*.5;this.center.addScaledVector(Ts,i/t),this.radius+=i}return this}union(B){return B.isEmpty()?this:this.isEmpty()?(this.copy(B),this):(this.center.equals(B.center)===!0?this.radius=Math.max(this.radius,B.radius):(Oo.subVectors(B.center,this.center).setLength(B.radius),this.expandByPoint(Ts.copy(B.center).add(Oo)),this.expandByPoint(Ts.copy(B.center).sub(Oo))),this)}equals(B){return B.center.equals(this.center)&&B.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(B){return this.radius=B.radius,this.center.fromArray(B.center),this}},Pl=0,hi=new nU,yo=new tt,FA=new _,Ai=new si,Hs=new si,Zt=new _,rU=class e extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pl++}),this.uuid=me(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(B){return Array.isArray(B)?this.index=new(zl(B)?nn:sn)(B,1):this.index=B,this}setIndirect(B,U=0){return this.indirect=B,this.indirectOffset=U,this}getIndirect(){return this.indirect}getAttribute(B){return this.attributes[B]}setAttribute(B,U){return this.attributes[B]=U,this}deleteAttribute(B){return delete this.attributes[B],this}hasAttribute(B){return this.attributes[B]!==void 0}addGroup(B,U,t=0){this.groups.push({start:B,count:U,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(B,U){this.drawRange.start=B,this.drawRange.count=U}applyMatrix4(B){let U=this.attributes.position;U!==void 0&&(U.applyMatrix4(B),U.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let A=new cU().getNormalMatrix(B);t.applyNormalMatrix(A),t.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(B),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(B){return hi.makeRotationFromQuaternion(B),this.applyMatrix4(hi),this}rotateX(B){return hi.makeRotationX(B),this.applyMatrix4(hi),this}rotateY(B){return hi.makeRotationY(B),this.applyMatrix4(hi),this}rotateZ(B){return hi.makeRotationZ(B),this.applyMatrix4(hi),this}translate(B,U,t){return hi.makeTranslation(B,U,t),this.applyMatrix4(hi),this}scale(B,U,t){return hi.makeScale(B,U,t),this.applyMatrix4(hi),this}lookAt(B){return yo.lookAt(B),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(FA).negate(),this.translate(FA.x,FA.y,FA.z),this}setFromPoints(B){let U=this.getAttribute("position");if(U===void 0){let t=[];for(let i=0,A=B.length;i<A;i++){let s=B[i];t.push(s.x,s.y,s.z||0)}this.setAttribute("position",new _B(t,3))}else{let t=Math.min(B.length,U.count);for(let i=0;i<t;i++){let A=B[i];U.setXYZ(i,A.x,A.y,A.z||0)}B.length>U.count&&sU("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),U.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let B=this.attributes.position,U=this.morphAttributes.position;if(B&&B.isGLBufferAttribute){dU("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(B!==void 0){if(this.boundingBox.setFromBufferAttribute(B),U)for(let t=0,i=U.length;t<i;t++){let A=U[t];Ai.setFromBufferAttribute(A),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dU('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let B=this.attributes.position,U=this.morphAttributes.position;if(B&&B.isGLBufferAttribute){dU("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(B){let t=this.boundingSphere.center;if(Ai.setFromBufferAttribute(B),U)for(let A=0,s=U.length;A<s;A++){let n=U[A];Hs.setFromBufferAttribute(n),this.morphTargetsRelative?(Zt.addVectors(Ai.min,Hs.min),Ai.expandByPoint(Zt),Zt.addVectors(Ai.max,Hs.max),Ai.expandByPoint(Zt)):(Ai.expandByPoint(Hs.min),Ai.expandByPoint(Hs.max))}Ai.getCenter(t);let i=0;for(let A=0,s=B.count;A<s;A++)Zt.fromBufferAttribute(B,A),i=Math.max(i,t.distanceToSquared(Zt));if(U)for(let A=0,s=U.length;A<s;A++){let n=U[A],a=this.morphTargetsRelative;for(let r=0,d=n.count;r<d;r++)Zt.fromBufferAttribute(n,r),a&&(FA.fromBufferAttribute(B,r),Zt.add(FA)),i=Math.max(i,t.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&dU('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let B=this.index,U=this.attributes;if(B===null||U.position===void 0||U.normal===void 0||U.uv===void 0){dU("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=U.position,i=U.normal,A=U.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==t.count)&&(s=new oU(new Float32Array(4*t.count),4),this.setAttribute("tangent",s));let n=[],a=[],r=new Uint8Array(t.count);for(let q=0;q<t.count;q++)n[q]=new _,a[q]=new _;let d=new _,o=new _,c=new _,h=new mB,p=new mB,I=new mB,Z=new _,k=new _;function x(q,$,C){r[q]=r[$]=r[C]=1,d.fromBufferAttribute(t,q),o.fromBufferAttribute(t,$),c.fromBufferAttribute(t,C),h.fromBufferAttribute(A,q),p.fromBufferAttribute(A,$),I.fromBufferAttribute(A,C),o.sub(d),c.sub(d),p.sub(h),I.sub(h);let J=1/(p.x*I.y-I.x*p.y);isFinite(J)&&(Z.copy(o).multiplyScalar(I.y).addScaledVector(c,-p.y).multiplyScalar(J),k.copy(c).multiplyScalar(p.x).addScaledVector(o,-I.x).multiplyScalar(J),n[q].add(Z),n[$].add(Z),n[C].add(Z),a[q].add(k),a[$].add(k),a[C].add(k))}let R=this.groups;R.length===0&&(R=[{start:0,count:B.count}]);for(let q=0,$=R.length;q<$;++q){let C=R[q],J=C.start,N=C.count;for(let g=J,G=J+N;g<G;g+=3)x(B.getX(g+0),B.getX(g+1),B.getX(g+2))}let l=new _,K=new _,M=new _,m=new _;function u(q){M.fromBufferAttribute(i,q),m.copy(M);let $=n[q];l.copy($),l.sub(M.multiplyScalar(M.dot($))).normalize(),K.crossVectors(m,$);let J=K.dot(a[q])<0?-1:1;s.setXYZW(q,l.x,l.y,l.z,J)}for(let q=0,$=t.count;q<$;++q)r[q]&&u(q);this._transformed=!0}computeVertexNormals(){let B=this.index,U=this.getAttribute("position");if(U!==void 0){let t=this.getAttribute("normal");if(t===void 0||t.count!==U.count)t=new oU(new Float32Array(U.count*3),3),this.setAttribute("normal",t);else for(let c=0,h=t.count;c<h;c++)t.setXYZ(c,0,0,0);let i=new _,A=new _,s=new _,n=new _,a=new _,r=new _,d=new _,o=new _;if(B)for(let c=0,h=B.count;c<h;c+=3){let p=B.getX(c+0),I=B.getX(c+1),Z=B.getX(c+2);i.fromBufferAttribute(U,p),A.fromBufferAttribute(U,I),s.fromBufferAttribute(U,Z),d.subVectors(s,A),o.subVectors(i,A),d.cross(o),n.fromBufferAttribute(t,p),a.fromBufferAttribute(t,I),r.fromBufferAttribute(t,Z),n.add(d),a.add(d),r.add(d),t.setXYZ(p,n.x,n.y,n.z),t.setXYZ(I,a.x,a.y,a.z),t.setXYZ(Z,r.x,r.y,r.z)}else for(let c=0,h=U.count;c<h;c+=3)i.fromBufferAttribute(U,c+0),A.fromBufferAttribute(U,c+1),s.fromBufferAttribute(U,c+2),d.subVectors(s,A),o.subVectors(i,A),d.cross(o),t.setXYZ(c+0,d.x,d.y,d.z),t.setXYZ(c+1,d.x,d.y,d.z),t.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let B=this.attributes.normal;for(let U=0,t=B.count;U<t;U++)Zt.fromBufferAttribute(B,U),Zt.normalize(),B.setXYZ(U,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function B(n,a){let r=n.array,d=n.itemSize,o=n.normalized,c=new r.constructor(a.length*d),h=0,p=0;for(let I=0,Z=a.length;I<Z;I++){n.isInterleavedBufferAttribute?h=a[I]*n.data.stride+n.offset:h=a[I]*d;for(let k=0;k<d;k++)c[p++]=r[h++]}return new oU(c,d,o)}if(this.index===null)return sU("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let U=new e,t=this.index.array,i=this.attributes;for(let n in i){let a=i[n],r=B(a,t);U.setAttribute(n,r)}let A=this.morphAttributes;for(let n in A){let a=[],r=A[n];for(let d=0,o=r.length;d<o;d++){let c=r[d],h=B(c,t);a.push(h)}U.morphAttributes[n]=a}U.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let n=0,a=s.length;n<a;n++){let r=s[n];U.addGroup(r.start,r.count,r.materialIndex)}return U}toJSON(){let B={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(B.uuid=this.uuid,B.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,B.name=this.name,Object.keys(this.userData).length>0&&(B.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let r in a)a[r]!==void 0&&(B[r]=a[r]);return B}B.data={attributes:{}};let U=this.index;U!==null&&(B.data.index={type:U.array.constructor.name,array:Array.prototype.slice.call(U.array)});let t=this.attributes;for(let a in t){let r=t[a];B.data.attributes[a]=r.toJSON(B.data)}let i={},A=!1;for(let a in this.morphAttributes){let r=this.morphAttributes[a],d=[];for(let o=0,c=r.length;o<c;o++){let h=r[o];d.push(h.toJSON(B.data))}d.length>0&&(i[a]=d,A=!0)}A&&(B.data.morphAttributes=i,B.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(B.data.groups=JSON.parse(JSON.stringify(s)));let n=this.boundingSphere;return n!==null&&(B.data.boundingSphere=n.toJSON()),B}clone(){return new this.constructor().copy(this)}copy(B){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let U={};this.name=B.name;let t=B.index;t!==null&&this.setIndex(t.clone());let i=B.attributes;for(let r in i){let d=i[r];this.setAttribute(r,d.clone(U))}let A=B.morphAttributes;for(let r in A){let d=[],o=A[r];for(let c=0,h=o.length;c<h;c++)d.push(o[c].clone(U));this.morphAttributes[r]=d}this.morphTargetsRelative=B.morphTargetsRelative;let s=B.groups;for(let r=0,d=s.length;r<d;r++){let o=s[r];this.addGroup(o.start,o.count,o.materialIndex)}let n=B.boundingBox;n!==null&&(this.boundingBox=n.clone());let a=B.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=B.drawRange.start,this.drawRange.count=B.drawRange.count,this.userData=B.userData,this._transformed=B._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rA=class{constructor(B,U){this.isInterleavedBuffer=!0,this.array=B,this.stride=U,this.count=B!==void 0?B.length/U:0,this.usage=Cc,this.updateRanges=[],this.version=0,this.uuid=me()}onUploadCallback(){}set needsUpdate(B){B===!0&&this.version++}setUsage(B){return this.usage=B,this}addUpdateRange(B,U){this.updateRanges.push({start:B,count:U})}clearUpdateRanges(){this.updateRanges.length=0}copy(B){return this.array=new B.array.constructor(B.array),this.count=B.count,this.stride=B.stride,this.usage=B.usage,this}copyAt(B,U,t){B*=this.stride,t*=U.stride;for(let i=0,A=this.stride;i<A;i++)this.array[B+i]=U.array[t+i];return this}set(B,U=0){return this.array.set(B,U),this}clone(B){B.arrayBuffers===void 0&&(B.arrayBuffers={});let U=t4(this.array);B.arrayBuffers[U]===void 0&&(B.arrayBuffers[U]=this.array.slice(0).buffer);let t=new this.array.constructor(B.arrayBuffers[U]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(B){return this.onUploadCallback=B,this}toJSON(B){B.arrayBuffers===void 0&&(B.arrayBuffers={});let U=t4(this.array);B.arrayBuffers[U]===void 0&&(B.arrayBuffers[U]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let t={uuid:this.uuid,buffer:U,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}};function t4(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=me()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var bo=new _,Yl=new _,Dl=new cU,Si=class{constructor(B=new _(1,0,0),U=0){this.isPlane=!0,this.normal=B,this.constant=U}set(B,U){return this.normal.copy(B),this.constant=U,this}setComponents(B,U,t,i){return this.normal.set(B,U,t),this.constant=i,this}setFromNormalAndCoplanarPoint(B,U){return this.normal.copy(B),this.constant=-U.dot(this.normal),this}setFromCoplanarPoints(B,U,t){let i=bo.subVectors(t,U).cross(Yl.subVectors(B,U)).normalize();return this.setFromNormalAndCoplanarPoint(i,B),this}copy(B){return this.normal.copy(B.normal),this.constant=B.constant,this}normalize(){let B=1/this.normal.length();return this.normal.multiplyScalar(B),this.constant*=B,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(B){return this.normal.dot(B)+this.constant}distanceToSphere(B){return this.distanceToPoint(B.center)-B.radius}projectPoint(B,U){return U.copy(B).addScaledVector(this.normal,-this.distanceToPoint(B))}intersectLine(B,U,t=!0){let i=B.delta(bo),A=this.normal.dot(i);if(A===0)return this.distanceToPoint(B.start)===0?U.copy(B.start):null;let s=-(B.start.dot(this.normal)+this.constant)/A;return t===!0&&(s<0||s>1)?null:U.copy(B.start).addScaledVector(i,s)}intersectsLine(B){let U=this.distanceToPoint(B.start),t=this.distanceToPoint(B.end);return U<0&&t>0||t<0&&U>0}intersectsBox(B){return B.intersectsPlane(this)}intersectsSphere(B){return B.intersectsPlane(this)}coplanarPoint(B){return B.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(B,U){let t=U||Dl.getNormalMatrix(B),i=this.coplanarPoint(bo).applyMatrix4(B),A=this.normal.applyMatrix3(t).normalize();return this.constant=-i.dot(A),this}translate(B){return this.constant-=B.dot(this.normal),this}equals(B){return B.normal.equals(this.normal)&&B.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(B){return this.normal.fromArray(B.normal),this.constant=B.constant,this}},Bx=0,ce=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=me(),this.name="",this.type="Material",this.blending=hs,this.side=be,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=fn,this.blendEquation=mA,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new TB(0,0,0),this.blendAlpha=0,this.depthFunc=QA,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=i0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(B){this._alphaTest>0!=B>0&&this.version++,this._alphaTest=B}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(B){if(B!==void 0)for(let U in B){let t=B[U];if(t===void 0){sU(`Material: parameter '${U}' has value of undefined.`);continue}let i=this[U];if(i===void 0){sU(`Material: '${U}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(t):i&&i.isVector2&&t&&t.isVector2||i&&i.isEuler&&t&&t.isEuler||i&&i.isVector3&&t&&t.isVector3?i.copy(t):this[U]=t}}toJSON(B){let U=B===void 0||typeof B=="string";U&&(B={textures:{},images:{}});let t={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,t.blending=this.blending,t.side=this.side,t.shadowSide=this.shadowSide,t.vertexColors=this.vertexColors,t.opacity=this.opacity,t.transparent=this.transparent,t.blendSrc=this.blendSrc,t.blendDst=this.blendDst,t.blendEquation=this.blendEquation,t.blendSrcAlpha=this.blendSrcAlpha,t.blendDstAlpha=this.blendDstAlpha,t.blendEquationAlpha=this.blendEquationAlpha,t.blendColor=this.blendColor.getHex(),t.blendAlpha=this.blendAlpha,t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.clipIntersection=this.clipIntersection,t.clipShadows=this.clipShadows,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,t.stencilWrite=this.stencilWrite,t.polygonOffset=this.polygonOffset,t.polygonOffsetFactor=this.polygonOffsetFactor,t.polygonOffsetUnits=this.polygonOffsetUnits,t.dithering=this.dithering,t.alphaTest=this.alphaTest,t.alphaHash=this.alphaHash,t.alphaToCoverage=this.alphaToCoverage,t.premultipliedAlpha=this.premultipliedAlpha,t.forceSinglePass=this.forceSinglePass,t.allowOverride=this.allowOverride,t.visible=this.visible,t.toneMapped=this.toneMapped,t.name=this.name,this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(t.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(t.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(B).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(B).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(B).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(B).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(t.sheenColorMap=this.sheenColorMap.toJSON(B).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(t.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(B).uuid),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(t.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(B).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(B).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(B).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(B).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(B).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(B).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(B).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(B).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(B).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(B).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(B).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(B).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(B).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(B).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(B).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(B).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(B).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(B).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(B).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(B).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(B).uuid),this.attenuationDistance!==void 0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(t.clippingPlanes=this.clippingPlanes.map(A=>A.toJSON())),this.rotation!==void 0&&(t.rotation=this.rotation),this.depthPacking!==void 0&&(t.depthPacking=this.depthPacking),this.linewidth!==void 0&&(t.linewidth=this.linewidth),this.linecap!==void 0&&(t.linecap=this.linecap),this.linejoin!==void 0&&(t.linejoin=this.linejoin),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.wireframe!==void 0&&(t.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(t.flatShading=this.flatShading),this.fog!==void 0&&(t.fog=this.fog),Object.keys(this.userData).length>0&&(t.userData=this.userData);function i(A){let s=[];for(let n in A){let a=A[n];delete a.metadata,s.push(a)}return s}if(U){let A=i(B.textures),s=i(B.images);A.length>0&&(t.textures=A),s.length>0&&(t.images=s)}return t}fromJSON(B,U){if(B.uuid!==void 0&&(this.uuid=B.uuid),B.name!==void 0&&(this.name=B.name),B.color!==void 0&&this.color!==void 0&&this.color.setHex(B.color),B.roughness!==void 0&&(this.roughness=B.roughness),B.metalness!==void 0&&(this.metalness=B.metalness),B.sheen!==void 0&&(this.sheen=B.sheen),B.sheenColor!==void 0&&(this.sheenColor=new TB().setHex(B.sheenColor)),B.sheenRoughness!==void 0&&(this.sheenRoughness=B.sheenRoughness),B.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(B.emissive),B.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(B.specular),B.specularIntensity!==void 0&&(this.specularIntensity=B.specularIntensity),B.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(B.specularColor),B.shininess!==void 0&&(this.shininess=B.shininess),B.clearcoat!==void 0&&(this.clearcoat=B.clearcoat),B.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=B.clearcoatRoughness),B.diffuseRoughness!==void 0&&(this.diffuseRoughness=B.diffuseRoughness),B.dispersion!==void 0&&(this.dispersion=B.dispersion),B.retroreflectivity!==void 0&&(this.retroreflectivity=B.retroreflectivity),B.iridescence!==void 0&&(this.iridescence=B.iridescence),B.iridescenceIOR!==void 0&&(this.iridescenceIOR=B.iridescenceIOR),B.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=B.iridescenceThicknessMinimum),B.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=B.iridescenceThicknessMaximum),B.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=B.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=B.iridescenceThicknessRange[1]),B.transmission!==void 0&&(this.transmission=B.transmission),B.thickness!==void 0&&(this.thickness=B.thickness),B.attenuationDistance!==void 0&&(this.attenuationDistance=B.attenuationDistance),B.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(B.attenuationColor),B.anisotropy!==void 0&&(this.anisotropy=B.anisotropy),B.anisotropyRotation!==void 0&&(this.anisotropyRotation=B.anisotropyRotation),B.fog!==void 0&&(this.fog=B.fog),B.flatShading!==void 0&&(this.flatShading=B.flatShading),B.blending!==void 0&&(this.blending=B.blending),B.combine!==void 0&&(this.combine=B.combine),B.side!==void 0&&(this.side=B.side),B.shadowSide!==void 0&&(this.shadowSide=B.shadowSide),B.opacity!==void 0&&(this.opacity=B.opacity),B.transparent!==void 0&&(this.transparent=B.transparent),B.alphaTest!==void 0&&(this.alphaTest=B.alphaTest),B.alphaHash!==void 0&&(this.alphaHash=B.alphaHash),B.depthFunc!==void 0&&(this.depthFunc=B.depthFunc),B.depthTest!==void 0&&(this.depthTest=B.depthTest),B.depthWrite!==void 0&&(this.depthWrite=B.depthWrite),B.colorWrite!==void 0&&(this.colorWrite=B.colorWrite),B.clippingPlanes!==void 0&&(this.clippingPlanes=B.clippingPlanes.map(t=>new Si().fromJSON(t))),B.clipIntersection!==void 0&&(this.clipIntersection=B.clipIntersection),B.clipShadows!==void 0&&(this.clipShadows=B.clipShadows),B.depthPacking!==void 0&&(this.depthPacking=B.depthPacking),B.blendSrc!==void 0&&(this.blendSrc=B.blendSrc),B.blendDst!==void 0&&(this.blendDst=B.blendDst),B.blendEquation!==void 0&&(this.blendEquation=B.blendEquation),B.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=B.blendSrcAlpha),B.blendDstAlpha!==void 0&&(this.blendDstAlpha=B.blendDstAlpha),B.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=B.blendEquationAlpha),B.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(B.blendColor),B.blendAlpha!==void 0&&(this.blendAlpha=B.blendAlpha),B.stencilWriteMask!==void 0&&(this.stencilWriteMask=B.stencilWriteMask),B.stencilFunc!==void 0&&(this.stencilFunc=B.stencilFunc),B.stencilRef!==void 0&&(this.stencilRef=B.stencilRef),B.stencilFuncMask!==void 0&&(this.stencilFuncMask=B.stencilFuncMask),B.stencilFail!==void 0&&(this.stencilFail=B.stencilFail),B.stencilZFail!==void 0&&(this.stencilZFail=B.stencilZFail),B.stencilZPass!==void 0&&(this.stencilZPass=B.stencilZPass),B.stencilWrite!==void 0&&(this.stencilWrite=B.stencilWrite),B.wireframe!==void 0&&(this.wireframe=B.wireframe),B.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=B.wireframeLinewidth),B.wireframeLinecap!==void 0&&(this.wireframeLinecap=B.wireframeLinecap),B.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=B.wireframeLinejoin),B.rotation!==void 0&&(this.rotation=B.rotation),B.linewidth!==void 0&&(this.linewidth=B.linewidth),B.linecap!==void 0&&(this.linecap=B.linecap),B.linejoin!==void 0&&(this.linejoin=B.linejoin),B.dashSize!==void 0&&(this.dashSize=B.dashSize),B.gapSize!==void 0&&(this.gapSize=B.gapSize),B.scale!==void 0&&(this.scale=B.scale),B.polygonOffset!==void 0&&(this.polygonOffset=B.polygonOffset),B.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=B.polygonOffsetFactor),B.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=B.polygonOffsetUnits),B.dithering!==void 0&&(this.dithering=B.dithering),B.alphaToCoverage!==void 0&&(this.alphaToCoverage=B.alphaToCoverage),B.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=B.premultipliedAlpha),B.forceSinglePass!==void 0&&(this.forceSinglePass=B.forceSinglePass),B.allowOverride!==void 0&&(this.allowOverride=B.allowOverride),B.visible!==void 0&&(this.visible=B.visible),B.toneMapped!==void 0&&(this.toneMapped=B.toneMapped),B.userData!==void 0&&(this.userData=B.userData),B.vertexColors!==void 0&&(typeof B.vertexColors=="number"?this.vertexColors=B.vertexColors>0:this.vertexColors=B.vertexColors),B.size!==void 0&&(this.size=B.size),B.sizeAttenuation!==void 0&&(this.sizeAttenuation=B.sizeAttenuation),B.map!==void 0&&(this.map=U[B.map]||null),B.matcap!==void 0&&(this.matcap=U[B.matcap]||null),B.alphaMap!==void 0&&(this.alphaMap=U[B.alphaMap]||null),B.bumpMap!==void 0&&(this.bumpMap=U[B.bumpMap]||null),B.bumpScale!==void 0&&(this.bumpScale=B.bumpScale),B.normalMap!==void 0&&(this.normalMap=U[B.normalMap]||null),B.normalMapType!==void 0&&(this.normalMapType=B.normalMapType),B.normalScale!==void 0){let t=B.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new mB().fromArray(t)}return B.displacementMap!==void 0&&(this.displacementMap=U[B.displacementMap]||null),B.displacementScale!==void 0&&(this.displacementScale=B.displacementScale),B.displacementBias!==void 0&&(this.displacementBias=B.displacementBias),B.roughnessMap!==void 0&&(this.roughnessMap=U[B.roughnessMap]||null),B.metalnessMap!==void 0&&(this.metalnessMap=U[B.metalnessMap]||null),B.emissiveMap!==void 0&&(this.emissiveMap=U[B.emissiveMap]||null),B.emissiveIntensity!==void 0&&(this.emissiveIntensity=B.emissiveIntensity),B.specularMap!==void 0&&(this.specularMap=U[B.specularMap]||null),B.specularIntensityMap!==void 0&&(this.specularIntensityMap=U[B.specularIntensityMap]||null),B.specularColorMap!==void 0&&(this.specularColorMap=U[B.specularColorMap]||null),B.envMap!==void 0&&(this.envMap=U[B.envMap]||null),B.envMapRotation!==void 0&&this.envMapRotation.fromArray(B.envMapRotation),B.envMapIntensity!==void 0&&(this.envMapIntensity=B.envMapIntensity),B.reflectivity!==void 0&&(this.reflectivity=B.reflectivity),B.refractionRatio!==void 0&&(this.refractionRatio=B.refractionRatio),B.lightMap!==void 0&&(this.lightMap=U[B.lightMap]||null),B.lightMapIntensity!==void 0&&(this.lightMapIntensity=B.lightMapIntensity),B.aoMap!==void 0&&(this.aoMap=U[B.aoMap]||null),B.aoMapIntensity!==void 0&&(this.aoMapIntensity=B.aoMapIntensity),B.gradientMap!==void 0&&(this.gradientMap=U[B.gradientMap]||null),B.clearcoatMap!==void 0&&(this.clearcoatMap=U[B.clearcoatMap]||null),B.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=U[B.clearcoatRoughnessMap]||null),B.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=U[B.clearcoatNormalMap]||null),B.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mB().fromArray(B.clearcoatNormalScale)),B.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=U[B.diffuseRoughnessMap]||null),B.iridescenceMap!==void 0&&(this.iridescenceMap=U[B.iridescenceMap]||null),B.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=U[B.iridescenceThicknessMap]||null),B.transmissionMap!==void 0&&(this.transmissionMap=U[B.transmissionMap]||null),B.thicknessMap!==void 0&&(this.thicknessMap=U[B.thicknessMap]||null),B.anisotropyMap!==void 0&&(this.anisotropyMap=U[B.anisotropyMap]||null),B.sheenColorMap!==void 0&&(this.sheenColorMap=U[B.sheenColorMap]||null),B.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=U[B.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(B){this.name=B.name,this.blending=B.blending,this.side=B.side,this.vertexColors=B.vertexColors,this.opacity=B.opacity,this.transparent=B.transparent,this.blendSrc=B.blendSrc,this.blendDst=B.blendDst,this.blendEquation=B.blendEquation,this.blendSrcAlpha=B.blendSrcAlpha,this.blendDstAlpha=B.blendDstAlpha,this.blendEquationAlpha=B.blendEquationAlpha,this.blendColor.copy(B.blendColor),this.blendAlpha=B.blendAlpha,this.depthFunc=B.depthFunc,this.depthTest=B.depthTest,this.depthWrite=B.depthWrite,this.stencilWriteMask=B.stencilWriteMask,this.stencilFunc=B.stencilFunc,this.stencilRef=B.stencilRef,this.stencilFuncMask=B.stencilFuncMask,this.stencilFail=B.stencilFail,this.stencilZFail=B.stencilZFail,this.stencilZPass=B.stencilZPass,this.stencilWrite=B.stencilWrite;let U=B.clippingPlanes,t=null;if(U!==null){let i=U.length;t=new Array(i);for(let A=0;A!==i;++A)t[A]=U[A].clone()}return this.clippingPlanes=t,this.clipIntersection=B.clipIntersection,this.clipShadows=B.clipShadows,this.shadowSide=B.shadowSide,this.colorWrite=B.colorWrite,this.precision=B.precision,this.polygonOffset=B.polygonOffset,this.polygonOffsetFactor=B.polygonOffsetFactor,this.polygonOffsetUnits=B.polygonOffsetUnits,this.dithering=B.dithering,this.alphaTest=B.alphaTest,this.alphaHash=B.alphaHash,this.alphaToCoverage=B.alphaToCoverage,this.premultipliedAlpha=B.premultipliedAlpha,this.forceSinglePass=B.forceSinglePass,this.allowOverride=B.allowOverride,this.visible=B.visible,this.toneMapped=B.toneMapped,this.userData=JSON.parse(JSON.stringify(B.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(B){B===!0&&this.version++}};var re=new _,Wo=new _,Sa=new _,Ja=new _,dA=class{constructor(B=new _,U=new _(0,0,-1)){this.origin=B,this.direction=U}set(B,U){return this.origin.copy(B),this.direction.copy(U),this}copy(B){return this.origin.copy(B.origin),this.direction.copy(B.direction),this}at(B,U){return U.copy(this.origin).addScaledVector(this.direction,B)}lookAt(B){return this.direction.copy(B).sub(this.origin).normalize(),this}recast(B){return this.origin.copy(this.at(B,re)),this}closestPointToPoint(B,U){U.subVectors(B,this.origin);let t=U.dot(this.direction);return t<0?U.copy(this.origin):U.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(B){return Math.sqrt(this.distanceSqToPoint(B))}distanceSqToPoint(B){let U=re.subVectors(B,this.origin).dot(this.direction);return U<0?this.origin.distanceToSquared(B):(re.copy(this.origin).addScaledVector(this.direction,U),re.distanceToSquared(B))}distanceSqToSegment(B,U,t,i){Wo.copy(B).add(U).multiplyScalar(.5),Sa.copy(U).sub(B).normalize(),Ja.copy(this.origin).sub(Wo);let A=B.distanceTo(U)*.5,s=-this.direction.dot(Sa),n=Ja.dot(this.direction),a=-Ja.dot(Sa),r=Ja.lengthSq(),d=Math.abs(1-s*s),o,c,h,p;if(d>0)if(o=s*a-n,c=s*n-a,p=A*d,o>=0)if(c>=-p)if(c<=p){let I=1/d;o*=I,c*=I,h=o*(o+s*c+2*n)+c*(s*o+c+2*a)+r}else c=A,o=Math.max(0,-(s*c+n)),h=-o*o+c*(c+2*a)+r;else c=-A,o=Math.max(0,-(s*c+n)),h=-o*o+c*(c+2*a)+r;else c<=-p?(o=Math.max(0,-(-s*A+n)),c=o>0?-A:Math.min(Math.max(-A,-a),A),h=-o*o+c*(c+2*a)+r):c<=p?(o=0,c=Math.min(Math.max(-A,-a),A),h=c*(c+2*a)+r):(o=Math.max(0,-(s*A+n)),c=o>0?A:Math.min(Math.max(-A,-a),A),h=-o*o+c*(c+2*a)+r);else c=s>0?-A:A,o=Math.max(0,-(s*c+n)),h=-o*o+c*(c+2*a)+r;return t&&t.copy(this.origin).addScaledVector(this.direction,o),i&&i.copy(Wo).addScaledVector(Sa,c),h}intersectSphere(B,U){if(B.radius<0)return null;re.subVectors(B.center,this.origin);let t=re.dot(this.direction),i=re.dot(re)-t*t,A=B.radius*B.radius;if(i>A)return null;let s=Math.sqrt(A-i),n=t-s,a=t+s;return a<0?null:n<0?this.at(a,U):this.at(n,U)}intersectsSphere(B){return B.radius<0?!1:this.distanceSqToPoint(B.center)<=B.radius*B.radius}distanceToPlane(B){let U=B.normal.dot(this.direction);if(U===0)return B.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(B.normal)+B.constant)/U;return t>=0?t:null}intersectPlane(B,U){let t=this.distanceToPlane(B);return t===null?null:this.at(t,U)}intersectsPlane(B){let U=B.distanceToPoint(this.origin);return U===0||B.normal.dot(this.direction)*U<0}intersectBox(B,U){let t,i,A,s,n,a,r=1/this.direction.x,d=1/this.direction.y,o=1/this.direction.z,c=this.origin;return r>=0?(t=(B.min.x-c.x)*r,i=(B.max.x-c.x)*r):(t=(B.max.x-c.x)*r,i=(B.min.x-c.x)*r),d>=0?(A=(B.min.y-c.y)*d,s=(B.max.y-c.y)*d):(A=(B.max.y-c.y)*d,s=(B.min.y-c.y)*d),t>s||A>i||((A>t||isNaN(t))&&(t=A),(s<i||isNaN(i))&&(i=s),o>=0?(n=(B.min.z-c.z)*o,a=(B.max.z-c.z)*o):(n=(B.max.z-c.z)*o,a=(B.min.z-c.z)*o),t>a||n>i)||((n>t||t!==t)&&(t=n),(a<i||i!==i)&&(i=a),i<0)?null:this.at(t>=0?t:i,U)}intersectsBox(B){return this.intersectBox(B,re)!==null}intersectTriangle(B,U,t,i,A){let s=this.origin,n=this.direction,a=n.x,r=n.y,d=n.z,o=B.x-s.x,c=B.y-s.y,h=B.z-s.z,p=U.x-s.x,I=U.y-s.y,Z=U.z-s.z,k=t.x-s.x,x=t.y-s.y,R=t.z-s.z,l=Math.abs(a),K=Math.abs(r),M=Math.abs(d),m,u,q,$,C,J,N,g,G,z,f,b;if(l>=K&&l>=M?(q=a,J=o,G=p,b=k,a>=0?(m=r,u=d,$=c,C=h,N=I,g=Z,z=x,f=R):(m=d,u=r,$=h,C=c,N=Z,g=I,z=R,f=x)):K>=M?(q=r,J=c,G=I,b=x,r>=0?(m=d,u=a,$=h,C=o,N=Z,g=p,z=R,f=k):(m=a,u=d,$=o,C=h,N=p,g=Z,z=k,f=R)):(q=d,J=h,G=Z,b=R,d>=0?(m=a,u=r,$=o,C=c,N=p,g=I,z=k,f=x):(m=r,u=a,$=c,C=o,N=I,g=p,z=x,f=k)),q===0)return null;let y=m/q,W=u/q,v=1/q,BB=$-y*J,aB=C-W*J,w=N-y*G,Y=g-W*G,eB=z-y*b,pB=f-W*b,dB=eB*Y-pB*w,uB=BB*pB-aB*eB,VB=w*aB-Y*BB;if(i){if(dB<0||uB<0||VB<0)return null}else if((dB<0||uB<0||VB<0)&&(dB>0||uB>0||VB>0))return null;let RB=dB+uB+VB;if(RB===0)return null;let FB=v*(dB*J+uB*G+VB*b);return(RB>0?FB<0:FB>0)?null:this.at(FB/RB,A)}applyMatrix4(B){return this.origin.applyMatrix4(B),this.direction.transformDirection(B),this}equals(B){return B.origin.equals(this.origin)&&B.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class extends ce{constructor(B){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new TB(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new at,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(B)}copy(B){return super.copy(B),this.color.copy(B.color),this.map=B.map,this.lightMap=B.lightMap,this.lightMapIntensity=B.lightMapIntensity,this.aoMap=B.aoMap,this.aoMapIntensity=B.aoMapIntensity,this.specularMap=B.specularMap,this.alphaMap=B.alphaMap,this.envMap=B.envMap,this.envMapRotation.copy(B.envMapRotation),this.combine=B.combine,this.reflectivity=B.reflectivity,this.refractionRatio=B.refractionRatio,this.wireframe=B.wireframe,this.wireframeLinewidth=B.wireframeLinewidth,this.wireframeLinecap=B.wireframeLinecap,this.wireframeLinejoin=B.wireframeLinejoin,this.fog=B.fog,this}},i4=new nU,AA=new dA,Na=new Ji,e4=new _,ja=new _,Ga=new _,za=new _,Eo=new _,fa=new _,A4=new _,Oa=new _,cB=class extends tt{constructor(B=new rU,U=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=B,this.material=U,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(B,U){return super.copy(B,U),B.morphTargetInfluences!==void 0?this.morphTargetInfluences=B.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,B.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},B.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(B.material)?B.material.slice():B.material,this.geometry=B.geometry,this}updateMorphTargets(){let U=this.geometry.morphAttributes,t=Object.keys(U);if(t.length>0){let i=U[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let A=0,s=i.length;A<s;A++){let n=i[A].name||String(A);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=A}}}}getVertexPosition(B,U){let t=this.geometry,i=t.attributes.position,A=t.morphAttributes.position,s=t.morphTargetsRelative;U.fromBufferAttribute(i,B);let n=this.morphTargetInfluences;if(A&&n){fa.set(0,0,0);for(let a=0,r=A.length;a<r;a++){let d=n[a],o=A[a];d!==0&&(Eo.fromBufferAttribute(o,B),s?fa.addScaledVector(Eo,d):fa.addScaledVector(Eo.sub(U),d))}U.add(fa)}return U}intersectsFrustum(B){return B.intersectsObject(this)}raycast(B,U){let t=this.geometry,i=this.material,A=this.matrixWorld;i!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),Na.copy(t.boundingSphere),Na.applyMatrix4(A),AA.copy(B.ray).recast(B.near),!(Na.containsPoint(AA.origin)===!1&&(AA.intersectSphere(Na,e4)===null||AA.origin.distanceToSquared(e4)>(B.far-B.near)**2))&&(i4.copy(A).invert(),AA.copy(B.ray).applyMatrix4(i4),!(t.boundingBox!==null&&AA.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(B,U,AA)))}_computeIntersections(B,U,t){let i,A=this.geometry,s=this.material,n=A.index,a=A.attributes.position,r=A.attributes.uv,d=A.attributes.uv1,o=A.attributes.normal,c=A.groups,h=A.drawRange;if(n!==null)if(Array.isArray(s))for(let p=0,I=c.length;p<I;p++){let Z=c[p],k=s[Z.materialIndex],x=Math.max(Z.start,h.start),R=Math.min(n.count,Math.min(Z.start+Z.count,h.start+h.count));for(let l=x,K=R;l<K;l+=3){let M=n.getX(l),m=n.getX(l+1),u=n.getX(l+2);i=ya(this,k,B,t,r,d,o,M,m,u),i&&(i.faceIndex=Math.floor(l/3),i.face.materialIndex=Z.materialIndex,U.push(i))}}else{let p=Math.max(0,h.start),I=Math.min(n.count,h.start+h.count);for(let Z=p,k=I;Z<k;Z+=3){let x=n.getX(Z),R=n.getX(Z+1),l=n.getX(Z+2);i=ya(this,s,B,t,r,d,o,x,R,l),i&&(i.faceIndex=Math.floor(Z/3),U.push(i))}}else if(a!==void 0)if(Array.isArray(s))for(let p=0,I=c.length;p<I;p++){let Z=c[p],k=s[Z.materialIndex],x=Math.max(Z.start,h.start),R=Math.min(a.count,Math.min(Z.start+Z.count,h.start+h.count));for(let l=x,K=R;l<K;l+=3){let M=l,m=l+1,u=l+2;i=ya(this,k,B,t,r,d,o,M,m,u),i&&(i.faceIndex=Math.floor(l/3),i.face.materialIndex=Z.materialIndex,U.push(i))}}else{let p=Math.max(0,h.start),I=Math.min(a.count,h.start+h.count);for(let Z=p,k=I;Z<k;Z+=3){let x=Z,R=Z+1,l=Z+2;i=ya(this,s,B,t,r,d,o,x,R,l),i&&(i.faceIndex=Math.floor(Z/3),U.push(i))}}}};function Ux(e,B,U,t,i,A,s,n){let a;if(B.side===YU?a=t.intersectTriangle(s,A,i,!0,n):a=t.intersectTriangle(i,A,s,B.side===be,n),a===null)return null;Oa.copy(n),Oa.applyMatrix4(e.matrixWorld);let r=U.ray.origin.distanceTo(Oa);return r<U.near||r>U.far?null:{distance:r,point:Oa.clone(),object:e}}function ya(e,B,U,t,i,A,s,n,a,r){e.getVertexPosition(n,ja),e.getVertexPosition(a,Ga),e.getVertexPosition(r,za);let d=Ux(e,B,U,t,ja,Ga,za,A4);if(d){let o=new _;Je.getBarycoord(A4,ja,Ga,za,o),i&&(d.uv=Je.getInterpolatedAttribute(i,n,a,r,o,new mB)),A&&(d.uv1=Je.getInterpolatedAttribute(A,n,a,r,o,new mB)),s&&(d.normal=Je.getInterpolatedAttribute(s,n,a,r,o,new _),d.normal.dot(t.direction)>0&&d.normal.multiplyScalar(-1));let c={a:n,b:a,c:r,normal:new _,materialIndex:0};Je.getNormal(ja,Ga,za,c.normal),d.face=c,d.barycoord=o}return d}var ws=new GU,s4=new GU,n4=new GU,tx=new GU,a4=new nU,ba=new _,Xo=new Ji,r4=new nU,_o=new dA,an=class extends cB{constructor(B,U){super(B,U),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=To,this.bindMatrix=new nU,this.bindMatrixInverse=new nU,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let B=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let U=B.getAttribute("position");for(let t=0;t<U.count;t++)this.getVertexPosition(t,ba),this.boundingBox.expandByPoint(ba)}computeBoundingSphere(){let B=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ji),this.boundingSphere.makeEmpty();let U=B.getAttribute("position");for(let t=0;t<U.count;t++)this.getVertexPosition(t,ba),this.boundingSphere.expandByPoint(ba)}copy(B,U){return super.copy(B,U),this.bindMode=B.bindMode,this.bindMatrix.copy(B.bindMatrix),this.bindMatrixInverse.copy(B.bindMatrixInverse),this.skeleton=B.skeleton,this.boundingBox=B.boundingBox!==null?B.boundingBox.clone():null,this.boundingSphere=B.boundingSphere!==null?B.boundingSphere.clone():null,this}raycast(B,U){let t=this.material,i=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(i),B.ray.intersectsSphere(Xo)!==!1&&(r4.copy(i).invert(),_o.copy(B.ray).applyMatrix4(r4),!(this.boundingBox!==null&&_o.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(B,U,_o)))}getVertexPosition(B,U){return super.getVertexPosition(B,U),this.applyBoneTransform(B,U),U}bind(B,U){this.skeleton=B,U===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),U=this.matrixWorld),this.bindMatrix.copy(U),this.bindMatrixInverse.copy(U).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let B=new GU,U=this.geometry.attributes.skinWeight;for(let t=0,i=U.count;t<i;t++){B.fromBufferAttribute(U,t);let A=1/B.manhattanLength();A!==1/0?B.multiplyScalar(A):B.set(1,0,0,0),U.setXYZW(t,B.x,B.y,B.z,B.w)}}updateMatrixWorld(B){super.updateMatrixWorld(B),this.bindMode===To?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===D4?this.bindMatrixInverse.copy(this.bindMatrix).invert():sU("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(B,U){let t=this.skeleton,i=this.geometry;s4.fromBufferAttribute(i.attributes.skinIndex,B),n4.fromBufferAttribute(i.attributes.skinWeight,B),U.isVector4?(ws.copy(U),U.set(0,0,0,0)):(ws.set(U.x,U.y,U.z,1),U.set(0,0,0)),ws.applyMatrix4(this.bindMatrix);for(let A=0;A<4;A++){let s=n4.getComponent(A);if(s!==0){let n=s4.getComponent(A);a4.multiplyMatrices(t.bones[n].matrixWorld,t.boneInverses[n]),U.addScaledVector(tx.copy(ws).applyMatrix4(a4),s)}}return U.isVector4&&(U.w=ws.w),U.applyMatrix4(this.bindMatrixInverse)}},es=class extends tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},je=class extends bt{constructor(B=null,U=1,t=1,i,A,s,n,a,r=mt,d=mt,o,c){super(null,s,n,a,r,d,i,A,o,c),this.isDataTexture=!0,this.image={data:B,width:U,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},d4=new nU,ix=new nU,rn=class e{constructor(B=[],U=[]){this.uuid=me(),this.bones=B.slice(0),this.boneInverses=U,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let B=this.bones,U=this.boneInverses;if(this.boneMatrices=new Float32Array(B.length*16),U.length===0)this.calculateInverses();else if(B.length!==U.length){sU("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,i=this.bones.length;t<i;t++)this.boneInverses.push(new nU)}}calculateInverses(){this.boneInverses.length=0;for(let B=0,U=this.bones.length;B<U;B++){let t=new nU;this.bones[B]&&t.copy(this.bones[B].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let B=0,U=this.bones.length;B<U;B++){let t=this.bones[B];t&&t.matrixWorld.copy(this.boneInverses[B]).invert()}for(let B=0,U=this.bones.length;B<U;B++){let t=this.bones[B];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let B=this.bones,U=this.boneInverses,t=this.boneMatrices,i=this.boneTexture;for(let A=0,s=B.length;A<s;A++){let n=B[A]?B[A].matrixWorld:ix;d4.multiplyMatrices(n,U[A]),d4.toArray(t,A*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let B=Math.sqrt(this.bones.length*4);B=Math.ceil(B/4)*4,B=Math.max(B,4);let U=new Float32Array(B*B*4);U.set(this.boneMatrices);let t=new je(U,B,B,li,ri);return t.needsUpdate=!0,this.boneMatrices=U,this.boneTexture=t,this}getBoneByName(B){for(let U=0,t=this.bones.length;U<t;U++){let i=this.bones[U];if(i.name===B)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(B,U){this.uuid=B.uuid;for(let t=0,i=B.bones.length;t<i;t++){let A=B.bones[t],s=U[A];s===void 0&&(sU("Skeleton: No bone found with UUID:",A),s=new es),this.bones.push(s),this.boneInverses.push(new nU().fromArray(B.boneInverses[t]))}return this.init(),this}toJSON(){let B={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};B.uuid=this.uuid;let U=this.bones,t=this.boneInverses;for(let i=0,A=U.length;i<A;i++){let s=U[i];B.bones.push(s.uuid);let n=t[i];B.boneInverses.push(n.toArray())}return B}},dn=class extends oU{constructor(B,U,t,i=1){super(B,U,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(B){return super.copy(B),this.meshPerAttribute=B.meshPerAttribute,this}toJSON(){let B=super.toJSON();return B.meshPerAttribute=this.meshPerAttribute,B.isInstancedBufferAttribute=!0,B}},VA=new nU,o4=new nU,Wa=[],c4=new si,ex=new nU,Qs=new cB,Ps=new Ji,it=class extends cB{constructor(B,U,t){super(B,U),this.isInstancedMesh=!0,this.instanceMatrix=new dn(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<t;i++)this.setMatrixAt(i,ex)}computeBoundingBox(){let B=this.geometry,U=this.count;this.boundingBox===null&&(this.boundingBox=new si),B.boundingBox===null&&B.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<U;t++)this.getMatrixAt(t,VA),c4.copy(B.boundingBox).applyMatrix4(VA),this.boundingBox.union(c4)}computeBoundingSphere(){let B=this.geometry,U=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),B.boundingSphere===null&&B.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<U;t++)this.getMatrixAt(t,VA),Ps.copy(B.boundingSphere).applyMatrix4(VA),this.boundingSphere.union(Ps)}copy(B,U){return super.copy(B,U),this.instanceMatrix.copy(B.instanceMatrix),this.morphTexture=B.morphTexture!==null?B.morphTexture.clone():null,this.instanceColor=B.instanceColor!==null?B.instanceColor.clone():null,this.count=B.count,this.boundingBox=B.boundingBox!==null?B.boundingBox.clone():null,this.boundingSphere=B.boundingSphere!==null?B.boundingSphere.clone():null,this}getColorAt(B,U){return this.instanceColor===null?U.setRGB(1,1,1):U.fromArray(this.instanceColor.array,B*3)}getMatrixAt(B,U){return U.fromArray(this.instanceMatrix.array,B*16)}getMorphAt(B,U){let t=U.morphTargetInfluences,i=this.morphTexture.source.data.data,A=t.length+1,s=B*A+1;for(let n=0;n<t.length;n++)t[n]=i[s+n]}raycast(B,U){let t=this.matrixWorld,i=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(t),B.ray.intersectsSphere(Ps)!==!1))for(let A=0;A<i;A++){this.getMatrixAt(A,VA),o4.multiplyMatrices(t,VA),Qs.matrixWorld=o4,Qs.raycast(B,Wa);for(let s=0,n=Wa.length;s<n;s++){let a=Wa[s];a.instanceId=A,a.object=this,U.push(a)}Wa.length=0}}setColorAt(B,U){return this.instanceColor===null&&(this.instanceColor=new dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),U.toArray(this.instanceColor.array,B*3),this}setMatrixAt(B,U){return U.toArray(this.instanceMatrix.array,B*16),this}setMorphAt(B,U){let t=U.morphTargetInfluences,i=t.length+1;this.morphTexture===null&&(this.morphTexture=new je(new Float32Array(i*this.count),i,this.count,Wr,ri));let A=this.morphTexture.source.data.data,s=0;for(let r=0;r<t.length;r++)s+=t[r];let n=this.geometry.morphTargetsRelative?1:1-s,a=i*B;return A[a]=n,A.set(t,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sA=new Ji,Ax=new mB(.5,.5),Ea=new _,Ge=class{constructor(B=new Si,U=new Si,t=new Si,i=new Si,A=new Si,s=new Si){this.planes=[B,U,t,i,A,s]}set(B,U,t,i,A,s){let n=this.planes;return n[0].copy(B),n[1].copy(U),n[2].copy(t),n[3].copy(i),n[4].copy(A),n[5].copy(s),this}copy(B){let U=this.planes;for(let t=0;t<6;t++)U[t].copy(B.planes[t]);return this}setFromProjectionMatrix(B,U=pi,t=!1){let i=this.planes,A=B.elements,s=A[0],n=A[1],a=A[2],r=A[3],d=A[4],o=A[5],c=A[6],h=A[7],p=A[8],I=A[9],Z=A[10],k=A[11],x=A[12],R=A[13],l=A[14],K=A[15];if(i[0].setComponents(r-s,h-d,k-p,K-x).normalize(),i[1].setComponents(r+s,h+d,k+p,K+x).normalize(),i[2].setComponents(r+n,h+o,k+I,K+R).normalize(),i[3].setComponents(r-n,h-o,k-I,K-R).normalize(),t)i[4].setComponents(a,c,Z,l).normalize(),i[5].setComponents(r-a,h-c,k-Z,K-l).normalize();else if(i[4].setComponents(r-a,h-c,k-Z,K-l).normalize(),U===pi)i[5].setComponents(r+a,h+c,k+Z,K+l).normalize();else if(U===YA)i[5].setComponents(a,c,Z,l).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+U);return this}intersectsObject(B){if(B.boundingSphere!==void 0)B.boundingSphere===null&&B.computeBoundingSphere(),sA.copy(B.boundingSphere).applyMatrix4(B.matrixWorld);else{let U=B.geometry;U.boundingSphere===null&&U.computeBoundingSphere(),sA.copy(U.boundingSphere).applyMatrix4(B.matrixWorld)}return this.intersectsSphere(sA)}intersectsSprite(B){sA.center.set(0,0,0);let U=Ax.distanceTo(B.center);return sA.radius=.7071067811865476+U,sA.applyMatrix4(B.matrixWorld),this.intersectsSphere(sA)}intersectsSphere(B){let U=this.planes,t=B.center,i=-B.radius;for(let A=0;A<6;A++)if(U[A].distanceToPoint(t)<i)return!1;return!0}intersectsBox(B){let U=this.planes;for(let t=0;t<6;t++){let i=U[t];if(Ea.x=i.normal.x>0?B.max.x:B.min.x,Ea.y=i.normal.y>0?B.max.y:B.min.y,Ea.z=i.normal.z>0?B.max.z:B.min.z,i.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(B){let U=this.planes;for(let t=0;t<6;t++)if(U[t].distanceToPoint(B)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},h4=new nU,dr=class e{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(B){let U=B.cameras,t=this._frustums;for(let i=0;i<U.length;i++){let A=U[i];h4.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),t[i]===void 0&&(t[i]=new Ge),t[i].setFromProjectionMatrix(h4,A.coordinateSystem,A.reversedDepth)}return this._count=U.length,this}getFrustum(B){return this._frustums[B]}intersectsObject(B){let U=this._frustums;for(let t=0;t<this._count;t++)if(U[t].intersectsObject(B))return!0;return!1}intersectsSprite(B){let U=this._frustums;for(let t=0;t<this._count;t++)if(U[t].intersectsSprite(B))return!0;return!1}intersectsSphere(B){let U=this._frustums;for(let t=0;t<this._count;t++)if(U[t].intersectsSphere(B))return!0;return!1}intersectsBox(B){let U=this._frustums;for(let t=0;t<this._count;t++)if(U[t].intersectsBox(B))return!0;return!1}containsPoint(B){let U=this._frustums;for(let t=0;t<this._count;t++)if(U[t].containsPoint(B))return!0;return!1}copy(B){this.coordinateSystem=B.coordinateSystem;let U=this._frustums,t=B._frustums;for(let i=0;i<B._count;i++)U[i]===void 0&&(U[i]=new Ge),U[i].copy(t[i]);return this._count=B._count,this}clone(){return new e().copy(this)}};var or=class extends ce{constructor(B){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new TB(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(B)}copy(B){return super.copy(B),this.color.copy(B.color),this.map=B.map,this.alphaMap=B.alphaMap,this.size=B.size,this.sizeAttenuation=B.sizeAttenuation,this.fog=B.fog,this}},p4=new nU,Yo=new dA,Xa=new Ji,_a=new _,on=class extends tt{constructor(B=new rU,U=new or){super(),this.isPoints=!0,this.type="Points",this.geometry=B,this.material=U,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(B,U){return super.copy(B,U),B.morphTargetInfluences!==void 0?this.morphTargetInfluences=B.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,B.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},B.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(B.material)?B.material.slice():B.material,this.geometry=B.geometry,this}intersectsFrustum(B){return B.intersectsObject(this)}raycast(B,U){let t=this.geometry,i=this.matrixWorld,A=B.params.Points.threshold,s=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),Xa.copy(t.boundingSphere),Xa.applyMatrix4(i),Xa.radius+=A,B.ray.intersectsSphere(Xa)===!1)return;p4.copy(i).invert(),Yo.copy(B.ray).applyMatrix4(p4);let n=A/((this.scale.x+this.scale.y+this.scale.z)/3),a=n*n,r=t.index,o=t.attributes.position;if(r!==null){let c=Math.max(0,s.start),h=Math.min(r.count,s.start+s.count);for(let p=c,I=h;p<I;p++){let Z=r.getX(p);_a.fromBufferAttribute(o,Z),Z4(_a,Z,a,i,B,U,this)}}else{let c=Math.max(0,s.start),h=Math.min(o.count,s.start+s.count);for(let p=c,I=h;p<I;p++)_a.fromBufferAttribute(o,p),Z4(_a,p,a,i,B,U,this)}}updateMorphTargets(){let U=this.geometry.morphAttributes,t=Object.keys(U);if(t.length>0){let i=U[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let A=0,s=i.length;A<s;A++){let n=i[A].name||String(A);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=A}}}}};function Z4(e,B,U,t,i,A,s){let n=Yo.distanceSqToPoint(e);if(n<U){let a=new _;Yo.closestPointToPoint(e,a),a.applyMatrix4(t);let r=i.ray.origin.distanceTo(a);if(r<i.near||r>i.far)return;A.push({distance:r,distanceToRay:Math.sqrt(n),point:a,index:B,face:null,faceIndex:null,barycoord:null,object:s})}}var cn=class extends bt{constructor(B=[],U=kA,t,i,A,s,n,a,r,d){super(B,U,t,i,A,s,n,a,r,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(B){this.image=B}};var Ni=class extends bt{constructor(B,U,t=ai,i,A,s,n=mt,a=mt,r,d=oe,o=1){if(d!==oe&&d!==pe)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:B,height:U,depth:o};super(c,i,A,s,n,a,d,t,r),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(B){return super.copy(B),this.source=new Us(Object.assign({},B.image)),this.compareFunction=B.compareFunction,this}toJSON(B){let U=super.toJSON(B);return U.compareFunction=this.compareFunction,U}},hn=class extends Ni{constructor(B,U=ai,t=kA,i,A,s=mt,n=mt,a,r=oe){let d={width:B,height:B,depth:1},o=[d,d,d,d,d,d];super(B,B,U,t,i,A,s,n,a,r),this.image=o,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(B){this.image=B}},pn=class extends bt{constructor(B=null){super(),this.sourceTexture=B,this.isExternalTexture=!0}copy(B){return super.copy(B),this.sourceTexture=B.sourceTexture,this}},Zi=class e extends rU{constructor(B=1,U=1,t=1,i=1,A=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:B,height:U,depth:t,widthSegments:i,heightSegments:A,depthSegments:s};let n=this;i=Math.floor(i),A=Math.floor(A),s=Math.floor(s);let a=[],r=[],d=[],o=[],c=0,h=0;p("z","y","x",-1,-1,t,U,B,s,A,0),p("z","y","x",1,-1,t,U,-B,s,A,1),p("x","z","y",1,1,B,t,U,i,s,2),p("x","z","y",1,-1,B,t,-U,i,s,3),p("x","y","z",1,-1,B,U,t,i,A,4),p("x","y","z",-1,-1,B,U,-t,i,A,5),this.setIndex(a),this.setAttribute("position",new _B(r,3)),this.setAttribute("normal",new _B(d,3)),this.setAttribute("uv",new _B(o,2));function p(I,Z,k,x,R,l,K,M,m,u,q){let $=l/m,C=K/u,J=l/2,N=K/2,g=M/2,G=m+1,z=u+1,f=0,b=0,y=new _;for(let W=0;W<z;W++){let v=W*C-N;for(let BB=0;BB<G;BB++){let aB=BB*$-J;y[I]=aB*x,y[Z]=v*R,y[k]=g,r.push(y.x,y.y,y.z),y[I]=0,y[Z]=0,y[k]=M>0?1:-1,d.push(y.x,y.y,y.z),o.push(BB/m),o.push(1-W/u),f+=1}}for(let W=0;W<u;W++)for(let v=0;v<m;v++){let BB=c+v+G*W,aB=c+v+G*(W+1),w=c+(v+1)+G*(W+1),Y=c+(v+1)+G*W;a.push(BB,aB,Y),a.push(aB,w,Y),b+=6}n.addGroup(h,b,q),h+=b,c+=f}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.width,B.height,B.depth,B.widthSegments,B.heightSegments,B.depthSegments)}},Zn=class e extends rU{constructor(B=1,U=1,t=4,i=8,A=1){super(),this.type="CapsuleGeometry",this.parameters={radius:B,height:U,capSegments:t,radialSegments:i,heightSegments:A},U=Math.max(0,U),t=Math.max(1,Math.floor(t)),i=Math.max(3,Math.floor(i)),A=Math.max(1,Math.floor(A));let s=[],n=[],a=[],r=[],d=U/2,o=Math.PI/2*B,c=U,h=2*o+c,p=t*2+A,I=i+1,Z=new _,k=new _;for(let x=0;x<=p;x++){let R=0,l=0,K=0,M=0;if(x<=t){let q=x/t,$=q*Math.PI/2;l=-d-B*Math.cos($),K=B*Math.sin($),M=-B*Math.cos($),R=q*o}else if(x<=t+A){let q=(x-t)/A;l=-d+q*U,K=B,M=0,R=o+q*c}else{let q=(x-t-A)/t,$=q*Math.PI/2;l=d+B*Math.sin($),K=B*Math.cos($),M=B*Math.sin($),R=o+c+q*o}let m=Math.max(0,Math.min(1,R/h)),u=0;x===0?u=.5/i:x===p&&(u=-.5/i);for(let q=0;q<=i;q++){let $=q/i,C=$*Math.PI*2,J=Math.sin(C),N=Math.cos(C);k.x=-K*N,k.y=l,k.z=K*J,n.push(k.x,k.y,k.z),Z.set(-K*N,M,K*J),Z.normalize(),a.push(Z.x,Z.y,Z.z),r.push($+u,m)}if(x>0){let q=(x-1)*I;for(let $=0;$<i;$++){let C=q+$,J=q+$+1,N=x*I+$,g=x*I+$+1;s.push(C,J,N),s.push(J,g,N)}}}this.setIndex(s),this.setAttribute("position",new _B(n,3)),this.setAttribute("normal",new _B(a,3)),this.setAttribute("uv",new _B(r,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.radius,B.height,B.capSegments,B.radialSegments,B.heightSegments)}},he=class e extends rU{constructor(B=1,U=32,t=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:B,segments:U,thetaStart:t,thetaLength:i},U=Math.max(3,U);let A=[],s=[],n=[],a=[],r=new _,d=new mB;s.push(0,0,0),n.push(0,0,1),a.push(.5,.5);for(let o=0,c=3;o<=U;o++,c+=3){let h=t+o/U*i;r.x=B*Math.cos(h),r.y=B*Math.sin(h),s.push(r.x,r.y,r.z),n.push(0,0,1),d.x=(s[c]/B+1)/2,d.y=(s[c+1]/B+1)/2,a.push(d.x,d.y)}for(let o=1;o<=U;o++)A.push(o,o+1,0);this.setIndex(A),this.setAttribute("position",new _B(s,3)),this.setAttribute("normal",new _B(n,3)),this.setAttribute("uv",new _B(a,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.radius,B.segments,B.thetaStart,B.thetaLength)}},HU=class e extends rU{constructor(B=1,U=1,t=1,i=32,A=1,s=!1,n=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:B,radiusBottom:U,height:t,radialSegments:i,heightSegments:A,openEnded:s,thetaStart:n,thetaLength:a};let r=this;i=Math.floor(i),A=Math.floor(A);let d=[],o=[],c=[],h=[],p=0,I=[],Z=t/2,k=0;x(),s===!1&&(B>0&&R(!0),U>0&&R(!1)),this.setIndex(d),this.setAttribute("position",new _B(o,3)),this.setAttribute("normal",new _B(c,3)),this.setAttribute("uv",new _B(h,2));function x(){let l=new _,K=new _,M=0,m=(U-B)/t;for(let u=0;u<=A;u++){let q=[],$=u/A,C=$*(U-B)+B;for(let J=0;J<=i;J++){let N=J/i,g=N*a+n,G=Math.sin(g),z=Math.cos(g);K.x=C*G,K.y=-$*t+Z,K.z=C*z,o.push(K.x,K.y,K.z),l.set(G,m,z).normalize(),c.push(l.x,l.y,l.z),h.push(N,1-$),q.push(p++)}I.push(q)}for(let u=0;u<i;u++)for(let q=0;q<A;q++){let $=I[q][u],C=I[q+1][u],J=I[q+1][u+1],N=I[q][u+1];(B>0||q!==0)&&(d.push($,C,N),M+=3),(U>0||q!==A-1)&&(d.push(C,J,N),M+=3)}r.addGroup(k,M,0),k+=M}function R(l){let K=p,M=new mB,m=new _,u=0,q=l===!0?B:U,$=l===!0?1:-1;for(let J=1;J<=i;J++)o.push(0,Z*$,0),c.push(0,$,0),h.push(.5,.5),p++;let C=p;for(let J=0;J<=i;J++){let g=J/i*a+n,G=Math.cos(g),z=Math.sin(g);m.x=q*z,m.y=Z*$,m.z=q*G,o.push(m.x,m.y,m.z),c.push(0,$,0),M.x=G*.5+.5,M.y=z*.5*$+.5,h.push(M.x,M.y),p++}for(let J=0;J<i;J++){let N=K+J,g=C+J;l===!0?d.push(g,g+1,N):d.push(g+1,g,N),u+=3}r.addGroup(k,u,l===!0?1:2),k+=u}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.radiusTop,B.radiusBottom,B.height,B.radialSegments,B.heightSegments,B.openEnded,B.thetaStart,B.thetaLength)}},As=class e extends HU{constructor(B=1,U=1,t=32,i=1,A=!1,s=0,n=Math.PI*2){super(0,B,U,t,i,A,s,n),this.type="ConeGeometry",this.parameters={radius:B,height:U,radialSegments:t,heightSegments:i,openEnded:A,thetaStart:s,thetaLength:n}}static fromJSON(B){return new e(B.radius,B.height,B.radialSegments,B.heightSegments,B.openEnded,B.thetaStart,B.thetaLength)}},mn=class e extends rU{constructor(B=[],U=[],t=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:B,indices:U,radius:t,detail:i};let A=[],s=[];n(i),r(t),d(),this.setAttribute("position",new _B(A,3)),this.setAttribute("normal",new _B(A.slice(),3)),this.setAttribute("uv",new _B(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function n(x){let R=new _,l=new _,K=new _;for(let M=0;M<U.length;M+=3)h(U[M+0],R),h(U[M+1],l),h(U[M+2],K),a(R,l,K,x)}function a(x,R,l,K){let M=K+1,m=[];for(let u=0;u<=M;u++){m[u]=[];let q=x.clone().lerp(l,u/M),$=R.clone().lerp(l,u/M),C=M-u;for(let J=0;J<=C;J++)J===0&&u===M?m[u][J]=q:m[u][J]=q.clone().lerp($,J/C)}for(let u=0;u<M;u++)for(let q=0;q<2*(M-u)-1;q++){let $=Math.floor(q/2);q%2===0?(c(m[u][$+1]),c(m[u+1][$]),c(m[u][$])):(c(m[u][$+1]),c(m[u+1][$+1]),c(m[u+1][$]))}}function r(x){let R=new _;for(let l=0;l<A.length;l+=3)R.x=A[l+0],R.y=A[l+1],R.z=A[l+2],R.normalize().multiplyScalar(x),A[l+0]=R.x,A[l+1]=R.y,A[l+2]=R.z}function d(){let x=new _;for(let R=0;R<A.length;R+=3){x.x=A[R+0],x.y=A[R+1],x.z=A[R+2];let l=Z(x)/2/Math.PI+.5,K=k(x)/Math.PI+.5;s.push(l,1-K)}p(),o()}function o(){for(let x=0;x<s.length;x+=6){let R=s[x+0],l=s[x+2],K=s[x+4],M=Math.max(R,l,K),m=Math.min(R,l,K);M>.9&&m<.1&&(R<.2&&(s[x+0]+=1),l<.2&&(s[x+2]+=1),K<.2&&(s[x+4]+=1))}}function c(x){A.push(x.x,x.y,x.z)}function h(x,R){let l=x*3;R.x=B[l+0],R.y=B[l+1],R.z=B[l+2]}function p(){let x=new _,R=new _,l=new _,K=new _,M=new mB,m=new mB,u=new mB;for(let q=0,$=0;q<A.length;q+=9,$+=6){x.set(A[q+0],A[q+1],A[q+2]),R.set(A[q+3],A[q+4],A[q+5]),l.set(A[q+6],A[q+7],A[q+8]),M.set(s[$+0],s[$+1]),m.set(s[$+2],s[$+3]),u.set(s[$+4],s[$+5]),K.copy(x).add(R).add(l).divideScalar(3);let C=Z(K);I(M,$+0,x,C),I(m,$+2,R,C),I(u,$+4,l,C)}}function I(x,R,l,K){K<0&&x.x===1&&(s[R]=x.x-1),l.x===0&&l.z===0&&(s[R]=K/2/Math.PI+.5)}function Z(x){return Math.atan2(x.z,-x.x)}function k(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.vertices,B.indices,B.radius,B.detail)}};var Et=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){sU("Curve: .getPoint() not implemented.")}getPointAt(B,U){let t=this.getUtoTmapping(B);return this.getPoint(t,U)}getPoints(B=5){let U=[];for(let t=0;t<=B;t++)U.push(this.getPoint(t/B));return U}getSpacedPoints(B=5){let U=[];for(let t=0;t<=B;t++)U.push(this.getPointAt(t/B));return U}getLength(){let B=this.getLengths();return B[B.length-1]}getLengths(B=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===B+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let U=[],t,i=this.getPoint(0),A=0;U.push(0);for(let s=1;s<=B;s++)t=this.getPoint(s/B),A+=t.distanceTo(i),U.push(A),i=t;return this.cacheArcLengths=U,U}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(B,U=null){let t=this.getLengths(),i=0,A=t.length,s;U?s=U:s=B*t[A-1];let n=0,a=A-1,r;for(;n<=a;)if(i=Math.floor(n+(a-n)/2),r=t[i]-s,r<0)n=i+1;else if(r>0)a=i-1;else{a=i;break}if(i=a,t[i]===s)return i/(A-1);let d=t[i],c=t[i+1]-d,h=(s-d)/c;return(i+h)/(A-1)}getTangent(B,U){let i=B-1e-4,A=B+1e-4;i<0&&(i=0),A>1&&(A=1);let s=this.getPoint(i),n=this.getPoint(A),a=U||(s.isVector2?new mB:new _);return a.copy(n).sub(s).normalize(),a}getTangentAt(B,U){let t=this.getUtoTmapping(B);return this.getTangent(t,U)}computeFrenetFrames(B,U=!1){let t=new _,i=[],A=[],s=[],n=new _,a=new nU;for(let h=0;h<=B;h++){let p=h/B;i[h]=this.getTangentAt(p,new _)}A[0]=new _,s[0]=new _;let r=Number.MAX_VALUE,d=Math.abs(i[0].x),o=Math.abs(i[0].y),c=Math.abs(i[0].z);d<=r&&(r=d,t.set(1,0,0)),o<=r&&(r=o,t.set(0,1,0)),c<=r&&t.set(0,0,1),n.crossVectors(i[0],t).normalize(),A[0].crossVectors(i[0],n),s[0].crossVectors(i[0],A[0]);for(let h=1;h<=B;h++){if(A[h]=A[h-1].clone(),s[h]=s[h-1].clone(),n.crossVectors(i[h-1],i[h]),n.length()>Number.EPSILON){n.normalize();let p=Math.acos(uU(i[h-1].dot(i[h]),-1,1));A[h].applyMatrix4(a.makeRotationAxis(n,p))}s[h].crossVectors(i[h],A[h])}if(U===!0){let h=Math.acos(uU(A[0].dot(A[B]),-1,1));h/=B,i[0].dot(n.crossVectors(A[0],A[B]))>0&&(h=-h);for(let p=1;p<=B;p++)A[p].applyMatrix4(a.makeRotationAxis(i[p],h*p)),s[p].crossVectors(i[p],A[p])}return{tangents:i,normals:A,binormals:s}}clone(){return new this.constructor().copy(this)}copy(B){return this.arcLengthDivisions=B.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let B={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return B.arcLengthDivisions=this.arcLengthDivisions,B.type=this.type,B}fromJSON(B){return this.arcLengthDivisions=B.arcLengthDivisions,this.cacheArcLengths=null,this}},ss=class extends Et{constructor(B=0,U=0,t=1,i=1,A=0,s=Math.PI*2,n=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=B,this.aY=U,this.xRadius=t,this.yRadius=i,this.aStartAngle=A,this.aEndAngle=s,this.aClockwise=n,this.aRotation=a}getPoint(B,U=new mB){let t=U,i=Math.PI*2,A=this.aEndAngle-this.aStartAngle,s=Math.abs(A)<Number.EPSILON;for(;A<0;)A+=i;for(;A>i;)A-=i;A<Number.EPSILON&&(s?A=0:A=i),this.aClockwise===!0&&!s&&(A===i?A=-i:A=A-i);let n=this.aStartAngle+B*A,a=this.aX+this.xRadius*Math.cos(n),r=this.aY+this.yRadius*Math.sin(n);if(this.aRotation!==0){let d=Math.cos(this.aRotation),o=Math.sin(this.aRotation),c=a-this.aX,h=r-this.aY;a=c*d-h*o+this.aX,r=c*o+h*d+this.aY}return t.set(a,r)}copy(B){return super.copy(B),this.aX=B.aX,this.aY=B.aY,this.xRadius=B.xRadius,this.yRadius=B.yRadius,this.aStartAngle=B.aStartAngle,this.aEndAngle=B.aEndAngle,this.aClockwise=B.aClockwise,this.aRotation=B.aRotation,this}toJSON(){let B=super.toJSON();return B.aX=this.aX,B.aY=this.aY,B.xRadius=this.xRadius,B.yRadius=this.yRadius,B.aStartAngle=this.aStartAngle,B.aEndAngle=this.aEndAngle,B.aClockwise=this.aClockwise,B.aRotation=this.aRotation,B}fromJSON(B){return super.fromJSON(B),this.aX=B.aX,this.aY=B.aY,this.xRadius=B.xRadius,this.yRadius=B.yRadius,this.aStartAngle=B.aStartAngle,this.aEndAngle=B.aEndAngle,this.aClockwise=B.aClockwise,this.aRotation=B.aRotation,this}},cr=class extends ss{constructor(B,U,t,i,A,s){super(B,U,t,t,i,A,s),this.isArcCurve=!0,this.type="ArcCurve"}};function jc(){let e=0,B=0,U=0,t=0;function i(A,s,n,a){e=A,B=n,U=-3*A+3*s-2*n-a,t=2*A-2*s+n+a}return{initCatmullRom:function(A,s,n,a,r){i(s,n,r*(n-A),r*(a-s))},initNonuniformCatmullRom:function(A,s,n,a,r,d,o){let c=(s-A)/r-(n-A)/(r+d)+(n-s)/d,h=(n-s)/d-(a-s)/(d+o)+(a-n)/o;c*=d,h*=d,i(s,n,c,h)},calc:function(A){let s=A*A,n=s*A;return e+B*A+U*s+t*n}}}var m4=new _,k4=new _,Fo=new jc,Vo=new jc,Lo=new jc,ji=class extends Et{constructor(B=[],U=!1,t="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=B,this.closed=U,this.curveType=t,this.tension=i}getPoint(B,U=new _){let t=U,i=this.points,A=i.length,s=(A-(this.closed?0:1))*B,n=Math.floor(s),a=s-n;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/A)+1)*A:a===0&&n===A-1&&(n=A-2,a=1);let r,d;this.closed||n>0?r=i[(n-1)%A]:(k4.subVectors(i[0],i[1]).add(i[0]),r=k4);let o=i[n%A],c=i[(n+1)%A];if(this.closed||n+2<A?d=i[(n+2)%A]:(m4.subVectors(i[A-1],i[A-2]).add(i[A-1]),d=m4),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(r.distanceToSquared(o),h),I=Math.pow(o.distanceToSquared(c),h),Z=Math.pow(c.distanceToSquared(d),h);I<1e-4&&(I=1),p<1e-4&&(p=I),Z<1e-4&&(Z=I),Fo.initNonuniformCatmullRom(r.x,o.x,c.x,d.x,p,I,Z),Vo.initNonuniformCatmullRom(r.y,o.y,c.y,d.y,p,I,Z),Lo.initNonuniformCatmullRom(r.z,o.z,c.z,d.z,p,I,Z)}else this.curveType==="catmullrom"&&(Fo.initCatmullRom(r.x,o.x,c.x,d.x,this.tension),Vo.initCatmullRom(r.y,o.y,c.y,d.y,this.tension),Lo.initCatmullRom(r.z,o.z,c.z,d.z,this.tension));return t.set(Fo.calc(a),Vo.calc(a),Lo.calc(a)),t}copy(B){super.copy(B),this.points=[];for(let U=0,t=B.points.length;U<t;U++){let i=B.points[U];this.points.push(i.clone())}return this.closed=B.closed,this.curveType=B.curveType,this.tension=B.tension,this}toJSON(){let B=super.toJSON();B.points=[];for(let U=0,t=this.points.length;U<t;U++){let i=this.points[U];B.points.push(i.toArray())}return B.closed=this.closed,B.curveType=this.curveType,B.tension=this.tension,B}fromJSON(B){super.fromJSON(B),this.points=[];for(let U=0,t=B.points.length;U<t;U++){let i=B.points[U];this.points.push(new _().fromArray(i))}return this.closed=B.closed,this.curveType=B.curveType,this.tension=B.tension,this}};function l4(e,B,U,t,i){let A=(t-B)*.5,s=(i-U)*.5,n=e*e,a=e*n;return(2*U-2*t+A+s)*a+(-3*U+3*t-2*A-s)*n+A*e+U}function sx(e,B){let U=1-e;return U*U*B}function nx(e,B){return 2*(1-e)*e*B}function ax(e,B){return e*e*B}function Bn(e,B,U,t){return sx(e,B)+nx(e,U)+ax(e,t)}function rx(e,B){let U=1-e;return U*U*U*B}function dx(e,B){let U=1-e;return 3*U*U*e*B}function ox(e,B){return 3*(1-e)*e*e*B}function cx(e,B){return e*e*e*B}function Un(e,B,U,t,i){return rx(e,B)+dx(e,U)+ox(e,t)+cx(e,i)}var kn=class extends Et{constructor(B=new mB,U=new mB,t=new mB,i=new mB){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=B,this.v1=U,this.v2=t,this.v3=i}getPoint(B,U=new mB){let t=U,i=this.v0,A=this.v1,s=this.v2,n=this.v3;return t.set(Un(B,i.x,A.x,s.x,n.x),Un(B,i.y,A.y,s.y,n.y)),t}copy(B){return super.copy(B),this.v0.copy(B.v0),this.v1.copy(B.v1),this.v2.copy(B.v2),this.v3.copy(B.v3),this}toJSON(){let B=super.toJSON();return B.v0=this.v0.toArray(),B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B.v3=this.v3.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v0.fromArray(B.v0),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this.v3.fromArray(B.v3),this}},hr=class extends Et{constructor(B=new _,U=new _,t=new _,i=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=B,this.v1=U,this.v2=t,this.v3=i}getPoint(B,U=new _){let t=U,i=this.v0,A=this.v1,s=this.v2,n=this.v3;return t.set(Un(B,i.x,A.x,s.x,n.x),Un(B,i.y,A.y,s.y,n.y),Un(B,i.z,A.z,s.z,n.z)),t}copy(B){return super.copy(B),this.v0.copy(B.v0),this.v1.copy(B.v1),this.v2.copy(B.v2),this.v3.copy(B.v3),this}toJSON(){let B=super.toJSON();return B.v0=this.v0.toArray(),B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B.v3=this.v3.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v0.fromArray(B.v0),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this.v3.fromArray(B.v3),this}},ln=class extends Et{constructor(B=new mB,U=new mB){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=B,this.v2=U}getPoint(B,U=new mB){let t=U;return B===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(B).add(this.v1)),t}getPointAt(B,U){return this.getPoint(B,U)}getTangent(B,U=new mB){return U.subVectors(this.v2,this.v1).normalize()}getTangentAt(B,U){return this.getTangent(B,U)}copy(B){return super.copy(B),this.v1.copy(B.v1),this.v2.copy(B.v2),this}toJSON(){let B=super.toJSON();return B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this}},ns=class extends Et{constructor(B=new _,U=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=B,this.v2=U}getPoint(B,U=new _){let t=U;return B===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(B).add(this.v1)),t}getPointAt(B,U){return this.getPoint(B,U)}getTangent(B,U=new _){return U.subVectors(this.v2,this.v1).normalize()}getTangentAt(B,U){return this.getTangent(B,U)}copy(B){return super.copy(B),this.v1.copy(B.v1),this.v2.copy(B.v2),this}toJSON(){let B=super.toJSON();return B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this}},xn=class extends Et{constructor(B=new mB,U=new mB,t=new mB){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=B,this.v1=U,this.v2=t}getPoint(B,U=new mB){let t=U,i=this.v0,A=this.v1,s=this.v2;return t.set(Bn(B,i.x,A.x,s.x),Bn(B,i.y,A.y,s.y)),t}copy(B){return super.copy(B),this.v0.copy(B.v0),this.v1.copy(B.v1),this.v2.copy(B.v2),this}toJSON(){let B=super.toJSON();return B.v0=this.v0.toArray(),B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v0.fromArray(B.v0),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this}},In=class extends Et{constructor(B=new _,U=new _,t=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=B,this.v1=U,this.v2=t}getPoint(B,U=new _){let t=U,i=this.v0,A=this.v1,s=this.v2;return t.set(Bn(B,i.x,A.x,s.x),Bn(B,i.y,A.y,s.y),Bn(B,i.z,A.z,s.z)),t}copy(B){return super.copy(B),this.v0.copy(B.v0),this.v1.copy(B.v1),this.v2.copy(B.v2),this}toJSON(){let B=super.toJSON();return B.v0=this.v0.toArray(),B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v0.fromArray(B.v0),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this}},un=class extends Et{constructor(B=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=B}getPoint(B,U=new mB){let t=U,i=this.points,A=(i.length-1)*B,s=Math.floor(A),n=A-s,a=i[s===0?s:s-1],r=i[s],d=i[s>i.length-2?i.length-1:s+1],o=i[s>i.length-3?i.length-1:s+2];return t.set(l4(n,a.x,r.x,d.x,o.x),l4(n,a.y,r.y,d.y,o.y)),t}copy(B){super.copy(B),this.points=[];for(let U=0,t=B.points.length;U<t;U++){let i=B.points[U];this.points.push(i.clone())}return this}toJSON(){let B=super.toJSON();B.points=[];for(let U=0,t=this.points.length;U<t;U++){let i=this.points[U];B.points.push(i.toArray())}return B}fromJSON(B){super.fromJSON(B),this.points=[];for(let U=0,t=B.points.length;U<t;U++){let i=B.points[U];this.points.push(new mB().fromArray(i))}return this}},pr=Object.freeze({__proto__:null,ArcCurve:cr,CatmullRomCurve3:ji,CubicBezierCurve:kn,CubicBezierCurve3:hr,EllipseCurve:ss,LineCurve:ln,LineCurve3:ns,QuadraticBezierCurve:xn,QuadraticBezierCurve3:In,SplineCurve:un}),as=class extends Et{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(B){this.curves.push(B)}closePath(){let B=this.curves[0].getPoint(0),U=this.curves[this.curves.length-1].getPoint(1);if(!B.equals(U)){let t=B.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pr[t](U,B))}return this}getPoint(B,U){let t=B*this.getLength(),i=this.getCurveLengths(),A=0;for(;A<i.length;){if(i[A]>=t){let s=i[A]-t,n=this.curves[A],a=n.getLength(),r=a===0?0:1-s/a;return n.getPointAt(r,U)}A++}return null}getLength(){let B=this.getCurveLengths();return B[B.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let B=[],U=0;for(let t=0,i=this.curves.length;t<i;t++)U+=this.curves[t].getLength(),B.push(U);return this.cacheLengths=B,B}getSpacedPoints(B=40){let U=[];for(let t=0;t<=B;t++)U.push(this.getPoint(t/B));return this.autoClose&&U.push(U[0]),U}getPoints(B=12){let U=[],t;for(let i=0,A=this.curves;i<A.length;i++){let s=A[i],n=s.isEllipseCurve?B*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?B*s.points.length:B,a=s.getPoints(n);for(let r=0;r<a.length;r++){let d=a[r];t&&t.equals(d)||(U.push(d),t=d)}}return this.autoClose&&U.length>1&&!U[U.length-1].equals(U[0])&&U.push(U[0]),U}copy(B){super.copy(B),this.curves=[];for(let U=0,t=B.curves.length;U<t;U++){let i=B.curves[U];this.curves.push(i.clone())}return this.autoClose=B.autoClose,this.cacheLengths=null,this}toJSON(){let B=super.toJSON();B.autoClose=this.autoClose,B.curves=[];for(let U=0,t=this.curves.length;U<t;U++){let i=this.curves[U];B.curves.push(i.toJSON())}return B}fromJSON(B){super.fromJSON(B),this.autoClose=B.autoClose,this.curves=[];for(let U=0,t=B.curves.length;U<t;U++){let i=B.curves[U];this.curves.push(new pr[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Rn=class extends as{constructor(B){super(),this.type="Path",this.currentPoint=new mB,B&&this.setFromPoints(B)}setFromPoints(B){this.moveTo(B[0].x,B[0].y);for(let U=1,t=B.length;U<t;U++)this.lineTo(B[U].x,B[U].y);return this}moveTo(B,U){return this.currentPoint.set(B,U),this}lineTo(B,U){let t=new ln(this.currentPoint.clone(),new mB(B,U));return this.curves.push(t),this.currentPoint.set(B,U),this}quadraticCurveTo(B,U,t,i){let A=new xn(this.currentPoint.clone(),new mB(B,U),new mB(t,i));return this.curves.push(A),this.currentPoint.set(t,i),this}bezierCurveTo(B,U,t,i,A,s){let n=new kn(this.currentPoint.clone(),new mB(B,U),new mB(t,i),new mB(A,s));return this.curves.push(n),this.currentPoint.set(A,s),this}splineThru(B){let U=[this.currentPoint.clone()].concat(B),t=new un(U);return this.curves.push(t),this.currentPoint.copy(B[B.length-1]),this}arc(B,U,t,i,A,s){let n=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(B+n,U+a,t,i,A,s),this}absarc(B,U,t,i,A,s){return this.absellipse(B,U,t,t,i,A,s),this}ellipse(B,U,t,i,A,s,n,a){let r=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(B+r,U+d,t,i,A,s,n,a),this}absellipse(B,U,t,i,A,s,n,a){let r=new ss(B,U,t,i,A,s,n,a);if(this.curves.length>0){let o=r.getPoint(0);o.equals(this.currentPoint)||this.lineTo(o.x,o.y)}this.curves.push(r);let d=r.getPoint(1);return this.currentPoint.copy(d),this}copy(B){return super.copy(B),this.currentPoint.copy(B.currentPoint),this}toJSON(){let B=super.toJSON();return B.currentPoint=this.currentPoint.toArray(),B}fromJSON(B){return super.fromJSON(B),this.currentPoint.fromArray(B.currentPoint),this}},ze=class extends Rn{constructor(B){super(B),this.uuid=me(),this.type="Shape",this.holes=[]}getPointsHoles(B){let U=[];for(let t=0,i=this.holes.length;t<i;t++)U[t]=this.holes[t].getPoints(B);return U}extractPoints(B){return{shape:this.getPoints(B),holes:this.getPointsHoles(B)}}copy(B){super.copy(B),this.holes=[];for(let U=0,t=B.holes.length;U<t;U++){let i=B.holes[U];this.holes.push(i.clone())}return this}toJSON(){let B=super.toJSON();B.uuid=this.uuid,B.holes=[];for(let U=0,t=this.holes.length;U<t;U++){let i=this.holes[U];B.holes.push(i.toJSON())}return B}fromJSON(B){super.fromJSON(B),this.uuid=B.uuid,this.holes=[];for(let U=0,t=B.holes.length;U<t;U++){let i=B.holes[U];this.holes.push(new Rn().fromJSON(i))}return this}};function hx(e,B,U=2){let t=B&&B.length,i=t?B[0]*U:e.length,A=Z0(e,0,i,U,!0),s=[];if(!A||A.next===A.prev)return s;let n,a,r;if(t&&(A=lx(e,B,A,U)),e.length>80*U){n=e[0],a=e[1];let d=n,o=a;for(let c=U;c<i;c+=U){let h=e[c],p=e[c+1];h<n&&(n=h),p<a&&(a=p),h>d&&(d=h),p>o&&(o=p)}r=Math.max(d-n,o-a),r=r!==0?32767/r:0}return Mn(A,s,U,n,a,r,0),s}function Z0(e,B,U,t,i){let A;if(i===Sx(e,B,U,t)>0)for(let s=B;s<U;s+=t)A=x4(s/t|0,e[s],e[s+1],A);else for(let s=U-t;s>=B;s-=t)A=x4(s/t|0,e[s],e[s+1],A);return A&&rs(A,A.next)&&(qn(A),A=A.next),A}function oA(e,B){if(!e)return e;B||(B=e);let U=e,t;do if(t=!1,!U.steiner&&(rs(U,U.next)||TU(U.prev,U,U.next)===0)){if(qn(U),U=B=U.prev,U===U.next)break;t=!0}else U=U.next;while(t||U!==B);return B}function Mn(e,B,U,t,i,A,s){if(!e)return;!s&&A&&Mx(e,t,i,A);let n=e;for(;e.prev!==e.next;){let a=e.prev,r=e.next;if(A?Zx(e,t,i,A):px(e)){B.push(a.i,e.i,r.i),qn(e),e=r.next,n=r.next;continue}if(e=r,e===n){s?s===1?(e=mx(oA(e),B),Mn(e,B,U,t,i,A,2)):s===2&&kx(e,B,U,t,i,A):Mn(oA(e),B,U,t,i,A,1);break}}}function px(e){let B=e.prev,U=e,t=e.next;if(TU(B,U,t)>=0)return!1;let i=B.x,A=U.x,s=t.x,n=B.y,a=U.y,r=t.y,d=Math.min(i,A,s),o=Math.min(n,a,r),c=Math.max(i,A,s),h=Math.max(n,a,r),p=t.next;for(;p!==B;){if(p.x>=d&&p.x<=c&&p.y>=o&&p.y<=h&&Ys(i,n,A,a,s,r,p.x,p.y)&&TU(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zx(e,B,U,t){let i=e.prev,A=e,s=e.next;if(TU(i,A,s)>=0)return!1;let n=i.x,a=A.x,r=s.x,d=i.y,o=A.y,c=s.y,h=Math.min(n,a,r),p=Math.min(d,o,c),I=Math.max(n,a,r),Z=Math.max(d,o,c),k=Do(h,p,B,U,t),x=Do(I,Z,B,U,t),R=e.prevZ,l=e.nextZ;for(;R&&R.z>=k&&l&&l.z<=x;){if(R.x>=h&&R.x<=I&&R.y>=p&&R.y<=Z&&R!==i&&R!==s&&Ys(n,d,a,o,r,c,R.x,R.y)&&TU(R.prev,R,R.next)>=0||(R=R.prevZ,l.x>=h&&l.x<=I&&l.y>=p&&l.y<=Z&&l!==i&&l!==s&&Ys(n,d,a,o,r,c,l.x,l.y)&&TU(l.prev,l,l.next)>=0))return!1;l=l.nextZ}for(;R&&R.z>=k;){if(R.x>=h&&R.x<=I&&R.y>=p&&R.y<=Z&&R!==i&&R!==s&&Ys(n,d,a,o,r,c,R.x,R.y)&&TU(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;l&&l.z<=x;){if(l.x>=h&&l.x<=I&&l.y>=p&&l.y<=Z&&l!==i&&l!==s&&Ys(n,d,a,o,r,c,l.x,l.y)&&TU(l.prev,l,l.next)>=0)return!1;l=l.nextZ}return!0}function mx(e,B){let U=e;do{let t=U.prev,i=U.next.next;!rs(t,i)&&k0(t,U,U.next,i)&&$n(t,i)&&$n(i,t)&&(B.push(t.i,U.i,i.i),qn(U),qn(U.next),U=e=i),U=U.next}while(U!==e);return oA(U)}function kx(e,B,U,t,i,A){let s=e;do{let n=s.next.next;for(;n!==s.prev;){if(s.i!==n.i&&Kx(s,n)){let a=l0(s,n);s=oA(s,s.next),a=oA(a,a.next),Mn(s,B,U,t,i,A,0),Mn(a,B,U,t,i,A,0);return}n=n.next}s=s.next}while(s!==e)}function lx(e,B,U,t){let i=[];for(let A=0,s=B.length;A<s;A++){let n=B[A]*t,a=A<s-1?B[A+1]*t:e.length,r=Z0(e,n,a,t,!1);r===r.next&&(r.steiner=!0),i.push(qx(r))}i.sort(xx);for(let A=0;A<i.length;A++)U=Ix(i[A],U);return U}function xx(e,B){let U=e.x-B.x;if(U===0&&(U=e.y-B.y,U===0)){let t=(e.next.y-e.y)/(e.next.x-e.x),i=(B.next.y-B.y)/(B.next.x-B.x);U=t-i}return U}function Ix(e,B){let U=ux(e,B);if(!U)return B;let t=l0(U,e);return oA(t,t.next),oA(U,U.next)}function ux(e,B){let U=B,t=e.x,i=e.y,A=-1/0,s;if(rs(e,U))return U;do{if(rs(e,U.next))return U.next;if(i<=U.y&&i>=U.next.y&&U.next.y!==U.y){let o=U.x+(i-U.y)*(U.next.x-U.x)/(U.next.y-U.y);if(o<=t&&o>A&&(A=o,s=U.x<U.next.x?U:U.next,o===t))return s}U=U.next}while(U!==B);if(!s)return null;let n=s,a=s.x,r=s.y,d=1/0;U=s;do{if(t>=U.x&&U.x>=a&&t!==U.x&&m0(i<r?t:A,i,a,r,i<r?A:t,i,U.x,U.y)){let o=Math.abs(i-U.y)/(t-U.x);$n(U,e)&&(o<d||o===d&&(U.x>s.x||U.x===s.x&&Rx(s,U)))&&(s=U,d=o)}U=U.next}while(U!==n);return s}function Rx(e,B){return TU(e.prev,e,B.prev)<0&&TU(B.next,e,e.next)<0}function Mx(e,B,U,t){let i=e;do i.z===0&&(i.z=Do(i.x,i.y,B,U,t)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,$x(i)}function $x(e){let B,U=1;do{let t=e,i;e=null;let A=null;for(B=0;t;){B++;let s=t,n=0;for(let r=0;r<U&&(n++,s=s.nextZ,!!s);r++);let a=U;for(;n>0||a>0&&s;)n!==0&&(a===0||!s||t.z<=s.z)?(i=t,t=t.nextZ,n--):(i=s,s=s.nextZ,a--),A?A.nextZ=i:e=i,i.prevZ=A,A=i;t=s}A.nextZ=null,U*=2}while(B>1);return e}function Do(e,B,U,t,i){return e=(e-U)*i|0,B=(B-t)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,B=(B|B<<8)&16711935,B=(B|B<<4)&252645135,B=(B|B<<2)&858993459,B=(B|B<<1)&1431655765,e|B<<1}function qx(e){let B=e,U=e;do(B.x<U.x||B.x===U.x&&B.y<U.y)&&(U=B),B=B.next;while(B!==e);return U}function m0(e,B,U,t,i,A,s,n){return(i-s)*(B-n)>=(e-s)*(A-n)&&(e-s)*(t-n)>=(U-s)*(B-n)&&(U-s)*(A-n)>=(i-s)*(t-n)}function Ys(e,B,U,t,i,A,s,n){return!(e===s&&B===n)&&m0(e,B,U,t,i,A,s,n)}function Kx(e,B){return e.next.i!==B.i&&e.prev.i!==B.i&&!gx(e,B)&&($n(e,B)&&$n(B,e)&&Cx(e,B)&&(TU(e.prev,e,B.prev)||TU(e,B.prev,B))||rs(e,B)&&TU(e.prev,e,e.next)>0&&TU(B.prev,B,B.next)>0)}function TU(e,B,U){return(B.y-e.y)*(U.x-B.x)-(B.x-e.x)*(U.y-B.y)}function rs(e,B){return e.x===B.x&&e.y===B.y}function k0(e,B,U,t){let i=Va(TU(e,B,U)),A=Va(TU(e,B,t)),s=Va(TU(U,t,e)),n=Va(TU(U,t,B));return!!(i!==A&&s!==n||i===0&&Fa(e,U,B)||A===0&&Fa(e,t,B)||s===0&&Fa(U,e,t)||n===0&&Fa(U,B,t))}function Fa(e,B,U){return B.x<=Math.max(e.x,U.x)&&B.x>=Math.min(e.x,U.x)&&B.y<=Math.max(e.y,U.y)&&B.y>=Math.min(e.y,U.y)}function Va(e){return e>0?1:e<0?-1:0}function gx(e,B){let U=e;do{if(U.i!==e.i&&U.next.i!==e.i&&U.i!==B.i&&U.next.i!==B.i&&k0(U,U.next,e,B))return!0;U=U.next}while(U!==e);return!1}function $n(e,B){return TU(e.prev,e,e.next)<0?TU(e,B,e.next)>=0&&TU(e,e.prev,B)>=0:TU(e,B,e.prev)<0||TU(e,e.next,B)<0}function Cx(e,B){let U=e,t=!1,i=(e.x+B.x)/2,A=(e.y+B.y)/2;do U.y>A!=U.next.y>A&&U.next.y!==U.y&&i<(U.next.x-U.x)*(A-U.y)/(U.next.y-U.y)+U.x&&(t=!t),U=U.next;while(U!==e);return t}function l0(e,B){let U=Bc(e.i,e.x,e.y),t=Bc(B.i,B.x,B.y),i=e.next,A=B.prev;return e.next=B,B.prev=e,U.next=i,i.prev=U,t.next=U,U.prev=t,A.next=t,t.prev=A,t}function x4(e,B,U,t){let i=Bc(e,B,U);return t?(i.next=t.next,i.prev=t,t.next.prev=i,t.next=i):(i.prev=i,i.next=i),i}function qn(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Bc(e,B,U){return{i:e,x:B,y:U,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sx(e,B,U,t){let i=0;for(let A=B,s=U-t;A<U;A+=t)i+=(e[s]-e[A])*(e[A+1]+e[s+1]),s=A;return i}var Uc=class{static triangulate(B,U,t=2){return hx(B,U,t)}},nA=class e{static area(B){let U=B.length,t=0;for(let i=U-1,A=0;A<U;i=A++)t+=B[i].x*B[A].y-B[A].x*B[i].y;return t*.5}static isClockWise(B){return e.area(B)<0}static triangulateShape(B,U){let t=[],i=[],A=[];I4(B),u4(t,B);let s=B.length;U.forEach(I4);for(let a=0;a<U.length;a++)i.push(s),s+=U[a].length,u4(t,U[a]);let n=Uc.triangulate(t,i);for(let a=0;a<n.length;a+=3)A.push(n.slice(a,a+3));return A}};function I4(e){let B=e.length;B>2&&e[B-1].equals(e[0])&&e.pop()}function u4(e,B){for(let U=0;U<B.length;U++)e.push(B[U].x),e.push(B[U].y)}var cA=class e extends rU{constructor(B=new ze([new mB(.5,.5),new mB(-.5,.5),new mB(-.5,-.5),new mB(.5,-.5)]),U={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:B,options:U},B=Array.isArray(B)?B:[B];let t=this,i=[],A=[];for(let n=0,a=B.length;n<a;n++){let r=B[n];s(r)}this.setAttribute("position",new _B(i,3)),this.setAttribute("uv",new _B(A,2)),this.computeVertexNormals();function s(n){let a=[],r=U.curveSegments!==void 0?U.curveSegments:12,d=U.steps!==void 0?U.steps:1,o=U.depth!==void 0?U.depth:1,c=U.bevelEnabled!==void 0?U.bevelEnabled:!0,h=U.bevelThickness!==void 0?U.bevelThickness:.2,p=U.bevelSize!==void 0?U.bevelSize:h-.1,I=U.bevelOffset!==void 0?U.bevelOffset:0,Z=U.bevelSegments!==void 0?U.bevelSegments:3,k=U.extrudePath,x=U.UVGenerator!==void 0?U.UVGenerator:Jx,R,l=!1,K,M,m,u;if(k){R=k.getSpacedPoints(d),l=!0,c=!1;let E=k.isCatmullRomCurve3?k.closed:!1;K=k.computeFrenetFrames(d,E),M=new _,m=new _,u=new _}c||(Z=0,h=0,p=0,I=0);let q=n.extractPoints(r),$=q.shape,C=q.holes;if(!nA.isClockWise($)){$=$.reverse();for(let E=0,UB=C.length;E<UB;E++){let P=C[E];nA.isClockWise(P)&&(C[E]=P.reverse())}}function N(E){let P=10000000000000001e-36,ZB=E[0];for(let hB=1;hB<=E.length;hB++){let EB=hB%E.length,OB=E[EB],LB=OB.x-ZB.x,PB=OB.y-ZB.y,eU=LB*LB+PB*PB,L=Math.max(Math.abs(OB.x),Math.abs(OB.y),Math.abs(ZB.x),Math.abs(ZB.y)),mU=P*L*L;if(eU<=mU){E.splice(EB,1),hB--;continue}ZB=OB}}N($),C.forEach(N);let g=C.length,G=$;for(let E=0;E<g;E++){let UB=C[E];$=$.concat(UB)}function z(E,UB,P){return UB||dU("ExtrudeGeometry: vec does not exist"),E.clone().addScaledVector(UB,P)}let f=$.length;function b(E,UB,P){let ZB,hB,EB,OB=E.x-UB.x,LB=E.y-UB.y,PB=P.x-E.x,eU=P.y-E.y,L=OB*OB+LB*LB,mU=OB*eU-LB*PB;if(Math.abs(mU)>Number.EPSILON){let AU=Math.sqrt(L),IU=Math.sqrt(PB*PB+eU*eU),MB=UB.x-LB/AU,CU=UB.y+OB/AU,vB=P.x-eU/IU,UU=P.y+PB/IU,O=((vB-MB)*eU-(UU-CU)*PB)/(OB*eU-LB*PB);ZB=MB+OB*O-E.x,hB=CU+LB*O-E.y;let j=ZB*ZB+hB*hB;if(j<=2)return new mB(ZB,hB);EB=Math.sqrt(j/2)}else{let AU=!1;OB>Number.EPSILON?PB>Number.EPSILON&&(AU=!0):OB<-Number.EPSILON?PB<-Number.EPSILON&&(AU=!0):Math.sign(LB)===Math.sign(eU)&&(AU=!0),AU?(ZB=-LB,hB=OB,EB=Math.sqrt(L)):(ZB=OB,hB=LB,EB=Math.sqrt(L/2))}return new mB(ZB/EB,hB/EB)}let y=[];for(let E=0,UB=G.length,P=UB-1,ZB=E+1;E<UB;E++,P++,ZB++)P===UB&&(P=0),ZB===UB&&(ZB=0),y[E]=b(G[E],G[P],G[ZB]);let W=[],v,BB=y.concat();for(let E=0,UB=g;E<UB;E++){let P=C[E];v=[];for(let ZB=0,hB=P.length,EB=hB-1,OB=ZB+1;ZB<hB;ZB++,EB++,OB++)EB===hB&&(EB=0),OB===hB&&(OB=0),v[ZB]=b(P[ZB],P[EB],P[OB]);W.push(v),BB=BB.concat(v)}let aB;if(Z===0)aB=nA.triangulateShape(G,C);else{let E=[],UB=[];for(let P=0;P<Z;P++){let ZB=P/Z,hB=h*Math.cos(ZB*Math.PI/2),EB=p*Math.sin(ZB*Math.PI/2)+I;for(let OB=0,LB=G.length;OB<LB;OB++){let PB=z(G[OB],y[OB],EB);uB(PB.x,PB.y,-hB),ZB===0&&E.push(PB)}for(let OB=0,LB=g;OB<LB;OB++){let PB=C[OB];v=W[OB];let eU=[];for(let L=0,mU=PB.length;L<mU;L++){let AU=z(PB[L],v[L],EB);uB(AU.x,AU.y,-hB),ZB===0&&eU.push(AU)}ZB===0&&UB.push(eU)}}aB=nA.triangulateShape(E,UB)}let w=aB.length,Y=p+I;for(let E=0;E<f;E++){let UB=c?z($[E],BB[E],Y):$[E];l?(m.copy(K.normals[0]).multiplyScalar(UB.x),M.copy(K.binormals[0]).multiplyScalar(UB.y),u.copy(R[0]).add(m).add(M),uB(u.x,u.y,u.z)):uB(UB.x,UB.y,0)}for(let E=1;E<=d;E++)for(let UB=0;UB<f;UB++){let P=c?z($[UB],BB[UB],Y):$[UB];l?(m.copy(K.normals[E]).multiplyScalar(P.x),M.copy(K.binormals[E]).multiplyScalar(P.y),u.copy(R[E]).add(m).add(M),uB(u.x,u.y,u.z)):uB(P.x,P.y,o/d*E)}for(let E=Z-1;E>=0;E--){let UB=E/Z,P=h*Math.cos(UB*Math.PI/2),ZB=p*Math.sin(UB*Math.PI/2)+I;for(let hB=0,EB=G.length;hB<EB;hB++){let OB=z(G[hB],y[hB],ZB);uB(OB.x,OB.y,o+P)}for(let hB=0,EB=C.length;hB<EB;hB++){let OB=C[hB];v=W[hB];for(let LB=0,PB=OB.length;LB<PB;LB++){let eU=z(OB[LB],v[LB],ZB);l?uB(eU.x,eU.y+R[d-1].y,R[d-1].x+P):uB(eU.x,eU.y,o+P)}}}eB(),pB();function eB(){let E=i.length/3;if(c){let UB=0,P=f*UB;for(let ZB=0;ZB<w;ZB++){let hB=aB[ZB];VB(hB[2]+P,hB[1]+P,hB[0]+P)}UB=d+Z*2,P=f*UB;for(let ZB=0;ZB<w;ZB++){let hB=aB[ZB];VB(hB[0]+P,hB[1]+P,hB[2]+P)}}else{for(let UB=0;UB<w;UB++){let P=aB[UB];VB(P[2],P[1],P[0])}for(let UB=0;UB<w;UB++){let P=aB[UB];VB(P[0]+f*d,P[1]+f*d,P[2]+f*d)}}t.addGroup(E,i.length/3-E,0)}function pB(){let E=i.length/3,UB=0;dB(G,UB),UB+=G.length;for(let P=0,ZB=C.length;P<ZB;P++){let hB=C[P];dB(hB,UB),UB+=hB.length}t.addGroup(E,i.length/3-E,1)}function dB(E,UB){let P=E.length;for(;--P>=0;){let ZB=P,hB=P-1;hB<0&&(hB=E.length-1);for(let EB=0,OB=d+Z*2;EB<OB;EB++){let LB=f*EB,PB=f*(EB+1),eU=UB+ZB+LB,L=UB+hB+LB,mU=UB+hB+PB,AU=UB+ZB+PB;RB(eU,L,mU,AU)}}}function uB(E,UB,P){a.push(E),a.push(UB),a.push(P)}function VB(E,UB,P){FB(E),FB(UB),FB(P);let ZB=i.length/3,hB=x.generateTopUV(t,i,ZB-3,ZB-2,ZB-1);gB(hB[0]),gB(hB[1]),gB(hB[2])}function RB(E,UB,P,ZB){FB(E),FB(UB),FB(ZB),FB(UB),FB(P),FB(ZB);let hB=i.length/3,EB=x.generateSideWallUV(t,i,hB-6,hB-3,hB-2,hB-1);gB(EB[0]),gB(EB[1]),gB(EB[3]),gB(EB[1]),gB(EB[2]),gB(EB[3])}function FB(E){i.push(a[E*3+0]),i.push(a[E*3+1]),i.push(a[E*3+2])}function gB(E){A.push(E.x),A.push(E.y)}}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}toJSON(){let B=super.toJSON(),U=this.parameters.shapes,t=this.parameters.options;return Nx(U,t,B)}static fromJSON(B,U){let t=[];for(let A=0,s=B.shapes.length;A<s;A++){let n=U[B.shapes[A]];t.push(n)}let i=B.options.extrudePath;return i!==void 0&&(B.options.extrudePath=new pr[i.type]().fromJSON(i)),new e(t,B.options)}},Jx={generateTopUV:function(e,B,U,t,i){let A=B[U*3],s=B[U*3+1],n=B[t*3],a=B[t*3+1],r=B[i*3],d=B[i*3+1];return[new mB(A,s),new mB(n,a),new mB(r,d)]},generateSideWallUV:function(e,B,U,t,i,A){let s=B[U*3],n=B[U*3+1],a=B[U*3+2],r=B[t*3],d=B[t*3+1],o=B[t*3+2],c=B[i*3],h=B[i*3+1],p=B[i*3+2],I=B[A*3],Z=B[A*3+1],k=B[A*3+2];return Math.abs(n-d)<Math.abs(s-r)?[new mB(s,1-a),new mB(r,1-o),new mB(c,1-p),new mB(I,1-k)]:[new mB(n,1-a),new mB(d,1-o),new mB(h,1-p),new mB(Z,1-k)]}};function Nx(e,B,U){if(U.shapes=[],Array.isArray(e))for(let t=0,i=e.length;t<i;t++){let A=e[t];U.shapes.push(A.uuid)}else U.shapes.push(e.uuid);return U.options=Object.assign({},B),B.extrudePath!==void 0&&(U.options.extrudePath=B.extrudePath.toJSON()),U}var Gi=class e extends mn{constructor(B=1,U=0){let t=(1+Math.sqrt(5))/2,i=[-1,t,0,1,t,0,-1,-t,0,1,-t,0,0,-1,t,0,1,t,0,-1,-t,0,1,-t,t,0,-1,t,0,1,-t,0,-1,-t,0,1],A=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,A,B,U),this.type="IcosahedronGeometry",this.parameters={radius:B,detail:U}}static fromJSON(B){return new e(B.radius,B.detail)}},wt=class e extends rU{constructor(B=[new mB(0,-.5),new mB(.5,0),new mB(0,.5)],U=12,t=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:B,segments:U,phiStart:t,phiLength:i},U=Math.floor(U),i=uU(i,0,Math.PI*2);let A=[],s=[],n=[],a=[],r=[],d=1/U,o=new _,c=new mB,h=new _,p=new _,I=new _,Z=0,k=0;for(let x=0;x<=B.length-1;x++)switch(x){case 0:Z=B[x+1].x-B[x].x,k=B[x+1].y-B[x].y,h.x=k*1,h.y=-Z,h.z=k*0,I.copy(h),h.normalize(),a.push(h.x,h.y,h.z);break;case B.length-1:I.normalize(),a.push(I.x,I.y,I.z);break;default:Z=B[x+1].x-B[x].x,k=B[x+1].y-B[x].y,h.x=k*1,h.y=-Z,h.z=k*0,p.copy(h),h.x+=I.x,h.y+=I.y,h.z+=I.z,h.normalize(),a.push(h.x,h.y,h.z),I.copy(p)}for(let x=0;x<=U;x++){let R=t+x*d*i,l=Math.sin(R),K=Math.cos(R);for(let M=0;M<=B.length-1;M++){o.x=B[M].x*l,o.y=B[M].y,o.z=B[M].x*K,s.push(o.x,o.y,o.z),c.x=x/U,c.y=M/(B.length-1),n.push(c.x,c.y);let m=a[3*M+0]*l,u=a[3*M+1],q=a[3*M+0]*K;r.push(m,u,q)}}for(let x=0;x<U;x++)for(let R=0;R<B.length-1;R++){let l=R+x*B.length,K=l,M=l+B.length,m=l+B.length+1,u=l+1;A.push(K,M,u),A.push(m,u,M)}this.setIndex(A),this.setAttribute("position",new _B(s,3)),this.setAttribute("uv",new _B(n,2)),this.setAttribute("normal",new _B(r,3))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.points,B.segments,B.phiStart,B.phiLength)}},Kn=class e extends mn{constructor(B=1,U=0){let t=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(t,i,B,U),this.type="OctahedronGeometry",this.parameters={radius:B,detail:U}}static fromJSON(B){return new e(B.radius,B.detail)}},rt=class e extends rU{constructor(B=1,U=1,t=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:B,height:U,widthSegments:t,heightSegments:i};let A=B/2,s=U/2,n=Math.floor(t),a=Math.floor(i),r=n+1,d=a+1,o=B/n,c=U/a,h=[],p=[],I=[],Z=[];for(let k=0;k<d;k++){let x=k*c-s;for(let R=0;R<r;R++){let l=R*o-A;p.push(l,-x,0),I.push(0,0,1),Z.push(R/n),Z.push(1-k/a)}}for(let k=0;k<a;k++)for(let x=0;x<n;x++){let R=x+r*k,l=x+r*(k+1),K=x+1+r*(k+1),M=x+1+r*k;h.push(R,l,M),h.push(l,K,M)}this.setIndex(h),this.setAttribute("position",new _B(p,3)),this.setAttribute("normal",new _B(I,3)),this.setAttribute("uv",new _B(Z,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.width,B.height,B.widthSegments,B.heightSegments)}};var zU=class e extends rU{constructor(B=1,U=32,t=16,i=0,A=Math.PI*2,s=0,n=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:B,widthSegments:U,heightSegments:t,phiStart:i,phiLength:A,thetaStart:s,thetaLength:n},U=Math.max(3,Math.floor(U)),t=Math.max(2,Math.floor(t));let a=Math.min(s+n,Math.PI),r=0,d=[],o=new _,c=new _,h=[],p=[],I=[],Z=[];for(let k=0;k<=t;k++){let x=[],R=k/t,l=s+R*n,K=B*Math.cos(l),M=Math.sqrt(B*B-K*K),m=0;k===0&&s===0?m=.5/U:k===t&&a===Math.PI&&(m=-.5/U);for(let u=0;u<=U;u++){let q=u/U,$=i+q*A;o.x=-M*Math.cos($),o.y=K,o.z=M*Math.sin($),p.push(o.x,o.y,o.z),c.copy(o).normalize(),I.push(c.x,c.y,c.z),Z.push(q+m,1-R),x.push(r++)}d.push(x)}for(let k=0;k<t;k++)for(let x=0;x<U;x++){let R=d[k][x+1],l=d[k][x],K=d[k+1][x],M=d[k+1][x+1];(k!==0||s>0)&&h.push(R,l,M),(k!==t-1||a<Math.PI)&&h.push(l,K,M)}this.setIndex(h),this.setAttribute("position",new _B(p,3)),this.setAttribute("normal",new _B(I,3)),this.setAttribute("uv",new _B(Z,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.radius,B.widthSegments,B.heightSegments,B.phiStart,B.phiLength,B.thetaStart,B.thetaLength)}};var PU=class e extends rU{constructor(B=1,U=.4,t=12,i=48,A=Math.PI*2,s=0,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:B,tube:U,radialSegments:t,tubularSegments:i,arc:A,thetaStart:s,thetaLength:n},t=Math.floor(t),i=Math.floor(i);let a=[],r=[],d=[],o=[],c=new _,h=new _,p=new _;for(let I=0;I<=t;I++){let Z=s+I/t*n;for(let k=0;k<=i;k++){let x=k/i*A;h.x=(B+U*Math.cos(Z))*Math.cos(x),h.y=(B+U*Math.cos(Z))*Math.sin(x),h.z=U*Math.sin(Z),r.push(h.x,h.y,h.z),c.x=B*Math.cos(x),c.y=B*Math.sin(x),p.subVectors(h,c).normalize(),d.push(p.x,p.y,p.z),o.push(k/i),o.push(I/t)}}for(let I=1;I<=t;I++)for(let Z=1;Z<=i;Z++){let k=(i+1)*I+Z-1,x=(i+1)*(I-1)+Z-1,R=(i+1)*(I-1)+Z,l=(i+1)*I+Z;a.push(k,x,l),a.push(x,R,l)}this.setIndex(a),this.setAttribute("position",new _B(r,3)),this.setAttribute("normal",new _B(d,3)),this.setAttribute("uv",new _B(o,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.radius,B.tube,B.radialSegments,B.tubularSegments,B.arc,B.thetaStart,B.thetaLength)}};var mi=class e extends rU{constructor(B=new In(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),U=64,t=1,i=8,A=!1){super(),this.type="TubeGeometry",this.parameters={path:B,tubularSegments:U,radius:t,radialSegments:i,closed:A};let s=B.computeFrenetFrames(U,A);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let n=new _,a=new _,r=new mB,d=new _,o=[],c=[],h=[],p=[];I(),this.setIndex(p),this.setAttribute("position",new _B(o,3)),this.setAttribute("normal",new _B(c,3)),this.setAttribute("uv",new _B(h,2));function I(){for(let R=0;R<U;R++)Z(R);Z(A===!1?U:0),x(),k()}function Z(R){d=B.getPointAt(R/U,d);let l=s.normals[R],K=s.binormals[R];for(let M=0;M<=i;M++){let m=M/i*Math.PI*2,u=Math.sin(m),q=-Math.cos(m);a.x=q*l.x+u*K.x,a.y=q*l.y+u*K.y,a.z=q*l.z+u*K.z,a.normalize(),c.push(a.x,a.y,a.z),n.x=d.x+t*a.x,n.y=d.y+t*a.y,n.z=d.z+t*a.z,o.push(n.x,n.y,n.z)}}function k(){for(let R=1;R<=U;R++)for(let l=1;l<=i;l++){let K=(i+1)*(R-1)+(l-1),M=(i+1)*R+(l-1),m=(i+1)*R+l,u=(i+1)*(R-1)+l;p.push(K,M,u),p.push(M,m,u)}}function x(){for(let R=0;R<=U;R++)for(let l=0;l<=i;l++)r.x=R/U,r.y=l/i,h.push(r.x,r.y)}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}toJSON(){let B=super.toJSON();return B.path=this.parameters.path.toJSON(),B}static fromJSON(B){return new e(new pr[B.path.type]().fromJSON(B.path),B.tubularSegments,B.radius,B.radialSegments,B.closed)}};function xA(e){let B={};for(let U in e){B[U]={};for(let t in e[U]){let i=e[U][t];if(R4(i))i.isRenderTargetTexture?(sU("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),B[U][t]=null):B[U][t]=i.clone();else if(Array.isArray(i))if(R4(i[0])){let A=[];for(let s=0,n=i.length;s<n;s++)A[s]=i[s].clone();B[U][t]=A}else B[U][t]=i.slice();else B[U][t]=i}}return B}function Nt(e){let B={};for(let U=0;U<e.length;U++){let t=xA(e[U]);for(let i in t)B[i]=t[i]}return B}function R4(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function jx(e){let B=[];for(let U=0;U<e.length;U++)B.push(e[U].clone());return B}function Gc(e){let B=e.getRenderTarget();return B===null?e.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:$U.workingColorSpace}var x0={clone:xA,merge:Nt},Gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gU=class extends ce{constructor(B){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gx,this.fragmentShader=zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,B!==void 0&&this.setValues(B)}copy(B){return super.copy(B),this.fragmentShader=B.fragmentShader,this.vertexShader=B.vertexShader,this.uniforms=xA(B.uniforms),this.uniformsGroups=jx(B.uniformsGroups),this.defines=Object.assign({},B.defines),this.wireframe=B.wireframe,this.wireframeLinewidth=B.wireframeLinewidth,this.fog=B.fog,this.lights=B.lights,this.clipping=B.clipping,this.extensions=Object.assign({},B.extensions),this.glslVersion=B.glslVersion,this.defaultAttributeValues=Object.assign({},B.defaultAttributeValues),this.index0AttributeName=B.index0AttributeName,this.uniformsNeedUpdate=B.uniformsNeedUpdate,this}toJSON(B){let U=super.toJSON(B);U.glslVersion=this.glslVersion,U.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?U.uniforms[i]={type:"t",value:s.toJSON(B).uuid}:s&&s.isColor?U.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?U.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?U.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?U.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?U.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?U.uniforms[i]={type:"m4",value:s.toArray()}:U.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(U.defines=this.defines),U.vertexShader=this.vertexShader,U.fragmentShader=this.fragmentShader,U.lights=this.lights,U.clipping=this.clipping;let t={};for(let i in this.extensions)this.extensions[i]===!0&&(t[i]=!0);return Object.keys(t).length>0&&(U.extensions=t),U}fromJSON(B,U){if(super.fromJSON(B,U),B.uniforms!==void 0)for(let t in B.uniforms){let i=B.uniforms[t];switch(this.uniforms[t]={},i.type){case"t":this.uniforms[t].value=U[i.value]||null;break;case"c":this.uniforms[t].value=new TB().setHex(i.value);break;case"v2":this.uniforms[t].value=new mB().fromArray(i.value);break;case"v3":this.uniforms[t].value=new _().fromArray(i.value);break;case"v4":this.uniforms[t].value=new GU().fromArray(i.value);break;case"m3":this.uniforms[t].value=new cU().fromArray(i.value);break;case"m4":this.uniforms[t].value=new nU().fromArray(i.value);break;default:this.uniforms[t].value=i.value}}if(B.defines!==void 0&&(this.defines=B.defines),B.vertexShader!==void 0&&(this.vertexShader=B.vertexShader),B.fragmentShader!==void 0&&(this.fragmentShader=B.fragmentShader),B.glslVersion!==void 0&&(this.glslVersion=B.glslVersion),B.extensions!==void 0)for(let t in B.extensions)this.extensions[t]=B.extensions[t];return B.lights!==void 0&&(this.lights=B.lights),B.clipping!==void 0&&(this.clipping=B.clipping),this}},Zr=class extends gU{constructor(B){super(B),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},JB=class extends ce{constructor(B){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new TB(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new TB(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xd,this.normalScale=new mB(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new at,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(B)}copy(B){return super.copy(B),this.defines={STANDARD:""},this.color.copy(B.color),this.roughness=B.roughness,this.metalness=B.metalness,this.map=B.map,this.lightMap=B.lightMap,this.lightMapIntensity=B.lightMapIntensity,this.aoMap=B.aoMap,this.aoMapIntensity=B.aoMapIntensity,this.emissive.copy(B.emissive),this.emissiveMap=B.emissiveMap,this.emissiveIntensity=B.emissiveIntensity,this.bumpMap=B.bumpMap,this.bumpScale=B.bumpScale,this.normalMap=B.normalMap,this.normalMapType=B.normalMapType,this.normalScale.copy(B.normalScale),this.displacementMap=B.displacementMap,this.displacementScale=B.displacementScale,this.displacementBias=B.displacementBias,this.roughnessMap=B.roughnessMap,this.metalnessMap=B.metalnessMap,this.alphaMap=B.alphaMap,this.envMap=B.envMap,this.envMapRotation.copy(B.envMapRotation),this.envMapIntensity=B.envMapIntensity,this.wireframe=B.wireframe,this.wireframeLinewidth=B.wireframeLinewidth,this.wireframeLinecap=B.wireframeLinecap,this.wireframeLinejoin=B.wireframeLinejoin,this.flatShading=B.flatShading,this.fog=B.fog,this}};var mr=class extends ce{constructor(B){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(B)}copy(B){return super.copy(B),this.depthPacking=B.depthPacking,this.map=B.map,this.alphaMap=B.alphaMap,this.displacementMap=B.displacementMap,this.displacementScale=B.displacementScale,this.displacementBias=B.displacementBias,this.wireframe=B.wireframe,this.wireframeLinewidth=B.wireframeLinewidth,this}},kr=class extends ce{constructor(B){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(B)}copy(B){return super.copy(B),this.map=B.map,this.alphaMap=B.alphaMap,this.displacementMap=B.displacementMap,this.displacementScale=B.displacementScale,this.displacementBias=B.displacementBias,this}};function LA(e,B){return!e||e.constructor===B?e:typeof B.BYTES_PER_ELEMENT=="number"?new B(e):Array.prototype.slice.call(e)}function La(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var fe=class{constructor(B,U,t,i){this.parameterPositions=B,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new U.constructor(t),this.sampleValues=U,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(B){let U=this.parameterPositions,t=this._cachedIndex,i=U[t],A=U[t-1];t:{B:{let s;U:{i:if(!(B<i)){for(let n=t+2;;){if(i===void 0){if(B<A)break i;return t=U.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===n)break;if(A=i,i=U[++t],B<i)break B}s=U.length;break U}if(!(B>=A)){let n=U[1];B<n&&(t=2,A=n);for(let a=t-2;;){if(A===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===a)break;if(i=A,A=U[--t-1],B>=A)break B}s=t,t=0;break U}break t}for(;t<s;){let n=t+s>>>1;B<U[n]?s=n:t=n+1}if(i=U[t],A=U[t-1],A===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return t=U.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,A,i)}return this.interpolate_(t,A,B,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(B){let U=this.resultBuffer,t=this.sampleValues,i=this.valueSize,A=B*i;for(let s=0;s!==i;++s)U[s]=t[A+s];return U}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lr=class extends fe{constructor(B,U,t,i){super(B,U,t,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wo,endingEnd:wo}}intervalChanged_(B,U,t){let i=this.parameterPositions,A=B-2,s=B+1,n=i[A],a=i[s];if(n===void 0)switch(this.getSettings_().endingStart){case Qo:A=B,n=2*U-t;break;case Po:A=i.length-2,n=U+i[A]-i[A+1];break;default:A=B,n=t}if(a===void 0)switch(this.getSettings_().endingEnd){case Qo:s=B,a=2*t-U;break;case Po:s=1,a=t+i[1]-i[0];break;default:s=B-1,a=U}let r=(t-U)*.5,d=this.valueSize;this._weightPrev=r/(U-n),this._weightNext=r/(a-t),this._offsetPrev=A*d,this._offsetNext=s*d}interpolate_(B,U,t,i){let A=this.resultBuffer,s=this.sampleValues,n=this.valueSize,a=B*n,r=a-n,d=this._offsetPrev,o=this._offsetNext,c=this._weightPrev,h=this._weightNext,p=(t-U)/(i-U),I=p*p,Z=I*p,k=-c*Z+2*c*I-c*p,x=(1+c)*Z+(-1.5-2*c)*I+(-.5+c)*p+1,R=(-1-h)*Z+(1.5+h)*I+.5*p,l=h*Z-h*I;for(let K=0;K!==n;++K)A[K]=k*s[d+K]+x*s[r+K]+R*s[a+K]+l*s[o+K];return A}},xr=class extends fe{constructor(B,U,t,i){super(B,U,t,i)}interpolate_(B,U,t,i){let A=this.resultBuffer,s=this.sampleValues,n=this.valueSize,a=B*n,r=a-n,d=(t-U)/(i-U),o=1-d;for(let c=0;c!==n;++c)A[c]=s[r+c]*o+s[a+c]*d;return A}},Ir=class extends fe{constructor(B,U,t,i){super(B,U,t,i)}interpolate_(B){return this.copySampleValue_(B-1)}},ur=class extends fe{interpolate_(B,U,t,i){let A=this.resultBuffer,s=this.sampleValues,n=this.valueSize,a=B*n,r=a-n,d=this.inTangents,o=this.outTangents;if(!d||!o){let p=(t-U)/(i-U),I=1-p;for(let Z=0;Z!==n;++Z)A[Z]=s[r+Z]*I+s[a+Z]*p;return A}let c=n*2,h=B-1;for(let p=0;p!==n;++p){let I=s[r+p],Z=s[a+p],k=h*c+p*2,x=o[k],R=o[k+1],l=B*c+p*2,K=d[l],M=d[l+1],m=Ox(t,U,x,K,i);A[p]=I0(m,I,R,M,Z)}return A}};function I0(e,B,U,t,i){let A=1-e;return A*A*A*B+3*A*A*e*U+3*A*e*e*t+e*e*e*i}function fx(e,B,U,t,i){let A=1-e;return 3*A*A*(U-B)+6*A*e*(t-U)+3*e*e*(i-t)}function Ox(e,B,U,t,i){let A=(e-B)/(i-B);for(let s=0;s<8;s++){let n=I0(A,B,U,t,i)-e;if(Math.abs(n)<1e-10)break;let a=fx(A,B,U,t,i);if(Math.abs(a)<1e-10)break;A=Math.max(0,Math.min(1,A-n/a))}return A}var ni=class{constructor(B,U,t,i){if(B===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(U===void 0||U.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+B);this.name=B,this.times=LA(U,this.TimeBufferType),this.values=LA(t,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(B){let U=B.constructor,t;if(U.toJSON!==this.toJSON)t=U.toJSON(B);else{t={name:B.name,times:LA(B.times,Array),values:LA(B.values,Array)};let i=B.getInterpolation();i!==B.DefaultInterpolation&&(t.interpolation=i),La(B.settings)&&(t.settings={inTangents:LA(B.settings.inTangents,Array),outTangents:LA(B.settings.outTangents,Array)})}return t.type=B.ValueTypeName,t}InterpolantFactoryMethodDiscrete(B){return new Ir(this.times,this.values,this.getValueSize(),B)}InterpolantFactoryMethodLinear(B){return new xr(this.times,this.values,this.getValueSize(),B)}InterpolantFactoryMethodSmooth(B){return new lr(this.times,this.values,this.getValueSize(),B)}InterpolantFactoryMethodBezier(B){let U=new ur(this.times,this.values,this.getValueSize(),B);return this.settings&&(U.inTangents=this.settings.inTangents,U.outTangents=this.settings.outTangents),U}setInterpolation(B){let U;switch(B){case tn:U=this.InterpolantFactoryMethodDiscrete;break;case Ar:U=this.InterpolantFactoryMethodLinear;break;case Ha:U=this.InterpolantFactoryMethodSmooth;break;case Ho:U=this.InterpolantFactoryMethodBezier;break}if(U===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(B!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return sU("KeyframeTrack:",t),this}return this.createInterpolant=U,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tn;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(B){if(B!==0){let U=this.times;for(let t=0,i=U.length;t!==i;++t)U[t]+=B;La(this.settings)&&(M4(this.settings.inTangents,B),M4(this.settings.outTangents,B))}return this}scale(B){if(B!==1){let U=this.times;for(let t=0,i=U.length;t!==i;++t)U[t]*=B;La(this.settings)&&($4(this.settings.inTangents,B),$4(this.settings.outTangents,B))}return this}trim(B,U){let t=this.times,i=t.length,A=0,s=i-1;for(;A!==i&&t[A]<B;)++A;for(;s!==-1&&t[s]>U;)--s;if(++s,A!==0||s!==i){A>=s&&(s=Math.max(s,1),A=s-1);let n=this.getValueSize();this.times=t.slice(A,s),this.values=this.values.slice(A*n,s*n)}return this}validate(){let B=!0,U=this.getValueSize();U-Math.floor(U)!==0&&(dU("KeyframeTrack: Invalid value size in track.",this),B=!1);let t=this.times,i=this.values,A=t.length;A===0&&(dU("KeyframeTrack: Track is empty.",this),B=!1);let s=null;for(let n=0;n!==A;n++){let a=t[n];if(typeof a=="number"&&isNaN(a)){dU("KeyframeTrack: Time is not a valid number.",this,n,a),B=!1;break}if(s!==null&&s>a){dU("KeyframeTrack: Out of order keys.",this,n,a,s),B=!1;break}s=a}if(i!==void 0&&fl(i))for(let n=0,a=i.length;n!==a;++n){let r=i[n];if(isNaN(r)){dU("KeyframeTrack: Value is not a valid number.",this,n,r),B=!1;break}}return B}optimize(){let B=this.times.slice(),U=this.values.slice(),t=this.getValueSize(),i=this.getInterpolation()===Ha,A=B.length-1,s=1;for(let n=1;n<A;++n){let a=!1,r=B[n],d=B[n+1];if(r!==d&&(n!==1||r!==B[0]))if(i)a=!0;else{let o=n*t,c=o-t,h=o+t;for(let p=0;p!==t;++p){let I=U[o+p];if(I!==U[c+p]||I!==U[h+p]){a=!0;break}}}if(a){if(n!==s){B[s]=B[n];let o=n*t,c=s*t;for(let h=0;h!==t;++h)U[c+h]=U[o+h]}++s}}if(A>0){B[s]=B[A];for(let n=A*t,a=s*t,r=0;r!==t;++r)U[a+r]=U[n+r];++s}return s!==B.length?(this.times=B.slice(0,s),this.values=U.slice(0,s*t)):(this.times=B,this.values=U),this}clone(){let B=this.times.slice(),U=this.values.slice(),t=this.constructor,i=new t(this.name,B,U);return i.createInterpolant=this.createInterpolant,La(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function M4(e,B){for(let U=0,t=e.length;U!==t;U+=2)e[U]+=B}function $4(e,B){for(let U=0,t=e.length;U!==t;U+=2)e[U]*=B}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Ar;var Oe=class extends ni{constructor(B,U,t){super(B,U,t)}};Oe.prototype.ValueTypeName="bool";Oe.prototype.ValueBufferType=Array;Oe.prototype.DefaultInterpolation=tn;Oe.prototype.InterpolantFactoryMethodLinear=void 0;Oe.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends ni{constructor(B,U,t,i){super(B,U,t,i)}};Rr.prototype.ValueTypeName="color";var Mr=class extends ni{constructor(B,U,t,i){super(B,U,t,i)}};Mr.prototype.ValueTypeName="number";var $r=class extends fe{constructor(B,U,t,i){super(B,U,t,i)}interpolate_(B,U,t,i){let A=this.resultBuffer,s=this.sampleValues,n=this.valueSize,a=(t-U)/(i-U),r=B*n;for(let d=r+n;r!==d;r+=4)_U.slerpFlat(A,0,s,r-n,s,r,a);return A}},gn=class extends ni{constructor(B,U,t,i){super(B,U,t,i)}InterpolantFactoryMethodLinear(B){return new $r(this.times,this.values,this.getValueSize(),B)}};gn.prototype.ValueTypeName="quaternion";gn.prototype.InterpolantFactoryMethodSmooth=void 0;var ye=class extends ni{constructor(B,U,t){super(B,U,t)}};ye.prototype.ValueTypeName="string";ye.prototype.ValueBufferType=Array;ye.prototype.DefaultInterpolation=tn;ye.prototype.InterpolantFactoryMethodLinear=void 0;ye.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends ni{constructor(B,U,t,i){super(B,U,t,i)}};qr.prototype.ValueTypeName="vector";var Qa={enabled:!1,files:{},add:function(e,B){this.enabled!==!1&&(q4(e)||(this.files[e]=B))},get:function(e){if(this.enabled!==!1&&!q4(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function q4(e){try{let B=e.slice(e.indexOf(":")+1);return new URL(B).protocol==="blob:"}catch{return!1}}var Kr=class{constructor(B,U,t){let i=this,A=!1,s=0,n=0,a,r=[];this.onStart=void 0,this.onLoad=B,this.onProgress=U,this.onError=t,this._abortController=null,this.itemStart=function(d){n++,A===!1&&i.onStart!==void 0&&i.onStart(d,s,n),A=!0},this.itemEnd=function(d){s++,i.onProgress!==void 0&&i.onProgress(d,s,n),s===n&&(A=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),a?a(d):d},this.setURLModifier=function(d){return a=d,this},this.addHandler=function(d,o){return r.push(d,o),this},this.removeHandler=function(d){let o=r.indexOf(d);return o!==-1&&r.splice(o,2),this},this.getHandler=function(d){for(let o=0,c=r.length;o<c;o+=2){let h=r[o],p=r[o+1];if(h.global&&(h.lastIndex=0),h.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},u0=new Kr,ds=class{constructor(B){this.manager=B!==void 0?B:u0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(B,U){let t=this;return new Promise(function(i,A){t.load(B,i,U,A)})}parse(){}setCrossOrigin(B){return this.crossOrigin=B,this}setWithCredentials(B){return this.withCredentials=B,this}setPath(B){return this.path=B,this}setResourcePath(B){return this.resourcePath=B,this}setRequestHeader(B){return this.requestHeader=B,this}setPriority(B){return this.priority=B,this}setCache(B){return this.cache=B,this}abort(){return this}};ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var vA=new WeakMap,gr=class extends ds{constructor(B){super(B)}load(B,U,t,i){this.path!==void 0&&(B=this.path+B),B=this.manager.resolveURL(B);let A=this,s=Qa.get(`image:${B}`);if(s!==void 0){if(s.complete===!0)A.manager.itemStart(B),setTimeout(function(){U&&U(s),A.manager.itemEnd(B)},0);else{let o=vA.get(s);o===void 0&&(o=[],vA.set(s,o)),o.push({onLoad:U,onError:i})}return s}let n=DA("img");function a(){d(),U&&U(this);let o=vA.get(this)||[];for(let c=0;c<o.length;c++){let h=o[c];h.onLoad&&h.onLoad(this)}vA.delete(this),A.manager.itemEnd(B)}function r(o){d(),i&&i(o),Qa.remove(`image:${B}`);let c=vA.get(this)||[];for(let h=0;h<c.length;h++){let p=c[h];p.onError&&p.onError(o)}vA.delete(this),A.manager.itemError(B),A.manager.itemEnd(B)}function d(){n.removeEventListener("load",a,!1),n.removeEventListener("error",r,!1)}return n.addEventListener("load",a,!1),n.addEventListener("error",r,!1),B.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(n.crossOrigin=this.crossOrigin),Qa.add(`image:${B}`,n),A.manager.itemStart(B),n.fetchPriority=this.priority,n.src=B,n}};var Cn=class extends ds{constructor(B){super(B)}load(B,U,t,i){let A=new bt,s=new gr(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(B,function(n){A.image=n,A.needsUpdate=!0,U!==void 0&&U(A)},t,i),A}},Sn=class extends tt{static registerNode(B){this.prototype._lightNode=B}constructor(B,U=1){super(),this.isLight=!0,this.type="Light",this.color=new TB(B),this.intensity=U}copy(B,U){return super.copy(B,U),this.color.copy(B.color),this.intensity=B.intensity,this}toJSON(B){let U=super.toJSON(B);return U.object.color=this.color.getHex(),U.object.intensity=this.intensity,U}},Jn=class extends Sn{constructor(B,U,t){super(B,t),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new TB(U)}copy(B,U){return super.copy(B,U),this.groundColor.copy(B.groundColor),this}toJSON(B){let U=super.toJSON(B);return U.object.groundColor=this.groundColor.getHex(),U}},vo=new nU,K4=new _,g4=new _,Cr=class{constructor(B){this.camera=B,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mB(512,512),this.mapType=Qt,this.map=null,this.mapPass=null,this.matrix=new nU,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ge,this._frameExtents=new mB(1,1),this._viewportCount=1,this._viewports=[new GU(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(B){let U=this.camera;K4.setFromMatrixPosition(B.matrixWorld),U.position.copy(K4),g4.setFromMatrixPosition(B.target.matrixWorld),U.lookAt(g4),U.updateMatrixWorld(),this._updateMatrix(U,this.matrix,this._frustum)}_updateMatrix(B,U,t,i){vo.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),t.setFromProjectionMatrix(vo,B.coordinateSystem,B.reversedDepth);let A=this._frameExtents,s=i?i.z/A.x:1,n=i?i.w/A.y:1,a=i?i.x/A.x:0,r=i?i.y/A.y:0;B.coordinateSystem===YA||B.reversedDepth?U.set(.5*s,0,0,.5*s+a,0,.5*n,0,.5*n+r,0,0,1,0,0,0,0,1):U.set(.5*s,0,0,.5*s+a,0,.5*n,0,.5*n+r,0,0,.5,.5,0,0,0,1),U.multiply(vo)}getViewport(B){return this._viewports[B]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(B){return this.camera=B.camera.clone(),this.intensity=B.intensity,this.bias=B.bias,this.radius=B.radius,this.autoUpdate=B.autoUpdate,this.needsUpdate=B.needsUpdate,this.normalBias=B.normalBias,this.blurSamples=B.blurSamples,this.mapSize.copy(B.mapSize),this.mapType=B.mapType,this.biasNode=B.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let B={};return B.intensity=this.intensity,B.bias=this.bias,B.normalBias=this.normalBias,B.radius=this.radius,B.blurSamples=this.blurSamples,B.mapSize=this.mapSize.toArray(),B.mapType=this.mapType,B.camera=this.camera.toJSON(!1).object,delete B.camera.matrix,B}},va=new _,Ta=new _U,Vi=new _,Nn=class extends tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nU,this.projectionMatrix=new nU,this.projectionMatrixInverse=new nU,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(B,U){return super.copy(B,U),this.matrixWorldInverse.copy(B.matrixWorldInverse),this.projectionMatrix.copy(B.projectionMatrix),this.projectionMatrixInverse.copy(B.projectionMatrixInverse),this.coordinateSystem=B.coordinateSystem,this}getWorldDirection(B){return super.getWorldDirection(B).negate()}updateMatrixWorld(B){super.updateMatrixWorld(B),this.matrixWorld.decompose(va,Ta,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,Ta,Vi.set(1,1,1)).invert()}updateWorldMatrix(B,U,t=!1){super.updateWorldMatrix(B,U,t),this.matrixWorld.decompose(va,Ta,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,Ta,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Se=new _,C4=new mB,S4=new mB,yt=class extends Nn{constructor(B=50,U=1,t=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=B,this.zoom=1,this.near=t,this.far=i,this.focus=10,this.aspect=U,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(B,U){return super.copy(B,U),this.fov=B.fov,this.zoom=B.zoom,this.near=B.near,this.far=B.far,this.focus=B.focus,this.aspect=B.aspect,this.view=B.view===null?null:Object.assign({},B.view),this.filmGauge=B.filmGauge,this.filmOffset=B.filmOffset,this}setFocalLength(B){let U=.5*this.getFilmHeight()/B;this.fov=sr*2*Math.atan(U),this.updateProjectionMatrix()}getFocalLength(){let B=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/B}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(B,U,t){Se.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),U.set(Se.x,Se.y).multiplyScalar(-B/Se.z),Se.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Se.x,Se.y).multiplyScalar(-B/Se.z)}getViewSize(B,U){return this.getViewBounds(B,C4,S4),U.subVectors(S4,C4)}setViewOffset(B,U,t,i,A,s){this.aspect=B/U,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=B,this.view.fullHeight=U,this.view.offsetX=t,this.view.offsetY=i,this.view.width=A,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let B=this.near,U=B*Math.tan(Io*.5*this.fov)/this.zoom,t=2*U,i=this.aspect*t,A=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let a=s.fullWidth,r=s.fullHeight;A+=s.offsetX*i/a,U-=s.offsetY*t/r,i*=s.width/a,t*=s.height/r}let n=this.filmOffset;n!==0&&(A+=B*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(A,A+i,U,U-t,B,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(B){let U=super.toJSON(B);return U.object.fov=this.fov,U.object.zoom=this.zoom,U.object.near=this.near,U.object.far=this.far,U.object.focus=this.focus,U.object.aspect=this.aspect,this.view!==null&&(U.object.view=Object.assign({},this.view)),U.object.filmGauge=this.filmGauge,U.object.filmOffset=this.filmOffset,U}};var hA=class extends Nn{constructor(B=-1,U=1,t=1,i=-1,A=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=B,this.right=U,this.top=t,this.bottom=i,this.near=A,this.far=s,this.updateProjectionMatrix()}copy(B,U){return super.copy(B,U),this.left=B.left,this.right=B.right,this.top=B.top,this.bottom=B.bottom,this.near=B.near,this.far=B.far,this.zoom=B.zoom,this.view=B.view===null?null:Object.assign({},B.view),this}setViewOffset(B,U,t,i,A,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=B,this.view.fullHeight=U,this.view.offsetX=t,this.view.offsetY=i,this.view.width=A,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let B=(this.right-this.left)/(2*this.zoom),U=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,i=(this.top+this.bottom)/2,A=t-B,s=t+B,n=i+U,a=i-U;if(this.view!==null&&this.view.enabled){let r=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;A+=r*this.view.offsetX,s=A+r*this.view.width,n-=d*this.view.offsetY,a=n-d*this.view.height}this.projectionMatrix.makeOrthographic(A,s,n,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(B){let U=super.toJSON(B);return U.object.zoom=this.zoom,U.object.left=this.left,U.object.right=this.right,U.object.top=this.top,U.object.bottom=this.bottom,U.object.near=this.near,U.object.far=this.far,this.view!==null&&(U.object.view=Object.assign({},this.view)),U}},tc=class extends Cr{constructor(){super(new hA(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jn=class extends Sn{constructor(B,U){super(B,U),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tt.DEFAULT_UP),this.updateMatrix(),this.target=new tt,this.shadow=new tc}dispose(){super.dispose(),this.shadow.dispose()}copy(B){return super.copy(B),this.target=B.target.clone(),this.shadow=B.shadow.clone(),this}toJSON(B){let U=super.toJSON(B);return U.object.shadow=this.shadow.toJSON(),U.object.target=this.target.uuid,U}};var TA=-90,HA=1,os=class extends tt{constructor(B,U,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yt(TA,HA,B,U);i.layers=this.layers,this.add(i);let A=new yt(TA,HA,B,U);A.layers=this.layers,this.add(A);let s=new yt(TA,HA,B,U);s.layers=this.layers,this.add(s);let n=new yt(TA,HA,B,U);n.layers=this.layers,this.add(n);let a=new yt(TA,HA,B,U);a.layers=this.layers,this.add(a);let r=new yt(TA,HA,B,U);r.layers=this.layers,this.add(r)}updateCoordinateSystem(){let B=this.coordinateSystem,U=this.children.concat(),[t,i,A,s,n,a]=U;for(let r of U)this.remove(r);if(B===pi)t.up.set(0,1,0),t.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),A.up.set(0,0,-1),A.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(B===YA)t.up.set(0,-1,0),t.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),A.up.set(0,0,1),A.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+B);for(let r of U)this.add(r),r.updateMatrixWorld()}update(B,U){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:i}=this;this.coordinateSystem!==B.coordinateSystem&&(this.coordinateSystem=B.coordinateSystem,this.updateCoordinateSystem());let[A,s,n,a,r,d]=this.children,o=B.getRenderTarget(),c=B.getActiveCubeFace(),h=B.getActiveMipmapLevel(),p=B.xr.enabled;B.xr.enabled=!1;let I=t.texture.mipmapsAutoUpdate;t.texture.mipmapsAutoUpdate=!1;let Z=!1;B.isWebGLRenderer===!0?Z=B.state.buffers.depth.getReversed():Z=B.reversedDepthBuffer,B.setRenderTarget(t,0,i),Z&&B.autoClear===!1&&B.clearDepth(),B.render(U,A),B.setRenderTarget(t,1,i),Z&&B.autoClear===!1&&B.clearDepth(),B.render(U,s),B.setRenderTarget(t,2,i),Z&&B.autoClear===!1&&B.clearDepth(),B.render(U,n),B.setRenderTarget(t,3,i),Z&&B.autoClear===!1&&B.clearDepth(),B.render(U,a),B.setRenderTarget(t,4,i),Z&&B.autoClear===!1&&B.clearDepth(),B.render(U,r),t.texture.mipmapsAutoUpdate=I,B.setRenderTarget(t,5,i),Z&&B.autoClear===!1&&B.clearDepth(),B.render(U,d),B.setRenderTarget(o,c,h),B.xr.enabled=p,t.texture.needsPMREMUpdate=!0}},Sr=class extends yt{constructor(B=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=B,this.perCameraFrustumCulled=!1}};var zc="\\[\\]\\.:\\/",yx=new RegExp("["+zc+"]","g"),fc="[^"+zc+"]",bx="[^"+zc.replace("\\.","")+"]",Wx=/((?:WC+[\/:])*)/.source.replace("WC",fc),Ex=/(WCOD+)?/.source.replace("WCOD",bx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),_x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),Fx=new RegExp("^"+Wx+Ex+Xx+_x+"$"),Vx=["material","materials","bones","map"],ic=class{constructor(B,U,t){let i=t||XU.parseTrackName(U);this._targetGroup=B,this._bindings=B.subscribe_(U,i)}getValue(B,U){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(B,U)}setValue(B,U){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,A=t.length;i!==A;++i)t[i].setValue(B,U)}bind(){let B=this._bindings;for(let U=this._targetGroup.nCachedObjects_,t=B.length;U!==t;++U)B[U].bind()}unbind(){let B=this._bindings;for(let U=this._targetGroup.nCachedObjects_,t=B.length;U!==t;++U)B[U].unbind()}},XU=class e{constructor(B,U,t){this.path=U,this.parsedPath=t||e.parseTrackName(U),this.node=e.findNode(B,this.parsedPath.nodeName),this.rootNode=B,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(B,U,t){return B&&B.isAnimationObjectGroup?new e.Composite(B,U,t):new e(B,U,t)}static sanitizeNodeName(B){return B.replace(/\s/g,"_").replace(yx,"")}static parseTrackName(B){let U=Fx.exec(B);if(U===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+B);let t={nodeName:U[2],objectName:U[3],objectIndex:U[4],propertyName:U[5],propertyIndex:U[6]},i=t.nodeName&&t.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let A=t.nodeName.substring(i+1);Vx.indexOf(A)!==-1&&(t.nodeName=t.nodeName.substring(0,i),t.objectName=A)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+B);return t}static findNode(B,U){if(U===void 0||U===""||U==="."||U===-1||U===B.name||U===B.uuid)return B;if(B.skeleton){let t=B.skeleton.getBoneByName(U);if(t!==void 0)return t}if(B.children){let t=function(A){for(let s=0;s<A.length;s++){let n=A[s];if(n.name===U||n.uuid===U)return n;let a=t(n.children);if(a)return a}return null},i=t(B.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(B,U){B[U]=this.targetObject[this.propertyName]}_getValue_array(B,U){let t=this.resolvedProperty;for(let i=0,A=t.length;i!==A;++i)B[U++]=t[i]}_getValue_arrayElement(B,U){B[U]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(B,U){this.resolvedProperty.toArray(B,U)}_setValue_direct(B,U){this.targetObject[this.propertyName]=B[U]}_setValue_direct_setNeedsUpdate(B,U){this.targetObject[this.propertyName]=B[U],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(B,U){this.targetObject[this.propertyName]=B[U],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(B,U){let t=this.resolvedProperty;for(let i=0,A=t.length;i!==A;++i)t[i]=B[U++]}_setValue_array_setNeedsUpdate(B,U){let t=this.resolvedProperty;for(let i=0,A=t.length;i!==A;++i)t[i]=B[U++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(B,U){let t=this.resolvedProperty;for(let i=0,A=t.length;i!==A;++i)t[i]=B[U++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(B,U){this.resolvedProperty[this.propertyIndex]=B[U]}_setValue_arrayElement_setNeedsUpdate(B,U){this.resolvedProperty[this.propertyIndex]=B[U],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(B,U){this.resolvedProperty[this.propertyIndex]=B[U],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(B,U){this.resolvedProperty.fromArray(B,U)}_setValue_fromArray_setNeedsUpdate(B,U){this.resolvedProperty.fromArray(B,U),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(B,U){this.resolvedProperty.fromArray(B,U),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(B,U){this.bind(),this.getValue(B,U)}_setValue_unbound(B,U){this.bind(),this.setValue(B,U)}bind(){let B=this.node,U=this.parsedPath,t=U.objectName,i=U.propertyName,A=U.propertyIndex;if(B||(B=e.findNode(this.rootNode,U.nodeName),this.node=B),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!B){sU("PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let r=U.objectIndex;switch(t){case"materials":if(!B.material){dU("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!B.material.materials){dU("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}B=B.material.materials;break;case"bones":if(!B.skeleton){dU("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}B=B.skeleton.bones;for(let d=0;d<B.length;d++)if(B[d].name===r){r=d;break}break;case"map":if("map"in B){B=B.map;break}if(!B.material){dU("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!B.material.map){dU("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}B=B.material.map;break;default:if(B[t]===void 0){dU("PropertyBinding: Can not bind to objectName of node undefined.",this);return}B=B[t]}if(r!==void 0){if(B[r]===void 0){dU("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,B);return}B=B[r]}}let s=B[i];if(s===void 0){let r=U.nodeName;dU("PropertyBinding: Trying to update property for track: "+r+"."+i+" but it wasn't found.",B);return}let n=this.Versioning.None;this.targetObject=B,B.isMaterial===!0?n=this.Versioning.NeedsUpdate:B.isObject3D===!0&&(n=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(A!==void 0){if(i==="morphTargetInfluences"){if(!B.geometry){dU("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!B.geometry.morphAttributes){dU("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}B.morphTargetDictionary[A]!==void 0&&(A=B.morphTargetDictionary[A])}a=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=A}else s.fromArray!==void 0&&s.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(a=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][n]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};XU.Composite=ic;XU.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};XU.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};XU.prototype.GetterByBindingType=[XU.prototype._getValue_direct,XU.prototype._getValue_array,XU.prototype._getValue_arrayElement,XU.prototype._getValue_toArray];XU.prototype.SetterByBindingTypeAndVersioning=[[XU.prototype._setValue_direct,XU.prototype._setValue_direct_setNeedsUpdate,XU.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[XU.prototype._setValue_array,XU.prototype._setValue_array_setNeedsUpdate,XU.prototype._setValue_array_setMatrixWorldNeedsUpdate],[XU.prototype._setValue_arrayElement,XU.prototype._setValue_arrayElement_setNeedsUpdate,XU.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[XU.prototype._setValue_fromArray,XU.prototype._setValue_fromArray_setNeedsUpdate,XU.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XK=new Float32Array(1);var J4=new nU,Gn=class{constructor(B,U,t=0,i=1/0){this.ray=new dA(B,U),this.near=t,this.far=i,this.camera=null,this.layers=new ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(B,U){this.ray.set(B,U)}setFromCamera(B,U){U.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(U.matrixWorld),this.ray.direction.set(B.x,B.y,.5).unproject(U).sub(this.ray.origin).normalize(),this.camera=U):U.isOrthographicCamera?(this.ray.origin.set(B.x,B.y,U.projectionMatrix.elements[14]).unproject(U),this.ray.direction.set(0,0,-1).transformDirection(U.matrixWorld),this.camera=U):dU("Raycaster: Unsupported camera type: "+U.type)}setFromXRController(B){return J4.identity().extractRotation(B.matrixWorld),this.ray.origin.setFromMatrixPosition(B.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(J4),this}intersectObject(B,U=!0,t=[]){return ec(B,this,t,U),t.sort(N4),t}intersectObjects(B,U=!0,t=[]){for(let i=0,A=B.length;i<A;i++)ec(B[i],this,t,U);return t.sort(N4),t}};function N4(e,B){return e.distance-B.distance}function ec(e,B,U,t){let i=!0;if(e.layers.test(B.layers)&&e.raycast(B,U)===!1&&(i=!1),i===!0&&t===!0){let A=e.children;for(let s=0,n=A.length;s<n;s++)ec(A[s],B,U,!0)}}var Ac=class{static{this.prototype.isMatrix2=!0}constructor(B,U,t,i){this.elements=[1,0,0,1],B!==void 0&&this.set(B,U,t,i)}identity(){return this.set(1,0,0,1),this}fromArray(B,U=0){for(let t=0;t<4;t++)this.elements[t]=B[t+U];return this}set(B,U,t,i){let A=this.elements;return A[0]=B,A[2]=U,A[1]=t,A[3]=i,this}};function Oc(e,B,U,t){let i=Lx(t);switch(U){case Mc:return e*B;case Wr:return e*B/i.components*i.byteLength;case Er:return e*B/i.components*i.byteLength;case We:return e*B*2/i.components*i.byteLength;case Xr:return e*B*2/i.components*i.byteLength;case $c:return e*B*3/i.components*i.byteLength;case li:return e*B*4/i.components*i.byteLength;case _r:return e*B*4/i.components*i.byteLength;case yn:case bn:return Math.floor((e+3)/4)*Math.floor((B+3)/4)*8;case Wn:case En:return Math.floor((e+3)/4)*Math.floor((B+3)/4)*16;case Vr:case vr:return Math.max(e,16)*Math.max(B,8)/4;case Fr:case Lr:return Math.max(e,8)*Math.max(B,8)/2;case Tr:case Hr:case Qr:case Pr:return Math.floor((e+3)/4)*Math.floor((B+3)/4)*8;case wr:case Xn:case Yr:return Math.floor((e+3)/4)*Math.floor((B+3)/4)*16;case Dr:return Math.floor((e+3)/4)*Math.floor((B+3)/4)*16;case Bd:return Math.floor((e+4)/5)*Math.floor((B+3)/4)*16;case Ud:return Math.floor((e+4)/5)*Math.floor((B+4)/5)*16;case td:return Math.floor((e+5)/6)*Math.floor((B+4)/5)*16;case id:return Math.floor((e+5)/6)*Math.floor((B+5)/6)*16;case ed:return Math.floor((e+7)/8)*Math.floor((B+4)/5)*16;case Ad:return Math.floor((e+7)/8)*Math.floor((B+5)/6)*16;case sd:return Math.floor((e+7)/8)*Math.floor((B+7)/8)*16;case nd:return Math.floor((e+9)/10)*Math.floor((B+4)/5)*16;case ad:return Math.floor((e+9)/10)*Math.floor((B+5)/6)*16;case rd:return Math.floor((e+9)/10)*Math.floor((B+7)/8)*16;case dd:return Math.floor((e+9)/10)*Math.floor((B+9)/10)*16;case od:return Math.floor((e+11)/12)*Math.floor((B+9)/10)*16;case cd:return Math.floor((e+11)/12)*Math.floor((B+11)/12)*16;case hd:case pd:case Zd:return Math.ceil(e/4)*Math.ceil(B/4)*16;case md:case kd:return Math.ceil(e/4)*Math.ceil(B/4)*8;case _n:case ld:return Math.ceil(e/4)*Math.ceil(B/4)*16}throw new Error(`Unable to determine texture byte length for ${U} format.`)}function Lx(e){switch(e){case Qt:case xc:return{byteLength:1,components:1};case Zs:case Ic:case Jt:return{byteLength:2,components:1};case yr:case br:return{byteLength:2,components:4};case ai:case Or:case ri:return{byteLength:4,components:1};case uc:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jr}}));typeof window<"u"&&(window.__THREE__?sU("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jr);function F0(){let e=null,B=!1,U=null,t=null;function i(A,s){t=e.requestAnimationFrame(i),U(A,s)}return{start:function(){B!==!0&&U!==null&&e!==null&&(t=e.requestAnimationFrame(i),B=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(t),B=!1},setAnimationLoop:function(A){U=A},setContext:function(A){e=A}}}function vx(e){let B=new WeakMap;function U(n,a){let r=n.array,d=n.usage,o=r.byteLength,c=e.createBuffer();e.bindBuffer(a,c),e.bufferData(a,r,d),n.onUploadCallback();let h;if(r instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&r instanceof Float16Array)h=e.HALF_FLOAT;else if(r instanceof Uint16Array)n.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)h=e.SHORT;else if(r instanceof Uint32Array)h=e.UNSIGNED_INT;else if(r instanceof Int32Array)h=e.INT;else if(r instanceof Int8Array)h=e.BYTE;else if(r instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+r);return{buffer:c,type:h,bytesPerElement:r.BYTES_PER_ELEMENT,version:n.version,size:o}}function t(n,a,r){let d=a.array,o=a.updateRanges;if(e.bindBuffer(r,n),o.length===0)e.bufferSubData(r,0,d);else{o.sort((h,p)=>h.start-p.start);let c=0;for(let h=1;h<o.length;h++){let p=o[c],I=o[h];I.start<=p.start+p.count+1?p.count=Math.max(p.count,I.start+I.count-p.start):(++c,o[c]=I)}o.length=c+1;for(let h=0,p=o.length;h<p;h++){let I=o[h];e.bufferSubData(r,I.start*d.BYTES_PER_ELEMENT,d,I.start,I.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(n){return n.isInterleavedBufferAttribute&&(n=n.data),B.get(n)}function A(n){n.isInterleavedBufferAttribute&&(n=n.data);let a=B.get(n);a&&(e.deleteBuffer(a.buffer),B.delete(n))}function s(n,a){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let d=B.get(n);(!d||d.version<n.version)&&B.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let r=B.get(n);if(r===void 0)B.set(n,U(n,a));else if(r.version<n.version){if(r.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(r.buffer,n,a),r.version=n.version}}return{get:i,remove:A,update:s}}var Tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hx=`#ifdef USE_ALPHAHASH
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
#endif`,wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dx=`#ifdef USE_AOMAP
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
#endif`,BI=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,UI=`#ifdef USE_BATCHING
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
#endif`,tI=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iI=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eI=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,AI=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sI=`#ifdef USE_IRIDESCENCE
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
#endif`,nI=`#ifdef USE_BUMPMAP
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
#endif`,aI=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rI=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dI=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oI=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cI=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hI=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pI=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ZI=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mI=`#define PI 3.141592653589793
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
} // validated`,kI=`vec3 transformedNormal = objectNormal;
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
#endif`,lI=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xI=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,II=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uI=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,RI="gl_FragColor = linearToOutputTexel( gl_FragColor );",MI=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$I=`#ifdef USE_ENVMAP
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
#endif`,qI=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,KI=`#ifdef USE_ENVMAP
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
#endif`,gI=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,CI=`#ifdef USE_ENVMAP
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
#endif`,SI=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,JI=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NI=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jI=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,GI=`#ifdef USE_GRADIENTMAP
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
}`,zI=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fI=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OI=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yI=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bI=`#ifdef USE_ENVMAP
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
#endif`,WI=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,EI=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,XI=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_I=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FI=`PhysicalMaterial material;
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
#endif`,VI=`uniform sampler2D dfgLUT;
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
}`,LI=`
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
#endif`,vI=`#if defined( RE_IndirectDiffuse )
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
#endif`,TI=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,HI=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wI=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QI=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PI=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YI=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DI=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tu=`#if defined( USE_POINTS_UV )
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
#endif`,iu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Au=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,su=`#if defined( USE_MORPHCOLORS )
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
#endif`,nu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,au=`#ifdef USE_MORPHTARGETS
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
#endif`,ru=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,du=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ou=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zu=`#ifdef USE_NORMALMAP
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
#endif`,mu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ku=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Iu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ru=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$u=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ku=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Su=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ju=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nu=`float getShadowMask() {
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
}`,ju=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gu=`#ifdef USE_SKINNING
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
#endif`,zu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fu=`#ifdef USE_SKINNING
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
#endif`,Ou=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eu=`#ifdef USE_TRANSMISSION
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
#endif`,Xu=`#ifdef USE_TRANSMISSION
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tu=`uniform sampler2D t2D;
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
}`,Hu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wu=`uniform float backgroundBlurriness;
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
}`,Qu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yu=`#include <common>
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
}`,Du=`#if DEPTH_PACKING == 3200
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
}`,BR=`#define DISTANCE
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
}`,UR=`#define DISTANCE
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
}`,tR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eR=`uniform float scale;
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
}`,AR=`uniform vec3 diffuse;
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
}`,sR=`#include <common>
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
}`,nR=`uniform vec3 diffuse;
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
}`,aR=`#define LAMBERT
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
}`,rR=`#define LAMBERT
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
}`,dR=`#define MATCAP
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
}`,oR=`#define MATCAP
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
}`,cR=`#define NORMAL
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
}`,hR=`#define NORMAL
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
}`,pR=`#define PHONG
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
}`,ZR=`#define PHONG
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
}`,mR=`#define STANDARD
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
}`,kR=`#define STANDARD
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
}`,lR=`#define TOON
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
}`,xR=`#define TOON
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
}`,IR=`uniform float size;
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
}`,uR=`uniform vec3 diffuse;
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
}`,RR=`#include <common>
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
}`,MR=`uniform vec3 color;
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
}`,$R=`uniform float rotation;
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
}`,qR=`uniform vec3 diffuse;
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
}`,xU={alphahash_fragment:Tx,alphahash_pars_fragment:Hx,alphamap_fragment:wx,alphamap_pars_fragment:Qx,alphatest_fragment:Px,alphatest_pars_fragment:Yx,aomap_fragment:Dx,aomap_pars_fragment:BI,batching_pars_vertex:UI,batching_vertex:tI,begin_vertex:iI,beginnormal_vertex:eI,bsdfs:AI,iridescence_fragment:sI,bumpmap_pars_fragment:nI,clipping_planes_fragment:aI,clipping_planes_pars_fragment:rI,clipping_planes_pars_vertex:dI,clipping_planes_vertex:oI,color_fragment:cI,color_pars_fragment:hI,color_pars_vertex:pI,color_vertex:ZI,common:mI,defaultnormal_vertex:kI,displacementmap_pars_vertex:lI,displacementmap_vertex:xI,emissivemap_fragment:II,emissivemap_pars_fragment:uI,colorspace_fragment:RI,colorspace_pars_fragment:MI,envmap_fragment:$I,envmap_common_pars_fragment:qI,envmap_pars_fragment:KI,envmap_pars_vertex:gI,envmap_physical_pars_fragment:bI,envmap_vertex:CI,fog_vertex:SI,fog_pars_vertex:JI,fog_fragment:NI,fog_pars_fragment:jI,gradientmap_pars_fragment:GI,lightmap_pars_fragment:zI,lights_lambert_fragment:fI,lights_lambert_pars_fragment:OI,lights_pars_begin:yI,lights_toon_fragment:WI,lights_toon_pars_fragment:EI,lights_phong_fragment:XI,lights_phong_pars_fragment:_I,lights_physical_fragment:FI,lights_physical_pars_fragment:VI,lights_fragment_begin:LI,lights_fragment_maps:vI,lights_fragment_end:TI,lightprobes_pars_fragment:HI,logdepthbuf_fragment:wI,logdepthbuf_pars_fragment:QI,logdepthbuf_pars_vertex:PI,logdepthbuf_vertex:YI,map_fragment:DI,map_pars_fragment:Bu,map_particle_fragment:Uu,map_particle_pars_fragment:tu,metalnessmap_fragment:iu,metalnessmap_pars_fragment:eu,morphinstance_vertex:Au,morphcolor_vertex:su,morphnormal_vertex:nu,morphtarget_pars_vertex:au,morphtarget_vertex:ru,normal_fragment_begin:du,normal_fragment_maps:ou,normal_pars_fragment:cu,normal_pars_vertex:hu,normal_vertex:pu,normalmap_pars_fragment:Zu,clearcoat_normal_fragment_begin:mu,clearcoat_normal_fragment_maps:ku,clearcoat_pars_fragment:lu,iridescence_pars_fragment:xu,opaque_fragment:Iu,packing:uu,premultiplied_alpha_fragment:Ru,project_vertex:Mu,dithering_fragment:$u,dithering_pars_fragment:qu,roughnessmap_fragment:Ku,roughnessmap_pars_fragment:gu,shadowmap_pars_fragment:Cu,shadowmap_pars_vertex:Su,shadowmap_vertex:Ju,shadowmask_pars_fragment:Nu,skinbase_vertex:ju,skinning_pars_vertex:Gu,skinning_vertex:zu,skinnormal_vertex:fu,specularmap_fragment:Ou,specularmap_pars_fragment:yu,tonemapping_fragment:bu,tonemapping_pars_fragment:Wu,transmission_fragment:Eu,transmission_pars_fragment:Xu,uv_pars_fragment:_u,uv_pars_vertex:Fu,uv_vertex:Vu,worldpos_vertex:Lu,background_vert:vu,background_frag:Tu,backgroundCube_vert:Hu,backgroundCube_frag:wu,cube_vert:Qu,cube_frag:Pu,depth_vert:Yu,depth_frag:Du,distance_vert:BR,distance_frag:UR,equirect_vert:tR,equirect_frag:iR,linedashed_vert:eR,linedashed_frag:AR,meshbasic_vert:sR,meshbasic_frag:nR,meshlambert_vert:aR,meshlambert_frag:rR,meshmatcap_vert:dR,meshmatcap_frag:oR,meshnormal_vert:cR,meshnormal_frag:hR,meshphong_vert:pR,meshphong_frag:ZR,meshphysical_vert:mR,meshphysical_frag:kR,meshtoon_vert:lR,meshtoon_frag:xR,points_vert:IR,points_frag:uR,shadow_vert:RR,shadow_frag:MR,sprite_vert:$R,sprite_frag:qR},WB={common:{diffuse:{value:new TB(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new cU},alphaMap:{value:null},alphaMapTransform:{value:new cU},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new cU}},envmap:{envMap:{value:null},envMapRotation:{value:new cU},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new cU}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new cU}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new cU},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new cU},normalScale:{value:new mB(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new cU},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new cU}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new cU}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new cU}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new TB(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new TB(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new cU},alphaTest:{value:0},uvTransform:{value:new cU}},sprite:{diffuse:{value:new TB(16777215)},opacity:{value:1},center:{value:new mB(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new cU},alphaMap:{value:null},alphaMapTransform:{value:new cU},alphaTest:{value:0}}},Hi={basic:{uniforms:Nt([WB.common,WB.specularmap,WB.envmap,WB.aomap,WB.lightmap,WB.fog]),vertexShader:xU.meshbasic_vert,fragmentShader:xU.meshbasic_frag},lambert:{uniforms:Nt([WB.common,WB.specularmap,WB.envmap,WB.aomap,WB.lightmap,WB.emissivemap,WB.bumpmap,WB.normalmap,WB.displacementmap,WB.fog,WB.lights,{emissive:{value:new TB(0)},envMapIntensity:{value:1}}]),vertexShader:xU.meshlambert_vert,fragmentShader:xU.meshlambert_frag},phong:{uniforms:Nt([WB.common,WB.specularmap,WB.envmap,WB.aomap,WB.lightmap,WB.emissivemap,WB.bumpmap,WB.normalmap,WB.displacementmap,WB.fog,WB.lights,{emissive:{value:new TB(0)},specular:{value:new TB(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xU.meshphong_vert,fragmentShader:xU.meshphong_frag},standard:{uniforms:Nt([WB.common,WB.envmap,WB.aomap,WB.lightmap,WB.emissivemap,WB.bumpmap,WB.normalmap,WB.displacementmap,WB.roughnessmap,WB.metalnessmap,WB.fog,WB.lights,{emissive:{value:new TB(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xU.meshphysical_vert,fragmentShader:xU.meshphysical_frag},toon:{uniforms:Nt([WB.common,WB.aomap,WB.lightmap,WB.emissivemap,WB.bumpmap,WB.normalmap,WB.displacementmap,WB.gradientmap,WB.fog,WB.lights,{emissive:{value:new TB(0)}}]),vertexShader:xU.meshtoon_vert,fragmentShader:xU.meshtoon_frag},matcap:{uniforms:Nt([WB.common,WB.bumpmap,WB.normalmap,WB.displacementmap,WB.fog,{matcap:{value:null}}]),vertexShader:xU.meshmatcap_vert,fragmentShader:xU.meshmatcap_frag},points:{uniforms:Nt([WB.points,WB.fog]),vertexShader:xU.points_vert,fragmentShader:xU.points_frag},dashed:{uniforms:Nt([WB.common,WB.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xU.linedashed_vert,fragmentShader:xU.linedashed_frag},depth:{uniforms:Nt([WB.common,WB.displacementmap]),vertexShader:xU.depth_vert,fragmentShader:xU.depth_frag},normal:{uniforms:Nt([WB.common,WB.bumpmap,WB.normalmap,WB.displacementmap,{opacity:{value:1}}]),vertexShader:xU.meshnormal_vert,fragmentShader:xU.meshnormal_frag},sprite:{uniforms:Nt([WB.sprite,WB.fog]),vertexShader:xU.sprite_vert,fragmentShader:xU.sprite_frag},background:{uniforms:{uvTransform:{value:new cU},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xU.background_vert,fragmentShader:xU.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new cU}},vertexShader:xU.backgroundCube_vert,fragmentShader:xU.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xU.cube_vert,fragmentShader:xU.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xU.equirect_vert,fragmentShader:xU.equirect_frag},distance:{uniforms:Nt([WB.common,WB.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xU.distance_vert,fragmentShader:xU.distance_frag},shadow:{uniforms:Nt([WB.lights,WB.fog,{color:{value:new TB(0)},opacity:{value:1}}]),vertexShader:xU.shadow_vert,fragmentShader:xU.shadow_frag}};Hi.physical={uniforms:Nt([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new cU},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new cU},clearcoatNormalScale:{value:new mB(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new cU},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new cU},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new cU},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new cU},sheen:{value:0},sheenColor:{value:new TB(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new cU},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new cU},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new cU},transmissionSamplerSize:{value:new mB},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new cU},attenuationDistance:{value:0},attenuationColor:{value:new TB(0)},specularColor:{value:new TB(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new cU},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new cU},anisotropyVector:{value:new mB},anisotropyMap:{value:null},anisotropyMapTransform:{value:new cU}}]),vertexShader:xU.meshphysical_vert,fragmentShader:xU.meshphysical_frag};var Id={r:0,b:0,g:0},KR=new nU,V0=new cU;V0.set(-1,0,0,0,1,0,0,0,1);function gR(e,B,U,t,i,A){let s=new TB(0),n=i===!0?0:1,a,r,d=null,o=0,c=null;function h(x){let R=x.isScene===!0?x.background:null;if(R&&R.isTexture){let l=x.backgroundBlurriness>0;R=B.get(R,l)}return R}function p(x){let R=!1,l=h(x);l===null?Z(s,n):l&&l.isColor&&(Z(l,1),R=!0);let K=e.xr.getEnvironmentBlendMode();K==="additive"?U.buffers.color.setClear(0,0,0,1,A):K==="alpha-blend"&&U.buffers.color.setClear(0,0,0,0,A),(e.autoClear||R)&&(U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function I(x,R){let l=h(R);l&&l.isCubeTexture?(r===void 0&&(r=new cB(new Zi(1,1,1),new gU({name:"BackgroundCubeMaterial",uniforms:xA(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:YU,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),r.geometry.deleteAttribute("normal"),r.geometry.deleteAttribute("uv"),r.onBeforeRender=function(K,M,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(r.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),t.update(r)),r.material.uniforms.envMap.value=l,r.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,r.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,r.material.uniforms.backgroundRotation.value.setFromMatrix4(KR.makeRotationFromEuler(R.backgroundRotation)).transpose(),l.isRenderTargetTexture===!1&&r.material.uniforms.backgroundRotation.value.premultiply(V0),r.material.toneMapped=$U.getTransfer(l.colorSpace)!==OU,(d!==l||o!==l.version||c!==e.toneMapping)&&(r.material.needsUpdate=!0,d=l,o=l.version,c=e.toneMapping),r.layers.enableAll(),x.unshift(r,r.geometry,r.material,0,0,null)):l&&l.isTexture&&(a===void 0&&(a=new cB(new rt(2,2),new gU({name:"BackgroundMaterial",uniforms:xA(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),t.update(a)),a.material.uniforms.t2D.value=l,a.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,a.material.toneMapped=$U.getTransfer(l.colorSpace)!==OU,l.matrixAutoUpdate===!0&&l.updateMatrix(),a.material.uniforms.uvTransform.value.copy(l.matrix),(d!==l||o!==l.version||c!==e.toneMapping)&&(a.material.needsUpdate=!0,d=l,o=l.version,c=e.toneMapping),a.layers.enableAll(),x.unshift(a,a.geometry,a.material,0,0,null))}function Z(x,R){x.getRGB(Id,Gc(e)),U.buffers.color.setClear(Id.r,Id.g,Id.b,R,A)}function k(){r!==void 0&&(r.geometry.dispose(),r.material.dispose(),r=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,R=1){s.set(x),n=R,Z(s,n)},getClearAlpha:function(){return n},setClearAlpha:function(x){n=x,Z(s,n)},render:p,addToRenderList:I,dispose:k}}function CR(e,B){let U=e.getParameter(e.MAX_VERTEX_ATTRIBS),t={},i=c(null),A=i,s=!1;function n(C,J,N,g,G){let z=!1,f=o(C,g,N,J);A!==f&&(A=f,r(A.object)),z=h(C,g,N,G),z&&p(C,g,N,G),G!==null&&B.update(G,e.ELEMENT_ARRAY_BUFFER),(z||s)&&(s=!1,l(C,J,N,g),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,B.get(G).buffer))}function a(){return e.createVertexArray()}function r(C){return e.bindVertexArray(C)}function d(C){return e.deleteVertexArray(C)}function o(C,J,N,g){let G=g.wireframe===!0,z=t[J.id];z===void 0&&(z={},t[J.id]=z);let f=C.isInstancedMesh===!0?C.id:0,b=z[f];b===void 0&&(b={},z[f]=b);let y=b[N.id];y===void 0&&(y={},b[N.id]=y);let W=y[G];return W===void 0&&(W=c(a()),y[G]=W),W}function c(C){let J=[],N=[],g=[];for(let G=0;G<U;G++)J[G]=0,N[G]=0,g[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:N,attributeDivisors:g,object:C,attributes:{},index:null}}function h(C,J,N,g){let G=A.attributes,z=J.attributes,f=0,b=N.getAttributes();for(let y in b)if(b[y].location>=0){let v=G[y],BB=z[y];if(BB===void 0&&(y==="instanceMatrix"&&C.instanceMatrix&&(BB=C.instanceMatrix),y==="instanceColor"&&C.instanceColor&&(BB=C.instanceColor)),v===void 0||v.attribute!==BB||BB&&v.data!==BB.data)return!0;f++}return A.attributesNum!==f||A.index!==g}function p(C,J,N,g){let G={},z=J.attributes,f=0,b=N.getAttributes();for(let y in b)if(b[y].location>=0){let v=z[y];v===void 0&&(y==="instanceMatrix"&&C.instanceMatrix&&(v=C.instanceMatrix),y==="instanceColor"&&C.instanceColor&&(v=C.instanceColor));let BB={};BB.attribute=v,v&&v.data&&(BB.data=v.data),G[y]=BB,f++}A.attributes=G,A.attributesNum=f,A.index=g}function I(){let C=A.newAttributes;for(let J=0,N=C.length;J<N;J++)C[J]=0}function Z(C){k(C,0)}function k(C,J){let N=A.newAttributes,g=A.enabledAttributes,G=A.attributeDivisors;N[C]=1,g[C]===0&&(e.enableVertexAttribArray(C),g[C]=1),G[C]!==J&&(e.vertexAttribDivisor(C,J),G[C]=J)}function x(){let C=A.newAttributes,J=A.enabledAttributes;for(let N=0,g=J.length;N<g;N++)J[N]!==C[N]&&(e.disableVertexAttribArray(N),J[N]=0)}function R(C,J,N,g,G,z,f){f===!0?e.vertexAttribIPointer(C,J,N,G,z):e.vertexAttribPointer(C,J,N,g,G,z)}function l(C,J,N,g){I();let G=g.attributes,z=N.getAttributes(),f=J.defaultAttributeValues;for(let b in z){let y=z[b];if(y.location>=0){let W=G[b];if(W===void 0&&(b==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),b==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){let v=W.normalized,BB=W.itemSize,aB=B.get(W);if(aB===void 0)continue;let w=aB.buffer,Y=aB.type,eB=aB.bytesPerElement,pB=Y===e.INT||Y===e.UNSIGNED_INT||W.gpuType===Or;if(W.isInterleavedBufferAttribute){let dB=W.data,uB=dB.isInterleavedBuffer===!0?dB.stride:dB.itemSize,VB=W.offset;if(dB.isInstancedInterleavedBuffer||dB.isInstancedBufferAttribute){for(let RB=0;RB<y.locationSize;RB++)k(y.location+RB,dB.meshPerAttribute);C.isInstancedMesh!==!0&&g._maxInstanceCount===void 0&&(g._maxInstanceCount=dB.meshPerAttribute*dB.count)}else for(let RB=0;RB<y.locationSize;RB++)Z(y.location+RB);e.bindBuffer(e.ARRAY_BUFFER,w);for(let RB=0;RB<y.locationSize;RB++)R(y.location+RB,BB/y.locationSize,Y,v,uB*eB,(VB+BB/y.locationSize*RB)*eB,pB)}else{if(W.isInstancedBufferAttribute){for(let dB=0;dB<y.locationSize;dB++)k(y.location+dB,W.meshPerAttribute);C.isInstancedMesh!==!0&&g._maxInstanceCount===void 0&&(g._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let dB=0;dB<y.locationSize;dB++)Z(y.location+dB);e.bindBuffer(e.ARRAY_BUFFER,w);for(let dB=0;dB<y.locationSize;dB++)R(y.location+dB,BB/y.locationSize,Y,v,BB*eB,BB/y.locationSize*dB*eB,pB)}}else if(f!==void 0){let v=f[b];if(v!==void 0)switch(v.length){case 2:e.vertexAttrib2fv(y.location,v);break;case 3:e.vertexAttrib3fv(y.location,v);break;case 4:e.vertexAttrib4fv(y.location,v);break;default:e.vertexAttrib1fv(y.location,v)}}}}x()}function K(){q();for(let C in t){let J=t[C];for(let N in J){let g=J[N];for(let G in g){let z=g[G];for(let f in z)d(z[f].object),delete z[f];delete g[G]}}delete t[C]}}function M(C){if(t[C.id]===void 0)return;let J=t[C.id];for(let N in J){let g=J[N];for(let G in g){let z=g[G];for(let f in z)d(z[f].object),delete z[f];delete g[G]}}delete t[C.id]}function m(C){for(let J in t){let N=t[J];for(let g in N){let G=N[g];if(G[C.id]===void 0)continue;let z=G[C.id];for(let f in z)d(z[f].object),delete z[f];delete G[C.id]}}}function u(C){for(let J in t){let N=t[J],g=C.isInstancedMesh===!0?C.id:0,G=N[g];if(G!==void 0){for(let z in G){let f=G[z];for(let b in f)d(f[b].object),delete f[b];delete G[z]}delete N[g],Object.keys(N).length===0&&delete t[J]}}}function q(){$(),s=!0,A!==i&&(A=i,r(A.object))}function $(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:n,reset:q,resetDefaultState:$,dispose:K,releaseStatesOfGeometry:M,releaseStatesOfObject:u,releaseStatesOfProgram:m,initAttributes:I,enableAttribute:Z,disableUnusedAttributes:x}}function SR(e,B,U){let t;function i(a){t=a}function A(a,r){e.drawArrays(t,a,r),U.update(r,t,1)}function s(a,r,d){d!==0&&(e.drawArraysInstanced(t,a,r,d),U.update(r,t,d))}function n(a,r,d){if(d===0)return;B.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,a,0,r,0,d);let c=0;for(let h=0;h<d;h++)c+=r[h];U.update(c,t,1)}this.setMode=i,this.render=A,this.renderInstances=s,this.renderMultiDraw=n}function JR(e,B,U,t){let i;function A(){if(i!==void 0)return i;if(B.has("EXT_texture_filter_anisotropic")===!0){let m=B.get("EXT_texture_filter_anisotropic");i=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(m){return!(m!==li&&t.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function n(m){let u=m===Jt&&(B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float"));return!(m!==Qt&&m!==ri&&!u&&t.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function a(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=U.precision!==void 0?U.precision:"highp",d=a(r);d!==r&&(sU("WebGLRenderer:",r,"not supported, using",d,"instead."),r=d);let o=U.reversedDepthBuffer===!0&&B.has("EXT_clip_control"),c=U.logarithmicDepthBuffer===!0&&o===!1;U.reversedDepthBuffer===!0&&o===!1&&sU("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),U.logarithmicDepthBuffer===!0&&o===!0&&sU("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=e.getParameter(e.MAX_TEXTURE_SIZE),Z=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),k=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),R=e.getParameter(e.MAX_VARYING_VECTORS),l=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),K=e.getParameter(e.MAX_SAMPLES),M=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:A,getMaxPrecision:a,textureFormatReadable:s,textureTypeReadable:n,precision:r,logarithmicDepthBuffer:c,reversedDepthBuffer:o,maxTextures:h,maxVertexTextures:p,maxTextureSize:I,maxCubemapSize:Z,maxAttributes:k,maxVertexUniforms:x,maxVaryings:R,maxFragmentUniforms:l,maxSamples:K,samples:M}}function NR(e){let B=this,U=null,t=0,i=!1,A=!1,s=new Si,n=new cU,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(o,c){let h=o.length!==0||c||t!==0||i;return i=c,t=o.length,h},this.beginShadows=function(){A=!0,d(null)},this.endShadows=function(){A=!1},this.setGlobalState=function(o,c){U=d(o,c,0)},this.setState=function(o,c,h){let p=o.clippingPlanes,I=o.clipIntersection,Z=o.clipShadows,k=e.get(o);if(!i||p===null||p.length===0||A&&!Z)A?d(null):r();else{let x=A?0:t,R=x*4,l=k.clippingState||null;a.value=l,l=d(p,c,R,h);for(let K=0;K!==R;++K)l[K]=U[K];k.clippingState=l,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=x}};function r(){a.value!==U&&(a.value=U,a.needsUpdate=t>0),B.numPlanes=t,B.numIntersection=0}function d(o,c,h,p){let I=o!==null?o.length:0,Z=null;if(I!==0){if(Z=a.value,p!==!0||Z===null){let k=h+I*4,x=c.matrixWorldInverse;n.getNormalMatrix(x),(Z===null||Z.length<k)&&(Z=new Float32Array(k));for(let R=0,l=h;R!==I;++R,l+=4)s.copy(o[R]).applyMatrix4(x,n),s.normal.toArray(Z,l),Z[l+3]=s.constant}a.value=Z,a.needsUpdate=!0}return B.numPlanes=I,B.numIntersection=0,Z}}var Ln=class extends Ut{constructor(B=1,U={}){super(B,B,U),this.isWebGLCubeRenderTarget=!0;let t={width:B,height:B,depth:1},i=[t,t,t,t,t,t];this.texture=new cn(i),this._setTextureOptions(U),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(B,U){this.texture.type=U.type,this.texture.colorSpace=U.colorSpace,this.texture.generateMipmaps=U.generateMipmaps,this.texture.minFilter=U.minFilter,this.texture.magFilter=U.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Zi(5,5,5),A=new gU({name:"CubemapFromEquirect",uniforms:xA(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:YU,blending:ZA});A.uniforms.tEquirect.value=U;let s=new cB(i,A),n=U.minFilter;return U.minFilter===zi&&(U.minFilter=Mt),new os(1,10,this).update(B,s),U.minFilter=n,s.geometry.dispose(),s.material.dispose(),this}clear(B,U=!0,t=!0,i=!0){let A=B.getRenderTarget();for(let s=0;s<6;s++)B.setRenderTarget(this,s),B.clear(U,t,i);B.setRenderTarget(A)}},R0=256,jR=3,GR=20,L0=256,v0=16,zR=3,fR=new _,OR=new TB,ks=class e{constructor(B){this._renderer=B,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new os(1,10,null),this._boxMesh=new cB(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(B,U=0,t=.1,i=100,A={}){let{size:s=256,position:n=fR}=A,a=this._renderer;this._setSize(s);let r=this._allocateTarget(),d=this._getSourceTarget(!0);U>0&&(d.texture.mipmapsAutoUpdate=!1);let o=a.autoClear,c=a.autoClearColor,h=a.autoClearDepth,p=a.autoClearStencil,I=B.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,I===null&&(B.background=a.getClearColor(OR));let Z=new os(t,i,d);return Z.position.copy(n),Z.update(a,B),a.autoClear=o,a.autoClearColor=c,a.autoClearDepth=h,a.autoClearStencil=p,B.background=I,U>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(r,U)),this._applyPMREM(r),r}fromEquirectangular(B,U=null){return this._fromTexture(B,U)}fromCubemap(B,U=null){return this._fromTexture(B,U)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(B,U){return U>0?1-Math.sqrt(1-B/U):0}_setSize(B){this._cubeSize=Math.max(R0,h0(B))}_fromTexture(B,U){B.mapping===kA||B.mapping===ps?this._setSize(B.image.length===0?R0:B.image[0].width||B.image[0].image.width):this._setSize(B.image.width/4);let t=U||this._allocateTarget();return this._textureToCubemap(B),this._applyPMREM(t),t}_allocateTarget(){let B=this._cubeSize,U=M0(B,!1,!1),t=Math.log2(B)-jR;for(let i=0;i<=t;i++)U.texture.mipmaps.push({width:B>>i,height:B>>i});return U.texture.name="PMREM",U.texture.isPMREMTexture=!0,U}_getSourceTarget(B=!1){let U=this._cubeSize,t=this._sourceTarget;return(t===null||t.width!==U||B&&t.depthBuffer===!1)&&(t!==null&&t.dispose(),this._sourceTarget=M0(U,!0,B)),this._sourceTarget}_compileMaterial(B){this._boxMesh.material=B,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(B,U,t){let i=this._boxMesh,A=this._cubeCamera;i.material=t,A.renderTarget=B,A.activeMipmapLevel=U;let s=B.width>>U;B.viewport.set(0,0,s,s),A.update(this._renderer,i),B.viewport.set(0,0,B.width,B.height)}_textureToCubemap(B){let U;B.mapping===kA||B.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=q0()),U=this._cubemapMaterial,U.uniforms.flipEnvMap.value=B.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$0()),U=this._equirectMaterial),U.uniforms.envMap.value=B,this._renderCube(this._getSourceTarget(),0,U)}_applyPMREM(B){this._ggxMaterial===null&&(this._ggxMaterial=yR(),this._integrationMaterial=bR());let U=this._cubeSize,t=B.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let A=this._integrationMaterial.uniforms;A.envMap.value=this._sourceTarget.texture,A.sourceLod.value=Math.log2(U/v0);for(let s=0;s<=t;s++){let n=e.lodToRoughness(s,t);if(s>t-zR)A.roughness.value=n,this._renderCube(B,s,this._integrationMaterial);else{let a=n>0?Math.log2(U)+.5*Math.log2(6/(L0*Math.pow(n,4)))+.5:0;i.roughness.value=n,i.lodBias.value=a,this._renderCube(B,s,this._ggxMaterial)}}}_blur(B,U){this._blurMaterial===null&&(this._blurMaterial=WR());let t=this._blurMaterial,i=t.uniforms,A=this._sourceTarget;i.sigma.value=Math.min(U,Math.PI)/Math.SQRT2,i.envMap.value=A.texture,this._renderCube(B,0,t),i.envMap.value=B.texture,this._renderCube(A,0,t)}};function M0(e,B,U){return new Ln(e,{minFilter:zi,generateMipmaps:B,type:Jt,colorSpace:aA,depthBuffer:U})}function vn(e,B,U){return new gU({name:e,uniforms:B,vertexShader:xU.cube_vert,fragmentShader:U,side:YU,blending:ZA,depthTest:!1,depthWrite:!1})}function yR(){return vn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${L0}u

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
	`)}function bR(){return vn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:v0}},`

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
	`)}function WR(){return vn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${GR}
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
	`)}function $0(){return vn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function q0(){return vn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ER(e){let B=new WeakMap,U=new WeakMap,t=null;function i(c,h=!1){return c==null?null:h?s(c):A(c)}function A(c){if(c&&c.isTexture){let h=c.mapping;if(h===Gr||h===zr)if(B.has(c)){let p=B.get(c).texture;return n(p,c.mapping)}else{let p=c.image;if(p&&p.height>0){let I=new Ln(p.height);return I.fromEquirectangularTexture(e,c),B.set(c,I),c.addEventListener("dispose",r),n(I.texture,c.mapping)}else return null}}return c}function s(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,p=h===Gr||h===zr,I=h===kA||h===ps;if(p||I){let Z=U.get(c),k=Z!==void 0?Z.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==k)return t===null&&(t=new ks(e)),Z=p?t.fromEquirectangular(c,Z):t.fromCubemap(c,Z),Z.texture.pmremVersion=c.pmremVersion,U.set(c,Z),Z.texture;if(Z!==void 0)return Z.texture;{let x=c.image;return p&&x&&x.height>0||I&&x&&a(x)?(t===null&&(t=new ks(e)),Z=p?t.fromEquirectangular(c):t.fromCubemap(c),Z.texture.pmremVersion=c.pmremVersion,U.set(c,Z),c.addEventListener("dispose",d),Z.texture):null}}}return c}function n(c,h){return h===Gr?c.mapping=kA:h===zr&&(c.mapping=ps),c}function a(c){let h=0,p=6;for(let I=0;I<p;I++)c[I]!==void 0&&h++;return h===p}function r(c){let h=c.target;h.removeEventListener("dispose",r);let p=B.get(h);p!==void 0&&(B.delete(h),p.dispose())}function d(c){let h=c.target;h.removeEventListener("dispose",d);let p=U.get(h);p!==void 0&&(U.delete(h),p.dispose())}function o(){B=new WeakMap,U=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function XR(e){let B={};function U(t){if(B[t]!==void 0)return B[t];let i=e.getExtension(t);return B[t]=i,i}return{has:function(t){return U(t)!==null},init:function(){U("EXT_color_buffer_float"),U("WEBGL_clip_cull_distance"),U("OES_texture_float_linear"),U("EXT_color_buffer_half_float"),U("WEBGL_multisampled_render_to_texture"),U("WEBGL_render_shared_exponent")},get:function(t){let i=U(t);return i===null&&Ds("WebGLRenderer: "+t+" extension not supported."),i}}}function _R(e,B,U,t){let i={},A=new WeakMap,s=new FinalizationRegistry(p=>delete i[p]);function n(p){a(p.target)}function a(p){p.index!==null&&B.remove(p.index);for(let Z in p.attributes)B.remove(p.attributes[Z]);p.removeEventListener("dispose",n),delete i[p.id],s.unregister(p);let I=A.get(p);I&&(B.remove(I),A.delete(p)),t.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,U.memory.geometries--}function r(p,I){return i[I.id]!==void 0||(I.addEventListener("dispose",n),i[I.id]=new WeakRef(I),s.register(I,I.id,I),U.memory.geometries++),I}function d(p){let I=p.attributes;for(let Z in I)B.update(I[Z],e.ARRAY_BUFFER)}function o(p){let I=p.index,Z=p.attributes.position,k=0;if(Z===void 0)return;let x=I!==null?I.array.length:Z.array.length/3-1,R=Z.count>=65535?nn:sn,l=new R(Math.ceil(x/3)*6,1),K=l.array;if(I!==null){let m=I.array;k=I.version;for(let u=0,q=0;u<x;u+=3){let $=m[u+0],C=m[u+1],J=m[u+2];K[q++]=$,K[q++]=C,K[q++]=C,K[q++]=J,K[q++]=J,K[q++]=$}}else{k=Z.version;for(let m=0,u=0;m<x;m+=3){let q=m+0,$=m+1,C=m+2;K[u++]=q,K[u++]=$,K[u++]=$,K[u++]=C,K[u++]=C,K[u++]=q}}l.version=k;let M=A.get(p);M&&B.remove(M),A.set(p,l)}function c(p){let I=A.get(p);if(I){let Z=p.index;Z!==null&&I.version<Z.version&&o(p)}else o(p);return A.get(p)}function h(){for(let p in i){let I=i[p].deref();I!==void 0&&a(I)}}return{get:r,update:d,getWireframeAttribute:c,dispose:h}}function FR(e,B,U){let t;function i(o){t=o}let A,s;function n(o){A=o.type,s=o.bytesPerElement}function a(o,c){e.drawElements(t,c,A,o*s),U.update(c,t,1)}function r(o,c,h){h!==0&&(e.drawElementsInstanced(t,c,A,o*s,h),U.update(c,t,h))}function d(o,c,h){if(h===0)return;B.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,c,0,A,o,0,h);let I=0;for(let Z=0;Z<h;Z++)I+=c[Z];U.update(I,t,1)}this.setMode=i,this.setIndex=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=d}function VR(e){let B={geometries:0,textures:0},U={frame:0,calls:0,triangles:0,points:0,lines:0};function t(A,s,n){switch(U.calls++,s){case e.TRIANGLES:U.triangles+=n*(A/3);break;case e.LINES:U.lines+=n*(A/2);break;case e.LINE_STRIP:U.lines+=n*(A-1);break;case e.LINE_LOOP:U.lines+=n*A;break;case e.POINTS:U.points+=n*A;break;default:dU("WebGLInfo: Unknown draw mode:",s);break}}function i(){U.calls=0,U.triangles=0,U.points=0,U.lines=0}return{memory:B,render:U,programs:null,autoReset:!0,reset:i,update:t}}function LR(e,B,U){let t=new WeakMap,i=new GU;function A(s,n,a){let r=s.morphTargetInfluences,d=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,o=d!==void 0?d.length:0,c=t.get(n);if(c===void 0||c.count!==o){let q=function(){m.dispose(),t.delete(n),n.removeEventListener("dispose",q)};c!==void 0&&c.texture.dispose();let h=n.morphAttributes.position!==void 0,p=n.morphAttributes.normal!==void 0,I=n.morphAttributes.color!==void 0,Z=n.morphAttributes.position||[],k=n.morphAttributes.normal||[],x=n.morphAttributes.color||[],R=0;h===!0&&(R=1),p===!0&&(R=2),I===!0&&(R=3);let l=n.attributes.position.count*R,K=1;l>B.maxTextureSize&&(K=Math.ceil(l/B.maxTextureSize),l=B.maxTextureSize);let M=new Float32Array(l*K*4*o),m=new An(M,l,K,o);m.type=ri,m.needsUpdate=!0;let u=R*4;for(let $=0;$<o;$++){let C=Z[$],J=k[$],N=x[$],g=l*K*4*$;for(let G=0;G<C.count;G++){let z=G*u;h===!0&&(i.fromBufferAttribute(C,G),M[g+z+0]=i.x,M[g+z+1]=i.y,M[g+z+2]=i.z,M[g+z+3]=0),p===!0&&(i.fromBufferAttribute(J,G),M[g+z+4]=i.x,M[g+z+5]=i.y,M[g+z+6]=i.z,M[g+z+7]=0),I===!0&&(i.fromBufferAttribute(N,G),M[g+z+8]=i.x,M[g+z+9]=i.y,M[g+z+10]=i.z,M[g+z+11]=N.itemSize===4?i.w:1)}}c={count:o,texture:m,size:new mB(l,K)},t.set(n,c),n.addEventListener("dispose",q)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)a.getUniforms().setValue(e,"morphTexture",s.morphTexture,U);else{let h=0;for(let I=0;I<r.length;I++)h+=r[I];let p=n.morphTargetsRelative?1:1-h;a.getUniforms().setValue(e,"morphTargetBaseInfluence",p),a.getUniforms().setValue(e,"morphTargetInfluences",r)}a.getUniforms().setValue(e,"morphTargetsTexture",c.texture,U),a.getUniforms().setValue(e,"morphTargetsTextureSize",c.size)}return{update:A}}function vR(e,B,U,t,i){let A=new WeakMap;function s(r){let d=i.render.frame,o=r.geometry,c=B.get(r,o);if(A.get(c)!==d&&(B.update(c),A.set(c,d)),r.isInstancedMesh&&(r.hasEventListener("dispose",a)===!1&&r.addEventListener("dispose",a),A.get(r)!==d&&(U.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&U.update(r.instanceColor,e.ARRAY_BUFFER),A.set(r,d))),r.isSkinnedMesh){let h=r.skeleton;A.get(h)!==d&&(h.update(),A.set(h,d))}return c}function n(){A=new WeakMap}function a(r){let d=r.target;d.removeEventListener("dispose",a),t.releaseStatesOfObject(d),U.remove(d.instanceMatrix),d.instanceColor!==null&&U.remove(d.instanceColor)}return{update:s,dispose:n}}var TR={[oc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[pc]:"ACES_FILMIC_TONE_MAPPING",[mc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function HR(e,B,U,t,i,A){let s=new Ut(B,U,{type:e,depthBuffer:i,stencilBuffer:A,samples:t?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),n=null,a=null,r=null,d=new rU;d.setAttribute("position",new _B([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new _B([0,2,0,0,2,0],2));let o=new Zr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new cB(d,o),h=new hA(-1,1,1,-1,0,1),p=null,I=null,Z=!1,k,x=null,R=[],l=!1;this.setSize=function(K,M){s.setSize(K,M),n!==null&&n.setSize(K,M),a!==null&&a.setSize(K,M);for(let m=0;m<R.length;m++){let u=R[m];u.setSize&&u.setSize(K,M)}},this.setEffects=function(K){R=K,l=R.length>0&&R[0].isRenderPass===!0;let M=s.width,m=s.height;R.length>0&&n===null&&(n=new Ut(M,m,{type:Jt,depthBuffer:!1,stencilBuffer:!1}),a=new Ut(M,m,{type:Jt,depthBuffer:!1,stencilBuffer:!1}));let u=i===!0&&R.some(q=>q.needsDepthTexture===!0);u!==(s.depthTexture!==null)&&(u===!0&&r===null&&(r=new Ni(M,m),A===!0&&(r.format=pe,r.type=lA)),s.dispose(),s.depthTexture=u?r:null,s.resolveDepthBuffer=u,s.storeMultisampledDepthBuffer=u);for(let q=0;q<R.length;q++){let $=R[q];$.setSize&&$.setSize(M,m),u&&$.needsDepthTexture===!0&&$.setDepthTexture&&$.setDepthTexture(r)}},this.begin=function(K,M){if(Z||K.toneMapping===ki&&R.length===0)return!1;if(x=M,M!==null){let m=M.width,u=M.height;(s.width!==m||s.height!==u)&&this.setSize(m,u)}return l===!1&&K.setRenderTarget(s),k=K.toneMapping,K.toneMapping=ki,!0},this.hasRenderPass=function(){return l},this.end=function(K,M){K.toneMapping=k,Z=!0;let m=s,u=n;for(let q=0;q<R.length;q++){let $=R[q];$.enabled!==!1&&($.render(K,u,m,M),$.needsSwap!==!1&&(m=u,u=u===n?a:n))}if(p!==K.outputColorSpace||I!==K.toneMapping){p=K.outputColorSpace,I=K.toneMapping,o.defines={},$U.getTransfer(p)===OU&&(o.defines.SRGB_TRANSFER="");let q=TR[I];q&&(o.defines[q]=""),o.needsUpdate=!0}o.uniforms.tDiffuse.value=m.texture,K.setRenderTarget(x),K.render(c,h),x=null,Z=!1},this.isCompositing=function(){return Z},this.dispose=function(){s.dispose(),n!==null&&n.dispose(),a!==null&&a.dispose(),d.dispose(),o.dispose()}}var T0=new bt,H0=new Ni(1,1),w0=new hn(1),Q0=new An,P0=new rr,Y0=new cn,K0=[],g0=[],C0=new Float32Array(16),S0=new Float32Array(9),J0=new Float32Array(4);function ls(e,B,U){let t=e[0];if(t<=0||t>0)return e;let i=B*U,A=K0[i];if(A===void 0&&(A=new Float32Array(i),K0[i]=A),B!==0){t.toArray(A,0);for(let s=1,n=0;s!==B;++s)n+=U,e[s].toArray(A,n)}return A}function dt(e,B){if(e.length!==B.length)return!1;for(let U=0,t=e.length;U<t;U++)if(e[U]!==B[U])return!1;return!0}function ot(e,B){for(let U=0,t=B.length;U<t;U++)e[U]=B[U]}function Md(e,B){let U=g0[B];U===void 0&&(U=new Int32Array(B),g0[B]=U);for(let t=0;t!==B;++t)U[t]=e.allocateTextureUnit();return U}function wR(e,B){let U=this.cache;U[0]!==B&&(e.uniform1f(this.addr,B),U[0]=B)}function QR(e,B){let U=this.cache;if(B.x!==void 0)(U[0]!==B.x||U[1]!==B.y)&&(e.uniform2f(this.addr,B.x,B.y),U[0]=B.x,U[1]=B.y);else{if(dt(U,B))return;e.uniform2fv(this.addr,B),ot(U,B)}}function PR(e,B){let U=this.cache;if(B.x!==void 0)(U[0]!==B.x||U[1]!==B.y||U[2]!==B.z)&&(e.uniform3f(this.addr,B.x,B.y,B.z),U[0]=B.x,U[1]=B.y,U[2]=B.z);else if(B.r!==void 0)(U[0]!==B.r||U[1]!==B.g||U[2]!==B.b)&&(e.uniform3f(this.addr,B.r,B.g,B.b),U[0]=B.r,U[1]=B.g,U[2]=B.b);else{if(dt(U,B))return;e.uniform3fv(this.addr,B),ot(U,B)}}function YR(e,B){let U=this.cache;if(B.x!==void 0)(U[0]!==B.x||U[1]!==B.y||U[2]!==B.z||U[3]!==B.w)&&(e.uniform4f(this.addr,B.x,B.y,B.z,B.w),U[0]=B.x,U[1]=B.y,U[2]=B.z,U[3]=B.w);else{if(dt(U,B))return;e.uniform4fv(this.addr,B),ot(U,B)}}function DR(e,B){let U=this.cache,t=B.elements;if(t===void 0){if(dt(U,B))return;e.uniformMatrix2fv(this.addr,!1,B),ot(U,B)}else{if(dt(U,t))return;J0.set(t),e.uniformMatrix2fv(this.addr,!1,J0),ot(U,t)}}function B5(e,B){let U=this.cache,t=B.elements;if(t===void 0){if(dt(U,B))return;e.uniformMatrix3fv(this.addr,!1,B),ot(U,B)}else{if(dt(U,t))return;S0.set(t),e.uniformMatrix3fv(this.addr,!1,S0),ot(U,t)}}function U5(e,B){let U=this.cache,t=B.elements;if(t===void 0){if(dt(U,B))return;e.uniformMatrix4fv(this.addr,!1,B),ot(U,B)}else{if(dt(U,t))return;C0.set(t),e.uniformMatrix4fv(this.addr,!1,C0),ot(U,t)}}function t5(e,B){let U=this.cache;U[0]!==B&&(e.uniform1i(this.addr,B),U[0]=B)}function i5(e,B){let U=this.cache;if(B.x!==void 0)(U[0]!==B.x||U[1]!==B.y)&&(e.uniform2i(this.addr,B.x,B.y),U[0]=B.x,U[1]=B.y);else{if(dt(U,B))return;e.uniform2iv(this.addr,B),ot(U,B)}}function e5(e,B){let U=this.cache;if(B.x!==void 0)(U[0]!==B.x||U[1]!==B.y||U[2]!==B.z)&&(e.uniform3i(this.addr,B.x,B.y,B.z),U[0]=B.x,U[1]=B.y,U[2]=B.z);else{if(dt(U,B))return;e.uniform3iv(this.addr,B),ot(U,B)}}function A5(e,B){let U=this.cache;if(B.x!==void 0)(U[0]!==B.x||U[1]!==B.y||U[2]!==B.z||U[3]!==B.w)&&(e.uniform4i(this.addr,B.x,B.y,B.z,B.w),U[0]=B.x,U[1]=B.y,U[2]=B.z,U[3]=B.w);else{if(dt(U,B))return;e.uniform4iv(this.addr,B),ot(U,B)}}function s5(e,B){let U=this.cache;U[0]!==B&&(e.uniform1ui(this.addr,B),U[0]=B)}function n5(e,B){let U=this.cache;if(B.x!==void 0)(U[0]!==B.x||U[1]!==B.y)&&(e.uniform2ui(this.addr,B.x,B.y),U[0]=B.x,U[1]=B.y);else{if(dt(U,B))return;e.uniform2uiv(this.addr,B),ot(U,B)}}function a5(e,B){let U=this.cache;if(B.x!==void 0)(U[0]!==B.x||U[1]!==B.y||U[2]!==B.z)&&(e.uniform3ui(this.addr,B.x,B.y,B.z),U[0]=B.x,U[1]=B.y,U[2]=B.z);else{if(dt(U,B))return;e.uniform3uiv(this.addr,B),ot(U,B)}}function r5(e,B){let U=this.cache;if(B.x!==void 0)(U[0]!==B.x||U[1]!==B.y||U[2]!==B.z||U[3]!==B.w)&&(e.uniform4ui(this.addr,B.x,B.y,B.z,B.w),U[0]=B.x,U[1]=B.y,U[2]=B.z,U[3]=B.w);else{if(dt(U,B))return;e.uniform4uiv(this.addr,B),ot(U,B)}}function $d(e){return e.version===0&&(e.compareFunction=gc,e.needsUpdate=!0),e}function d5(e,B,U){let t=this.cache,i=U.allocateTextureUnit();t[0]!==i&&(e.uniform1i(this.addr,i),t[0]=i);let A;this.type===e.SAMPLER_2D_SHADOW?A=$d(H0):A=T0,U.setTexture2D(B||A,i)}function o5(e,B,U){let t=this.cache,i=U.allocateTextureUnit();t[0]!==i&&(e.uniform1i(this.addr,i),t[0]=i),U.setTexture3D(B||P0,i)}function c5(e,B,U){let t=this.cache,i=U.allocateTextureUnit();t[0]!==i&&(e.uniform1i(this.addr,i),t[0]=i);let A;this.type===e.SAMPLER_CUBE_SHADOW?A=$d(w0):A=Y0,U.setTextureCube(B||A,i)}function h5(e,B,U){let t=this.cache,i=U.allocateTextureUnit();t[0]!==i&&(e.uniform1i(this.addr,i),t[0]=i),U.setTexture2DArray(B||Q0,i)}function p5(e){switch(e){case 5126:return wR;case 35664:return QR;case 35665:return PR;case 35666:return YR;case 35674:return DR;case 35675:return B5;case 35676:return U5;case 5124:case 35670:return t5;case 35667:case 35671:return i5;case 35668:case 35672:return e5;case 35669:case 35673:return A5;case 5125:return s5;case 36294:return n5;case 36295:return a5;case 36296:return r5;case 35678:case 36198:case 36298:case 36306:case 35682:return d5;case 35679:case 36299:case 36307:return o5;case 35680:case 36300:case 36308:case 36293:return c5;case 36289:case 36303:case 36311:case 36292:return h5}}function Z5(e,B){e.uniform1fv(this.addr,B)}function m5(e,B){let U=ls(B,this.size,2);e.uniform2fv(this.addr,U)}function k5(e,B){let U=ls(B,this.size,3);e.uniform3fv(this.addr,U)}function l5(e,B){let U=ls(B,this.size,4);e.uniform4fv(this.addr,U)}function x5(e,B){let U=ls(B,this.size,4);e.uniformMatrix2fv(this.addr,!1,U)}function I5(e,B){let U=ls(B,this.size,9);e.uniformMatrix3fv(this.addr,!1,U)}function u5(e,B){let U=ls(B,this.size,16);e.uniformMatrix4fv(this.addr,!1,U)}function R5(e,B){e.uniform1iv(this.addr,B)}function M5(e,B){e.uniform2iv(this.addr,B)}function $5(e,B){e.uniform3iv(this.addr,B)}function q5(e,B){e.uniform4iv(this.addr,B)}function K5(e,B){e.uniform1uiv(this.addr,B)}function g5(e,B){e.uniform2uiv(this.addr,B)}function C5(e,B){e.uniform3uiv(this.addr,B)}function S5(e,B){e.uniform4uiv(this.addr,B)}function J5(e,B,U){let t=this.cache,i=B.length,A=Md(U,i);dt(t,A)||(e.uniform1iv(this.addr,A),ot(t,A));let s;this.type===e.SAMPLER_2D_SHADOW?s=$d(H0):s=T0;for(let n=0;n!==i;++n)U.setTexture2D(B[n]||s,A[n])}function N5(e,B,U){let t=this.cache,i=B.length,A=Md(U,i);dt(t,A)||(e.uniform1iv(this.addr,A),ot(t,A));for(let s=0;s!==i;++s)U.setTexture3D(B[s]||P0,A[s])}function j5(e,B,U){let t=this.cache,i=B.length,A=Md(U,i);dt(t,A)||(e.uniform1iv(this.addr,A),ot(t,A));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=$d(w0):s=Y0;for(let n=0;n!==i;++n)U.setTextureCube(B[n]||s,A[n])}function G5(e,B,U){let t=this.cache,i=B.length,A=Md(U,i);dt(t,A)||(e.uniform1iv(this.addr,A),ot(t,A));for(let s=0;s!==i;++s)U.setTexture2DArray(B[s]||Q0,A[s])}function z5(e){switch(e){case 5126:return Z5;case 35664:return m5;case 35665:return k5;case 35666:return l5;case 35674:return x5;case 35675:return I5;case 35676:return u5;case 5124:case 35670:return R5;case 35667:case 35671:return M5;case 35668:case 35672:return $5;case 35669:case 35673:return q5;case 5125:return K5;case 36294:return g5;case 36295:return C5;case 36296:return S5;case 35678:case 36198:case 36298:case 36306:case 35682:return J5;case 35679:case 36299:case 36307:return N5;case 35680:case 36300:case 36308:case 36293:return j5;case 36289:case 36303:case 36311:case 36292:return G5}}var Wc=class{constructor(B,U,t){this.id=B,this.addr=t,this.cache=[],this.type=U.type,this.setValue=p5(U.type)}},Ec=class{constructor(B,U,t){this.id=B,this.addr=t,this.cache=[],this.type=U.type,this.size=U.size,this.setValue=z5(U.type)}},Xc=class{constructor(B){this.id=B,this.seq=[],this.map={}}setValue(B,U,t){let i=this.seq;for(let A=0,s=i.length;A!==s;++A){let n=i[A];n.setValue(B,U[n.id],t)}}},yc=/(\w+)(\])?(\[|\.)?/g;function N0(e,B){e.seq.push(B),e.map[B.id]=B}function f5(e,B,U){let t=e.name,i=t.length;for(yc.lastIndex=0;;){let A=yc.exec(t),s=yc.lastIndex,n=A[1],a=A[2]==="]",r=A[3];if(a&&(n=n|0),r===void 0||r==="["&&s+2===i){N0(U,r===void 0?new Wc(n,e,B):new Ec(n,e,B));break}else{let o=U.map[n];o===void 0&&(o=new Xc(n),N0(U,o)),U=o}}}var ms=class{constructor(B,U){this.seq=[],this.map={};let t=B.getProgramParameter(U,B.ACTIVE_UNIFORMS);for(let s=0;s<t;++s){let n=B.getActiveUniform(U,s),a=B.getUniformLocation(U,n.name);f5(n,a,this)}let i=[],A=[];for(let s of this.seq)s.type===B.SAMPLER_2D_SHADOW||s.type===B.SAMPLER_CUBE_SHADOW||s.type===B.SAMPLER_2D_ARRAY_SHADOW?i.push(s):A.push(s);i.length>0&&(this.seq=i.concat(A))}setValue(B,U,t,i){let A=this.map[U];A!==void 0&&A.setValue(B,t,i)}setOptional(B,U,t){let i=U[t];i!==void 0&&this.setValue(B,t,i)}static upload(B,U,t,i){for(let A=0,s=U.length;A!==s;++A){let n=U[A],a=t[n.id];a.needsUpdate!==!1&&n.setValue(B,a.value,i)}}static seqWithValue(B,U){let t=[];for(let i=0,A=B.length;i!==A;++i){let s=B[i];s.id in U&&t.push(s)}return t}};function j0(e,B,U){let t=e.createShader(B);return e.shaderSource(t,U),e.compileShader(t),t}var O5=37297,y5=0;function b5(e,B){let U=e.split(`
`),t=[],i=Math.max(B-6,0),A=Math.min(B+6,U.length);for(let s=i;s<A;s++){let n=s+1;t.push(`${n===B?">":" "} ${n}: ${U[s]}`)}return t.join(`
`)}var G0=new cU;function W5(e){$U._getMatrix(G0,$U.workingColorSpace,e);let B=`mat3( ${G0.elements.map(U=>U.toFixed(4))} )`;switch($U.getTransfer(e)){case en:return[B,"LinearTransferOETF"];case OU:return[B,"sRGBTransferOETF"];default:return sU("WebGLProgram: Unsupported color space: ",e),[B,"LinearTransferOETF"]}}function z0(e,B,U){let t=e.getShaderParameter(B,e.COMPILE_STATUS),A=(e.getShaderInfoLog(B)||"").trim();if(t&&A==="")return"";let s=/ERROR: 0:(\d+)/.exec(A);if(s){let n=parseInt(s[1]);return U.toUpperCase()+`

`+A+`

`+b5(e.getShaderSource(B),n)}else return A}function E5(e,B){let U=W5(B);return[`vec4 ${e}( vec4 value ) {`,`	return ${U[1]}( vec4( ${U[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X5={[oc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[pc]:"ACESFilmic",[mc]:"AgX",[kc]:"Neutral",[Zc]:"Custom"};function _5(e,B){let U=X5[B];return U===void 0?(sU("WebGLProgram: Unsupported toneMapping:",B),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+U+"ToneMapping( color ); }"}var ud=new _;function F5(){$U.getLuminanceCoefficients(ud);let e=ud.x.toFixed(4),B=ud.y.toFixed(4),U=ud.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${B}, ${U} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V5(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vn).join(`
`)}function L5(e){let B=[];for(let U in e){let t=e[U];t!==!1&&B.push("#define "+U+" "+t)}return B.join(`
`)}function v5(e,B){let U={},t=e.getProgramParameter(B,e.ACTIVE_ATTRIBUTES);for(let i=0;i<t;i++){let A=e.getActiveAttrib(B,i),s=A.name,n=1;A.type===e.FLOAT_MAT2&&(n=2),A.type===e.FLOAT_MAT3&&(n=3),A.type===e.FLOAT_MAT4&&(n=4),U[s]={type:A.type,location:e.getAttribLocation(B,s),locationSize:n}}return U}function Vn(e){return e!==""}function f0(e,B){let U=B.numSpotLightShadows+B.numSpotLightMaps-B.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,B.numSunLights).replace(/NUM_DIR_LIGHTS/g,B.numDirLights).replace(/NUM_SPOT_LIGHTS/g,B.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,B.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,U).replace(/NUM_RECT_AREA_LIGHTS/g,B.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,B.numPointLights).replace(/NUM_HEMI_LIGHTS/g,B.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,B.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,B.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,B.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,B.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,B.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,B.numLightProbeGrids)}function O0(e,B){return e.replace(/NUM_CLIPPING_PLANES/g,B.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,B.numClippingPlanes-B.numClipIntersection)}var T5=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(e){return e.replace(T5,H5)}function H5(e,B){let U=xU[B];if(U===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+B+">");return _c(U)}var w5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y0(e){return e.replace(w5,Q5)}function Q5(e,B,U,t){let i="";for(let A=parseInt(B);A<parseInt(U);A++)i+=t.replace(/\[\s*i\s*\]/g,"[ "+A+" ]").replace(/UNROLLED_LOOP_INDEX/g,A);return i}function b0(e){let B=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?B+=`
#define HIGH_PRECISION`:e.precision==="mediump"?B+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(B+=`
#define LOW_PRECISION`),B}var P5={[pA]:"SHADOWMAP_TYPE_PCF",[cs]:"SHADOWMAP_TYPE_VSM"};function Y5(e){return P5[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D5={[ps]:"ENVMAP_MODE_REFRACTION"};function B1(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":D5[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U1={[dc]:"ENVMAP_BLENDING_MULTIPLY",[P4]:"ENVMAP_BLENDING_MIX",[Y4]:"ENVMAP_BLENDING_ADD"};function t1(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":U1[e.combine]||"ENVMAP_BLENDING_NONE"}function i1(e,B,U,t){let i=e.getContext(),A=U.defines,s=U.vertexShader,n=U.fragmentShader,a=Y5(U),r=U.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=B1(U),o=t1(U),c=V5(U),h=L5(A),p=i.createProgram(),I,Z,k=U.glslVersion?"#version "+U.glslVersion+`
`:"";U.isRawShaderMaterial?(I=["#define SHADER_TYPE "+U.shaderType,"#define SHADER_NAME "+U.shaderName,h].filter(Vn).join(`
`),I.length>0&&(I+=`
`),Z=["#define SHADER_TYPE "+U.shaderType,"#define SHADER_NAME "+U.shaderName,h].filter(Vn).join(`
`),Z.length>0&&(Z+=`
`)):(I=[b0(U),"#define SHADER_TYPE "+U.shaderType,"#define SHADER_NAME "+U.shaderName,h,U.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",U.batching?"#define USE_BATCHING":"",U.batchingColor?"#define USE_BATCHING_COLOR":"",U.instancing?"#define USE_INSTANCING":"",U.instancingColor?"#define USE_INSTANCING_COLOR":"",U.instancingMorph?"#define USE_INSTANCING_MORPH":"",U.useFog&&U.fog?"#define USE_FOG":"",U.useFog&&U.fogExp2?"#define FOG_EXP2":"",U.map?"#define USE_MAP":"",U.envMap?"#define USE_ENVMAP":"",U.envMap?"#define "+d:"",U.lightMap?"#define USE_LIGHTMAP":"",U.aoMap?"#define USE_AOMAP":"",U.bumpMap?"#define USE_BUMPMAP":"",U.normalMap?"#define USE_NORMALMAP":"",U.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",U.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",U.displacementMap?"#define USE_DISPLACEMENTMAP":"",U.emissiveMap?"#define USE_EMISSIVEMAP":"",U.anisotropy?"#define USE_ANISOTROPY":"",U.anisotropyMap?"#define USE_ANISOTROPYMAP":"",U.clearcoatMap?"#define USE_CLEARCOATMAP":"",U.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",U.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",U.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",U.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",U.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",U.specularMap?"#define USE_SPECULARMAP":"",U.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",U.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",U.roughnessMap?"#define USE_ROUGHNESSMAP":"",U.metalnessMap?"#define USE_METALNESSMAP":"",U.alphaMap?"#define USE_ALPHAMAP":"",U.alphaHash?"#define USE_ALPHAHASH":"",U.transmission?"#define USE_TRANSMISSION":"",U.transmissionMap?"#define USE_TRANSMISSIONMAP":"",U.thicknessMap?"#define USE_THICKNESSMAP":"",U.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",U.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",U.mapUv?"#define MAP_UV "+U.mapUv:"",U.alphaMapUv?"#define ALPHAMAP_UV "+U.alphaMapUv:"",U.lightMapUv?"#define LIGHTMAP_UV "+U.lightMapUv:"",U.aoMapUv?"#define AOMAP_UV "+U.aoMapUv:"",U.emissiveMapUv?"#define EMISSIVEMAP_UV "+U.emissiveMapUv:"",U.bumpMapUv?"#define BUMPMAP_UV "+U.bumpMapUv:"",U.normalMapUv?"#define NORMALMAP_UV "+U.normalMapUv:"",U.displacementMapUv?"#define DISPLACEMENTMAP_UV "+U.displacementMapUv:"",U.metalnessMapUv?"#define METALNESSMAP_UV "+U.metalnessMapUv:"",U.roughnessMapUv?"#define ROUGHNESSMAP_UV "+U.roughnessMapUv:"",U.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+U.anisotropyMapUv:"",U.clearcoatMapUv?"#define CLEARCOATMAP_UV "+U.clearcoatMapUv:"",U.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+U.clearcoatNormalMapUv:"",U.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+U.clearcoatRoughnessMapUv:"",U.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+U.diffuseRoughnessMapUv:"",U.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+U.iridescenceMapUv:"",U.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+U.iridescenceThicknessMapUv:"",U.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+U.sheenColorMapUv:"",U.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+U.sheenRoughnessMapUv:"",U.specularMapUv?"#define SPECULARMAP_UV "+U.specularMapUv:"",U.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+U.specularColorMapUv:"",U.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+U.specularIntensityMapUv:"",U.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+U.transmissionMapUv:"",U.thicknessMapUv?"#define THICKNESSMAP_UV "+U.thicknessMapUv:"",U.vertexTangents&&U.flatShading===!1?"#define USE_TANGENT":"",U.vertexNormals?"#define HAS_NORMAL":"",U.vertexColors?"#define USE_COLOR":"",U.vertexAlphas?"#define USE_COLOR_ALPHA":"",U.vertexUv1s?"#define USE_UV1":"",U.vertexUv2s?"#define USE_UV2":"",U.vertexUv3s?"#define USE_UV3":"",U.pointsUvs?"#define USE_POINTS_UV":"",U.flatShading?"#define FLAT_SHADED":"",U.skinning?"#define USE_SKINNING":"",U.morphTargets?"#define USE_MORPHTARGETS":"",U.morphNormals&&U.flatShading===!1?"#define USE_MORPHNORMALS":"",U.morphColors?"#define USE_MORPHCOLORS":"",U.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+U.morphTextureStride:"",U.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+U.morphTargetsCount:"",U.doubleSided?"#define DOUBLE_SIDED":"",U.flipSided?"#define FLIP_SIDED":"",U.shadowMapEnabled?"#define USE_SHADOWMAP":"",U.shadowMapEnabled?"#define "+a:"",U.sizeAttenuation?"#define USE_SIZEATTENUATION":"",U.numLightProbes>0?"#define USE_LIGHT_PROBES":"",U.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",U.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vn).join(`
`),Z=[b0(U),"#define SHADER_TYPE "+U.shaderType,"#define SHADER_NAME "+U.shaderName,h,U.useFog&&U.fog?"#define USE_FOG":"",U.useFog&&U.fogExp2?"#define FOG_EXP2":"",U.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",U.map?"#define USE_MAP":"",U.matcap?"#define USE_MATCAP":"",U.envMap?"#define USE_ENVMAP":"",U.envMap?"#define "+r:"",U.envMap?"#define "+d:"",U.envMap?"#define "+o:"",U.envMapPMREM?"#define ENVMAP_MAX_LOD "+U.envMapMaxLod+".0":"",U.envMapPMREM?"#define ENVMAP_SIZE "+U.envMapSize+".0":"",U.lightMap?"#define USE_LIGHTMAP":"",U.aoMap?"#define USE_AOMAP":"",U.bumpMap?"#define USE_BUMPMAP":"",U.normalMap?"#define USE_NORMALMAP":"",U.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",U.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",U.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",U.emissiveMap?"#define USE_EMISSIVEMAP":"",U.anisotropy?"#define USE_ANISOTROPY":"",U.anisotropyMap?"#define USE_ANISOTROPYMAP":"",U.clearcoat?"#define USE_CLEARCOAT":"",U.clearcoatMap?"#define USE_CLEARCOATMAP":"",U.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",U.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",U.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",U.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",U.dispersion?"#define USE_DISPERSION":"",U.retroreflection?"#define USE_RETROREFLECTION":"",U.iridescence?"#define USE_IRIDESCENCE":"",U.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",U.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",U.specularMap?"#define USE_SPECULARMAP":"",U.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",U.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",U.roughnessMap?"#define USE_ROUGHNESSMAP":"",U.metalnessMap?"#define USE_METALNESSMAP":"",U.alphaMap?"#define USE_ALPHAMAP":"",U.alphaTest?"#define USE_ALPHATEST":"",U.alphaHash?"#define USE_ALPHAHASH":"",U.sheen?"#define USE_SHEEN":"",U.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",U.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",U.transmission?"#define USE_TRANSMISSION":"",U.transmissionMap?"#define USE_TRANSMISSIONMAP":"",U.thicknessMap?"#define USE_THICKNESSMAP":"",U.vertexTangents&&U.flatShading===!1?"#define USE_TANGENT":"",U.vertexColors||U.instancingColor?"#define USE_COLOR":"",U.vertexAlphas||U.batchingColor?"#define USE_COLOR_ALPHA":"",U.vertexUv1s?"#define USE_UV1":"",U.vertexUv2s?"#define USE_UV2":"",U.vertexUv3s?"#define USE_UV3":"",U.pointsUvs?"#define USE_POINTS_UV":"",U.gradientMap?"#define USE_GRADIENTMAP":"",U.flatShading?"#define FLAT_SHADED":"",U.doubleSided?"#define DOUBLE_SIDED":"",U.flipSided?"#define FLIP_SIDED":"",U.shadowMapEnabled?"#define USE_SHADOWMAP":"",U.shadowMapEnabled?"#define "+a:"",U.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",U.numLightProbes>0?"#define USE_LIGHT_PROBES":"",U.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",U.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",U.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",U.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",U.toneMapping!==ki?"#define TONE_MAPPING":"",U.toneMapping!==ki?xU.tonemapping_pars_fragment:"",U.toneMapping!==ki?_5("toneMapping",U.toneMapping):"",U.dithering?"#define DITHERING":"",U.opaque?"#define OPAQUE":"",xU.colorspace_pars_fragment,E5("linearToOutputTexel",U.outputColorSpace),F5(),U.useDepthPacking?"#define DEPTH_PACKING "+U.depthPacking:"",`
`].filter(Vn).join(`
`)),s=_c(s),s=f0(s,U),s=O0(s,U),n=_c(n),n=f0(n,U),n=O0(n,U),s=y0(s),n=y0(n),U.isRawShaderMaterial!==!0&&(k=`#version 300 es
`,I=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,Z=["#define varying in",U.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",U.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Z);let x=k+I+s,R=k+Z+n,l=j0(i,i.VERTEX_SHADER,x),K=j0(i,i.FRAGMENT_SHADER,R);i.attachShader(p,l),i.attachShader(p,K),U.index0AttributeName!==void 0?i.bindAttribLocation(p,0,U.index0AttributeName):U.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function M($){if(e.debug.checkShaderErrors){let C=i.getProgramInfoLog(p)||"",J=i.getShaderInfoLog(l)||"",N=i.getShaderInfoLog(K)||"",g=C.trim(),G=J.trim(),z=N.trim(),f=!0,b=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(f=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(i,p,l,K);else{let y=z0(i,l,"vertex"),W=z0(i,K,"fragment");dU("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+$.name+`
Material Type: `+$.type+`

Program Info Log: `+g+`
`+y+`
`+W)}else g!==""?sU("WebGLProgram: Program Info Log:",g):(G===""||z==="")&&(b=!1);b&&($.diagnostics={runnable:f,programLog:g,vertexShader:{log:G,prefix:I},fragmentShader:{log:z,prefix:Z}})}i.deleteShader(l),i.deleteShader(K),m=new ms(i,p),u=v5(i,p)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let u;this.getAttributes=function(){return u===void 0&&M(this),u};let q=U.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=i.getProgramParameter(p,O5)),q},this.destroy=function(){t.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=U.shaderType,this.name=U.shaderName,this.id=y5++,this.cacheKey=B,this.usedTimes=1,this.program=p,this.vertexShader=l,this.fragmentShader=K,this}var e1=0,Fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(B,U,t){let i=this._getShaderCacheForMaterial(B);return i.has(U)===!1&&(i.add(U),U.usedTimes++),i.has(t)===!1&&(i.add(t),t.usedTimes++),this}remove(B){let U=this.materialCache.get(B);for(let t of U)t.usedTimes--,t.usedTimes===0&&this.shaderCache.delete(t.code);return this.materialCache.delete(B),this}getVertexShaderStage(B){return this._getShaderStage(B.vertexShader)}getFragmentShaderStage(B){return this._getShaderStage(B.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(B){let U=this.materialCache,t=U.get(B);return t===void 0&&(t=new Set,U.set(B,t)),t}_getShaderStage(B){let U=this.shaderCache,t=U.get(B);return t===void 0&&(t=new Vc(B),U.set(B,t)),t}},Vc=class{constructor(B){this.id=e1++,this.code=B,this.usedTimes=0}};function A1(e){return e===We||e===Xn||e===_n}function s1(e,B,U,t,i,A){let s=new ts,n=new Fc,a=new Set,r=[],d=new Map,o=t.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(m){return a.add(m),m===0?"uv":`uv${m}`}function p(m,u,q,$,C,J){let N=$.fog,g=C.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?$.environment:null,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,f=B.get(m.envMap||G,z),b=c[m.type],y=t.precision;m.precision!==null&&(y=t.getMaxPrecision(m.precision),y!==m.precision&&sU("WebGLProgram.getParameters:",m.precision,"not supported, using",y,"instead."));let W=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,v=W!==void 0?W.length:0,BB=0;g.morphAttributes.position!==void 0&&(BB=1),g.morphAttributes.normal!==void 0&&(BB=2),g.morphAttributes.color!==void 0&&(BB=3);let aB,w,Y,eB;if(b){let bB=Hi[b];aB=bB.vertexShader,w=bB.fragmentShader}else{aB=m.vertexShader,w=m.fragmentShader;let bB=n.getVertexShaderStage(m),KU=n.getFragmentShaderStage(m);n.update(m,bB,KU),Y=bB.id,eB=KU.id}let pB=e.getRenderTarget(),dB=e.state.buffers.depth.getReversed(),uB=C.isInstancedMesh===!0,VB=C.isBatchedMesh===!0,RB=!!m.map,FB=!!m.matcap,gB=!!f,E=gB&&f.isPMREMTexture===!0,UB=!!m.aoMap,P=!!m.lightMap,ZB=!!m.bumpMap&&m.wireframe===!1,hB=!!m.normalMap,EB=!!m.displacementMap,OB=!!m.emissiveMap,LB=!!m.metalnessMap,PB=!!m.roughnessMap,eU=m.anisotropy>0,L=m.clearcoat>0,mU=m.diffuseRoughness>0,AU=m.dispersion>0,IU=m.retroreflectivity>0,MB=m.iridescence>0,CU=m.sheen>0,vB=m.transmission>0,UU=eU&&!!m.anisotropyMap,O=L&&!!m.clearcoatMap,j=L&&!!m.clearcoatNormalMap,D=L&&!!m.clearcoatRoughnessMap,kB=mU&&!!m.diffuseRoughnessMap,rB=MB&&!!m.iridescenceMap,CB=MB&&!!m.iridescenceThicknessMap,fB=CU&&!!m.sheenColorMap,AB=CU&&!!m.sheenRoughnessMap,nB=!!m.specularMap,qB=!!m.specularColorMap,V=!!m.specularIntensityMap,sB=vB&&!!m.transmissionMap,iB=vB&&!!m.thicknessMap,KB=!!m.gradientMap,xB=!!m.alphaMap,NB=m.alphaTest>0,QB=!!m.alphaHash,kU=!!m.extensions,lB=ki;m.toneMapped&&(pB===null||pB.isXRRenderTarget===!0)&&(lB=e.toneMapping);let BU=E?f.isCompressedCubeTexture?f.image[0].mipmaps:f.mipmaps:null,hU={shaderID:b,shaderType:m.type,shaderName:m.name,vertexShader:aB,fragmentShader:w,defines:m.defines,customVertexShaderID:Y,customFragmentShaderID:eB,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:y,batching:VB,batchingColor:VB&&C._colorsTexture!==null,instancing:uB,instancingColor:uB&&C.instanceColor!==null,instancingMorph:uB&&C.morphTexture!==null,outputColorSpace:pB===null?e.outputColorSpace:pB.isXRRenderTarget===!0?pB.texture.colorSpace:$U.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:RB,matcap:FB,envMap:gB,envMapMode:gB&&f.mapping,envMapPMREM:E,envMapMaxLod:E?BU.length-1:null,envMapSize:E?BU[0].width:null,aoMap:UB,lightMap:P,bumpMap:ZB,normalMap:hB,displacementMap:EB,emissiveMap:OB,normalMapObjectSpace:hB&&m.normalMapType===t0,normalMapTangentSpace:hB&&m.normalMapType===xd,packedNormalMap:hB&&m.normalMapType===xd&&A1(m.normalMap.format),metalnessMap:LB,roughnessMap:PB,anisotropy:eU,anisotropyMap:UU,clearcoat:L,clearcoatMap:O,clearcoatNormalMap:j,clearcoatRoughnessMap:D,diffuseRoughness:mU,diffuseRoughnessMap:kB,dispersion:AU,retroreflection:IU,iridescence:MB,iridescenceMap:rB,iridescenceThicknessMap:CB,sheen:CU,sheenColorMap:fB,sheenRoughnessMap:AB,specularMap:nB,specularColorMap:qB,specularIntensityMap:V,transmission:vB,transmissionMap:sB,thicknessMap:iB,gradientMap:KB,opaque:m.transparent===!1&&m.blending===hs&&m.alphaToCoverage===!1,alphaMap:xB,alphaTest:NB,alphaHash:QB,combine:m.combine,mapUv:RB&&h(m.map.channel),aoMapUv:UB&&h(m.aoMap.channel),lightMapUv:P&&h(m.lightMap.channel),bumpMapUv:ZB&&h(m.bumpMap.channel),normalMapUv:hB&&h(m.normalMap.channel),displacementMapUv:EB&&h(m.displacementMap.channel),emissiveMapUv:OB&&h(m.emissiveMap.channel),metalnessMapUv:LB&&h(m.metalnessMap.channel),roughnessMapUv:PB&&h(m.roughnessMap.channel),anisotropyMapUv:UU&&h(m.anisotropyMap.channel),clearcoatMapUv:O&&h(m.clearcoatMap.channel),clearcoatNormalMapUv:j&&h(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&h(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:kB&&h(m.diffuseRoughnessMap.channel),iridescenceMapUv:rB&&h(m.iridescenceMap.channel),iridescenceThicknessMapUv:CB&&h(m.iridescenceThicknessMap.channel),sheenColorMapUv:fB&&h(m.sheenColorMap.channel),sheenRoughnessMapUv:AB&&h(m.sheenRoughnessMap.channel),specularMapUv:nB&&h(m.specularMap.channel),specularColorMapUv:qB&&h(m.specularColorMap.channel),specularIntensityMapUv:V&&h(m.specularIntensityMap.channel),transmissionMapUv:sB&&h(m.transmissionMap.channel),thicknessMapUv:iB&&h(m.thicknessMap.channel),alphaMapUv:xB&&h(m.alphaMap.channel),vertexTangents:!!g.attributes.tangent&&(hB||eU),vertexNormals:!!g.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!g.attributes.uv&&(RB||xB),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||g.attributes.normal===void 0&&hB===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:o,reversedDepthBuffer:dB,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:g.attributes.position!==void 0,morphTargets:g.morphAttributes.position!==void 0,morphNormals:g.morphAttributes.normal!==void 0,morphColors:g.morphAttributes.color!==void 0,morphTargetsCount:v,morphTextureStride:BB,numSunLights:u.sun.length,numDirLights:u.directional.length,numPointLights:u.point.length,numSpotLights:u.spot.length,numSpotLightMaps:u.spotLightMap.length,numRectAreaLights:u.rectArea.length,numHemiLights:u.hemi.length,numSunLightShadows:u.sunShadowMap.length,numDirLightShadows:u.directionalShadowMap.length,numPointLightShadows:u.pointShadowMap.length,numSpotLightShadows:u.spotShadowMap.length,numSpotLightShadowsWithMaps:u.numSpotLightShadowsWithMaps,numLightProbes:u.numLightProbes,numLightProbeGrids:J.filter(bB=>bB.texture!==null).length,numClippingPlanes:A.numPlanes,numClipIntersection:A.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&q.length>0,shadowMapType:e.shadowMap.type,toneMapping:lB,decodeVideoTexture:RB&&m.map.isVideoTexture===!0&&$U.getTransfer(m.map.colorSpace)===OU,decodeVideoTextureEmissive:OB&&m.emissiveMap.isVideoTexture===!0&&$U.getTransfer(m.emissiveMap.colorSpace)===OU,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===aU,flipSided:m.side===YU,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:kU&&m.extensions.clipCullDistance===!0&&U.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kU&&m.extensions.multiDraw===!0||VB)&&U.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:U.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return hU.vertexUv1s=a.has(1),hU.vertexUv2s=a.has(2),hU.vertexUv3s=a.has(3),a.clear(),hU}function I(m){let u=[];if(m.shaderID?u.push(m.shaderID):(u.push(m.customVertexShaderID),u.push(m.customFragmentShaderID)),m.defines!==void 0)for(let q in m.defines)u.push(q),u.push(m.defines[q]);return m.isRawShaderMaterial===!1&&(Z(u,m),k(u,m),u.push(e.outputColorSpace)),u.push(m.customProgramCacheKey),u.join()}function Z(m,u){m.push(u.precision),m.push(u.outputColorSpace),m.push(u.envMapMode),m.push(u.envMapPMREM),m.push(u.envMapMaxLod),m.push(u.envMapSize),m.push(u.mapUv),m.push(u.alphaMapUv),m.push(u.lightMapUv),m.push(u.aoMapUv),m.push(u.bumpMapUv),m.push(u.normalMapUv),m.push(u.displacementMapUv),m.push(u.emissiveMapUv),m.push(u.metalnessMapUv),m.push(u.roughnessMapUv),m.push(u.anisotropyMapUv),m.push(u.clearcoatMapUv),m.push(u.clearcoatNormalMapUv),m.push(u.clearcoatRoughnessMapUv),m.push(u.diffuseRoughnessMapUv),m.push(u.iridescenceMapUv),m.push(u.iridescenceThicknessMapUv),m.push(u.sheenColorMapUv),m.push(u.sheenRoughnessMapUv),m.push(u.specularMapUv),m.push(u.specularColorMapUv),m.push(u.specularIntensityMapUv),m.push(u.transmissionMapUv),m.push(u.thicknessMapUv),m.push(u.combine),m.push(u.fogExp2),m.push(u.sizeAttenuation),m.push(u.morphTargetsCount),m.push(u.numSunLights),m.push(u.numDirLights),m.push(u.numPointLights),m.push(u.numSpotLights),m.push(u.numSpotLightMaps),m.push(u.numHemiLights),m.push(u.numRectAreaLights),m.push(u.numSunLightShadows),m.push(u.numDirLightShadows),m.push(u.numPointLightShadows),m.push(u.numSpotLightShadows),m.push(u.numSpotLightShadowsWithMaps),m.push(u.numLightProbes),m.push(u.numLightProbeGrids),m.push(u.shadowMapType),m.push(u.toneMapping),m.push(u.numClippingPlanes),m.push(u.numClipIntersection),m.push(u.depthPacking)}function k(m,u){s.disableAll(),u.instancing&&s.enable(0),u.instancingColor&&s.enable(1),u.instancingMorph&&s.enable(2),u.matcap&&s.enable(3),u.envMap&&s.enable(4),u.normalMapObjectSpace&&s.enable(5),u.normalMapTangentSpace&&s.enable(6),u.clearcoat&&s.enable(7),u.iridescence&&s.enable(8),u.alphaTest&&s.enable(9),u.vertexColors&&s.enable(10),u.vertexAlphas&&s.enable(11),u.vertexUv1s&&s.enable(12),u.vertexUv2s&&s.enable(13),u.vertexUv3s&&s.enable(14),u.vertexTangents&&s.enable(15),u.anisotropy&&s.enable(16),u.alphaHash&&s.enable(17),u.batching&&s.enable(18),u.dispersion&&s.enable(19),u.retroreflection&&s.enable(24),u.diffuseRoughness&&s.enable(25),u.batchingColor&&s.enable(20),u.gradientMap&&s.enable(21),u.packedNormalMap&&s.enable(22),u.vertexNormals&&s.enable(23),m.push(s.mask),s.disableAll(),u.fog&&s.enable(0),u.useFog&&s.enable(1),u.flatShading&&s.enable(2),u.logarithmicDepthBuffer&&s.enable(3),u.reversedDepthBuffer&&s.enable(4),u.skinning&&s.enable(5),u.morphTargets&&s.enable(6),u.morphNormals&&s.enable(7),u.morphColors&&s.enable(8),u.premultipliedAlpha&&s.enable(9),u.shadowMapEnabled&&s.enable(10),u.doubleSided&&s.enable(11),u.flipSided&&s.enable(12),u.useDepthPacking&&s.enable(13),u.dithering&&s.enable(14),u.transmission&&s.enable(15),u.sheen&&s.enable(16),u.opaque&&s.enable(17),u.pointsUvs&&s.enable(18),u.decodeVideoTexture&&s.enable(19),u.decodeVideoTextureEmissive&&s.enable(20),u.alphaToCoverage&&s.enable(21),u.numLightProbeGrids>0&&s.enable(22),u.hasPositionAttribute&&s.enable(23),m.push(s.mask)}function x(m){let u=c[m.type],q;if(u){let $=Hi[u];q=x0.clone($.uniforms)}else q=m.uniforms;return q}function R(m,u){let q=d.get(u);return q!==void 0?++q.usedTimes:(q=new i1(e,u,m,i),r.push(q),d.set(u,q)),q}function l(m){if(--m.usedTimes===0){let u=r.indexOf(m);r[u]=r[r.length-1],r.pop(),d.delete(m.cacheKey),m.destroy()}}function K(m){n.remove(m)}function M(){n.dispose()}return{getParameters:p,getProgramCacheKey:I,getUniforms:x,acquireProgram:R,releaseProgram:l,releaseShaderCache:K,programs:r,dispose:M}}function n1(){let e=new WeakMap;function B(s){return e.has(s)}function U(s){let n=e.get(s);return n===void 0&&(n={},e.set(s,n)),n}function t(s){e.delete(s)}function i(s,n,a){e.get(s)[n]=a}function A(){e=new WeakMap}return{has:B,get:U,remove:t,update:i,dispose:A}}function a1(e,B){return e.groupOrder!==B.groupOrder?e.groupOrder-B.groupOrder:e.renderOrder!==B.renderOrder?e.renderOrder-B.renderOrder:e.material.id!==B.material.id?e.material.id-B.material.id:e.materialVariant!==B.materialVariant?e.materialVariant-B.materialVariant:e.z!==B.z?e.z-B.z:e.id-B.id}function W0(e,B){return e.groupOrder!==B.groupOrder?e.groupOrder-B.groupOrder:e.renderOrder!==B.renderOrder?e.renderOrder-B.renderOrder:e.z!==B.z?B.z-e.z:e.id-B.id}function E0(){let e=[],B=0,U=[],t=[],i=[];function A(){B=0,U.length=0,t.length=0,i.length=0}function s(c){let h=0;return c.isInstancedMesh&&(h+=2),c.isSkinnedMesh&&(h+=1),h}function n(c,h,p,I,Z,k){let x=e[B];return x===void 0?(x={id:c.id,object:c,geometry:h,material:p,materialVariant:s(c),groupOrder:I,renderOrder:c.renderOrder,z:Z,group:k},e[B]=x):(x.id=c.id,x.object=c,x.geometry=h,x.material=p,x.materialVariant=s(c),x.groupOrder=I,x.renderOrder=c.renderOrder,x.z=Z,x.group=k),B++,x}function a(c,h,p,I,Z,k,x){x.reversedDepth===!0&&(Z=-Z);let R=n(c,h,p,I,Z,k);p.transmission>0?t.push(R):p.transparent===!0?i.push(R):U.push(R)}function r(c,h,p,I,Z,k){let x=n(c,h,p,I,Z,k);p.transmission>0?t.unshift(x):p.transparent===!0?i.unshift(x):U.unshift(x)}function d(c,h){U.length>1&&U.sort(c||a1),t.length>1&&t.sort(h||W0),i.length>1&&i.sort(h||W0)}function o(){for(let c=B,h=e.length;c<h;c++){let p=e[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:U,transmissive:t,transparent:i,init:A,push:a,unshift:r,finish:o,sort:d}}function r1(){let e=new WeakMap;function B(t,i){let A=e.get(t),s;return A===void 0?(s=new E0,e.set(t,[s])):i>=A.length?(s=new E0,A.push(s)):s=A[i],s}function U(){e=new WeakMap}return{get:B,dispose:U}}function d1(){let e={};return{get:function(B){if(e[B.id]!==void 0)return e[B.id];let U;switch(B.type){case"SunLight":case"DirectionalLight":U={direction:new _,color:new TB};break;case"SpotLight":U={position:new _,direction:new _,color:new TB,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":U={position:new _,color:new TB,distance:0,decay:0};break;case"HemisphereLight":U={direction:new _,skyColor:new TB,groundColor:new TB};break;case"RectAreaLight":U={color:new TB,position:new _,halfWidth:new _,halfHeight:new _};break}return e[B.id]=U,U}}}function o1(){let e={};return{get:function(B){if(e[B.id]!==void 0)return e[B.id];let U;switch(B.type){case"SunLight":case"DirectionalLight":U={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mB};break;case"SpotLight":U={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mB};break;case"PointLight":U={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mB,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[B.id]=U,U}}}var c1=0;function h1(e,B){return(B.castShadow?2:0)-(e.castShadow?2:0)+(B.map?1:0)-(e.map?1:0)}function p1(e){let B=new d1,U=o1(),t={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let r=0;r<9;r++)t.probe.push(new _);let i=new _,A=new nU,s=new nU;function n(r){let d=0,o=0,c=0;for(let J=0;J<9;J++)t.probe[J].set(0,0,0);let h=0,p=0,I=0,Z=0,k=0,x=0,R=0,l=0,K=0,M=0,m=0,u=0,q=0,$=0;r.sort(h1);for(let J=0,N=r.length;J<N;J++){let g=r[J],G=g.color,z=g.intensity,f=g.distance,b=null;if(g.shadow&&g.shadow.map&&(g.shadow.map.texture.format===We?b=g.shadow.map.texture:b=g.shadow.map.depthTexture||g.shadow.map.texture),g.isAmbientLight)d+=G.r*z,o+=G.g*z,c+=G.b*z;else if(g.isLightProbe){for(let y=0;y<9;y++)t.probe[y].addScaledVector(g.sh.coefficients[y],z);$++}else if(g.isSunLight){let y=B.get(g);if(y.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){let W=g.shadow,v=U.get(g);v.shadowIntensity=W.intensity,v.shadowBias=W.bias,v.shadowNormalBias=W.normalBias,v.shadowRadius=W.radius,v.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),t.sunShadow[p]=v,t.sunShadowMap[p]=b;let BB=W.getViewportCount();for(let aB=0;aB<BB;aB++)t.sunShadowMatrix[I+aB]=W.getMatrix(aB),t.sunShadowCascade[I+aB]=W._cascadeData[aB];I+=BB,p++}t.sun[h]=y,h++}else if(g.isDirectionalLight){let y=B.get(g);if(y.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){let W=g.shadow,v=U.get(g);v.shadowIntensity=W.intensity,v.shadowBias=W.bias,v.shadowNormalBias=W.normalBias,v.shadowRadius=W.radius,v.shadowMapSize=W.mapSize,t.directionalShadow[Z]=v,t.directionalShadowMap[Z]=b,t.directionalShadowMatrix[Z]=g.shadow.matrix,K++}t.directional[Z]=y,Z++}else if(g.isSpotLight){let y=B.get(g);y.position.setFromMatrixPosition(g.matrixWorld),y.color.copy(G).multiplyScalar(z),y.distance=f,y.coneCos=Math.cos(g.angle),y.penumbraCos=Math.cos(g.angle*(1-g.penumbra)),y.decay=g.decay,t.spot[x]=y;let W=g.shadow;if(g.map&&(t.spotLightMap[u]=g.map,u++,W.updateMatrices(g),g.castShadow&&q++),t.spotLightMatrix[x]=W.matrix,g.castShadow){let v=U.get(g);v.shadowIntensity=W.intensity,v.shadowBias=W.bias,v.shadowNormalBias=W.normalBias,v.shadowRadius=W.radius,v.shadowMapSize=W.mapSize,t.spotShadow[x]=v,t.spotShadowMap[x]=b,m++}x++}else if(g.isRectAreaLight){let y=B.get(g);y.color.copy(G).multiplyScalar(z),y.halfWidth.set(g.width*.5,0,0),y.halfHeight.set(0,g.height*.5,0),t.rectArea[R]=y,R++}else if(g.isPointLight){let y=B.get(g);if(y.color.copy(g.color).multiplyScalar(g.intensity),y.distance=g.distance,y.decay=g.decay,g.castShadow){let W=g.shadow,v=U.get(g);v.shadowIntensity=W.intensity,v.shadowBias=W.bias,v.shadowNormalBias=W.normalBias,v.shadowRadius=W.radius,v.shadowMapSize=W.mapSize,v.shadowCameraNear=W.camera.near,v.shadowCameraFar=W.camera.far,t.pointShadow[k]=v,t.pointShadowMap[k]=b,t.pointShadowMatrix[k]=g.shadow.matrix,M++}t.point[k]=y,k++}else if(g.isHemisphereLight){let y=B.get(g);y.skyColor.copy(g.color).multiplyScalar(z),y.groundColor.copy(g.groundColor).multiplyScalar(z),t.hemi[l]=y,l++}}R>0&&(e.has("OES_texture_float_linear")===!0?(t.rectAreaLTC1=WB.LTC_FLOAT_1,t.rectAreaLTC2=WB.LTC_FLOAT_2):(t.rectAreaLTC1=WB.LTC_HALF_1,t.rectAreaLTC2=WB.LTC_HALF_2)),t.ambient[0]=d,t.ambient[1]=o,t.ambient[2]=c;let C=t.hash;(C.sunLength!==h||C.directionalLength!==Z||C.pointLength!==k||C.spotLength!==x||C.rectAreaLength!==R||C.hemiLength!==l||C.numSunShadows!==p||C.numDirectionalShadows!==K||C.numPointShadows!==M||C.numSpotShadows!==m||C.numSpotMaps!==u||C.numLightProbes!==$)&&(t.sun.length=h,t.directional.length=Z,t.spot.length=x,t.rectArea.length=R,t.point.length=k,t.hemi.length=l,t.sunShadow.length=p,t.sunShadowMap.length=p,t.sunShadowMatrix.length=I,t.sunShadowCascade.length=I,t.directionalShadow.length=K,t.directionalShadowMap.length=K,t.directionalShadowMatrix.length=K,t.pointShadow.length=M,t.pointShadowMap.length=M,t.pointShadowMatrix.length=M,t.spotShadow.length=m,t.spotShadowMap.length=m,t.spotLightMatrix.length=m+u-q,t.spotLightMap.length=u,t.numSpotLightShadowsWithMaps=q,t.numLightProbes=$,C.sunLength=h,C.directionalLength=Z,C.pointLength=k,C.spotLength=x,C.rectAreaLength=R,C.hemiLength=l,C.numSunShadows=p,C.numDirectionalShadows=K,C.numPointShadows=M,C.numSpotShadows=m,C.numSpotMaps=u,C.numLightProbes=$,t.version=c1++)}function a(r,d){let o=0,c=0,h=0,p=0,I=0,Z=0,k=d.matrixWorldInverse;for(let x=0,R=r.length;x<R;x++){let l=r[x];if(l.isSunLight){let K=t.sun[o];K.direction.setFromMatrixPosition(l.matrixWorld),K.direction.transformDirection(k),o++}else if(l.isDirectionalLight){let K=t.directional[c];K.direction.setFromMatrixPosition(l.matrixWorld),i.setFromMatrixPosition(l.target.matrixWorld),K.direction.sub(i),K.direction.transformDirection(k),c++}else if(l.isSpotLight){let K=t.spot[p];K.position.setFromMatrixPosition(l.matrixWorld),K.position.applyMatrix4(k),K.direction.setFromMatrixPosition(l.matrixWorld),i.setFromMatrixPosition(l.target.matrixWorld),K.direction.sub(i),K.direction.transformDirection(k),p++}else if(l.isRectAreaLight){let K=t.rectArea[I];K.position.setFromMatrixPosition(l.matrixWorld),K.position.applyMatrix4(k),s.identity(),A.copy(l.matrixWorld),A.premultiply(k),s.extractRotation(A),K.halfWidth.set(l.width*.5,0,0),K.halfHeight.set(0,l.height*.5,0),K.halfWidth.applyMatrix4(s),K.halfHeight.applyMatrix4(s),I++}else if(l.isPointLight){let K=t.point[h];K.position.setFromMatrixPosition(l.matrixWorld),K.position.applyMatrix4(k),h++}else if(l.isHemisphereLight){let K=t.hemi[Z];K.direction.setFromMatrixPosition(l.matrixWorld),K.direction.transformDirection(k),Z++}}}return{setup:n,setupView:a,state:t}}function X0(e){let B=new p1(e),U=[],t=[],i=[];function A(o){d.camera=o,U.length=0,t.length=0,i.length=0}function s(o){o.isLightProbeGrid?i.push(o):U.push(o)}function n(o){t.push(o)}function a(){B.setup(U),i.sort((o,c)=>o.priority-c.priority||o.id-c.id)}function r(o){B.setupView(U,o)}let d={lightsArray:U,shadowsArray:t,lightProbeGridArray:i,camera:null,lights:B,transmissionRenderTarget:{},textureUnits:0};return{init:A,state:d,setupLights:a,setupLightsView:r,pushLight:s,pushShadow:n}}function Z1(e){let B=new WeakMap;function U(i,A=0){let s=B.get(i),n;return s===void 0?(n=new X0(e),B.set(i,[n])):A>=s.length?(n=new X0(e),s.push(n)):n=s[A],n}function t(){B=new WeakMap}return{get:U,dispose:t}}var m1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k1=`uniform sampler2D shadow_pass;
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
}`,l1=[new _(1,0,0),new _(-1,0,0),new _(0,1,0),new _(0,-1,0),new _(0,0,1),new _(0,0,-1)],x1=[new _(0,-1,0),new _(0,-1,0),new _(0,0,1),new _(0,0,-1),new _(0,-1,0),new _(0,-1,0)],_0=new nU,Fn=new _,bc=new _;function I1(e,B,U){let t=new Ge,i=new mB,A=new mB,s=new GU,n=new mr,a=new kr,r={},d=U.maxTextureSize,o={[be]:YU,[YU]:be,[aU]:aU},c=new gU({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mB},radius:{value:4}},vertexShader:m1,fragmentShader:k1}),h=c.clone();h.defines.HORIZONTAL_PASS=1;let p=new rU;p.setAttribute("position",new oU(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new cB(p,c),Z=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pA;let k=this.type;this.render=function(M,m,u){if(Z.enabled===!1||Z.autoUpdate===!1&&Z.needsUpdate===!1||M.length===0)return;this.type===z4&&(sU("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pA);let q=e.getRenderTarget(),$=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),J=e.state;J.setBlending(ZA),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let N=k!==this.type;N&&m.traverse(function(g){g.material&&(Array.isArray(g.material)?g.material.forEach(G=>G.needsUpdate=!0):g.material.needsUpdate=!0)});for(let g=0,G=M.length;g<G;g++){let z=M[g],f=z.shadow;if(f===void 0){sU("WebGLShadowMap:",z,"has no shadow.");continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let b=f.getFrameExtents();i.multiply(b),A.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(A.x=Math.floor(d/b.x),i.x=A.x*b.x,f.mapSize.x=A.x),i.y>d&&(A.y=Math.floor(d/b.y),i.y=A.y*b.y,f.mapSize.y=A.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||N===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===cs){if(z.isPointLight){sU("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}f.map=new Ut(i.x,i.y,{format:We,type:Jt,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),f.map.texture.name=z.name+".shadowMap",f.map.depthTexture=new Ni(i.x,i.y,ri),f.map.depthTexture.name=z.name+".shadowMapDepth",f.map.depthTexture.format=oe,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=mt,f.map.depthTexture.magFilter=mt}else z.isPointLight?(f.map=new Ln(i.x),f.map.depthTexture=new hn(i.x,ai)):(f.map=new Ut(i.x,i.y),f.map.depthTexture=new Ni(i.x,i.y,ai)),f.map.depthTexture.name=z.name+".shadowMap",f.map.depthTexture.format=oe,this.type===pA?(f.map.depthTexture.compareFunction=y?Kc:qc,f.map.depthTexture.minFilter=Mt,f.map.depthTexture.magFilter=Mt):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=mt,f.map.depthTexture.magFilter=mt);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let W=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();z.isPointLight!==!0&&f.updateMatrices(z,u);let v=(f.camera.layers.mask&4294967294)!==0?f.camera.layers:u.layers;for(let BB=0;BB<W;BB++){let aB=f.getCamera(BB);if(z.isPointLight){let w=f.camera,Y=f.matrix,eB=z.distance||w.far;eB!==w.far&&(w.far=eB,w.updateProjectionMatrix()),Fn.setFromMatrixPosition(z.matrixWorld),w.position.copy(Fn),bc.copy(w.position),bc.add(l1[BB]),w.up.copy(x1[BB]),w.lookAt(bc),w.updateMatrixWorld(),Y.makeTranslation(-Fn.x,-Fn.y,-Fn.z),_0.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),f._frustum.setFromProjectionMatrix(_0,w.coordinateSystem,w.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,BB),e.clear();else{BB===0&&(e.setRenderTarget(f.map),e.clear());let w=f.getViewport(BB);s.set(A.x*w.x,A.y*w.y,A.x*w.z,A.y*w.w),J.viewport(s)}t=f.getFrustum(BB),l(m,u,aB,z,v,this.type)}f.isPointLightShadow!==!0&&this.type===cs&&x(f,u),f.needsUpdate=!1}k=this.type,Z.needsUpdate=!1,e.setRenderTarget(q,$,C)};function x(M,m){let u=B.update(I);c.defines.VSM_SAMPLES!==M.blurSamples&&(c.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,c.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ut(i.x,i.y,{format:We,type:Jt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),c.uniforms.shadow_pass.value=M.map.depthTexture,c.uniforms.resolution.value.set(M.map.width,M.map.height),c.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(m,null,u,c,I,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(m,null,u,h,I,null)}function R(M,m,u,q){let $=null,C=u.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)$=C;else if($=u.isPointLight===!0?a:n,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let J=$.uuid,N=m.uuid,g=r[J];g===void 0&&(g={},r[J]=g);let G=g[N];G===void 0&&(G=$.clone(),g[N]=G,m.addEventListener("dispose",K)),$=G}if($.visible=m.visible,$.wireframe=m.wireframe,q===cs?$.side=m.shadowSide!==null?m.shadowSide:m.side:$.side=m.shadowSide!==null?m.shadowSide:o[m.side],$.alphaMap=m.alphaMap,$.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,$.map=m.map,$.clipShadows=m.clipShadows,$.clippingPlanes=m.clippingPlanes,$.clipIntersection=m.clipIntersection,$.displacementMap=m.displacementMap,$.displacementScale=m.displacementScale,$.displacementBias=m.displacementBias,$.wireframeLinewidth=m.wireframeLinewidth,$.linewidth=m.linewidth,u.isPointLight===!0&&$.isMeshDistanceMaterial===!0){let J=e.properties.get($);J.light=u}return $}function l(M,m,u,q,$,C){if(M.visible===!1)return;if(M.layers.test($)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===cs)&&(!M.frustumCulled||M.intersectsFrustum(t))){M.modelViewMatrix.multiplyMatrices(u.matrixWorldInverse,M.matrixWorld);let g=B.update(M),G=M.material;if(Array.isArray(G)){let z=g.groups;for(let f=0,b=z.length;f<b;f++){let y=z[f],W=G[y.materialIndex];if(W&&W.visible){let v=R(M,W,q,C);M.onBeforeShadow(e,M,m,u,g,v,y),e.renderBufferDirect(u,null,g,v,M,y),M.onAfterShadow(e,M,m,u,g,v,y)}}}else if(G.visible){let z=R(M,G,q,C);M.onBeforeShadow(e,M,m,u,g,z,null),e.renderBufferDirect(u,null,g,z,M,null),M.onAfterShadow(e,M,m,u,g,z,null)}}let N=M.children;for(let g=0,G=N.length;g<G;g++)l(N[g],m,u,q,$,C)}function K(M){M.target.removeEventListener("dispose",K);for(let u in r){let q=r[u],$=M.target.uuid;$ in q&&(q[$].dispose(),delete q[$])}}}function u1(e,B){function U(){let V=!1,sB=new GU,iB=null,KB=new GU(0,0,0,0);return{setMask:function(xB){iB!==xB&&!V&&(e.colorMask(xB,xB,xB,xB),iB=xB)},setLocked:function(xB){V=xB},setClear:function(xB,NB,QB,kU,lB){lB===!0&&(xB*=kU,NB*=kU,QB*=kU),sB.set(xB,NB,QB,kU),KB.equals(sB)===!1&&(e.clearColor(xB,NB,QB,kU),KB.copy(sB))},reset:function(){V=!1,iB=null,KB.set(-1,0,0,0)}}}function t(){let V=!1,sB=!1,iB=null,KB=null,xB=null;return{setReversed:function(NB){if(sB!==NB){let QB=B.get("EXT_clip_control");NB?QB.clipControlEXT(QB.LOWER_LEFT_EXT,QB.ZERO_TO_ONE_EXT):QB.clipControlEXT(QB.LOWER_LEFT_EXT,QB.NEGATIVE_ONE_TO_ONE_EXT),sB=NB;let kU=xB;xB=null,this.setClear(kU)}},getReversed:function(){return sB},setTest:function(NB){NB?dB(e.DEPTH_TEST):uB(e.DEPTH_TEST)},setMask:function(NB){iB!==NB&&!V&&(e.depthMask(NB),iB=NB)},setFunc:function(NB){if(sB&&(NB=c0[NB]),KB!==NB){switch(NB){case Pa:e.depthFunc(e.NEVER);break;case Ya:e.depthFunc(e.ALWAYS);break;case Da:e.depthFunc(e.LESS);break;case QA:e.depthFunc(e.LEQUAL);break;case Br:e.depthFunc(e.EQUAL);break;case Ur:e.depthFunc(e.GEQUAL);break;case tr:e.depthFunc(e.GREATER);break;case ir:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}KB=NB}},setLocked:function(NB){V=NB},setClear:function(NB){xB!==NB&&(xB=NB,sB&&(NB=1-NB),e.clearDepth(NB))},reset:function(){V=!1,iB=null,KB=null,xB=null,sB=!1}}}function i(){let V=!1,sB=null,iB=null,KB=null,xB=null,NB=null,QB=null,kU=null,lB=null;return{setTest:function(BU){V||(BU?dB(e.STENCIL_TEST):uB(e.STENCIL_TEST))},setMask:function(BU){sB!==BU&&!V&&(e.stencilMask(BU),sB=BU)},setFunc:function(BU,hU,bB){(iB!==BU||KB!==hU||xB!==bB)&&(e.stencilFunc(BU,hU,bB),iB=BU,KB=hU,xB=bB)},setOp:function(BU,hU,bB){(NB!==BU||QB!==hU||kU!==bB)&&(e.stencilOp(BU,hU,bB),NB=BU,QB=hU,kU=bB)},setLocked:function(BU){V=BU},setClear:function(BU){lB!==BU&&(e.clearStencil(BU),lB=BU)},reset:function(){V=!1,sB=null,iB=null,KB=null,xB=null,NB=null,QB=null,kU=null,lB=null}}}let A=new U,s=new t,n=new i,a={},r=new WeakMap,d={},o={},c={},h=new WeakMap,p=[],I=null,Z=!1,k=null,x=null,R=null,l=null,K=null,M=null,m=null,u=new TB(0,0,0),q=0,$=!1,C=null,J=null,N=null,g=null,G=null,z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),f=!1,b=0,y=e.getParameter(e.VERSION);y.indexOf("WebGL")!==-1?(b=parseFloat(/^WebGL (\d)/.exec(y)[1]),f=b>=1):y.indexOf("OpenGL ES")!==-1&&(b=parseFloat(/^OpenGL ES (\d)/.exec(y)[1]),f=b>=2);let W=null,v={},BB=e.getParameter(e.SCISSOR_BOX),aB=e.getParameter(e.VIEWPORT),w=new GU().fromArray(BB),Y=new GU().fromArray(aB);function eB(V,sB,iB,KB){let xB=new Uint8Array(4),NB=e.createTexture();e.bindTexture(V,NB),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(V,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let QB=0;QB<iB;QB++)V===e.TEXTURE_3D||V===e.TEXTURE_2D_ARRAY?e.texImage3D(sB,0,e.RGBA,1,1,KB,0,e.RGBA,e.UNSIGNED_BYTE,xB):e.texImage2D(sB+QB,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xB);return NB}let pB={};pB[e.TEXTURE_2D]=eB(e.TEXTURE_2D,e.TEXTURE_2D,1),pB[e.TEXTURE_CUBE_MAP]=eB(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),pB[e.TEXTURE_2D_ARRAY]=eB(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),pB[e.TEXTURE_3D]=eB(e.TEXTURE_3D,e.TEXTURE_3D,1,1),A.setClear(0,0,0,1),s.setClear(1),n.setClear(0),dB(e.DEPTH_TEST),s.setFunc(QA),ZB(!1),hB(sc),dB(e.CULL_FACE),UB(ZA);function dB(V){d[V]!==!0&&(e.enable(V),d[V]=!0)}function uB(V){d[V]!==!1&&(e.disable(V),d[V]=!1)}function VB(V,sB){return c[V]!==sB?(e.bindFramebuffer(V,sB),c[V]=sB,V===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=sB),V===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=sB),!0):!1}function RB(V,sB){let iB=p,KB=!1;if(V){iB=h.get(sB),iB===void 0&&(iB=[],h.set(sB,iB));let xB=V.textures;if(iB.length!==xB.length||iB[0]!==e.COLOR_ATTACHMENT0){for(let NB=0,QB=xB.length;NB<QB;NB++)iB[NB]=e.COLOR_ATTACHMENT0+NB;iB.length=xB.length,KB=!0}}else iB[0]!==e.BACK&&(iB[0]=e.BACK,KB=!0);KB&&e.drawBuffers(iB)}function FB(V){return I!==V?(e.useProgram(V),I=V,!0):!1}let gB={[mA]:e.FUNC_ADD,[f4]:e.FUNC_SUBTRACT,[O4]:e.FUNC_REVERSE_SUBTRACT};gB[y4]=e.MIN,gB[b4]=e.MAX;let E={[W4]:e.ZERO,[jr]:e.ONE,[E4]:e.SRC_COLOR,[rc]:e.SRC_ALPHA,[v4]:e.SRC_ALPHA_SATURATE,[V4]:e.DST_COLOR,[_4]:e.DST_ALPHA,[X4]:e.ONE_MINUS_SRC_COLOR,[fn]:e.ONE_MINUS_SRC_ALPHA,[L4]:e.ONE_MINUS_DST_COLOR,[F4]:e.ONE_MINUS_DST_ALPHA,[T4]:e.CONSTANT_COLOR,[H4]:e.ONE_MINUS_CONSTANT_COLOR,[w4]:e.CONSTANT_ALPHA,[Q4]:e.ONE_MINUS_CONSTANT_ALPHA};function UB(V,sB,iB,KB,xB,NB,QB,kU,lB,BU){if(V===ZA){Z===!0&&(uB(e.BLEND),Z=!1);return}if(Z===!1&&(dB(e.BLEND),Z=!0),V!==Nr){if(V!==k||BU!==$){if((x!==mA||K!==mA)&&(e.blendEquation(e.FUNC_ADD),x=mA,K=mA),BU)switch(V){case hs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case zn:e.blendFunc(e.ONE,e.ONE);break;case nc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ac:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:dU("WebGLState: Invalid blending: ",V);break}else switch(V){case hs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case zn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case nc:dU("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:dU("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dU("WebGLState: Invalid blending: ",V);break}R=null,l=null,M=null,m=null,u.set(0,0,0),q=0,k=V,$=BU}return}xB=xB||sB,NB=NB||iB,QB=QB||KB,(sB!==x||xB!==K)&&(e.blendEquationSeparate(gB[sB],gB[xB]),x=sB,K=xB),(iB!==R||KB!==l||NB!==M||QB!==m)&&(e.blendFuncSeparate(E[iB],E[KB],E[NB],E[QB]),R=iB,l=KB,M=NB,m=QB),(kU.equals(u)===!1||lB!==q)&&(e.blendColor(kU.r,kU.g,kU.b,lB),u.copy(kU),q=lB),k=V,$=!1}function P(V,sB){V.side===aU?uB(e.CULL_FACE):dB(e.CULL_FACE);let iB=V.side===YU;sB&&(iB=!iB),ZB(iB),V.blending===hs&&V.transparent===!1?UB(ZA):UB(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),s.setFunc(V.depthFunc),s.setTest(V.depthTest),s.setMask(V.depthWrite),A.setMask(V.colorWrite);let KB=V.stencilWrite;n.setTest(KB),KB&&(n.setMask(V.stencilWriteMask),n.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),n.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),OB(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?dB(e.SAMPLE_ALPHA_TO_COVERAGE):uB(e.SAMPLE_ALPHA_TO_COVERAGE)}function ZB(V){C!==V&&(V?e.frontFace(e.CW):e.frontFace(e.CCW),C=V)}function hB(V){V!==j4?(dB(e.CULL_FACE),V!==J&&(V===sc?e.cullFace(e.BACK):V===G4?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):uB(e.CULL_FACE),J=V}function EB(V){V!==N&&(f&&e.lineWidth(V),N=V)}function OB(V,sB,iB){V?(dB(e.POLYGON_OFFSET_FILL),(g!==sB||G!==iB)&&(g=sB,G=iB,s.getReversed()&&(sB=-sB,iB=-iB),e.polygonOffset(sB,iB))):uB(e.POLYGON_OFFSET_FILL)}function LB(V){V?dB(e.SCISSOR_TEST):uB(e.SCISSOR_TEST)}function PB(V){V===void 0&&(V=e.TEXTURE0+z-1),W!==V&&(e.activeTexture(V),W=V)}function eU(V,sB,iB){iB===void 0&&(W===null?iB=e.TEXTURE0+z-1:iB=W);let KB=v[iB];KB===void 0&&(KB={type:void 0,texture:void 0},v[iB]=KB),(KB.type!==V||KB.texture!==sB)&&(W!==iB&&(e.activeTexture(iB),W=iB),e.bindTexture(V,sB||pB[V]),KB.type=V,KB.texture=sB)}function L(){let V=v[W];V!==void 0&&V.type!==void 0&&(e.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function mU(){try{e.compressedTexImage2D(...arguments)}catch(V){dU("WebGLState:",V)}}function AU(){try{e.compressedTexImage3D(...arguments)}catch(V){dU("WebGLState:",V)}}function IU(){try{e.texSubImage2D(...arguments)}catch(V){dU("WebGLState:",V)}}function MB(){try{e.texSubImage3D(...arguments)}catch(V){dU("WebGLState:",V)}}function CU(){try{e.compressedTexSubImage2D(...arguments)}catch(V){dU("WebGLState:",V)}}function vB(){try{e.compressedTexSubImage3D(...arguments)}catch(V){dU("WebGLState:",V)}}function UU(){try{e.texStorage2D(...arguments)}catch(V){dU("WebGLState:",V)}}function O(){try{e.texStorage3D(...arguments)}catch(V){dU("WebGLState:",V)}}function j(){try{e.texImage2D(...arguments)}catch(V){dU("WebGLState:",V)}}function D(){try{e.texImage3D(...arguments)}catch(V){dU("WebGLState:",V)}}function kB(V){return o[V]!==void 0?o[V]:e.getParameter(V)}function rB(V,sB){o[V]!==sB&&(e.pixelStorei(V,sB),o[V]=sB)}function CB(V){w.equals(V)===!1&&(e.scissor(V.x,V.y,V.z,V.w),w.copy(V))}function fB(V){Y.equals(V)===!1&&(e.viewport(V.x,V.y,V.z,V.w),Y.copy(V))}function AB(V,sB){let iB=r.get(sB);iB===void 0&&(iB=new WeakMap,r.set(sB,iB));let KB=iB.get(V);KB===void 0&&(KB=e.getUniformBlockIndex(sB,V.name),e.uniformBlockBinding(sB,KB,KB),iB.set(V,KB))}function nB(V,sB,iB){let xB=r.get(sB).get(V);a[xB]!==iB&&(e.bindBufferBase(e.UNIFORM_BUFFER,xB,iB),a[xB]=iB)}function qB(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},o={},W=null,v={},c={},a={},h=new WeakMap,p=[],I=null,Z=!1,k=null,x=null,R=null,l=null,K=null,M=null,m=null,u=new TB(0,0,0),q=0,$=!1,C=null,J=null,N=null,g=null,G=null,w.set(0,0,e.canvas.width,e.canvas.height),Y.set(0,0,e.canvas.width,e.canvas.height),A.reset(),s.reset(),n.reset()}return{buffers:{color:A,depth:s,stencil:n},enable:dB,disable:uB,bindFramebuffer:VB,drawBuffers:RB,useProgram:FB,setBlending:UB,setMaterial:P,setFlipSided:ZB,setCullFace:hB,setLineWidth:EB,setPolygonOffset:OB,setScissorTest:LB,activeTexture:PB,bindTexture:eU,unbindTexture:L,compressedTexImage2D:mU,compressedTexImage3D:AU,texImage2D:j,texImage3D:D,pixelStorei:rB,getParameter:kB,updateUBOMapping:AB,uniformBlockBinding:nB,texStorage2D:UU,texStorage3D:O,texSubImage2D:IU,texSubImage3D:MB,compressedTexSubImage2D:CU,compressedTexSubImage3D:vB,scissor:CB,viewport:fB,reset:qB}}function R1(e,B,U,t,i,A,s){let n=B.has("WEBGL_multisampled_render_to_texture")?B.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),r=new mB,d=new WeakMap,o=new Set,c,h=new WeakMap,p=new Set,I=new FinalizationRegistry(O=>p.delete(O)),Z=!1;try{Z=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function k(O,j){return Z?new OffscreenCanvas(O,j):DA("canvas")}function x(O,j,D){let kB=1,rB=UU(O);if((rB.width>D||rB.height>D)&&(kB=D/Math.max(rB.width,rB.height)),kB<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let CB=Math.floor(kB*rB.width),fB=Math.floor(kB*rB.height);c===void 0&&(c=k(CB,fB));let AB=j?k(CB,fB):c;return AB.width=CB,AB.height=fB,AB.getContext("2d").drawImage(O,0,0,CB,fB),sU("WebGLRenderer: Texture has been resized from ("+rB.width+"x"+rB.height+") to ("+CB+"x"+fB+")."),AB}else return"data"in O&&sU("WebGLRenderer: Image in DataTexture is too big ("+rB.width+"x"+rB.height+")."),O;return O}function R(O){return O.generateMipmaps}function l(O){e.generateMipmap(O)}function K(O){return O.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?e.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(O,j,D,kB,rB,CB=!1){if(O!==null){if(e[O]!==void 0)return e[O];sU("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let fB;kB&&(fB=B.get("EXT_texture_norm16"),fB||sU("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let AB=j;if(j===e.RED&&(D===e.FLOAT&&(AB=e.R32F),D===e.HALF_FLOAT&&(AB=e.R16F),D===e.UNSIGNED_BYTE&&(AB=e.R8),D===e.UNSIGNED_SHORT&&fB&&(AB=fB.R16_EXT),D===e.SHORT&&fB&&(AB=fB.R16_SNORM_EXT)),j===e.RED_INTEGER&&(D===e.UNSIGNED_BYTE&&(AB=e.R8UI),D===e.UNSIGNED_SHORT&&(AB=e.R16UI),D===e.UNSIGNED_INT&&(AB=e.R32UI),D===e.BYTE&&(AB=e.R8I),D===e.SHORT&&(AB=e.R16I),D===e.INT&&(AB=e.R32I)),j===e.RG&&(D===e.FLOAT&&(AB=e.RG32F),D===e.HALF_FLOAT&&(AB=e.RG16F),D===e.UNSIGNED_BYTE&&(AB=e.RG8),D===e.UNSIGNED_SHORT&&fB&&(AB=fB.RG16_EXT),D===e.SHORT&&fB&&(AB=fB.RG16_SNORM_EXT)),j===e.RG_INTEGER&&(D===e.UNSIGNED_BYTE&&(AB=e.RG8UI),D===e.UNSIGNED_SHORT&&(AB=e.RG16UI),D===e.UNSIGNED_INT&&(AB=e.RG32UI),D===e.BYTE&&(AB=e.RG8I),D===e.SHORT&&(AB=e.RG16I),D===e.INT&&(AB=e.RG32I)),j===e.RGB_INTEGER&&(D===e.UNSIGNED_BYTE&&(AB=e.RGB8UI),D===e.UNSIGNED_SHORT&&(AB=e.RGB16UI),D===e.UNSIGNED_INT&&(AB=e.RGB32UI),D===e.BYTE&&(AB=e.RGB8I),D===e.SHORT&&(AB=e.RGB16I),D===e.INT&&(AB=e.RGB32I)),j===e.RGBA_INTEGER&&(D===e.UNSIGNED_BYTE&&(AB=e.RGBA8UI),D===e.UNSIGNED_SHORT&&(AB=e.RGBA16UI),D===e.UNSIGNED_INT&&(AB=e.RGBA32UI),D===e.BYTE&&(AB=e.RGBA8I),D===e.SHORT&&(AB=e.RGBA16I),D===e.INT&&(AB=e.RGBA32I)),j===e.RGB&&(D===e.UNSIGNED_SHORT&&fB&&(AB=fB.RGB16_EXT),D===e.SHORT&&fB&&(AB=fB.RGB16_SNORM_EXT),D===e.UNSIGNED_INT_5_9_9_9_REV&&(AB=e.RGB9_E5),D===e.UNSIGNED_INT_10F_11F_11F_REV&&(AB=e.R11F_G11F_B10F)),j===e.RGBA){let nB=CB?en:$U.getTransfer(rB);D===e.FLOAT&&(AB=e.RGBA32F),D===e.HALF_FLOAT&&(AB=e.RGBA16F),D===e.UNSIGNED_BYTE&&(AB=nB===OU?e.SRGB8_ALPHA8:e.RGBA8),D===e.UNSIGNED_SHORT&&fB&&(AB=fB.RGBA16_EXT),D===e.SHORT&&fB&&(AB=fB.RGBA16_SNORM_EXT),D===e.UNSIGNED_SHORT_4_4_4_4&&(AB=e.RGBA4),D===e.UNSIGNED_SHORT_5_5_5_1&&(AB=e.RGB5_A1)}return(AB===e.R16F||AB===e.R32F||AB===e.RG16F||AB===e.RG32F||AB===e.RGBA16F||AB===e.RGBA32F)&&B.get("EXT_color_buffer_float"),AB}function m(O,j){let D;return O?j===null||j===ai||j===lA?D=e.DEPTH24_STENCIL8:j===ri?D=e.DEPTH32F_STENCIL8:j===Zs&&(D=e.DEPTH24_STENCIL8,sU("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):j===null||j===ai||j===lA?D=e.DEPTH_COMPONENT24:j===ri?D=e.DEPTH_COMPONENT32F:j===Zs&&(D=e.DEPTH_COMPONENT16),D}function u(O,j){return R(O)===!0||O.isFramebufferTexture&&O.minFilter!==mt&&O.minFilter!==Mt?Math.log2(Math.max(j.width,j.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?j.mipmaps.length:1}function q(O){let j=new WeakRef(O);t.get(O).__ref=j,p.add(j),I.register(O,j,j)}function $(O){let j=t.get(O).__ref;j!==void 0&&(p.delete(j),I.unregister(j))}function C(O){N(O.target)}function J(O){g(O.target)}function N(O){O.removeEventListener("dispose",C),$(O),z(O),O.isVideoTexture&&d.delete(O),O.isHTMLTexture&&o.delete(O)}function g(O){O.removeEventListener("dispose",J),$(O),b(O)}function G(){for(let O of p){let j=O.deref();j!==void 0&&(j.isRenderTarget===!0?g(j):N(j))}p.clear(),o.clear()}function z(O){let j=t.get(O);if(j.__webglInit===void 0)return;let D=O.source,kB=h.get(D);if(kB){let rB=kB[j.__cacheKey];rB.usedTimes--,rB.usedTimes===0&&f(O),Object.keys(kB).length===0&&h.delete(D)}t.remove(O)}function f(O){let j=t.get(O);e.deleteTexture(j.__webglTexture);let D=O.source,kB=h.get(D);delete kB[j.__cacheKey],s.memory.textures--}function b(O){let j=t.get(O);j.__depthDisposeCallback&&j.__depthDisposeCallback();let D=O.depthTexture;if(D&&D.renderTarget===O&&N(D),O.isWebGLCubeRenderTarget)for(let rB=0;rB<6;rB++){if(Array.isArray(j.__webglFramebuffer[rB]))for(let CB=0;CB<j.__webglFramebuffer[rB].length;CB++)e.deleteFramebuffer(j.__webglFramebuffer[rB][CB]);else e.deleteFramebuffer(j.__webglFramebuffer[rB]);j.__webglDepthbuffer&&e.deleteRenderbuffer(j.__webglDepthbuffer[rB])}else{if(Array.isArray(j.__webglFramebuffer))for(let rB=0;rB<j.__webglFramebuffer.length;rB++)e.deleteFramebuffer(j.__webglFramebuffer[rB]);else e.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&e.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&e.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let rB=0;rB<j.__webglColorRenderbuffer.length;rB++)j.__webglColorRenderbuffer[rB]&&e.deleteRenderbuffer(j.__webglColorRenderbuffer[rB]);j.__webglDepthRenderbuffer&&e.deleteRenderbuffer(j.__webglDepthRenderbuffer)}let kB=O.textures;for(let rB=0,CB=kB.length;rB<CB;rB++){let fB=t.get(kB[rB]);fB.__webglTexture&&(e.deleteTexture(fB.__webglTexture),s.memory.textures--),t.remove(kB[rB])}t.remove(O)}let y=0;function W(){y=0}function v(){return y}function BB(O){y=O}function aB(){let O=y;return O>=i.maxTextures&&sU("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+i.maxTextures),y+=1,O}function w(O){let j=[];return j.push(O.wrapS),j.push(O.wrapT),j.push(O.wrapR||0),j.push(O.magFilter),j.push(O.minFilter),j.push(O.anisotropy),j.push(O.internalFormat),j.push(O.format),j.push(O.type),j.push(O.generateMipmaps),j.push(O.mipmapsAutoUpdate),j.push(O.premultiplyAlpha),j.push(O.flipY),j.push(O.unpackAlignment),j.push(O.colorSpace),j.join()}function Y(O,j){let D=t.get(O);if(O.isVideoTexture&&CU(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&D.__version!==O.version){let kB=O.image;if(kB===null)sU("WebGLRenderer: Texture marked for update but no image data found.");else if(kB.complete===!1)sU("WebGLRenderer: Texture marked for update but image is incomplete");else{P(D,O,j);return}}else O.isExternalTexture&&(D.__webglTexture=O.sourceTexture?O.sourceTexture:null);U.bindTexture(e.TEXTURE_2D,D.__webglTexture,e.TEXTURE0+j)}function eB(O,j){let D=t.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&D.__version!==O.version){P(D,O,j);return}else O.isExternalTexture&&(D.__webglTexture=O.sourceTexture?O.sourceTexture:null);U.bindTexture(e.TEXTURE_2D_ARRAY,D.__webglTexture,e.TEXTURE0+j)}function pB(O,j){let D=t.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&D.__version!==O.version){P(D,O,j);return}U.bindTexture(e.TEXTURE_3D,D.__webglTexture,e.TEXTURE0+j)}function dB(O,j){let D=t.get(O);if(O.version>0&&D.__version!==O.version){ZB(D,O,j);return}U.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+j)}let uB={[PA]:e.REPEAT,[Li]:e.CLAMP_TO_EDGE,[er]:e.MIRRORED_REPEAT},VB={[mt]:e.NEAREST,[B0]:e.NEAREST_MIPMAP_NEAREST,[On]:e.NEAREST_MIPMAP_LINEAR,[Mt]:e.LINEAR,[fr]:e.LINEAR_MIPMAP_NEAREST,[zi]:e.LINEAR_MIPMAP_LINEAR},RB={[e0]:e.NEVER,[gc]:e.ALWAYS,[A0]:e.LESS,[qc]:e.LEQUAL,[s0]:e.EQUAL,[Kc]:e.GEQUAL,[n0]:e.GREATER,[a0]:e.NOTEQUAL};function FB(O,j){if(j.type===ri&&B.has("OES_texture_float_linear")===!1&&(j.magFilter===Mt||j.magFilter===fr||j.magFilter===On||j.magFilter===zi||j.minFilter===Mt||j.minFilter===fr||j.minFilter===On||j.minFilter===zi)&&sU("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(O,e.TEXTURE_WRAP_S,uB[j.wrapS]),e.texParameteri(O,e.TEXTURE_WRAP_T,uB[j.wrapT]),(O===e.TEXTURE_3D||O===e.TEXTURE_2D_ARRAY)&&e.texParameteri(O,e.TEXTURE_WRAP_R,uB[j.wrapR]),e.texParameteri(O,e.TEXTURE_MAG_FILTER,VB[j.magFilter]),e.texParameteri(O,e.TEXTURE_MIN_FILTER,VB[j.minFilter]),j.compareFunction&&(e.texParameteri(O,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(O,e.TEXTURE_COMPARE_FUNC,RB[j.compareFunction])),B.has("EXT_texture_filter_anisotropic")===!0){if(j.magFilter===mt||j.minFilter!==On&&j.minFilter!==zi||j.type===ri&&B.has("OES_texture_float_linear")===!1)return;if(j.anisotropy>1||t.get(j).__currentAnisotropy){let D=B.get("EXT_texture_filter_anisotropic");e.texParameterf(O,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(j.anisotropy,i.getMaxAnisotropy())),t.get(j).__currentAnisotropy=j.anisotropy}}}function gB(O,j){let D=!1;O.__webglInit===void 0&&(O.__webglInit=!0,j.addEventListener("dispose",C),q(j));let kB=j.source,rB=h.get(kB);rB===void 0&&(rB={},h.set(kB,rB));let CB=w(j);if(CB!==O.__cacheKey){rB[CB]===void 0&&(rB[CB]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,D=!0),rB[CB].usedTimes++;let fB=rB[O.__cacheKey];fB!==void 0&&(rB[O.__cacheKey].usedTimes--,fB.usedTimes===0&&f(j)),O.__cacheKey=CB,O.__webglTexture=rB[CB].texture}return D}function E(O,j,D){return Math.floor(Math.floor(O/D)/j)}function UB(O,j,D,kB){let CB=O.updateRanges;if(CB.length===0)U.texSubImage2D(e.TEXTURE_2D,0,0,0,j.width,j.height,D,kB,j.data);else{CB.sort((V,sB)=>V.start-sB.start);let fB=0;for(let V=1;V<CB.length;V++){let sB=CB[fB],iB=CB[V],KB=sB.start+sB.count,xB=E(iB.start,j.width,4),NB=E(sB.start,j.width,4);iB.start<=KB+1&&xB===NB&&E(iB.start+iB.count-1,j.width,4)===xB?sB.count=Math.max(sB.count,iB.start+iB.count-sB.start):(++fB,CB[fB]=iB)}CB.length=fB+1;let AB=U.getParameter(e.UNPACK_ROW_LENGTH),nB=U.getParameter(e.UNPACK_SKIP_PIXELS),qB=U.getParameter(e.UNPACK_SKIP_ROWS);U.pixelStorei(e.UNPACK_ROW_LENGTH,j.width);for(let V=0,sB=CB.length;V<sB;V++){let iB=CB[V],KB=Math.floor(iB.start/4),xB=Math.ceil(iB.count/4),NB=KB%j.width,QB=Math.floor(KB/j.width),kU=xB,lB=1;U.pixelStorei(e.UNPACK_SKIP_PIXELS,NB),U.pixelStorei(e.UNPACK_SKIP_ROWS,QB),U.texSubImage2D(e.TEXTURE_2D,0,NB,QB,kU,lB,D,kB,j.data)}O.clearUpdateRanges(),U.pixelStorei(e.UNPACK_ROW_LENGTH,AB),U.pixelStorei(e.UNPACK_SKIP_PIXELS,nB),U.pixelStorei(e.UNPACK_SKIP_ROWS,qB)}}function P(O,j,D){let kB=e.TEXTURE_2D;(j.isDataArrayTexture||j.isCompressedArrayTexture)&&(kB=e.TEXTURE_2D_ARRAY),j.isData3DTexture&&(kB=e.TEXTURE_3D);let rB=gB(O,j),CB=j.source;U.bindTexture(kB,O.__webglTexture,e.TEXTURE0+D);let fB=t.get(CB);if(CB.version!==fB.__version||rB===!0){if(U.activeTexture(e.TEXTURE0+D),(typeof ImageBitmap<"u"&&j.image instanceof ImageBitmap)===!1){let lB=$U.getPrimaries($U.workingColorSpace),BU=j.colorSpace===Ze?null:$U.getPrimaries(j.colorSpace),hU=j.colorSpace===Ze||lB===BU?e.NONE:e.BROWSER_DEFAULT_WEBGL;U.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,j.flipY),U.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),U.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,hU)}U.pixelStorei(e.UNPACK_ALIGNMENT,j.unpackAlignment);let nB=x(j.image,!1,i.maxTextureSize);nB=vB(j,nB);let qB=A.convert(j.format,j.colorSpace),V=A.convert(j.type),sB=M(j.internalFormat,qB,V,j.normalized,j.colorSpace,j.isVideoTexture);FB(kB,j);let iB,KB=j.mipmaps,xB=j.isVideoTexture!==!0,NB=fB.__version===void 0||rB===!0,QB=CB.dataReady,kU=u(j,nB);if(j.isDepthTexture)sB=m(j.format===pe,j.type),NB&&(xB?U.texStorage2D(e.TEXTURE_2D,1,sB,nB.width,nB.height):U.texImage2D(e.TEXTURE_2D,0,sB,nB.width,nB.height,0,qB,V,null));else if(j.isDataTexture)if(KB.length>0){xB&&NB&&U.texStorage2D(e.TEXTURE_2D,kU,sB,KB[0].width,KB[0].height);for(let lB=0,BU=KB.length;lB<BU;lB++)iB=KB[lB],xB?QB&&U.texSubImage2D(e.TEXTURE_2D,lB,0,0,iB.width,iB.height,qB,V,iB.data):U.texImage2D(e.TEXTURE_2D,lB,sB,iB.width,iB.height,0,qB,V,iB.data);j.generateMipmaps=!1}else xB?(NB&&U.texStorage2D(e.TEXTURE_2D,kU,sB,nB.width,nB.height),QB&&UB(j,nB,qB,V)):U.texImage2D(e.TEXTURE_2D,0,sB,nB.width,nB.height,0,qB,V,nB.data);else if(j.isCompressedTexture)if(j.isCompressedArrayTexture){xB&&NB&&U.texStorage3D(e.TEXTURE_2D_ARRAY,kU,sB,KB[0].width,KB[0].height,nB.depth);for(let lB=0,BU=KB.length;lB<BU;lB++)if(iB=KB[lB],j.format!==li)if(qB!==null)if(xB){if(QB)if(j.layerUpdates.size>0){let hU=Oc(iB.width,iB.height,j.format,j.type);for(let bB of j.layerUpdates){let KU=iB.data.subarray(bB*hU/iB.data.BYTES_PER_ELEMENT,(bB+1)*hU/iB.data.BYTES_PER_ELEMENT);U.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,lB,0,0,bB,iB.width,iB.height,1,qB,KU)}}else U.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,lB,0,0,0,iB.width,iB.height,nB.depth,qB,iB.data)}else U.compressedTexImage3D(e.TEXTURE_2D_ARRAY,lB,sB,iB.width,iB.height,nB.depth,0,iB.data,0,0);else sU("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xB?QB&&U.texSubImage3D(e.TEXTURE_2D_ARRAY,lB,0,0,0,iB.width,iB.height,nB.depth,qB,V,iB.data):U.texImage3D(e.TEXTURE_2D_ARRAY,lB,sB,iB.width,iB.height,nB.depth,0,qB,V,iB.data);j.layerUpdates.size>0&&j.clearLayerUpdates()}else{xB&&NB&&U.texStorage2D(e.TEXTURE_2D,kU,sB,KB[0].width,KB[0].height);for(let lB=0,BU=KB.length;lB<BU;lB++)iB=KB[lB],j.format!==li?qB!==null?xB?QB&&U.compressedTexSubImage2D(e.TEXTURE_2D,lB,0,0,iB.width,iB.height,qB,iB.data):U.compressedTexImage2D(e.TEXTURE_2D,lB,sB,iB.width,iB.height,0,iB.data):sU("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xB?QB&&U.texSubImage2D(e.TEXTURE_2D,lB,0,0,iB.width,iB.height,qB,V,iB.data):U.texImage2D(e.TEXTURE_2D,lB,sB,iB.width,iB.height,0,qB,V,iB.data)}else if(j.isDataArrayTexture)if(xB){if(NB&&U.texStorage3D(e.TEXTURE_2D_ARRAY,kU,sB,nB.width,nB.height,nB.depth),QB)if(j.layerUpdates.size>0){let lB=Oc(nB.width,nB.height,j.format,j.type);for(let BU of j.layerUpdates){let hU=nB.data.subarray(BU*lB/nB.data.BYTES_PER_ELEMENT,(BU+1)*lB/nB.data.BYTES_PER_ELEMENT);U.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,BU,nB.width,nB.height,1,qB,V,hU)}j.clearLayerUpdates()}else U.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,nB.width,nB.height,nB.depth,qB,V,nB.data)}else U.texImage3D(e.TEXTURE_2D_ARRAY,0,sB,nB.width,nB.height,nB.depth,0,qB,V,nB.data);else if(j.isData3DTexture)xB?(NB&&U.texStorage3D(e.TEXTURE_3D,kU,sB,nB.width,nB.height,nB.depth),QB&&U.texSubImage3D(e.TEXTURE_3D,0,0,0,0,nB.width,nB.height,nB.depth,qB,V,nB.data)):U.texImage3D(e.TEXTURE_3D,0,sB,nB.width,nB.height,nB.depth,0,qB,V,nB.data);else if(j.isFramebufferTexture){if(NB)if(xB)U.texStorage2D(e.TEXTURE_2D,kU,sB,nB.width,nB.height);else{let lB=nB.width,BU=nB.height;for(let hU=0;hU<kU;hU++)U.texImage2D(e.TEXTURE_2D,hU,sB,lB,BU,0,qB,V,null),lB>>=1,BU>>=1}}else if(j.isHTMLTexture){if("texElementImage2D"in e){let lB=e.canvas;if(lB.hasAttribute("layoutsubtree")||lB.setAttribute("layoutsubtree","true"),nB.parentNode!==lB){lB.appendChild(nB),o.add(j),lB.onpaint=BU=>{let hU=BU.changedElements;for(let bB of o)hU.includes(bB.image)&&(bB.needsUpdate=!0)},lB.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,nB);else{let hU=e.RGBA,bB=e.RGBA,KU=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,hU,bB,KU,nB)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(KB.length>0){if(xB&&NB){let lB=UU(KB[0]);U.texStorage2D(e.TEXTURE_2D,kU,sB,lB.width,lB.height)}for(let lB=0,BU=KB.length;lB<BU;lB++)iB=KB[lB],xB?QB&&U.texSubImage2D(e.TEXTURE_2D,lB,0,0,qB,V,iB):U.texImage2D(e.TEXTURE_2D,lB,sB,qB,V,iB);j.generateMipmaps=!1}else if(xB){if(NB){let lB=UU(nB);U.texStorage2D(e.TEXTURE_2D,kU,sB,lB.width,lB.height)}QB&&U.texSubImage2D(e.TEXTURE_2D,0,0,0,qB,V,nB)}else U.texImage2D(e.TEXTURE_2D,0,sB,qB,V,nB);R(j)&&j.mipmapsAutoUpdate===!0&&l(kB),fB.__version=CB.version,j.onUpdate&&j.onUpdate(j)}O.__version=j.version}function ZB(O,j,D){if(j.image.length!==6)return;let kB=gB(O,j),rB=j.source;U.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+D);let CB=t.get(rB);if(rB.version!==CB.__version||kB===!0){U.activeTexture(e.TEXTURE0+D);let fB=$U.getPrimaries($U.workingColorSpace),AB=j.colorSpace===Ze?null:$U.getPrimaries(j.colorSpace),nB=j.colorSpace===Ze||fB===AB?e.NONE:e.BROWSER_DEFAULT_WEBGL;U.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,j.flipY),U.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),U.pixelStorei(e.UNPACK_ALIGNMENT,j.unpackAlignment),U.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,nB);let qB=j.isCompressedTexture||j.image[0].isCompressedTexture,V=j.image[0]&&j.image[0].isDataTexture,sB=[];for(let bB=0;bB<6;bB++)!qB&&!V?sB[bB]=x(j.image[bB],!0,i.maxCubemapSize):sB[bB]=V?j.image[bB].image:j.image[bB],sB[bB]=vB(j,sB[bB]);let iB=sB[0],KB=A.convert(j.format,j.colorSpace),xB=A.convert(j.type),NB=M(j.internalFormat,KB,xB,j.normalized,j.colorSpace),QB=j.isVideoTexture!==!0,kU=CB.__version===void 0||kB===!0,lB=rB.dataReady,BU=u(j,iB);FB(e.TEXTURE_CUBE_MAP,j);let hU;if(j.isDepthTexture){if(NB=m(j.format===pe,j.type),kU)if(QB)U.texStorage2D(e.TEXTURE_CUBE_MAP,1,NB,iB.width,iB.height);else for(let bB=0;bB<6;bB++)U.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+bB,0,NB,iB.width,iB.height,0,KB,xB,null)}else if(qB){QB&&kU&&U.texStorage2D(e.TEXTURE_CUBE_MAP,BU,NB,iB.width,iB.height);for(let bB=0;bB<6;bB++){hU=sB[bB].mipmaps;for(let KU=0;KU<hU.length;KU++){let FU=hU[KU];j.format!==li?KB!==null?QB?lB&&U.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+bB,KU,0,0,FU.width,FU.height,KB,FU.data):U.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+bB,KU,NB,FU.width,FU.height,0,FU.data):sU("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):QB?lB&&U.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+bB,KU,0,0,FU.width,FU.height,KB,xB,FU.data):U.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+bB,KU,NB,FU.width,FU.height,0,KB,xB,FU.data)}}}else{if(hU=j.mipmaps,QB&&kU){hU.length>0&&BU++;let bB=UU(sB[0]);U.texStorage2D(e.TEXTURE_CUBE_MAP,BU,NB,bB.width,bB.height)}for(let bB=0;bB<6;bB++)if(V){QB?lB&&U.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+bB,0,0,0,sB[bB].width,sB[bB].height,KB,xB,sB[bB].data):U.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+bB,0,NB,sB[bB].width,sB[bB].height,0,KB,xB,sB[bB].data);for(let KU=0;KU<hU.length;KU++){let Ui=hU[KU].image[bB].image;QB?lB&&U.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+bB,KU+1,0,0,Ui.width,Ui.height,KB,xB,Ui.data):U.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+bB,KU+1,NB,Ui.width,Ui.height,0,KB,xB,Ui.data)}}else{QB?lB&&U.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+bB,0,0,0,KB,xB,sB[bB]):U.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+bB,0,NB,KB,xB,sB[bB]);for(let KU=0;KU<hU.length;KU++){let FU=hU[KU];QB?lB&&U.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+bB,KU+1,0,0,KB,xB,FU.image[bB]):U.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+bB,KU+1,NB,KB,xB,FU.image[bB])}}}R(j)&&j.mipmapsAutoUpdate===!0&&l(e.TEXTURE_CUBE_MAP),CB.__version=rB.version,j.onUpdate&&j.onUpdate(j)}O.__version=j.version}function hB(O,j,D,kB,rB,CB){let fB=A.convert(D.format,D.colorSpace),AB=A.convert(D.type),nB=M(D.internalFormat,fB,AB,D.normalized,D.colorSpace),qB=t.get(j),V=t.get(D);if(V.__renderTarget=j,!qB.__hasExternalTextures){let sB=Math.max(1,j.width>>CB),iB=Math.max(1,j.height>>CB);rB===e.TEXTURE_3D||rB===e.TEXTURE_2D_ARRAY?U.texImage3D(rB,CB,nB,sB,iB,j.depth,0,fB,AB,null):U.texImage2D(rB,CB,nB,sB,iB,0,fB,AB,null)}U.bindFramebuffer(e.FRAMEBUFFER,O),MB(j)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,kB,rB,V.__webglTexture,0,IU(j)):(rB===e.TEXTURE_2D||rB>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&rB<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,kB,rB,V.__webglTexture,CB),U.bindFramebuffer(e.FRAMEBUFFER,null)}function EB(O,j,D){if(e.bindRenderbuffer(e.RENDERBUFFER,O),j.depthBuffer){let kB=j.depthTexture,rB=kB&&kB.isDepthTexture?kB.type:null,CB=m(j.stencilBuffer,rB),fB=j.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;MB(j)?n.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,IU(j),CB,j.width,j.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,IU(j),CB,j.width,j.height):e.renderbufferStorage(e.RENDERBUFFER,CB,j.width,j.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,fB,e.RENDERBUFFER,O)}else{let kB=j.textures;for(let rB=0;rB<kB.length;rB++){let CB=kB[rB],fB=A.convert(CB.format,CB.colorSpace),AB=A.convert(CB.type),nB=M(CB.internalFormat,fB,AB,CB.normalized,CB.colorSpace);MB(j)?n.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,IU(j),nB,j.width,j.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,IU(j),nB,j.width,j.height):e.renderbufferStorage(e.RENDERBUFFER,nB,j.width,j.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function OB(O,j,D){let kB=j.isWebGLCubeRenderTarget===!0;if(U.bindFramebuffer(e.FRAMEBUFFER,O),!(j.depthTexture&&j.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rB=t.get(j.depthTexture);rB.__renderTarget=j;let CB=kB?j.depthTexture.image[0]:j.depthTexture.image;(!rB.__webglTexture||CB.width!==j.width||CB.height!==j.height)&&(CB.width=j.width,CB.height=j.height,j.depthTexture.needsUpdate=!0),kB?dB(j.depthTexture,0):Y(j.depthTexture,0);let fB=rB.__webglTexture,AB=IU(j),nB=kB?e.TEXTURE_CUBE_MAP_POSITIVE_X+D:e.TEXTURE_2D,qB=j.depthTexture.format===pe?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(j.depthTexture.format===oe)MB(j)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,qB,nB,fB,0,AB):e.framebufferTexture2D(e.FRAMEBUFFER,qB,nB,fB,0);else if(j.depthTexture.format===pe)MB(j)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,qB,nB,fB,0,AB):e.framebufferTexture2D(e.FRAMEBUFFER,qB,nB,fB,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function LB(O){let j=t.get(O),D=O.isWebGLCubeRenderTarget===!0;if(j.__boundDepthTexture!==O.depthTexture){let kB=O.depthTexture;if(j.__depthDisposeCallback&&j.__depthDisposeCallback(),kB){let rB=()=>{delete j.__boundDepthTexture,delete j.__depthDisposeCallback,kB.removeEventListener("dispose",rB)};kB.addEventListener("dispose",rB),j.__depthDisposeCallback=rB}j.__boundDepthTexture=kB}if(O.depthTexture&&!j.__autoAllocateDepthBuffer)if(D)for(let kB=0;kB<6;kB++)OB(j.__webglFramebuffer[kB],O,kB);else O.texture.mipmaps.length>0?OB(j.__webglFramebuffer[0],O,0):OB(j.__webglFramebuffer,O,0);else if(D){j.__webglDepthbuffer=[];for(let kB=0;kB<6;kB++)if(U.bindFramebuffer(e.FRAMEBUFFER,j.__webglFramebuffer[kB]),j.__webglDepthbuffer[kB]===void 0)j.__webglDepthbuffer[kB]=e.createRenderbuffer(),EB(j.__webglDepthbuffer[kB],O,!1);else{let rB=O.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,CB=j.__webglDepthbuffer[kB];e.bindRenderbuffer(e.RENDERBUFFER,CB),e.framebufferRenderbuffer(e.FRAMEBUFFER,rB,e.RENDERBUFFER,CB)}}else if(O.texture.mipmaps.length>0?U.bindFramebuffer(e.FRAMEBUFFER,j.__webglFramebuffer[0]):U.bindFramebuffer(e.FRAMEBUFFER,j.__webglFramebuffer),j.__webglDepthbuffer===void 0)j.__webglDepthbuffer=e.createRenderbuffer(),EB(j.__webglDepthbuffer,O,!1);else{let rB=O.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,CB=j.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,CB),e.framebufferRenderbuffer(e.FRAMEBUFFER,rB,e.RENDERBUFFER,CB)}U.bindFramebuffer(e.FRAMEBUFFER,null)}function PB(O,j,D){let kB=t.get(O);j!==void 0&&hB(kB.__webglFramebuffer,O,O.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),D!==void 0&&LB(O)}function eU(O){let j=O.texture,D=t.get(O),kB=t.get(j);O.addEventListener("dispose",J),q(O);let rB=O.textures,CB=O.isWebGLCubeRenderTarget===!0,fB=rB.length>1;if(fB||(kB.__webglTexture===void 0&&(kB.__webglTexture=e.createTexture()),kB.__version=j.version,s.memory.textures++),CB){D.__webglFramebuffer=[];for(let AB=0;AB<6;AB++)if(j.mipmaps.length>0){D.__webglFramebuffer[AB]=[];for(let nB=0;nB<j.mipmaps.length;nB++)D.__webglFramebuffer[AB][nB]=e.createFramebuffer()}else D.__webglFramebuffer[AB]=e.createFramebuffer()}else{if(j.mipmaps.length>0){D.__webglFramebuffer=[];for(let AB=0;AB<j.mipmaps.length;AB++)D.__webglFramebuffer[AB]=e.createFramebuffer()}else D.__webglFramebuffer=e.createFramebuffer();if(fB)for(let AB=0,nB=rB.length;AB<nB;AB++){let qB=t.get(rB[AB]);qB.__webglTexture===void 0&&(qB.__webglTexture=e.createTexture(),s.memory.textures++)}if(O.samples>0&&MB(O)===!1){D.__webglMultisampledFramebuffer=e.createFramebuffer(),D.__webglColorRenderbuffer=[],U.bindFramebuffer(e.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let AB=0;AB<rB.length;AB++){let nB=rB[AB];D.__webglColorRenderbuffer[AB]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,D.__webglColorRenderbuffer[AB]);let qB=A.convert(nB.format,nB.colorSpace),V=A.convert(nB.type),sB=M(nB.internalFormat,qB,V,nB.normalized,nB.colorSpace,O.isXRRenderTarget===!0),iB=IU(O);e.renderbufferStorageMultisample(e.RENDERBUFFER,iB,sB,O.width,O.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+AB,e.RENDERBUFFER,D.__webglColorRenderbuffer[AB])}e.bindRenderbuffer(e.RENDERBUFFER,null),O.depthBuffer&&(D.__webglDepthRenderbuffer=e.createRenderbuffer(),EB(D.__webglDepthRenderbuffer,O,!0)),U.bindFramebuffer(e.FRAMEBUFFER,null)}}if(CB){U.bindTexture(e.TEXTURE_CUBE_MAP,kB.__webglTexture),FB(e.TEXTURE_CUBE_MAP,j);for(let AB=0;AB<6;AB++)if(j.mipmaps.length>0)for(let nB=0;nB<j.mipmaps.length;nB++)hB(D.__webglFramebuffer[AB][nB],O,j,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+AB,nB);else hB(D.__webglFramebuffer[AB],O,j,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+AB,0);R(j)?l(e.TEXTURE_CUBE_MAP):j.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,j.mipmaps.length-1),U.unbindTexture()}else if(fB){for(let AB=0,nB=rB.length;AB<nB;AB++){let qB=rB[AB],V=t.get(qB),sB=e.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(sB=O.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),U.bindTexture(sB,V.__webglTexture),FB(sB,qB),hB(D.__webglFramebuffer,O,qB,e.COLOR_ATTACHMENT0+AB,sB,0),R(qB)&&l(sB)}U.unbindTexture()}else{let AB=e.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(AB=O.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),U.bindTexture(AB,kB.__webglTexture),FB(AB,j),j.mipmaps.length>0)for(let nB=0;nB<j.mipmaps.length;nB++)hB(D.__webglFramebuffer[nB],O,j,e.COLOR_ATTACHMENT0,AB,nB);else hB(D.__webglFramebuffer,O,j,e.COLOR_ATTACHMENT0,AB,0);R(j)?l(AB):j.mipmaps.length>0&&e.texParameteri(AB,e.TEXTURE_MAX_LEVEL,j.mipmaps.length-1),U.unbindTexture()}O.depthBuffer&&LB(O)}function L(O){let j=O.textures;for(let D=0,kB=j.length;D<kB;D++){let rB=j[D];if(R(rB)&&rB.mipmapsAutoUpdate===!0){let CB=K(O),fB=t.get(rB).__webglTexture;U.bindTexture(CB,fB),l(CB),U.unbindTexture()}}}let mU=[];function AU(O){if(O.samples>0){if(MB(O)===!1){let j=O.textures,D=O.width,kB=O.height,rB=e.COLOR_BUFFER_BIT,CB=O.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fB=t.get(O),AB=j.length>1;if(AB)for(let qB=0;qB<j.length;qB++)U.bindFramebuffer(e.FRAMEBUFFER,fB.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+qB,e.RENDERBUFFER,null),U.bindFramebuffer(e.FRAMEBUFFER,fB.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+qB,e.TEXTURE_2D,null,0);U.bindFramebuffer(e.READ_FRAMEBUFFER,fB.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?U.bindFramebuffer(e.DRAW_FRAMEBUFFER,fB.__webglFramebuffer[0]):U.bindFramebuffer(e.DRAW_FRAMEBUFFER,fB.__webglFramebuffer);for(let qB=0;qB<j.length;qB++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(rB|=e.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(rB|=e.STENCIL_BUFFER_BIT)),AB){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,fB.__webglColorRenderbuffer[qB]);let V=t.get(j[qB]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,V,0)}e.blitFramebuffer(0,0,D,kB,0,0,D,kB,rB,e.NEAREST),a===!0&&(mU.length=0,mU.push(e.COLOR_ATTACHMENT0+qB),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&mU.push(CB),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,mU))}if(U.bindFramebuffer(e.READ_FRAMEBUFFER,null),U.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),AB)for(let qB=0;qB<j.length;qB++){U.bindFramebuffer(e.FRAMEBUFFER,fB.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+qB,e.RENDERBUFFER,fB.__webglColorRenderbuffer[qB]);let V=t.get(j[qB]).__webglTexture;U.bindFramebuffer(e.FRAMEBUFFER,fB.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+qB,e.TEXTURE_2D,V,0)}U.bindFramebuffer(e.DRAW_FRAMEBUFFER,fB.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&a){let j=O.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[j])}}}function IU(O){return Math.min(i.maxSamples,O.samples)}function MB(O){let j=t.get(O);return O.samples>0&&B.has("WEBGL_multisampled_render_to_texture")===!0&&j.__useRenderToTexture!==!1}function CU(O){let j=s.render.frame;d.get(O)!==j&&(d.set(O,j),O.update())}function vB(O,j){let D=O.colorSpace,kB=O.format,rB=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||D!==aA&&D!==Ze&&($U.getTransfer(D)===OU?(kB!==li||rB!==Qt)&&sU("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dU("WebGLTextures: Unsupported texture color space:",D)),j}function UU(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(r.width=O.naturalWidth||O.width,r.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(r.width=O.displayWidth,r.height=O.displayHeight):(r.width=O.width,r.height=O.height),r}this.allocateTextureUnit=aB,this.resetTextureUnits=W,this.getTextureUnits=v,this.setTextureUnits=BB,this.setTexture2D=Y,this.setTexture2DArray=eB,this.setTexture3D=pB,this.setTextureCube=dB,this.rebindTextures=PB,this.setupRenderTarget=eU,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=AU,this.setupDepthRenderbuffer=LB,this.setupFrameBufferTexture=hB,this.useMultisampledRTT=MB,this.dispose=G}function M1(e,B){function U(t,i=Ze){let A,s=$U.getTransfer(i);if(t===Qt)return e.UNSIGNED_BYTE;if(t===yr)return e.UNSIGNED_SHORT_4_4_4_4;if(t===br)return e.UNSIGNED_SHORT_5_5_5_1;if(t===uc)return e.UNSIGNED_INT_5_9_9_9_REV;if(t===Rc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(t===xc)return e.BYTE;if(t===Ic)return e.SHORT;if(t===Zs)return e.UNSIGNED_SHORT;if(t===Or)return e.INT;if(t===ai)return e.UNSIGNED_INT;if(t===ri)return e.FLOAT;if(t===Jt)return e.HALF_FLOAT;if(t===Mc)return e.ALPHA;if(t===$c)return e.RGB;if(t===li)return e.RGBA;if(t===oe)return e.DEPTH_COMPONENT;if(t===pe)return e.DEPTH_STENCIL;if(t===Wr)return e.RED;if(t===Er)return e.RED_INTEGER;if(t===We)return e.RG;if(t===Xr)return e.RG_INTEGER;if(t===_r)return e.RGBA_INTEGER;if(t===yn||t===bn||t===Wn||t===En)if(s===OU)if(A=B.get("WEBGL_compressed_texture_s3tc_srgb"),A!==null){if(t===yn)return A.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===bn)return A.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Wn)return A.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===En)return A.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(A=B.get("WEBGL_compressed_texture_s3tc"),A!==null){if(t===yn)return A.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===bn)return A.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Wn)return A.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===En)return A.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(t===Fr||t===Vr||t===Lr||t===vr)if(A=B.get("WEBGL_compressed_texture_pvrtc"),A!==null){if(t===Fr)return A.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Vr)return A.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Lr)return A.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===vr)return A.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(t===Tr||t===Hr||t===wr||t===Qr||t===Pr||t===Xn||t===Yr)if(A=B.get("WEBGL_compressed_texture_etc"),A!==null){if(t===Tr||t===Hr)return s===OU?A.COMPRESSED_SRGB8_ETC2:A.COMPRESSED_RGB8_ETC2;if(t===wr)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:A.COMPRESSED_RGBA8_ETC2_EAC;if(t===Qr)return A.COMPRESSED_R11_EAC;if(t===Pr)return A.COMPRESSED_SIGNED_R11_EAC;if(t===Xn)return A.COMPRESSED_RG11_EAC;if(t===Yr)return A.COMPRESSED_SIGNED_RG11_EAC}else return null;if(t===Dr||t===Bd||t===Ud||t===td||t===id||t===ed||t===Ad||t===sd||t===nd||t===ad||t===rd||t===dd||t===od||t===cd)if(A=B.get("WEBGL_compressed_texture_astc"),A!==null){if(t===Dr)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:A.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Bd)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:A.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ud)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:A.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===td)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:A.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===id)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:A.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===ed)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:A.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ad)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:A.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===sd)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:A.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===nd)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:A.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===ad)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:A.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===rd)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:A.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===dd)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:A.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===od)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:A.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===cd)return s===OU?A.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:A.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(t===hd||t===pd||t===Zd)if(A=B.get("EXT_texture_compression_bptc"),A!==null){if(t===hd)return s===OU?A.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:A.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===pd)return A.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Zd)return A.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(t===md||t===kd||t===_n||t===ld)if(A=B.get("EXT_texture_compression_rgtc"),A!==null){if(t===md)return A.COMPRESSED_RED_RGTC1_EXT;if(t===kd)return A.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===_n)return A.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===ld)return A.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return t===lA?e.UNSIGNED_INT_24_8:e[t]!==void 0?e[t]:null}return{convert:U}}var $1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q1=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(B,U){if(this.texture===null){let t=new pn(B.texture);(B.depthNear!==U.depthNear||B.depthFar!==U.depthFar)&&(this.depthNear=B.depthNear,this.depthFar=B.depthFar),this.texture=t}}getMesh(B){if(this.texture!==null&&this.mesh===null){let U=B.cameras[0].viewport,t=new gU({vertexShader:$1,fragmentShader:q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:U.z},depthHeight:{value:U.w}}});this.mesh=new cB(new rt(20,20),t)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vc=class extends vi{constructor(B,U){super();let t=this,i=null,A=1,s=null,n="local-floor",a=1,r=null,d=null,o=null,c=null,h=null,p=null,I=typeof XRWebGLBinding<"u",Z=new Lc,k={},x=U.getContextAttributes(),R=null,l=null,K=[],M=[],m=new mB,u=null,q=null,$=new yt;$.viewport=new GU;let C=new yt;C.viewport=new GU;let J=[$,C],N=new Sr,g=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let Y=K[w];return Y===void 0&&(Y=new is,K[w]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(w){let Y=K[w];return Y===void 0&&(Y=new is,K[w]=Y),Y.getGripSpace()},this.getHand=function(w){let Y=K[w];return Y===void 0&&(Y=new is,K[w]=Y),Y.getHandSpace()};function z(w){let Y=M.indexOf(w.inputSource);if(Y===-1)return;let eB=K[Y];eB!==void 0&&(eB.update(w.inputSource,w.frame,r||s),eB.dispatchEvent({type:w.type,data:w.inputSource}))}function f(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",f),i.removeEventListener("inputsourceschange",b);for(let w=0;w<K.length;w++){let Y=M[w];Y!==null&&(M[w]=null,K[w].disconnect(Y))}g=null,G=null,Z.reset();for(let w in k)delete k[w];if(B.setRenderTarget(R),h=null,c=null,o=null,i=null,l=null,aB.stop(),t.isPresenting=!1,B.setPixelRatio(u),B.setSize(m.width,m.height,!1),q!==null){let w=q.camera;w.fov=q.fov,w.zoom=q.zoom,w.updateProjectionMatrix(),q=null}t.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){A=w,t.isPresenting===!0&&sU("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){n=w,t.isPresenting===!0&&sU("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return r||s},this.setReferenceSpace=function(w){r=w},this.getBaseLayer=function(){return c!==null?c:h},this.getBinding=function(){return o===null&&I&&(o=new XRWebGLBinding(i,U)),o},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(w){if(i=w,i!==null){if(R=B.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",f),i.addEventListener("inputsourceschange",b),x.xrCompatible!==!0&&await U.makeXRCompatible(),u=B.getPixelRatio(),B.getSize(m),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let eB=null,pB=null,dB=null;x.depth&&(dB=x.stencil?U.DEPTH24_STENCIL8:U.DEPTH_COMPONENT24,eB=x.stencil?pe:oe,pB=x.stencil?lA:ai);let uB={colorFormat:U.RGBA8,depthFormat:dB,scaleFactor:A};o=this.getBinding(),c=o.createProjectionLayer(uB),i.updateRenderState({layers:[c]}),B.setPixelRatio(1),B.setSize(c.textureWidth,c.textureHeight,!1),l=new Ut(c.textureWidth,c.textureHeight,{format:li,type:Qt,depthTexture:new Ni(c.textureWidth,c.textureHeight,pB,void 0,void 0,void 0,void 0,void 0,void 0,eB),stencilBuffer:x.stencil,colorSpace:B.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let eB={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:A};h=new XRWebGLLayer(i,U,eB),i.updateRenderState({baseLayer:h}),B.setPixelRatio(1),B.setSize(h.framebufferWidth,h.framebufferHeight,!1),l=new Ut(h.framebufferWidth,h.framebufferHeight,{format:li,type:Qt,colorSpace:B.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}l.isXRRenderTarget=!0,this.setFoveation(a),r=null,s=await i.requestReferenceSpace(n),aB.setContext(i),aB.start(),t.isPresenting=!0,t.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return Z.getDepthTexture()};function b(w){for(let Y=0;Y<w.removed.length;Y++){let eB=w.removed[Y],pB=M.indexOf(eB);pB>=0&&(M[pB]=null,K[pB].disconnect(eB))}for(let Y=0;Y<w.added.length;Y++){let eB=w.added[Y],pB=M.indexOf(eB);if(pB===-1){for(let uB=0;uB<K.length;uB++)if(uB>=M.length){M.push(eB),pB=uB;break}else if(M[uB]===null){M[uB]=eB,pB=uB;break}if(pB===-1)break}let dB=K[pB];dB&&dB.connect(eB)}}function y(w,Y){Y===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(Y.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(i===null)return;let Y=w.near,eB=w.far;Z.texture!==null&&(Z.depthNear>0&&(Y=Z.depthNear),Z.depthFar>0&&(eB=Z.depthFar)),N.near=C.near=$.near=Y,N.far=C.far=$.far=eB,(g!==N.near||G!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),g=N.near,G=N.far),N.layers.mask=w.layers.mask|6,$.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let pB=w.parent,dB=N.cameras;y(N,pB);for(let uB=0;uB<dB.length;uB++)y(dB[uB],pB);N.projectionMatrix.copy($.projectionMatrix),N.projectionMatrixInverse.copy($.projectionMatrixInverse),q===null&&w.isPerspectiveCamera&&(q={camera:w,fov:w.fov,zoom:w.zoom}),W(w,N,pB)};function W(w,Y,eB){eB===null?w.matrix.copy(Y.matrixWorld):(w.matrix.copy(eB.matrixWorld),w.matrix.invert(),w.matrix.multiply(Y.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(Y.projectionMatrix),w.projectionMatrixInverse.copy(Y.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=sr*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(c===null&&h===null))return a},this.setFoveation=function(w){a=w,c!==null&&(c.fixedFoveation=w),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=w)},this.hasDepthSensing=function(){return Z.texture!==null},this.getDepthSensingMesh=function(){return Z.getMesh(N)},this.getCameraTexture=function(w){return k[w]};let v=null;function BB(w,Y){if(d=Y.getViewerPose(r||s),p=Y,d!==null){let eB=d.views;h!==null&&(B.setRenderTargetFramebuffer(l,h.framebuffer),B.setRenderTarget(l));let pB=!1;eB.length!==N.cameras.length&&(N.cameras.length=0,pB=!0);for(let RB=0;RB<eB.length;RB++){let FB=eB[RB],gB=null;if(h!==null)gB=h.getViewport(FB);else{let UB=o.getViewSubImage(c,FB);gB=UB.viewport,RB===0&&(B.setRenderTargetTextures(l,UB.colorTexture,UB.depthStencilTexture),B.setRenderTarget(l))}let E=J[RB];E===void 0&&(E=new yt,E.layers.enable(RB),E.viewport=new GU,J[RB]=E),E.matrix.fromArray(FB.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.projectionMatrix.fromArray(FB.projectionMatrix),E.projectionMatrixInverse.copy(E.projectionMatrix).invert(),E.viewport.set(gB.x,gB.y,gB.width,gB.height),RB===0&&(N.matrix.copy(E.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),pB===!0&&N.cameras.push(E)}let dB=i.enabledFeatures;if(dB&&dB.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&I){o=t.getBinding();let RB=o.getDepthInformation(eB[0]);RB&&RB.isValid&&RB.texture&&Z.init(RB,i.renderState)}if(dB&&dB.includes("camera-access")&&I){B.state.unbindTexture(),o=t.getBinding();for(let RB=0;RB<eB.length;RB++){let FB=eB[RB].camera;if(FB){let gB=k[FB];gB||(gB=new pn,k[FB]=gB);let E=o.getCameraImage(FB);gB.sourceTexture=E}}}}for(let eB=0;eB<K.length;eB++){let pB=M[eB],dB=K[eB];pB!==null&&dB!==void 0&&dB.update(pB,Y,r||s)}v&&v(w,Y),Y.detectedPlanes&&t.dispatchEvent({type:"planesdetected",data:Y}),p=null}let aB=new F0;aB.setAnimationLoop(BB),this.setAnimationLoop=function(w){v=w},this.dispose=function(){}}},K1=new nU,D0=new cU;D0.set(-1,0,0,0,1,0,0,0,1);function g1(e,B){function U(Z,k){Z.matrixAutoUpdate===!0&&Z.updateMatrix(),k.value.copy(Z.matrix)}function t(Z,k){k.color.getRGB(Z.fogColor.value,Gc(e)),k.isFog?(Z.fogNear.value=k.near,Z.fogFar.value=k.far):k.isFogExp2&&(Z.fogDensity.value=k.density)}function i(Z,k,x,R,l){k.isNodeMaterial?k.uniformsNeedUpdate=!1:k.isMeshBasicMaterial?A(Z,k):k.isMeshLambertMaterial?(A(Z,k),k.envMap&&(Z.envMapIntensity.value=k.envMapIntensity)):k.isMeshToonMaterial?(A(Z,k),o(Z,k)):k.isMeshPhongMaterial?(A(Z,k),d(Z,k),k.envMap&&(Z.envMapIntensity.value=k.envMapIntensity)):k.isMeshStandardMaterial?(A(Z,k),c(Z,k),k.isMeshPhysicalMaterial&&h(Z,k,l)):k.isMeshMatcapMaterial?(A(Z,k),p(Z,k)):k.isMeshDepthMaterial?A(Z,k):k.isMeshDistanceMaterial?(A(Z,k),I(Z,k)):k.isMeshNormalMaterial?A(Z,k):k.isLineBasicMaterial?(s(Z,k),k.isLineDashedMaterial&&n(Z,k)):k.isPointsMaterial?a(Z,k,x,R):k.isSpriteMaterial?r(Z,k):k.isShadowMaterial?(Z.color.value.copy(k.color),Z.opacity.value=k.opacity):k.isShaderMaterial&&(k.uniformsNeedUpdate=!1)}function A(Z,k){Z.opacity.value=k.opacity,k.color&&Z.diffuse.value.copy(k.color),k.emissive&&Z.emissive.value.copy(k.emissive).multiplyScalar(k.emissiveIntensity),k.map&&(Z.map.value=k.map,U(k.map,Z.mapTransform)),k.alphaMap&&(Z.alphaMap.value=k.alphaMap,U(k.alphaMap,Z.alphaMapTransform)),k.bumpMap&&(Z.bumpMap.value=k.bumpMap,U(k.bumpMap,Z.bumpMapTransform),Z.bumpScale.value=k.bumpScale,k.side===YU&&(Z.bumpScale.value*=-1)),k.normalMap&&(Z.normalMap.value=k.normalMap,U(k.normalMap,Z.normalMapTransform),Z.normalScale.value.copy(k.normalScale),k.side===YU&&Z.normalScale.value.negate()),k.displacementMap&&(Z.displacementMap.value=k.displacementMap,U(k.displacementMap,Z.displacementMapTransform),Z.displacementScale.value=k.displacementScale,Z.displacementBias.value=k.displacementBias),k.emissiveMap&&(Z.emissiveMap.value=k.emissiveMap,U(k.emissiveMap,Z.emissiveMapTransform)),k.specularMap&&(Z.specularMap.value=k.specularMap,U(k.specularMap,Z.specularMapTransform)),k.alphaTest>0&&(Z.alphaTest.value=k.alphaTest);let x=B.get(k),R=x.envMap,l=x.envMapRotation;R&&(Z.envMap.value=R,Z.envMapRotation.value.setFromMatrix4(K1.makeRotationFromEuler(l)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&Z.envMapRotation.value.premultiply(D0),Z.reflectivity.value=k.reflectivity,Z.ior.value=k.ior,Z.refractionRatio.value=k.refractionRatio),k.lightMap&&(Z.lightMap.value=k.lightMap,Z.lightMapIntensity.value=k.lightMapIntensity,U(k.lightMap,Z.lightMapTransform)),k.aoMap&&(Z.aoMap.value=k.aoMap,Z.aoMapIntensity.value=k.aoMapIntensity,U(k.aoMap,Z.aoMapTransform))}function s(Z,k){Z.diffuse.value.copy(k.color),Z.opacity.value=k.opacity,k.map&&(Z.map.value=k.map,U(k.map,Z.mapTransform))}function n(Z,k){Z.dashSize.value=k.dashSize,Z.totalSize.value=k.dashSize+k.gapSize,Z.scale.value=k.scale}function a(Z,k,x,R){Z.diffuse.value.copy(k.color),Z.opacity.value=k.opacity,Z.size.value=k.size*x,Z.scale.value=R*.5,k.map&&(Z.map.value=k.map,U(k.map,Z.uvTransform)),k.alphaMap&&(Z.alphaMap.value=k.alphaMap,U(k.alphaMap,Z.alphaMapTransform)),k.alphaTest>0&&(Z.alphaTest.value=k.alphaTest)}function r(Z,k){Z.diffuse.value.copy(k.color),Z.opacity.value=k.opacity,Z.rotation.value=k.rotation,k.map&&(Z.map.value=k.map,U(k.map,Z.mapTransform)),k.alphaMap&&(Z.alphaMap.value=k.alphaMap,U(k.alphaMap,Z.alphaMapTransform)),k.alphaTest>0&&(Z.alphaTest.value=k.alphaTest)}function d(Z,k){Z.specular.value.copy(k.specular),Z.shininess.value=Math.max(k.shininess,1e-4)}function o(Z,k){k.gradientMap&&(Z.gradientMap.value=k.gradientMap)}function c(Z,k){Z.metalness.value=k.metalness,k.metalnessMap&&(Z.metalnessMap.value=k.metalnessMap,U(k.metalnessMap,Z.metalnessMapTransform)),Z.roughness.value=k.roughness,k.roughnessMap&&(Z.roughnessMap.value=k.roughnessMap,U(k.roughnessMap,Z.roughnessMapTransform)),k.envMap&&(Z.envMapIntensity.value=k.envMapIntensity)}function h(Z,k,x){Z.ior.value=k.ior,k.diffuseRoughness>0&&(Z.diffuseRoughness.value=k.diffuseRoughness,k.diffuseRoughnessMap&&(Z.diffuseRoughnessMap.value=k.diffuseRoughnessMap,U(k.diffuseRoughnessMap,Z.diffuseRoughnessMapTransform))),k.sheen>0&&(Z.sheenColor.value.copy(k.sheenColor).multiplyScalar(k.sheen),Z.sheenRoughness.value=k.sheenRoughness,k.sheenColorMap&&(Z.sheenColorMap.value=k.sheenColorMap,U(k.sheenColorMap,Z.sheenColorMapTransform)),k.sheenRoughnessMap&&(Z.sheenRoughnessMap.value=k.sheenRoughnessMap,U(k.sheenRoughnessMap,Z.sheenRoughnessMapTransform))),k.clearcoat>0&&(Z.clearcoat.value=k.clearcoat,Z.clearcoatRoughness.value=k.clearcoatRoughness,k.clearcoatMap&&(Z.clearcoatMap.value=k.clearcoatMap,U(k.clearcoatMap,Z.clearcoatMapTransform)),k.clearcoatRoughnessMap&&(Z.clearcoatRoughnessMap.value=k.clearcoatRoughnessMap,U(k.clearcoatRoughnessMap,Z.clearcoatRoughnessMapTransform)),k.clearcoatNormalMap&&(Z.clearcoatNormalMap.value=k.clearcoatNormalMap,U(k.clearcoatNormalMap,Z.clearcoatNormalMapTransform),Z.clearcoatNormalScale.value.copy(k.clearcoatNormalScale),k.side===YU&&Z.clearcoatNormalScale.value.negate())),k.dispersion>0&&(Z.dispersion.value=k.dispersion),k.retroreflectivity>0&&(Z.retroreflectivity.value=k.retroreflectivity),k.iridescence>0&&(Z.iridescence.value=k.iridescence,Z.iridescenceIOR.value=k.iridescenceIOR,Z.iridescenceThicknessMinimum.value=k.iridescenceThicknessMinimum,Z.iridescenceThicknessMaximum.value=k.iridescenceThicknessMaximum,k.iridescenceMap&&(Z.iridescenceMap.value=k.iridescenceMap,U(k.iridescenceMap,Z.iridescenceMapTransform)),k.iridescenceThicknessMap&&(Z.iridescenceThicknessMap.value=k.iridescenceThicknessMap,U(k.iridescenceThicknessMap,Z.iridescenceThicknessMapTransform))),k.transmission>0&&(Z.transmission.value=k.transmission,Z.transmissionSamplerMap.value=x.texture,Z.transmissionSamplerSize.value.set(x.width,x.height),k.transmissionMap&&(Z.transmissionMap.value=k.transmissionMap,U(k.transmissionMap,Z.transmissionMapTransform)),Z.thickness.value=k.thickness,k.thicknessMap&&(Z.thicknessMap.value=k.thicknessMap,U(k.thicknessMap,Z.thicknessMapTransform)),Z.attenuationDistance.value=k.attenuationDistance,Z.attenuationColor.value.copy(k.attenuationColor)),k.anisotropy>0&&(Z.anisotropyVector.value.set(k.anisotropy*Math.cos(k.anisotropyRotation),k.anisotropy*Math.sin(k.anisotropyRotation)),k.anisotropyMap&&(Z.anisotropyMap.value=k.anisotropyMap,U(k.anisotropyMap,Z.anisotropyMapTransform))),Z.specularIntensity.value=k.specularIntensity,Z.specularColor.value.copy(k.specularColor),k.specularColorMap&&(Z.specularColorMap.value=k.specularColorMap,U(k.specularColorMap,Z.specularColorMapTransform)),k.specularIntensityMap&&(Z.specularIntensityMap.value=k.specularIntensityMap,U(k.specularIntensityMap,Z.specularIntensityMapTransform))}function p(Z,k){k.matcap&&(Z.matcap.value=k.matcap)}function I(Z,k){let x=B.get(k).light;Z.referencePosition.value.setFromMatrixPosition(x.matrixWorld),Z.nearDistance.value=x.shadow.camera.near,Z.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:t,refreshMaterialUniforms:i}}function C1(e,B,U,t){let i={},A={};function s(x,R){let l=R.program;t.uniformBlockBinding(x,l,i[x.id])}function n(x,R){let l=i[x.id];l===void 0&&(p(x),l=a(x),i[x.id]=l,x.addEventListener("dispose",Z));let K=R.program;t.updateUBOMapping(x,K);let M=B.render.frame;A[x.id]!==M&&(r(x),A[x.id]=M)}function a(x){let R=e.createBuffer(),l=x.__size,K=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,R),e.bufferData(e.UNIFORM_BUFFER,l,K),e.bindBuffer(e.UNIFORM_BUFFER,null),R}function r(x){let R=i[x.id],l=x.uniforms,K=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,R);for(let M=0,m=l.length;M<m;M++){let u=l[M];if(Array.isArray(u))for(let q=0,$=u.length;q<$;q++)d(u[q],M,q,K);else d(u,M,0,K)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(x,R,l,K){if(c(x,R,l,K)===!0){let M=x.__offset,m=x.value;if(Array.isArray(m)){let u=0;for(let q=0;q<m.length;q++){let $=m[q],C=I($,!0);o($,x.__data,u),u+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else o(m,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,M,x.__data)}}function o(x,R,l){typeof x=="number"||typeof x=="boolean"?R[l]=x:x.isMatrix3?(R[l]=x.elements[0],R[l+1]=x.elements[1],R[l+2]=x.elements[2],R[l+3]=0,R[l+4]=x.elements[3],R[l+5]=x.elements[4],R[l+6]=x.elements[5],R[l+7]=0,R[l+8]=x.elements[6],R[l+9]=x.elements[7],R[l+10]=x.elements[8],R[l+11]=0):ArrayBuffer.isView(x)?R.set(x.subarray(0,R.length-l),l):x.toArray(R,l)}function c(x,R,l,K){let M=x.value,m=R+"_"+l;if(Array.isArray(M)){K[m]===void 0&&(K[m]=[]);let u=K[m],q=!1;for(let $=0;$<M.length;$++)h(M[$],u,$)===!0&&(q=!0);return q}return h(M,K,m)}function h(x,R,l){if(R[l]===void 0)return typeof x=="number"||typeof x=="boolean"?R[l]=x:ArrayBuffer.isView(x)?R[l]=x.slice():R[l]=x.clone(),!0;{let K=R[l];if(typeof x=="number"||typeof x=="boolean"){if(K!==x)return R[l]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(K.equals(x)===!1)return K.copy(x),!0}}return!1}function p(x){let R=x.uniforms,l=0,K=16;for(let m=0,u=R.length;m<u;m++){let q=Array.isArray(R[m])?R[m]:[R[m]];for(let $=0,C=q.length;$<C;$++){let J=q[$],N=Array.isArray(J.value)?J.value:[J.value],g=Array.isArray(R[m])||Array.isArray(J.value),G=l;for(let f=0,b=N.length;f<b;f++){let y=N[f],W=I(y,g),v=l%K,BB=v%W.boundary,aB=v+BB;l+=BB,aB!==0&&K-aB<W.storage&&(l+=K-aB),f===0&&(G=l),l+=W.storage}let z=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new z((l-G)/Float32Array.BYTES_PER_ELEMENT),J.__offset=G}}let M=l%K;return M>0&&(l+=K-M),x.__size=l,x.__cache={},this}function I(x,R){let l={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(l.boundary=4,l.storage=4):x.isVector2?(l.boundary=8,l.storage=8):x.isVector3||x.isColor?(l.boundary=16,l.storage=12):x.isVector4?(l.boundary=16,l.storage=16):x.isMatrix3?(l.boundary=16,l.storage=48):x.isMatrix4?(l.boundary=16,l.storage=64):x.isTexture?sU("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(l.boundary=16,l.storage=x.byteLength):sU("WebGLRenderer: Unsupported uniform value type.",x),R===!0&&(l.boundary=16,l.storage=Math.ceil(l.storage/16)*16),l}function Z(x){let R=x.target;R.removeEventListener("dispose",Z),e.deleteBuffer(i[R.id]),delete i[R.id],delete A[R.id]}function k(){for(let x in i)e.deleteBuffer(i[x]);i={},A={}}return{bind:s,update:n,dispose:k}}var S1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function J1(){return Ti===null&&(Ti=new je(S1,16,16,We,Jt),Ti.name="DFG_LUT",Ti.minFilter=Mt,Ti.magFilter=Mt,Ti.wrapS=Li,Ti.wrapT=Li,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Rd=class{constructor(B={}){let{canvas:U=r0(),context:t=null,depth:i=!0,stencil:A=!1,alpha:s=!1,antialias:n=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:r=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:o=!1,reversedDepthBuffer:c=!1,outputBufferType:h=Qt}=B;this.isWebGLRenderer=!0;let p;if(t!==null){if(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=t.getContextAttributes().alpha}else p=s;let I=h,Z=new Set([_r,Xr,Er]),k=new Set([Qt,ai,Zs,lA,yr,br]),x=new Uint32Array(4),R=new Int32Array(4),l={textures:[],min:[],max:[],resolution:[]},K=null,M=null,m=[],u=[],q=null;this.domElement=U,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let $=this,C=!1,J=null,N=null,g=null,G=null;this._outputColorSpace=Ot;let z=0,f=0,b=null,y=-1,W=null,v=new GU,BB=new GU,aB=null,w=new TB(0),Y=0,eB=U.width,pB=U.height,dB=1,uB=null,VB=null,RB=new GU(0,0,eB,pB),FB=new GU(0,0,eB,pB),gB=!1,E=new Ge,UB=new dr,P=!1,ZB=!1,hB=new nU,EB=new _,OB=new GU,LB={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},PB=!1;function eU(){return b===null?dB:1}let L=t;function mU(S,F){return U.getContext(S,F)}let AU,IU,MB,CU,vB,UU,O,j,D,kB,rB,CB,fB,AB,nB,qB,V,sB,iB,KB,xB,NB,QB;try{let S={alpha:!0,depth:i,stencil:A,antialias:n,premultipliedAlpha:a,preserveDrawingBuffer:r,powerPreference:d,failIfMajorPerformanceCaveat:o};if("setAttribute"in U&&U.setAttribute("data-engine",`three.js r${Jr}`),U.addEventListener("webglcontextlost",BU,!1),U.addEventListener("webglcontextrestored",hU,!1),U.addEventListener("webglcontextcreationerror",bB,!1),L===null){let F="webgl2";if(L=mU(F,S),L===null)throw mU(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kU()}catch(S){throw U.removeEventListener("webglcontextlost",BU,!1),U.removeEventListener("webglcontextrestored",hU,!1),U.removeEventListener("webglcontextcreationerror",bB,!1),dU("WebGLRenderer: "+S.message),S}function kU(){AU=new XR(L),AU.init(),xB=new M1(L,AU),IU=new JR(L,AU,B,xB),MB=new u1(L,AU),IU.reversedDepthBuffer&&c&&MB.buffers.depth.setReversed(!0),N=L.createFramebuffer(),g=L.createFramebuffer(),G=L.createFramebuffer(),CU=new VR(L),vB=new n1,UU=new R1(L,AU,MB,vB,IU,xB,CU),O=new ER($),j=new vx(L),NB=new CR(L,j),D=new _R(L,j,CU,NB),kB=new vR(L,D,j,NB,CU),sB=new LR(L,IU,UU),nB=new NR(vB),rB=new s1($,O,AU,IU,NB,nB),CB=new g1($,vB),fB=new r1,AB=new Z1(AU),V=new gR($,O,MB,kB,p,a),qB=new I1($,kB,IU),QB=new C1(L,CU,IU,MB),iB=new SR(L,AU,CU),KB=new FR(L,AU,CU),CU.programs=rB.programs,$.capabilities=IU,$.extensions=AU,$.properties=vB,$.renderLists=fB,$.shadowMap=qB,$.state=MB,$.info=CU}I!==Qt&&(q=new HR(I,U.width,U.height,n,i,A));let lB=new vc($,L);this.xr=lB,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=AU.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=AU.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return dB},this.setPixelRatio=function(S){S!==void 0&&(dB=S,this.setSize(eB,pB,!1))},this.getSize=function(S){return S.set(eB,pB)},this.setSize=function(S,F,tB=!0){if(lB.isPresenting){sU("WebGLRenderer: Can't change size while VR device is presenting.");return}eB=S,pB=F,U.width=Math.floor(S*dB),U.height=Math.floor(F*dB),tB===!0&&(U.style.width=S+"px",U.style.height=F+"px"),q!==null&&q.setSize(U.width,U.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(eB*dB,pB*dB).floor()},this.setDrawingBufferSize=function(S,F,tB){eB=S,pB=F,dB=tB,U.width=Math.floor(S*tB),U.height=Math.floor(F*tB),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(I===Qt){dU("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){sU("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(v)},this.getViewport=function(S){return S.copy(RB)},this.setViewport=function(S,F,tB,T){S.isVector4?RB.set(S.x,S.y,S.z,S.w):RB.set(S,F,tB,T),MB.viewport(v.copy(RB).multiplyScalar(eU()).round())},this.getScissor=function(S){return S.copy(FB)},this.setScissor=function(S,F,tB,T){S.isVector4?FB.set(S.x,S.y,S.z,S.w):FB.set(S,F,tB,T),MB.scissor(BB.copy(FB).multiplyScalar(eU()).round())},this.getScissorTest=function(){return gB},this.setScissorTest=function(S){MB.setScissorTest(gB=S)},this.setOpaqueSort=function(S){uB=S},this.setTransparentSort=function(S){VB=S},this.getClearColor=function(S){return S.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,tB=!0){let T=0;if(S){let H=!1;if(b!==null){let $B=b.texture.format;H=Z.has($B)}if(H){let $B=b.texture.type,yB=k.has($B),SB=V.getClearColor(),XB=V.getClearAlpha(),YB=SB.r,pU=SB.g,RU=SB.b;yB?(x[0]=YB,x[1]=pU,x[2]=RU,x[3]=XB,L.clearBufferuiv(L.COLOR,0,x)):(R[0]=YB,R[1]=pU,R[2]=RU,R[3]=XB,L.clearBufferiv(L.COLOR,0,R))}else T|=L.COLOR_BUFFER_BIT}F&&(T|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tB&&(T|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T!==0&&L.clear(T)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),J=S},this.dispose=function(){U.removeEventListener("webglcontextlost",BU,!1),U.removeEventListener("webglcontextrestored",hU,!1),U.removeEventListener("webglcontextcreationerror",bB,!1),V.dispose(),fB.dispose(),AB.dispose(),UU.dispose(),vB.dispose(),O.dispose(),kB.dispose(),D.dispose(),NB.dispose(),QB.dispose(),rB.dispose(),lB.dispose(),lB.removeEventListener("sessionstart",Os),lB.removeEventListener("sessionend",Di),Be.stop()};function BU(S){S.preventDefault(),Jc("WebGLRenderer: Context Lost."),C=!0}function hU(){Jc("WebGLRenderer: Context Restored."),C=!1;let S=CU.autoReset,F=qB.enabled,tB=qB.autoUpdate,T=qB.needsUpdate,H=qB.type;kU(),CU.autoReset=S,qB.enabled=F,qB.autoUpdate=tB,qB.needsUpdate=T,qB.type=H}function bB(S){dU("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function KU(S){let F=S.target;F.removeEventListener("dispose",KU),FU(F)}function FU(S){Ui(S),vB.remove(S)}function Ui(S){let F=vB.get(S).programs;F!==void 0&&(F.forEach(function(tB){rB.releaseProgram(tB)}),S.isShaderMaterial&&rB.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,tB,T,H,$B){F===null&&(F=LB);let yB=H.isMesh&&H.matrixWorld.determinantAffine()<0,SB=IB(S,F,tB,T,H);MB.setMaterial(T,yB);let XB=tB.index,YB=1;if(T.wireframe===!0){if(XB=D.getWireframeAttribute(tB),XB===void 0)return;YB=2}let pU=tB.drawRange,RU=tB.attributes.position,HB=pU.start*YB,MU=(pU.start+pU.count)*YB;$B!==null&&(HB=Math.max(HB,$B.start*YB),MU=Math.min(MU,($B.start+$B.count)*YB)),XB!==null?(HB=Math.max(HB,0),MU=Math.min(MU,XB.count)):RU!=null&&(HB=Math.max(HB,0),MU=Math.min(MU,RU.count));let DU=MU-HB;if(DU<0||DU===1/0)return;NB.setup(H,T,SB,tB,XB);let EU,bU=iB;if(XB!==null&&(EU=j.get(XB),bU=KB,bU.setIndex(EU)),H.isMesh)T.wireframe===!0?(MB.setLineWidth(T.wireframeLinewidth*eU()),bU.setMode(L.LINES)):bU.setMode(L.TRIANGLES);else if(H.isLine){let Kt=T.linewidth;Kt===void 0&&(Kt=1),MB.setLineWidth(Kt*eU()),H.isLineSegments?bU.setMode(L.LINES):H.isLineLoop?bU.setMode(L.LINE_LOOP):bU.setMode(L.LINE_STRIP)}else H.isPoints?bU.setMode(L.POINTS):H.isSprite&&bU.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(AU.get("WEBGL_multi_draw"))bU.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Kt=H._multiDrawStarts,wB=H._multiDrawCounts,zt=H._multiDrawCount,fU=XB?j.get(XB).bytesPerElement:1,we=vB.get(T).currentProgram.getUniforms();for(let gt=0;gt<zt;gt++)we.setValue(L,"_gl_DrawID",gt),bU.render(Kt[gt]/fU,wB[gt])}else if(H.isInstancedMesh)bU.renderInstances(HB,DU,H.count);else if(tB.isInstancedBufferGeometry){let Kt=tB._maxInstanceCount!==void 0?tB._maxInstanceCount:1/0,wB=Math.min(tB.instanceCount,Kt);bU.renderInstances(HB,DU,wB)}else bU.render(HB,DU)};function $A(S,F,tB,T){J!==null&&S.isNodeMaterial&&J.setObject(T,S),P===!0&&nB.setState(S,tB,!1),S.transparent===!0&&S.side===aU&&S.forceSinglePass===!1?(S.side=YU,S.needsUpdate=!0,He(S,F,T),S.side=be,S.needsUpdate=!0,He(S,F,T),S.side=aU):He(S,F,T)}this.compile=function(S,F,tB=null){tB===null&&(tB=S),J!==null&&J.renderStart(S,F,tB),M=AB.get(tB),M.init(F),u.push(M),tB.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),S!==tB&&S.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),J!==null&&J.updateLights(M.state.lightsArray),ZB=this.localClippingEnabled,P=nB.init(this.clippingPlanes,ZB),P===!0&&nB.setGlobalState(this.clippingPlanes,F),J!==null&&qB.render(M.state.shadowsArray,tB,F);let T=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let $B=H.material;if($B)if(Array.isArray($B))for(let yB=0;yB<$B.length;yB++){let SB=$B[yB];$A(SB,tB,F,H),T.add(SB)}else $A($B,tB,F,H),T.add($B)}),M=u.pop(),J!==null&&J.renderEnd(),T},this.compileAsync=function(S,F,tB=null){let T=this.compile(S,F,tB);return new Promise(H=>{function $B(){if(T.forEach(function(yB){let XB=vB.get(yB).currentProgram;(XB===void 0||XB.isReady())&&T.delete(yB)}),T.size===0){H(S);return}setTimeout($B,10)}AU.get("KHR_parallel_shader_compile")!==null?$B():setTimeout($B,10)})};let Le=null;function qA(S){Le&&Le(S)}function Os(){Be.stop()}function Di(){Be.start()}let Be=new F0;Be.setAnimationLoop(qA),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(S){Le=S,lB.setAnimationLoop(S),S===null?Be.stop():Be.start()},lB.addEventListener("sessionstart",Os),lB.addEventListener("sessionend",Di),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){dU("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;J!==null&&J.renderStart(S,F);let tB=lB.enabled===!0&&lB.isPresenting===!0,T=q!==null&&(b===null||tB)&&q.begin($,b);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lB.enabled===!0&&lB.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(lB.cameraAutoUpdate===!0&&lB.updateCamera(F),F=lB.getCamera()),S.isScene===!0&&S.onBeforeRender($,S,F,b),M=AB.get(S,u.length),M.init(F),M.state.textureUnits=UU.getTextureUnits(),u.push(M),hB.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?UB.setFromArrayCamera(F):E.setFromProjectionMatrix(hB,pi,F.reversedDepth),ZB=this.localClippingEnabled,P=nB.init(this.clippingPlanes,ZB),K=fB.get(S,m.length),K.init(),m.push(K),this.info.render.frame++,lB.enabled===!0&&lB.isPresenting===!0){let yB=$.xr.getDepthSensingMesh();yB!==null&&KA(yB,F,-1/0,$.sortObjects)}KA(S,F,0,$.sortObjects),K.finish(),J!==null&&J.updateLights(M.state.lightsArray),$.sortObjects===!0&&K.sort(uB,VB),PB=lB.enabled===!1||lB.isPresenting===!1||lB.hasDepthSensing()===!1,PB&&V.addToRenderList(K,S),this.info.autoReset===!0&&this.info.reset(),P===!0&&nB.beginShadows();let H=M.state.shadowsArray;if(qB.render(H,S,F),P===!0&&nB.endShadows(),(T&&q.hasRenderPass())===!1){let yB=K.opaque,SB=K.transmissive;if(M.setupLights(),F.isArrayCamera){let XB=F.cameras;if(SB.length>0)for(let YB=0,pU=XB.length;YB<pU;YB++){let RU=XB[YB];ve(yB,SB,S,RU)}PB&&V.render(S);for(let YB=0,pU=XB.length;YB<pU;YB++){let RU=XB[YB];na(K,S,RU,RU.viewport)}}else SB.length>0&&ve(yB,SB,S,F),PB&&V.render(S),na(K,S,F)}b!==null&&f===0&&(UU.updateMultisampleRenderTarget(b),UU.updateRenderTargetMipmap(b)),T&&q.end($),S.isScene===!0&&S.onAfterRender($,S,F),NB.resetDefaultState(),y=-1,W=null,u.pop(),u.length>0?(M=u[u.length-1],UU.setTextureUnits(M.state.textureUnits),P===!0&&nB.setGlobalState($.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?K=m[m.length-1]:K=null,J!==null&&J.renderEnd()};function KA(S,F,tB,T){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)tB=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let yB=F.isArrayCamera?UB:E;if(!S.frustumCulled||S.intersectsFrustum(yB)){T&&OB.setFromMatrixPosition(S.matrixWorld).applyMatrix4(hB);let SB=kB.update(S),XB=S.material;XB.visible&&K.push(S,SB,XB,tB,OB.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let yB=F.isArrayCamera?UB:E;if(!S.frustumCulled||S.intersectsFrustum(yB)){let SB=kB.update(S),XB=S.material;if(T&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),OB.copy(S.boundingSphere.center)):(SB.boundingSphere===null&&SB.computeBoundingSphere(),OB.copy(SB.boundingSphere.center)),OB.applyMatrix4(S.matrixWorld).applyMatrix4(hB)),Array.isArray(XB)){let YB=SB.groups;for(let pU=0,RU=YB.length;pU<RU;pU++){let HB=YB[pU],MU=XB[HB.materialIndex];MU&&MU.visible&&K.push(S,SB,MU,tB,OB.z,HB,F)}}else XB.visible&&K.push(S,SB,XB,tB,OB.z,null,F)}}}let $B=S.children;for(let yB=0,SB=$B.length;yB<SB;yB++)KA($B[yB],F,tB,T)}function na(S,F,tB,T){let{opaque:H,transmissive:$B,transparent:yB}=S;M.setupLightsView(tB),P===!0&&nB.setGlobalState($.clippingPlanes,tB),T&&MB.viewport(v.copy(T)),H.length>0&&Te(H,F,tB),$B.length>0&&Te($B,F,tB),yB.length>0&&Te(yB,F,tB),MB.buffers.depth.setTest(!0),MB.buffers.depth.setMask(!0),MB.buffers.color.setMask(!0),MB.setPolygonOffset(!1)}function ve(S,F,tB,T){if((tB.isScene===!0?tB.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[T.id]===void 0){let HB=AU.has("EXT_color_buffer_half_float")||AU.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[T.id]=new Ut(1,1,{generateMipmaps:!0,type:HB?Jt:Qt,minFilter:zi,samples:Math.max(4,IU.samples),stencilBuffer:A,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$U.workingColorSpace})}let $B=M.state.transmissionRenderTarget[T.id],yB=T.viewport||v;$B.setSize(yB.z*$.transmissionResolutionScale,yB.w*$.transmissionResolutionScale);let SB=$.getRenderTarget(),XB=$.getActiveCubeFace(),YB=$.getActiveMipmapLevel();$.setRenderTarget($B),$.getClearColor(w),Y=$.getClearAlpha(),Y<1&&$.setClearColor(16777215,.5),$.clear(),PB&&V.render(tB);let pU=$.toneMapping;$.toneMapping=ki;let RU=T.viewport;if(T.viewport!==void 0&&(T.viewport=void 0),M.setupLightsView(T),P===!0&&nB.setGlobalState($.clippingPlanes,T),Te(S,tB,T),UU.updateMultisampleRenderTarget($B),UU.updateRenderTargetMipmap($B),AU.has("WEBGL_multisampled_render_to_texture")===!1){let HB=!1;for(let MU=0,DU=F.length;MU<DU;MU++){let EU=F[MU],{object:bU,geometry:Kt,material:wB,group:zt}=EU;if(wB.side===aU&&bU.layers.test(T.layers)){let fU=wB.side;wB.side=YU,wB.needsUpdate=!0,gA(bU,tB,T,Kt,wB,zt),wB.side=fU,wB.needsUpdate=!0,HB=!0}}HB===!0&&(UU.updateMultisampleRenderTarget($B),UU.updateRenderTargetMipmap($B))}$.setRenderTarget(SB,XB,YB),$.setClearColor(w,Y),RU!==void 0&&(T.viewport=RU),$.toneMapping=pU}function Te(S,F,tB){let T=F.isScene===!0?F.overrideMaterial:null;for(let H=0,$B=S.length;H<$B;H++){let yB=S[H],{object:SB,geometry:XB,group:YB}=yB,pU=yB.material;pU.allowOverride===!0&&T!==null&&(pU=T),SB.layers.test(tB.layers)&&gA(SB,F,tB,XB,pU,YB)}}function gA(S,F,tB,T,H,$B){J!==null&&H.isNodeMaterial&&J.setObject(S,H),S.onBeforeRender($,F,tB,T,H,$B),S.modelViewMatrix.multiplyMatrices(tB.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender($,F,tB,T,S,$B),H.transparent===!0&&H.side===aU&&H.forceSinglePass===!1?(H.side=YU,H.needsUpdate=!0,$.renderBufferDirect(tB,F,T,H,S,$B),H.side=be,H.needsUpdate=!0,$.renderBufferDirect(tB,F,T,H,S,$B),H.side=aU):$.renderBufferDirect(tB,F,T,H,S,$B),S.onAfterRender($,F,tB,T,H,$B)}function Ue(S){let F=0;for(let tB of S)tB.texture!==null&&F++;return F}function He(S,F,tB){F.isScene!==!0&&(F=LB);let T=vB.get(S),H=M.state.lights,$B=M.state.shadowsArray,yB=H.state.version,SB=rB.getParameters(S,H.state,$B,F,tB,M.state.lightProbeGridArray),XB=rB.getProgramCacheKey(SB),YB=T.programs;T.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,T.fog=F.fog;let pU=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;T.envMap=O.get(S.envMap||T.environment,pU),T.envMapRotation=T.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,YB===void 0&&(S.addEventListener("dispose",KU),YB=new Map,T.programs=YB,T.programVariants=new Map);let RU=YB.get(XB);if(RU!==void 0){if(T.currentProgram===RU&&T.lightsStateVersion===yB)return X(S,SB),RU}else SB.uniforms=rB.getUniforms(S),J!==null&&S.isNodeMaterial&&J.build(S,tB,SB),S.onBeforeCompile(SB,$),RU=rB.acquireProgram(SB,XB),YB.set(XB,RU),T.uniforms=SB.uniforms;let HB=T.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(HB.clippingPlanes=nB.uniform),X(S,SB),T.needsLights=tU(S),T.lightsStateVersion=yB,T.needsLights&&(HB.ambientLightColor.value=H.state.ambient,HB.lightProbe.value=H.state.probe,HB.sunLights.value=H.state.sun,HB.sunLightShadows.value=H.state.sunShadow,HB.directionalLights.value=H.state.directional,HB.directionalLightShadows.value=H.state.directionalShadow,HB.spotLights.value=H.state.spot,HB.spotLightShadows.value=H.state.spotShadow,HB.rectAreaLights.value=H.state.rectArea,HB.ltc_1.value=H.state.rectAreaLTC1,HB.ltc_2.value=H.state.rectAreaLTC2,HB.pointLights.value=H.state.point,HB.pointLightShadows.value=H.state.pointShadow,HB.hemisphereLights.value=H.state.hemi,HB.sunShadowMatrix.value=H.state.sunShadowMatrix,HB.sunShadowCascade.value=H.state.sunShadowCascade,HB.directionalShadowMatrix.value=H.state.directionalShadowMatrix,HB.spotLightMatrix.value=H.state.spotLightMatrix,HB.spotLightMap.value=H.state.spotLightMap,HB.pointShadowMatrix.value=H.state.pointShadowMatrix),T.numLightProbeGrids=Ue(M.state.lightProbeGridArray),T.currentProgram=RU,T.uniformsList=null,RU}function ys(S,F,tB,T,H){let $B=vB.get(S),yB=$B.currentProgram.id+","+T+","+H,SB=$B.programVariants.get(yB);return SB===void 0?(SB=He(S,F,tB),$B.programVariants.set(yB,SB)):($B.currentProgram=SB,$B.uniformsList=null,$B.outputColorSpace=T,$B.toneMapping=H),SB}function bs(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=ms.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function X(S,F){let tB=vB.get(S);tB.outputColorSpace=F.outputColorSpace,tB.batching=F.batching,tB.batchingColor=F.batchingColor,tB.instancing=F.instancing,tB.instancingColor=F.instancingColor,tB.instancingMorph=F.instancingMorph,tB.skinning=F.skinning,tB.morphTargets=F.morphTargets,tB.morphNormals=F.morphNormals,tB.morphColors=F.morphColors,tB.morphTargetsCount=F.morphTargetsCount,tB.numClippingPlanes=F.numClippingPlanes,tB.numIntersection=F.numClipIntersection,tB.vertexAlphas=F.vertexAlphas,tB.vertexTangents=F.vertexTangents,tB.toneMapping=F.toneMapping}function IB(S,F,tB,T,H){F.isScene!==!0&&(F=LB),UU.resetTextureUnits();let $B=F.fog,yB=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,SB=b===null?$.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:$U.workingColorSpace,XB=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,YB=O.get(T.envMap||yB,XB),pU=T.vertexColors===!0&&!!tB.attributes.color&&tB.attributes.color.itemSize===4,RU=!!tB.attributes.tangent&&(!!T.normalMap||T.anisotropy>0),HB=!!tB.morphAttributes.position,MU=!!tB.morphAttributes.normal,DU=!!tB.morphAttributes.color,EU=ki;T.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(EU=$.toneMapping);let bU=tB.morphAttributes.position||tB.morphAttributes.normal||tB.morphAttributes.color,Kt=bU!==void 0?bU.length:0,wB=vB.get(T),zt=M.state.lights;if(P===!0&&(ZB===!0||S!==W)){let vU=S===W&&T.id===y;nB.setState(T,S,vU)}let fU=!1,we=!1;T.version===wB.__version?wB.needsLights&&wB.lightsStateVersion!==zt.state.version||H.isBatchedMesh&&wB.batching===!1||!H.isBatchedMesh&&wB.batching===!0||H.isBatchedMesh&&wB.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&wB.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&wB.instancing===!1||!H.isInstancedMesh&&wB.instancing===!0||H.isSkinnedMesh&&wB.skinning===!1||!H.isSkinnedMesh&&wB.skinning===!0||H.isInstancedMesh&&wB.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&wB.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&wB.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&wB.instancingMorph===!1&&H.morphTexture!==null||wB.envMap!==YB||T.fog===!0&&wB.fog!==$B||wB.numClippingPlanes!==void 0&&(wB.numClippingPlanes!==nB.numPlanes||wB.numIntersection!==nB.numIntersection)||wB.vertexAlphas!==pU||wB.vertexTangents!==RU||wB.morphTargets!==HB||wB.morphNormals!==MU||wB.morphColors!==DU||wB.morphTargetsCount!==Kt||wB.numLightProbeGrids!==Ue(M.state.lightProbeGridArray)?fU=!0:(wB.outputColorSpace!==SB||wB.toneMapping!==EU)&&(we=!0):(fU=!0,wB.__version=T.version);let gt=wB.currentProgram;(fU===!0||we===!0)&&(gt=we===!0?ys(T,F,H,SB,EU):He(T,F,H),J&&T.isNodeMaterial&&J.onUpdateProgram(T,gt,wB));let aa=!1,Re=!1,Qe=!1,JU=gt.getUniforms(),ut=wB.uniforms;if(MB.useProgram(gt.program)&&(aa=!0,Re=!0,Qe=!0),T.id!==y&&(y=T.id,Re=!0),aa||W!==S){MB.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),JU.setValue(L,"projectionMatrix",S.projectionMatrix),JU.setValue(L,"viewMatrix",S.matrixWorldInverse);let ht=JU.map.cameraPosition;ht!==void 0&&ht.setValue(L,EB.setFromMatrixPosition(S.matrixWorld)),IU.logarithmicDepthBuffer&&JU.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(T.isMeshPhongMaterial||T.isMeshToonMaterial||T.isMeshLambertMaterial||T.isMeshBasicMaterial||T.isMeshStandardMaterial||T.isShaderMaterial)&&JU.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),W!==S&&(W=S,Re=!0,Qe=!0)}if(wB.needsLights&&(zt.state.sunShadowMap.length>0&&JU.setValue(L,"sunShadowMap",zt.state.sunShadowMap,UU),zt.state.directionalShadowMap.length>0&&JU.setValue(L,"directionalShadowMap",zt.state.directionalShadowMap,UU),zt.state.spotShadowMap.length>0&&JU.setValue(L,"spotShadowMap",zt.state.spotShadowMap,UU),zt.state.pointShadowMap.length>0&&JU.setValue(L,"pointShadowMap",zt.state.pointShadowMap,UU)),H.isSkinnedMesh){JU.setOptional(L,H,"bindMatrix"),JU.setOptional(L,H,"bindMatrixInverse");let vU=H.skeleton;vU&&(vU.boneTexture===null&&vU.computeBoneTexture(),JU.setValue(L,"boneTexture",vU.boneTexture,UU))}H.isBatchedMesh&&(JU.setOptional(L,H,"batchingTexture"),JU.setValue(L,"batchingTexture",H._matricesTexture,UU),JU.setOptional(L,H,"batchingIdTexture"),JU.setValue(L,"batchingIdTexture",H._indirectTexture,UU),JU.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&JU.setValue(L,"batchingColorTexture",H._colorsTexture,UU));let Ri=tB.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&sB.update(H,tB,gt),(Re||wB.receiveShadow!==H.receiveShadow)&&(wB.receiveShadow=H.receiveShadow,JU.setValue(L,"receiveShadow",H.receiveShadow)),(T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial)&&T.envMap===null&&F.environment!==null&&(ut.envMapIntensity.value=F.environmentIntensity),ut.dfgLUT!==void 0&&(ut.dfgLUT.value=J1()),Re){if(JU.setValue(L,"toneMappingExposure",$.toneMappingExposure),wB.needsLights&&jB(ut,Qe),$B&&T.fog===!0&&CB.refreshFogUniforms(ut,$B),CB.refreshMaterialUniforms(ut,T,dB,pB,M.state.transmissionRenderTarget[S.id]),wB.needsLights&&wB.numLightProbeGrids>0){let vU=l,ht=0;for(let te of M.state.lightProbeGridArray)te.texture!==null&&(vU.textures[ht]=te.texture,vU.min[ht]=te.boundingBox.min,vU.max[ht]=te.boundingBox.max,vU.resolution[ht]=te.resolution,ht++);for(let te in vU)vU[te].length=ht;ut.probesSH.value=vU.textures,ut.probesMin.value=vU.min,ut.probesMax.value=vU.max,ut.probesResolution.value=vU.resolution}ms.upload(L,bs(wB),ut,UU)}if(T.isShaderMaterial&&T.uniformsNeedUpdate===!0&&(ms.upload(L,bs(wB),ut,UU),T.uniformsNeedUpdate=!1),T.isSpriteMaterial&&JU.setValue(L,"center",H.center),JU.setValue(L,"modelViewMatrix",H.modelViewMatrix),JU.setValue(L,"normalMatrix",H.normalMatrix),JU.setValue(L,"modelMatrix",H.matrixWorld),T.uniformsGroups!==void 0){let vU=T.uniformsGroups;for(let ht=0,te=vU.length;ht<te;ht++){let Ch=vU[ht];QB.update(Ch,gt),QB.bind(Ch,gt)}}return gt}function jB(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function tU(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return f},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(S,F,tB){let T=vB.get(S);T.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,T.__autoAllocateDepthBuffer===!1&&(T.__useRenderToTexture=!1),vB.get(S.texture).__webglTexture=F,vB.get(S.depthTexture).__webglTexture=T.__autoAllocateDepthBuffer?void 0:tB,T.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let tB=vB.get(S);tB.__webglFramebuffer=F,tB.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,tB=0){b=S,z=F,f=tB;let T=null,H=!1,$B=!1;if(S){let SB=vB.get(S);if(SB.__useDefaultFramebuffer!==void 0){MB.bindFramebuffer(L.FRAMEBUFFER,SB.__webglFramebuffer),v.copy(S.viewport),BB.copy(S.scissor),aB=S.scissorTest,MB.viewport(v),MB.scissor(BB),MB.setScissorTest(aB),y=-1;return}else if(SB.__webglFramebuffer===void 0)UU.setupRenderTarget(S);else if(SB.__hasExternalTextures)UU.rebindTextures(S,vB.get(S.texture).__webglTexture,vB.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let pU=S.depthTexture;if(SB.__boundDepthTexture!==pU){if(pU!==null&&vB.has(pU)&&(S.width!==pU.image.width||S.height!==pU.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");UU.setupDepthRenderbuffer(S)}}let XB=S.texture;(XB.isData3DTexture||XB.isDataArrayTexture||XB.isCompressedArrayTexture)&&($B=!0);let YB=vB.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(YB[F])?T=YB[F][tB]:T=YB[F],H=!0):S.samples>0&&UU.useMultisampledRTT(S)===!1?T=vB.get(S).__webglMultisampledFramebuffer:Array.isArray(YB)?T=YB[tB]:T=YB,v.copy(S.viewport),BB.copy(S.scissor),aB=S.scissorTest}else v.copy(RB).multiplyScalar(dB).floor(),BB.copy(FB).multiplyScalar(dB).floor(),aB=gB;if(tB!==0&&(T=N),MB.bindFramebuffer(L.FRAMEBUFFER,T)&&MB.drawBuffers(S,T),MB.viewport(v),MB.scissor(BB),MB.setScissorTest(aB),H){let SB=vB.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,SB.__webglTexture,tB)}else if($B){let SB=F;for(let XB=0;XB<S.textures.length;XB++){let YB=vB.get(S.textures[XB]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+XB,YB.__webglTexture,tB,SB)}}else if(S!==null&&tB!==0){let SB=vB.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,SB.__webglTexture,tB)}y=-1};function SU(S){let F=vB.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=IU.textureFormatReadable(S.format),F.__typeReadable=IU.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,tB,T,H,$B,yB,SB=0){if(!(S&&S.isWebGLRenderTarget)){dU("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let XB=vB.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&yB!==void 0&&(XB=XB[yB],Array.isArray(XB)&&(XB=XB[0])),XB){MB.bindFramebuffer(L.FRAMEBUFFER,XB);try{let YB=S.textures[SB],pU=YB.format,RU=YB.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+SB);let HB=SU(YB);if(HB.__formatReadable===!1){dU("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(HB.__typeReadable===!1){dU("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-T&&tB>=0&&tB<=S.height-H&&L.readPixels(F,tB,T,H,xB.convert(pU),xB.convert(RU),$B)}finally{let YB=b!==null?vB.get(b).__webglFramebuffer:null;MB.bindFramebuffer(L.FRAMEBUFFER,YB)}}},this.readRenderTargetPixelsAsync=async function(S,F,tB,T,H,$B,yB,SB=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let XB=vB.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&yB!==void 0&&(XB=XB[yB],Array.isArray(XB)&&(XB=XB[0])),XB)if(F>=0&&F<=S.width-T&&tB>=0&&tB<=S.height-H){MB.bindFramebuffer(L.FRAMEBUFFER,XB);let YB=S.textures[SB],pU=YB.format,RU=YB.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+SB);let HB=SU(YB);if(HB.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(HB.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let MU=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,MU),L.bufferData(L.PIXEL_PACK_BUFFER,$B.byteLength,L.STREAM_READ),L.readPixels(F,tB,T,H,xB.convert(pU),xB.convert(RU),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let DU=b!==null?vB.get(b).__webglFramebuffer:null;MB.bindFramebuffer(L.FRAMEBUFFER,DU);let EU=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await o0(L,EU,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,MU),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,$B),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(MU),L.deleteSync(EU),$B}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,tB=0){let T=Math.pow(2,-tB),H=Math.floor(S.image.width*T),$B=Math.floor(S.image.height*T),yB=F!==null?F.x:0,SB=F!==null?F.y:0;UU.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,tB,0,0,yB,SB,H,$B),MB.unbindTexture()},this.copyTextureToTexture=function(S,F,tB=null,T=null,H=0,$B=0){let yB,SB,XB,YB,pU,RU,HB,MU,DU,EU=S.isCompressedTexture?S.mipmaps[$B]:S.image;if(tB!==null)yB=tB.max.x-tB.min.x,SB=tB.max.y-tB.min.y,XB=tB.isBox3?tB.max.z-tB.min.z:1,YB=tB.min.x,pU=tB.min.y,RU=tB.isBox3?tB.min.z:0;else{let JU=Math.pow(2,-H);yB=Math.floor(EU.width*JU),SB=Math.floor(EU.height*JU),S.isDataArrayTexture?XB=EU.depth:S.isData3DTexture?XB=Math.floor(EU.depth*JU):XB=1,YB=0,pU=0,RU=0}T!==null?(HB=T.x,MU=T.y,DU=T.z):(HB=0,MU=0,DU=0);let bU=xB.convert(F.format),Kt=xB.convert(F.type),wB;F.isData3DTexture?(UU.setTexture3D(F,0),wB=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(UU.setTexture2DArray(F,0),wB=L.TEXTURE_2D_ARRAY):(UU.setTexture2D(F,0),wB=L.TEXTURE_2D),MB.activeTexture(L.TEXTURE0),MB.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),MB.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),MB.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let zt=MB.getParameter(L.UNPACK_ROW_LENGTH),fU=MB.getParameter(L.UNPACK_IMAGE_HEIGHT),we=MB.getParameter(L.UNPACK_SKIP_PIXELS),gt=MB.getParameter(L.UNPACK_SKIP_ROWS),aa=MB.getParameter(L.UNPACK_SKIP_IMAGES);MB.pixelStorei(L.UNPACK_ROW_LENGTH,EU.width),MB.pixelStorei(L.UNPACK_IMAGE_HEIGHT,EU.height),MB.pixelStorei(L.UNPACK_SKIP_PIXELS,YB),MB.pixelStorei(L.UNPACK_SKIP_ROWS,pU),MB.pixelStorei(L.UNPACK_SKIP_IMAGES,RU);let Re=S.isDataArrayTexture||S.isData3DTexture,Qe=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let JU=vB.get(S),ut=vB.get(F),Ri=vB.get(JU.__renderTarget),vU=vB.get(ut.__renderTarget);MB.bindFramebuffer(L.READ_FRAMEBUFFER,Ri.__webglFramebuffer),MB.bindFramebuffer(L.DRAW_FRAMEBUFFER,vU.__webglFramebuffer);for(let ht=0;ht<XB;ht++)Re&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vB.get(S).__webglTexture,H,RU+ht),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vB.get(F).__webglTexture,$B,DU+ht)),L.blitFramebuffer(YB,pU,YB+yB,pU+SB,HB,MU,HB+yB,MU+SB,L.DEPTH_BUFFER_BIT,L.NEAREST);MB.bindFramebuffer(L.READ_FRAMEBUFFER,null),MB.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||vB.has(S)){let JU=vB.get(S),ut=vB.get(F);MB.bindFramebuffer(L.READ_FRAMEBUFFER,g),MB.bindFramebuffer(L.DRAW_FRAMEBUFFER,G);for(let Ri=0;Ri<XB;Ri++)Re?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,JU.__webglTexture,H,RU+Ri):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,JU.__webglTexture,H),Qe?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.__webglTexture,$B,DU+Ri):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ut.__webglTexture,$B),H!==0?L.blitFramebuffer(YB,pU,YB+yB,pU+SB,HB,MU,HB+yB,MU+SB,L.COLOR_BUFFER_BIT,L.NEAREST):Qe?L.copyTexSubImage3D(wB,$B,HB,MU,DU+Ri,YB,pU,yB,SB):L.copyTexSubImage2D(wB,$B,HB,MU,YB,pU,yB,SB);MB.bindFramebuffer(L.READ_FRAMEBUFFER,null),MB.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Qe?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(wB,$B,HB,MU,DU,yB,SB,XB,bU,Kt,EU.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(wB,$B,HB,MU,DU,yB,SB,XB,bU,EU.data):L.texSubImage3D(wB,$B,HB,MU,DU,yB,SB,XB,bU,Kt,EU):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,$B,HB,MU,yB,SB,bU,Kt,EU.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,$B,HB,MU,EU.width,EU.height,bU,EU.data):L.texSubImage2D(L.TEXTURE_2D,$B,HB,MU,yB,SB,bU,Kt,EU);MB.pixelStorei(L.UNPACK_ROW_LENGTH,zt),MB.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fU),MB.pixelStorei(L.UNPACK_SKIP_PIXELS,we),MB.pixelStorei(L.UNPACK_SKIP_ROWS,gt),MB.pixelStorei(L.UNPACK_SKIP_IMAGES,aa),$B===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&L.generateMipmap(wB),MB.unbindTexture()},this.initRenderTarget=function(S){vB.get(S).__webglFramebuffer===void 0&&UU.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?UU.setTextureCube(S,0):S.isData3DTexture?UU.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?UU.setTexture2DArray(S,0):UU.setTexture2D(S,0),MB.unbindTexture()},this.resetState=function(){z=0,f=0,b=null,MB.reset(),NB.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(B){this._outputColorSpace=B;let U=this.getContext();U.drawingBufferColorSpace=$U._getDrawingBufferColorSpace(B),U.unpackColorSpace=$U._getUnpackColorSpace()}};var ZU={uT:{value:0},uSuong:{value:new TB},uSuongN:{value:new TB},uMat:{value:.01},uNangTroi:{value:new _(-.5,.1,-1).normalize()},uCam:{value:new _},uNguoi:{value:new _},uDau:{value:Array.from({length:6},()=>new GU(0,0,0,0))},uGio:{value:.4},uRim:{value:new TB},uTuyet:{value:0},uRung:{value:0}},Xt=`
uniform vec3 uSuong,uSuongN,uNangTroi,uCam; uniform float uMat;
vec3 suong(vec3 c, vec3 w){ vec3 v=w-uCam; float d=length(v); v/=d; float x=max(d-15.,0.); float f=1.-exp(-pow(x*uMat,1.25)); f=max(f, smoothstep(-2.3,-5.4,w.z)*.46*smoothstep(200.,30.,d)); f=max(f, smoothstep(9.,26.,uCam.y-w.y)*.85*smoothstep(140.,40.,d));
 float s=pow(max(dot(v,uNangTroi),0.),5.); return mix(c, mix(uSuong,uSuongN,s*.85), clamp(f,0.,1.)); }`;function zB(e,B={}){return e.onBeforeCompile=U=>{Object.assign(U.uniforms,ZU,B.u||{}),U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTG; uniform float uT,uGio; ${B.vDau||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${B.vThan||""}`).replace("#include <project_vertex>",`vec4 tgw=vec4(transformed,1.);
#ifdef USE_INSTANCING
 tgw=instanceMatrix*tgw;
#endif
 tgw=modelMatrix*tgw; ${B.vTG||""} vTG=tgw.xyz; vec4 mvPosition=viewMatrix*tgw; gl_Position=projectionMatrix*mvPosition;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTG; uniform float uT; uniform vec3 uRim; ${Xt} ${B.fDau||""}`).replace("#include <map_fragment>",`#include <map_fragment>
${B.fMau||""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${B.fNham||""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${B.fPhap||""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${B.fSang||""}`).replace("#include <opaque_fragment>",`{ vec3 nW=inverseTransformDirection(normal,viewMatrix); float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.); outgoingLight+=uRim*rm*(.35+.65*saturate(nW.y+.3))*${(B.rim??.6).toFixed(2)}; } ${B.fCuoi||""}
#include <opaque_fragment>
 gl_FragColor.rgb=${B.kS===void 0?"suong(gl_FragColor.rgb,vTG)":`mix(gl_FragColor.rgb,suong(gl_FragColor.rgb,vTG),${B.kS.toFixed(2)})`};`)},e.customProgramCacheKey=()=>B.ten||"chung",e}var N1="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",qd=(e,B)=>new gU({vertexShader:N1,fragmentShader:e,uniforms:B,depthTest:!1,depthWrite:!1,toneMapped:!1}),Kd=class{constructor(B){this.r=B,this.canh=new Ne,this.cam=new hA(-1,1,1,-1,0,1),this.o=new cB(new rt(2,2)),this.o.frustumCulled=!1,this.canh.add(this.o),this.msaa=4,this.muc=[],this.xuong=qd("varying vec2 v; uniform sampler2D a; uniform vec2 p; uniform float dau; void main(){ vec3 c=texture2D(a,v).rgb*4.; c+=(texture2D(a,v+p*vec2(1,1)).rgb+texture2D(a,v+p*vec2(-1,1)).rgb+texture2D(a,v+p*vec2(1,-1)).rgb+texture2D(a,v+p*vec2(-1,-1)).rgb); c/=8.; if(dau>.5) c=min(c,vec3(14.)); gl_FragColor=vec4(c,1.); }",{a:{value:null},p:{value:new mB},dau:{value:0}}),this.len=qd("varying vec2 v; uniform sampler2D a,b; uniform vec2 p; uniform float k; void main(){ vec3 c=vec3(0.); for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){ float w=(i==0?2.:1.)*(j==0?2.:1.); c+=texture2D(a,v+p*vec2(i,j)).rgb*w; } gl_FragColor=vec4(mix(texture2D(b,v).rgb,c/16.,k),1.); }",{a:{value:null},b:{value:null},p:{value:new mB},k:{value:.6}}),this.tia=qd("varying vec2 v; uniform sampler2D a,z; uniform vec2 m; uniform float k; void main(){ vec2 d=(m-v)/28.; vec2 p=v; float w=1.; vec3 c=vec3(0.); float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5); p+=d*j; for(int i=0;i<28;i++){ if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.) c+=min(texture2D(a,p).rgb,vec3(3.))*step(.9999,texture2D(z,p).r)*w; w*=.955; p+=d; } gl_FragColor=vec4(c/28.*k,1.); }",{a:{value:null},z:{value:null},m:{value:new mB},k:{value:0}}),this.cuoi=qd(`varying vec2 v; uniform sampler2D a,b,mo,tia,z; uniform float sac,moXa,moGan,t,gan,xa,phoi,toi,rung,lech; uniform vec3 nang,ha,tia2; uniform vec2 kt;
 float sau(float d){ return gan*xa/(xa-d*(xa-gan)); }
 vec3 aces(vec3 x){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(B*x,0.,1.); }
 void main(){ vec2 q=v-.5; float r2=dot(q,q); vec2 ca=q*r2*lech; vec3 g0=texture2D(a,v).rgb, c=vec3(texture2D(a,v+ca).r,g0.g,texture2D(a,v-ca).b);
 if(sac>0.){ vec3 n1=texture2D(a,v+vec2(kt.x,0.)).rgb,n2=texture2D(a,v-vec2(kt.x,0.)).rgb,n3=texture2D(a,v+vec2(0.,kt.y)).rgb,n4=texture2D(a,v-vec2(0.,kt.y)).rgb; vec3 lo=min(g0,min(min(n1,n2),min(n3,n4))),hi=max(g0,max(max(n1,n2),max(n3,n4))); c=clamp(c+(g0*4.-n1-n2-n3-n4)*sac,lo*.86,hi*1.1); }
 float d=sau(texture2D(z,v).r); float m=smoothstep(34.,120.,d)*.8*moXa; m=max(m,smoothstep(10.5*moGan,7.*moGan,d)*.9); c=mix(c,texture2D(mo,v).rgb,m);
 c+=texture2D(b,v).rgb*.075; vec3 g=texture2D(tia,v).rgb; c+=g*tia2; c*=phoi; c=aces(c*1.16); c=mix(c,c*c*(3.-2.*c),.32);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.14); c=mix(c,c*nang,smoothstep(.25,.95,l)); c+=ha*(1.-smoothstep(0.,.45,l))*.5; c*=1.-r2*.75*smoothstep(.0,.5,r2+.12); c*=1.-toi;
 c=pow(clamp(c,0.,1.),vec3(1./2.2)); c+=(fract(sin(dot(gl_FragCoord.xy+fract(t)*91.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; gl_FragColor=vec4(c,1.); }`,{a:{value:null},b:{value:null},mo:{value:null},tia:{value:null},z:{value:null},t:{value:0},gan:{value:1},xa:{value:1},phoi:{value:1},toi:{value:0},rung:{value:0},lech:{value:.006},moXa:{value:1},moGan:{value:1},nang:{value:new TB(1,1,1)},ha:{value:new TB(0,0,0)},tia2:{value:new TB(1,1,1)},kt:{value:new mB},sac:{value:0}})}co(B,U){this.chinh?.dispose(),this.muc.forEach(s=>s.forEach(n=>n.dispose())),this.tt?.dispose();let t={type:Jt,depthBuffer:!1};this.chinh=new Ut(B,U,{type:Jt,samples:this.msaa,depthTexture:new Ni(B,U,ai)}),this.muc=[];let i=B,A=U;for(let s=0;s<6;s++)i=Math.max(2,i>>1),A=Math.max(2,A>>1),this.muc.push([new Ut(i,A,t),new Ut(i,A,t)]);this.tt=new Ut(Math.max(2,B>>2),Math.max(2,U>>2),t)}net(B){let U=this.cuoi.uniforms;U.kt.value.set(1/this.chinh.width,1/this.chinh.height),U.sac.value=B?.2:.12,U.lech.value=B?.002:.006}qua(B,U){this.o.material=B,this.r.setRenderTarget(U),this.r.render(this.canh,this.cam)}ve(B,U,t){let i=this.r,A=this.muc;i.setRenderTarget(this.chinh),i.render(B,U);let s=this.chinh.texture,n=this.xuong.uniforms,a=this.len.uniforms;A.forEach(([c],h)=>{n.a.value=s,n.p.value.set(1/c.width,1/c.height).multiplyScalar(.5),n.dau.value=h===0?1:0,this.qua(this.xuong,c),s=c.texture});let r=A[5][0].texture;for(let c=4;c>=0;c--)a.a.value=r,a.b.value=A[c][0].texture,a.p.value.set(1/A[c+1][0].width,1/A[c+1][0].height),a.k.value=.68,this.qua(this.len,A[c][1]),r=A[c][1].texture;let d=this.tia.uniforms;d.a.value=A[1][0].texture,d.z.value=this.chinh.depthTexture,d.m.value.copy(t.vt),d.k.value=t.k,this.qua(this.tia,this.tt);let o=this.cuoi.uniforms;o.a.value=this.chinh.texture,o.b.value=r,o.mo.value=A[1][0].texture,o.tia.value=this.tt.texture,o.z.value=this.chinh.depthTexture,o.gan.value=U.near,o.xa.value=U.far,o.t.value=ZU.uT.value,this.qua(this.cuoi,null)}};function BZ(e=256){let B=(n,a)=>{let r=Array.from({length:n*n},(d,o)=>{let c=Math.sin(o*127.1+a*311.7)*43758.5453;return c-Math.floor(c)});return(d,o)=>{d*=n,o*=n;let c=Math.floor(d),h=Math.floor(o),p=d-c,I=o-h;p=p*p*(3-2*p),I=I*I*(3-2*I);let Z=(k,x)=>r[(c+k)%n+(h+x)%n*n];return(Z(0,0)*(1-p)+Z(1,0)*p)*(1-I)+(Z(0,1)*(1-p)+Z(1,1)*p)*I}},U=[4,8,16,32,64].map((n,a)=>[B(n,a+1),.5**a]),t=B(128,9),i=new Float32Array(e*e),A=new Uint8Array(e*e*4);for(let n=0;n<e;n++)for(let a=0;a<e;a++){let r=0,d=0;for(let[o,c]of U)r+=o(a/e,n/e)*c,d+=c;i[a+n*e]=r/d}for(let n=0;n<e;n++)for(let a=0;a<e;a++){let r=(a+n*e)*4,d=i[(a+1)%e+n*e]-i[(a+e-1)%e+n*e],o=i[a+(n+1)%e*e]-i[a+(n+e-1)%e*e];A[r]=128+d*900,A[r+1]=128+o*900,A[r+2]=Math.max(0,Math.min(255,(i[a+n*e]-.2)/.6*255)),A[r+3]=t(a/e,n/e)*255}let s=new je(A,e,e);return s.wrapS=s.wrapT=PA,s.magFilter=Mt,s.minFilter=zi,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var Q=e=>new TB(e),VU=(e,B,U)=>new _(e,B,U).normalize(),j1=[{tren:Q("#3f86c9"),giua:Q("#a9cfe0"),duoi:Q("#ffe2ad"),mt:Q("#fff0c4"),tia:.62,dMT:VU(-.62,.17,-1),suong:Q("#c3d5de"),suongN:Q("#ffdca0"),mat:.0105,den:Q("#ffe0b0"),kDen:4.4,dDen:VU(-.6,.66,.42),hT:Q("#9fc6f0"),hD:Q("#a5794e"),kH:.95,sao:0,may:Q("#fff4e2"),mayT:Q("#9fb6d4"),rim:Q("#ffd9a0"),phoi:.98,nang:Q("#fff6e6"),ha:Q("#0b1420"),xa:Q("#7f9fc0")},{tren:Q("#4a3c86"),giua:Q("#c8688f"),duoi:Q("#ffae62"),mt:Q("#ffcf87"),tia:.8,dMT:VU(.5,.075,-1),suong:Q("#b0789d"),suongN:Q("#ffa964"),mat:.013,den:Q("#ffb070"),kDen:4.3,dDen:VU(.66,.52,.42),hT:Q("#a57fd0"),hD:Q("#8a4a50"),kH:.95,sao:.12,may:Q("#ffc7a6"),mayT:Q("#7b5f9f"),rim:Q("#ff9f6e"),phoi:.98,nang:Q("#ffeedd"),ha:Q("#170c22"),xa:Q("#7c5a92")},{tren:Q("#071736"),giua:Q("#1c4676"),duoi:Q("#5f9cc0"),mt:Q("#dcecff"),tia:.3,dMT:VU(-.36,.34,-1),suong:Q("#2f6088"),suongN:Q("#8fc0dd"),mat:.013,den:Q("#bcd8ff"),kDen:3.4,dDen:VU(-.55,.7,.42),hT:Q("#5f95d2"),hD:Q("#2c3f66"),kH:1.15,sao:1,may:Q("#93b9d8"),mayT:Q("#1d3a63"),rim:Q("#9fd4ff"),phoi:1.12,nang:Q("#eaf4ff"),ha:Q("#06101f"),xa:Q("#234a72")},{tren:Q("#4c7fd0"),giua:Q("#f0b3c0"),duoi:Q("#ffe9b8"),mt:Q("#fff3cf"),tia:.75,dMT:VU(.42,.13,-1),suong:Q("#e6c3c9"),suongN:Q("#ffe3ad"),mat:.0095,den:Q("#ffe2b8"),kDen:3.7,dDen:VU(.72,.6,.3),hT:Q("#a9bff5"),hD:Q("#c08a86"),kH:.8,sao:.06,may:Q("#fff1e6"),mayT:Q("#c79bb8"),rim:Q("#ffdcb4"),phoi:.94,nang:Q("#fff7ea"),ha:Q("#140f20"),xa:Q("#a98fb8")}],G1=[{tren:Q("#4fb9cf"),giua:Q("#b4ecdf"),duoi:Q("#ffe3c4"),mt:Q("#ffe6b8"),tia:.2,dMT:VU(-.5,.2,-1),suong:Q("#8fdcd8"),suongN:Q("#ffd9ae"),mat:.0042,den:Q("#ffeccb"),kDen:4.7,dDen:VU(-.5,.72,.44),hT:Q("#a9dff0"),hD:Q("#7fb39f"),kH:1.05,sao:0,may:Q("#ffffff"),mayT:Q("#a4d3d8"),rim:Q("#ffe2bd"),phoi:1,nang:Q("#fffaf0"),ha:Q("#08201f"),xa:Q("#7fb8b8")},{tren:Q("#5a3fb0"),giua:Q("#9a7bea"),duoi:Q("#c9b2ff"),mt:Q("#d9c8ff"),tia:1.15,dMT:VU(.3,.42,-1),suong:Q("#3a2a78"),suongN:Q("#8f78e6"),mat:.017,den:Q("#c9b6ff"),kDen:2.7,dDen:VU(.4,.8,.42),hT:Q("#7a66d8"),hD:Q("#1f6f86"),kH:1.2,sao:0,may:Q("#c7b3ff"),mayT:Q("#5a49a8"),rim:Q("#9fe8ff"),phoi:1.12,nang:Q("#f0eaff"),ha:Q("#0a0820"),xa:Q("#5c4aa8")},{tren:Q("#3a0d0a"),giua:Q("#a3301a"),duoi:Q("#ff9a3c"),mt:Q("#ffb054"),tia:1,dMT:VU(-.25,.2,-1),suong:Q("#3a1520"),suongN:Q("#d2552a"),mat:.015,den:Q("#ffdcb8"),kDen:3.4,dDen:VU(-.5,.74,.44),hT:Q("#8f6a88"),hD:Q("#e8602a"),kH:.95,sao:0,may:Q("#ffb35a"),mayT:Q("#b32c10"),rim:Q("#ff8a3c"),phoi:1.06,nang:Q("#fff0dc"),ha:Q("#1c0606"),xa:Q("#7a2416")},{tren:Q("#050b1e"),giua:Q("#141a3c"),duoi:Q("#6e3222"),mt:Q("#7f8fbd"),tia:.18,dMT:VU(.4,.36,-1),suong:Q("#1c2040"),suongN:Q("#5a3436"),mat:.0098,den:Q("#cfdcff"),kDen:3.1,dDen:VU(.6,.7,.42),hT:Q("#5fb8a8"),hD:Q("#c2582c"),kH:.95,sao:1,may:Q("#2c2a40"),mayT:Q("#9a3a16"),rim:Q("#b6ffd9"),phoi:1.1,nang:Q("#f2f4ff"),ha:Q("#070818"),xa:Q("#1b1c38")}],z1=[{tren:Q("#0a86c2"),giua:Q("#4fcbe0"),duoi:Q("#ffeec4"),mt:Q("#fff2c8"),tia:.35,dMT:VU(-.5,.3,-1),suong:Q("#7fd0de"),suongN:Q("#ffe2ac"),mat:.0046,den:Q("#fff0d2"),kDen:4.5,dDen:VU(-.5,.72,.44),hT:Q("#a8e0f2"),hD:Q("#c98a5a"),kH:1,sao:0,trang:0,may:Q("#ffffff"),mayT:Q("#a9dbe6"),rim:Q("#ffe9c4"),phoi:.98,nang:Q("#fffaf0"),ha:Q("#06202a"),xa:Q("#74bfc6")},{tren:Q("#5b4fc4"),giua:Q("#c48fe0"),duoi:Q("#ffd6be"),mt:Q("#ffe3c0"),tia:.5,dMT:VU(.45,.12,-1),suong:Q("#b58fdc"),suongN:Q("#ffc6ba"),mat:.0066,den:Q("#ffe4d8"),kDen:3.8,dDen:VU(.55,.68,.44),hT:Q("#b4a4f0"),hD:Q("#b06e96"),kH:.8,sao:0,trang:0,may:Q("#ffd0e4"),mayT:Q("#b093dd"),rim:Q("#ffd6ea"),phoi:.98,nang:Q("#fff4f2"),ha:Q("#160e2c"),xa:Q("#9d88cc")},{tren:Q("#060f2e"),giua:Q("#12275a"),duoi:Q("#2f4f8c"),mt:Q("#fff0a8"),tia:.12,dMT:VU(.2,.17,-1),suong:Q("#1a2c5c"),suongN:Q("#4a5a92"),mat:.0095,den:Q("#d6e2ff"),kDen:3.1,dDen:VU(-.4,.72,.5),hT:Q("#6283d6"),hD:Q("#b05c2e"),kH:1.05,sao:.8,trang:1,may:Q("#2b3f74"),mayT:Q("#16244e"),rim:Q("#a9bcff"),phoi:1.12,nang:Q("#f6f2ff"),ha:Q("#050a1c"),xa:Q("#16275a")},{tren:Q("#4f9fe8"),giua:Q("#a9d6f4"),duoi:Q("#ffdcc4"),mt:Q("#fff2c4"),tia:.6,dMT:VU(-.3,.15,-1),suong:Q("#cfd6f0"),suongN:Q("#ffe0c0"),mat:.0052,den:Q("#fff0d8"),kDen:3.7,dDen:VU(.5,.7,.44),hT:Q("#cfe0ff"),hD:Q("#ff9a8c"),kH:.85,sao:0,trang:0,may:Q("#fff6ee"),mayT:Q("#e3a9bd"),rim:Q("#ffe6d8"),phoi:.9,nang:Q("#fffaf4"),ha:Q("#140f20"),xa:Q("#a9a6d6")}],f1={3:[z1,[[56,14],[115,14],[178,11]]],1:[j1,[[40,20],[94,18],[146,18]]],2:[G1,[[44,12],[101,10],[162,14]]]};function O1(e,B,U=1){let[t,i]=f1[U],A=0,s=0;i.forEach(([r,d],o)=>{e>=r+d?A=o+1:e>=r&&(A=o,s=(e-r)/d)}),s=s*s*(3-2*s);let n=t[A],a=t[Math.min(3,A+1)];for(let r in n){let d=n[r];typeof d=="number"?B[r]=d+(a[r]-d)*s:(B[r]||(B[r]=d.clone()),B[r].copy(d).lerp(a[r],s),d.isVector3&&B[r].normalize())}return B.chang=A+s,B}var Tc="float bm(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(bm(i),bm(i+vec2(1,0)),f.x),mix(bm(i+vec2(0,1)),bm(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ float a=0.,w=.5; for(int i=0;i<5;i++){ a+=nh(p)*w; p=p*2.03+17.1; w*=.5; } return a; }",Tn=class{constructor(B,U=1){this.so=U,this.t={};let t=this.u={tren:{value:Q("#000")},giua:{value:Q("#000")},duoi:{value:Q("#000")},mt:{value:Q("#000")},may:{value:Q("#000")},mayT:{value:Q("#000")},xa:{value:Q("#000")},sao:{value:0},trang:{value:0},xanh:{value:U===2?1:0},dMT:{value:new _},cy:{value:0},...ZU};this.vom=new cB(new zU(900,48,32),new gU({side:YU,depthWrite:!1,toneMapped:!1,uniforms:t,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`varying vec3 d; uniform vec3 tren,giua,duoi,mt,may,mayT,dMT; uniform vec3 uSuong; uniform float sao,uT,xanh,trang; ${Tc}
 void main(){ vec3 n=normalize(d); float h=n.y; vec3 k=mix(duoi,giua,smoothstep(-.02,.2,h)); k=mix(k,tren,smoothstep(.14,.75,h)); k=mix(k,mix(uSuong,may,.35),smoothstep(0.,-.12,h)); float s=max(dot(n,dMT),0.); k+=mt*(pow(s,9.)*.28+pow(s,60.)*.42)*(1.-.8*trang); float mo9=0.; float dia=smoothstep(.99905,.99935,s); k=mix(k,mt*7.,dia*(1.-trang)); if(trang>.01){ vec3 X=normalize(cross(vec3(0.,1.,0.),dMT)),Y=cross(dMT,X); vec2 m9=vec2(dot(n,X),dot(n,Y))/.150; float r9=length(m9); float bi=fb(m9*2.3+5.)*.7+fb(m9*6.+1.)*.3; vec3 mg=mix(vec3(.86,.62,.24),vec3(1.22,1.02,.56),smoothstep(.36,.62,bi)); mg*=1.-.28*r9*r9; k+=mt*exp(-max(r9-1.,0.)*2.2)*.13*trang; mo9=smoothstep(1.01,.985,r9)*step(.5,s)*trang; k=mix(k,mg,mo9); }
 if(sao>.01&&dot(n,dMT)<mix(2.,.987,trang)){ vec2 q=vec2(atan(n.x,-n.z),n.y)*62.; vec2 i=floor(q); float r=bm(i); vec2 f=fract(q)-.5-(vec2(bm(i+3.),bm(i+7.))-.5)*.7; float st=smoothstep(.09,.0,length(f))*step(.86,r)*(.5+.5*sin(uT*2.+r*90.)); k+=vec3(.9,.95,1.)*st*sao*smoothstep(.02,.35,h)*(.6+r*2.); vec2 g=vec2(n.x*2.2-n.y*1.3,n.y*2.+n.x); float nn=fb(g*3.); k+=vec3(.25,.36,.62)*sao*exp(-pow((g.y-.9-nn*.4)*2.6,2.))*nn*.55;
  float a=exp(-pow((h-.36-.09*sin(n.x*5.+uT*.12))*7.,2.)); float b=.5+.5*sin(n.x*42.+fb(vec2(n.x*7.,uT*.14))*9.); if(xanh<.5) k+=mix(vec3(.12,.9,.62),vec3(.35,.4,1.),smoothstep(.3,.5,h))*a*(.35+.65*b)*sao*.34*step(.5,sao)*(1.-trang); else for(int i=0;i<3;i++){ float fi=float(i), ch=.13+fi*.10+.05*sin(n.x*(4.+fi)+uT*.10+fi*2.)+.02*sin(n.x*13.-uT*.2); float t=(h-ch)/(.20+fi*.05); float man=smoothstep(-.05,.02,t)*exp(-max(t,0.)*3.2); float soc=.45+.55*fb(vec2(n.x*34.+fi*7.+sin(h*9.)*.6,uT*.22+fi)); float dam=smoothstep(.30,.62,fb(vec2(n.x*2.6+fi*5.,uT*.05))); k+=mix(mix(vec3(.10,1.,.45),vec3(.10,.85,.75),fi*.5),vec3(.75,.22,.85),smoothstep(.15,.85,t))*man*soc*dam*sao*1.05; } }
 float hh=max(h,.012); vec2 p=n.xz/(hh+.16)*1.15; p.x+=uT*.006; float f=fb(p*1.5+vec2(0.,uT*.002)); float m=smoothstep(.47,.74,f)*smoothstep(.015,.14,h); float f2=fb(p*1.5+dMT.xz*.18+vec2(0.,uT*.002)); float ls=clamp(.55+(f-f2)*3.2,0.,1.); vec3 mc=mix(mayT,may,ls)+mt*pow(s,14.)*.7*(1.-.85*trang); k=mix(k,mc,m*.86*(1.-.82*mo9)*(1.-.4*trang)); gl_FragColor=vec4(k,1.); }`})),this.vom.renderOrder=-10,this.vom.frustumCulled=!1,B.add(this.vom);let i=new rt(1,1,200,110);i.rotateX(-Math.PI/2),i.translate(0,0,-.5),this.bien=new cB(i,new gU({toneMapped:!1,uniforms:t,transparent:!0,vertexShader:`varying vec3 w; varying float cao; varying vec3 nn; uniform float uT,cy; ${Tc} float ca(vec2 p){ p+=vec2(uT*.35,0.); float a=nh(p*.028)*.55+nh(p*.066+9.)*.28+nh(p*.15+4.)*.13+nh(p*.36)*.05; a=pow(a,1.5); return a*24.; }
 void main(){ vec2 p=vec2(position.x*(260.+(-position.z)*1500.), position.z*position.z*-760.-26.); vec2 q=p+vec2(cameraPosition.x*.6,0.); float h=ca(q), e=1.6+(-p.y)*.012; cao=h/16.; nn=normalize(vec3(h-ca(q+vec2(e,0.)),e*1.0,h-ca(q+vec2(0.,e)))); w=vec3(p.x+cameraPosition.x,cy+h,p.y+max(0.,cameraPosition.z-20.)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`varying vec3 w; varying float cao; varying vec3 nn; uniform vec3 may,mayT,mt,dMT; ${Xt} void main(){ vec3 n=normalize(nn); vec3 l=normalize(dMT+vec3(0.,.25,0.)); float a=dot(n,l)*.5+.5; float s=pow(max(dot(normalize(w-uCam),dMT),0.),8.); vec3 k=mix(mayT,may,smoothstep(.3,.95,a)*.75+cao*.4)+mt*s*(.25+cao*.7); float d=length(w-uCam); float f=1.-exp(-pow(d*.0028,1.5)); k=mix(k,mix(uSuong,uSuongN,.35+s*.6),f*.92); gl_FragColor=vec4(k,smoothstep(43.,65.,uCam.z-w.z)); }`})),this.bien.frustumCulled=!1,this.bien.renderOrder=-4,B.add(this.bien),this.nui=[],[[-190,38,.55,3],[-330,66,.72,11],[-560,105,.86,23]].forEach(([A,s,n,a],r)=>{let c=[],h=[],p=[];for(let k=0;k<=220;k++){let x=(k/220-.5)*1500,R=0,l=1,K=.007+r*.001;for(let M=0;M<5;M++){let m=x*K+a*(M+1)*3.1,u=Math.floor(m),q=m-u,$=N=>{let g=Math.sin(N*91.7+M*13.1+a)*43758.5;return g-Math.floor(g)},C=q*q*(3-2*q),J=$(u)*(1-C)+$(u+1)*C;R+=l*(1-Math.abs(J*2-1)),l*=.5,K*=2.05}R=Math.max(4,(R-.55)*s),c.push(x,R,0,x,-500,0),p.push(R/s,0),k<220&&h.push(k*2,k*2+1,k*2+2,k*2+2,k*2+1,k*2+3)}let I=new rU;I.setAttribute("position",new _B(c,3)),I.setAttribute("h",new _B(p,1)),I.setIndex(h);let Z=new cB(I,new gU({toneMapped:!1,uniforms:{...t,mo:{value:n},cao:{value:s}},vertexShader:"varying vec3 w; attribute float h; varying float hh; void main(){ hh=h; w=position; vec4 q=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 w; varying float hh; uniform vec3 xa,duoi,giua,may; uniform float mo,cao; ${Tc} void main(){ float r=fb(vec2(w.x*.035+w.y*.03,w.y*.05)); float r2=fb(vec2(w.x*.035+w.y*.03+.25,w.y*.05+.1)); float s=clamp(.5+(r-r2)*3.,0.,1.); vec3 k=xa*(.62+.5*s); float t=smoothstep(cao*.52,cao*.72,w.y+(r-.5)*cao*.5); k=mix(k,mix(xa*1.15,may,.35+.6*s),t*.9); k=mix(k,mix(giua,duoi,.55),mo*.72+(1.-smoothstep(-20.,cao*.45,w.y))*.28); gl_FragColor=vec4(k,1.); }`}));Z.position.set(0,0,A),Z.frustumCulled=!1,Z.renderOrder=-6-r,B.add(Z),this.nui.push([Z,A])})}mot(B,U,t){let i=O1(U,this.t,this.so),A=this.u;for(let n of["tren","giua","duoi","mt","may","mayT","xa"])A[n].value.copy(i[n]);A.sao.value=i.sao,A.trang.value=i.trang||0,A.dMT.value.copy(i.dMT),ZU.uNangTroi.value.copy(i.dMT),ZU.uSuong.value.copy(i.suong),ZU.uSuongN.value.copy(i.suongN),ZU.uMat.value=i.mat,ZU.uRim.value.copy(i.rim);let s=B.position.y-17-Math.min(26,U*.17);A.cy.value=s;for(let[n,a]of this.nui)n.position.y=s+8+a/-560*6-U*.12,n.position.x=B.position.x*.9;return i}};var UZ=self.__B["cu-bin.bin"];var jt={V:12931,F:37839,ten:["hong","lung1","lung2","co","dau","tay1T","tay2T","banT","duiT","cangT","chanT","tay1P","tay2P","banP","duiP","cangP","chanP","ta0","ta1","ta2","ta3"],cha:[-1,0,1,2,3,2,5,6,0,8,9,2,11,12,0,14,15,0,0,0,0],J:[[.0058,.8942,-.0545],[.0058,1.1281,-.0237],[.0058,1.3251,.0021],[.0058,1.5098,.0264],[.0058,1.5552,.06],[.1852,1.3954,-.0572],[.3772,1.1346,-.1036],[.5519,.8708,.0115],[.0986,.8342,-.0466],[.1238,.5033,.0095],[.1395,.1678,-.0699],[-.1705,1.3954,-.0758],[-.372,1.1346,-.1762],[-.5577,.8876,-.1051],[-.0871,.8342,-.0624],[-.1186,.5033,-.0154],[-.139,.1678,-.0932],[.13,.8942,.09],[-.13,.8942,.09],[.13,.8942,-.1],[-.13,.8942,-.1]],D:[[.0058,1.1281,-.0237],[.0058,1.3251,.0021],[.0058,1.5098,.0264],[.0058,1.5552,.06],[.0058,1.9063,.1263],[.3772,1.1346,-.1036],[.5519,.8708,.0115],[.7282,.7442,.0886],[.1238,.5033,.0095],[.1395,.1678,-.0699],[.2324,.03,.1301],[-.372,1.1346,-.1762],[-.5577,.8876,-.1051],[-.7135,.729,-.0747],[-.1186,.5033,-.0154],[-.139,.1678,-.0932],[-.2319,.03,.1068],[.13,.3942,.09],[-.13,.3942,.09],[.13,.3942,-.1],[-.13,.3942,-.1]]};var tZ=self.__B["cu-jpg.jpg"];var iZ=self.__B["dau-bin.bin"];var eZ=self.__B["dau-jpg.jpg"];var{sin:lt,cos:Ee,min:gd,max:ke,abs:Cd,PI:fi,exp:AZ,atan2:sZ,hypot:Hc,acos:DS,sign:BJ}=Math,le=(e=0,B=0,U=0)=>new _(e,B,U),nZ=()=>new _U,wi=(e,B,U)=>e<B?B:e>U?U:e;function Qi(e){let B=new DataView(e.buffer,e.byteOffset,e.byteLength),U=B.getUint32(0,!0),t=B.getUint32(4,!0),i=new Float32Array(e.slice(8,8+U*32).buffer),A=new Uint32Array(e.slice(8+U*32,8+U*32+t*4).buffer),s=new rU;return s.setAttribute("position",new oU(i.subarray(0,U*3),3)),s.setAttribute("normal",new oU(i.subarray(U*3,U*6),3)),s.setAttribute("uv",new oU(i.subarray(U*6),2)),s.setIndex(new oU(A,1)),s}function Oi(e){let B=new Cn().load(e);return B.colorSpace=Ot,B.flipY=!1,B.anisotropy=8,B}var Hn=class{constructor(B=200,U=.6){this.p=le(),this.v=le(),this.k=B,this.d=U,this.moi=!0}mot(B,U,t=this.k,i=this.d){if(this.moi)return this.p.copy(B),this.moi=!1,this.p;let A=ke(1,Math.ceil(U*120)),s=U/A,n=2*i*Math.sqrt(t);for(let a=0;a<A;a++)this.v.x+=((B.x-this.p.x)*t-this.v.x*n)*s,this.v.y+=((B.y-this.p.y)*t-this.v.y*n)*s,this.v.z+=((B.z-this.p.z)*t-this.v.z*n)*s,this.p.addScaledVector(this.v,s);return this.p}},Sd=class{constructor(B){let U=UZ,t=jt.V,i=jt.F,A=new Float32Array(U.slice(0,t*32).buffer),s=new rU;s.setAttribute("position",new oU(A.subarray(0,t*3),3)),s.setAttribute("normal",new oU(A.subarray(t*3,t*6),3)),s.setAttribute("uv",new oU(A.subarray(t*6),2));let n=t*32;s.setAttribute("skinIndex",new oU(new Uint8Array(U.slice(n,n+=t*4)),4)),s.setAttribute("skinWeight",new oU(new Uint8Array(U.slice(n,n+=t*4)),4,!0)),s.setIndex(new oU(new Uint16Array(U.slice(n,n+i*2).buffer),1)),this.vl=zB(new JB({map:Oi(tZ),roughness:.78}),{ten:"cu",rim:1.1,fMau:"diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.92))*1.08;"}),this.goc=new DB,B.add(this.goc),this.J=jt.J.map(o=>le(...o)),this.D=jt.D.map(o=>le(...o)),this.i=Object.fromEntries(jt.ten.map((o,c)=>[o,c])),this.x=jt.ten.map(()=>new es),jt.cha.forEach((o,c)=>{o<0?this.x[c].position.copy(this.J[c]):(this.x[c].position.copy(this.J[c]).sub(this.J[o]),this.x[o].add(this.x[c]))}),this.wq=this.x.map(nZ);let a=this.luoi=new an(s,this.vl);a.add(this.x[0]),a.bind(new rn(this.x)),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,this.goc.add(a);let r=Qi(iZ),d=this.dau=new cB(r,zB(new JB({map:Oi(eZ),roughness:.62}),{ten:"dau",rim:.9,u:{gap:this.gap={value:0}},vDau:"varying vec3 vH; uniform float gap;",vThan:"vH=position; { float ca=smoothstep(.19,.05,position.y)*(1.-smoothstep(.02,.08,position.z)), a=gap*ca, cg=cos(a), sg=sin(a); vec2 q=transformed.yz-vec2(.185,-.05); transformed.yz=vec2(q.x*cg+q.y*sg,-q.x*sg+q.y*cg)+vec2(.185,-.05); }",fDau:"varying vec3 vH;",fMau:"float da=smoothstep(1.35,1.9,diffuseColor.r/max(diffuseColor.b,.001)); vec3 mau=vec3(.60,.32,.19)*(.8+.6*smoothstep(.0,.5,dot(diffuseColor.rgb,vec3(.5,.35,.15)))); diffuseColor.rgb=mix(diffuseColor.rgb,mau,da*.85*smoothstep(.10,-.06,vH.z)); diffuseColor.rgb*=1.12; vec2 mt=vec2(abs(vH.x-.001)-.078,vH.y-.287); float mr=length(mt); if(vH.z>.03){ diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.075,.02),smoothstep(.0205,.0185,mr)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.008),smoothstep(.0115,.0095,mr)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.4),smoothstep(.0055,.0040,length(vec2(vH.x-(vH.x>0.?.078:-.078)+.007,mt.y-.007)))); }"}));d.castShadow=d.receiveShadow=!0,this.x[this.i.dau].add(d),this.ganDau(d),this.xoay=1,this.ng=0,this.treo=0,this.lon=0,this.lonV=0,this.buocChan=0,this.lx={};for(let o of"TP")this.lx["tay"+o]=new Hn,this.lx["chan"+o]=new Hn;this.ta=[0,1,2,3].map(()=>new Hn(90,.35)),this.nem=0,this.nhin=le(1,0,0),this.tayThe=le(),this.hon=0,this.nhun=0,this.nhunV=0,this._=Array.from({length:14},()=>le()),this._q=Array.from({length:6},nZ),this.dt0=0}ganDau(B){let U=this.hopDau=new si().setFromBufferAttribute(B.geometry.attributes.position),t=.52/(U.max.y-U.min.y);B.scale.setScalar(t),B.position.set(0,-.175,.055);let i=zB(new JB({color:14673646,metalness:1,roughness:.16}),{ten:"guong",rim:1}),A=zB(new JB({color:2827040,roughness:.8}),{ten:"day",rim:.6}),s=new cB(new PU(1,.055,8,48),A);s.rotation.x=fi/2-.1,s.scale.set(.142,.178,.2),s.position.set(0,.425,-.03);let n=new DB,a=[[.012,-.002],[.03,.002],[.05,.012],[.066,.026],[.07,.025],[.068,.018],[.05,.002],[.012,-.01]].map(o=>new mB(...o)),r=new cB(new wt(a,36),i),d=new cB(new he(.013,16),new Wt({color:1182730}));r.rotation.x=fi/2,d.position.z=.001,n.add(r,d),n.position.set(0,.455,.15),n.rotation.x=-.35;for(let o of[s,r])o.castShadow=!0;B.add(s,n)}dat(B,U,t){let i=this.wq[B],A=this._[12].copy(this.D[B]).sub(this.J[B]).normalize();i.setFromUnitVectors(A,this._[13].copy(U).normalize()),t&&i.multiply(t)}vt(B){let U=jt.cha[B];return U<0?this.g0:(this._w[B]||(this._w[B]=le())).copy(this.J[B]).sub(this.J[U]).applyQuaternion(this.wq[U]).add(this.vtS[U])}chi(B,U,t,i){let A=this.vtS[B],s=this.J[U].distanceTo(this.J[B]),n=this.D[U].distanceTo(this.J[U]),a=this._[0].copy(t).sub(A),r=wi(a.length(),.08,s+n-.004);a.normalize();let d=wi((s*s+r*r-n*n)/(2*s*r),-1,1),o=Math.sqrt(1-d*d)*s,c=this._[1].copy(i).addScaledVector(a,-i.dot(a));c.lengthSq()<1e-5&&c.set(0,0,1),c.normalize();let h=this._[2].copy(A).addScaledVector(a,d*s).addScaledVector(c,o);this.dat(B,this._[3].copy(h).sub(A)),this.vtS[U].copy(this.J[U]).sub(this.J[B]).applyQuaternion(this.wq[B]).add(A),this.dat(U,this._[3].copy(A).addScaledVector(a,r).sub(this.vtS[U]))}mot(B,U,t){if(U<=0)return;let i=ZU.uT.value,A=B.r,s=A.tt==="can"&&A.cang&&B.dat<=0,n=B.dat>0,a=Y=>1-AZ(-U*Y),r=B.te>0,d=this.lx,o=this.i;this.xoay+=(B.huong-this.xoay)*a(11),this.treo+=((s?1:0)-this.treo)*a(s?14:9),this.nem=ke(0,this.nem-U*3.2);let c=0,h=A.moc,p=h.length?h[h.length-1].x:A.x,I=h.length?h[h.length-1].y:A.y;s?(c=-sZ(p-B.x,I-B.y),c=wi(c,-2.5,2.5)*.88):n?c=-B.vx*.03:c=-wi(B.vx*.03,-.4,.4),r&&(c=B.huong*-1.35*gd(1,B.te*4,(.95-B.te)*12));let Z=c-this.ng;for(;Z>fi;)Z-=2*fi;for(;Z<-fi;)Z+=2*fi;if(this.ng+=Z*a(r?20:11),n||s){let Y=Math.round(this.lon/(2*fi))*2*fi;this.lon+=(Y-this.lon)*a(16),this.lonV=0}else this.lon+=this.lonV*U,this.lonV*=AZ(-U*.5);n&&!this.datCu&&(this.nhunV-=gd(7,ke(0,-(this.vyCu||0))*.42)),this.datCu=n,this.vyCu=B.vy;let k=ke(1,Math.ceil(U*120));for(let Y=0;Y<k;Y++)this.nhunV+=(-this.nhun*260-this.nhunV*17)*U/k,this.nhun+=this.nhunV*U/k;this.nhun=wi(this.nhun,-.32,.12);let x=this.goc,R=.5+this.treo*.55,l=this._q[0].setFromAxisAngle(this._[4].set(0,1,0),this.xoay*1.08*(1-this.treo*.25)),K=this._q[1].setFromAxisAngle(this._[4].set(0,0,1),this.ng+this.lon);if(x.quaternion.copy(K).multiply(l),x.position.set(B.x,B.y,.12).sub(this._[4].set(0,R,0).applyQuaternion(x.quaternion)),this.lon%(2*fi)!==0&&!s){let Y=this._[4].set(0,.95-R,0);x.position.add(Y).sub(Y.applyQuaternion(x.quaternion))}x.updateMatrixWorld();let M=(this._m=this._m||new nU).copy(x.matrixWorld).invert(),m=(Y,eB)=>Y.copy(eB).applyMatrix4(M);this.vtS=this.vtS||this.x.map(()=>le()),this._w=this._w||[];let u=B.vx*B.ny-B.vy*B.nx,q=n?Cd(u):0;this.buocChan+=(n?u*B.huong:0)*U*3.9;let $=this.buocChan,C=gd(1,q/2.4),J=lt(i*2.1)*.012,N=this.vtS;N[0].copy(this.J[0]),N[0].y+=this.nhun*.8+Cd(Ee($))*.045*C-.035*C-(n?.03:0),N[0].x+=lt($)*.015*C;let g=this._e=this._e||new at,G=this.nem,z=n?.1+C*.12-this.nhun*1.4:s?-.12:.05;this.wq[0].setFromEuler(g.set(z*.4,lt($)*.12*C,0));for(let[Y,eB]of[["lung1",1],["lung2",1.7]]){let pB=o[Y];N[pB].copy(this.J[pB]).sub(this.J[jt.cha[pB]]).applyQuaternion(this.wq[jt.cha[pB]]).add(N[jt.cha[pB]]),N[pB].y+=J*eB,this.wq[pB].setFromEuler(g.set(z*(.5+eB*.35),-lt($)*.13*C*eB-G*.4*eB,s?lt(i*2.3)*.05:0))}let f=Y=>N[Y].copy(this.J[Y]).sub(this.J[jt.cha[Y]]).applyQuaternion(this.wq[jt.cha[Y]]).add(N[jt.cha[Y]]);f(o.co);let b=this._[5].set(t.nhin?.[0]??B.huong,t.nhin?.[1]??0,.35);s&&b.set(p-B.x,I-B.y,1.5),r&&b.set(lt(i*9),.6,1),this.nhin.lerp(b.normalize(),a(9));let y=this._[6].copy(this.nhin).applyQuaternion(this._q[2].copy(x.quaternion).invert()),W=wi(sZ(y.x,ke(.15,y.z)),-1,1),v=wi(-Math.asin(wi(y.y,-1,1)),-.75,.55);this.wq[o.co].setFromEuler(g.set(z*.5+v*.3,W*.35,0)),f(o.dau);let BB=t.rung?lt(i*60)*.06*t.rung:0;this.gap.value=v*.85*1.1,this.wq[o.dau].setFromEuler(g.set(v*.85+BB,W*.85,lt($)*.05*C+lt(i*1.3)*.02+BB));let aB=this._[7],w=this._[8];for(let Y of"TP"){let eB=Y==="T"?1:-1,pB=o["dui"+Y],dB=o["cang"+Y],uB=o["chan"+Y];f(pB);let VB=$+(Y==="T"?0:fi),RB=aB,FB=900,gB=1;if(n&&!r){let P=.13+.03*C;RB.set(eB*P,.17+ke(0,lt(VB+.6))*.2*C,0+Ee(VB)*.36*C+(C<.2?Y==="T"?.05:-.05:0)),RB.applyMatrix4(x.matrixWorld)}else if(s||r)RB.set(N[pB].x*1.25,N[pB].y-.66,-.06).applyMatrix4(x.matrixWorld),RB.x+=-B.vx*.045+lt(i*5.2+eB*1.4)*.09,RB.y+=gd(.3,Cd(B.vx)*.02)+ke(0,B.vy)*-.012,RB.z+=eB*.06,FB=120,gB=.28;else{let P=i*(B.vy>2?15:11)+eB*1.57;RB.set(N[pB].x*1.3,N[pB].y-.5+Ee(P)*.13,.05+lt(P)*.42).applyMatrix4(x.matrixWorld),RB.x-=B.vx*.012,RB.y-=B.vy*.012,FB=260,gB=.6}let E=d["chan"+Y].mot(RB,U,FB,gB);m(this._[9],E),w.set(eB*.18,0,1),this.chi(pB,dB,this._[9],w),N[uB].copy(this.J[uB]).sub(this.J[dB]).applyQuaternion(this.wq[dB]).add(N[dB]);let UB=this._[10];if(n&&!r){let P=ke(0,lt(VB+.6))*C;UB.set(this.D[uB].x-this.J[uB].x,-.13-P*.12,.26)}else UB.set(.02*eB,-.2,.2).applyQuaternion(this.wq[dB]).add(this._[11].set(0,.02,.05));this.dat(uB,UB)}for(let Y of"TP"){let eB=Y==="T"?1:-1,pB=o["tay1"+Y],dB=o["tay2"+Y],uB=o["ban"+Y];f(pB);let VB=aB,RB=260,FB=.7;w.set(eB*.7,-.5,-.6);let gB=B.huong>0==(Y==="P");if(s){let P=Hc(p-B.x,I-B.y)||1,ZB=Y==="P"?.98:.84;VB.set(B.x+(p-B.x)/P*ZB,B.y+(I-B.y)/P*ZB,.12+(Y==="P"?.05:-.03)),RB=1400,FB=1,w.set(eB*1,.1,-.2)}else if(r)VB.set(eB*.62,1.5,.2).applyMatrix4(x.matrixWorld);else if((G>0||A.tt==="bay"||A.tt==="can")&&!gB){if(VB.set(B.x+(A.x-B.x)*.02+A.dx*.68,B.y+.82+A.dy*.6,.3),A.tt==="can"){let P=Hc(p-B.x,I-B.y-.8)||1;VB.set(B.x+(p-B.x)/P*.62,B.y+.8+(I-B.y-.8)/P*.6,.3)}RB=1100}else if(n){if(!gB)VB.set(eB*.22,1.06+lt(i*2.1)*.012+Cd(Ee($))*.03*C,.42).applyMatrix4(x.matrixWorld);else{let P=$+(Y==="T"?fi:0);VB.set(eB*(.3+.04*C),.86+ke(0,Ee(P))*.12*C,Ee(P)*.34*C+.05).applyMatrix4(x.matrixWorld)}RB=300}else{let P=i*(B.vy>2?14:17)*-eB+eB;VB.set(eB*.46+Ee(P)*.12,1.42+lt(P)*.42,.18+Ee(P)*.36).applyMatrix4(x.matrixWorld),VB.y-=B.vy*.014,RB=330,FB=.55}let E=d["tay"+Y].mot(VB,U,RB,FB);this.chi(pB,dB,m(this._[9],E),w),N[uB].copy(this.J[uB]).sub(this.J[dB]).applyQuaternion(this.wq[dB]).add(N[dB]);let UB=this._[10];s?UB.set(p-B.x,I-B.y,0).applyQuaternion(this._q[2]):UB.copy(N[uB]).sub(N[dB]),this.dat(uB,UB),gB||this.tayThe.copy(N[uB]).addScaledVector(UB.normalize(),.12).applyMatrix4(x.matrixWorld)}for(let Y=0;Y<4;Y++){let eB=o["ta"+Y];f(eB);let pB=this._[9].copy(N[eB]).applyMatrix4(x.matrixWorld),dB=aB,uB=Y%2?-1:1,VB=Y<2?1:-1,RB=n?.1+C*.1*(Y%2?lt($):-lt($))*VB:.24;dB.set(uB*RB*.7,0,VB*RB).applyQuaternion(x.quaternion).add(pB);let FB=wi(-B.vy*.05,-.35,1.1);if(dB.x-=wi(B.vx*.055,-.6,.6)-(B.gioX||0)*.005+lt(i*9+Y)*.012*(1+Hc(B.vx,B.vy)*.14),dB.y-=.5*(1-FB*.75),FB>.3){let E=(FB-.3)*.5;dB.x+=uB*E*.6,dB.z+=VB*E*.4}this.ta[Y].mot(dB,U,n?150:100,.34);let gB=this._[10].copy(this.ta[Y].p).sub(pB).applyQuaternion(this._q[2]);gB.x+=uB*.03,VB>0&&gB.z<.02&&(gB.z=.02),VB<0&&gB.z>-.02&&(gB.z=-.02),this.dat(eB,gB)}for(let Y=0;Y<this.x.length;Y++){let eB=jt.cha[Y];eB<0?(this.x[Y].quaternion.copy(this.wq[Y]),this.x[Y].position.copy(N[Y])):this.x[Y].quaternion.copy(this._q[3].copy(this.wq[eB]).invert()).multiply(this.wq[Y])}}lonNhao(B){this.lonV=B}dat0(){for(let B in this.lx)this.lx[B].moi=!0;this.ta.forEach(B=>B.moi=!0),this.lon=0,this.lonV=0}tay2(B){return B.copy(this.lx.tayT.p).add(this.lx.tayP.p).multiplyScalar(.5)}};var{sin:IA,cos:aZ,PI:rZ,hypot:dZ,max:_1,min:F1}=Math,Jd=[[6.6,-.5,-.65,2.75,2.35,1.3],[7.4,.35,-3.4,4.4,1.6,1.4],[6.3,-1.8,2.75,3.7,1.5,1.7],[1.6,-2.55,3,2.9,1.45,1.7],[11.1,-2.7,2.9,2.8,1.4,1.7],[5.4,-3.35,4.35,3.5,1.5,1.8],[-2.6,-3.5,3.3,2.6,1.4,1.8],[10.2,-4.2,4.3,3,1.5,1.9],[.6,-4.5,4.7,3.3,1.5,2],[5.6,-5.3,5.6,3.6,1.5,2.2]],oZ=[[.1,0,.1,1.45,.72,.62],[-1.25,.2,-.35,.95,.6,.6],[1.3,.3,-.5,.95,.55,.65],[-.15,.46,-.85,1.15,.52,.7],[-1.35,.66,-1.2,.75,.42,.8],[.95,.76,-1.35,.85,.42,.9]],wc=(e,B)=>1+.06*IA(e*3+B)+.055*IA(e*7+B*2.3)+.03*IA(e*13+B*4.1),cZ=(e,B,U,t=0)=>U.some(([i,,A,s,n],a)=>{let r=(e-i)/(s+t),d=(B-A)/(n+t);return dZ(r,d)<wc(Math.atan2(d,r),a*1.7)});function Qc(e,B=1,U=144){let t=[],i=[],A=[],s=[],n=[],a=[],r=[[-1.1,-1],[-.62,-.8],[-.27,-.56],[-.04,-.33],[.1,-.15],[.17,0],[.09,.08],[-.05,.08],[-.14,0],[-.2,-.14]];e.forEach(([c,h,p,I,Z,k],x)=>{let R=x*1.7,l=t.length/3,K=r.length;r.forEach(([u,q],$)=>{for(let C=0;C<=U;C++){let J=C/U*2*rZ,N=wc(J,R),g=_1(0,-q),G=Math.abs(IA(J*11+R*3+IA(J*5)*.8)),z=(u+($<7?.26*G*(.12+F1(.55,g)):0))*B,f=q<-.14?q*k*(.72+.28*G):q*B;t.push(c+aZ(J)*(I*N+z),h+f+.03*B,p+IA(J)*(Z*N+z)),i.push(J*(I+Z)*.5/B+x*3,q<-.14?q:0,$>6?1:0)}});for(let u=0;u<K-1;u++)for(let q=0;q<U;q++){let $=l+u*(U+1)+q,C=$+U+1;A.push($,C,$+1,$+1,C,C+1)}let M=s.length/3,m=7;for(let u=0;u<=m;u++)for(let q=0;q<=U;q++){let $=q/U*2*rZ,C=wc($,R),J=1-(1-u/m)**1.5;s.push(c+aZ($)*(I*C-.1*B)*J,h,p+IA($)*(Z*C-.1*B)*J),n.push(J)}for(let u=0;u<m;u++)for(let q=0;q<U;q++){let $=M+u*(U+1)+q,C=$+U+1;a.push($,$+1,C,$+1,C+1,C)}});let d=new rU,o=new rU;d.setAttribute("position",new _B(t,3)),d.setAttribute("aB",new _B(i,3)),d.setIndex(A),d.computeVertexNormals();{let c=d.attributes.normal,h=U+1;for(let p=0;p<c.count;p+=h){let I=p,Z=p+U,k=c.getX(I)+c.getX(Z),x=c.getY(I)+c.getY(Z),R=c.getZ(I)+c.getZ(Z),l=dZ(k,x,R)||1;c.setXYZ(I,k/l,x/l,R/l),c.setXYZ(Z,k/l,x/l,R/l)}}return o.setAttribute("position",new _B(s,3)),o.setAttribute("aE",new _B(n,1)),o.setAttribute("normal",new _B(s.map((c,h)=>h%3===1?1:0),3)),o.setIndex(a),[d,o]}function hZ(e){let B={van:{value:e}},U=zB(new JB({roughness:.62,side:aU}),{ten:"hoda",rim:.5,u:B,vDau:"attribute vec3 aB; varying vec3 vB; varying float vNy;",vThan:"vB=aB; vNy=normal.y;",fDau:"varying vec3 vB; varying float vNy; uniform sampler2D van; float g_u;",fMau:`vec4 q1=texture2D(van,vec2(vB.x*.21,vTG.y*.13)),q2=texture2D(van,vTG.xz*.23+vTG.y*.1); float sau=-vB.y; vec3 kem=mix(vec3(.72,.54,.34),vec3(.94,.83,.64),smoothstep(.2,.7,q1.b)); kem=mix(kem,vec3(.78,.40,.17),smoothstep(.12,.7,sau+(q1.b-.5)*.8)*.85); kem=mix(kem,vec3(.40,.60,.50),smoothstep(.55,.95,sau+(q2.b-.5)*.8)*.6); kem=mix(kem,vec3(1.,.96,.86),smoothstep(.09,.0,sau)*.6); kem=mix(kem,vec3(.86,.56,.28),smoothstep(.52,.75,q2.b)*smoothstep(.0,.25,sau)*.5);
 float tr=texture2D(van,vec2(vB.x*.34,vTG.y*.045+uT*.16)).b*.6+texture2D(van,vec2(vB.x*.9,vTG.y*.10+uT*.31)).b*.4; float mang=smoothstep(.50,.72,texture2D(van,vec2(vB.x*.06,.37)).b); g_u=mang*(1.-vB.z)*smoothstep(1.,.7,sau); kem=mix(kem,vec3(.52,.80,.76),g_u*.35); kem=mix(kem,vec3(.96,1.02,1.01),g_u*smoothstep(.50,.68,tr)*.85); kem*=mix(1.,.5,smoothstep(.35,1.,sau)); kem*=(.70+.44*q2.b)*mix(vec3(.96,.86,.70),vec3(.86,.60,.36),smoothstep(.10,.55,sau)); if(vB.z>.5) kem=mix(kem,vec3(.55,.86,.82),smoothstep(.05,-.1,0.)); diffuseColor.rgb=kem;`,fNham:"roughnessFactor=mix(roughnessFactor,.12,g_u);",fPhap:"normal=normalize(normal+vec3(q1.rg-.5,0.)*.5);",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.09,.07);"}),t=zB(new JB({roughness:.07,side:aU}),{ten:"honuoc",rim:.35,u:B,vDau:"attribute float aE; varying float vE;",vThan:"vE=aE;",fDau:"varying float vE; uniform sampler2D van;",fMau:"vec4 s1=texture2D(van,vTG.xz*.17+uT*vec2(.021,.013)),s2=texture2D(van,vTG.xz*.41-uT*vec2(.017,.031)); float e=vE+(s1.b-.5)*.22; vec3 nc=mix(vec3(.012,.36,.45),vec3(.05,.62,.66),smoothstep(.15,.62,e)); nc=mix(nc,vec3(.42,.90,.84),smoothstep(.55,.93,e)); nc=mix(nc,vec3(.93,1.,.96),smoothstep(.93,1.02,e)); float ca=1.-abs(s1.b+s2.b-1.)*7.; nc+=vec3(.30,.42,.36)*smoothstep(.35,1.,ca)*smoothstep(.1,.7,vE); diffuseColor.rgb=nc;",fPhap:"normal=normalize(normal+(viewMatrix*vec4((s1.r-.5)+(s2.r-.5)*.7,0.,(s1.g-.5)+(s2.g-.5)*.7,0.)).xyz*.42);",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.20,.20);"});return{da:U,nuoc:t}}var xs=e=>()=>(e=e*16807%2147483647)/2147483647,{sin:xt,cos:Pt,PI:pZ,max:dJ,min:oJ,hypot:Pc,floor:Nd,abs:V1}=Math,jd={value:-99},Yc=["#25d8e8","#ff4fc3"];function mZ(e,B){let U=Array.from({length:8},(t,i)=>{let A=B.nam[i];return new GU(A?.x??0,A?.y??-999,A?.mau??0,A?.r??0)});e.ten="da2",e.u={...e.u,uLua:jd,uNam:{value:U},uNm:{value:Yc.map(t=>new TB(t))}},e.fDau+=" uniform float uLua; uniform vec4 uNam[8]; uniform vec3 uNm[2]; float g_z2,g_z3,g_z4,g_nut,g_mem;",e.fMau=`vec3 n0=normalize(vNg); g_a=ba(van,vTG,n0,.075); g_b=ba(van,vTG+3.,n0,.31); g_c=ba(van,mat3(.80,.60,0.,-.60,.80,0.,.28,.0,.96)*(vTG+vec3(g_b.b,g_b.r,g_b.g)*.55),n0,.83); g_n=vec3(g_b.rg-.5,0.)*1.1+vec3(g_a.rg-.5,0.)*.8; float y=vTG.y; g_vl=smoothstep(.34,.66,vVl+(vec4(g_b.b,g_b.r,g_b.g,g_b.b)-.5)*.55); g_n+=vec3(g_c.rg-.5,0.)*1.15*(1.-max(max(g_vl.y*.7,g_vl.z),max(vDo,vLoi)));
 float yy=y+(g_a.b-.5)*9.; float q2=smoothstep(48.,56.,yy),q3=smoothstep(103.,110.,yy),q4=smoothstep(163.,173.,yy); g_z2=q2*(1.-q3); g_z3=q3*(1.-q4); g_z4=q4; float z1=1.-q2;
 float lop=texture2D(van,vec2(vTG.x*.006+vTG.z*.01,y*.055+g_a.b*.09)).b; float bac=texture2D(van,vec2(vTG.x*.012+vTG.z*.015,y*.15+g_a.b*.14)).b; float ha=1.;
 vec3 d1=mix(vec3(.70,.50,.33),vec3(.94,.83,.66),smoothstep(.28,.6,bac)); d1=mix(d1,vec3(.95,.90,.82),smoothstep(.55,.85,lop)*.75); d1=mix(d1,vec3(.38,.66,.60),smoothstep(.6,.9,g_a.b)*.42); d1=mix(d1,vec3(.86,.52,.30),smoothstep(.7,.9,bac)*.35);
 vec3 d2=mix(vec3(.15,.085,.31),vec3(.36,.22,.62),smoothstep(.28,.75,lop*.55+g_a.b*.45)); d2=mix(d2,vec3(.50,.36,.80),smoothstep(.7,.95,bac)*.5);
 vec3 d3=mix(vec3(.085,.055,.058),vec3(.24,.155,.135),smoothstep(.3,.75,lop*.5+g_a.b*.5)); d3=mix(d3,vec3(.38,.25,.20),smoothstep(.7,.95,bac)*.5);
 vec3 d4=mix(vec3(.30,.215,.22),vec3(.56,.44,.40),smoothstep(.3,.7,lop)); vec3 da=d1*z1+d2*g_z2+d3*g_z3+d4*g_z4; da*=.72+.55*g_a.b; da*=.88+.24*g_b.b; da*=.93+.14*g_c.b; da*=.9+.2*g_c.a; da*=1.+clamp((g_c.g-g_c.r)*.55,-.16,.16);
 vec3 dt=mix(vec3(.035,.075,.09),vec3(.085,.15,.17),g_a.b)*z1+mix(vec3(.022,.022,.06),vec3(.06,.055,.13),g_a.b)*g_z2+mix(vec3(.018,.022,.036),vec3(.055,.062,.095),g_a.b)*g_z3+mix(vec3(.03,.03,.05),vec3(.09,.085,.12),g_a.b)*g_z4; dt*=.75+.5*g_b.b;
 float vach=texture2D(van,vec2(vTG.x*.32+vTG.z*.2,y*.012)).b; vec3 men=mix(vec3(.80,.76,.68),vec3(.93,.91,.86),smoothstep(.3,.7,vach)); men=mix(men,vec3(.84,.62,.30),smoothstep(.62,.95,g_a.b)*.45); float sx=smoothstep(-3.,-6.5,vTG.z); vec3 sau=mix(mix(vec3(.10,.045,.022),vec3(.34,.17,.06),smoothstep(.3,.75,g_b.b*.35+g_a.b*.25+texture2D(van,vTG.xy*.021+.3).b*.4)),mix(vec3(.075,.032,.022),vec3(.17,.085,.045),smoothstep(.1,.95,texture2D(van,vTG.xy*.013+.3).b)),sx); men=mix(men,mix(vec3(.72,.27,.26),vec3(.93,.52,.48),g_a.b),smoothstep(190.,186.,y+(g_a.b-.5)*5.)*smoothstep(-1.8,-2.8,vTG.z));
 vec3 kc=da; kc=mix(kc,dt,g_vl.x); kc=mix(kc,men,g_vl.z); kc=mix(kc,sau,g_vl.w); vec3 thit=mix(vec3(.62,.12,.11),vec3(.86,.29,.25),g_a.b); kc=mix(kc,thit,max(vDo,vLoi));
 float mem=1.-max(max(g_vl.x,g_vl.y),max(max(g_vl.z,g_vl.w),max(vDo,vLoi))); g_mem=mem; g_co=smoothstep(.5,.78,n0.y+(g_b.b-.5)*.5)*mem*(1.-g_z3); vec3 co=mix(vec3(.16,.34,.13),vec3(.46,.66,.28),g_b.b)*z1+mix(vec3(.02,.17,.20),vec3(.06,.46,.44),g_b.b)*g_z2; kc=mix(kc,co,g_co*(1.-g_z4)); float reu=smoothstep(.55,.8,g_a.b)*smoothstep(-.2,.6,n0.y)*mem; kc=mix(kc,vec3(.30,.50,.32)*z1+vec3(.05,.24,.34)*g_z2+kc*(g_z3+g_z4),reu*.5);
 g_tuyet=smoothstep(.36,.62,n0.y+(g_b.b-.5)*.45)*(1.-max(g_vl.z,max(g_vl.w,max(vDo,vLoi))))*g_z4*smoothstep(.3,.6,vAo); kc=mix(kc,vec3(.62,.58,.62),g_tuyet*.85);
 g_nut=smoothstep(.055,.0,abs(g_a.b-.5)+.4*abs(g_b.b-.5))*mem*(g_z3+g_z4*.35*smoothstep(190.,172.,y));
 kc*=1.-.58*g_z3*smoothstep(-1.6,-3.6,vTG.z); kc*=1.-.4*smoothstep(-1.5,-3.1,vTG.z)*smoothstep(.15,.7,n0.z)*(1.-max(g_vl.z,g_vl.w)); float ps=smoothstep(.02,.75,vPhong+(g_b.b-.5)*.25*step(.02,vPhong)); kc=mix(kc,mix(vec3(.75,.16,.12),vec3(.95,.09,.07),ps),ps*.9); float kh=mix(.42,1.,smoothstep(.2,.95,vAo)); kc*=mix(vec3(kh)*mix(vec3(1.05,.8,.72),vec3(1.),kh),vec3(1.),.12); diffuseColor.rgb=kc;`,e.fNham="roughnessFactor=mix(.9,.26+g_b.b*.3,g_vl.x); roughnessFactor=mix(roughnessFactor,.5,(1.-g_vl.x)*smoothstep(52.,44.,vTG.y)*.5); roughnessFactor=mix(roughnessFactor,.2+g_a.b*.22,g_vl.z); roughnessFactor=mix(roughnessFactor,.32,g_vl.w); roughnessFactor=mix(roughnessFactor,.3,max(vDo,vLoi)); roughnessFactor=mix(roughnessFactor,.8,g_tuyet); roughnessFactor=mix(roughnessFactor,.45,smoothstep(.1,.8,vPhong));",e.fSang=`totalEmissiveRadiance+=vec3(1.,.12,.05)*pow(max(vPhong,0.),1.6)*(.75+.35*sin(uT*30.))*1.25; totalEmissiveRadiance+=vec3(.8,.1,.06)*vDo*(.12+.14*(.5+.5*sin(uT*3.2))); totalEmissiveRadiance+=g_vl.z*vec3(.05,.035,.03); totalEmissiveRadiance+=g_vl.w*vec3(.35,.13,.02)*smoothstep(.7,.95,g_b.b)*.5*smoothstep(-4.,-1.,vTG.z);
 float nd=.62+.38*sin(uT*1.6+vTG.y*.35+g_a.b*9.); float sauz=smoothstep(-9.,1.,vTG.z)*.75+.25; totalEmissiveRadiance+=vec3(3.4,.72,.07)*g_nut*nd*sauz*(1.-smoothstep(.3,.8,vPhong));
 if(g_z2>.01){ vec3 as=vec3(0.); for(int i=0;i<8;i++){ vec3 d=vTG-vec3(uNam[i].x,uNam[i].y-.6,.4); as+=uNm[uNam[i].z>.5?1:0]*exp(-dot(d,d)*.045)*uNam[i].w; } totalEmissiveRadiance+=as*(diffuseColor.rgb*1.5+.012)*g_z2; totalEmissiveRadiance+=vec3(.25,.95,1.)*g_co*g_z2*.10; float tl=smoothstep(.80,.92,g_c.a)*step(.5,g_vl.x); totalEmissiveRadiance+=mix(vec3(.2,.9,1.),vec3(1.,.4,.9),step(.5,g_a.b))*tl*.55*g_z2*(.5+.5*sin(uT*1.4+g_a.g*40.)); }
 float gl=exp(-max(0.,vTG.y-uLua)*.19)*smoothstep(13.,3.,vTG.x)*step(uLua-3.,vTG.y)*step(90.,vTG.y); totalEmissiveRadiance+=vec3(1.,.27,.05)*(diffuseColor.rgb*1.5+.012)*gl*(1.15-.75*nn2.y)*(.9+.1*sin(uT*5.+vTG.x));`.replace("nn2.y","normalize(vNg).y")}var wn=(e,B,U,t="color",i=3)=>{let A=new rU;return A.setAttribute("position",new _B(e,3)),B&&A.setAttribute("normal",new _B(B,3)),U&&A.setAttribute(t,new _B(U,i)),B||A.computeVertexNormals(),A};function Dc(e,B,U,t){let i=[],A=[],s=[];for(let n=0;n<B;n++){let a=e()*6.28,r=e()*.17,d=Pt(a)*r,o=xt(a)*r,c=e()*6.28,h=U*(.55+e()*.6),p=.35+e()*.5,I=Pt(c),Z=xt(c),k=t*(.7+e()*.5),x=d,R=0,l=o,K=k;for(let M=1;M<=3;M++){let m=M/3,u=d+I*p*h*m*m*.7,q=o+Z*p*h*m*m*.7,$=h*m*(1-p*.22*m),C=k*(1-m*m);i.push(x-Z*K,R,l+I*K,x+Z*K,R,l-I*K,u-Z*C,$,q+I*C,u-Z*C,$,q+I*C,x+Z*K,R,l-I*K,u+Z*C,$,q-I*C);let J=(M-1)/3;s.push(J,J,m,m,J,m);for(let N=0;N<6;N++)A.push(I*.35,1,Z*.35+.35);x=u,R=$,l=q,K=C}}return wn(i,A,s,"aT",1)}function L1(e){let B=xs(e),U=[],t=[],i=[],A=(d,o,c)=>{d.forEach((h,p)=>{U.push(...h),i.push(...o[p]||o[0]),t.push(...c[p]||c[0])})},s=[],n=(B()-.5)*1.3,a=(d,o,c,h)=>{for(let I=0;I<6;I++){let Z=I/6*2*pZ,k=(I+1)/6*2*pZ,x=[.17,.085,.07],R=($,C,J)=>[$[0]+Pt(J)*C,$[1],$[2]+xt(J)*C],l=R(d,c,Z),K=R(d,c,k),M=R(o,h,Z),m=R(o,h,k),u=[Pt(Z),.2,xt(Z)],q=[Pt(k),.2,xt(k)];A([l,M,K],[x],[u,u,q]),A([K,M,m],[x],[q,u,q])}},r=[0,-.3,0];for(let d=1;d<=4;d++){let o=[xt(d*.8)*n*.35,d*.42,(B()-.5)*.2];a(r,o,.17-d*.022,.15-d*.022),r=o}for(let d=0;d<5;d++){let o=d/5*6.28+B(),c=.7+B()*.7,h=[r[0]+Pt(o)*c,r[1]+.45+B()*.7,r[2]+xt(o)*c*.7];a(r,h,.075,.03),s.push([...h,.62+B()*.3])}s.push([r[0],r[1]+1.15,r[2],.85]);for(let[d,o,c,h]of s){let p=new Gi(1,3),I=p.attributes.position;for(let Z=0;Z<I.count;Z+=3){let k=[],x=[],R=[];for(let l=0;l<3;l++){let K=I.getX(Z+l),M=I.getY(Z+l),m=I.getZ(Z+l),u=h*(1+.2*xt(K*7+d*5)*xt(M*8+o)+.12*xt(m*13+K*9));k.push([d+K*u,o+M*u*.78,c+m*u]);let q=.5+.5*M+(B()-.5)*.35;x.push([.62+.38*q,.2+.42*q,.36+.36*q]),R.push([K,M+.35,m])}A(k,x,R)}for(let Z=0;Z<74;Z++){let k=B()*6.28,x=B()*2-1,R=Math.sqrt(1-x*x),l=h*(1.02+B()*.16),K=[d+Pt(k)*R*l,o+x*l*.8,c+xt(k)*R*l],M=.042+B()*.04,m=B()*6.28,u=[Pt(m)*M,xt(m)*M,(B()-.5)*M],q=[-xt(m)*M,Pt(m)*M,(B()-.5)*M],$=B()<.3?[1,.86,.9]:[1,.52+B()*.2,.7],C=[Pt(k)*R,x+.3,xt(k)*R+.3];A([[K[0]-u[0],K[1]-u[1],K[2]-u[2]],[K[0]+q[0],K[1]+q[1],K[2]+q[2]],[K[0]+u[0],K[1]+u[1],K[2]+u[2]]],[$],[C]),A([[K[0]-u[0],K[1]-u[1],K[2]-u[2]],[K[0]+u[0],K[1]+u[1],K[2]+u[2]],[K[0]-q[0],K[1]-q[1],K[2]-q[2]]],[$],[C])}}return wn(U,t,i)}function v1(e){let B=xs(e),U=[],t=[],i=[];for(let A=0;A<5;A++){let s=(B()-.5)*.9,n=(B()-.5)*.7,a=.25+B()*.6,r=.12+B()*.17,d=(B()-.5)*.3,o=10,c=[[.035,0,0],[.03,a*.6,.15],[.03,a,.5],[r,a-.02,1],[r*.98,a+r*.18,.55],[r*.7,a+r*.55,.4],[r*.3,a+r*.74,.35],[0,a+r*.78,.35]];for(let h=0;h<c.length-1;h++)for(let p=0;p<o;p++){let I=p/o*6.283,Z=(p+1)/o*6.283,[k,x,R]=c[h],[l,K,M]=c[h+1],m=(q,$,C)=>[s+d*$+Pt(C)*q,$,n+xt(C)*q],u=h>3?.4+(h-3)*.25:h===2?-1:.1;for(let[q,$,C]of[[m(k,x,I),R,I],[m(l,K,I),M,I],[m(k,x,Z),R,Z],[m(k,x,Z),R,Z],[m(l,K,I),M,I],[m(l,K,Z),M,Z]])U.push(...q),i.push($),t.push(Pt(C),u,xt(C))}}return wn(U,t,i,"aS",1)}function ZZ(e){let B=xs(e),U=[],t=[];for(let i=0;i<6;i++){let A=(B()-.5)*.5,s=(B()-.5)*.4,n=.4+B()*1.1,a=.06+B()*.09,r=(B()-.5)*.9,d=(B()-.5)*.7,o=6,c=(h,p,I)=>[A+r*p+Pt(I)*h,p-.08,s+d*p+xt(I)*h];for(let h=0;h<o;h++){let p=h/o*6.283,I=(h+1)/o*6.283,Z=[c(a*.8,0,p),c(a,n*.7,p),c(a*.8,0,I),c(a,n*.7,I)],k=c(0,n,0);for(let[x,R]of[[Z[0],0],[Z[1],.7],[Z[2],0],[Z[2],0],[Z[1],.7],[Z[3],.7],[Z[1],.7],[k,1],[Z[3],.7]])U.push(...x),t.push(R)}}return wn(U,null,t,"aS",1)}function T1(e){let B=[],U=[],t=[];for(let i=0;i<7;i++){let A=(e()-.5)*.5,s=(e()-.5)*.4,n=.7+e()*1.3,a=.022+e()*.022,r=e()*6.28,d=A,o=s;for(let c=0;c<4;c++){let h=c/4,p=(c+1)/4,I=A+xt(r+p*3)*.06,Z=s+Pt(r+p*3)*.05,k=a*(1-h*.5)+0,x=a*(1-p*.82);B.push(d-k,-n*h,o,d+k,-n*h,o,I-x,-n*p,Z,I-x,-n*p,Z,d+k,-n*h,o,I+x,-n*p,Z),t.push(h,h,p,p,h,p);for(let R=0;R<6;R++)U.push(.2,.25,1);d=I,o=Z}}return wn(B,U,t,"aT",1)}function kZ(e,B,U){let t=xs(77),i=e.man.dh,A=new nU,s=new _U,n=new at,a=new _,r=new _,d=(b,y,W,v,BB={})=>{if(!W.length)return null;let aB=new it(b,y,W.length);return W.forEach((w,Y)=>{v(w,Y),aB.setMatrixAt(Y,A.compose(r,s,a))}),aB.receiveShadow=!0,aB.castShadow=!!BB.bong,aB.computeBoundingSphere(),aB.userData.tong=W.length,e.canh.add(aB),aB},o=Dc(t,9,.5,.024),c=zB(new JB({side:aU,roughness:.75}),{ten:"co-2",rim:.5,vDau:"attribute float aT; varying float vCao; varying vec3 vGoc; uniform vec3 uNguoi;",vTG:"vCao=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGoc=g0; float gi=sin(uT*1.7+g0.x*.5+g0.z*.4)*.5+sin(uT*3.9+g0.x*1.3)*.25; tgw.x+=(gi*.16*uGio+.05)*aT*aT; vec3 dn=g0-uNguoi; float dd=length(dn); if(dd<1.1) tgw.xyz+=normalize(dn+vec3(.001))*vec3(1.,.0,1.)*(1.1-dd)*.45*aT-vec3(0.,(1.1-dd)*.22*aT,0.);",fDau:"varying float vCao; varying vec3 vGoc; uniform sampler2D van;",u:{van:{value:U}},fMau:"float q=texture2D(van,vGoc.xz*.09+vGoc.y*.03).b; float hg=smoothstep(49.,54.,vGoc.y); vec3 k1=mix(vec3(.10,.26,.12),vec3(.01,.12,.17),hg), k2=mix(mix(vec3(.42,.72,.34),vec3(.80,.86,.42),q),mix(vec3(.05,.55,.60),vec3(.30,.90,.80),q),hg); diffuseColor.rgb=mix(k1,k2,vCao);",fSang:"totalEmissiveRadiance+=vec3(.05,.55,.62)*smoothstep(49.,54.,vGoc.y)*vCao*vCao*.5;",fCuoi:"outgoingLight*=mix(.55,1.,vCao);"}),h=new Map,p=[],I=[],Z=[],k=[];for(let[b,y,W,v]of B){if(y>168||v<.25)continue;let BB=t();if(y<5&&cZ(b,W,Jd.slice(0,2),.3))continue;let aB=y<50?1:y<106?2:3;if(aB===1&&BB<.006&&W<-2&&W>-8.5&&p.push([b,y,W]),aB===2&&(BB<.012&&(W<-1.4||W>.55)?I.push([b,y,W]):BB<.02&&W<-1.6&&Z.push([b,y,W])),aB===3&&BB<.014&&W<-1.5&&k.push([b,y,W]),aB===3||W<-7.5||t()>(W>-2?.5:.3)*(aB===2?.7:1))continue;let w=Nd(y/12);h.has(w)||h.set(w,[]),h.get(w).push([b,y,W])}for(let[b,y]of h)e.dai.push([d(o,c,y,([W,v,BB])=>{r.set(W+(t()-.5)*.25,v-.05,BB+(t()-.5)*.25),s.setFromEuler(n.set(0,t()*6.28,0));let aB=(.5+t()*.75)*(BB>.3?.62:1);a.set(aB,aB*(.8+t()*.5),aB)}),b*12]);e.dai2=[];let x=(b,y,W)=>{b&&(b.frustumCulled=!1,e.le.push(b),e.dai2.push([b,y,W]))},R=(b,y)=>{let W=[];for(let v of b)W.every(BB=>Pc(BB[0]-v[0],BB[1]-v[1],BB[2]-v[2])>y)&&W.push(v);return W};e.ho=[];let l=new Map,K=(b,y,W)=>Nd(b)+Nd(y/1.5)*1e3+Nd(W)*1e6;for(let[b,y,W]of B)if(y<50){let v=K(b,y,W);l.set(v,(l.get(v)||0)+1)}let M=(b,y,W)=>{let v=0;for(let BB=-1;BB<2;BB++)for(let aB=-1;aB<2;aB++){let w=0;for(let Y=-1;Y<2;Y++)w+=l.get(K(b+BB*1.1,y+Y*1.5,W+aB))||0;w>2&&v++}return v},m=B.filter(([b,y,W,v])=>y>.4&&y<49&&W<-2.2&&W>-5.6&&v>.4&&V1(b)<19&&i.d(b,y+2)>.7).map(b=>[...b,M(...b)]).filter(b=>b[4]>=7).sort((b,y)=>y[4]-b[4]);for(let[b,y,W]of m)!(y<3&&b>2&&b<13&&W>-5.2)&&e.ho.every(v=>Pc(v[0]-b,v[1]-y)>7)&&e.ho.push([b,y,W]);{let[b,y]=Qc(Jd),[W,v]=Qc(oZ,.36,96),BB=hZ(U),aB=new DB,w=new cB(b,BB.da),Y=new cB(y,BB.nuoc);w.castShadow=w.receiveShadow=Y.receiveShadow=!0,aB.add(w,Y),aB.userData.tong=1,e.canh.add(aB),x(aB,-20,14);let eB=[];e.ho.forEach(([dB,uB,VB],RB)=>{let FB=1.2+t()*.75;eB.push([dB,uB,VB,FB,(RB%2?1:-1)*FB*(.85+t()*.4),(t()-.5)*1.1])});let pB=([dB,uB,VB,RB,FB,gB])=>{r.set(dB,uB+.12*RB,VB+.5),s.setFromEuler(n.set(.15,gB,0)),a.set(FB,RB,RB)};x(d(W,BB.da,eB,pB,{bong:!0}),0,54),x(d(v,BB.nuoc,eB,pB),0,54),e.hoi=[...Jd.map(([dB,uB,VB])=>[dB,uB,VB]),...e.ho]}let u=zB(new JB({vertexColors:!0,side:aU,roughness:.85}),{ten:"hoa",rim:.55,vTG:"vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float gi=sin(uT*1.1+g0.x*.3)*.6+sin(uT*2.7+g0.x+position.y*2.)*.3; tgw.x+=gi*.03*uGio*position.y*position.y;",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(.26,.15,.18)*step(.4,diffuseColor.r);"}),q=R(p,2.6).filter(([b,y,W])=>i.d(b,y+2.6)>.7&&e.ho.every(v=>Pc(v[0]-b,v[1]-y,v[2]-W)>2.6));[5,11,23].forEach((b,y)=>x(d(L1(b),u,q.filter((W,v)=>v%3===y),([W,v,BB])=>{r.set(W,v-.1,BB),s.setFromEuler(n.set((t()-.5)*.1,t()*6.28,(t()-.5)*.12));let aB=.62+t()*.55;a.set(aB,aB,aB)},{bong:!0}),0,56));{let[b,y]=_i.rangkhon.map(Ht),W=new DB,v=zB(new JB({map:Oi(y),roughness:.3}),{ten:"rangto",rim:.9,u:{van:{value:U}},vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR; uniform sampler2D van; float g_h;",fMau:"vec4 vb=texture2D(van,vTG.xy*.05),vc=texture2D(van,vTG.xy*.17+.3); g_h=length((vTG.xy-vec2(-.6,205.5))/vec2(6.6,8.2))+(vb.b-.5)*.34+(vc.b-.5)*.12; if(vR.z>0.&&g_h<1.) discard; float soc=texture2D(van,vec2(vTG.x*.09,vTG.y*.006)).b; vec3 me=mix(vec3(.80,.75,.64),vec3(.95,.93,.87),smoothstep(.25,.75,soc)); me=mix(me,vec3(.86,.66,.36),smoothstep(.6,.9,vb.g)*.35); me=mix(me,vec3(.84,.63,.36),smoothstep(.95,.3,vR.y)*.6); me*=.86+.28*vc.b; if(vR.z>0.) me=mix(me,mix(vec3(.10,.04,.02),vec3(.52,.27,.08),vc.b),smoothstep(1.24,1.02,g_h)); diffuseColor.rgb=me;",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.07;"}),BB=new cB(Qi(b),v);BB.scale.setScalar(21),BB.position.set(0,178.5,-13),BB.receiveShadow=!0;let aB=new cB(new zU(1,48,32),zB(new JB({side:YU,roughness:.42}),{ten:"hoctrong",rim:.25,u:{van:{value:U}},fDau:"uniform sampler2D van;",fMau:"vec4 vb=texture2D(van,vTG.xy*.045),vc=texture2D(van,vTG.xy*.15); diffuseColor.rgb=mix(vec3(.09,.035,.02),vec3(.46,.22,.08),vb.b*.6+vc.b*.4)*smoothstep(-18.,-9.,vTG.z);",fPhap:"normal=normalize(normal+vec3(vc.rg-.5,0.)*1.1);",fSang:"totalEmissiveRadiance+=vec3(.5,.13,.02)*smoothstep(.72,.95,vc.a)*.6;"}));aB.scale.set(9,10.4,7),aB.position.set(-.6,205.2,-9.5),W.add(BB,aB),W.userData.tong=1,e.canh.add(W),x(W,172,226)}let $=(b,y,W,v)=>zB(new JB({roughness:.35,side:aU}),{ten:b,rim:.9,vDau:"attribute float aS; varying float vS; varying float vR;",vTG:"vS=aS; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vR=fract(sin(dot(g0.xy,vec2(12.9,78.2)))*437.5);",fDau:"varying float vS; varying float vR;",fMau:`vec3 ms=mix(vec3(${y}),vec3(${W}),step(.5,vR)); diffuseColor.rgb=mix(vec3(.10,.07,.20),ms,vS);`,fSang:`totalEmissiveRadiance+=ms*vS*vS*${v}*(.8+.2*sin(uT*1.7+vR*30.));`}),C=$("namnho",".08,.80,.90","1.,.22,.70","1.05"),J=$("tinhthe",".25,.80,1.",".72,.35,1.",".75"),N=$("than","1.,.26,.03","1.,.42,.06","1.5"),g=([b,y,W])=>{r.set(b,y-.05,W),s.setFromEuler(n.set(0,t()*6.28,(t()-.5)*.2));let v=(.55+t()*.8)*(W>0?.5:1);a.set(v,v,v)},G=R(I,.9);[3,9].forEach((b,y)=>x(d(v1(b),C,G.filter((W,v)=>v%2===y),g),48,110)),x(d(ZZ(7),J,R(Z,1.2),g),48,110),x(d(ZZ(15),N,R(k,1.4),g),104,172);let z=[];for(let b of e.man.khoi){if(b.m!==oB&&b.m!==NU)continue;let[y,W,v,BB]=b.hop;if(W<12||W>104||v-y>30)continue;let aB=W>48?4:2.5;for(let w=y;w<v;w+=1/aB){let Y=w+t()*.3,eB=W-1.5,pB=0;for(;i.d(Y,eB)>.03&&pB++<60&&eB<BB;)eB+=.08;eB<BB&&i.d(Y,eB+.5)<0&&z.push([Y,eB+.12,(t()-.75)*2.4])}}let f=zB(new JB({side:aU,roughness:.9}),{ten:"reu-2",rim:.5,vDau:"attribute float aT; varying float vC; varying float vGy;",vTG:"vC=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGy=g0.y; tgw.x+=(sin(uT*1.3+g0.x)*.5+sin(uT*2.9+g0.x*2.)*.25)*.13*uGio*aT*aT;",fDau:"varying float vC; varying float vGy;",fMau:"float hg=smoothstep(50.,54.,vGy); diffuseColor.rgb=mix(mix(vec3(.10,.24,.10),vec3(.42,.66,.32),vC),mix(vec3(.05,.05,.14),vec3(.10,.50,.55),vC),hg);",fSang:"totalEmissiveRadiance+=mix(vec3(.1,.9,1.),vec3(1.,.35,.85),step(.6,fract(vGy*.37)))*smoothstep(.55,1.,vC)*smoothstep(50.,54.,vGy)*1.3;"});x(d(T1(t),f,z,([b,y,W])=>{r.set(b,y,W),s.setFromEuler(n.set(0,t()*6.28,0));let v=.5+t()*.9;a.set(v,v,v)}),8,108),e.dem={co:B.length,cay:q.length,nam:G.length,day:z.length}}var{sin:Is,cos:Gd,PI:Qn,hypot:H1,floor:w1,min:Q1,max:P1}=Math;function lZ(e){e.ten="da3",e.fDau+=` float g_z2,g_z3,g_z4,g_kem; float bmv(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
 vec4 vun(vec2 p){ vec2 i=floor(p),f=fract(p)-.5; float h=bmv(i),h2=bmv(i+7.3); f-=(vec2(h2,bmv(i+3.1))-.5)*.42; float a=h2*6.28,c=cos(a),s=sin(a); f=mat2(c,s,-s,c)*f; float d=length(vec2(max(abs(f.x)-.17,0.),f.y)); float k=smoothstep(.095,.07,d)*step(.5,h); float m=fract(h*9.7); vec3 cv=m<.25?vec3(.98,.82,.18):m<.5?vec3(.20,.66,.86):m<.75?vec3(.97,.97,.95):vec3(.36,.76,.34); return vec4(cv,k); }`,e.fMau=`vec3 n0=normalize(vNg); g_a=ba(van,vTG,n0,.075); g_b=ba(van,vTG+3.,n0,.31); g_c=ba(van,mat3(.80,.60,0.,-.60,.80,0.,.28,.0,.96)*(vTG+vec3(g_b.b,g_b.r,g_b.g)*.55),n0,.83); g_n=vec3(g_b.rg-.5,0.)*1.0+vec3(g_a.rg-.5,0.)*.8; float y=vTG.y; g_vl=smoothstep(.34,.66,vVl+(vec4(g_b.b,g_b.b,g_b.g,g_b.b)-.5)*vec4(.55,.16,.55,.55)); g_kem=smoothstep(.22,.62,vVl.y+(g_c.b-.5)*.22); g_vl.y=g_kem; g_n+=vec3(g_c.rg-.5,0.)*1.1*(1.-max(max(g_kem,g_vl.z),max(vDo,vLoi)));
	 float yy=y+(g_a.b-.5)*7.; float q2=smoothstep(60.,68.,yy),q3=smoothstep(119.,129.,yy),q4=smoothstep(180.,187.,yy); g_z2=q2*(1.-q3); g_z3=q3*(1.-q4); g_z4=q4; float z1=1.-q2;
	 float lop=texture2D(van,vec2(vTG.x*.006+vTG.z*.01,y*.055+g_a.b*.09)).b; float lat=texture2D(van,vec2(vTG.x*.01+vTG.z*.013,y*.13+g_a.b*.10)).b;
	 vec3 d1=mix(vec3(.13,.040,.012),vec3(.40,.15,.040),smoothstep(.28,.66,lop)); d1=mix(d1,vec3(.72,.38,.13),smoothstep(.58,.74,lat)*.6);
	 vec3 d2=mix(vec3(.30,.20,.42),vec3(.60,.44,.70),smoothstep(.28,.7,lop)); d2=mix(d2,vec3(.92,.74,.62),smoothstep(.58,.72,lat)*.8);
	 vec3 d3=mix(vec3(.13,.052,.024),vec3(.36,.17,.082),smoothstep(.3,.75,lop*.6+g_a.b*.4)); d3=mix(d3,vec3(.36,.21,.14),smoothstep(.62,.8,lat)*.55);
	 vec3 loi=mix(vec3(.84,.30,.34),vec3(.95,.46,.47),g_a.b); g_n*=1.-.72*max(g_z4*(1.-g_vl.z)*(1.-g_vl.w),max(vDo,vLoi)); vec3 da=d1*z1+d2*g_z2+d3*g_z3+loi*g_z4; { float n4=1.-.8*g_z4; da*=1.+(-.24+.48*g_a.b)*n4; da*=1.+(-.10+.20*g_b.b)*n4; da*=1.+(-.07+.14*g_c.b)*n4; da*=1.+clamp((g_c.g-g_c.r)*.5,-.14,.14)*n4; } float lo=smoothstep(.70,.86,g_c.a)*(1.-g_z4); da*=1.-.35*lo;
	 vec3 dt=mix(vec3(.030,.016,.034),vec3(.085,.050,.090),g_a.b)*z1+mix(vec3(.040,.022,.075),vec3(.105,.062,.165),g_a.b)*g_z2+mix(vec3(.030,.040,.115),vec3(.085,.115,.27),g_a.b)*g_z3+vec3(.10,.03,.05)*g_z4; dt*=.75+.5*g_b.b;
	 float vach=texture2D(van,vec2(vTG.x*.32+vTG.z*.2,y*.012)).b; vec3 men=mix(vec3(.88,.88,.86),vec3(.98,.98,.96),smoothstep(.3,.7,vach)); men=mix(men,vec3(.93,.84,.62),smoothstep(.70,.98,g_a.b)*.22); men=mix(men,men*vec3(.90,.95,1.05),smoothstep(-1.5,-4.,vTG.z)*.6);
	 float ks=.5+.5*sin(vTG.y*.62+vTG.x*.41); vec3 sau=mix(vec3(.98,.36,.03),vec3(.99,.74,.06),smoothstep(.15,.5,ks)); sau=mix(sau,vec3(.30,.76,.14),smoothstep(.62,.92,ks)); sau*=.78+.4*g_a.b; { vec2 pd=(n0.y>.62?vTG.xz:abs(n0.x)>.62?vTG.zy:vTG.xy)*9.; vec2 id=floor(pd); float hd=bmv(id); vec2 fd=fract(pd)-.5-(vec2(bmv(id+4.1),bmv(id+8.3))-.5)*.5; sau=mix(sau,vec3(1.,.99,.95),smoothstep(.30,.20,length(fd))*step(.38,hd)*.75); }
	 vec3 kem=mix(vec3(.84,.15,.30),vec3(.96,.36,.50),g_a.b)*z1+mix(vec3(.58,.88,.80),vec3(.88,1.,.95),g_a.b)*g_z2+mix(vec3(.66,.72,.84),vec3(.95,.97,1.),g_a.b)*g_z3+loi*g_z4; vec4 v1=n0.y>.62?vun(vTG.xz*2.5):vun(vTG.xy*2.5+vec2(0.,17.)); float rai=smoothstep(.42,.56,g_a.b)*(1.-g_z3*.75); kem=mix(kem,v1.rgb,v1.a*rai);
	 vec3 kc=da; kc=mix(kc,dt,g_vl.x); kc=mix(kc,kem,g_kem); kc=mix(kc,men,g_vl.z); kc=mix(kc,sau,g_vl.w); kc=mix(kc,loi,max(vDo,vLoi)); g_tuyet=g_kem; g_co=0.;
	 kc*=1.-.38*smoothstep(-1.5,-3.1,vTG.z)*smoothstep(.15,.7,n0.z)*(1.-max(g_vl.z,g_vl.w)); float ps=smoothstep(.02,.75,vPhong+(g_b.b-.5)*.25*step(.02,vPhong)); kc=mix(kc,mix(vec3(.75,.16,.12),vec3(.95,.09,.07),ps),ps*.9); float kh=mix(.42,1.,smoothstep(.2,.95,vAo)); kc*=mix(vec3(kh)*mix(vec3(1.05,.8,.72),vec3(1.),kh),vec3(1.),.12); diffuseColor.rgb=kc;`,e.fCuoi="outgoingLight*=mix(1.,.38,g_vl.x*smoothstep(.40,.80,abs(n0.x))); "+(e.fCuoi||"outgoingLight*=mix(.5,1.,smoothstep(.0,.75,vAo));"),e.fNham="roughnessFactor=mix(.46-.06*g_z3,.22+g_b.b*.25+.45*smoothstep(.45,.85,abs(n0.x)),g_vl.x); roughnessFactor=mix(roughnessFactor,.16+g_b.b*.10,g_kem); roughnessFactor=mix(roughnessFactor,.14+g_a.b*.16,g_vl.z); roughnessFactor=mix(roughnessFactor,.32,g_vl.w); roughnessFactor=mix(roughnessFactor,.24,max(max(vDo,vLoi),g_z4*(1.-g_vl.z)*(1.-g_vl.w))); roughnessFactor=mix(roughnessFactor,.45,smoothstep(.1,.8,vPhong));",e.fSang="totalEmissiveRadiance+=vec3(1.,.12,.05)*pow(max(vPhong,0.),1.6)*(.75+.35*sin(uT*30.))*1.25; totalEmissiveRadiance+=diffuseColor.rgb*(g_kem*.05+g_vl.z*.07+max(vLoi,g_z4*(1.-g_vl.z))*vec3(.13,.04,.04)); totalEmissiveRadiance+=g_vl.w*diffuseColor.rgb*.22; totalEmissiveRadiance+=vec3(1.,.42,.12)*diffuseColor.rgb*g_z3*.55*smoothstep(-.1,-.8,normalize(vNg).y);"}var Pn="vec3 g9=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vMa=fract(sin(dot(g9.xy,vec2(12.9,78.2)))*437.5);",zd=(e=0)=>zB(new JB({roughness:.12}),{ten:"xoay",rim:.9,u:{uMa:{value:e}},vDau:"varying vec3 vR; varying float vMa; uniform float uMa;",vThan:`vR=position;
#ifdef USE_INSTANCING
 ${Pn}
#else
 vMa=uMa;
#endif
`,fDau:"varying vec3 vR; varying float vMa;",fMau:"float xo=atan(vR.y,vR.x), xr=length(vR.xy); float vs=sin(xo*3.+xr*9.); vec3 c1=vMa<.34?vec3(.93,.06,.12):vMa<.67?vec3(.98,.46,.03):vec3(.55,.10,.62), c2=vMa<.34?vec3(1.,.93,.90):vMa<.67?vec3(1.,.90,.32):vec3(.98,.60,.80); diffuseColor.rgb=mix(c1,c2,smoothstep(-.12,.12,vs)); diffuseColor.rgb*=mix(1.,.72,smoothstep(.86,1.,xr));",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.16;"}),fd=(()=>{let e=[[0,-.23],[.8,-.2],[.94,-.13],[1,0],[.94,.13],[.8,.2],[0,.23]].map(U=>new mB(...U)),B=new wt(e,40);return B.rotateX(Qn/2),B})(),Od=new wt([[0,0],[1,0],[1,.965],[.93,.984],[.7,.996],[0,1]].map(e=>new mB(...e)),18),Y1=e=>{let i=[],A=[],s=[],n=e+4.2*Qn*1.12;for(let r=0;r<=60;r++){let d=r<12?r/12*e:e+(r-12)/48*(n-e),o=Math.max(0,(d-e)/4.2),c=4.2-4.2*Gd(o),h=Q1(d,e)+4.2*Is(o),p=r>54?Math.sqrt(P1(0,1-((r-60+6)/6)**2)):1;for(let I=0;I<=14;I++){let Z=I/14*2*Qn,k=Gd(Z)*p;i.push(c-k*Gd(o),h+k*Is(o),Is(Z)*p),A.push(d,Z)}}for(let r=0;r<60;r++)for(let d=0;d<14;d++){let o=r*15+d,c=o+14+1;s.push(o,o+1,c,c,o+1,c+1)}let a=new rU;return a.setAttribute("position",new _B(i,3)),a.setAttribute("aS",new _B(A,2)),a.setIndex(s),a.computeVertexNormals(),a},D1=()=>zB(new JB({roughness:.16,side:aU}),{ten:"moc",rim:.8,vDau:"attribute vec2 aS; varying vec2 vS2; varying float vMa;",vThan:"vS2=aS; "+Pn,fDau:"varying vec2 vS2; varying float vMa;",fMau:"float v8=sin((vS2.y+vS2.x*.75)*2.); vec3 c1=vMa<.5?vec3(.90,.05,.09):vMa<.78?vec3(.06,.55,.34):vec3(.96,.40,.05); diffuseColor.rgb=mix(c1,vec3(.98,.95,.91),smoothstep(-.10,.10,v8));",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.10;"}),Bh=()=>zB(new JB({roughness:.16}),{ten:"gay",rim:.8,vDau:"varying vec3 vR; varying float vMa,vCo;",vThan:`vR=position;
#ifdef USE_INSTANCING
 ${Pn} vCo=length(instanceMatrix[1].xyz)/length(instanceMatrix[0].xyz);
#else
 vMa=.1; vCo=length(modelMatrix[1].xyz)/length(modelMatrix[0].xyz);
#endif
`,fDau:"varying vec3 vR; varying float vMa,vCo;",fMau:"float g8=atan(vR.z,vR.x)+vR.y*vCo*1.5; float v8=sin(g8*2.); vec3 c1=vMa<.5?vec3(.90,.05,.09):vMa<.78?vec3(.06,.55,.34):vec3(.96,.40,.05); diffuseColor.rgb=mix(c1,vec3(.98,.95,.91),smoothstep(-.10,.10,v8));",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.10;"});function xZ(e,B){let U=xs(91),t=e.man.dh,i=new nU,A=new _U,s=new at,n=new _,a=new _,r=(J,N,g,G,z)=>{if(!g.length)return null;let f=new it(J,N,g.length);return g.forEach((b,y)=>{G(b,y),f.setMatrixAt(y,i.compose(a,A,n))}),f.receiveShadow=!0,f.castShadow=!!z,f.computeBoundingSphere(),f.userData.tong=g.length,e.canh.add(f),f};e.dai2=[];let d=(J,N,g)=>{J&&(J.frustumCulled=!1,e.le.push(J),e.dai2.push([J,N,g]))},o=(J,N)=>{let g=[];for(let G of J)g.every(z=>H1(z[0]-G[0],z[1]-G[1],z[2]-G[2])>N)&&g.push(G);return g},c=zB(new JB({side:aU,roughness:.5}),{ten:"co-3",rim:.6,vDau:"attribute float aT; varying float vCao; varying vec3 vGoc; uniform vec3 uNguoi;",vTG:"vCao=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGoc=g0; float gi=sin(uT*1.7+g0.x*.5+g0.z*.4)*.5+sin(uT*3.9+g0.x*1.3)*.25; tgw.x+=(gi*.16*uGio+.05)*aT*aT; vec3 dn=g0-uNguoi; float dd=length(dn); if(dd<1.1) tgw.xyz+=normalize(dn+vec3(.001))*vec3(1.,.0,1.)*(1.1-dd)*.45*aT-vec3(0.,(1.1-dd)*.22*aT,0.);",fDau:"varying float vCao; varying vec3 vGoc;",fMau:"float hg=smoothstep(62.,68.,vGoc.y); diffuseColor.rgb=mix(mix(vec3(.02,.20,.05),vec3(.16,.10,.36),hg),mix(vec3(.36,.82,.20),vec3(.80,.66,.98),hg),vCao);",fCuoi:"outgoingLight*=mix(.55,1.,vCao);"}),h=new Map,p=[],I=[],Z=[],k=[];for(let[J,N,g,G]of B){if(N>184||G<.3)continue;let z=U(),f=Is(J*1.1+N*3)+Is(J*2.3+g*1.7+N);if(g<-1.7&&g>-8.5&&N<124&&(z<.01?p.push([J,N,g]):z<.018&&I.push([J,N,g])),z>.985&&(g<-1.2||g>.6)&&Z.push([J,N,g]),N>126&&z>.94&&z<.95&&g<-1.3&&k.push([J,N,g]),N>122||f<.75||g<-7.5||U()>(N>64?.22:.5))continue;let b=w1(N/12);h.has(b)||h.set(b,[]),h.get(b).push([J,N,g])}let x=Dc(U,9,.62,.034);for(let[J,N]of h)e.dai.push([r(x,c,N,([g,G,z])=>{a.set(g,G-.05,z),A.setFromEuler(s.set(0,U()*6.28,0));let f=(.6+U()*.8)*(z>.3?.6:1);n.set(f,f*(.9+U()*.5),f)}),J*12]);let R=Bh(),l=o(p,1.9).filter(([J,N])=>t.d(J,N+2.4)>.8);d(r(Od,R,l,([J,N,g])=>{a.set(J,N-.25,g),A.setFromEuler(s.set((U()-.5)*.3,U()*6,(U()-.5)*.7));let G=.13+U()*.1;n.set(G,1.4+U()*2.2,G)},!0),-20,126);let K=o(I,1.6).filter(([J,N])=>t.d(J,N+1.6)>.6),M=K.map(()=>[.32+U()*.26,1+U()*.9,(U()-.5)*.35]),m=zB(new JB({color:16183266,roughness:.6}),{ten:"que",rim:.6});d(r(new HU(.045,.045,1,8).translate(0,.5,0),m,K,([J,N,g],G)=>{a.set(J,N-.1,g),A.setFromEuler(s.set(0,0,M[G][2])),n.set(1,M[G][1]+.1,1)}),-20,126),d(r(fd,zd(),K,([J,N,g],G)=>{let[z,f,b]=M[G];a.set(J-Is(b)*(f+z*.7),N+Gd(b)*(f+z*.7),g),A.setFromEuler(s.set(0,(U()-.5)*.7,U()*6)),n.set(z,z,z)},!0),-20,126);let u=new zU(1,20,12,0,6.3,0,Qn*.56).scale(1,1.15,1),q=zB(new JB({roughness:.55}),{ten:"deo",rim:1.2,vDau:"varying vec3 vR; varying float vMa;",vThan:"vR=position; "+Pn,fDau:"varying vec3 vR; varying float vMa; float bd(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }",fMau:"vec3 cd=vMa<.25?vec3(.95,.12,.16):vMa<.5?vec3(.98,.62,.05):vMa<.75?vec3(.20,.72,.24):vec3(.52,.22,.80); float hd=bd(floor(vR*26.)); diffuseColor.rgb=mix(cd,vec3(1.),step(.72,hd)*.65);",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.12;"});d(r(u,q,o(Z,.9),([J,N,g])=>{A.setFromEuler(s.set(0,U()*6,0));let G=(.16+U()*.2)*(g>.5?.7:1);a.set(J,N-G*.34,g),n.set(G,G,G)},!0),-20,190);let $=new HU(.62,.42,1,8,1).translate(0,.5,0),C=zB(new JB({roughness:.8}),{ten:"hoadang",rim:.4,vDau:"varying vec3 vR; varying float vMa;",vThan:"vR=position; "+Pn,fDau:"varying vec3 vR; varying float vMa;",fMau:"diffuseColor.rgb=mix(vec3(.95,.30,.10),vec3(.98,.70,.25),step(.5,vMa));",fSang:"float lu=smoothstep(1.,.1,vR.y); totalEmissiveRadiance+=mix(vec3(1.5,.32,.06),vec3(1.7,.85,.20),step(.5,vMa))*(.35+1.5*lu*lu)*(.88+.12*sin(uT*7.+vMa*40.));"});d(r($,C,o(k,1.5),([J,N,g])=>{a.set(J,N,g),A.setFromEuler(s.set(0,U()*6,0));let G=.26+U()*.2;n.set(G,G*1.25,G)}),116,192),[92,128,168].forEach((J,N)=>{let g=[];for(let G=0;G<6;G++){let z=(G+N)%2?1:-1;g.push([z*(10+U()*30),-70+U()*16,-15-U()*22])}d(r(Y1(J),D1(),g,([G,z,f])=>{a.set(G,z,f),A.setFromEuler(s.set(0,G>0?Qn-.5+U():-.5+U(),(U()-.5)*.06));let b=.8+U()*.35;n.set(b,1,b)}),-70,104)}),e.dem={co:B.length,gay:l.length,mut:K.length,den:k.length}}var IZ=e=>()=>(e=e*16807%2147483647)/2147483647;async function uZ(e){return new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}function BM(e,B){let U={ten:"da",rim:.75,u:{van:{value:e}},vDau:"attribute vec2 aDa; attribute vec4 aVl; attribute vec2 aVk; varying float vAo,vDo,vLoi,vPhong; varying vec4 vVl; varying vec3 vNg; uniform vec4 uDau[6]; uniform float uRung;",vThan:`vAo=aDa.x; vVl=aVl; vDo=aVk.x; vLoi=aVk.y; vNg=normal;
 vPhong=0.; vec3 pw=(modelMatrix*vec4(position,1.)).xyz; for(int i=0;i<6;i++){ vec4 d=uDau[i]; if(d.z<=0.) continue; float r=length(vec3(pw.xy-d.xy,pw.z*.7)); float k=exp(-r*r*1.1)*d.z; vPhong=max(vPhong,k); } float mach=vDo*(.5+.5*sin(uT*3.2)); transformed+=normal*(vPhong*(.2+.07*sin(uT*46.)*smoothstep(.45,1.,vPhong))+mach*.06);`,fDau:`varying float vAo,vDo,vLoi,vPhong; varying vec4 vVl; varying vec3 vNg; uniform sampler2D van; uniform float uTuyet; vec4 g_a,g_b,g_c,g_vl; vec3 g_n; float g_tuyet,g_co;
 vec4 ba(sampler2D t, vec3 p, vec3 n, float s){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; return texture2D(t,p.zy*s)*w.x+texture2D(t,p.xz*s)*w.y+texture2D(t,p.xy*s)*w.z; }`,fMau:`vec3 n0=normalize(vNg); g_a=ba(van,vTG,n0,.075); g_b=ba(van,vTG+3.,n0,.31); g_c=ba(van,mat3(.80,.60,0.,-.60,.80,0.,.28,.0,.96)*(vTG+vec3(g_b.b,g_b.r,g_b.g)*.55),n0,.83); g_n=vec3(g_b.rg-.5,0.)*1.1+vec3(g_a.rg-.5,0.)*.8; float y=vTG.y; g_vl=smoothstep(.34,.66,vVl+(vec4(g_b.b,g_b.r,g_b.g,g_b.b)-.5)*.55); g_n+=vec3(g_c.rg-.5,0.)*1.15*(1.-max(max(g_vl.y*.7,g_vl.z),max(vDo,vLoi)));
 float lop=texture2D(van,vec2(vTG.x*.006+vTG.z*.01,y*.055+g_a.b*.09)).b; vec3 d1=vec3(.62,.37,.19),d2=vec3(.47,.26,.135),d3=vec3(.78,.53,.31); vec3 da=mix(d2,d1,smoothstep(.3,.62,lop)); da=mix(da,d3,smoothstep(.62,.86,lop)*.8); da*=.72+.55*g_a.b; da*=.88+.24*g_b.b; da*=.93+.14*g_c.b; da*=.9+.2*g_c.a; da*=1.+clamp((g_c.g-g_c.r)*.55,-.16,.16); float toa=smoothstep(35.,75.,y); da=mix(da,da*vec3(.95,.76,.78),toa); da=mix(da,mix(vec3(dot(da,vec3(.33))),da,.5)*vec3(.78,.9,1.12),smoothstep(94.,116.,y)*(1.-smoothstep(150.,170.,y)*.6));
 vec3 den=mix(vec3(.045,.05,.068),vec3(.105,.115,.15),g_a.b)*(.75+.5*g_b.b); den=mix(den,vec3(.15,.13,.24),.22*smoothstep(.5,.9,lop)); vec3 bang=mix(vec3(.36,.66,.83),vec3(.75,.92,.98),smoothstep(.25,.8,g_a.b*.6+g_b.b*.4));
 float vach=texture2D(van,vec2(vTG.x*.32+vTG.z*.2,y*.012)).b; vec3 men=mix(vec3(.84,.80,.71),vec3(.91,.89,.84),smoothstep(.3,.7,vach)); men=mix(men,vec3(.86,.68,.36),smoothstep(.66,.95,g_a.b)*.3); men=mix(men,vec3(.8,.62,.35),(1.-smoothstep(156.,164.,y))*.5); vec3 sau=mix(vec3(.10,.045,.022),vec3(.34,.17,.06),smoothstep(.3,.75,g_b.b*.35+g_a.b*.25+texture2D(van,vTG.xy*.021+.3).b*.4));
 vec3 kc=da; kc=mix(kc,den,g_vl.x); kc=mix(kc,bang,g_vl.y); kc=mix(kc,men,g_vl.z); kc=mix(kc,sau,g_vl.w); vec3 thit=mix(vec3(.62,.12,.11),vec3(.86,.29,.25),g_a.b); kc=mix(kc,thit,max(vDo,vLoi));
 float mem=1.-max(max(g_vl.x,g_vl.y),max(max(g_vl.z,g_vl.w),max(vDo,vLoi))); g_co=smoothstep(.52,.8,n0.y+(g_b.b-.5)*.5)*mem*(1.-smoothstep(92.,106.,y)); vec3 co=mix(vec3(.13,.24,.045),vec3(.36,.47,.10),g_b.b); co=mix(co,co*vec3(1.05,.82,.6),toa*.7); kc=mix(kc,co,g_co); float reu=smoothstep(.55,.8,g_a.b)*smoothstep(-.2,.6,n0.y)*mem*(1.-smoothstep(90.,110.,y)); kc=mix(kc,vec3(.23,.29,.09),reu*.55);
 g_tuyet=smoothstep(.36,.62,n0.y+(g_b.b-.5)*.45)*(1.-max(g_vl.z,max(g_vl.w,max(vDo,vLoi))))*smoothstep(98.,110.,y)*(1.-smoothstep(150.,158.,y))*smoothstep(.3,.6,vAo); kc=mix(kc,vec3(.86,.93,1.),g_tuyet);
 kc*=1.-.4*smoothstep(-1.5,-3.1,vTG.z)*smoothstep(.15,.7,n0.z)*(1.-max(g_vl.z,g_vl.w)); float ps=smoothstep(.02,.75,vPhong+(g_b.b-.5)*.25*step(.02,vPhong)); kc=mix(kc,mix(vec3(.75,.16,.12),vec3(.95,.09,.07),ps),ps*.9); float kh=mix(.42,1.,smoothstep(.2,.95,vAo)); kc*=mix(vec3(kh)*mix(vec3(1.05,.8,.72),vec3(1.),kh),vec3(1.),.12); diffuseColor.rgb=kc;`,fNham:"roughnessFactor=mix(.92,.34+g_b.b*.3,g_vl.x); roughnessFactor=mix(roughnessFactor,.14+g_b.b*.2,g_vl.y); roughnessFactor=mix(roughnessFactor,.2+g_a.b*.22,g_vl.z); roughnessFactor=mix(roughnessFactor,.32,g_vl.w); roughnessFactor=mix(roughnessFactor,.3,max(vDo,vLoi)); roughnessFactor=mix(roughnessFactor,.75,g_tuyet); roughnessFactor=mix(roughnessFactor,.45,smoothstep(.1,.8,vPhong));",fPhap:"float pm=mix(1.,.35,max(g_vl.z,g_tuyet)); normal=normalize(normal+(viewMatrix*vec4(g_n.x,g_n.y,g_n.x*.6,0.)).xyz*pm);",fSang:"totalEmissiveRadiance+=vec3(1.,.12,.05)*pow(max(vPhong,0.),1.6)*(.75+.35*sin(uT*30.))*1.25; totalEmissiveRadiance+=vec3(.8,.1,.06)*vDo*(.12+.14*(.5+.5*sin(uT*3.2))); totalEmissiveRadiance+=g_vl.y*vec3(.05,.2,.32)*.55*(1.-g_tuyet); totalEmissiveRadiance+=g_vl.z*vec3(.05,.035,.03); totalEmissiveRadiance+=g_vl.w*vec3(.35,.13,.02)*smoothstep(.7,.95,g_b.b)*.5;",fCuoi:"outgoingLight*=mix(.5,1.,smoothstep(.0,.75,vAo));"};return B?.so===2?mZ(U,B):B?.so===3&&lZ(U),zB(new JB({roughness:.92,metalness:0}),U)}var yd=class{constructor(B,U,t,i){this.canh=B,this.man=i;let A=new DataView(U),s=8,n=A.getUint32(0,!0),a=A.getFloat32(4,!0);this.vl=BM(t,i),this.manh=[],this.dai=[],this.thong=[],this.le=[];let r=[];for(let d=0;d<n;d++){let o=A.getFloat32(s,!0),c=A.getFloat32(s+4,!0),h=A.getFloat32(s+8,!0),p=A.getUint32(s+12,!0),I=A.getUint32(s+16,!0);s+=20;let Z=new rA(new Uint16Array(U,s,p*6),6),k=new rA(new Int8Array(U,s,p*12),12),x=new rA(new Uint8Array(U,s,p*12),12),R=new Float32Array(p*3),l=new Int8Array(p*4),K=new Float32Array(p*2),M=new Float32Array(p);for(let $=0;$<p;$++){R[$*3]=(Z.array[$*6]/800-2)*a,R[$*3+1]=(Z.array[$*6+1]/800-2)*a,R[$*3+2]=(Z.array[$*6+2]/800-2)*a,l[$*4]=k.array[$*12+8],l[$*4+1]=k.array[$*12+9],l[$*4+2]=k.array[$*12+10],K[$*2]=x.array[$*12+6]/255,K[$*2+1]=x.array[$*12+7],M[$]=x.array[$*12+11];let C=l[$*4+1]/127,J=K[$*2+1];C>.8&&(J===oB||i.so===3&&J===At)&&M[$]===0&&r.push([R[$*3]+o,R[$*3+1]+c,R[$*3+2]+h,K[$*2]])}s+=p*12;let m=new Uint16Array(U.slice(s,s+I*2));s+=I*2,s+=(4-I*2%4)%4;let u=new rU;u.setAttribute("position",new oU(R,3)),u.setAttribute("normal",new oU(l,4,!0)),u.setAttribute("aDa",new oU(K,2));{let $=new Float32Array(p*6),C=new Uint16Array(p);for(let z=0;z<p;z++){let f=K[z*2+1],b=f===NU?0:f===At?1:f===QU?2:f===jU?3:f===Vt?4:-1;b>=0&&($[z*6+b]=1),M[z]===1&&($[z*6+5]=1)}for(let z=0;z<I;z+=3)C[m[z]]+=2,C[m[z+1]]+=2,C[m[z+2]]+=2;for(let z=0;z<2;z++){let f=new Float32Array(p*6);for(let b=0;b<I;b+=3){let y=m[b]*6,W=m[b+1]*6,v=m[b+2]*6;for(let BB=0;BB<6;BB++){let aB=$[y+BB],w=$[W+BB],Y=$[v+BB];f[y+BB]+=w+Y,f[W+BB]+=aB+Y,f[v+BB]+=aB+w}}for(let b=0;b<p;b++)for(let y=0;y<6;y++)f[b*6+y]=$[b*6+y]*.35+(C[b]?f[b*6+y]/C[b]:$[b*6+y])*.65;$=f}let J=new Float32Array(p*4),N=new Float32Array(p*4);for(let z=0;z<p;z++)N[z*4]=l[z*4]/127,N[z*4+1]=l[z*4+1]/127,N[z*4+2]=l[z*4+2]/127,N[z*4+3]=K[z*2];for(let z=0;z<I;z+=3){let f=m[z]*4,b=m[z+1]*4,y=m[z+2]*4;for(let W=0;W<4;W++)J[f+W]+=N[b+W]+N[y+W],J[b+W]+=N[f+W]+N[y+W],J[y+W]+=N[f+W]+N[b+W]}for(let z=0;z<p;z++){let f=z*4,b=Math.hypot(J[f],J[f+1],J[f+2])||1,y=(N[f]*J[f]+N[f+1]*J[f+1]+N[f+2]*J[f+2])/b,W=C[z]?J[f+3]/C[z]:N[f+3];if(y<.45)for(let v=0;v<3;v++)l[f+v]=J[f+v]/b*127;Math.abs(W-N[f+3])>.22&&(K[z*2]=W)}let g=new Uint8Array(p*4),G=new Uint8Array(p*2);for(let z=0;z<p;z++){for(let f=0;f<4;f++)g[z*4+f]=$[z*6+f]*255;G[z*2]=$[z*6+4]*255,G[z*2+1]=$[z*6+5]*255}u.setAttribute("aVl",new oU(g,4,!0)),u.setAttribute("aVk",new oU(G,2,!0))}u.setIndex(new oU(m,1)),u.computeBoundingSphere(),u.computeBoundingBox();let q=new cB(u,this.vl);q.position.set(o,c,h),q.castShadow=q.receiveShadow=!0,q.matrixAutoUpdate=!1,q.updateMatrix(),B.add(q),this.manh.push(q)}i.so===2?kZ(this,r,t):i.so===3?xZ(this,r,t):this.trong(r,t)}trong(B,U){let t=IZ(77),i=this.man.dh,s=((M,m,u)=>{let q=[],$=[],C=[];for(let N=0;N<M;N++){let g=t()*6.28,G=t()*.17,z=Math.cos(g)*G,f=Math.sin(g)*G,b=t()*6.28,y=m*(.55+t()*.6),W=.35+t()*.5,v=Math.cos(b),BB=Math.sin(b),aB=u*(.7+t()*.5),w=z,Y=0,eB=f,pB=aB;for(let dB=1;dB<=3;dB++){let uB=dB/3,VB=z+v*W*y*uB*uB*.7,RB=f+BB*W*y*uB*uB*.7,FB=y*uB*(1-W*.22*uB),gB=aB*(1-uB*uB);q.push(w-BB*pB,Y,eB+v*pB,w+BB*pB,Y,eB-v*pB,VB-BB*gB,FB,RB+v*gB,VB-BB*gB,FB,RB+v*gB,w+BB*pB,Y,eB-v*pB,VB+BB*gB,FB,RB-v*gB);let E=(dB-1)/3;C.push(E,E,uB,uB,E,uB);for(let UB=0;UB<6;UB++)$.push(v*.35,1,BB*.35+.35);w=VB,Y=FB,eB=RB,pB=gB}}let J=new rU;return J.setAttribute("position",new _B(q,3)),J.setAttribute("normal",new _B($,3)),J.setAttribute("aT",new _B(C,1)),J})(9,.5,.022),n=zB(new JB({side:aU,roughness:.75}),{ten:"co",rim:.5,vDau:"attribute float aT; varying float vCao; varying vec3 vGoc; uniform vec3 uNguoi;",vTG:"vCao=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGoc=g0; float gi=sin(uT*1.7+g0.x*.5+g0.z*.4)*.5+sin(uT*3.9+g0.x*1.3)*.25; tgw.x+=(gi*.16*uGio+.05)*aT*aT; vec3 dn=g0-uNguoi; float dd=length(dn); if(dd<1.1) tgw.xyz+=normalize(dn+vec3(.001))*vec3(1.,.0,1.)*(1.1-dd)*.45*aT-vec3(0.,(1.1-dd)*.22*aT,0.);",fDau:"varying float vCao; varying vec3 vGoc; uniform sampler2D van;",u:{van:{value:U}},fMau:"float q=texture2D(van,vGoc.xz*.09+vGoc.y*.03).b; vec3 k1=mix(vec3(.06,.13,.02),vec3(.12,.17,.03),q), k2=mix(vec3(.30,.47,.09),vec3(.58,.60,.16),q); vec3 kk=mix(k1,k2,vCao); kk=mix(kk,kk*vec3(1.12,.78,.55),smoothstep(35.,75.,vGoc.y)*.75); kk=mix(kk,vec3(.72,.83,.9)*(.45+.55*vCao),smoothstep(96.,106.,vGoc.y)); diffuseColor.rgb=kk;",fCuoi:"outgoingLight*=mix(.55,1.,vCao);"}),a=new nU,r=new _U,d=new at,o=new _,c=new _,h=new Map;this.dai=[];let p=[];for(let[M,m,u,q]of B){if(m>104||q<.25)continue;let $=t();if(($<.0045&&u<-1.8&&u>-8.5&&m<100||$<.002&&u<-2.2&&m>=100)&&p.push([M,m,u]),u<-7.5||t()>(u>-2?.5:.3))continue;let C=Math.floor(m/12);h.has(C)||h.set(C,[]),h.get(C).push([M,m,u])}for(let[M,m]of h){let u=new it(s,n,m.length);m.forEach(([q,$,C],J)=>{c.set(q+(t()-.5)*.25,$-.05,C+(t()-.5)*.25),r.setFromEuler(d.set(0,t()*6.28,0));let N=(.5+t()*.75)*(C>.3?.62:1);o.set(N,N*(.8+t()*.5),N),u.setMatrixAt(J,a.compose(c,r,o))}),u.receiveShadow=!0,u.computeBoundingSphere(),u.userData.tong=m.length,this.canh.add(u),this.dai.push([u,M*12])}let I=M=>{let m=IZ(M),u=[],q=[],$=[],C=(z,f,b,y,W,v,BB,aB,w)=>{u.push(...z,...f,...b),$.push(...y,...W,...v);for(let Y=0;Y<3;Y++)q.push(BB,aB,w)},J=[.16,.085,.045],N=(m()-.5)*.3;for(let z=0;z<7;z++){let f=z/7*6.283,b=(z+1)/7*6.283,y=.09;C([Math.cos(f)*y,-.3,Math.sin(f)*y],[N,3.6,0],[Math.cos(b)*y,-.3,Math.sin(b)*y],J,J,J,Math.cos(f+.4),.2,Math.sin(f+.4))}let g=8;for(let z=0;z<g;z++){let f=z/(g-1),b=.75+f*2.75,y=(1.25*(1-f)+.16)*(.9+m()*.25),W=11-Math.floor(f*4),v=N*b/3.6;for(let BB=0;BB<W;BB++){let aB=(BB+m()*.5)/W*6.283+z,w=y*(.8+m()*.35),Y=.34*(1-f*.5)+.05,eB=Math.cos(aB),pB=Math.sin(aB),dB=[v,b+.16,0],uB=[v+eB*w*.55-pB*Y,b-w*.1-.03,pB*w*.55+eB*Y],VB=[v+eB*w*.55+pB*Y,b-w*.1-.03,pB*w*.55-eB*Y],RB=[v+eB*w,b-w*.34-.1,pB*w],FB=[v+eB*w*.6,b-w*.02+.05,pB*w*.6],gB=[.05,.12,.06],E=[.09,.2,.08],UB=[.2,.34,.11],P=[eB*.6,.75,pB*.6];C(dB,uB,FB,gB,E,E,P[0]-pB*.35,P[1],P[2]+eB*.35),C(dB,FB,VB,gB,E,E,P[0]+pB*.35,P[1],P[2]-eB*.35),C(uB,RB,FB,E,UB,E,P[0]-pB*.35,P[1],P[2]+eB*.35),C(FB,RB,VB,E,UB,E,P[0]+pB*.35,P[1],P[2]-eB*.35)}}let G=new rU;return G.setAttribute("position",new _B(u,3)),G.setAttribute("normal",new _B(q,3)),G.setAttribute("color",new _B($,3)),G},Z=zB(new JB({vertexColors:!0,side:aU,roughness:.85}),{ten:"thong",rim:.45,vDau:"varying float vNy; varying float vGy;",vTG:"vNy=normal.y; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGy=g0.y; float gi=sin(uT*1.1+g0.x*.3)*.6+sin(uT*2.7+g0.x+position.y)*.3; tgw.x+=gi*.022*uGio*position.y*position.y;",fDau:"varying float vNy; varying float vGy;",fMau:"diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.5,.85,.6),smoothstep(35.,75.,vGy)*.6); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.92,1.),smoothstep(96.,108.,vGy)*smoothstep(.55,.8,vNy)*step(.1,diffuseColor.g)*.85);"}),k=[];for(let M of p)k.every(m=>Math.hypot(m[0]-M[0],m[1]-M[1],m[2]-M[2])>1.7)&&i.d(M[0],M[1]+2.6)>.6&&k.push(M);this.thong=[],[3,8,19].forEach((M,m)=>{let u=k.filter(($,C)=>C%3===m),q=new it(I(M),Z,u.length);u.forEach(([$,C,J],N)=>{c.set($,C-.1,J),r.setFromEuler(d.set((t()-.5)*.12,t()*6.28,(t()-.5)*.14));let g=.55+t()*.85;o.set(g*(.9+t()*.3),g*(.9+t()*.4),g),q.setMatrixAt(N,a.compose(c,r,o))}),q.castShadow=q.receiveShadow=!0,q.frustumCulled=!1,this.canh.add(q),this.thong.push(q)});let x=()=>{let M=[],m=[],u=[];for(let $=0;$<7;$++){let C=(t()-.5)*.5,J=(t()-.5)*.4,N=.7+t()*1.3,g=.03+t()*.03,G=t()*6.28,z=C,f=J;for(let b=0;b<4;b++){let y=b/4,W=(b+1)/4,v=C+Math.sin(G+W*3)*.06,BB=J+Math.cos(G+W*3)*.05,aB=g*(1-y*.7),w=g*(1-W*.85);M.push(z-aB,-N*y,f,z+aB,-N*y,f,v-w,-N*W,BB,v-w,-N*W,BB,z+aB,-N*y,f,v+w,-N*W,BB),u.push(y*N,y*N,W*N,W*N,y*N,W*N);for(let Y=0;Y<6;Y++)m.push(.2,.25,1);z=v,f=BB}}let q=new rU;return q.setAttribute("position",new _B(M,3)),q.setAttribute("normal",new _B(m,3)),q.setAttribute("aT",new _B(u,1)),q},R=[];for(let M of this.man.khoi){if(M.m!==oB&&M.m!==NU||M.loi)continue;let[m,u,q,$]=M.hop;if(u<12||u>100||q-m>30)continue;let C=u>40?5:2;for(let J=m;J<q;J+=1/C){let N=J+t()*.3,g=u-1.5,G=0;for(;i.d(N,g)>.03&&G++<60&&g<$;)g+=.08;g<$&&i.d(N,g+.5)<0&&R.push([N,g+.12,(t()-.75)*2.4])}}let l=zB(new JB({side:aU,roughness:.9}),{ten:"reu",rim:.5,vDau:"attribute float aT; varying float vC; varying float vGy;",vTG:"vC=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGy=g0.y; tgw.x+=(sin(uT*1.3+g0.x)*.5+sin(uT*2.9+g0.x*2.)*.25)*.09*uGio*aT*aT;",fDau:"varying float vC; varying float vGy;",fMau:"diffuseColor.rgb=mix(vec3(.10,.15,.03),vec3(.36,.42,.12),clamp(vC*.7,0.,1.)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.2,.85,.6),smoothstep(35.,75.,vGy)*.6);"}),K=this.reu=new it(x(),l,R.length);R.forEach(([M,m,u],q)=>{c.set(M,m,u),r.setFromEuler(d.set(0,t()*6.28,0));let $=.5+t()*.9;o.set($,$,$),K.setMatrixAt(q,a.compose(c,r,o))}),K.frustumCulled=!1,K.receiveShadow=!0,this.canh.add(K),this.dem={co:B.length,thong:k.length,reu:R.length}}get cay(){return[...this.dai.map(B=>B[0]),...this.thong,...this.le,...this.reu?[this.reu]:[]]}mot(B,U){for(let[t,i,A]of this.dai2||[])t.visible=B>i-13&&B<A+13;for(let[t,i]of this.dai)t.visible=Math.abs(i+6-B)<24,t.count=Math.floor(t.userData.tong*U);for(let t of this.manh)t.visible=Math.abs(t.position.y+8-B)<34}};var RZ=self.__B["nui-bin.bin"];var{sin:us,cos:MZ,min:Uh,max:uA,hypot:tM,exp:iM,PI:th}=Math,bd=class e{static async tao(B,U){let t=new e;return await t.dung(B,U),t}async dung(B,U){this.man=B;let t=this.r=new Rd({canvas:U,antialias:!1,powerPreference:"high-performance",stencil:!1});t.shadowMap.enabled=!0,t.shadowMap.type=pA,t.toneMapping=ki,t.outputColorSpace=aA,t.info.autoReset=!1;let i=this.S=new Ne;this.cam=new yt(40,1,.5,2400),this.van=BZ(256),this.troi=new Tn(i),this.den=new jn(16777215,3),this.den.castShadow=!0,this.datBong(2048),i.add(this.den,this.den.target),this.vom=new Jn(16777215,8947848,1),i.add(this.vom),await this.dungNui(B),this.hk=new Kd(t),this.vt={vt:new mB,k:0},this.c={x:B.dau[0],y:B.dau[1],z:19,lx:0,ly:0,rung:0,nx:0,ny:0,lac:0,xa:1},this.dongBo=[],this.net=1,this.muc=1,this.lamMoiTruong()}async dungNui(B){this.man=B,this.troi.so=B.so,this.goc=new DB,this.S.add(this.goc),this.nui=new yd(this.goc,await uZ(B.so===3?Ht(Vs.nui):B.so===2?Ht(_i.nui):RZ),this.van,B)}async doiNui(B){this.goc.traverse(U=>{U.geometry?.dispose(),U.dispose?.();for(let t of U.material?[].concat(U.material):[])t.map?.dispose(),t.dispose()}),this.S.remove(this.goc),this.mt.forEach(U=>U.dispose()),await this.dungNui(B),this.lamMoiTruong(),Object.assign(this.c,{x:B.dau[0],y:B.dau[1],xa:1,rung:0})}async nap(){let B=performance.now(),U=this.r,t=new Ut(64,64,{type:Jt}),i=[];this.S.environment=this.mt[0],this.S.traverse(A=>{(A.isMesh||A.isPoints||A.isSprite||A.isLine)&&i.push(A)});try{U.setRenderTarget(t);let A=U.compileAsync(this.S,this.cam);U.setRenderTarget(null),await Promise.race([A,new Promise(s=>setTimeout(s,6e3))])}catch(A){console.warn(A)}this.tNap0=performance.now()-B|0;for(let A=0;A<i.length;A+=14){let s=new Set(i.slice(A,A+14)),n=[];this.S.traverse(a=>{a.isLight||(n.push([a,a.visible,a.frustumCulled]),a.visible=!i.includes(a)||s.has(a),a.frustumCulled=!1)});try{U.setRenderTarget(t),U.render(this.S,this.cam)}finally{for(let[a,r,d]of n)a.visible=r,a.frustumCulled=d;U.setRenderTarget(null)}await new Promise(a=>setTimeout(a,0))}t.dispose(),this.tNap=[performance.now()-B|0,i.length]}datBong(B){let U=this.den.shadow;U.mapSize.set(B,B),U.map?.dispose(),U.map=null;let t=U.camera;t.left=-24,t.right=24,t.top=20,t.bottom=-20,t.near=1,t.far=120,U.bias=-6e-4,U.normalBias=.06,U.radius=3,t.updateProjectionMatrix()}lamMoiTruong(){let B=new ks(this.r);this.mt=(this.troi.so===3?[20,92,150,220]:[20,75,130,195]).map(U=>{let t=new Ne,i=new Tn(t,this.troi.so);i.bien.visible=!1,i.nui.forEach(s=>s[0].visible=!1),i.mot({position:new _(0,U,0)},U,0);let A=new cB(new zU(500,24,12,0,6.3,th/2,th/2),new Wt({color:i.t.suong.clone().lerp(i.t.hD,.4),side:YU}));return A.position.y=-4,t.add(A),B.fromScene(t,.02,.5,1200).texture}),B.dispose()}co(B,U,t){this.w=B,this.h=U,this.r.setPixelRatio(1);let i=uA(2,Math.round(B*t)),A=uA(2,Math.round(U*t));this.r.setSize(i,A,!1),this.hk.co(i,A),this.cam.aspect=B/U,this.cam.updateProjectionMatrix(),this.tl=t}khoangCach(){let B=this.w/this.h;return(B>1.2?13.6:uA(13.6,11.5/B))/2/Math.tan(this.cam.fov*th/360)}may(B,U,t){let i=this.c,A=I=>1-iM(-U*I),s=B.x+uA(-2.6,Uh(2.6,B.vx*.16))+(t.nhinMay?.[0]||0)*1.5,n=B.y+1.1+uA(-3.4,Uh(1.6,B.vy*.11))+(t.nhinMay?.[1]||0)*1.5;t.toi&&(s=t.toi[0],n=t.toi[1]);let a=t.nhanh||1;i.x+=(s-i.x)*A(4.2*a),i.y+=(n-i.y)*A((B.vy<-12?7:4.2)*a);let r=t.xa||1;i.xa+=(r-i.xa)*A(1.8),i.rung=uA(0,i.rung-U*2.4);let d=this.khoangCach()*i.xa,o=i.rung*i.rung*.5,c=ZU.uT.value;i.lac+=((t.lac??us(B.y*.05)*.16)-i.lac)*A(.8);let h=(us(c*47)+us(c*31.3))*o*.4,p=(MZ(c*53)+us(c*37.1))*o*.4;if(this.cam.position.set(i.x+us(i.lac)*d+h,i.y+(t.cao??1.7)+p,MZ(i.lac)*d),this.cam.lookAt(i.x+h*.6,i.y+p*.6,0),this.cam.rotateZ(us(c*.23)*.004+h*.012),t.dat){let[I,Z,k]=t.dat.p,[x,R,l]=t.dat.n,K=this.khoangCach()*.05;this.cam.position.set(I+h*K,Z+p*K,k),this.cam.lookAt(x+h*K,R+p*K,l),i.x=I,i.y=Z}this.cam.updateMatrixWorld(),ZU.uCam.value.copy(this.cam.position)}mot(B,U,t={}){ZU.uT.value+=U,this.may(B,U,t);let i=this.c.y,A=this.troi.mot(this.cam,i,U);ZU.uMat.value*=t.suong??1,this.hk.cuoi.uniforms.moXa.value=t.moXa??1,this.hk.cuoi.uniforms.moGan.value=t.moGan??1,ZU.uNguoi.value.set(B.x,B.y-.4,0),this.den.color.copy(A.den),this.den.intensity=A.kDen,this.den.target.position.set(this.c.x,this.c.y,-2),this.den.position.copy(this.den.target.position).addScaledVector(A.dDen,60),this.vom.color.copy(A.hT),this.vom.groundColor.copy(A.hD),this.vom.intensity=A.kH;let s=Uh(3,Math.round(A.chang));this.S.environment=this.mt[s],this.S.environmentIntensity=.55;let n=this.hk.cuoi.uniforms;n.phoi.value=A.phoi,n.nang.value.copy(A.nang),n.ha.value.copy(A.ha),n.toi.value=t.den||0,n.tia2.value.copy(A.mt);let a=this._v=this._v||new _;a.copy(A.dMT).multiplyScalar(800).add(this.cam.position).project(this.cam),this.vt.vt.set(a.x*.5+.5,a.y*.5+.5),this.vt.k=a.z<1?A.tia*uA(0,1.5-tM(a.x,a.y)*.55):0,this.an||this.nui.mot(i,this.net);for(let r of this.dongBo)r(B,U,t);this.r.info.reset(),this.hk.ve(this.S,this.cam,this.vt)}};var{sin:WU,cos:_t,min:Rs,max:Yn,abs:Xe,PI:LU,exp:$Z,hypot:ih,atan2:Wd}=Math;function eM(e){let B=0,U=0;for(let r of e)B+=r.attributes.position.count,U+=r.index.count;let t=new Float32Array(B*3),i=new Float32Array(B*3),A=new Uint32Array(U),s=0,n=0;for(let r of e){t.set(r.attributes.position.array,s*3),i.set(r.attributes.normal.array,s*3);for(let d=0;d<r.index.count;d++)A[n+d]=r.index.array[d]+s;s+=r.attributes.position.count,n+=r.index.count}let a=new rU;return a.setAttribute("position",new oU(t,3)),a.setAttribute("normal",new oU(i,3)),a.setIndex(new oU(A,1)),a}function _d(e,B,U,t=.5,i=0){let A=new Zi(2,2,2,8,8,8),s=A.attributes.position;for(let n=0;n<s.count;n++){let a=s.getX(n),r=s.getY(n),d=s.getZ(n),o=4.2,c=(Xe(a)**o+Xe(r)**o+Xe(d)**o)**(1/o),h=Yn(Xe(a),Xe(r),Xe(d));a*=h/c,r*=h/c,d*=h/c;let p=(r+1)/2,I=.82+.18*WU(Rs(1,p*1.15)*LU*.62)-i*p*p;s.setXYZ(n,a*e*.5*I,p*B,d*U*.5*(I-p*p*.18))}return A.computeVertexNormals(),new rU().copy(A)}var AM=()=>zB(new JB({color:16774882,roughness:.16,envMapIntensity:1.5}),{ten:"menrang",rim:1.1,fSang:"totalEmissiveRadiance+=vec3(.16,.14,.11);"}),sM=(e=16740230)=>zB(new JB({color:e,roughness:.24,envMapIntensity:1.3}),{ten:"loi",rim:1.2,fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.13;"}),eh={nhua:{l:16740230,r:16774882,n:10,chi:["#9edbd1","#fffffa",0,.021]},tho:{l:16754884,r:16777215,n:8,chi:["#ff9a3d","#ffe0b0",0,.027]},ca:{l:5997736,r:15924223,n:9,chi:["#5d7388","#d8ecff",0,.03]},ma:{l:7212070,r:16182746,n:10,chi:["#7d0a20","#ff5a5a",0,.024]},cot:{l:14692392,r:16777215,n:8,chi:["#8b98a8","#ffffff",1,.1]},vang:{l:8068920,r:16762429,n:10,chi:["#a8690c","#ffe487",2,.055]}},yi=(e,B,U={},t={})=>zB(new JB({color:B,roughness:.5,...U}),{ten:e,rim:1,...t}),Gt=(e,B,U=0,t=0,i=0,A)=>{let s=new cB(e,B);return s.position.set(U,t,i),A&&s.rotation.set(...A),s.castShadow=!0,s},qZ=(e,B,U,t=0)=>{let i=new As(.5,1,4,3).rotateY(LU/4),A=i.attributes.position;for(let s=0;s<A.count;s++){let n=A.getY(s)+.5;A.setXYZ(s,A.getX(s)*e*1.42*(1+.25*WU(n*LU)),n*B,A.getZ(s)*U*1.42-t*n*n)}return i.computeVertexNormals(),i},nM=(e,B)=>{let U=new As(.5,1,14,6),t=U.attributes.position;for(let i=0;i<t.count;i++){let A=t.getY(i)+.5;t.setXYZ(i,t.getX(i)*e*(1+.5*WU(A*LU*.9)),A*B,t.getZ(i)*e-.05*A*A)}return U.computeVertexNormals(),U},Ah=(e,B=.02)=>{let U=new ze;U.moveTo(...e[0]);for(let t=1;t<e.length;t++)e[t].length===4?U.quadraticCurveTo(...e[t]):U.lineTo(...e[t]);return new cA(U,{depth:B,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10}).translate(0,0,-B/2)},Ms=()=>Ah([[0,0],[.12,.3,.42,.34],[.5,.2,.62,.02],[.48,.08,.42,-.06],[.34,.04,.24,-.12],[.16,-.02,.02,-.12],[0,0]],.012),sh=e=>{let B=new DB,U=Gt(new HU(.022,.022,.2,10).rotateZ(LU/2),e,-.1,0,0),t=new PU(.075,.024,8,20);return B.add(U,Gt(t,e,-.2,.085,0,[0,LU/2,0]),Gt(t,e,-.2,-.085,0,[0,LU/2,0])),B},nh=(e,B,U=.15)=>{let t=new DB,i=7,A=[],s=[];for(let a=0;a<=i*2;a++){let r=a/(i*2)*2*LU,d=a%2?.15:.075,o=a%2?1.16:1.04;A.push(_t(r)*U,0,WU(r)*U,_t(r)*U*o,d,WU(r)*U*o),a<i*2&&s.push(a*2,a*2+1,a*2+2,a*2+2,a*2+1,a*2+3)}let n=new rU;n.setAttribute("position",new _B(A,3)),n.setIndex(s),n.computeVertexNormals(),e.side=aU,t.add(Gt(n,e),Gt(new PU(U,.016,8,28).rotateX(LU/2),e));for(let a=0;a<i;a++){let r=(a*2+1)/(i*2)*2*LU;t.add(Gt(new zU(.02,10,8),a%2?B:e,_t(r)*U*1.16,.165,WU(r)*U*1.16))}return t},ah=()=>yi("vang2",16762429,{metalness:1,roughness:.2},{fSang:"totalEmissiveRadiance+=vec3(.16,.09,.01);"}),Ed=(e=16723797)=>yi("ngoc",e,{roughness:.08,envMapIntensity:2},{fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.45;"});function aM(e="nhua"){let B=new DB,U=eh[e]||eh.nhua,t=sM(U.l),i=AM(),A=U.n;i.color.set(U.r),e==="vang"&&(i.metalness=1,i.roughness=.2),e==="ma"&&(i.roughness=.1);let s=o=>{let c=new DB,h=[],p=.235,I=.3,Z=J=>{let N=(J-.5)*LU*1.04;return[_t(N)*I*1.05,WU(N)*p,N]},k=(J,N,g=0)=>{let[G,z,f]=Z(N);J.rotateY(-f+LU/2),J.translate(G*(1-g),.035,z*(1-g)),h.push(J)};for(let J=0;J<A;J++){let N=(J+.5)/A,g=1-Xe(N-.5)*2;if(e==="ca"){k(qZ(.098,.2+.06*g,.05,.04),N+(o?0:.5/A)),J<A-1&&k(qZ(.08,.14,.04,.02),N+(o?.5:0)/A+.02,.24);continue}if(e==="ma"&&g>.4&&g<.62){k(nM(.085,o?.36:.22),N);continue}let G=e==="cot",z=G?.115:.082+.035*g,f=G?.15:(o?.135:.11)+.03*g+(e==="tho"?o&&g>.7?.2:-.03:0)-(e==="ma"?.03:0);k(_d(e==="tho"&&o&&g>.7?.14:z,f,.075,.5,G?0:g>.45&&g<.68?.3:.05),e==="tho"&&g>.7?.5+(N>.5?.072:-.072):N)}let x=new cB(eM(h),i),R=34,l=12,K=[],M=[],m=[];for(let J=0;J<=R;J++){let N=-.03+1.06*J/R,[g,G,z]=Z(N),f=_t(z)*1,b=WU(z)*1,y=1-Yn(0,Xe(N-.5)*2-.92)*6;for(let W=0;W<=l;W++){let v=W/l*2*LU,BB=1+(e==="cot"?0:.12)*_t(N*A*2*LU),aB=.066*y*(WU(v)>0?BB:1),w=.06*y*(WU(v)>0?BB:1);K.push(g+f*_t(v)*aB,WU(v)*w,G+b*_t(v)*aB),M.push(f*_t(v),WU(v),b*_t(v))}}for(let J=0;J<R;J++)for(let N=0;N<l;N++){let g=J*(l+1)+N,G=g+l+1;m.push(g,g+1,G,G,g+1,G+1)}let u=new rU;u.setAttribute("position",new _B(K,3)),u.setAttribute("normal",new _B(M,3)),u.setIndex(m),u.computeVertexNormals();let q=new cB(u,t);t.side=aU;let $=new cB(new zU(.2,20,10,0,6.3,0,1.2),t);$.scale.set(1.25,.28,.95),$.position.set(.07,-.045,0),c.add(x,q,$),c.children.forEach(J=>J.castShadow=!0);let C=new DB;return c.position.set(.05,0,0),o&&(c.scale.y=-1),C.add(c),C};B.tren=s(!0),B.duoi=s(!1),B.tren.position.y=.17,B.duoi.position.y=-.17;let n=yi("kl",13621472,{metalness:1,roughness:.25}),a=new cB(new PU(.06,.018,10,20),n);a.position.x=-.1,B.add(B.tren,B.duoi,a);let r=B.tren,d=B.duoi;if(B.dong=()=>{},e==="tho"){let o=yi("tai",16777215,{roughness:.8}),c=yi("tai",16752059,{roughness:.8}),h=[-1,1].map(p=>{let I=new DB,Z=Gt(new zU(1,16,12),o,0,.17,0),k=Gt(new zU(1,16,12),c,.02,.17,0);return Z.scale.set(.032,.19,.062),k.scale.set(.024,.14,.038),I.add(Z,k),I.position.set(.02,.05,p*.1),r.add(I),I});B.dong=(p,I)=>h.forEach((Z,k)=>Z.rotation.set((k?1:-1)*.22,0,.35+Rs(1.1,I*.05)+WU(p*7+k*1.7)*.09))}if(e==="ca"){let o=yi("vay",5997736,{roughness:.35});r.add(Gt(Ah([[.16,0],[.08,.2,-.12,.3],[-.06,.12,-.1,0]],.03),o,.04,.03,0));for(let c of[-1,1])r.add(Gt(new zU(.045,14,10),yi("mat",16777215,{roughness:.1}),.2,.09,c*.16),Gt(new zU(.026,12,8),yi("mat",658708,{roughness:.05}),.228,.1,c*.182)),d.add(Gt(Ah([[0,0],[-.05,.1,-.2,.16],[-.12,.05,-.1,0]],.02),o,.02,-.02,c*.24,[c*1.9,0,0]))}if(e==="ma"){let o=yi("doi",2756656,{roughness:.6,side:aU}),c=[-1,1].map(h=>{let p=new DB,I=Gt(Ms(),o);return I.rotation.set(0,h>0?-LU/2:LU/2,0),p.add(I),p.position.set(.02,.05,h*.16),r.add(p),p});B.dong=(h,p,I)=>c.forEach((Z,k)=>Z.rotation.x=(k?-1:1)*(.35+WU(h*(I?7:15))*(I?.35:.5)))}if(e==="cot"){let o=yi("chan",16758062,{roughness:.35}),c=sh(yi("kl2",15249482,{metalness:1,roughness:.25}));c.position.set(-.12,0,0),B.add(c);for(let I of[-1,1]){let Z=Gt(new zU(1,16,10),o,.1,-.1,I*.13);Z.scale.set(.12,.05,.075),d.add(Z)}let h=new mi(new class extends Et{getPoint(I,Z=new _){let k=I*LU*10;return Z.set(_t(k)*.05+.02,(I-.5)*.3,WU(k)*.05)}},70,.011,6),p=Gt(h,n);B.add(p),B.dong=(I,Z,k,x)=>{c.rotation.x=-I*(x?9:2.5),p.scale.y=B.tren.position.y/.15}}if(e==="vang"){let o=ah(),c=nh(o,Ed(),.13);c.position.set(.05,.045,0),r.add(c);let h=Gt(new Kn(.036,0),Ed(10479871),.375,-.1,0);r.add(h),B.dong=p=>h.rotation.x=p*1.5}return B.mo=o=>{B.tren.rotation.z=o*.55,B.duoi.rotation.z=-o*.55;let c=.13+o*.05;B.tren.position.y=c,B.duoi.position.y=-c},B.mo(.4),B}var Xd=class{constructor(B,U){this.canh=B,this.cu=U,this.doi("nhua");let t=this.n=60,i=this.g=new rU;this.P=new Float32Array((t+1)*6),this.Uv=new Float32Array((t+1)*4),i.setAttribute("position",new oU(this.P,3)),i.setAttribute("uv",new oU(this.Uv,2));let A=[];for(let s=0;s<t;s++)A.push(s*2,s*2+1,s*2+2,s*2+2,s*2+1,s*2+3);i.setIndex(A),this.m=new cB(i,new gU({side:aU,toneMapped:!1,uniforms:this.uc={cang:{value:0},m1:{value:new TB},m2:{value:new TB},kieu:{value:0},dai:{value:1}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform float cang,kieu,dai; uniform vec3 m1,m2; void main(){ float x=abs(v.x-.5)*2.; float t=.5+.5*sin(v.y*46.+v.x*5.); vec3 c=mix(m1,m2,t*.6+.4*(1.-x)); float k=1.05+cang*.55; if(kieu>1.5){ float u=fract(v.y*6.5),i=mod(floor(v.y*6.5),2.); vec2 q=vec2((v.x-.5)*2.,(u-.5)*2.3); if(i<.5){ float d=abs(length(q*vec2(1.15,.8))-.78); if(d>.25) discard; c=mix(m2,m1,d*3.4); } else { if(abs(q.x)>.24||abs(q.y)>1.1) discard; c=mix(m2,m1,abs(q.x)*2.6); } x=0.; } else if(kieu>.5){ float a=v.y/dai*150.; float d=abs((v.x-.5)*2.-sin(a)*.8); float w=.26+.34*abs(cos(a)); if(d>w) discard; c=mix(m2,m1,.25+.5*(.5-.5*cos(a))+d*.4); x=0.; } gl_FragColor=vec4(c*k*(1.-x*x*.35),1.); }"})),this.datChi(),this.m.frustumCulled=!1,B.add(this.m),this.goc=0,this.mo=.4,this.day=0,this.diem=[],this.tuT=new _,this.nay=0}doi(B){this.ham&&(this.canh.remove(this.ham),this.ham.traverse(U=>{U.geometry?.dispose(),U.material?.dispose()})),this.ham=aM(B),this.canh.add(this.ham),this.loai=B,this.datChi()}datChi(){let B=eh[this.loai].chi;this.rong=B[3],this.uc&&(this.uc.m1.value.set(B[0]),this.uc.m2.value.set(B[1]),this.uc.kieu.value=B[2])}mot(B,U,t){let i=B.r,A=this.ham,s=ZU.uT.value,n=q=>1-$Z(-U*q),a,r,d=.25,o,c,h=this.cu.tayThe,I=i.tt==="can"&&i.cang&&B.dat<=0?this.cu.tay2(this.tuT):this.tuT.copy(h);if(i.tt==="nghi")a=h.x+B.huong*.12,r=h.y+.06,d=h.z+.1,o=B.huong>0?.15:LU-.15,c=WU(s*.7)+WU(s*1.9)>.6?.35+.35*WU(s*34):.22,A.scale.setScalar(1),t.an&&(A.visible=!1);else{if(A.visible=!0,a=i.x,r=i.y,i.tt==="can"){let q=Rs(1,i.gio/i.han);o=i.vat?Wd(i.y-B.y,i.x-B.x):Wd(-i.ny,-i.nx),c=i.gio<.05?1-i.gio*20:.12+.05*WU(s*20);let $=i.vat&&i.vat.loai!=="thu"?0:Yn(0,q-.35)*.09;a+=(i.nx||0)*.03+WU(s*71)*$,r+=(i.ny||0)*.03+_t(s*83)*$}else o=i.tt==="bay"?Wd(i.dy,i.dx):Wd(i.y-B.y,i.x-B.x)+WU(s*30)*.5,c=i.tt==="bay"?1.5:.5+.4*WU(s*40);d=i.vat?i.vat.zRang??.5:.3}let Z=o-this.goc;for(;Z>LU;)Z-=2*LU;for(;Z<-LU;)Z+=2*LU;this.goc+=Z*n(i.tt==="nghi"?14:60),this.mo+=(c-this.mo)*n(70),A.position.set(a-(i.tt==="can"?_t(this.goc)*.2:0),r-(i.tt==="can"?WU(this.goc)*.2:0),d),A.rotation.set(0,0,this.goc),A.rotateX(_t(this.goc)<0?LU+.25:.25),A.rotateY(-.25),A.mo(this.mo),A.dong(s,ih(B.vx,B.vy),B.luon,i.tt==="can"),this.vtHam=A.position;let k=this.diem;k.length=0,k.push(I.x,I.y,I.z);for(let q=i.moc.length-1;q>=0;q--)k.push(i.moc[q].x,i.moc[q].y,.35);k.push(A.position.x-_t(this.goc)*.12,A.position.y-WU(this.goc)*.12,d);let x=this.n,R=i.tt==="nghi";if(this.m.visible=!R,R){this.nay=0;return}let l=0,K=[];for(let q=3;q<k.length;q+=3){let $=ih(k[q]-k[q-3],k[q+1]-k[q-2],k[q+2]-k[q-1]);K.push($),l+=$}this.uc.dai.value=Yn(1.2,l);let M=i.tt==="can"?i.cang?0:Rs(1.4,Yn(0,i.L-l)*.5+.05):i.tt==="ve"?.5:.12;this.day+=(M-this.day)*n(18),i.tt==="can"&&i.gio<U*1.5&&(this.nay=.16),this.nay*=$Z(-U*6),this.m.material.uniforms.cang.value=i.cang?Rs(1,i.gio/i.han)*.6+.3:0;let m=0,u=0;for(let q=0;q<=x;q++){let $=q/x*l;for(;m<K.length-1&&$>u+K[m];)u+=K[m],m++;let C=K[m]>1e-5?Rs(1,($-u)/K[m]):0,J=m*3,N=k[J+3]-k[J],g=k[J+4]-k[J+1],G=ih(N,g)||1,z=WU(C*LU),f=this.nay*z*WU(s*90+C*9)+(i.tt==="ve"?WU(C*14+s*30)*.12*z:0),b=k[J]+N*C-g/G*f,y=k[J+1]+g*C+N/G*f-z*this.day,W=k[J+2]+(k[J+5]-k[J+2])*C,v=this.rong,BB=q*6;this.P[BB]=b-g/G*v,this.P[BB+1]=y+N/G*v,this.P[BB+2]=W,this.P[BB+3]=b+g/G*v,this.P[BB+4]=y-N/G*v,this.P[BB+5]=W,this.Uv.set([0,$,1,$],q*4)}this.g.attributes.position.needsUpdate=!0,this.g.attributes.uv.needsUpdate=!0}};var{exp:Dn,hypot:rh,max:KZ,min:gZ,sqrt:rM,abs:$s}=Math,$t=(e,B,U)=>(U=gZ(1,KZ(0,(U-e)/(B-e))),U*U*(3-2*U));function CZ(e,B){let U=e.attributes.position.array,t=e.index.array,i=U.length/3,A=new Int32Array(i),s=new Map,n=[];for(let M=0;M<i;M++){let m=Math.round(U[M*3]*200)+"_"+Math.round(U[M*3+1]*200)+"_"+Math.round(U[M*3+2]*200),u=s.get(m);u===void 0&&(s.set(m,u=n.length/3),n.push(U[M*3],U[M*3+1],U[M*3+2])),A[M]=u}let a=n.length/3,r=new Float32Array(n),d=new Uint32Array(t.length);for(let M=0;M<t.length;M++)d[M]=A[t[M]];let o=M=>{let m=new Float32Array(a*3);for(let u=0;u<d.length;u+=3){let q=d[u]*3,$=d[u+1]*3,C=d[u+2]*3,J=M[$]-M[q],N=M[$+1]-M[q+1],g=M[$+2]-M[q+2],G=M[C]-M[q],z=M[C+1]-M[q+1],f=M[C+2]-M[q+2],b=N*f-g*z,y=g*G-J*f,W=J*z-N*G;for(let v of[q,$,C])m[v]+=b,m[v+1]+=y,m[v+2]+=W}for(let u=0;u<a;u++){let q=rh(m[u*3],m[u*3+1],m[u*3+2])||1;m[u*3]/=q,m[u*3+1]/=q,m[u*3+2]/=q}return m},c=(M,m,u)=>{let q=new Float32Array(a),$=new Float32Array(a*3),C=new Float32Array(a);for(let J=0;J<a;J++)q[J]=u(r[J*3],r[J*3+1],r[J*3+2]);for(let J=0;J<m;J++){$.fill(0),C.fill(0);for(let N=0;N<d.length;N+=3)for(let g=0;g<3;g++){let G=d[N+g],z=d[N+(g+1)%3];for(let f=0;f<3;f++)$[G*3+f]+=M[z*3+f],$[z*3+f]+=M[G*3+f];C[G]++,C[z]++}for(let N=0;N<a;N++)if(q[N]>0&&C[N])for(let g=0;g<3;g++)M[N*3+g]+=($[N*3+g]/C[N]-M[N*3+g])*q[N]}},h=(M,m)=>{for(let u=0;u<a;u++){let q=M[u*3],$=M[u*3+1],C=M[u*3+2];if(!(C<20))for(let[J,N,g,G]of B){let z=rh(q-J,$-N),f=G+m;if(z>=f+5)continue;let b=z<f?g+rM(f*f-z*z):g,y=z<f*.92?1:1-$t(f*.92,f+5,z);b>C&&(M[u*3+2]=C+(b-C)*y)}}},p=M=>$t(10,24,M),I=r.slice();h(r,.75),c(r,3,(M,m,u)=>{let q=0;for(let[$,C,,J]of B)q=KZ(q,1-$t(J*.9,J*1.5,rh(M-$,m-C)));return q*.5*p(u)}),h(r,.45);let Z=r.slice();c(Z,70,(M,m,u)=>.6*p(u)*$t(94,101,m-0)*(1-$t(114,121,m))*(1-$t(38,48,$s(M)))),c(Z,60,(M,m,u)=>.6*p(u)*(1-$t(9,16,$s(M)))*$t(86,95,m)*(1-$t(112,120,m))),c(Z,110,(M,m,u)=>.6*p(u)*$t(36,43,m)*(1-$t(64,69,m))*(1-$t(30,40,$s(M))));for(let M=0;M<a;M++){let m=Z[M*3],u=Z[M*3+1],q=Z[M*3+2],$=$s(m),C=Math.sign(m),J=p(q);if(!J)continue;let N=Dn(-(((u-104)/9)**2))*(1-$t(36,48,$))*J,g=N*(3.2+4.6*Dn(-((($-21)/11)**2))-3.5*$t(28,42,$)),G=0,z=N*1.2,f=Dn(-(((u-97)/8)**2)-(($-10)/7)**2)*J;g+=f*4.5,z+=f*4.2;let b=Dn(-(((u-53)/13)**2))*J*(1-$t(30,50,$));g+=b*(gZ($*$*.03,14)-3.5),G+=C*b*3.2*$t(6,24,$);let y=Dn(-(((u-71)/10)**2)-(($-28)/10)**2)*J;G+=C*y*1.6,g+=y*3.4,z+=y*5,Z[M*3]=m+G,Z[M*3+1]=u+g,Z[M*3+2]=q+z}c(Z,3,(M,m,u)=>.4*p(u)*(m<125?1:0)*(1-$t(40,50,$s(M)))),h(Z,.5);let k=o(r),x=o(Z),R=new Float32Array(i*3),l=new Float32Array(i*3),K=e.attributes.normal.array;for(let M=0;M<i;M++){let m=A[M]*3,u=$s(r[m+2]-I[m+2])>.02;for(let q=0;q<3;q++)U[M*3+q]=r[m+q],R[M*3+q]=Z[m+q],l[M*3+q]=x[m+q],u&&(K[M*3+q]=k[m+q])}return e.setAttribute("aC",new oU(R,3)),e.setAttribute("aCn",new oU(l,3)),e}var{sin:RA,cos:dM,PI:dh,min:oM}=Math,cM=[{x:-21,a:108.7,b:126,r:4.2,z:1.9,kieu:1,da:[]},{x:3.5,a:109.6,b:125.6,r:1.9,z:-1.5,kieu:2,da:[]},{x:-10.5,a:109.6,b:148.6,r:3.6,z:-2.4,kieu:3,da:[]},{x:21.5,a:109.4,b:158.6,r:6.4,z:1.9,kieu:4,da:[]},{x:-10.8,a:151,b:171.4,r:4.4,z:-2.4,kieu:5,da:[]}],hM=e=>`varying vec2 v; varying vec3 w; varying float cg; uniform float uT,H,hat,R; uniform int kieu; uniform vec3 da[5]; uniform float x0; ${Xt} ${e}
 vec3 nong(float t){ vec3 c=mix(vec3(.035,.010,.009),vec3(.36,.035,.008),smoothstep(0.,.28,t)); c=mix(c,vec3(1.9,.36,.03),smoothstep(.25,.58,t)); c=mix(c,vec3(3.1,1.15,.16),smoothstep(.55,.82,t)); return mix(c,vec3(3.6,2.3,.75),smoothstep(.84,1.,t)); }
 vec2 o2(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.,k=0.; for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){ vec2 g=vec2(x,y); float h=bm(i+g); vec2 c=g+.5+.38*sin(vec2(h,fract(h*7.3))*6.28+uT*.12)-f; float d=dot(c,c); if(d<a){ b=a; a=d; k=h; } else if(d<b) b=d; } return vec2(sqrt(b)-sqrt(a),k); }
 void main(){ float X=(v.x-.5)*R, Y=(1.-v.y)*H, t=0., al=1.; vec3 c;
 if(kieu==1){ float ro=R*.36*(.84+.12*sin(w.y*.55+1.)+.08*sin(w.y*1.3))+smoothstep(3.5,0.,w.y-109.8)*.55; float k=abs(X)/ro; float n=fb(vec2(X*1.3,w.y*.22+uT*.75)); float soi=nh(vec2(X*4.2+n*1.6,w.y*.26+uT*1.25))*.6+nh(vec2(X*9.,w.y*.5+uT*2.1))*.4; float d=abs(X)+(n-.5)*.5; t=.43+.85*(soi-.38)+.16*(1.-k); float vet=fb(vec2(X*2.6+n*1.4+3.,w.y*.10+uT*.42)), manh=nh(vec2(X*6.5+n*2.,w.y*.20+uT*.9)); float vay=smoothstep(.50,.66,vet+(manh-.5)*.22)*smoothstep(1.,5.,Y)*smoothstep(.3,3.,w.y-109.8); t=mix(t,.26+.16*soi,vay*.85); t-=.06*smoothstep(2.6,0.,Y)+.07*smoothstep(2.,0.,w.y-109.8)-.22*smoothstep(.72,1.,k); al=smoothstep(ro,ro-.16,d)*smoothstep(109.25,109.75,w.y+(n-.5)*.5-abs(X)*.06); c=nong(clamp(t,.1,1.)); c+=vec3(.045,.028,.024)*vay*(1.+cg); }
 else if(kieu==2){ al=0.; t=0.; for(int i=0;i<4;i++){ float f=float(i),h=bm(vec2(f,hat)); float x=(f-1.5)*.38+(h-.5)*.16+sin(w.y*.8+uT*1.1+f*2.)*.035; float v2=3.2+h*2.4, ch=.30+.10*h; float q=fract(w.y*ch+uT*v2*ch+h*5.); float giot=sqrt(max(0.,1.-pow((q-.17)/.17,2.)))*step(q,.17)+pow(max(0.,1.-(q-.17)/.55),2.6)*step(.17,q); float day=.028+.022*sin(w.y*2.+uT*5.+f); float ro=mix(day,.16+.05*h,giot); float ngan=smoothstep(2.,9.,Y+f*1.2); ro=mix(max(ro,.15+.05*sin(w.y*1.7+uT*4.+f*2.)),ro*mix(1.,step(.04,giot),ngan*step(.5,fract(h*9.+floor(w.y*ch+uT*v2*ch+h*5.)*.37))),smoothstep(2.2,6.5,Y+f*.7)); float d=abs(X-x); float a1=smoothstep(ro,ro*.62,d)*step(.012,ro); al=max(al,a1); t=max(t,a1*(1.02-.42*smoothstep(0.,ro,d)-.16*smoothstep(4.,15.,Y))); } c=nong(t); al=max(al,smoothstep(.45,.0,Y)*smoothstep(.85,.6,abs(X))); if(Y<.45) c=max(c,nong(.9)*smoothstep(.5,.1,Y)); }
 else if(kieu==3){ float lac=sin(w.y*.17)*.34+sin(w.y*.41+1.)*.12, xa=max(0.,sin(w.y*.23+.6)+.45*sin(w.y*.51)+.15), m1=lac-.22-.10*xa, m2=lac+.10+.80*min(xa,1.), r1=.60+.12*sin(w.y*.37)+.05*sin(w.y*1.1), r2=.27+.08*sin(w.y*.63+2.); float lay=(fb(vec2(X*1.1,w.y*.30+uT*.8))-.5)*.42; float d1=abs(X-m1+lay)/r1,d2=abs(X-m2+lay)/r2; float truoc=1.; float g1=smoothstep(1.06,.80,d1),g2=smoothstep(1.06,.80,d2); float dg=mix(g2>.5?d2:d1,g1>.5?d1:d2,truoc); float n=fb(vec2(X*2.+(dg==d1?0.:9.),w.y*.24+uT*1.2)),n2=fb(vec2(X*4.5+n,w.y*.55+uT*2.2)); t=.40+1.05*(n-.40)+.60*(n2-.44)+.14*(1.-min(dg,1.))-.40*smoothstep(.55,1.,dg); al=max(g1,g2); c=nong(clamp(t,.14,1.)); }
 else if(kieu==4){ float g=0.,vo=0.,k0=0.,bs=0.; for(int i=0;i<4;i++){ float f=float(i), x, day; if(i==0){ x=sin(w.y*.21)*.55+sin(w.y*.53+1.)*.16; day=.78+.16*sin(w.y*.37); } else { x=sin(w.y*.21)*.55+(f==2.?-1.:1.)*(.55+1.15*pow(abs(sin(w.y*(.085+.02*f)+f*1.7)),1.3))+sin(w.y*.8+f)*.10; day=.20+.09*sin(w.y*.5+f*2.); } float d=abs(X-x+(nh(vec2(w.y*1.1+uT*.5,f))-.5)*.20)/day; float s1=smoothstep(1.05,.55,d); if(s1>g){ g=s1; k0=d; bs=f; } vo=max(vo,smoothstep(day*1.+1.1,day*.9,abs(X-x)+(nh(vec2(X*3.,w.y*1.6))-.5)*.9)); } float n=fb(vec2(X*1.7,w.y*.24+uT*.8+bs)); float soi=nh(vec2(X*5.+n*2.,w.y*.34+uT*1.5))*.6+nh(vec2(X*11.,w.y*.7+uT*2.6))*.4; float song=.5+.5*sin(w.y*1.1+uT*3.2+n*5.); t=.50+.60*(soi-.32)+.20*song*(1.-min(k0,1.))-.12*min(1.,k0); float ng=fb(vec2(X*2.4,w.y*1.1)); vec3 da2=vec3(.030,.022,.022)*(.5+ng)+vec3(.55,.07,.01)*smoothstep(1.,.2,1.-vo)*.35*(1.-g); c=mix(da2,nong(clamp(t,.2,1.)),g); al=max(vo*.92,g); }
 else { float ry=Y/H, song=sin(X*2.1+sin(w.y*.35+uT*.7)*.9+uT*.5); float nep=.5+.5*song; float n=fb(vec2(X*1.7+song*.3,w.y*.42+uT*1.5)); float n2=nh(vec2(X*5.5,w.y*.8+uT*3.1)); float ro=R*.44*(1.-.24*ry)+(fb(vec2(w.y*.5+uT*.9,4.))-.5)*.5; float soi5=smoothstep(.30,.06,min(abs(X-.62+sin(w.y*.6+uT)*.10),min(abs(X+.55+sin(w.y*.5+uT*1.2)*.12),abs(X+1.35)+.10))-.10*n2); float rach=max(smoothstep(ry*.80-.28,ry*.80-.08,n*.75+n2*.35+.02),soi5); t=.30+.40*nep*n*1.5+.20*n2+.46*smoothstep(1.4,0.,Y)-.16*ry; t+=.24*(1.-smoothstep(0.,.14,n*.75+n2*.35+.02-(ry*.80-.20))); al=smoothstep(ro,ro-.35,abs(X))*rach*(.66+.34*nep); c=nong(clamp(t,.18,1.)); }
 al*=smoothstep(0.,.12,Y)*smoothstep(0.,.35,H-Y); if(al<.004) discard; c*=.84+.16*cg; gl_FragColor=vec4(suong(c,w),al); }`;function SZ(e,B,U){let t=[],i=hM(U),A=new Gi(1,4);{let d=A.attributes.position;for(let o=0;o<d.count;o++){let c=d.getX(o),h=d.getY(o),p=d.getZ(o),I=1+.12*RA(c*2.6+p*2)+.08*RA(h*3.6-c*2)+.03*RA(p*8+h*7);d.setXYZ(o,c*I,h*I,p*I)}A.computeVertexNormals()}let s=zB(new JB({roughness:.82}),{ten:"dathac",rim:.8,fDau:`float g_t; ${U}`,fMau:"float n1=fb(vTG.xy*1.1+vTG.z*vec2(.5,-.4)),n2=nh(vTG.xy*5.+vTG.z*3.); g_t=smoothstep(.055,.0,abs(n1-.48)+.06*n2); diffuseColor.rgb=mix(vec3(.075,.048,.046),vec3(.26,.16,.135),n1*.7+n2*.3);",fSang:"totalEmissiveRadiance+=vec3(3.,.6,.06)*g_t*.12+vec3(.42,.07,.01)*smoothstep(.2,-.8,normal.y)*.35;"}),n=[];for(let d of cM){let o=new rt(1,1,14,60),c=o.attributes.position;for(let I=0;I<c.count;I++){let Z=c.getY(I)+.5,k=1-Z,x=c.getX(I);c.setXYZ(I,x*d.r,Z*(d.b-d.a),.5*RA(oM(1,k*8)*dh/2)+dM(x*dh)*(d.kieu===1?.7:d.kieu===4?.08:.35))}let h=new cB(o,new gU({transparent:!0,depthWrite:!1,side:aU,toneMapped:!1,uniforms:{...ZU,kieu:{value:d.kieu},H:{value:d.b-d.a},R:{value:d.r},x0:{value:d.x},hat:{value:d.x*.37},da:{value:Array.from({length:5},(I,Z)=>new _(...d.da[Z]||[0,-999,.1]))}},vertexShader:"varying vec2 v; varying vec3 w; varying float cg; void main(){ v=uv; cg=cos((uv.x-.5)*3.1416); vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:i}));h.position.set(d.x,d.a,d.z),h.renderOrder=6,e.add(h),t.push({m:h,x:d.x,a:d.a,b:d.b,k:1,z:d.z,r:d.r*(d.kieu===4?.5:.6)});for(let[I,Z,k]of d.da)n.push([d.x+I*1.12,Z,d.z-.2,k,1.9]);if(d.kieu===1)for(let[I,Z,k]of[])n.push([d.x+I,d.a+Z,d.z+.5,k]);if(d.kieu===5)for(let[I,Z,k]of[[-2.1,0,.5],[2.05,-.05,.42]])n.push([d.x+I,d.a+Z,d.z+.7,k]);if(d.kieu===1||d.kieu===4)continue;let p=!0;for(let I=d.b;I>d.a;I-=.15){let Z=B.dh.d(d.x,I)<0;if(Z&&!p){let k=new cB(new he(1,28),pM(U));k.rotation.x=-dh/2,k.scale.set(d.r*.52,1.4,1),k.position.set(d.x,I+.24,d.z+.5),k.renderOrder=7,e.add(k),t.push({m:k,x:d.x,a:I,b:I,k:1,z:d.z,r:d.r*.5})}p=Z}}let a=new it(A,s,n.length),r=new tt;return n.forEach(([d,o,c,h,p=1],I)=>{r.position.set(d,o,c),r.rotation.set(.2*RA(I*3),.3*RA(I*1.9),.3*RA(I*2)),r.scale.set(h*1.15,h*.8,h*.9*p),r.updateMatrix(),a.setMatrixAt(I,r.matrix)}),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,e.add(a),t.push({m:a,x:999,a:108,b:172,k:1,z:0,r:0,im:!0}),t}var pM=e=>new gU({transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{...ZU},vertexShader:"varying vec2 v; void main(){ v=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 v; uniform float uT; ${e} void main(){ float r=length(v)+(nh(v*3.+uT*.3)-.5)*.5; vec3 c=mix(vec3(3.2,1.5,.25),vec3(.9,.12,.02),smoothstep(.2,.75,r+(nh(v*5.-uT*.5)-.5)*.3)); gl_FragColor=vec4(c,smoothstep(.95,.6,r)); }`});var{sin:bi,cos:ZM,min:di,max:xe,PI:Ba,exp:VJ,hypot:oh,random:lU,abs:LJ,sqrt:mM}=Math,MA="float bm(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(bm(i),bm(i+vec2(1,0)),f.x),mix(bm(i+vec2(0,1)),bm(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ return nh(p)*.55+nh(p*2.1+7.)*.3+nh(p*4.3+3.)*.15; }",kM=[[-19.2,1.8,16,2.6,1.9,0],[18.6,-3,31,2.4,1.9,0],[-9.5,18.2,37,2.2,-2,0],[14.6,36.4,53,2.6,-1.9,0],[-20,18.2,46,2.4,1.7,0],[2.2,14.6,38,1.8,-2.1,0]],Fd=class{constructor(B,U){this.goc=B,this.man=U,this.nam=[],this.phut=[],this.thac=[],this.buom=[],this.vo={},this.noVo=null;let t=Yc.map(p=>zB(new JB({roughness:.3,side:aU}),{ten:"namto",rim:1.3,u:{mn:{value:new TB(p)},chop:{value:0}},vDau:"varying vec3 vR,vNo;",vThan:"vR=position; vNo=normal;",fDau:`varying vec3 vR,vNo; uniform vec3 mn; float g_day,g_cham; ${MA}`,fMau:"float rr=length(vR.xz), gg=atan(vR.z,vR.x); g_day=smoothstep(-.52,-.66,vR.y)*step(rr,.99)*smoothstep(-.76,-.71,vR.y); float th=smoothstep(.0,-.75,vR.y); g_cham=0.; for(int i=0;i<13;i++){ float a=float(i)*2.4, q=.16+.8*sqrt(float(i)/13.); vec2 c=vec2(cos(a),sin(a))*q; g_cham=max(g_cham,smoothstep(1.,.75,length(vR.xz-c)/(.07+.06*bm(vec2(a,q))))); } g_cham*=1.-g_day; vec3 tr=mix(mn*.75+.06,mn*mn*.34,th); diffuseColor.rgb=mix(tr,vec3(1.,.96,.86),g_cham); if(rr<.34&&vR.y<-.7) diffuseColor.rgb=mix(vec3(.75,.80,.92),mn,.35+.25*sin(vR.y*9.)); diffuseColor.rgb=mix(diffuseColor.rgb,mn,g_day);",fSang:"float khia=.55+.45*sin(gg*34.); totalEmissiveRadiance+=mn*g_day*(.55+khia*1.5)*(.85+.15*sin(uT*2.)); totalEmissiveRadiance+=mn*.20+g_cham*vec3(.32,.30,.26); if(rr<.34&&vR.y<-.7) totalEmissiveRadiance+=mn*.22;"})),i=[[0,0],[.28,-.015],[.55,-.075],[.78,-.2],[.94,-.4],[1,-.58],[.985,-.68],[.9,-.66],[.6,-.6],[.26,-.58],[.2,-.62]].map(p=>new mB(...p)),A=new wt(i,40),s=new mi(new ji([[0,-.6,0],[0,-1.15,-.05],[.06,-1.7,-.5],[.12,-2,-.9],[.16,-2.6,-1.5]].map(p=>new _(...p))),20,.19,12),n=new zU(1,22,14);{let p=n.attributes.position;for(let I=0;I<p.count;I++){let Z=p.getX(I),k=p.getY(I),x=p.getZ(I),R=1+.13*bi(Z*4+x*3)+.1*bi(k*5-Z*3)+.05*bi(x*11+k*9);p.setXYZ(I,Z*R,xe(k,-.7)*R,x*R)}n.computeVertexNormals()}let a=zB(new JB({roughness:.9}),{ten:"danam",rim:.9,vDau:"varying vec3 vNo;",vThan:"vNo=normal;",fDau:"varying vec3 vNo;",fMau:"diffuseColor.rgb=mix(vec3(.17,.11,.36),vec3(.07,.44,.46),smoothstep(.35,.75,vNo.y));",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.32;"});U.nam.forEach((p,I)=>{let Z=new DB,k=new cB(A,t[p.mau]),x=new cB(s,t[p.mau]);k.castShadow=x.castShadow=k.receiveShadow=!0,Z.add(k,x),Z.position.set(p.x,p.y,0),Z.scale.setScalar(p.r),I%2&&(x.scale.x=-1);let R=new cB(n,a);R.scale.set(.8,.55,1.7),R.position.set((I%2?-1:1)*.16,-2.8,-2.3),R.rotation.set(.12,.2*bi(I*3),.1*bi(I*5)),R.castShadow=R.receiveShadow=!0,Z.add(R),B.add(Z),this.nam.push({n:p,g:Z,m:k,p:0,v:0})});for(let p of U.phut){let I=p.y1-p.y0,Z=(p.x1-p.x0)/2,k=new HU(1,1,1,28,24,!0).translate(0,.5,0),x={...ZU,suc:{value:0},hoi:{value:p.kieu==="hoi"?1:0},H:{value:I}},R=[.55,.92].map((m,u)=>{let q=new cB(k,new gU({transparent:!0,depthWrite:!1,side:aU,toneMapped:!1,uniforms:{...x,lop:{value:u}},vertexShader:"varying vec2 v; varying vec3 w,n; uniform float suc,uT,lop,H; void main(){ v=uv; vec3 p=position; float no=mix(.42,1.,smoothstep(0.,.5,p.y))+.35*smoothstep(.75,1.,p.y); p.xz*=no*(1.+.12*sin(p.y*14.-uT*13.+lop*2.)); vec4 q=modelMatrix*vec4(p,1.); w=q.xyz; n=normalize(vec3(position.x,0.,position.z)); gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec2 v; varying vec3 w,n; uniform float suc,uT,hoi,lop,H; ${Xt} ${MA} void main(){ float y=v.y; float a=nh(vec2(v.x*14.+lop*5.,w.y*.45-uT*(hoi>.5?6.:12.)))*.6+nh(vec2(v.x*30.,w.y*.9-uT*18.))*.4; float d=abs(n.z); float k=smoothstep(.28,.72,a+.18*lop-.1)*mix(.25,1.,d); float ngon=smoothstep(1.,.72,y+(a-.5)*.35); k*=ngon*smoothstep(0.,.03,y); vec3 c=mix(mix(vec3(.45,.86,.92),vec3(1.05,1.12,1.12),smoothstep(.4,.75,a)),mix(vec3(1.,.42,.16),vec3(1.2,.86,.62),smoothstep(.35,.75,a)),hoi); c=suong(c,w); float al=k*smoothstep(0.,.25,suc)*mix(.82,.5,hoi)*(lop>.5?.6:.9); gl_FragColor=vec4(c,al); }`}));return q.position.set((p.x0+p.x1)/2,p.y0,0),q.userData.r=Z*m,q.renderOrder=8+u,q.frustumCulled=!1,B.add(q),q}),l=new cB(new PU(Z*.62,.2,10,30),zB(new JB({color:p.kieu==="hoi"?5907477:14205852,roughness:.7}),{ten:"mieng",rim:.6})),K=new cB(new he(Z*.6,26),new Wt({color:p.kieu==="hoi"?10103816:3127216}));l.rotation.x=K.rotation.x=-Ba/2;let M=p.y0+.4;for(;U.dh.d((p.x0+p.x1)/2,M)>.05&&M>p.y0-4;)M-=.05;if(l.position.set((p.x0+p.x1)/2,M+.05,-.6),K.position.set((p.x0+p.x1)/2,M+.09,-.6),l.receiveShadow=!0,p.kieu==="hoi"){let[m,u]=_i.mienghoi.map(Ht),q=new cB(Qi(m),zB(new JB({map:Oi(u),roughness:.8}),{ten:"mienghoi",rim:.8,u:{suc:x.suc},vDau:"varying float vh;",vThan:"vh=position.y;",fDau:"uniform float suc; varying float vh;",fMau:"float g_lu=max(smoothstep(.03,.14,diffuseColor.r-diffuseColor.b),smoothstep(1.42,1.6,vh)*.7); diffuseColor.rgb*=1.9;",fSang:"totalEmissiveRadiance+=vec3(3.2,.85,.1)*g_lu*(.55+.25*sin(uT*3.)+suc*1.2);"}));M=p.y0+.5,q.scale.setScalar(1.75),q.position.set((p.x0+p.x1)/2,M-2.75,-1.5),q.rotation.x=.28,q.castShadow=q.receiveShadow=!0,B.add(q)}else B.add(l,K);p.day=M,this.phut.push({z:p,lop:R,h:I,u:x,r:Z,t:0})}this.bong=U.vat.filter(p=>p.loai==="bong");let r=new gU({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{...ZU,sap:{value:0}},vertexShader:"varying vec3 n,w,o; uniform float uT,sap; void main(){ vec3 p=position; float l=.03+.05*sap; p*=1.+l*sin(uT*3.1+p.y*3.)+l*sin(uT*4.3+p.x*4.); o=position; vec4 q=modelMatrix*vec4(p,1.); w=q.xyz; n=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 n,w,o; uniform float uT,sap; ${Xt} ${MA} void main(){ vec3 N=normalize(n),V=normalize(uCam-w); float f=1.-max(dot(N,V),0.); float t=fb(o.xy*1.6+vec2(uT*.2,-uT*.13))*3.+f*4.+o.y; vec3 cv=.55+.45*cos(6.283*(t*.35+vec3(.0,.33,.67))); vec3 h=normalize(V+vec3(-.45,.75,.5)); float sp=pow(max(dot(N,h),0.),70.)*1.6+pow(max(dot(N,normalize(V+vec3(.6,-.5,.4))),0.),40.)*.35; vec3 c=mix(vec3(.75,.97,1.),cv*1.25,.55); c=mix(c,vec3(1.,.55,.5),sap*.6); float a=.10+pow(f,2.2)*.85+sp; gl_FragColor=vec4(suong(c+sp,w),min(a,1.)); }`}),d=new zU(1,36,24);this.qua=Array.from({length:14},()=>{let p=new cB(d,r.clone());return p.material.uniforms={...ZU,sap:{value:0}},p.visible=!1,p.renderOrder=9,p.frustumCulled=!1,B.add(p),p}),this.lua=(U.lua||[]).map(p=>{let I=new rt(1,1,90,40),Z=I.attributes.position,k=p.x1-p.x0+3;for(let R=0;R<Z.count;R++){let l=Z.getX(R)*k,M=1.75-12.75*(1-(.5-Z.getY(R)))**1.7,m=xe(0,M-1.1)/.65;Z.setXYZ(R,l,-m*m*.7,M)}I.computeBoundingSphere();let x=new cB(I,new gU({side:aU,toneMapped:!1,uniforms:{...ZU,dang:{value:0},x0:{value:p.x0},x1:{value:p.x1},cao:{value:p.cao}},vertexShader:"varying vec3 w; varying float mt; uniform float uT,dang,x0,x1,cao; void main(){ vec3 p=position; mt=p.y; float wx=(modelMatrix*vec4(p,1.)).x; float ph=dang*cao*pow(max(0.,sin((wx-x0)/(x1-x0)*3.14159)),.7)*smoothstep(-11.5,-5.,p.z)*sqrt(max(0.,1.-pow(max(0.,p.z-.3)/1.45,2.))); p.y+=ph; p.y+=(sin(p.x*.55+uT*1.3+p.z*.4)*.14+sin(p.x*1.3-uT*1.9+p.z)*.08); vec4 q=modelMatrix*vec4(p,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 w; varying float mt; uniform float uT,dang; ${Xt} ${MA} float o2(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){ vec2 g=vec2(x,y); float h=bm(i+g); vec2 c=g+.5+.36*sin(uT*.35+vec2(h,fract(h*7.3))*6.28)-f; float d=dot(c,c); if(d<a){ b=a; a=d; } else if(d<b) b=d; } return sqrt(b)-sqrt(a); } void main(){ vec2 p=vec2(w.x*.42,w.z*.62-w.y*.62-uT*.14); p+=vec2(fb(p*1.4+uT*.1),fb(p*1.4+9.-uT*.08))*.9; float e=o2(p); float n=fb(p*2.4+uT*.12); float nut=smoothstep(.34,.02,e+n*.12); vec3 vo=mix(vec3(.10,.018,.012),vec3(.42,.06,.015),n); vec3 lu=mix(vec3(1.9,.34,.03),vec3(3.2,1.5,.28),smoothstep(.35,1.,nut)); vec3 c=mix(vo,lu,nut*(.8+.2*sin(uT*2.+w.x))); vec3 N=normalize(cross(dFdx(w),dFdy(w))); c*=.72+.5*abs(N.y)*(.8+dang*.45)+.35*abs(N.z)*dang; gl_FragColor=vec4(mix(c,suong(c,w),.35),1.); }`}));return x.position.set((p.x0+p.x1)/2-1.2,0,0),x.frustumCulled=!1,B.add(x),{z:p,m:x}});for(let[p,I,Z,k,x,R]of kM){let l=new rt(1,1,10,40),K=l.attributes.position;for(let m=0;m<K.count;m++){let u=K.getY(m)+.5,q=1-u;K.setXYZ(m,K.getX(m)*k*(.72+.4*q),u*(Z-I),.5*bi(di(1,q*5)*Ba/2)+ZM(K.getX(m)*Ba)*.3)}let M=new cB(l,new gU({transparent:!0,depthWrite:!1,side:aU,toneMapped:!1,uniforms:{...ZU,lua:{value:R},H:{value:Z-I},hat:{value:(p*.37+I*.11)%7}},vertexShader:"varying vec2 v; varying vec3 w; void main(){ v=uv; vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec2 v; varying vec3 w; uniform float uT,lua,H,hat; ${Xt} ${MA} void main(){ float x=v.x-.5; float sp=lua>.5?1.6:9.; x+=lua*(nh(vec2(w.y*.22+uT*.25,hat))-.5)*.22; float a=nh(vec2((x+hat)*9.,w.y*.30+uT*sp*.45))*.55+nh(vec2((x+hat)*24.,w.y*.55+uT*sp*.8))*.45; float me=smoothstep(.5,.30,abs(x)+(nh(vec2(w.y*.8+uT*sp*.6,3.))-.5)*.16); float dau=smoothstep(1.,.97,v.y),cuoi=smoothstep(0.,.5/H,v.y); vec3 c; float al; if(lua>.5){ c=mix(vec3(.42,.045,.01),vec3(3.1,1.25,.18),smoothstep(.34,.74,a+.12*sin(w.y*.5+uT*1.1+hat))); c=mix(c,vec3(.28,.03,.012),smoothstep(.22,.42,abs(x))*.8); c+=vec3(2.2,.8,.12)*smoothstep(1.6/H,0.,v.y)*.6; al=me*dau*cuoi; } else { c=mix(vec3(.30,.74,.76),vec3(1.02,1.1,1.08),smoothstep(.38,.72,a)); c=mix(c,vec3(1.1),smoothstep(.16,.0,v.y)*.7); al=me*dau*cuoi*mix(.55,.95,smoothstep(.3,.7,a)); } gl_FragColor=vec4(suong(c,w),al); }`}));M.position.set(p,I,x),M.renderOrder=6,B.add(M),this.thac.push({m:M,x:p,a:I,b:Z,k:R,z:x,r:k})}this.thac.push(...SZ(B,U,MA));for(let p of U.vat)if(p.loai==="chim"){let I=new DB,Z=zB(new JB({color:9434111,roughness:.6,side:aU}),{ten:"buom",rim:1.2,vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR;",fMau:"float vv=length(vR.xy); diffuseColor.rgb=mix(vec3(.05,.16,.34),vec3(.25,.95,1.),smoothstep(.62,.12,vv)); float mt=length(vR.xy-vec2(.36,.12)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.5,.95),smoothstep(.09,.06,mt)); ",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.8;"}),k=zB(new JB({color:3814752,roughness:.8}),{ten:"buomthan",rim:1}),x=new cB(new Zn(.13,.5,6,14),k),R=[-1,1].map(K=>{let M=new DB,m=new cB(Ms(),Z),u=new cB(Ms(),Z);return m.scale.set(2.4,2.6,1),u.scale.set(1.5,-1.9,1),u.position.y=-.12,M.add(m,u),M.scale.x=K,I.add(M),M}),l=[-1,1].map(K=>{let M=new cB(new PU(.22,.014,6,14,1.7),k);return M.position.set(K*.05,.36,0),M.rotation.set(0,K>0?0:Ba,.2),M});I.add(x,...l),I.traverse(K=>K.castShadow=!0),B.add(I),p.zRang=.3,this.buom.push({v:p,g:I,L:R})}let o=new rt(1,1,24,44),c=o.attributes.position;for(let p=0;p<c.count;p++){let I=.5-c.getY(p),Z=c.getX(p),k=1,x=I,R=.12*bi(Z*17)*x;c.setXYZ(p,Z*(4.3-.5*x),-x*x*1.5,1.55+.42*mM(xe(0,1-4*Z*Z))-.42+bi(di(1,x*3)*Ba/2)*.55+R)}let h=new cB(o,new gU({transparent:!0,toneMapped:!1,depthWrite:!1,side:aU,uniforms:{...ZU},vertexShader:"varying vec3 w; varying vec2 v; void main(){ v=uv; vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 w; varying vec2 v; uniform float uT; ${Xt} ${MA} void main(){ float d=1.; float n=fb(w.xz*1.5+uT*.4); vec3 c=mix(vec3(.05,.55,.56),vec3(.55,.96,.90),n); c+=smoothstep(.62,.7,n)*.4; float a=nh(vec2(v.x*26.,w.y*.6+uT*4.))*.55+nh(vec2(v.x*60.,w.y*1.1+uT*7.))*.45; vec3 c2=mix(vec3(.30,.74,.76),vec3(1.02,1.1,1.08),smoothstep(.36,.7,a)); c=mix(c,c2,d); float me=smoothstep(.5,.40,abs(v.x-.5)+(nh(vec2(w.y*1.1,2.))-.5)*.14*d); float al=.94*mix(1.,me*smoothstep(0.,.22,v.y+(a-.5)*.2)*mix(.55,.95,a),d); gl_FragColor=vec4(suong(c,w),al); }`}));h.position.set(6.6,-.46,0),h.renderOrder=5,B.add(h);{let p=new zU(1,22,16),I=zB(new JB({color:16048762,roughness:.2}),{ten:"mu",rim:1,vDau:"varying float vZ;",vThan:"vZ=position.z;",fDau:"varying float vZ;",fMau:"diffuseColor.rgb=mix(vec3(.93,.20,.12),mix(vec3(.95,.66,.22),vec3(1.,.97,.70),smoothstep(.45,.95,vZ)),smoothstep(.12,.42,vZ));",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*(.18+.12*sin(uT*3.2));"});this.mu=U.khoi.filter(Z=>Z.m===Vt).map((Z,k)=>{let[x,R,l,K]=Z.hop,M=new DB,m=(l-x)/2+Z.r*.6;return[[-.14,.1,.5],[.4,.3,.33],[.2,-.5,.2],[-.62,-.32,.13]].forEach(([u,q,$])=>{let C=new cB(p,I);C.scale.set($,$*.95,$*.62),C.position.set(u,q,-.32*oh(u,q)**2),C.rotation.set(-q*.8,u*.8,0),M.add(C)}),M.rotation.z=k*1.1,M.position.set((x+l)/2,(R+K)/2,.74),B.add(M),{g:M,y:R,r:xe(.75,di(1.1,m))}})}}nay(B,U,t){let i=null,A=9;for(let s of this.nam){let n=oh(s.n.x-B,s.n.y-U);n<A&&(A=n,i=s)}return i&&(i.v=-di(9,3+t*.35)),i}mot(B,U,t,i,A=1){let s=ZU.uT.value,n=(r,d)=>t>r-14&&t<d+14;for(let r of this.nam){r.v+=(-r.p*190-r.v*7)*di(U,.02),r.p+=r.v*di(U,.02),r.g.visible=n(r.n.y,r.n.y);let d=xe(-.4,di(.4,r.p))+bi(s*1.3+r.n.x)*.012;r.m.scale.set(1-d*.45,1+d,1-d*.45),r.g.visible&&lU()<U*2.2&&i.mot1(r.n.x+(lU()-.5)*r.n.r*1.8,r.n.y-.7,(lU()-.5)*2,(lU()-.5)*.3,-.25,0,3,.09,r.n.mau?[2.2,.5,1.6]:[.4,1.9,2.2],.9,{kieu:1,can:.2})}for(let r of this.phut){let{z:d}=r,o=d.suc(B.t),c=d.sap(B.t),h=n(d.y0,d.y1);r.t+=U;for(let k of r.lop)k.visible=h&&o>.01,k.scale.set(k.userData.r,r.h*(.25+.75*di(1,o*1.15)),k.userData.r);if(r.u.suc.value=o,!h)continue;let p=(d.x0+d.x1)/2,I=d.kieu==="hoi",Z=I?[1.1,.62,.38]:[.95,1.08,1.1];if(o>.05){for(let k=0;k<2;k++)lU()<A&&i.mot1(p+(lU()-.5)*r.r*1.4,d.day+lU()*r.h*.7,(lU()-.3)*1.4,(lU()-.5)*2,12+lU()*7,0,.7,I?.6:.13+lU()*.12,Z,I?.16:.85,{kieu:I?0:1,g:I?0:-14,can:.3,no:I?1.2:0});lU()<.6&&i.mot1(p+(lU()-.5)*r.r*2.4,d.y0+r.h*(.75+lU()*.25),(lU()-.3)*2,(lU()-.5)*3,1.5,0,1.3,.8+lU()*.8,Z,.2,{no:1.6,can:1.5})}else c>0&&lU()<c*.8?i.mot1(p+(lU()-.5)*r.r*1.3,d.day+.1,lU()-.4,lU()-.5,2+lU()*4*c,0,.5,.14,Z,.9,{kieu:1,g:-9,can:.2}):lU()<.1&&i.mot1(p+(lU()-.5)*r.r,d.day+.3,0,0,.8,0,1.8,.7,Z,.12,{no:.6,can:.2})}for(let r of this.mu)r.g.visible=n(r.y,r.y),r.g.scale.setScalar(r.r*(1+.09*bi(s*3.2)));if(t<60)for(let r of this.ho||[])lU()<.05*A&&n(r[1],r[1])&&i.mot1(r[0]+(lU()-.5)*1.6,r[1]+.6,r[2]+.4,.15,.5+lU()*.4,0,2.6,.9+lU()*.7,[.95,1.05,1.02],.13,{no:.7,can:.15});let a=0;for(let r of this.bong){let d=B.vo?.[r.id];if(d!==this.vo[r.id]&&(this.vo[r.id]=d,d!==void 0)){let o=r.o(B.t,di(r.song,xe(0,B.t-(d+r.pha)*r.chu)));oh(o[0]-B.x,o[1]-B.y)<14&&(i.lapLanh(o[0],o[1],.3,16,[1.4,2.6,2.8]),i.keu?.("bop",o[0]))}if(n(r.y0,r.y1))for(let[o,c]of r.moi(B)){let h=this.qua[a++];if(!h)break;let p=r.o(B.t,c),I=B.r.tt==="can"&&B.r.vat===r&&B.r.nb===o,Z=.9*di(1,c*2.2)*(I?1.08:1);h.visible=!0,h.position.set(p[0],p[1],.25),h.scale.set(Z*(I?1.08:1),Z*(I?.94:1),Z),h.material.uniforms.sap.value=I?di(1,B.r.gio/B.r.han):xe(0,1-(r.song-c)/.5),c>r.song-U*1.5&&i.lapLanh(p[0],p[1],.3,8,[1.2,2,2.2])}}for(;a<this.qua.length;a++)this.qua[a].visible=!1;jd.value=-99;for(let{z:r,m:d}of this.lua){let o=r.muc(B.t),c=r.dang(B.t),h=r.muc(B.t,r.x0);if(jd.value=o,d.visible=n(r.y0-4,124),d.position.y=h,d.material.uniforms.dang.value=c,d.visible&&lU()<(.25+c*.9)*A){let p=r.x0+lU()*(r.x1-r.x0);i.mot1(p,r.muc(B.t,p)+.1,-4+lU()*6,(lU()-.5)*2,2+lU()*(3+c*7),0,1+lU(),.12+lU()*.14,[5,1.7,.3],1,{kieu:2,g:-4,can:.4})}}for(let r of this.thac)r.m.visible=n(r.a,r.b),!r.im&&r.m.visible&&lU()<.3*A&&i.mot1(r.x+(lU()-.5)*r.r,r.a+.4,r.z+.4,(lU()-.5)*1.5,1+lU()*2,0,1.1,r.k?.16:.7,r.k?[5,1.6,.25]:[.9,1.05,1.05],r.k?1:.16,r.k?{kieu:2,g:-5,can:.4}:{no:1,can:1});for(let r of this.buom){let d=r.v.o(B.t);r.g.visible=n(d[1],d[1]),r.g.position.set(d[0],d[1]+.05,.05);let o=bi(s*11)*.75;r.L.forEach((c,h)=>c.rotation.y=(h?-1:1)*(.35+o)),r.g.rotation.set(-.35,xe(-.5,di(.5,d[2]*.12)),-xe(-.3,di(.3,d[2]*.05))),r.g.visible&&lU()<.35&&i.mot1(d[0]+(lU()-.5),d[1]-.3,0,0,-.4,0,1.6,.12,[.5,2.2,2.6],.9,{kieu:2,can:.5})}}};var{abs:ch,cos:JZ,PI:hh,min:lM,max:NZ}=Math,ph=(e,B,U)=>(U=lM(1,NZ(0,(U-e)/(B-e))),U*U*(3-2*U));function qs(e=40){let B=new zU(1,e,Math.round(e*.8)).rotateY(-hh/2),U=B.attributes.position,t=3.2;for(let i=0;i<U.count;i++){let A=U.getX(i),s=U.getY(i),n=U.getZ(i),a=(ch(A)**t+ch(s)**t+ch(n)**2.5)**(1/t);A/=a,s/=a,n/=a;let r=(s+1)/2,d=Zo(r);A*=d,n*=d*(1-.42*ph(.5,1,r));let o=r;r>.7&&(o+=(.022*JZ(A*hh*2.6)-.05*A*A)*ph(.7,.98,r)),n+=.05*JZ(A*hh*2.6)*ph(.35,.8,r)*NZ(0,n),U.setXYZ(i,A*.5,o,n*.5)}return B.computeVertexNormals(),B}var Ks=(e=0,B=0)=>zB(new JB({roughness:.2,envMapIntensity:1.15}),{ten:"rangsua",rim:.9,u:{dam:{value:e},sun:{value:B}},vDau:"varying vec3 vR,vNo;",vThan:"vR=position; vNo=normal;",fDau:"varying vec3 vR,vNo; uniform float dam,sun; float g_su;",fMau:"vec3 nr=normalize(vNo); float ca=vR.y; vec3 cr=mix(vec3(.95,.80,.56),vec3(.97,.93,.82),smoothstep(.10,.55,ca)); cr=mix(cr,vec3(.88,.92,.95),smoothstep(.80,1.0,ca)*.55); cr*=mix(.62,1.,smoothstep(.0,.62,nr.z*.75+.25)); cr*=mix(vec3(.80,.50,.46),vec3(1.),smoothstep(.02,.30,ca)); g_su=0.; if(sun>0.&&vR.z>0.){ vec2 q=(vR.xy-vec2(0.,.46))/vec2(.17,.13); float a=atan(q.y,q.x); g_su=smoothstep(1.06,.86,length(q)+.10*sin(a*3.+1.)+.06*sin(a*5.)); cr=mix(cr,mix(vec3(.10,.03,.015),vec3(.42,.17,.05),smoothstep(.5,1.,length(q))),g_su); } diffuseColor.rgb=cr*mix(vec3(1.),vec3(.80,.72,.70),dam);",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*(.07-.03*dam)+vec3(1.,.14,.04)*g_su*(.06+.34*(.5+.5*sin(uT*5.)))*step(1.5,sun);"});var{sin:It,cos:Cs,min:Yt,max:Pi,PI:Ii,hypot:jZ,random:wU,abs:GZ,atan2:xM}=Math,xi=(e=0,B=0,U=0)=>new _(e,B,U),Vd="float bm(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(bm(i),bm(i+vec2(1,0)),f.x),mix(bm(i+vec2(0,1)),bm(i+vec2(1,1)),f.x),f.y); } float b3(vec3 p){ return fract(sin(dot(p,vec3(17.1,31.7,47.3)))*4375.85); } float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(b3(i),b3(i+vec3(1,0,0)),f.x),mix(b3(i+vec3(0,1,0)),b3(i+vec3(1,1,0)),f.x),f.y),mix(mix(b3(i+vec3(0,0,1)),b3(i+vec3(1,0,1)),f.x),mix(b3(i+vec3(0,1,1)),b3(i+vec3(1,1,1)),f.x),f.y),f.z); }";function gs(e,B,U,t){let i=new Zi(e,B,U,14,14,10),A=i.attributes.position,s=i.attributes.normal,n=xi(),a=xi();for(let r=0;r<A.count;r++){n.set(A.getX(r),A.getY(r),A.getZ(r)),a.set(Pi(-e/2+t,Yt(e/2-t,n.x)),Pi(-B/2+t,Yt(B/2-t,n.y)),Pi(-U/2+t,Yt(U/2-t,n.z))),n.sub(a);let d=n.length()||1;n.multiplyScalar(1/d),s.setXYZ(r,n.x,n.y,n.z),A.setXYZ(r,a.x+n.x*t,a.y+n.y*t,a.z+n.z*t)}return i}function zZ(e){let B=[],U=[],t=[],i=r=>{let d=It(r*91.7+e*13.1)*4375.5;return d-Math.floor(d)},A=new Gi(1,5),s=A.attributes.position,n=[[0,0,0,.82]];for(let r=0;r<9;r++){let d=r/9*2*Ii+i(r)*.5,o=.52+i(r+20)*.16;n.push([Cs(d)*o*1.12,It(d)*o*.82,(i(r+40)-.35)*.55,.34+i(r+60)*.2])}for(let[r,d,o,c]of n)for(let h=0;h<s.count;h++){let p=s.getX(h),I=s.getY(h),Z=s.getZ(h),k=c*(1+.05*It(p*9+d*7)*It(I*8+r*5)+.035*It(Z*17+p*13));B.push(r+p*k,d+I*k,o+Z*k),U.push(p,I,Z),t.push(t.length)}let a=new rU;return a.setAttribute("position",new _B(B,3)),a.setAttribute("normal",new _B(U,3)),a}function IM(){let e=[],B=[],U=(A,s,n)=>[A,s,n],t=[];for(let A=0;A<10;A++){let s=Ii/2+A*Ii/5,n=A%2?.42:1.08;t.push(U(Cs(s)*n,It(s)*n,0))}for(let A of[1,-1])for(let s=0;s<10;s++){let n=t[s],a=t[(s+1)%10],r=[0,0,.36*A];(A>0?[r,n,a]:[r,a,n]).forEach((o,c)=>{e.push(...o),B.push(c===0?1:0,c===1?1:0,c===2?1:0)})}let i=new rU;return i.setAttribute("position",new _B(e,3)),i.setAttribute("aB",new _B(B,3)),i.computeVertexNormals(),i}var uM=[[.86,.1,.16],[.16,.66,.24],[.98,.46,.06]],Ld=class{constructor(B,U){this.goc=B,this.man=U,this.vo={};let t=(E,UB)=>U.vat.filter(P=>P.loai===E&&(!UB||P.kieu===UB)),i=E=>E.traverse(UB=>{UB.isMesh&&!UB.material.transparent&&(UB.castShadow=UB.receiveShadow=!0)}),A=Bh(),s=zB(new JB({color:13226974,metalness:1,roughness:.2}),{ten:"thep",rim:1}),n=zB(new JB({color:16181970,roughness:.4}),{ten:"kemq",rim:.8}),a=zB(new JB({color:13135914,roughness:.2}),{ten:"duong",rim:1.2,fSang:"totalEmissiveRadiance+=vec3(.22,.08,.01);"}),r=(E,UB,P,ZB=.24)=>{let hB=new cB(Od,A),EB=xi(P[0]-UB[0],P[1]-UB[1],P[2]-UB[2]),OB=EB.length();return hB.scale.set(ZB,OB,ZB),hB.quaternion.setFromUnitVectors(xi(0,1,0),EB.divideScalar(OB)),hB.position.set(...UB),hB.castShadow=hB.receiveShadow=!0,E.add(hB),hB},d=[[1.5,.6],[-.6,.6],[4.2,32.2],[-12,46.2],[11.8,46.8]];this.quay=t("quay").map((E,UB)=>{let P=new DB,ZB=new DB,hB=new cB(Od,A);if(hB.scale.set(.3,2.4+UB%2,.3),hB.rotation.x=-Ii/2,hB.position.z=.1,P.add(hB),d[UB]){let PB=-1.5-UB%2*.8,eU=d[UB],L=eU[0]-E.x,mU=eU[1]-E.y,AU=jZ(L,mU);r(P,[L,mU,PB],[-L/AU*.7,-mU/AU*.7,PB],.3)}let EB=new cB(new PU(E.R,.075,10,72),a),OB=new cB(fd,zd(.5));OB.scale.set(.72,.72,.9),OB.position.z=-.1,EB.position.z=-.2,ZB.add(EB,OB);let LB=[];for(let PB=0;PB<E.n;PB++){let eU=new cB(new HU(.085,.085,E.R,10),n),L=PB*2*Ii/E.n;eU.position.set(Cs(L)*E.R/2,It(L)*E.R/2,-.2),eU.rotation.z=L-Ii/2;let mU=new cB(fd,zd((.17+PB*.33+UB*.33)%1));mU.scale.set(.92,.92,1.15),mU.position.set(Cs(L)*E.R,It(L)*E.R,0),ZB.add(eU,mU),LB.push(mU)}return P.add(ZB),P.position.set(E.x,E.y,0),i(P),B.add(P),{v:E,g:P,q:ZB,keo:LB}});let o=E=>zB(new JB({roughness:1}),{ten:"may",rim:1.5,u:{ma:{value:new TB(...E)},sap:{value:0}},vDau:"varying vec3 vR; uniform float sap;",vThan:"vR=position; transformed+=normal*(.03*sin(uT*2.+position.x*4.)+sap*.05*sin(uT*40.+position.y*9.));",fDau:`varying vec3 vR; uniform vec3 ma; uniform float sap; ${Vd}`,fMau:"vec3 qq=vR*vec3(3.2,9.,3.2)+vec3(n3(vR*3.)*2.4); float so=n3(qq)*.6+n3(qq*2.7)*.4; float tr=smoothstep(-.9,.9,vR.y); diffuseColor.rgb=mix(ma*ma*.92,mix(ma,vec3(1.),.42),clamp(so*.75+tr*.45-.12,0.,1.)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.55,.45),sap*.35);",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*(.20+.10*so);"}),c=E=>zB(new JB({roughness:1,transparent:!0,depthWrite:!1}),{ten:"mayto",rim:.8,u:{ma:{value:new TB(...E)}},vDau:"varying vec3 vR;",vThan:"vR=position; transformed+=normal*(.09+.03*sin(uT*2.+position.x*4.));",fDau:`varying vec3 vR; uniform vec3 ma; ${Vd}`,fMau:"vec3 q2=vR*vec3(5.,16.,5.)+vec3(n3(vR*4.)*3.); float s2=n3(q2)*.6+n3(q2*2.3)*.4; diffuseColor=vec4(mix(ma,vec3(1.),.5),smoothstep(.46,.70,s2)*.75);",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.22;"}),h=[.98,.5,.7],p=[.48,.76,.96],I=[zZ(1),zZ(2)];this.may=t("may").map((E,UB)=>{let P=UB%3===1?p:h,ZB=new DB,hB=new cB(I[UB%2],o(P)),EB=new cB(I[UB%2],c(P));return hB.castShadow=!0,EB.renderOrder=7,ZB.add(hB,EB),ZB.rotation.z=UB*1.7%.6-.3,B.add(ZB),{v:E,g:ZB,u:null,m:hB,ma:P,k:1,co:E.b*.94}});let Z=[[13.9,61],[-12.5,89.8],[-8.9,89.8],[14.6,103.4]],k=zB(new JB({roughness:.7}),{ten:"khay",rim:.6,vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR;",fMau:"vec2 o9=abs(fract(vec2(vR.x+vR.z,vR.x-vR.z)*1.1)-.5); float ke=smoothstep(.40,.48,max(o9.x,o9.y)); diffuseColor.rgb=mix(vec3(.80,.45,.15),vec3(.45,.20,.05),ke);"});this.thach=U.thach.map((E,UB)=>{let P=E.x1-E.x0,ZB=E.y1-E.y0,hB=P>ZB,EB=Math.round(Pi(P,ZB)/(hB?1.95:2.2)),OB=hB?P/EB:P,LB=hB?ZB:ZB/EB,PB={value:0},eU={value:new _(P/2,ZB/2,2)},L=new DB,mU=gs(OB-.05,LB-.05,3.6,.17),AU={value:new _(OB/2,LB/2,1.8)};for(let O=0;O<EB;O++){let j=hB?(O+.5)*OB-P/2:0,D=hB?0:(O+.5)*LB-ZB/2,kB=uM[(E.mau+O)%2],rB=new cB(mU,zB(new JB({roughness:.05,transparent:!0,envMapIntensity:1.6}),{ten:"thach",rim:1.1,u:{ma:{value:new TB(...kB)},lac:PB,ktT:eU,kt:AU,lech:{value:new _(j,D,O*3.7+UB)}},vDau:"varying vec3 vR,vNo; uniform float lac; uniform vec3 ktT,lech;",vThan:"vR=position; vNo=normal; vec3 q9=position+vec3(lech.xy,0.); vec3 e9=q9/ktT; float dg=sin(uT*2.1+q9.x*.9+q9.y*.7)*.022; transformed.x+=e9.x*lac*(1.-e9.y*e9.y*.5)*.5+dg+lac*.10*sin(q9.y*2.4+uT*24.); transformed.y-=e9.y*lac*.30-dg+lac*.08*sin(q9.x*1.9+uT*21.);",fDau:`varying vec3 vR,vNo; uniform vec3 ma,kt,lech; ${Vd}`,fMau:"vec3 e8=abs(vR/kt); vec3 nt=abs(normalize(vNo)); float mep=1.-smoothstep(.90,.995,max(nt.x,max(nt.y,nt.z))); vec2 vm=kt.xy-abs(vR.xy); float trongM=min(vm.x,vm.y); vec3 huongN=normalize(vTG-uCam); vec2 sauN=vR.xy+huongN.xy*2.6; float van8=nh(vec2(sauN.x*1.1+sauN.y*1.7+lech.z,sauN.y*.55-sauN.x*.9)); float toi=smoothstep(.62,.18,van8); float day=smoothstep(-1.,1.,vR.y/kt.y); vec3 c8=mix(ma*.62,ma*1.15,day*.6+.4*(1.-toi)); c8=mix(c8,ma*ma*.35,toi*.55); float vach8=smoothstep(.055,.0,abs(trongM-.26)); c8=mix(c8,mix(ma,vec3(1.),.55),vach8*.5); c8=mix(c8,mix(ma,vec3(1.),.80),mep*.85); vec2 ob=vR.xy*2.4+lech.z; vec2 io=floor(ob),fo=fract(ob)-.5; float hb=bm(io); float bt=smoothstep(.10,.07,abs(length(fo-(vec2(bm(io+3.),bm(io+9.))-.5)*.6)-.10*(.5+hb)))*step(.78,hb); c8=mix(c8,vec3(1.),bt*.45); diffuseColor.rgb=c8; diffuseColor.a=clamp(.74+mep*.22+vach8*.1+toi*.12,0.,.97);",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*(.16+.35*mep+.12*day);"}));rB.position.set(j,D,0),rB.castShadow=!0,rB.renderOrder=4,L.add(rB)}let IU=(E.x0+E.x1)/2,MB=(E.y0+E.y1)/2,CU=-.65,vB=new cB(gs(P+.5,.26,4.1,.1),k);L.position.set(IU,MB,CU),B.add(L),vB.position.set(IU,E.y0-.12,CU),vB.castShadow=vB.receiveShadow=!0;let UU=new DB;return UU.add(vB),r(UU,[Z[UB][0],Z[UB][1],-1.6],[IU,E.y0-.2,-1.2],.26),B.add(UU),{z:E,m:L,dg:UU,u:{lac:PB},p:0,v:0,x:IU,y:MB}});let x=(E,UB)=>zB(new JB({roughness:.35,side:aU}),{ten:"saogiay",rim:.6,u:{c1:{value:new TB(...E)},c2:{value:new TB(...UB)}},vDau:"attribute vec3 aB; varying vec3 vB,vR;",vThan:"vB=aB; vR=position;",fDau:`varying vec3 vB,vR; uniform vec3 c1,c2; float g_n; ${Vd}`,fMau:"float rr=length(vR.xy); g_n=smoothstep(.055,.03,min(vB.x+.012,min(vB.y,vB.z))); g_n=max(g_n,smoothstep(.035,.015,abs(rr-.50))); vec3 gi=mix(c2,c1,smoothstep(.34,.44,rr)); float nhn=nh(vR.xy*vec2(14.,5.)+vR.z*9.); diffuseColor.rgb=mix(gi*(.8+.3*nhn),vec3(.72,.46,.18),g_n);",fSang:"float lu=.55+1.5*exp(-rr*rr*2.6)+.12*sin(uT*8.+vTG.x); totalEmissiveRadiance+=gi*gi*lu*1.25*(1.-g_n*.8)*(.75+.4*nhn);"}),R=[[.3,-.62],[.36,-.6],[.52,-.1],[.62,.4],[.58,.62],[.4,.76],[0,.8]].map(E=>new mB(...E)),l=new wt(R,10),K="float lu=smoothstep(.9,-.62,vR.y); float gan=.8+.2*abs(sin(atan(vR.z,vR.x)*5.)); diffuseColor.rgb=mix(vec3(.93,.36,.10),vec3(1.,.74,.34),lu)*gan;",M="totalEmissiveRadiance+=mix(vec3(.75,.13,.02),vec3(2.0,1.0,.28),lu*lu)*(.55+.9*lu)*(.92+.08*sin(uT*9.+vTG.x*3.))*gan;",m=zB(new JB({roughness:.8,side:aU}),{ten:"dentim",rim:.5,vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR;",fMau:K+" diffuseColor.rgb=mix(vec3(.16,.42,.40),vec3(.62,.95,.70),lu)*gan;",fSang:"totalEmissiveRadiance+=mix(vec3(.02,.20,.22),vec3(.55,1.25,.70),lu*lu)*(.45+.7*lu)*gan;"}),u=IM(),q=new HU(.03,.12,.7,10,1,!0),$=zB(new JB({color:15905580,roughness:.8,side:aU}),{ten:"tua",rim:.6,vDau:"varying vec3 vR;",vThan:"vR=position; transformed.x+=sin(uT*3.+position.y*4.)*.05*(.35-position.y);",fDau:"varying vec3 vR;",fMau:"diffuseColor.rgb*=.65+.5*step(.0,sin(atan(vR.z,vR.x)*16.));",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.25;"}),C=zB(new JB({color:14267498,roughness:.7}),{ten:"daysao",rim:.8}),J=(E,UB)=>{let P=new cB(new rt(1,1),new gU({transparent:!0,depthWrite:!1,toneMapped:!1,blending:zn,uniforms:{c:{value:new TB(...E)}},vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform vec3 c; void main(){ float r=length(v)*2.; float a=pow(max(0.,1.-r),2.4); gl_FragColor=vec4(c*a,1.); }"}));return P.scale.setScalar(UB),P.renderOrder=3,P},N=[[[.95,.06,.05],[1,.72,.08]],[[.98,.3,.02],[.98,.9,.2]],[[.82,.05,.4],[1,.62,.2]]];this.den=t("den").map((E,UB)=>{let P=new DB,ZB=new DB,hB=new cB(l,m),EB=new cB(new HU(.03,.03,1,6).translate(0,-.5,0),C),OB=new cB(u,x(...N[UB%3])),LB=new cB(new PU(1,.035,8,48),C),PB=[-1,0,1].map(mU=>{let AU=new cB(q,$);return AU.position.set(mU*.62,mU?-1.2:-.85,0),AU});hB.scale.setScalar(1.75),hB.position.set(0,1,-.1),EB.scale.y=E.dai-1;let eU=J([.9,.3,.08],6.4);eU.position.z=-.6,OB.scale.setScalar(.98),ZB.add(OB,LB,...PB,eU),ZB.position.y=-E.dai;let L=new DB;return L.add(EB,ZB),P.add(hB,L),P.position.set(E.x,E.y,.1),i(P),B.add(P),{v:E,g:P,lac:L,l:ZB,s:OB}});let g=zB(new JB({roughness:.8,side:aU}),{ten:"dentroi",rim:.5,vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR;",fMau:K,fSang:M});this.bong=t("bong"),this.qua=Array.from({length:14},()=>{let E=new DB,UB=new cB(l,g),P=J([.8,.32,.08],4.6);return P.position.z=-.7,UB.scale.setScalar(1.28),E.add(UB,P),E.visible=!1,B.add(E),E});let G=150,z=new it(l,zB(new JB({roughness:.9,side:aU}),{ten:"dentroixa",kS:.45,rim:.2,vDau:"varying vec3 vR;",vTG:"vR=position; vec3 g0=vec3(instanceMatrix[3]); float cl=mod(uT*(.35+fract(g0.x*.73)*.5)+g0.y,110.)-g0.y; tgw.y+=cl; tgw.x+=sin(uT*.3+g0.x)*1.6;",fDau:"varying vec3 vR;",fMau:K,fSang:M}),G),f=new nU;for(let E=0;E<G;E++){let UB=-14-(E/G)**1.6*130,P=.9+E*.37%1*.9;f.makeScale(P,P,P),f.setPosition((E*.618%1-.5)*(46-UB*1.25),E*.7548%1*110,UB),z.setMatrixAt(E,f)}z.position.y=108,z.frustumCulled=!1,B.add(z),this.xa=z;let b=[2406104,15747690,16233758,5750602];this.ray=t("ray").map((E,UB)=>{let P=new DB,ZB=new ji(E.p.map(LB=>xi(LB[0],LB[1],0)),!1,"chordal"),hB=[ZB.getPoint(0),...E.p.slice(1,-1).map(LB=>xi(LB[0],LB[1],0)),ZB.getPoint(1)],EB=new as;for(let LB=1;LB<E.p.length;LB++)EB.add(new ns(xi(...E.p[LB-1],0),xi(...E.p[LB],0)));let OB=new cB(new mi(EB,90,.1,10),zB(new JB({color:13950438,metalness:1,roughness:.16}),{ten:"daynieng",rim:1.3,u:{L:{value:E.dai}},vDau:"varying float vD;",vThan:"vD=uv.x;",fDau:"varying float vD; uniform float L;",fSang:"float so=fract(vD*L/7.-uT*1.1); totalEmissiveRadiance+=vec3(1.3,1.25,1.)*smoothstep(.80,.97,so)*smoothstep(1.,.985,so)*1.1;"}));return P.add(OB),E.p.forEach((LB,PB)=>{let eU=new DB,L=new cB(gs(.9,.78,.34,.09),s),mU=new cB(gs(.9,.2,.3,.07),s),AU=mU.clone(),IU=new cB(new HU(.24,.34,4.4,14),s),MB=new cB(new PU(.42,.07,10,28),zB(new JB({color:b[(PB+UB)%4],roughness:.35}),{ten:"thun",rim:.9}));L.position.z=-.32,mU.position.set(0,.28,-.02),AU.position.set(0,-.28,-.02),IU.rotation.x=Ii/2,IU.position.z=-2.6,MB.position.z=.05,MB.scale.set(1.12,.94,1),eU.add(L,mU,AU,IU,MB);let CU=E.p[Pi(0,PB-1)],vB=E.p[Yt(E.p.length-1,PB+1)];eU.rotation.z=xM(vB[1]-CU[1],vB[0]-CU[0]),eU.position.set(LB[0],LB[1],0),P.add(eU)}),i(P),B.add(P),{v:E,g:P,y0:E.p[0][1],y1:E.p.at(-1)[1]}});let{buoc:y,hang:W}=U.hangRang,v=qs(36),BB=[],aB=new nU,w=new _U,Y=xi(),eB=xi(),pB=zB(new JB({color:11186876,metalness:1,roughness:.26}),{ten:"theps",rim:.8}),dB=zB(new JB({roughness:.35}),{ten:"thunm",rim:.8});this.ham=new DB,B.add(this.ham),W.forEach((E,UB)=>{for(let P=-6;P<=6;P++)BB.push([(P+E.lech)*y,E,UB,P])});let uB=BB.length,VB=new it(v,Ks(1),uB),RB=new it(gs(1.25,1.05,.5,.12),pB,uB),FB=new it(new PU(.62,.13,8,22),dB,uB),gB=new TB;BB.forEach(([E,UB,P,ZB],hB)=>{let EB=It(ZB*5.1+P*2.3),OB=y*(1.03+.03*EB),LB=UB.h*(1+.035*It(ZB*3.7+P)),PB=UB.y+UB.len*UB.h*.56;VB.setMatrixAt(hB,aB.compose(Y.set(E,UB.y,-5.3+.2*EB),w.setFromAxisAngle(xi(0,0,1),(UB.len<0?Ii:0)+EB*.02),eB.set(OB,LB,5.2))),UB.len<0&&VB.setMatrixAt(hB,aB.compose(Y,w.multiply(new _U().setFromAxisAngle(xi(0,1,0),Ii)),eB)),RB.setMatrixAt(hB,aB.compose(Y.set(E,PB,-2.55),w.identity(),eB.set(1,1,1))),FB.setMatrixAt(hB,aB.compose(Y.set(E,PB,-2.24),w,eB.set(1.05,.9,1))),FB.setColorAt(hB,gB.setHex(b[(hB*3+P)%4]))});for(let E of[VB,RB,FB])E.receiveShadow=E.castShadow=!0,E.frustumCulled=!1,this.ham.add(E);for(let E of W){let UB=new cB(new HU(.1,.1,84,8).rotateZ(Ii/2),pB);UB.position.set(0,E.y+E.len*E.h*.56,-2.3),UB.castShadow=!0,this.ham.add(UB)}U.rang.forEach((E,UB)=>{let P=new cB(qs(64),Ks(0)),ZB=new DB;P.scale.set(E.w,E.h,4.6),ZB.add(P);let hB=new cB(gs(1.7,1.4,.55,.15),s),EB=new cB(new PU(.84,.17,10,30),zB(new JB({color:b[UB*2],roughness:.35}),{ten:"thun",rim:.9})),OB=new cB(new HU(.1,.1,E.w*.8,8).rotateZ(Ii/2),s);hB.position.set(0,E.h*.55,2.2),EB.position.set(0,E.h*.55,2.52),EB.scale.set(1.05,.9,1),OB.position.set(0,E.h*.55,2.3),ZB.add(hB,EB,OB),ZB.position.set(E.x,E.y,-.75),i(ZB),this.ham.add(ZB)})}nay(B,U,t){let i=null,A=9;for(let s of this.thach){let n=Pi(0,GZ(B-s.x)-(s.z.x1-s.z.x0)/2)+Pi(0,GZ(U-s.y)-(s.z.y1-s.z.y0)/2);n<A&&(A=n,i=s)}return i&&(i.v=Yt(9,3+t*.35)),i}mot(B,U,t,i,A=1){let s=ZU.uT.value,n=(o,c)=>t>o-13&&t<c+13,a=B.r,r=o=>a.tt==="can"&&a.vat===o;for(let o of this.quay){let{v:c}=o;o.g.visible=n(c.y-c.R,c.y+c.R),o.g.visible&&(o.q.rotation.z=c.goc(B.t,0),o.keo.forEach((h,p)=>{let I=r(c)&&a.nb===p;h.rotation.z=-s*.6;let Z=.92*(I?1+.05*It(s*30):1);h.scale.set(Z,Z,1.15),I&&wU()<U*20&&i.mot1(...c.o(B.t,p).slice(0,2),.5,(wU()-.5)*2,-1,.5,.7,.1,[2,1.3,1.5],.9,{kieu:2,g:-5,can:1})}))}for(let o of this.may){let{v:c}=o,h=c.an(B);if(h&&!o.tan&&n(c.y,c.y)){let k=c.o(B.t);for(let x=0;x<26;x++){let R=wU()*6.28,l=wU()*c.b;i.mot1(k[0]+Cs(R)*l,k[1]+It(R)*l,(wU()-.3)*.8,Cs(R)*(1+wU()*2),It(R)*(1+wU()*2)+.6,wU()-.4,.7+wU()*.7,.45+wU()*.6,o.ma.map(K=>K*1.05+.1),.6,{no:.8,can:2.6})}i.keu?.("bop",k[0])}if(o.tan=h,o.k+=((h?0:1)-o.k)*Yt(1,U*(h?14:5)),o.g.visible=n(c.y,c.y)&&o.k>.03,!o.g.visible)continue;let p=c.o(B.t),I=r(c)?Yt(1,a.gio/a.han):0,Z=o.k*o.co*(1-I*.42)*(h?1:1+.16*It(o.k*Ii));o.g.position.set(p[0],p[1],-.1),o.g.scale.set(Z*(1+.02*It(s*1.7)),Z*(1+.02*It(s*1.7+2)),Z),(o.sap||={value:0}).value=I,I&&wU()<U*26&&i.mot1(p[0]+(wU()-.5)*1.6,p[1]+(wU()-.5)*1.4,.5,(wU()-.5)*2,-.6-wU(),.5,.8,.3+wU()*.25,o.ma,.7,{no:.4,can:1})}for(let o of this.thach){o.v+=(-o.p*210-o.v*6)*Yt(U,.02),o.p+=o.v*Yt(U,.02),o.m.visible=n(o.z.y0,o.z.y1),o.dg.visible=n(o.z.y0-9,o.z.y1);let c=a.tt==="can"&&!a.vat&&a.m===7&&a.x>o.z.x0-.5&&a.x<o.z.x1+.5&&a.y>o.z.y0-.5&&a.y<o.z.y1+.5?Yt(1,a.gio/a.han):0;o.u.lac.value=Pi(-.7,Yt(.7,o.p))+c*.35}for(let o of this.den){let{v:c}=o;if(o.g.visible=n(c.y-c.dai-2,c.y),!!o.g.visible&&(o.lac.rotation.z=c.goc(B.t),o.l.rotation.y=It(s*.9+c.x)*.28,wU()<U*5)){let h=c.o(B.t);i.mot1(h[0]+(wU()-.5),h[1]-.7,0,0,-.5,0,1.5,.11,[3.6,1.5,.35],.9,{kieu:2,can:.5})}}let d=0;for(let o of this.bong){let c=B.vo?.[o.id];if(c!==this.vo[o.id]&&(this.vo[o.id]=c,c!==void 0)){let h=o.o(B.t,Yt(o.song,Pi(0,B.t-(c+o.pha)*o.chu)));jZ(h[0]-B.x,h[1]-B.y)<14&&(i.lapLanh(h[0],h[1],.3,18,[4,1.7,.4]),i.keu?.("bop",h[0]))}if(n(o.y0,o.y1))for(let[h,p]of o.moi(B)){let I=this.qua[d++];if(!I)break;let Z=o.o(B.t,p),k=r(o)&&a.nb===h,x=Yt(1,p*1.6)*Yt(1,(o.song-p)*3+.05);I.visible=!0,I.position.set(Z[0],Z[1]+(k?.12*It(s*9):0),.05),I.scale.setScalar(Pi(.01,x)),I.rotation.z=-Z[2]*.12}}for(;d<this.qua.length;d++)this.qua[d].visible=!1;this.xa.visible=t>116&&t<196,this.xa.count=A<.6?80:150,this.ham.visible=t>172;for(let o of this.ray)if(o.g.visible=n(o.y0,o.y1),r(o.v))for(let c=0;c<2;c++)i.mot1(a.x,a.y,.3,-a.vx*.3+(wU()-.5)*4,-a.vy*.3+(wU()-.3)*4,wU()*2,.25+wU()*.25,.14,[5,4,2],1,{kieu:2,g:-12})}};var fZ=self.__B["de-bin.bin"];var OZ=self.__B["de-jpg.jpg"];var yZ=self.__B["khi-bin.bin"];var bZ=self.__B["khi-jpg.jpg"];var WZ=self.__B["trau-bin.bin"];var EZ=self.__B["trau-jpg.jpg"];var XZ=self.__B["coc-bin.bin"];var _Z=self.__B["coc-jpg.jpg"];var FZ=self.__B["cu-meo-bin.bin"];var VZ=self.__B["cu-meo-jpg.jpg"];var LZ=self.__B["tuyet-bin.bin"];var vZ=self.__B["tuyet-jpg.jpg"];var TZ=self.__B["co-bin.bin"];var HZ=self.__B["co-jpg.jpg"];var wZ=self.__B["nguoinui-bin.bin"];var QZ=self.__B["nguoinui-jpg.jpg"];var{sin:et,cos:vd,min:Td,max:Ss,abs:Js,PI:_e,exp:bM,hypot:Zh,atan2:WM}=Math,Ft=(e=0,B=0,U=0)=>new _(e,B,U),EM={de:[fZ,OZ,2,.55],khi:[yZ,bZ,1.7,.6],trau:[WZ,EZ,2,.62],coc:[XZ,_Z,1.65,.7],"cu-meo":[FZ,VZ,1.6,.68],tuyet:[LZ,vZ,2,.62]},XM={1:{lay:()=>[wZ,QZ],H:141,mayV:[8.5,.16],fx:.148,fy:.725,rm:8.2,ke:1,mieng:[68,13,.038,17,6.5],may:[112,8],ma:[82,27],y:85,kS:void 0,da:[".62,.33,.2",".86,.55,.38"],hoc:8014384,sang:1.1},3:{lay:()=>Vs.ti.map(Ht),H:141,mayV:[4,.08],fx:.13,fy:.572,rm:10.4,ke:1.38,mieng:[57,9,.055,9,2.6],may:[95,7],ma:[66,27],y:146,kS:.6,da:[".40,.19,.07",".50,.25,.11"],hoc:8014384,sang:1.1},2:{lay:()=>_i.ba.map(Ht),H:150,mayV:[16,.36],fx:.128,fy:.585,rm:9.4,ke:1.12,sau:1.14,mieng:[54,12.5,.058,27.5,10],may:[101,8],ma:[72,27],y:112,kS:.6,da:[".36,.40,.42",".60,.67,.71"],hoc:1708560,sang:.9}},Ua=class{constructor(B,U){this.canh=B,this.man=U,this.thu=[],this.chim=[],this.rau=[],this.chuong=[];for(let d of U.vat){if(d.loai==="thu"){let[o,c]=EM[d.con]||(_i[d.con]||Vs[d.con]).map(Ht),h=new DB,p=new cB(Qi(o),zB(new JB({map:Oi(c),roughness:.68}),U.so>1?{ten:"thu2",rim:.9,fMau:"diffuseColor.rgb=max(vec3(0.),mix(vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),diffuseColor.rgb,1.35))*1.12+.012;"}:{ten:"thu",rim:.9,fMau:"diffuseColor.rgb*=1.06;"}));p.castShadow=p.receiveShadow=!0,h.add(p),h.position.set(d.x,d.y-.05,-.1),h.rotation.y=d.huong*.45,B.add(h),d.zRang=.85;let I=new cB(_d(.17,.24,.13),zB(new JB({color:15779402,roughness:.25}),{ten:"rangsau",fSang:"totalEmissiveRadiance+=vec3(1.,.16,.05)*(.25+.35*(.5+.5*sin(uT*6.)));"}));I.rotation.z=_e,I.scale.setScalar(.72),I.position.set(d.rx,d.ry+.1,.85),B.add(I),this.thu.push({v:d,g:h,m:p,r:I,vui:0,x:h.position.x}),p.position.y=d.con==="coc"||d.con==="cu-meo"?-.08:0}if(d.loai==="chim"&&U.so===1){let o=new cB(Qi(TZ),zB(new JB({map:Oi(HZ),roughness:.7,side:aU}),{ten:"co2",rim:.9,vDau:"",vThan:"float cx=abs(position.x)-.16; if(cx>0.&&position.y>1.0){ float f=sin(uT*6.4-cx*1.5); float a=f*.95*smoothstep(0.,.5,cx)-.12; transformed.y=mix(position.y,1.52,.75)+sin(a)*cx; transformed.x=sign(position.x)*(.16+cos(a)*cx); }"}));o.castShadow=!0;let c=new DB;c.add(o),o.position.y=-.75,B.add(c),this.chim.push({v:d,g:c})}if(d.loai==="rau"){let c=new rU,h=7,p=new Float32Array(15*h*3*5),I=new Float32Array(p.length),Z=[],k=new Float32Array(15*h*5);for(let R=0;R<5;R++)for(let l=0;l<=14;l++)for(let K=0;K<h;K++){let M=R*15*h+l*h+K;if(k[M]=l/14,l<14){let m=(K+1)%h,u=M,q=R*15*h+l*h+m;Z.push(u,u+h,q,q,u+h,q+h)}}c.setAttribute("position",new oU(p,3)),c.setAttribute("normal",new oU(I,3)),c.setAttribute("aT",new oU(k,1)),c.setIndex(Z);let x=new cB(c,zB(new JB({roughness:.6,side:aU}),{ten:"rau"+U.so,rim:U.so===3?.35:1.3,vDau:"attribute float aT; varying float vC;",vTG:"vC=aT;",fDau:"varying float vC;",fMau:"float vs=.5+.5*sin(vC*70.); diffuseColor.rgb=mix("+(U.so===3?"vec3(.62,.02,.05),vec3(.98,.16,.16)":"vec3(.30,.15,.06),vec3(.78,.50,.20)")+",smoothstep(.0,.9,vC))*(.78+.3*vs);"}));if(x.castShadow=!0,x.frustumCulled=!1,B.add(x),U.so===3){let R=new DB,l=new cB(new HU(.36,.44,.5,20),zB(new JB({color:13621472,metalness:1,roughness:.22}),{ten:"khuy",rim:1.2})),K=new cB(new PU(.4,.09,10,28),zB(new JB({color:2336469,roughness:.35}),{ten:"khuyvong",rim:.9}));l.rotation.x=_e/2,K.position.z=.28;let M=new cB(new HU(.2,.3,4.2,12),l.material);M.rotation.x=_e/2,M.position.z=-2.2,R.add(l,K,M),R.position.set(d.x,d.y,.1),R.traverse(m=>m.castShadow=!0),B.add(R)}this.rau.push({v:d,m:x,n:14,S:h,lx:0,vx:0,ly:0,keo:0})}}let t=zB(new JB({color:12157506,metalness:1,roughness:.34}),{ten:"dong",rim:1}),i=zB(new JB({color:7224098,roughness:.75}),{ten:"go",rim:.7}),A=[[0,.98],[.12,.97],[.21,.9],[.25,.76],[.27,.55],[.3,.34],[.37,.14],[.46,0],[.42,-.02],[.34,.1],[.25,.3]].map(([d,o])=>new mB(d,o)),s=new wt(A,32),n=new HU(.075,.1,2.5,10),a=new HU(.085,.085,2.3,10),r=new Zi(2.7,.09,.75,14,1,1);{let d=r.attributes.position;for(let o=0;o<d.count;o++)d.setY(o,d.getY(o)+(d.getX(o)/1.35)**2*.24-Js(d.getZ(o))*.45);r.computeVertexNormals()}U.chuong.forEach((d,o)=>{let c=new DB,h=new cB(n,i),p=new cB(n,i),I=new cB(a,i),Z=new cB(r,zB(new JB({color:10238762,roughness:.6}),{ten:"mai",rim:.8})),k=new DB,x=new cB(s,t);h.position.set(-.95,1.2,0),p.position.set(.95,1.2,0),I.rotation.z=_e/2,I.position.y=2.2,Z.position.y=2.52,x.position.y=-1.12,k.position.y=2.15,k.add(x);let R=new cB(new zU(.17,16,12),new Wt({color:3811874}));R.scale.y=1.25,R.position.set(1.2,1.95,.15),c.add(h,p,I,Z,k,R),c.traverse(K=>{K.isMesh&&K!==R&&(K.castShadow=K.receiveShadow=!0)});let l=d.y;for(;U.dh.d(d.x,l)>.02&&l>d.y-1.5;)l-=.03;c.position.set(d.x,l-.06,-1.15),B.add(c),this.chuong.push({q:k,den:R,v:0,a:0,sang:0})}),U.so>1&&(this.n2g=new DB,B.add(this.n2g),this.n2=new(U.so===3?Ld:Fd)(this.n2g,U)),this.khongLo()}cherry(){let B=new DB,U=new zU(10.5,40,28),t=U.attributes.position;for(let s=0;s<t.count;s++){let n=t.getX(s),a=t.getY(s),r=t.getZ(s),d=Math.hypot(n,r)/10.5;a>0&&t.setY(s,a-4.2*Math.exp(-d*d*9)),t.setX(s,n*1.06)}U.computeVertexNormals();let i=new cB(U,zB(new JB({color:12849707,roughness:.16,envMapIntensity:1.3}),{ten:"cherry",rim:.7,kS:0})),A=new cB(new mi(new ji([Ft(0,5,0),Ft(1.5,13,0),Ft(5.5,21,-1),Ft(12,27,-2)]),24,.95,8),zB(new JB({color:6126122,roughness:.6}),{ten:"cuong",rim:.5,kS:0}));return B.add(i,A),B.position.set(1,134,30),B}khongLo(){let B=this.Q=XM[this.man.so],[U,t]=B.lay(),i=Qi(U),[A,s,n,a,r]=B.mieng,d=K=>K.toFixed(3),o=this.man.so===2;this.uMat={mo:{value:0},vui:{value:0},so:{value:0},m1:{value:Ft()},m2:{value:Ft()},nhin:{value:Ft(0,0,1)},con:{value:.35}};let c=this.uMat,h="float khe(vec3 p,vec3 m){ vec2 q=(p.xy-m.xy)/"+d(B.ke)+"; float a=1.-q.x*q.x/42.; float up="+(o?"4.7":"5.2")+"*mo*(1.-vui*"+(o?"-.02":".3")+")*max(a,0.), dn=(4.4*mo*(1.-vui*"+(o?"1.72":this.man.so===3?".62":"1.55")+"))*max(a,0.); "+(o?"return max(max(q.y-up,-q.y-dn), -a*4.); }":"return max(q.y>0.?q.y-up:-q.y-dn, -a*4.); }");this.kl=new cB(i,zB(new JB({map:Oi(t),roughness:.9}),{ten:"klo"+this.man.so,rim:.8,kS:B.kS,u:c,vDau:"varying vec3 vR; uniform float vui,so;"+(o?" attribute vec3 aC,aCn; varying vec3 vS;":""),vThan:o?"vR=position; vS=aC; transformed=mix(position,aC,vui); vNormal=normalize(normalMatrix*mix(normal,aCn,vui)); float ben=abs(position.x); float my=exp(-pow((position.y-"+d(B.may[0])+")/"+d(B.may[1])+",2.))*smoothstep(12.,26.,position.z)*smoothstep(44.,30.,ben); transformed.y+=my*so*(4.+3.*(1.-vui))*smoothstep(93.,101.,position.y);":"vR=position; float ben=abs(position.x); float mm=exp(-pow((position.y-"+d(A)+")/"+d(s)+",2.))*smoothstep(16.,30.,position.z)*smoothstep(50.,28.,ben); transformed.y+=vui*mm*(min(ben*ben*"+d(n)+","+d(a)+")-"+d(r)+"); float my=exp(-pow((position.y-"+d(B.may[0])+")/"+d(B.may[1])+",2.))*smoothstep(12.,26.,position.z)*smoothstep(44.,30.,ben); transformed.y+=my*(so*6.5+vui*("+d(B.mayV[0])+"-ben*"+d(B.mayV[1])+")); float ma=exp(-pow((position.y-"+d(B.ma[0])+")/9.,2.)-pow((ben-"+d(B.ma[1])+")/9.,2.))*smoothstep(8.,22.,position.z); transformed+=vec3(sign(position.x)*1.2,2.6,2.4)*ma*vui;"+(this.man.so===3?" if(position.z>18.&&position.y>118.&&abs(position.x-1.)<13.){ float mk=133.-(position.z-24.)*.95; if(position.y>mk){ transformed.y=mk; vNormal=normalize(normalMatrix*vec3(0.,.8,.6)); } }":""),fDau:"varying vec3 vR; uniform float mo,vui; uniform vec3 m1,m2; "+(o?"varying vec3 vS; float g_mi;":"")+h,fMau:(o?"vec3 pm=mix(vR,vS,vui);":"vec3 pm=vR;")+" float kk=min(khe(pm,m1),khe(pm,m2)); if(mo>.02&&kk<0.&&vR.z>20.) discard; diffuseColor.rgb*="+d(B.sang)+"; if(mo>.02&&vR.z>20.) diffuseColor.rgb*=mix(.25,1.,smoothstep(0.,1.3,kk)); "+(o?"float gm=vui*smoothstep(86.,96.,vR.y)*smoothstep(122.,112.,vR.y)*smoothstep(46.,36.,abs(vR.x))*smoothstep(14.,26.,vR.z); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.60,.60)*"+d(B.sang)+",gm*.75); float hg=vui*exp(-pow((vR.y-70.)/9.,2.)-pow((abs(vR.x)-29.)/9.,2.)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.52,.46),hg*.55); { float mep=vui*smoothstep(27.,19.,abs(vR.x))*smoothstep(46.,52.,vR.y)*smoothstep(69.,64.,vR.y)*smoothstep(20.,28.,vR.z); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.60,.60)*"+d(B.sang)+",mep*.8); float b2=vS.x*vS.x, k=smoothstep(.25,1.,vui), tr=55.6+b2*.019, du=55.6-5.2*k+b2*.034, kh=min(tr-vS.y,vS.y-du); g_mi=0.; if(vS.z>20.&&k>.0){ float moi=smoothstep(-2.,-.1,kh)*smoothstep(21.,17.,abs(vS.x)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.33,.31),moi*.7*k); g_mi=smoothstep(-.12,.12,kh)*smoothstep(.12,.4,k); float sa=(tr-vS.y)/max(.1,tr-du); vec3 tm=mix(vec3(.07,.012,.02),vec3(.60,.16,.18),smoothstep(.55,.95,sa+.02*sin(vS.x))*smoothstep(13.,8.,abs(vS.x))); vec2 r1=vec2((vS.x+3.7)/2.15,(tr-vS.y)/2.5), r2=vec2((vS.x-5.1)/1.85,(tr-vS.y)/2.1); r1*=r1; r2*=r2; float e1=r1.x*r1.x+r1.y*r1.y,e2=r2.x*r2.x+r2.y*r2.y, rg=max(smoothstep(1.12,.88,e1),smoothstep(1.12,.88,e2)); tm=mix(tm,vec3(.97,.91,.76)*mix(1.,.62,smoothstep(.25,1.05,min(e1,e2)))*mix(.7,1.,smoothstep(.0,.9,tr-vS.y)),rg); tm*=mix(.55,1.,smoothstep(.0,1.1,kh)); diffuseColor.rgb=mix(diffuseColor.rgb,tm,g_mi); } }":"")+(this.man.so===3?"diffuseColor.rgb*=vec3(1.03,.92,1.12); if(vR.z>18.&&abs(vR.x-1.)<13.) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.50,.56),smoothstep(-1.,1.,vR.y-133.+(vR.z-24.)*.95)); float k3=smoothstep(.2,.95,vui),b2=vR.x*vR.x,tr=57.2+b2*.010,du=57.2-7.*k3+b2*.0100+b2*.0864*k3,kh=min(tr-vR.y,vR.y-du); if(vR.z>20.&&abs(vR.x)<9.6&&k3>0.){ float moi=smoothstep(-1.5,-.1,kh)*smoothstep(10.5,8.,abs(vR.x)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.30,.27),moi*.55*k3); float mi3=smoothstep(-.1,.12,kh)*smoothstep(.1,.4,k3); vec3 tm=mix(vec3(.10,.015,.025),vec3(.86,.30,.34),smoothstep(3.2,.6,length(vec2(vR.x*.42,vR.y-du-.2)))); float xr=vR.x+1.5,oi=floor(xr/3.),fx3=abs(fract(xr/3.)-.5)*2.,dr=tr-vR.y,cao3=2.5-.35*abs(oi); float rg=smoothstep(.97,.84,max(fx3,pow(max(dr,0.)/cao3,3.)))*step(.5,abs(oi)); tm=mix(tm,vec3(.98,.95,.87)*mix(.72,1.,smoothstep(0.,.8,dr)),rg); tm*=mix(.6,1.,smoothstep(0.,.8,kh)); diffuseColor.rgb=mix(diffuseColor.rgb,tm,mi3); }":""),fSang:o?"totalEmissiveRadiance+=diffuseColor.rgb*vui*vec3(.20,.17,.16);":""})),this.kl.position.set(0,B.y,-92),this.kl.frustumCulled=!1,this.canh.add(this.kl);let p=new Gn;p.far=400,this.kl.updateMatrixWorld();let I=(K,M)=>{p.set(Ft(K,M,100),Ft(0,0,-1));let m=p.intersectObject(this.kl)[0];return m?m.point.z+92:30};this.matCau=[];let Z=B.H,k=[];[[-B.fx,B.fy,"m1"],[B.fx,B.fy,"m2"]].forEach(([K,M,m])=>{let u=K*Z,q=M*Z,$=I(u,q+B.y);c[m].value.set(u,q,$);let C=B.rm,J=new cB(new zU(C,48,32),new gU({toneMapped:!1,uniforms:{...ZU,...c},vertexShader:"varying vec3 n,w; void main(){ n=normalize(position); w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 n,w; uniform vec3 nhin; uniform float con,uT,mo,vui; ${Xt} float b(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(b(i),b(i+vec2(1,0)),f.x),mix(b(i+vec2(0,1)),b(i+vec2(1,1)),f.x),f.y); }
 void main(){ vec3 N=normalize(n); vec3 F=normalize(nhin); vec3 X=normalize(cross(vec3(0,1,0),F)),Y=cross(F,X); vec2 p=vec2(dot(N,X),dot(N,Y)); float r=length(p),a=atan(p.y,p.x); vec3 c=${this.man.so===3?"mix(vec3(.96,.95,.92),vec3(.80,.76,.74),smoothstep(.62,1.,r)*.6)":"mix(vec3(.92,.86,.74),vec3(.75,.35,.28),smoothstep(.62,1.,r)*.7)"}; float gan=smoothstep(.62,.7,nh(vec2(a*9.,r*7.))) *smoothstep(.45,.9,r); c=mix(c,vec3(.7,.16,.12),gan*${this.man.so===3?".0":".6"}); float ir=${this.man.so===3?".60":".50"}; float t=nh(vec2(a*22.,r*5.)); vec3 k=mix(${this.man.so===3?"vec3(.50,.23,.07),vec3(.13,.05,.02)":"vec3(.95,.52,.08),vec3(.35,.12,.02)"},smoothstep(con,ir,r)+t*.35-.1); k=mix(k,vec3(1.,.82,.3),smoothstep(con+.12,con,r)*${this.man.so===3?".0":".8"}); c=mix(c,k,smoothstep(ir+.015,ir-.015,r)); c=mix(c,vec3(.06,.02,.01),smoothstep(.03,0.,abs(r-ir))*.8); c=mix(c,vec3(.01,.006,.01),smoothstep(con+.02,con-.02,r)); vec3 l=normalize(vec3(-.35,.75,.7)); c*=.35+.75*max(dot(N,l),0.); vec3 v=normalize(uCam-w),h=normalize(l+v); c+=vec3(1.)*pow(max(dot(N,h),0.),160.)*2.2+vec3(.6,.7,.9)*pow(max(dot(N,normalize(vec3(.4,.3,.8)+v)),0.),40.)*.25; c+=k*smoothstep(ir,.1,r)*.45; c*=mix(.4,1.,smoothstep(.95,.3,N.y+.25)); ${o?"float yU=1.2,yL=-1.2;":"float yU=mix(-.25,.62,mo)+.12*vui-.35*N.x*N.x, yL=mix(-.3,-.62,mo)+.2*N.x*N.x; yL=mix(yL,"+(this.man.so===3?"-.44+.1*N.x*N.x":"-.1-.55*N.x*N.x")+",vui);"} float mi=max(smoothstep(yU-.012,yU+.012,N.y),smoothstep(yL+.012,yL-.012,N.y)); float mep=min(abs(N.y-yU),abs(N.y-yL)); vec3 da=mix(vec3(${B.da[0]}),vec3(${B.da[1]}),nh(N.xy*7.)*.5+.3)*(${this.man.so===2?".42+.46":".42+.75"}*max(dot(N,l),0.)); da*=mix(.45,1.,smoothstep(0.,.07,mep)); da*=${this.man.so===2?".98+.02*sin(mep*30.)":".9+.1*sin(mep*46.)"}; c*=mix(.45,1.,smoothstep(0.,.13,yU-N.y)); c=mix(c,da,mi); ${o?"c=mix(c,vec3(.10,.05,.045),smoothstep(.46,.62,N.y));":""} gl_FragColor=vec4(${this.man.so===3?"mix(c,suong(c,w),.3)":"suong(c,w)"},1.); }`}));J.position.set(u,q,$-C*(B.sau||.8));let N=new cB(new zU(C*(B.sau?1.12:1.5),24,16),zB(new JB({color:B.hoc,roughness:.95}),o?{ten:"hoc2",rim:0,kS:0}:{ten:"hoc",rim:0}));N.position.set(u,q,$-C*1.9),this.kl.add(N),this.kl.add(J),this.matCau.push(J,N),k.push([u,q,$-C*(B.sau||.8),C])}),o&&CZ(i,k),this.man.so===3&&this.kl.add(this.cherry());let x=_d(17,56,15,.5,.12);{let K=x.attributes.position;for(let M=0;M<K.count;M++){let m=K.getY(M),u=m/56,q=WM(K.getZ(M),K.getX(M)),$=1+.05*vd(q*4)*u;K.setX(M,K.getX(M)*$),K.setZ(M,K.getZ(M)*$),u>.86&&K.setY(M,m-2.4*Ss(0,1-Zh(K.getX(M),K.getZ(M))/6))}x.computeVertexNormals()}if(this.dinh=new cB(x,zB(new JB({roughness:.25}),{ten:"dinh",kS:.4,rim:1,vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR;",fMau:"float hs=length((vR.xy-vec2(1.6,31.))/vec2(3.6,7.4)); float nn=sin(vR.x*2.1+vR.y)*.12+sin(vR.y*1.7)*.1; diffuseColor.rgb=mix(vec3(.9,.87,.8),vec3(.8,.66,.42),smoothstep(18.,2.,vR.y)*.8); if(vR.z>0.) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.04,.02),smoothstep(1.08,.92,hs+nn)); "})),this.man.so>1){let K;if(o){let[M,m]=_i.rangkhon.map(Ht);K=new cB(Qi(M),zB(new JB({map:Oi(m),roughness:.22}),{ten:"rangkhon",kS:.4,rim:1,fMau:"diffuseColor.rgb*=1.06;"})),K.scale.setScalar(15)}else{K=new cB(qs(64),Ks(0,1)),K.scale.set(24,30,17);let M=this.chanRang=new DB,m=zB(new JB({color:15124879,roughness:.42}),{ten:"chanrang",rim:.6,kS:0});for(let u of[-1,1]){let q=new cB(new mi(new ji([Ft(u*3.4,5,0),Ft(u*4.6,-2,0),Ft(u*5.2,-8,0),Ft(u*4.2,-13,0)]),20,1,14),m),$=q.geometry.attributes.position;for(let C=0;C<=20;C++){let J=C/20,N=4.3*Math.sqrt(1.02-J**2.2),g=q.geometry.parameters.path.getPointAt(J);for(let G=0;G<=14;G++){let z=C*15+G;$.setXYZ(z,g.x+($.getX(z)-g.x)*N,g.y+($.getY(z)-g.y)*N,($.getZ(z)-g.z)*N)}}q.geometry.computeVertexNormals(),q.frustumCulled=!1,M.add(q)}M.visible=!1,this.chanNoi=M}K.frustumCulled=!1,this.dinh=new DB,this.dinh.add(K),this.chanNoi&&this.dinh.add(this.chanNoi)}this.dinh.frustumCulled=!1,this.canh.add(this.dinh);let R=new zU(1,32,20),l=R.attributes.position;for(let K=0;K<l.count;K++){let M=l.getX(K),m=l.getY(K),u=l.getZ(K),q=1+.16*et(M*5+m*3)+.1*et(m*9+u*6);l.setXYZ(K,M*q,m*q,u*q)}if(R.computeVertexNormals(),this.sau=new cB(R,this.man.so===2?zB(new JB({roughness:.24}),{ten:"sau2",rim:1.2,vDau:"varying vec3 vR,vNo;",vThan:"vR=position; vNo=normal;",fDau:"varying vec3 vR,vNo; float g_ne;",fMau:"vec3 q=vR*3.1; q+=.45*vec3(sin(q.y*1.7),sin(q.z*1.9+q.x),sin(q.x*1.5)); g_ne=smoothstep(.17,.0,abs(sin(q.x)*cos(q.y)+sin(q.z)*.5)); float lo=smoothstep(.75,1.25,length(vR)); diffuseColor.rgb=mix(vec3(.05,.012,.012),vec3(.40,.05,.035),lo)*(.55+.45*vNo.y*.5+.25);",fSang:"float np=.5+.5*sin(uT*5.); totalEmissiveRadiance+=vec3(1.5,.22,.03)*g_ne*(.35+.9*np*np);"}):zB(new JB({color:1837830,roughness:.28}),{ten:"sau",rim:1.4,fSang:"float np=.5+.5*sin(uT*5.); totalEmissiveRadiance+=vec3(1.,.11,.03)*(.42+.5*np*np)*(.35+.65*max(0.,normal.z));"})),this.sau.position.set(this.man.dich[0],this.man.dich[1]-.15,.95),this.sau.scale.set(.72,.62,.42),this.canh.add(this.sau),this.man.so===3){this.sau.visible=!1;let K=this.rangDich=new DB,M=new cB(qs(64),Ks(0,2)),m=new cB(new PU(1,.032,8,40),new Wt({color:1874578}));M.scale.set(3.7,4.5,2.3),M.castShadow=M.receiveShadow=!0,m.rotation.x=_e/2,m.scale.set(1.42,1.08,1.6),m.position.y=.95,K.add(M,m),this.canh.add(K)}}mot(B,U,t,i){let A=ZU.uT.value,s=R=>1-bM(-U*R),n=B.r,a=t.camY??B.y,r=this.man,d=r.so===2;this.n2?.mot(B,U,a,i,t.net);for(let R of this.thu){let{v:l,g:K,m:M}=R,m=B.chua.includes(l.id);if(R.r.visible=!m&&Js(l.y-a)<30,K.visible=Js(l.y-a)<30,!K.visible)continue;let u=n.tt==="can"&&n.vat===l,q=u?n.gio/n.han:0,$=et(A*2.2+l.x)*.018;R.vui=Ss(0,R.vui-U);let C=m?Js(et(A*3.2+l.x))*.1+(R.vui>0?Js(et(A*11))*.55:0):0;K.position.y=l.y-.05+C,K.position.x=R.x+(u?et(A*68)*.05*q:0),M.scale.set(1-$*.6+q*.12,1+$-q*.1,1-$*.6+q*.12),M.rotation.z=u?et(A*41)*.05*q:m?et(A*3.2+l.x)*.05:et(A*1.1)*.035,R.r.position.set(l.rx,l.ry+.1+$*2,.85),R.r.rotation.z=_e+et(A*(u?50:7))*(u?.3:.07),!m&&Math.random()<U*1.6&&i.nuocMat(l.rx-l.huong*.1,l.ry+.45,.8)}for(let R of this.chim){let l=R.v.o(B.t);R.g.position.set(l[0],l[1]+.35,.05);let K=l[2]>=0?1:-1;R.h=(R.h??K)+(K-(R.h??K))*s(5),R.g.rotation.set(.35,R.h*.95,-R.h*.08),R.v.zRang=.3}for(let R of this.rau){let l=R.v,K=l.an(B);if(R.m.visible=Js(l.y-a)<26,!R.m.visible)continue;let M=n.tt==="can"&&n.vat===l,m=0,u=0,q=l.y-l.h*.7;if(M){let g=Zh(B.x-l.x,B.y-n.yc)||1,G=Ss(0,g-n.L)*.35;m=(B.x-l.x)/g*G,u=(B.y-n.yc)/g*G,q=n.yc,R.yc=q}else Zh(B.x-l.x,B.y-(l.y-l.h*.6))<1.3&&(m=-(B.x-l.x)*0+B.vx*.05);R.vx+=((m+et(A*1.1+l.x)*.1-R.lx)*130-R.vx*5)*Td(U,.02),R.lx+=R.vx*Td(U,.02),R.ly+=(u-R.ly)*s(20);let $=l.h*(K?Ss(.12,1-(B.t-B.dut[l.id])*5)*(B.t-B.dut[l.id]>3?(B.t-B.dut[l.id]-3)/2:1):1),C=R.m.geometry.attributes.position.array,J=R.m.geometry.attributes.normal.array,N=(l.y-(R.yc??q))/l.h;l.lx=R.lx,l.ly=R.ly;for(let g=0;g<5;g++)for(let G=0;G<=R.n;G++){let z=G/R.n,f=z*$,b=Td(1,z/Ss(.1,N)),y=l.x+R.lx*b+et(A*1.4+z*3+l.x)*.05*z,W=l.y+.15-f+R.ly*b,v=g/5*2*_e+z*9,BB=.085*(1-z*.35)+(z>.88&&r.so!==3?(z-.88)*.8:0)+(r.so===3?.06:0),aB=(r.so===3?1.7:1)*.062*(1-z*.45)*(z>.97?.4:1),w=y+vd(v)*BB,Y=et(v)*BB+.05;for(let eB=0;eB<R.S;eB++){let pB=eB/R.S*2*_e,dB=(g*(R.n+1)*R.S+G*R.S+eB)*3;C[dB]=w+vd(pB)*aB,C[dB+1]=W,C[dB+2]=Y+et(pB)*aB,J[dB]=vd(pB),J[dB+1]=.15,J[dB+2]=et(pB)}}R.m.geometry.attributes.position.needsUpdate=!0,R.m.geometry.attributes.normal.needsUpdate=!0}this.chuong.forEach((R,l)=>{R.v+=(-R.a*34-R.v*.9)*U,R.a+=R.v*U,R.q.rotation.z=R.a;let K=l<=B.chuong?1:0;R.sang+=(K-R.sang)*s(4),R.den.material.color.setRGB(.12+5.5*R.sang,.08+2.6*R.sang,.06+.7*R.sang)});let o=this.uMat,c=t.mat??(B.y>r.moMat||this.daMo?1:0);c&&!this.daMo&&t.mat===void 0&&(this.daMo=!0,t.sk?.("mat"));let h=c*(t.mat===void 0?.92:1),p=t.mat!==void 0||t.ketPhim?1:A%5.3<.16||A%11.7<.12?.6:1;o.mo.value+=(h*p-o.mo.value)*s(this.moXong?26:1.6),o.mo.value>.8&&(this.moXong=!0),c||(this.moXong=!1),o.vui.value+=((t.vui||0)-o.vui.value)*s(2.5),o.so.value+=((t.so?1:t.mat===void 0&&this.moXong?.35:0)-o.so.value)*s(9),this.kl.position.z=-92+(t.klz||0);let I=this._t=this._t||Ft();I.set((t.nhinToi?.[0]??B.x)*1.6,((t.nhinToi?.[1]??B.y)-r.dich[1]+16.7)*1.2,60).normalize(),o.nhin.value.lerp(I,s(7)).normalize(),o.con.value+=((n.tt==="can"&&B.y>r.moMat-8||t.so?.17:r.so===3?.36:.27)-o.con.value)*s(6),this.matCau.forEach(R=>R.visible=o.mo.value>.02);let Z=d&&a<80&&!t.ketPhim;if(this.kl.visible=d?Z?a<58:a>150||!!t.ketPhim:a>(r.so===3?197:60)||!!t.ketPhim,this.kl.position.y=this.Q.y+(t.kly||0)+et(A*.55)*.7,r.so===3&&(!t.ketPhim||t.giuMat)){let R=Td(1,Ss(0,(a-200)/44));this.kl.position.y+=-46+78*R*R*(3-2*R)}this.kl.position.x=0,this.kl.scale.setScalar(1),Z&&(this.kl.position.set(34+(t.camX||0)*.93,(t.cy??a)-52,-300),this.kl.scale.setScalar(.9));let k=this.sau;if(k.visible=!B.xong&&a>r.dungDich-19&&!t.ketPhim,this.rangDich){let R=this.rangDich,l=n.vat?.loai==="cuoi"?n.gio/n.han:0;R.visible=k.visible,k.visible=!1,R.position.set(r.dich[0],r.dich[1]-2.07+l*.5,-1.95),R.rotation.z=et(A*2.6)*.045+et(A*38)*.12*l}if(k.visible){let R=n.vat?.loai==="cuoi"?n.gio/n.han:0,l=1+.06*et(A*5)+R*.45;k.scale.set(.72*l,.62*l,.42*l),k.position.x=r.dich[0]+et(A*61)*.08*R,k.position.y=r.dich[1]-.15+R*.35}let x=this.dinh;t.ketPhim||(d?(x.visible=this.kl.visible&&Z,x.scale.set(.62,.72,.62),x.position.copy(this.kl.position).add(this._d||=Ft(17,131,14)),x.rotation.set(.2,-.2,1.28)):(this.chanRang&&(this.chanRang.visible=!1),x.visible=a<(r.so===3?62:100),x.scale.setScalar(1.12),x.position.set(27+(t.camX||0)*.93,(t.cy??a)+3,-235),x.rotation.set(0,-.3,-.06)))}};var{sin:Ie,cos:Hd,min:mh,max:VN,PI:LN,hypot:vN,atan2:Ns,random:GB,exp:_M}=Math,wd=class{constructor(B){let U=this.n=1400;this.p=new Float32Array(U*3),this.v=new Float32Array(U*3),this.c=new Float32Array(U*4),this.k=new Float32Array(U*3),this.t=new Float32Array(U),this.T=new Float32Array(U).fill(1),this.f=new Float32Array(U*3),this.mau=new Float32Array(U*4),this.i=0;let t=this.g=new rU;t.setAttribute("position",new oU(this.p,3)),t.setAttribute("c",new oU(this.c,4)),t.setAttribute("k",new oU(this.k,3)),this.m=new on(t,new gU({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Nr,blendSrc:jr,blendDst:fn,uniforms:{...ZU,cao:{value:720}},vertexShader:"attribute vec4 c; attribute vec3 k; varying vec4 vc; varying vec3 vk; varying vec3 w; uniform float cao; void main(){ vc=c; vk=k; w=position; vec4 q=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=k.x*cao*projectionMatrix[1][1]*.5/-q.z; }",fragmentShader:`varying vec4 vc; varying vec3 vk; varying vec3 w; ${Xt} void main(){ vec2 p=gl_PointCoord-.5; float a; float s=sin(vk.y),e=cos(vk.y); p=mat2(e,s,-s,e)*p; float l=length(p)*2.; if(vk.z<.5){ float n=sin(p.x*9.+vk.y*5.)*sin(p.y*11.+vk.y*3.)*.16; a=smoothstep(1.,.15,l+n); a*=a; } else if(vk.z<1.5){ a=smoothstep(1.,.5,l*.95); } else if(vk.z<2.5){ a=max(0.,1.-l)*max(max(0.,1.-abs(p.x)*16.),max(0.,1.-abs(p.y)*16.))+exp(-l*l*14.); } else { a=smoothstep(1.,.7,length(p*vec2(5.,2.))); } a*=vc.a; float ph=1.-vk.z*0.; vec3 k=vc.rgb; if(vk.z<.5) k*=.75+.5*smoothstep(.4,-.4,gl_PointCoord.y-.5); gl_FragColor=vec4(k*a, a*(vk.z>1.5&&vk.z<2.5?.0:1.)); }`})),this.m.frustumCulled=!1,this.m.renderOrder=20,B.add(this.m);let i=this.nM=90,A=this.vlM=zB(new JB({roughness:.9}),{ten:"manh",rim:.6}),s=new Gi(1,0);this.mn=new it(s,A,i),this.mn.castShadow=!0,this.mn.frustumCulled=!1,this.mn.setColorAt(0,new TB(1,1,1)),this.mp=Array.from({length:i},()=>({s:0,t:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,r:new at,w:0})),this.im=0,B.add(this.mn),this.mt=new nU,this.q=new _U,this.vv=new _,this.vs=new _;for(let a=0;a<i;a++)this.mn.setMatrixAt(a,this.mt.makeScale(0,0,0));let n=(a,r)=>{let d=new cB(new rt(1,1),new gU({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...ZU,...r},vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:a}));return d.renderOrder=30,d.frustumCulled=!1,B.add(d),d};this.ngam=n("varying vec2 v; uniform float ok,a; uniform float uT; void main(){ float r=length(v)*2.; float g=atan(v.y,v.x); float k; vec3 c; if(ok>.5){ float rang=.5+.5*cos(g*12.); float vong=smoothstep(.06,.02,abs(r-.62+rang*.09))*step(.22,abs(sin(g))); k=vong+smoothstep(.13,.07,r); c=vec3(1.,1.,.96)*1.5; } else { vec2 q=abs(v); k=smoothstep(.05,.02,abs(q.x-q.y))*step(r,.62); c=vec3(.75,.78,.86); } float bong=smoothstep(.95,.5,r)*.28; gl_FragColor=vec4(mix(vec3(0.),c,k),max(k,bong)*a); }",{ok:{value:1},a:{value:1}}),this.ten=n("varying vec2 v; uniform float q,a; void main(){ float x=v.x+.5,y=abs(v.y); float than=step(x,.66)*smoothstep(.12,.10,y)*smoothstep(.0,.06,x); float dau=step(.62,x)*smoothstep(.0,.02,(1.-x)*.78-y); float k=max(than,dau); float vien=max(step(x,.68)*smoothstep(.17,.15,y),step(.58,x)*smoothstep(.0,.02,(1.05-x)*.86-y)); vec3 c=mix(vec3(1.,.96,.88),vec3(1.7,.16,.08),smoothstep(.15,.9,q)); float day=smoothstep(q+.02,q-.02,x); c=mix(vec3(.95,.93,.9)*.75,c,day); gl_FragColor=vec4(mix(vec3(.08,.03,.05),c,k),max(k,vien*.75)*a); }",{q:{value:0},a:{value:0}}),this.troi=0}mot1(B,U,t,i,A,s,n,a,r,d,o={}){let c=this.i=(this.i+1)%this.n,h=c*3;this.p[h]=B,this.p[h+1]=U,this.p[h+2]=t,this.v[h]=i,this.v[h+1]=A,this.v[h+2]=s,this.t[c]=0,this.T[c]=n,this.k[h]=a,this.k[h+1]=GB()*6.28,this.k[h+2]=o.kieu??0,this.f[h]=o.g??0,this.f[h+1]=o.no??0,this.f[h+2]=o.can??1.5,this.mau.set([r[0],r[1],r[2],d],c*4)}bui(B,U,t,i,A=10,s=1,n=[.8,.64,.46]){for(let a=0;a<A;a++){let r=Ns(i,t)+(GB()-.5)*2.6,d=(.8+GB()*3)*s;this.mot1(B,U,.3+(GB()-.4)*1.2,Hd(r)*d,Ie(r)*d,(GB()-.3)*1.6,.6+GB()*.7,.35+GB()*.5,n,.42,{no:1.6,can:3.4,g:-.4})}}manh(B,U,t,i,A=8,s=1,n=11039551){let a=this._c=this._c||new TB;for(let r=0;r<A;r++){let d=this.mp[this.im=(this.im+1)%this.nM],o=Ns(i,t)+(GB()-.5)*2,c=(3+GB()*6)*s;Object.assign(d,{s:.05+GB()*.13,t:0,x:B,y:U,z:.3,vx:Hd(o)*c,vy:Ie(o)*c+2,vz:(GB()-.2)*4,w:(GB()-.5)*20}),this.mn.setColorAt(this.im,a.set(n).multiplyScalar(.7+GB()*.6))}this.mn.instanceColor.needsUpdate=!0}lua(B,U,t,i,A=16){for(let s=0;s<A;s++){let n=Ns(i,t)+(GB()-.5)*2.2,a=3+GB()*9;this.mot1(B,U,.4,Hd(n)*a,Ie(n)*a,GB()*3,.2+GB()*.3,.14+GB()*.12,[6,3.4,1.2],1,{kieu:2,g:-14})}}lapLanh(B,U,t,i=14,A=[4,3.2,1.6]){for(let s=0;s<i;s++){let n=GB()*6.28,a=1+GB()*3.5;this.mot1(B,U,t,Hd(n)*a,Ie(n)*a+1,GB()-.5,.5+GB()*.8,.2+GB()*.25,A,1,{kieu:2,g:-2,can:2})}}nuocMat(B,U,t){this.mot1(B,U,t,(GB()-.5)*1.2,1.4,.3,.7,.09,[.7,.9,1.1],.9,{kieu:1,g:-9,can:.2})}khong2(B,U,t,i){i<.5?GB()<.6?this.mot1(B,U+4,t,.8+GB(),-.6-GB()*.5,0,6,.13+GB()*.1,GB()<.5?[1.05,.55,.68]:[1.1,.8,.84],.95,{kieu:3,can:0}):this.mot1(B,U-5,t-1,.2,.7+GB()*.6,0,5,1+GB()*1.4,[.95,1.02,1],.07,{no:.5,can:0}):i<1.5?this.mot1(B,U-2,t,(GB()-.5)*.5,.25+GB()*.5,0,6,.07+GB()*.09,GB()<.55?[.35,1.9,2.2]:[2.1,.5,1.6],.9,{kieu:GB()<.3?2:1,can:0}):i<2.5?this.mot1(B,U-7,t,(GB()-.5)*1.2,1.6+GB()*2.2,0,5,.08+GB()*.12,[4.5,1.4,.25],.9,{kieu:2,can:0}):GB()<.7?this.mot1(B,U+5,t,-.5-GB()*.6,-.7-GB()*.7,0,7,.09+GB()*.09,[.5,.47,.52],.85,{kieu:1,can:0}):this.mot1(B,U-6,t,.2,1.2+GB(),0,6,.1,[4,1.3,.3],.8,{kieu:2,can:0})}khong3(B,U,t,i){i<.5?this.mot1(B,U+4,t,.4+GB()*.5,-.5-GB()*.5,0,6,.1+GB()*.06,[[1.1,.45,.6],[1.15,.9,.3],[.35,.85,1.05],[1.1,1.05,1]][GB()*4|0],.95,{kieu:3,can:0}):i<1.5?GB()<.5?this.mot1(B,U-1,t,.5+GB()*.4,.15+GB()*.3,0,6,.3+GB()*.4,GB()<.6?[1.05,.72,.88]:[.75,.9,1.08],.3,{no:.2,can:0}):this.mot1(B,U,t,.3,.2,0,5,.07,[2.2,1.7,2],.8,{kieu:1,can:0}):i<2.5?this.mot1(B,U-5,t,(GB()-.5)*.6,.6+GB()*.8,0,6,.08+GB()*.08,[3.6,1.5,.4],.8,{kieu:2,can:0}):this.mot1(B,U,t,.3,.25+GB()*.4,0,5,.08+GB()*.1,[2.8,2.2,1.6],.75,{kieu:2,can:0})}mot(B,U,t,i,A){this.m.material.uniforms.cao.value=t.caoPx||720;let s=ZU.uT.value,n=[i.position.x,i.position.y];this.troi+=U;let a=t.net??1;for(;this.troi>0;){this.troi-=.045/a;let q=n[0]+(GB()-.5)*34,$=n[1]+(GB()-.35)*20,C=-5+GB()*9;if(this.man?.so===2)this.khong2(q,$,C,A);else if(this.man?.so===3)this.khong3(q,$,C,A);else if(A<.6)this.mot1(q,$,C,.3+GB()*.4,(GB()-.4)*.3,0,5,.06+GB()*.05,[2.2,1.9,1.1],.8,{kieu:1,can:0});else if(A<1.6)this.mot1(q,$+4,C,.9+GB(),-.6-GB()*.5,0,6,.17+GB()*.12,GB()<.5?[.85,.32,.12]:[.9,.55,.16],.95,{kieu:3,can:0,g:0});else if(A<2.6)for(let J=0;J<2;J++)this.mot1(q+(J?GB()*8:0),$+5,C,-1.2-GB(),-1.3-GB()*1.2,0,7,.07+GB()*.09,[1,1.05,1.2],.9,{kieu:1,can:0});else this.mot1(q,$,C,.3,.25+GB()*.4,0,5,.08+GB()*.1,[3,2.3,1.2],.8,{kieu:2,can:0})}if(this.man?.so===1&&Math.abs(B.y-126)<24){let q=this.man.nhip(B.t);if(GB()<Math.abs(q)*U*95){let $=q>0;this.mot1(-6.4+GB()*5.2,$?114+GB()*14:121+GB()*16,GB()*1.6-.8,(GB()-.5)*.4,q*(15+GB()*6),0,.9,.7+GB()*.8,[.75,.9,1.05],.17,{no:1.2,can:.4}),GB()<.5&&this.mot1(-6.4+GB()*5.2,$?114+GB()*12:124+GB()*13,.6,0,q*(18+GB()*8),0,.7,.14,[1.4,1.6,1.9],.8,{kieu:1,can:0})}}let{p:r,v:d,c:o,k:c,f:h,mau:p}=this;for(let q=0;q<this.n;q++){if(this.t[q]>=this.T[q]){c[q*3]=0;continue}this.t[q]+=U;let $=q*3,C=mh(1,this.t[q]/this.T[q]),J=_M(-h[$+2]*U);d[$]*=J,d[$+1]=d[$+1]*J+h[$]*U,d[$+2]*=J,r[$]+=d[$]*U,r[$+1]+=d[$+1]*U,r[$+2]+=d[$+2]*U,c[$]+=h[$+1]*U*(1-C),c[$+2]>2.5&&(c[$+1]+=U*3,d[$]+=Ie(s*2+q)*U*2);let N=q*4,g=p[N+3]*mh(1,C*9)*(1-C*C);o[N]=p[N],o[N+1]=p[N+1],o[N+2]=p[N+2],o[N+3]=C>=1?0:g,C>=1&&(c[$]=0)}for(let q of["position","c","k"])this.g.attributes[q].needsUpdate=!0;for(let q=0;q<this.nM;q++){let $=this.mp[q];if($.t>1.6)continue;$.t+=U,$.vy-=20*U,$.x+=$.vx*U,$.y+=$.vy*U,$.z+=$.vz*U,$.r.x+=$.w*U,$.r.y+=$.w*.7*U;let C=$.t>1.6?0:$.s*mh(1,(1.6-$.t)*3);this.mn.setMatrixAt(q,this.mt.compose(this.vv.set($.x,$.y,$.z),this.q.setFromEuler($.r),this.vs.set(C,C*.75,C)))}this.mn.instanceMatrix.needsUpdate=!0;let I=this.ngam,Z=t.ngam,k=B.r;if(I.visible=!!Z&&k.tt==="nghi"&&!t.an,I.visible){let q=this.vn||(this.vn={x:Z.x,y:Z.y,g:0,t:-9}),$=s-q.t>.12,C=$?1:1-Math.exp(-(s-q.t)*26);if(q.t=s,q.x+=(Z.x-q.x)*C,q.y+=(Z.y-q.y)*C,Z.huong){let N=Ns(Z.huong[1],Z.huong[0])-q.g;N=Ns(Ie(N),Math.cos(N)),q.g+=N*($?1:C*.7)}I.position.set(q.x,q.y,.9);let J=.95+Ie(s*6)*.05;I.scale.setScalar(J),I.material.uniforms.ok.value=Z.duoc?1:0,I.material.uniforms.a.value=.95}let x=this.ten;x.visible=!1;let R,l,K=0,M=0,m,u;if(k.tt==="can"&&!k.vat&&k.m!==2?([R,l]=t.huongHat(k.nx,k.ny),K=k.gio/k.han,M=1,m=k.x,u=k.y):I.visible&&Z.duoc&&!Z.vat&&Z.m!==2&&Z.huong&&(R=Math.cos(this.vn.g),l=Ie(this.vn.g),M=.6,m=this.vn.x,u=this.vn.y),M){x.visible=!0;let q=1.25+K*.75+(K>.7?Ie(s*40)*.08:0);x.scale.set(q,.85+K*.3,1),x.position.set(m+R*(.55+q*.5),u+l*(.55+q*.5),1),x.rotation.z=Ns(l,R),x.material.uniforms.q.value=K,x.material.uniforms.a.value=M}}};var{sin:ta,min:kh,max:FM,exp:PZ,PI:js,abs:QN}=Math,ia=(e,B,U={})=>zB(new JB({color:B,roughness:.6,...U}),{ten:e,rim:1}),VM=e=>(e.traverse(B=>B.castShadow=!0),e),Qd=class{constructor(B){this.cu=B,this.g=null,this.mo=0}doi(B){this.g&&(this.g.removeFromParent(),this.g.traverse(A=>{A.geometry?.dispose(),A.material?.dispose()}));let U=this.g=new DB,t=this.cu.dau,i=this.cu.x[this.cu.i.lung2];if(this.dong=()=>{},B==="tho"){let A=ia("tai",16775152,{roughness:.85}),s=ia("tai",16752059,{roughness:.85}),n=[-1,1].map(d=>{let o=new DB,c=new DB,h=(p,I,Z,k,x)=>{let R=new cB(new zU(1,16,12),p);return R.scale.set(I,x,.03),R.position.set(0,Z,k),R};return o.add(h(A,.06,.1,0,.13)),c.position.y=.2,c.add(h(A,.058,.1,0,.14),h(s,.034,.07,.016,.11)),o.add(c,h(s,.036,.11,.016,.1)),o.position.set(d*.075,.45,-.03),U.add(o),[o,c]});t.add(U);let a=0,r=0;this.dong=(d,o,c)=>{a+=((-d.vy*.055-r)*160-a*9)*kh(o,.02),r+=a*kh(o,.02),n.forEach(([h,p],I)=>{let Z=I?1:-1,k=FM(-.9,kh(1.1,r));h.rotation.set(-.12+k*.4,0,-Z*(.2-k*.12)+ta(c*1.7+I)*.03),p.rotation.set(.25+k*.7,0,-Z*.18+ta(c*2.3+I*2)*.06)})}}if(B==="ca"){let A=new ze;A.moveTo(-.17,0),A.quadraticCurveTo(-.05,.3,.24,.42),A.quadraticCurveTo(.12,.2,.17,0),A.lineTo(-.17,0);let s=new cB(new cA(A,{depth:.035,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:3,curveSegments:12}).translate(0,0,-.018),ia("vay",5997736,{roughness:.35}));s.rotation.set(-js/2,0,js/2,"YXZ"),s.rotation.set(0,js/2,-js/2+.25,"YZX"),U.position.set(0,.06,-.13),U.add(s),i.add(U),this.dong=(n,a,r)=>U.rotation.y=ta(r*3)*.12}if(B==="ma"){let A=ia("doi",2756656,{side:aU}),s=[-1,1].map(n=>{let a=new DB,r=new cB(Ms(),A);return r.scale.set(n*1.75,1.75,1),a.add(r),a.position.set(n*.05,.12,-.17),U.add(a),a});i.add(U),this.dong=(n,a,r)=>{this.mo+=((n.luon?1:0)-this.mo)*(1-PZ(-a*9));let d=this.mo;s.forEach((o,c)=>{let h=c?1:-1;o.rotation.set(0,h*(1.15-d*1.05)+h*ta(r*6)*.06*(1-d),h*(-.9+d*1+ta(r*8)*.16*d));let p=.62+d*.5;o.scale.set(p,p,1)})}}if(B==="cot"){let A=sh(ia("kl2",15249482,{metalness:1,roughness:.25}));A.scale.setScalar(1.6),A.rotation.y=-js/2,U.add(A),U.position.set(0,.04,-.13),i.add(U);let s=0,n=0;this.dong=(a,r)=>{let d=a.r.tt==="can"?11:a.dat>0?1.2:4;n+=(d-n)*(1-PZ(-r*5)),s+=n*r,A.children.forEach(()=>{}),A.quaternion.setFromAxisAngle(LM,s).multiply(vM)}}if(B==="vang"){let A=nh(ah(),Ed(),.105);A.position.set(0,.475,-.035),A.rotation.set(-.12,0,.1),U.add(A),t.add(U)}VM(U)}mot(B,U){this.dong(B,U,ZU.uT.value)}},LM=new _(0,0,1),vM=new _U().setFromAxisAngle(new _(0,1,0),-js/2);var Pd=class{constructor(B){this.kieu=matchMedia("(pointer:coarse)").matches?"cham":"chuot",this.ph={},this.mx=innerWidth*.6,this.my=innerHeight*.35,this.bam=!1,this.phai=!1,this.ngon=null,this.can2=null,this.tay=null,this.sk=[],this.tat=!0,this.rx=1,this.ry=.6;let U=(i,A)=>{if(i.repeat){/^(Key[AD]|Arrow(Left|Right))$/.test(i.code)&&(this.ph[i.code]=!0),/^(Space|Arrow)/.test(i.code)&&!(i.target.closest&&i.target.closest("button"))&&i.preventDefault();return}["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(i.code)&&!(i.target.closest&&i.target.closest("button"))&&i.preventDefault(),this.ph[i.code]=A,A&&(this.kieu==="cham"&&this.doiKieu("chuot"),(i.code==="Escape"||i.code==="KeyP")&&this.sk.push("dung"))};addEventListener("keydown",i=>U(i,!0)),addEventListener("keyup",i=>U(i,!1)),addEventListener("contextmenu",i=>i.preventDefault()),addEventListener("blur",()=>this.nhaHet()),document.addEventListener("visibilitychange",()=>document.hidden&&this.nhaHet()),B.addEventListener("pointerdown",i=>{if(i.pointerType==="touch"){this.doiKieu("cham");try{B.setPointerCapture(i.pointerId)}catch{}let A=innerWidth,s=innerHeight,n=Math.min(A*.46,300),a=Math.min(s*.52,300);if(!this.anDi&&!this.can2&&i.clientX<n&&i.clientY>s-a){this.can2={id:i.pointerId,x0:i.clientX,y0:i.clientY,x:0,y:0},this.veCan();return}this.ngon||(this.ngon={id:i.pointerId},this.mx=this.nx=i.clientX,this.my=this.ny=i.clientY,this.bam=!0);return}this.doiKieu("chuot"),this.mx=i.clientX,this.my=i.clientY,i.button===0&&(this.bam=!0),i.button===2&&(this.phai=!0)}),addEventListener("pointermove",i=>{if(i.pointerType==="touch"){if(this.can2?.id===i.pointerId){let A=this.can2,s=i.clientX-A.x0,n=i.clientY-A.y0,a=Math.hypot(s,n),r=44;if(a>r){let d=1-r/a;A.x0+=s*d,A.y0+=n*d,s-=s*d,n-=n*d}A.x=s/r,A.y=n/r,this.veCan()}else this.ngon?.id===i.pointerId&&this.bam&&(this.mx=i.clientX,this.my=i.clientY);return}this.mx=i.clientX,this.my=i.clientY,this.kieu==="cam"&&Math.hypot(i.movementX,i.movementY)>3&&this.doiKieu("chuot")});let t=i=>{if(i.pointerType==="touch"){this.can2?.id===i.pointerId&&(this.can2=null,this.veCan()),this.ngon?.id===i.pointerId&&(this.ngon=null,this.bam=!1);return}(i.type==="pointercancel"||i.button===0)&&(this.bam=!1),(i.type==="pointercancel"||i.button===2)&&(this.phai=!1)};addEventListener("pointerup",t),addEventListener("pointercancel",t)}doiKieu(B){this.kieu!==B&&(this.kieu=B,this.sk.push("kieu"))}an(B){this.anDi=!!B,document.getElementById("can2").classList.toggle("an",this.anDi),B&&(this.can2=null,this.veCan())}nhaHet(){this.ph={},this.bam=this.phai=!1,this.ngon=this.can2=null,this.veCan()}veCan(){let B=this.eCan||(this.eCan=document.getElementById("can2"));if(!B)return;let U=this.can2,t=B.firstElementChild;if(B.classList.toggle("cam",!!U),!U){B.style.transform=t.style.transform="";return}B.style.transform=`translate(${U.x0-B.offsetLeft-B.offsetWidth/2}px,${U.y0-B.offsetTop-B.offsetHeight/2}px)`,t.style.transform=`translate(${U.x*44}px,${U.y*44}px)`}doc(B,U){let t=this.ph,i=(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),A=this.bam||!!t.Space,s=!!(t.KeyS||t.ArrowDown||t.ShiftLeft||t.ShiftRight||this.phai);if(this.can2){let o=this.can2,c=Math.abs(o.x);c>.12&&(i=Math.sign(o.x)*Math.min(1,.25+(c-.12)*1.25)),o.y>.75&&c<.6&&(s=!0)}this.kieu==="cham"&&this.bam&&U.r.tt==="nghi"&&U.giu&&Math.hypot(this.mx-this.nx,this.my-this.ny)>18&&(this.nx=this.mx,this.ny=this.my,this.lai=!0),this.lai&&(U.giu&&this.bam?A=!1:this.lai=!1);let n=B(this.mx,this.my),a=n[0]-U.x,r=n[1]-U.y,d=navigator.getGamepads?[...navigator.getGamepads()].find(o=>o&&o.connected&&o.mapping==="standard"):null;if(d){let o=d.axes,c=R=>d.buttons[R]?.pressed,h=Math.abs(o[0])>.25?o[0]:0,p=Math.hypot(o[2],o[3])>.35,I=Math.hypot(o[0],o[1])>.4;(h||p||c(0)||c(7)||c(5))&&this.kieu!=="cam"&&this.doiKieu("cam"),this.kieu==="cam"&&(c(14)&&(i=-1),c(15)&&(i=1),h&&(i=Math.sign(h)*Math.min(1,Math.abs(h)*1.2)),p?(this.rx=o[2],this.ry=-o[3]):I&&!this.camCan&&(this.rx=o[0],this.ry=-o[1]),a=this.rx,r=this.ry,A=c(0)||c(7)||c(5),s=c(1)||c(6)||c(4),this.camCan=A);let k=c(9);k&&!this._st&&this.sk.push("dung"),this._st=k;let x=c(0);x&&!this._ok&&this.sk.push("ok"),this._ok=x;for(let[R,l]of[[12,"len"],[13,"xuong"]]){let K=c(R);K&&!this["_"+R]&&this.sk.push(l),this["_"+R]=K}}return this.tat?{can:!1,ax:a,ay:r,x:0,tha:!1,cham:this.kieu==="cham"}:(Math.hypot(a,r)<.05&&(a=1,r=1),{can:A,ax:a,ay:r,x:i,tha:s,cham:this.kieu!=="chuot"})}};var Yd=(e,B)=>{let U=B*Math.PI/180;return(68+e*Math.cos(U)).toFixed(1)+" "+(97+e*Math.sin(U)).toFixed(1)},YZ=(e,B,U,t)=>`M${Yd(e,U)}A${e} ${e} 0 0 ${t>U?1:0} ${Yd(e,t)}L${Yd(B,t)}A${B} ${B} 0 0 ${t>U?0:1} ${Yd(B,U)}Z`,DZ=(e,B)=>{let U="",t=[0,31,67,105,140],i=[30,26,29,25];for(let A=0;A<4;A++)U+=`<path class="r" d="${YZ(54,i[A],180-e*(t[A]+1.8),180-e*(t[A+1]-1.8))}"/>`;return`<g class="${B}"><path class="l" d="${YZ(75,48,180,180-e*143)}"/>${U}</g>`},Bm="M137 161L176 41L215 39L257 159L222 161L214 135L177 136L169 160ZM184 109L208 108L196 68ZM268 160L267 40L301 39L331 99L330 41L362 40L363 160L331 161L299 101L300 159ZM404 159L405 41L437 40L469 101L467 40L499 39L500 160L468 160L436 100L437 160ZM513 41L545 40L546 111Q546 130 558 130Q570 130 570 111L569 40L602 39L603 113Q603 163 557 163Q513 162 514 113ZM618 41L651 39L652 160L617 161Z",Um="M170 13L183 10Q196 27 210 9L223 12Q212 37 196 36Q180 36 170 13ZM206 3L222 -25L248 -23L222 5ZM553 28L571 -3L600 -2L571 30Z",tm=`<svg class="chu" viewBox="-10 -30 666 206" role="img" aria-label="Cắn Núi"><g class="bong" transform="translate(-3 6)"><path fill-rule="evenodd" d="${Bm}"/><path d="${Um}"/></g><g transform="translate(-8 0)"><path class="net" fill-rule="evenodd" d="${Bm}"/><path class="net" d="${Um}"/></g>${DZ(1,"hd")}${DZ(-1,"ht")}</svg>`;var Am="can-nui";var im=()=>({v:1,nui:1,leo:null,leo2:null,leo3:null,ham:"nhua",xongLan:0,xongLan2:0,xongLan3:0,kyLuc:{},kyLuc2:{},kyLuc3:{},thuDaChua:[],tieng:1,nhac:1,rung:1,biet:{},anDi:null,soChuong:10}),ea={1:{leo:"leo",ky:"kyLuc",xong:"xongLan"},2:{leo:"leo2",ky:"kyLuc2",xong:"xongLan2"},3:{leo:"leo3",ky:"kyLuc3",xong:"xongLan3"}},em=(e,B)=>{e&&e[B]==="sat"&&(e[B]="ca")};function sm(e=10){try{let B=JSON.parse(localStorage.getItem(Am));if(B&&B.v===1)return B.soChuong===11&&B.leo?.chuong>=9&&B.leo.chuong--,em(B,"ham"),em(B.leo,"ham"),B.kyLuc?.sat&&(B.kyLuc.ca??=B.kyLuc.sat,delete B.kyLuc.sat),{...im(),...B,soChuong:e}}catch{}return im()}function oi(e){try{localStorage.setItem(Am,JSON.stringify(e))}catch{}}var nm=self.__B["ham-nhua-png.png"];var am=self.__B["ham-tho-png.png"];var rm=self.__B["ham-ca-png.png"];var dm=self.__B["ham-ma-png.png"];var om=self.__B["ham-cot-png.png"];var cm=self.__B["ham-vang-png.png"];var hm=self.__B["the-nui-1-jpg.jpg"];var pm=self.__B["the-nui-2-jpg.jpg"];var Zm=self.__B["the-nui-3-jpg.jpg"];var i9={nhua:nm,tho:am,ca:rm,ma:dm,cot:om,vang:cm},e9={1:hm,2:pm,3:Zm},lh=e=>e.toLocaleString("vi-VN")+" m",Fe=e=>{let B=document.createElement("div");return B.innerHTML=e.trim(),B.firstChild},Dd=e=>{e=Math.floor(e);let B=Math.floor(e/3600),U=Math.floor(e/60)%60,t=e%60;return(B?B+":"+String(U).padStart(2,"0"):U)+":"+String(t).padStart(2,"0")},mm='<svg viewBox="0 0 24 28"><path d="M4 3c3-2 5 0 8 0s5-2 8 0c3 3 2 8 .5 12C19 19 19 26 16.500 26S14 18 12 18s-2 8-4.500 8S5 19 3.500 15C2 11 1 6 4 3z"/></svg>',Bo=class{constructor(B,U){this.lam=U,this.g=B,B.innerHTML=`
<div class="lop mo" id="mo"><div class="treo"><i class="chi"></i><i class="chi"></i><div class="bien"><p class="hieu">Nha khoa cụ Móm</p><h1>${tm}</h1><div class="nut" id="mo-nut"></div></div><div class="ham" id="mo-ham"></div></div></div>
<div class="lop chon" id="chon"><div class="bien"><h2>Chọn bộ răng</h2><div class="hang" id="chon-ds"></div><p id="chon-ta"></p><div class="nut" id="chon-nut"></div></div></div>
<div class="lop hud" id="hud"><div id="cao"><b>0</b><i>m</i></div><div id="rang"></div><button id="b-dung" aria-label="Tạm dừng"><span></span><span></span></button><div id="can2"><i></i></div></div>
<div id="chang"><small></small><b></b></div><div id="nhac2"></div><div id="moc"><i></i>${mm}<b></b></div><div id="nui"></div><div id="nhac"></div>
<div class="lop dung" id="dung"><h2>Nghỉ tí</h2><div class="nut" id="dung-nut"></div></div>
<div class="lop ket" id="ket"><h2></h2><div id="ket-so"></div><div class="nut" id="ket-nut"></div></div>
<div class="lop hoi" id="hoi"><p></p><div class="nut" id="hoi-nut"></div></div>
<div class="lop bang" id="bang"><div class="bien"><h2>Bảng vàng leo núi</h2><div id="bang-tab"></div><ol id="bang-ds"></ol><p id="bang-duoi"></p><div class="nut" id="bang-nut"></div></div></div><button id="xep"><svg viewBox="0 0 24 24"><path d="M2 21v-8h6v8M9 21V4h6v17M16 21V10h6v11"/></svg>Xếp hạng</button><div id="den"><span></span></div><button id="b-kin" aria-label="Phủ kín màn hình"><svg viewBox="0 0 24 24"><path class="ra" d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/><path class="vao" d="M9 3v6H3M21 9h-6V3M15 21v-6h6M3 15h6v6"/></svg></button>`,B.querySelector("#b-kin").onclick=t=>{t.currentTarget.blur(),U("kin")},B.querySelector("#xep").onclick=t=>{t.currentTarget.blur(),U("bang")},this.q=t=>B.querySelector("#"+t),this.q("b-dung").onclick=()=>U("dung"),this.hang=[],this.tNhac=0}nut(B,U){let t=this.q(B);t.innerHTML="";for(let[i,A,s]of U){let n=Fe(`<button class="${s||""}" id="b-${i}">${A}</button>`);n.onclick=a=>{a.stopPropagation(),this.lam(i)},n.onpointerenter=()=>this.lam("ro"),t.append(n)}}lop(B,U){if(this.q(B).classList.toggle("hien",U),U){let t=this.q(B).querySelector(".nut button");t&&this.camTay&&t.focus()}}mo(B,U){this.nut("mo-nut",U.leo?[["tiep","Leo tiếp","chinh"],["moi","Leo lại từ đầu"]]:[["choi","Leo thôi","chinh"]]),this.q("xep").classList.toggle("hien",this.bx.bat);let t=this.q("mo-nut"),i=!this.bx.coTen;t.classList.toggle("dien",i),i&&t.prepend(this.o("",U.leo?"tiep":"choi")),this.nui(B,U),this.q("mo").classList.remove("roi"),this.lop("mo",!0),this.lop("hud",!1)}vao(){this.lop("chon",!1);let B=this.q("mo");B.classList.contains("hien")&&(B.classList.add("roi"),this.lop("mo",!1),setTimeout(()=>B.classList.remove("roi"),1100))}nui(B,U){let t=this.q("mo-ham");t.innerHTML="";let i=Fe('<div class="hang"></div>');for(let A of[1,2,3]){let s=ii(A),n=B[ea[A].leo],a=Object.values(B[ea[A].ky]||{}),r=A>1&&!U.mo[A],d=r?A===2?"Leo tới 1.550 m là mở":"Tới 1.730 m "+ii(2).ten+" là mở":n?.chuong>=0?"Đang ở "+lh(Math.round(s.chuong[n.chuong].y*10)):a.length?"Nhanh nhất "+Dd(Math.min(...a)):"Cao "+lh(s.dinh),o=Fe(`<button class="the nui ${U.so===A?"chon":""} ${r?"khoa":""} ${A===3&&!r&&!B["tham"+A]?"moi":""}" id="b-nui-${A}"><img src="${e9[A]}" alt="" draggable="false"><b>${s.ten}</b><em>${d}</em></button>`);o.onclick=c=>{c.stopPropagation(),r&&(o.classList.remove("lac"),o.offsetWidth,o.classList.add("lac")),this.lam("nui-"+A)},i.append(o)}t.append(i)}chon(B,U,t){let i=this.q("chon-ds");if(!i.childElementCount)for(let s in Mi){let n=Fe(`<button class="the" id="b-ham-${s}"><img src="${i9[s]}" alt="" draggable="false"><b>${Mi[s].ten}</b></button>`);n.onclick=a=>{a.stopPropagation(),this.lam("ham-"+s)},i.append(n)}for(let s in Mi)this.q("b-ham-"+s).classList.toggle("chon",s===B);let A=this.q("chon-ta");A.textContent=Mi[B].ta,U[B]&&A.append(Fe(`<em>Nhanh nhất ${Dd(U[B])}</em>`)),t&&this.nut("chon-nut",[["leo",t,"chinh"],["dongchon","Thôi"]])}o(B,U){let t=Fe('<input id="o-ten" class="o-ten" maxlength="16" placeholder="Tên lên bảng vàng" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go">');t.value=B;for(let i of["keydown","keyup"])t.addEventListener(i,A=>{A.stopPropagation(),i==="keydown"&&A.key==="Enter"&&!A.isComposing&&(t.blur(),this.lam(U))});return t.oninput=()=>t.classList.remove("thieu"),t}layTen(){let B=this.g.querySelector("#o-ten");return B?this.bx.datTen(B.value)?(B.blur(),B.removeAttribute("id"),!0):(B.value="",B.placeholder="Điền tên đã nhé",B.classList.remove("thieu"),B.offsetWidth,B.classList.add("thieu"),B.focus(),!1):!0}bang(B){if(B){this.nut("bang-nut",[["dongbang","Đóng","chinh"],...this.bx.d.ten?[["doiten","Đổi tên"]]:[]]),this.q("bang-nut").classList.remove("dien");let U=this.q("bang-tab");U.innerHTML="";for(let t of[1,2,3]){let i=Fe(`<button id="b-bang-${t}" class="${this.bx.xem===t?"chon":""}">${ii(t).ten}</button>`);i.onclick=A=>{A.stopPropagation(),this.lam("bang-"+t)},U.append(i)}this.veBang()}this.lop("bang",B),this.bangMo=B}doiTen(){this.nut("bang-nut",[["luuten","Lưu tên","chinh"],["bang","Thôi"]]);let B=this.q("bang-nut"),U=this.o(this.bx.d.ten,"luuten");B.classList.add("dien"),B.prepend(U),U.focus(),U.select()}veBang(){let B=this.bx.bang,U=this.q("bang-ds"),t=this.q("bang-duoi");if(U.innerHTML="",!B){t.textContent=this.bx.loi?"Chưa lấy được bảng, lát nữa mở lại nhé":"Đang chép sổ...";return}let i=s=>{let n=Fe("<li><i></i><b></b><span></span></li>");n.classList.toggle("toi",s.toi),n.classList.toggle("dinh",!!s.gio),n.children[0].textContent=s.hang,n.children[1].textContent=s.ten,n.children[2].textContent=s.gio?"Lên đỉnh "+Dd(s.gio):s.cao.toLocaleString("vi-VN")+" m",U.append(n)};B.top.forEach(i),B.toi&&B.toi.hang>B.top.length&&i(B.toi),t.textContent=B.tong?B.tong+" người đã leo"+(B.dinh?", "+B.dinh+" người lên đỉnh":". Đỉnh cao "+lh(ii(this.bx.xem).dinh)):"Chưa ai leo. Mở hàng đi!";let A=U.querySelector(".toi");A&&(U.scrollTop=A.offsetTop-U.offsetTop-U.clientHeight/2)}dung(B){this.nut("dung-nut",[["tiep2","Leo tiếp","chinh"],["doirang","Đổi bộ răng"],...this.bx.bat?[["bang","Bảng xếp hạng"]]:[],["tieng","Tiếng: "+(B.tieng?"bật":"tắt")],["nhac","Nhạc: "+(B.nhac?"bật":"tắt")],["rung","Rung màn hình: "+(B.rung?"bật":"tắt")],...this.g.className==="cham"?[["di","Nút đi: "+(B.anDi?"ẩn":"hiện")]]:[],["ve","Về màn đầu"]])}hoi(B,U){this.q("hoi").querySelector("p").textContent=B,this.nut("hoi-nut",U),this.lop("hoi",!0)}ket(B,U,t){this.q("ket").classList.toggle("ben",U.so===3),this.q("ket").querySelector("h2").textContent=U.xongChu,this.q("ket-so").innerHTML=`<div><b>${Dd(B.gio)}</b><span>${t?"nhanh nhất!":"giờ leo"}</span></div><div><b>${B.nga}</b><span>lần rơi</span></div><div><b>${B.chua.length}/6</b><span>thú hết đau răng</span></div>`,this.nut("ket-nut",[...U.so<3?[["sang","Sang "+ii(U.so+1).ten,"chinh"],["laiket","Leo bộ răng khác"]]:[["laiket","Leo bộ răng khác","chinh"],["ve","Về màn đầu"]],...this.bx.bat?[["bang","Bảng xếp hạng"]]:[]]),this.lop("ket",!0)}soCao(B){let U=Math.max(0,Math.round(B));U!==this._c&&(this._c=U,this.q("cao").firstChild.textContent=U)}soRang(B){if(B!==this._r){let U=this._r!==void 0&&B>this._r;this._r=B;let t=this.q("rang");t.innerHTML=mm.repeat(6),[...t.children].forEach((i,A)=>i.classList.toggle("co",A<B)),U&&t.children[B-1].classList.add("moi")}}moc(B,U,t,i,A,s){let n=this.q("moc");if(n.classList.toggle("hien",!!B),!B)return;(this._m!==B.id||!this._w)&&(this._m=B.id,n.lastChild.textContent="Răng "+B.ten.toLowerCase()+": chỉ dài thêm "+Math.round(iU.themTam*10)+" m",this._w=n.offsetWidth/2);let a=this._w+18,r=17,d=U>30&&U<i-30&&t>40&&t<A-40,o=Math.min(i-a,Math.max(a,U)),c=d?Math.min(A-s,Math.max(76,t-12)):Math.min(A-s,Math.max(122,t));if(n.classList.toggle("ria",!d),n.style.transform=`translate(${o.toFixed(1)}px,${c.toFixed(1)}px) translate(-50%,-50%)`,!d){let h=Math.atan2(t-c,U-o),p=Math.cos(h),I=Math.sin(h),Z=Math.min((this._w-1)/Math.max(.01,Math.abs(p)),r/Math.max(.01,Math.abs(I)));n.firstChild.style.transform=`translate(${(p*Z).toFixed(1)}px,${(I*Z).toFixed(1)}px) rotate(${h.toFixed(2)}rad)`}}chang(B,U){let t=this.q("chang");t.innerHTML=`<small>${B}</small><b>${U}</b>`,t.style.animationDelay=this.q("mo").classList.contains("roi")?".85s":"",t.classList.remove("chay"),t.offsetWidth,t.classList.add("chay")}chuong(B){let U=this.q("nhac2"),t=this.hc||=[];if(U.onanimationend=()=>{U.classList.remove("chay"),t.length&&this.chuong(t.shift())},U.classList.contains("chay")){t[Math.min(t.length,1)]=B;return}U.textContent=B,U.classList.remove("chay"),U.offsetWidth,U.classList.add("chay")}noi(B,U=3){this.hang.length<2&&this.hang.push([B,U])}nhac(B){if(B===this._n)return;this._n=B;let U=this.q("nhac");B&&(U.innerHTML=B),U.classList.toggle("hien",!!B)}mot(B){let U=this.q("nui");if(this.tNoi>0){this.tNoi-=B,this.tNoi<=.25&&U.classList.remove("hien");return}if(this.hang.length){let[t,i]=this.hang.shift();U.textContent=t,U.classList.add("hien"),this.tNoi=i+.25}}den(B,U,t=""){let i=this.q("den");i.firstChild.textContent=t,i.style.transitionDuration=(U??.35)+"s",i.style.opacity=B}};var km=self.__B["bang-mp3.mp3"];var lm=self.__B["bat-mp3.mp3"];var xm=self.__B["bop0-mp3.mp3"];var Im=self.__B["bop1-mp3.mp3"];var um=self.__B["can0-mp3.mp3"];var Rm=self.__B["can1-mp3.mp3"];var Mm=self.__B["can2-mp3.mp3"];var $m=self.__B["chuong-mp3.mp3"];var qm=self.__B["chuong2-mp3.mp3"];var Km=self.__B["co0-mp3.mp3"];var gm=self.__B["co1-mp3.mp3"];var Cm=self.__B["co2-mp3.mp3"];var Sm=self.__B["co3-mp3.mp3"];var Jm=self.__B["co4-mp3.mp3"];var Nm=self.__B["cot-mp3.mp3"];var jm=self.__B["cu0-mp3.mp3"];var Gm=self.__B["cu1-mp3.mp3"];var zm=self.__B["cu2-mp3.mp3"];var fm=self.__B["dap0-mp3.mp3"];var Om=self.__B["dap1-mp3.mp3"];var ym=self.__B["dap2-mp3.mp3"];var bm=self.__B["dau0-mp3.mp3"];var Wm=self.__B["dau1-mp3.mp3"];var Em=self.__B["dau2-mp3.mp3"];var Xm=self.__B["dau3-mp3.mp3"];var _m=self.__B["gio-mp3.mp3"];var Fm=self.__B["hatxi-mp3.mp3"];var Vm=self.__B["hoet-mp3.mp3"];var Lm=self.__B["keng0-mp3.mp3"];var vm=self.__B["keng1-mp3.mp3"];var Tm=self.__B["keng2-mp3.mp3"];var Hm=self.__B["lo0-mp3.mp3"];var wm=self.__B["lo1-mp3.mp3"];var Qm=self.__B["luon-mp3.mp3"];var Pm=self.__B["men0-mp3.mp3"];var Ym=self.__B["men1-mp3.mp3"];var Dm=self.__B["men2-mp3.mp3"];var Bk=self.__B["men3-mp3.mp3"];var Uk=self.__B["men4-mp3.mp3"];var tk=self.__B["n1-mp3.mp3"];var ik=self.__B["n2-mp3.mp3"];var ek=self.__B["n3-mp3.mp3"];var Ak=self.__B["n4-mp3.mp3"];var sk=self.__B["n5-mp3.mp3"];var nk="@n6-mp3.mp3";var ak="@n7-mp3.mp3";var rk="@n8-mp3.mp3";var dk=self.__B["nay0-mp3.mp3"];var ok=self.__B["nay1-mp3.mp3"];var ck=self.__B["ngay-mp3.mp3"];var hk=self.__B["nhay-mp3.mp3"];var pk=self.__B["nho-mp3.mp3"];var Zk=self.__B["nut-mp3.mp3"];var mk=self.__B["o0-mp3.mp3"];var kk=self.__B["o1-mp3.mp3"];var lk=self.__B["phao0-mp3.mp3"];var xk=self.__B["phao1-mp3.mp3"];var Ik=self.__B["phong0-mp3.mp3"];var uk=self.__B["phong1-mp3.mp3"];var Rk=self.__B["phong2-mp3.mp3"];var Mk=self.__B["phut-mp3.mp3"];var $k=self.__B["rau-mp3.mp3"];var qk=self.__B["ren0-mp3.mp3"];var Kk=self.__B["ren1-mp3.mp3"];var gk=self.__B["ren2-mp3.mp3"];var Ck=self.__B["ren3-mp3.mp3"];var Sk=self.__B["rung-mp3.mp3"];var Jk=self.__B["soi-mp3.mp3"];var Nk=self.__B["tho-mp3.mp3"];var jk=self.__B["thu0-mp3.mp3"];var Gk=self.__B["thu1-mp3.mp3"];var zk=self.__B["thu2-mp3.mp3"];var fk=self.__B["tiu-mp3.mp3"];var Ok=self.__B["tuot-mp3.mp3"];var yk=self.__B["tuyet0-mp3.mp3"];var bk=self.__B["tuyet1-mp3.mp3"];var Wk=self.__B["tuyet2-mp3.mp3"];var Ek=self.__B["tuyet3-mp3.mp3"];var Xk=self.__B["tuyet4-mp3.mp3"];var _k=self.__B["ua-mp3.mp3"];var Fk=self.__B["va0-mp3.mp3"];var Vk=self.__B["va1-mp3.mp3"];var Lk=self.__B["va2-mp3.mp3"];var vk=self.__B["vai-mp3.mp3"];var Tk=self.__B["vo-mp3.mp3"];var Hk=self.__B["xeo-mp3.mp3"];var Aa={bang:km,bat:lm,bop0:xm,bop1:Im,can0:um,can1:Rm,can2:Mm,chuong:$m,chuong2:qm,co0:Km,co1:gm,co2:Cm,co3:Sm,co4:Jm,cot:Nm,cu0:jm,cu1:Gm,cu2:zm,dap0:fm,dap1:Om,dap2:ym,dau0:bm,dau1:Wm,dau2:Em,dau3:Xm,gio:_m,hatxi:Fm,hoet:Vm,keng0:Lm,keng1:vm,keng2:Tm,lo0:Hm,lo1:wm,luon:Qm,men0:Pm,men1:Ym,men2:Dm,men3:Bk,men4:Uk,n1:tk,n2:ik,n3:ek,n4:Ak,n5:sk,n6:nk,n7:ak,n8:rk,nay0:dk,nay1:ok,ngay:ck,nhay:hk,nho:pk,nut:Zk,o0:mk,o1:kk,phao0:lk,phao1:xk,phong0:Ik,phong1:uk,phong2:Rk,phut:Mk,rau:$k,ren0:qk,ren1:Kk,ren2:gk,ren3:Ck,rung:Sk,soi:Jk,tho:Nk,thu0:jk,thu1:Gk,thu2:zk,tiu:fk,tuot:Ok,tuyet0:yk,tuyet1:bk,tuyet2:Wk,tuyet3:Ek,tuyet4:Xk,ua:_k,va0:Fk,va1:Vk,va2:Lk,vai:vk,vo:Tk,xeo:Hk};var wk=["gio","rung"],Qk=e=>/^n\d$/.test(e),{min:y$,max:b$,random:Pk,abs:W$}=Math,Yk=e=>{let B=atob(e.slice(e.indexOf(",")+1)),U=new Uint8Array(B.length);for(let t=0;t<B.length;t++)U[t]=B.charCodeAt(t);return U.buffer},Uo=class{constructor(B){this.d=B,this.b={},this.nhom={},this.cu={},this.n={},this.bai=null;for(let U in Aa){if(Qk(U))continue;let t=U.replace(/\d+$/,"");U!=="chuong2"&&(this.nhom[t]||=[]).push(U)}this.nhom.chuong2=["chuong2"],document.addEventListener("visibilitychange",()=>{this.c&&(document.hidden?this.c.suspend():this.c.resume())})}mo(){if(this.c){this.c.state==="suspended"&&!document.hidden&&this.c.resume();return}let B=this.c=new(window.AudioContext||window.webkitAudioContext);this.chinh=B.createDynamicsCompressor(),this.chinh.threshold.value=-12,this.chinh.ratio.value=4,this.chinh.connect(B.destination),this.hu=B.createGain(),this.hu.connect(this.chinh),this.am=B.createGain(),this.am.connect(this.chinh),this.loc=B.createBiquadFilter(),this.loc.type="lowpass",this.loc.frequency.value=18e3,this.loc.connect(this.am),this.dat();for(let U in Aa)Qk(U)||B.decodeAudioData(Yk(Aa[U])).then(t=>{let i=t.getChannelData(0),A=0;for(;!wk.includes(U)&&A<i.length&&W$(i[A])<.004;)A++;if(this.b[U]=[t,A/t.sampleRate],wk.includes(U)){let s=B.createBufferSource(),n=B.createGain();s.buffer=t,s.loop=!0,s.loopStart=.06,s.loopEnd=t.duration-.06,n.gain.value=0,s.connect(n),n.connect(this.hu),s.start(),this[U]=n,this[U+"S"]=s}}).catch(()=>{});this.muon&&this.nhac(this.muon,!0)}dat(){if(!this.c)return;let B=this.c.currentTime;this.hu.gain.setTargetAtTime(this.d.tieng?.9:0,B,.05),this.am.gain.setTargetAtTime(this.d.nhac?.42:0,B,.1)}phat(B,{to:U=1,cao:t=1,lech:i=.06,tre:A=0,x:s=0}={}){let n=this.nhom[B];if(!n)return;let a=n[Pk()*n.length|0];if(n.length>1&&a===this.cu[B]&&(a=n[(n.indexOf(a)+1)%n.length]),this.cu[B]=a,this.so&&this.so.push(["p",this.luc,a,U,t,s,A]),!this.c||!this.d.tieng)return;let r=this.b[a];if(!r)return;let d=this.c,o=d.createBufferSource(),c=d.createGain(),h=d.createStereoPanner?d.createStereoPanner():null;o.buffer=r[0],o.playbackRate.value=t*(1+(Pk()-.5)*2*i),c.gain.value=U,o.connect(c),h?(h.pan.value=b$(-.7,y$(.7,s)),c.connect(h),h.connect(this.hu)):c.connect(this.hu),o.start(d.currentTime+A,r[1]),this.dem=(this.dem||0)+1}nhac(B,U){if(this.muon===B&&!U||(this.muon=B,this.so&&this.so.push(["n",this.luc,B]),!this.c))return;let t=this.c,i=this.bai;if(i&&(i.g.gain.setTargetAtTime(0,t.currentTime,.9),setTimeout(()=>i.a.pause(),5e3),this.bai=null),!B)return;let A=this.n[B];if(!A){let s=new Audio(URL.createObjectURL(new Blob([Yk(Ht(Aa["n"+B]))],{type:"audio/mpeg"})));s.loop=B!==5;let n=t.createGain();n.gain.value=0,t.createMediaElementSource(s).connect(n),n.connect(this.loc),A=this.n[B]={a:s,g:n}}A.a.currentTime=0,A.a.play().catch(()=>{}),A.g.gain.cancelScheduledValues(t.currentTime),A.g.gain.setTargetAtTime(1,t.currentTime+.3,1.2),this.bai=A}nen(B,U,t=1,i=0){if(this.so&&this.so.push(["g",this.luc,B,U,t]),!this.gio||!this.rung)return;let A=this.c.currentTime;this.gio.gain.setTargetAtTime(B,A,.12),this.gioS.playbackRate.setTargetAtTime(t,A,.15),this.rung.gain.setTargetAtTime(U,A,.8),this.loc.frequency.setTargetAtTime(i?700:18e3,A,.2)}};var{sin:Dt,cos:xh,min:Ve,max:sa,PI:Ih,exp:bf}=Math,uh=e=>(e=Ve(1,sa(0,e)),e*e*(3-2*e)),Dk={1:{rang:[13,146,-46],lon:[1,.58,.9],bay:[20,66,34],nhin:161,mat:188,luot:166,cy:118,dem:"Khoan! Đếm đến ba đã...",bat:"Á!",loi1:"Ơ... hết đau rồi.",loi2:"Còn ba mươi mốt cái nữa, bác sĩ ơi."},2:{rang:[6,238,-78],lon:[.85,.85,.85],bay:[6,92,20],nhin:198,mat:200,luot:181,cy:176,dem:"Hắt... hắt...",bat:"HẮT XÌ!",loi1:"Mát quá... mát quá cháu ơi.",loi2:"Mai cháu sang, bà nấu cho nồi lẩu cay."}};Dk[3]={rang:[1,191,-40],lon:[.5,.5,.5],bay:[20,66,34],nhin:222,mat:249,luot:227,cy:179,dem:"Một... hai...",bat:"BA!",loi1:"Ơ, chả đau tí nào ạ!",loi2:"Ông ném lên mái nhà hộ cháu nhé!"};var E$=[[2.8,.35,.12],[.1,1.9,1.3],[2.6,1.4,.12],[2.2,.2,1.6],[.2,.8,2.8]],to=class{constructor(B){this.g=B,this.t=-1,this.lan={}}soi(B,U,t,i){if(!this.chi){let c=new rU,h=[];c.setAttribute("position",new oU(new Float32Array(41*6),3));for(let p=0;p<40;p++)h.push(p*2,p*2+1,p*2+2,p*2+2,p*2+1,p*2+3);c.setIndex(h),this.chi=new cB(c,new Wt({color:1874578,side:aU,toneMapped:!1,fog:!1,depthTest:!1,transparent:!0})),this.chi.renderOrder=20,this.chi.frustumCulled=!1,this.g.c.S.add(this.chi)}let s=this.chi.geometry.attributes.position.array,n=U.x-B.x,a=U.y-B.y,r=(U.x-t[0])/(t[2]-U.z)-(B.x-t[0])/(t[2]-B.z),d=(U.y-t[1])/(t[2]-U.z)-(B.y-t[1])/(t[2]-B.z),o=Math.hypot(r,d)||1;for(let c=0;c<=40;c++){let h=(c/40)**2.6,p=B.x+n*h,I=B.z+(U.z-B.z)*h,Z=Math.max(1,t[2]-I),k=B.y+a*h-Math.sin(c/40*Ih)*i*Z*.02,x=.002*Z,R=c*6;s[R]=p-d/o*x,s[R+1]=k+r/o*x,s[R+2]=s[R+5]=I,s[R+3]=p+d/o*x,s[R+4]=k-r/o*x}this.chi.geometry.attributes.position.needsUpdate=!0,this.chi.visible=!0}mot1(B){return this.lan[B]?!1:this.lan[B]=!0}bat(){this.t=0,this.lan={}}tat(){if(this.t<0)return;this.t=-1,this.chi&&(this.chi.visible=!1),this.g.c.troi.nui.forEach(A=>A[0].visible=!0);let{c:B,cu:U,rang:t,vat:i}=this.g;B.nui.manh.forEach(A=>A.visible=!0),B.nui.cay.forEach(A=>A.visible=!0),i.n2g&&(i.n2g.visible=!0),B.an=!1,U.goc.visible=!0,t.m.visible=t.ham.visible=!0,i.daMo=i.moXong=!1,i.chuong.forEach(A=>A.q.parent.visible=!0),B.cam.fov=40,B.cam.updateProjectionMatrix()}anNui(){let{c:B,vat:U}=this.g;B.an=!0,B.nui.manh.forEach(t=>t.visible=!1),B.nui.cay.forEach(t=>t.visible=!1),U.n2g&&(U.n2g.visible=!1),U.chuong.forEach(t=>t.q.parent.visible=!1),[...U.thu,...U.chim].forEach(t=>{t.g.visible=!1,t.r&&(t.r.visible=!1)}),U.rau.forEach(t=>t.m.visible=!1)}phao(B,U,t,i=1){let{hat:A,tieng:s}=this.g,n=E$[Math.random()*5|0],a=58;for(let r=0;r<a;r++){let d=Math.random()*6.28,o=Math.acos(Math.random()*2-1),c=(.82+Math.random()*.3)*13*i;A.mot1(B,U,t,Dt(o)*xh(d)*c,xh(o)*c,Dt(o)*Dt(d)*c,1.1+Math.random()*.8,(.3+Math.random()*.2)*i,n,1,{kieu:1,g:-5*i,can:1.9})}s.phat("phao",{to:.35+Math.random()*.25,x:sa(-.6,Ve(.6,B/30))})}cuGiat(B,U,t,i,A,s){let{c:n,cu:a}=this.g,r=i.dat.p,d=n.w/n.h,o=B>U?Ve(1,(B-U)/.16):0,c=Math.max(0,Dt(B*5.2))**3*.35*(1-o);a.goc.visible=!0,this.mot1("dat3")&&(a.dat0(),a.xoay=1);let h=r[0]-Ve(3,1.45*d+.1)+.25-o*.35*Ve(1,d),p=r[1]-1.95;t.x=h,t.y=p,t.vx=-(c*7+o*10),t.vy=0,t.nx=0,t.ny=0,t.dat=.09,t.te=0,t.huong=1,t.gioX=-20,t.r={tt:"nghi",moc:[],x:h,y:p,dx:1.25-c-o*1.15,dy:-.12+o*.8,gio:0,han:1},a.nem=.35,i.nhin=[.8,.45];let I=a.tayThe,Z=A.scale.x,k=new _(0,5.5*Z/.5*.5,7*Z).applyQuaternion(A.quaternion).add(A.position);this.soi(I,k,r,B>U+.1?.4:.7-c*2)}mot(B,U,t){let{c:i,cu:A,rang:s,vat:n,hat:a,tieng:r,gd:d}=this.g,o=n.dinh,c=this.t+=B,h=this.g.man,p=Dk[h.so],I=h.so===2,Z=h.so===3,[k,x]=h.dich;if(t.ketPhim=!0,t.an=!0,t.suong=.22,t.moXa=0,this.mot1("hud")&&d.lop("hud",!1),c<1.25){t.xa=.72,t.giuMat=!0,o.visible=!1,this.mot1("no")&&(r.phat("vo"),r.phat("nho"),a.lapLanh(k,x,.5,60),a.bui(k,x-.7,0,1,30,2,[1,.95,.85]),i.c.rung=1,r.nhac(0)),c>1&&this.mot1("toi")&&d.den(1,.18);return}this.mot1("rong")&&(this.anNui(),d.den(0,.3),A.goc.visible=!1,r.phat("ren",{cao:.8}),d.noi(p.dem,1.5),n.moXong=!0);let R={x:p.rang[0],y:p.rang[1],z:p.rang[2]},l=172*sa(1,1.05/(i.w/i.h))-28,K=Z?l-9:0;if(R.z-=K,t.vui=0,t.cy=p.cy,c<6.2){let g=c-1.25,G=2.1;if(t.mat=g<.3?.35:g<G?.55:1,t.nhinToi=g<G?[R.x*.5,Z?222:I?230:150]:[this.p?.x*.4||0,p.mat+((this.p?.y||p.mat)-p.mat)*.35],t.so=g>G,o.visible=!0,Z&&(n.chanRang.visible=g>=G,t.klz=-K,t.vui=.55),g<G){let b=uh(g/G),y=Dt(g*(12+g*9))*.16*b;o.scale.set(...p.lon),o.position.set(R.x,R.y+b*3.5+Math.abs(y)*6,R.z),o.rotation.set(.12,-.25,-.1+y),(g*7|0)!==this.k7&&(this.k7=g*7|0,r.phat("tiu",{to:.5+b*.4,cao:.6+b*.5})),i.c.rung=sa(i.c.rung,b*.75),this.p=o.position.clone(),this.v=null}else{if(!this.v){this.v=new _(...p.bay),I&&(r.phat("hatxi",{to:1.3}),r.phat("o",{to:.8,cao:1.3})),r.phat("bat"),r.phat("vo",{cao:1.2}),r.phat("dau",{to:1.2}),r.nhac(5),d.noi(p.bat,1.1),i.c.rung=1.5;for(let b=0;b<(I?190:70);b++){let y=Math.random()*6.28,W=10+Math.random()*46;a.mot1(R.x,R.y+12,R.z+6,xh(y)*W,I?30+Math.random()*62:Dt(y)*W+14,Math.random()*30,1+Math.random()*1.2,2+Math.random()*3.5,[4,3.3,1.9],1,{kieu:2,g:-20,can:1})}}Z&&this.v.lengthSq()&&!this.v3&&(this.v3=1,this.v.set(4,44,50)),this.v.y-=30*B,I&&Math.random()<B*5&&this.phao((Math.random()-.5)*130,250+Math.random()*40,-90-Math.random()*40,3.2),o.position.addScaledVector(this.v,B),o.rotation.z-=B*5,o.rotation.x+=B*2.4,this.p=o.position}let z=uh(g/4.9),f=sa(1,1.05/(i.w/i.h));t.dat={p:[Dt(.3)*40-14+z*8,p.nhin-3+z*5,172*f-(Z?0:z*14)-28],n:[2,p.nhin+(g>G?Ve(8,(g-G)*6):0),-60]},Z&&(t.dat.p[2]-=K,t.dat.n[2]-=K,t.dat.n[1]-=i.w/i.h<1?0:3,i.w/i.h<1&&i.troi.nui.forEach(b=>b[0].visible=!1),this.cuGiat(g,G,U,t,o,B)),c>5.95&&this.mot1("toi2")&&d.den(1,.2);return}let M=c-6.2;this.mot1("luot")&&(Z&&(n.chanRang.visible=!0),d.den(0,.45),A.goc.visible=!0,A.dat0(),A.xoay=1,U.huong=1,A.nem=0,this.v3=0,this.chi&&(this.chi.visible=!1),i.troi.nui.forEach(g=>g[0].visible=!0)),t.klz=-44;let m=-13,u=p.luot+Dt(M*1.5)*.35+(1-uh(M/1.6))*-7,q=0;U.x=m,U.y=u,U.vx=U.vy=0,U.dat=.09,U.te=0,U.nx=0,U.ny=1,U.huong=1,U.gioX=-75-Dt(M*7)*12,U.t=M,U.r={tt:"nghi",moc:[],x:m,y:u,dx:1,dy:0,gio:0,han:1};let $=Dt(M*1.5+.6)*.07;if(o.visible=!0,o.scale.setScalar(I||Z?.12:.088),I||Z?(o.rotation.set(.12,0,-Ih/2+$,"ZXY"),o.position.set(m-2.55,u-1.58-$*2.5,.1)):(o.rotation.set(.55,0,Ih/2+$,"ZXY"),o.position.set(m+2.5,u-1.14+$*2.5,.1)),t.mat=.98,t.vui=M>.9?1:0,t.nhinToi=[m*.45,p.luot+34],t.nhin=[.9,.12],t.cy=p.cy+10,I&&Math.random()<B*2.6){let g=Math.random()<.45?-1:1;this.phao(m+4+g*(17+Math.random()*13),u+7+Math.random()*13,-40,1.7)}Z&&Math.random()<B*26&&a.mot1(m-22+Math.random()*50,u+13,-14+Math.random()*12,-1,-3-Math.random()*2,0,5,.35+Math.random()*.25,[[2,.3,.6],[2,1.5,.2],[.2,1.2,1.9],[.4,1.6,.4]][Math.random()*4|0],1,{kieu:3,can:0}),Math.random()<B*34&&a.mot1(m-(I?2.35:2.4)-Math.random()*(I?.6:1.5),u-(I?1.7:1.1)+(Math.random()-.5)*1.6,Math.random()*.8,-9-Math.random()*5,Math.random()-.5,0,1.1,I?.3+Math.random()*.5:.18+Math.random()*.25,I?[4,1.1,.15]:[3,2.4,1.3],1,{kieu:2,can:.3}),I&&Math.random()<B*40&&a.mot1(m-2.6,u-1.7+(Math.random()-.5)*.9,Math.random()*.6,-7-Math.random()*4,Math.random()-.4,0,.55,.9,[2.4,.7,.1],.55,{no:1.2,can:.4}),M>1.1&&this.mot1("l1")&&(d.noi(p.loi1,2.4),r.phat("ua",{cao:.42,to:1.1})),M>4.2&&this.mot1("l2")&&(d.noi(p.loi2,3.6),r.phat("thu",{cao:.4})),M>8.2&&this.mot1("xong")&&this.g.xongKet();let C=i.w/i.h<1,J=M*.05,N=I&&!C?1.9:0;Z&&C?(t.klz=-190,t.kly=13,t.cy=p.cy-36,t.dat={p:[m+1.7+Dt(J)*.4,u+1.6,34],n:[m+2.2,u-3.6,-4]}):Z?(t.klz=-140,t.kly=12,t.cy=p.cy-40,t.dat={p:[m+3.1+Dt(J)*.5,u+1.5,13.4+Ve(1.6,M*.25)],n:[m+4.9,u+.6,-4]}):I&&C?t.dat={p:[m+.6+Dt(J)*.5,u+.6,25],n:[m+2.2,u-2.6,-4]}:t.dat={p:[m+(C?2.5:4.3-N)+Dt(J)*.8,u+1.6,C?21:10.5+Ve(2.5,M*.3)],n:[m+(C?2.5:4.6-N),u+(C?0:I?.9:1.7),-4]}}};var ct=2n**256n-2n**32n-977n,Gs=0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,X$=[0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,1n],Yi=(e,B=ct)=>(e%B+B)%B,_$=(e,B,U)=>{let t=1n;for(e=Yi(e,U);B;B>>=1n)B&1n&&(t=t*e%U),e=e*e%U;return t},B8=([e,B,U])=>{if(!B||!U)return[0n,1n,0n];let t=4n*e*B*B%ct,i=3n*e*e%ct,A=Yi(i*i-2n*t);return[A,Yi(i*(t-A)-8n*B**4n),2n*B*U%ct]},F$=(e,B)=>{if(!e[2])return B;if(!B[2])return e;let U=e[2]*e[2]%ct,t=B[2]*B[2]%ct,i=e[0]*t%ct,A=B[0]*U%ct,s=e[1]*t*B[2]%ct,n=B[1]*U*e[2]%ct;if(i===A)return s===n?B8(e):[0n,1n,0n];let a=Yi(A-i),r=Yi(n-s),d=a*a%ct,o=a*d%ct,c=i*d%ct,h=Yi(r*r-o-2n*c);return[h,Yi(r*(c-h)-s*o),a*e[2]*B[2]%ct]},Mh=async e=>{let B=[0n,1n,0n],U=X$,t=0;for(;e;e>>=1n)e&1n&&(B=F$(B,U)),U=B8(U),++t%8===0&&!globalThis.document?.hidden&&await new Promise(s=>setTimeout(s));let i=_$(B[2],ct-2n,ct),A=i*i%ct;return[B[0]*A%ct,B[1]*A*i%ct]},qh=e=>[...e].map(B=>B.toString(16).padStart(2,"0")).join(""),zs=e=>e.toString(16).padStart(64,"0"),io=e=>Uint8Array.from(e.match(/../g),B=>parseInt(B,16)),eo=e=>BigInt("0x"+qh(e)),$h=async(...e)=>{let B=new Uint8Array(e.reduce((t,i)=>t+i.length,0)),U=0;for(let t of e)B.set(t,U),U+=t.length;return new Uint8Array(await crypto.subtle.digest("SHA-256",B))},Rh=async(e,...B)=>{let U=await $h(new TextEncoder().encode(e));return $h(U,U,...B)},U8=()=>{for(;;){let e=crypto.getRandomValues(new Uint8Array(32)),B=eo(e);if(B>0n&&B<Gs)return qh(e)}},Ao=async e=>zs((await Mh(BigInt("0x"+e)))[0]);async function V$(e,B,U=crypto.getRandomValues(new Uint8Array(32))){let t=BigInt("0x"+e),i=await Mh(t),A=i[1]&1n?Gs-t:t,s=io(zs(i[0])),n=io(B),a=io(zs(A^eo(await Rh("BIP0340/aux",U)))),r=Yi(eo(await Rh("BIP0340/nonce",a,s,n)),Gs),d=await Mh(r),o=d[1]&1n?Gs-r:r,c=io(zs(d[0])),h=Yi(eo(await Rh("BIP0340/challenge",c,s,n)),Gs);return zs(d[0])+zs(Yi(o+h*A,Gs))}async function t8(e,B,U,t,i){let A={pubkey:i||await Ao(e),created_at:t,kind:30078,tags:[["d",B],["t",B]],content:JSON.stringify(U)};return A.id=qh(await $h(new TextEncoder().encode(JSON.stringify([0,A.pubkey,A.created_at,A.kind,A.tags,A.content])))),A.sig=await V$(e,A.id),A}var i8=(e,B,U=9e3)=>new Promise(t=>{let i,A=n=>{clearTimeout(s);try{i.close()}catch{}t(n)},s=setTimeout(()=>A(!1),U);try{i=new WebSocket(e)}catch{return A(!1)}i.onopen=()=>i.send(JSON.stringify(["EVENT",B])),i.onerror=i.onclose=()=>A(!1),i.onmessage=n=>{try{let a=JSON.parse(n.data);a[0]==="OK"&&a[1]===B.id&&A(a[2]===!0||/duplicate|newer/i.test(a[3]||""))}catch{}}}),e8=(e,B,U=9e3)=>new Promise(t=>{let i=new Map,A,s=!1,n=0,a=0,r=0,d=()=>{clearTimeout(o);try{A.close()}catch{}t(s?[...i.values()]:null)},o=setTimeout(d,U);try{A=new WebSocket(e)}catch{return d()}let c=()=>{a=0;let h={kinds:[30078],"#t":[B],limit:500};n&&(h.until=n),A.send(JSON.stringify(["REQ","b"+r,h]))};A.onopen=c,A.onerror=A.onclose=d,A.onmessage=h=>{try{let p=JSON.parse(h.data);p[0]==="EVENT"&&p[2].kind===30078?(a++,i.set(p[2].id,p[2]),n=n?Math.min(n,p[2].created_at):p[2].created_at):p[0]==="EOSE"?(s=!0,A.send(JSON.stringify(["CLOSE","b"+r])),a>=100&&r<12?(r++,n--,c()):d()):p[0]==="CLOSED"&&d()}catch{}}});var L$={may:["wss://nos.lol","wss://relay.primal.net","wss://relay.snort.social","wss://nostr.mom","wss://offchain.pub"],nhan:"bang-f8d3ed4d66baa093"},gh={1:2047,2:2223,3:2666},no={1:["cao","gio","gioDinh"],2:["cao2","gio2","gioDinh2"],3:["cao3","gio3","gioDinh3"]},so=(e,B)=>typeof e=="number"&&e>0?Math.min(Math.round(e),B):0,s8=e=>(typeof e=="string"?e.slice(0,200):"").replace(/[<>\p{C}]/gu,"").replace(/\s+/g," ").trim().replace(/^[=+@'-]+/,"").trim().slice(0,16).trim();function A8(e,B=new Map){for(let U of e)try{let t=JSON.parse(U.content);if(typeof U.pubkey!="string"||typeof U.created_at!="number")continue;let i=s8(t?.ten);if(!i)continue;let A=B.get(U.pubkey)||{k:U.pubkey,ten:i,cao:0,gio:0,cao2:0,gio2:0,cao3:0,gio3:0,luc:0,vao:0,nga:0};U.created_at>=A.luc&&(A.ten=i,A.luc=U.created_at);for(let s of[1,2,3]){let[n,a]=no[s],r=so(t[a],36e4),d=r>=90;d&&(A[a]=A[a]?Math.min(A[a],r):r),A[n]=Math.max(A[n],d?gh[s]:so(t[n],gh[s]-1))}A.vao=Math.max(A.vao,so(t.vao,99999)),A.nga=Math.max(A.nga,so(t.nga,99999)),B.set(U.pubkey,A)}catch{}return B}function Kh(e,B,U=[],t=1){let[i,A]=no[t],s=[...e.values()].map(r=>({k:r.k,ten:r.ten,luc:r.luc,cao:r[i],gio:r[A]})).filter(r=>r.cao>0&&!U.some(d=>d===r.ten||d.length>=8&&r.k.startsWith(d))).sort((r,d)=>(r.gio||1e9)-(d.gio||1e9)||d.cao-r.cao||r.luc-d.luc),n=(r,d)=>({hang:d+1,ten:r.ten,cao:r.cao,gio:r.gio,toi:r.k===B}),a=s.findIndex(r=>r.k===B);return{ok:!0,top:s.slice(0,20).map(n),toi:a>=0?n(s[a],a):null,tong:s.length,dinh:s.filter(r=>r.gio).length}}var ao=class{constructor(B,U){this.d=B,this.ghi=U,this.noi="__NOI"in self?self.__NOI:/github\.io$|cannui/.test(location.hostname)?L$:"",this.bat=!!this.noi,this.M=new Map,this.an=[],this.bangs={},this.xem=1,this.loi=!1,this.tGui=0,this.khi=()=>{},this.bat&&(B.id||(B.id=[...crypto.getRandomValues(new Uint8Array(12))].map(t=>t.toString(16).padStart(2,"0")).join("")),B.cao||=0,B.caoGui??=-1,this.noi.may&&(B.rieng||=U8(),/^http/.test(location.protocol)&&fetch("an.txt").then(t=>t.ok?t.text():"").then(t=>{this.an=t.split(`
`).map(i=>i.trim()).filter(Boolean)}).catch(()=>{})),U(B),this.lay(),addEventListener("online",()=>this.lay()))}get bang(){return this.bangs[this.xem]||null}get coTen(){return!this.bat||!!this.d.ten}datTen(B){return B=s8(B),B?(this.d.ten=B,this.ghi(this.d),!0):!1}nhan(...B){if(!B[0]||!B[0].ok)throw 0;for(let U of[1,2,3])this.bangs[U]=B[U-1]||this.bangs[U]||{ok:!0,top:[],toi:null,tong:0,dinh:0};this.loi=!1,this.khi()}get no(){let B=this.d;return B.cao>B.caoGui||(B.gioDinh||0)!==(B.gioGui||0)||(B.cao2||0)>(B.cao2Gui||0)||(B.gioDinh2||0)!==(B.gio2Gui||0)||(B.cao3||0)>(B.cao3Gui||0)||(B.gioDinh3||0)!==(B.gio3Gui||0)}async layChung(){let B=this.d.chung||=await Ao(this.d.rieng),U=0,t=!1;if(await Promise.all(this.noi.may.map(async i=>{let A=await e8(i,this.noi.nhan);A&&(U++,t||=A.some(s=>s.pubkey===B),A8(A,this.M),this.veHai(B))})),!U)throw 0;this.d.ten&&(!t||this.no)&&this.gui()}async guiChung(B,U,t,i,A,s,n){let a=this.d,r=a.chung||=await Ao(a.rieng);B.vao&&(a.vaoLan=(a.vaoLan||0)+1);let d=a.lucGui=Math.max(Math.floor(Date.now()/1e3),(a.lucGui||0)+1),o=await t8(a.rieng,this.noi.nhan,{ten:a.ten,cao:U,gio:t,...i?{cao2:i,gio2:A}:{},...s?{cao3:s,gio3:n}:{},nga:a.leo?.nga||0,vao:a.vaoLan||0},d,r);if(!(await Promise.all(this.noi.may.map(h=>i8(h,o)))).some(Boolean))throw 0;A8([o],this.M),this.veHai(r)}veHai(B){this.nhan(Kh(this.M,B,this.an),Kh(this.M,B,this.an,2),Kh(this.M,B,this.an,3))}async lay(){if(this.bat){if(this.noi.may){if(this.dangLay)return;this.dangLay=!0;try{await this.layChung()}catch{this.loi=!0,this.khi()}this.dangLay=!1;return}try{this.nhan(await(await fetch(this.noi+"?id="+this.d.id,{signal:AbortSignal.timeout(12e3)})).json()),this.no&&this.gui()}catch{this.loi=!0,this.khi()}}}async gui(B={}){if(!this.bat||!this.d.ten)return;if(this.dang){this.cho={...this.cho,...B};return}this.dang=!0;let U=this.d.cao,t=this.d.gioDinh||0,i=this.d.cao2||0,A=this.d.gioDinh2||0,s=this.d.cao3||0,n=this.d.gioDinh3||0;this.tGui=performance.now();try{this.noi.may?await this.guiChung(B,U,t,i,A,s,n):this.nhan(await(await fetch(this.noi,{method:"POST",body:JSON.stringify({id:this.d.id,ten:this.d.ten,cao:U,gio:t,nga:this.d.leo?.nga||0,...B}),signal:AbortSignal.timeout(15e3),keepalive:!0})).json()),this.d.caoGui=U,this.d.gioGui=t,this.d.cao2Gui=i,this.d.gio2Gui=A,this.d.cao3Gui=s,this.d.gio3Gui=n,this.ghi(this.d)}catch{this.loi=!0,this.khi()}if(this.dang=!1,this.cho){let a=this.cho;this.cho=null,this.gui(a)}}leo(B,U=1){let[t,,i]=no[U],A=this.d,s=A[t]||0;if(!this.bat||B<=s||(A[t]=Math.min(gh[U]-1,Math.floor(B)),A[t]<=s)||(performance.now()-this.tGui>6e4&&A[t]-(A[t+"Gui"]||0)>=20&&this.gui(),A[i]))return null;let n=(this.bangs[U]?.top||[]).filter(a=>!a.toi&&!a.gio&&a.cao>s&&a.cao<=A[t]);return n.length?n[0].ten:null}luu(){this.bat&&this.no&&this.gui()}xong(B,U=1){if(!this.bat||B<90)return;let t=no[U][2];this.d[t]=Math.min(this.d[t]||1e9,Math.round(B)),this.gui()}};var{hypot:ui,min:qt,max:ue,abs:fs,sin:n8,random:Bi,PI:v$}=Math,a8={quay:[["bang",.55,1.3]],may:[["bop",.5,.7]],den:[["rau",.6,1.2]],ray:[["keng",.5,1.7],["hoet",.2,1.2]]},r8={tho:{cao:1.4},ca:{cao:.72,them:"nho",to:.35,cao2:.8},ma:{cao:.9,them:"bop",to:.4,cao2:.6},cot:{cao:1.15,them:"lo",to:.35,cao2:1.5},vang:{cao:.95,them:"keng",to:.3,cao2:1.4}},T$=(e,B)=>e/B<1?[.35,-1.55,.62]:[-2.15*(e/B)/1.78,.55,.46];(async()=>{let e=performance.now(),B=sm(10),U=document.getElementById("c"),t=location.hash.includes("chup"),i=()=>!!(B.mo2||B.cao>=ko||B.leo?.chuong>=8||B.xongLan>0),A=()=>!!(B.mo3||B.cao2>=lo||B.xongLan2>0),s=X=>X===1||X===2&&i()||X===3&&A(),n=ii(s(B.nui)?B.nui:1);if(n.so>1)try{await xo(n.so)}catch{n=ii(1)}let a=la(n),r="tai",d="",o=!1,c=()=>ea[n.so],h=await bd.tao(n,U),p=new Sd(h.S),I=new Xd(h.S,p),Z=new Qd(p),k=new wd(h.S),x=new Uo(B),R=new Pd(U),l=new Bo(document.getElementById("ui"),qB),K={c:h,cu:p,rang:I,phu:Z,hat:k,tieng:x,gd:l,xongKet:rB},M=K.vat=new Ua(h.goc,n);K.man=k.man=n;let m=X=>{I.doi(X),Z.doi(X)};m(B.ham),k.keu=(X,IB)=>x.phat(X,{to:.8,x:(IB-h.c.x)/14});let u=new to(K),q=new ao(B,oi);if(K.bx=l.bx=q,q.khi=()=>l.veBang(),q.bat&&!B.cao){B.cao=B.xongLan?2046:B.leo?.chuong>=0?Math.floor(n.chuong[B.leo.chuong].y*10):0;let X=Object.values(B.kyLuc);X.length&&(B.gioDinh=Math.round(qt(...X)))}let $=matchMedia("(pointer:coarse)").matches,C=$?[[1,4,2048,.85],[.85,4,1024,.7],[.72,4,1024,.5],[.6,2,1024,.35],[.48,0,1024,.35]]:[[1,4,2048,1],[.85,4,2048,1],[.74,2,1024,.8],[.62,0,1024,.6],[.5,0,1024,.35]],J=(()=>{try{let X=h.r.getContext(),IB=X.getExtension("WEBGL_debug_renderer_info");return IB?X.getParameter(IB.UNMASKED_RENDERER_WEBGL):""}catch{return""}})(),N=0,g=!1,G=$?1:/Mali|Adreno|PowerVR|SwiftShader|Basic Render|Intel(?!.*Arc)/i.test(J)?3:0,z=0,f=0,b=0,y=!1,W=()=>{let X=innerWidth,IB=innerHeight,jB=qt(devicePixelRatio||1,$?3:2,Math.sqrt(($?26e5:23e5)/(X*IB))),tU=C[G];h.hk.msaa!==tU[1]&&(h.hk.msaa=tU[1]),h.den.shadow.mapSize.x!==tU[2]&&h.datBong(tU[2]),h.net=tU[3],h.co(X,IB,jB*tU[0]),h.hk.net($)};W(),addEventListener("resize",W),addEventListener("orientationchange",()=>setTimeout(W,200));let v=X=>{if(y||X>250||document.hidden||(z++,z<=0)||(f+=X,z<(G?70:90)&&!($&&z>=25&&f/z>32)))return;let IB=f/z;if(z=f=0,IB<=20.5){b=0,N=IB<17.6?N+1:0,$&&G&&!g&&N>2&&(G--,N=0,W(),z=-15);return}g=!0,b||=IB,G<C.length-1?(G=qt(C.length-1,G+(IB>32?2:1)),W(),z=-15):(y=!0,IB>b*.9&&(G=1,W()))},BB=new h.cam.position.constructor,aB=(X,IB)=>{BB.set(X/innerWidth*2-1,1-IB/innerHeight*2,.5).unproject(h.cam).sub(h.cam.position);let jB=-h.cam.position.z/BB.z;return[h.cam.position.x+BB.x*jB,h.cam.position.y+BB.y*jB]};h.dongBo.push((X,IB,jB)=>{for(let tU=0;tU<6;tU++){let SU=X.dau[tU],S=ZU.uDau.value[tU];SU?S.set(SU.x,SU.y,SU.v,0):S.z=0}jB.camX=h.c.x,jB.camY=jB.ketPhim?1e4:h.c.y,jB.cy=h.troi.u.cy.value,p.mot(X,IB,jB),Z.mot(X,IB),I.mot(X,IB,jB),M.mot(X,IB,jB,k),k.mot(X,IB,jB,h.cam,h.troi.t.chang)});let w=Object.create(a),Y=Object.create(a.r),eB=a.x,pB=a.y,dB=0,uB=0,VB=0,RB=0,FB=1,gB={can:!1,ax:1,ay:.5,x:0,tha:!1},E=0,UB=0,P=-1,ZB=-9,hB=-9,EB=0,OB=0,LB=0,PB=3,eU=0,L=0,mU=0,AU=0,IU=!0,MB={},CU=[],vB=(X,IB)=>CU.push([X,IB]),UU=()=>{w=Object.create(a),Y=Object.create(a.r),eB=a.x,pB=a.y,p.dat0(),k.rong?.()};function O(X){u.tat(),d="";let IB=c().leo;(X||!B[IB])&&(B[IB]={chuong:-1,chua:[],nga:0,gio:0,ham:B.ham}),B.nui=n.so,n.so>1&&(B["tham"+n.so]=1),oi(B);let jB=B[IB];n.ham=Mi[jB.ham]?jB.ham:"nhua",a=la(n,jB),jB.chuong<0&&(a.x=n.dau[0],a.y=n.dau[1]),m(n.ham),UU(),l.vao(),l.lop("hud",!0),l._r=void 0,l.soRang(a.chua.length),r="choi",R.tat=!1,R.nhaHet(),a.giu=!0,P=-1,ZB=E,jB.chuong>=0&&(h.c.x=a.x,h.c.y=a.y,l.den(1,0),vB(.06,()=>l.den(0,.6)))}function j(){u.tat(),l.lop("dung",!1),l.lop("ket",!1),l.lop("hoi",!1),a=la(n),UU(),a.x=n.dau[0],a.y=n.dau[1],r="mo",R.tat=!0,h.c.x=a.x-3,h.c.y=a.y+2,d="",l.lop("chon",!1),l.mo(B,{so:n.so,leo:B[c().leo],mo:{2:i(),3:A()}}),l.hang=[],l.nhac(""),x.nhac(n.nhac[0]),l.den(0,.8),I.loai!==(B[c().leo]?.ham||B.ham)&&m(B[c().leo]?.ham||B.ham)}let D=X=>{d=X,X==="doi"&&(B.ham=B[c().leo].ham),I.loai!==B.ham&&m(B.ham),l.lop("hoi",!1),l.lop("mo",!1),l.chon(B.ham,B[c().ky],X==="doi"?"Leo tiếp":"Leo thôi"),l.camTay=R.kieu==="cam",l.lop("chon",!0)};async function kB(X,IB){if(!o){if(X!==n.so){o=!0;let jB="Đang sang "+ii(X).ten;l.den(1,.25,jB),await new Promise(tU=>setTimeout(tU,330));try{X>1&&await xo(X,S=>o&&M&&l.den(1,0,jB+" "+S+"%")),await new Promise(S=>setTimeout(S,30));let tU=ii(X);u.tat(),M=null,await h.doiNui(tU);let SU=new Ua(h.goc,tU);await h.nap(),n=K.man=k.man=tU,K.vat=M=SU,B.nui=X,oi(B)}catch(tU){if(console.warn(tU),o=!1,!M)return location.reload();j(),l.chuong("Mạng yếu, thử lại nhé");return}z=-30,o=!1}j(),IB?.()}}function rB(){let X=n.ham,IB=c(),jB=B[IB.ky],tU=!jB[X]||a.gio<jB[X];tU&&!B[IB.leo]?.doi&&(jB[X]=a.gio),B[IB.xong]++,n.so<3&&(B["mo"+(n.so+1)]=1),q.xong(a.gio,n.so),B[IB.leo]=null,oi(B),l.ket(a,n,tU)}let CB=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),fB=!1;function AB(X){let IB=document.documentElement;try{X&&!CB()?(IB.requestFullscreen||IB.webkitRequestFullscreen)?.call(IB,{navigationUI:"hide"})?.catch?.(()=>{}):!X&&CB()&&(fB=!0,(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch?.(()=>{}))}catch{}}let nB=()=>{let X=CB();document.getElementById("b-kin").classList.toggle("dang",X),!X&&!fB&&r==="choi"&&qB("dung"),fB=!1};document.fullscreenEnabled||document.webkitFullscreenEnabled?(document.addEventListener("fullscreenchange",nB),document.addEventListener("webkitfullscreenchange",nB)):document.getElementById("b-kin").remove();function qB(X){let IB=l.bangMo;if(X==="ro"){x.phat("nut",{to:.25,cao:1.5});return}if(x.mo(),x.phat("nut"),!o){if(X==="dung"&&l.bangMo)l.bang(!1);else if(X==="dung"&&d)qB("dongchon");else if(/^bang-\d$/.test(X))q.xem=+X[5],l.bang(!0);else if(X==="bang")q.xem=n.so,q.lay(),l.bang(!0);else if(X==="dongbang")l.bang(!1);else if(X==="doiten")l.doiTen();else if(X==="luuten")l.layTen()&&(q.gui(),l.bang(!0));else if(X==="choi"||X==="tiep"){if(!l.layTen())return;X==="choi"&&((B.biet.hat||0)>1||n.so>1)?D("moi"):V(!1)}else if(X==="leo"){if(d==="doi"){let jB=B[c().leo];jB.ham!==B.ham&&(jB.ham=B.ham,jB.doi=1)}V(d!=="doi")}else if(X==="dongchon")j();else if(X==="doirang")sB(),j(),D("doi");else if(X==="laiket")j(),D("moi");else if(X==="sang")kB(n.so+1,()=>D("moi"));else if(/^nui-\d$/.test(X)&&s(+X[4]))kB(+X[4]);else if(X==="kin")B.kin=CB()?0:1,AB(B.kin),oi(B);else if(X==="moi")l.hoi("Bỏ lượt đang leo, leo lại từ chân núi?",[["thoi","Thôi","chinh"],["moi2","Leo lại"]]);else if(X==="moi2"){if(l.lop("hoi",!1),!l.layTen())return;D("moi")}else X==="thoi"&&l.lop("hoi",!1);X==="dung"&&IB||(X==="dung"&&r==="choi"?(r="dung",R.tat=!0,R.nhaHet(),sB(),q.luu(),l.dung(B),l.camTay=R.kieu==="cam",l.lop("dung",!0)):(X==="tiep2"||X==="dung")&&r==="dung"?(r="choi",R.tat=!1,a.giu=!0,l.lop("dung",!1)):X==="ve"?j():X==="di"?(B.anDi=B.anDi?0:1,R.an(B.anDi),oi(B),l.dung(B)):["tieng","nhac","rung"].includes(X)?(B[X]=B[X]?0:1,x.dat(),oi(B),l.dung(B)):X.startsWith("ham-")&&(B.ham=X.slice(4),oi(B),l.chon(B.ham,B[c().ky]),I.loai!==B.ham&&(m(B.ham),x.phat("can",{cao:(r8[B.ham]?.cao||1)*1.05}),k.lapLanh(a.x+.5,a.y+.4,.6,22))))}}let V=X=>{q.gui({vao:1}),B.kin!==0&&AB(!0),O(X)},sB=()=>{let X=B[c().leo];X&&!a.xong&&r!=="mo"&&(Object.assign(X,{chuong:a.chuong,chua:[...a.chua],nga:a.nga,gio:a.gio}),oi(B))},iB=X=>{B.biet[X]=(B.biet[X]||0)+1},KB=X=>(X-h.c.x)/14,xB=X=>{B.rung&&(h.c.rung=ue(h.c.rung,X))},NB=(X,IB)=>{if(R.kieu==="cham"&&B.rung&&navigator.vibrate)try{navigator.vibrate(IB)}catch{}},QB=(X,IB)=>X===NU?[[.16,.17,.22],2764088]:X===At?[[.75,.9,1.05],11066608]:X===QU?[[.95,.92,.85],15788244]:X===jU?n.so===3?[[1,.6,.15],16230430]:[[.4,.2,.08],4858896]:X===Vt?[[.95,.4,.35],13650490]:n.so===3?IB<63?[[.95,.62,.62],12087342]:IB<124?[[.86,.78,.95],10517176]:IB<184?[[.45,.32,.28],4860446]:[[1,.66,.66],15764106]:n.so===2?IB<52?[[.95,.86,.7],14204821]:IB<106?[[.5,.38,.85],6965416]:IB<169?[[.62,.26,.14],8007704]:[[.6,.55,.56],8022632]:IB>98&&IB<152?[[.95,1,1.1],14674677]:[[.72,.56,.4],10118710];function kU(){for(let X of a.sk){let IB=QB(X.m??oB,a.y);switch(X.k){case"phong":x.phat("phong",{to:.7}),p.nem=1;break;case"can":R.kieu==="cham"&&B.anDi===null&&++bB>=14&&(B.anDi=1,R.an(1),oi(B),KU="Nút đi ẩn rồi, bật lại trong Tạm dừng",FU=4.5);{let jB=r8[n.ham];x.phat("can",{x:KB(X.x),to:.95,cao:jB?.cao||1}),jB?.them&&x.phat(jB.them,{to:jB.to,cao:jB.cao2||1})}if(X.m===NU&&(k.lua(X.x,X.y,X.nx,X.ny,10),xB(.2)),X.vat==="bong"&&(iB("bong"),x.phat(n.so===3?"xeo":"soi",{to:n.so===3?.25:.6,cao:1.6})),a8[X.vat]){iB(X.vat);for(let[jB,tU,SU]of a8[X.vat])x.phat(jB,{to:tU,cao:SU,x:KB(X.x)})}X.vat==="rau"?x.phat("rau"):X.vat||(k.bui(X.x,X.y,X.nx,X.ny,7,.6,IB[0]),k.manh(X.x,X.y,X.nx,X.ny,5,.6,IB[1]),X.m===At&&x.phat("bang",{to:.6})),RB=.035,MB.can1||iB("can"),X.vat==="cuoi"&&(l.noi(n.loiNho,2.4),x.phat("ren",{cao:1.2}));break;case"keng":(qA[1]=(qA[1]||0)+1)<5&&(KU=X.m===QU?n.so===3?"Men răng trơn lắm, cắn chỗ dính kẹo ấy":"Men răng trơn lắm, tìm chỗ sâu mà cắn":"Đá đen cứng quá, cắn không nổi",FU=1.8),x.phat("keng",{x:KB(X.x),to:.8}),k.lua(X.x,X.y,X.nx,X.ny),xB(.18);break;case"hut":(qA[0]=(qA[0]||0)+1)<6&&(KU="Xa quá, răng không tới",FU=1.6),x.phat("keng",{to:.2,cao:1.7});break;case"nay":{M.n2?.nay(X.x,X.y,X.v),x.phat("nay",{to:.75,cao:.8+X.v/40}),k.lapLanh(X.x,X.y,.4,16,[.8,2.4,2.6]),iB(X.thach?"thach":"nam"),X.v>16&&p.lonNhao(-(a.vx>=0?1:-1)*7),!X.thach&&(MB.nam=(MB.nam||0)+1)===5&&l.noi("Đã bảo nhột mà!",1.8);break}case"nhay":x.phat("nhay",{to:.7}),k.bui(a.x,a.y-.5,0,-1,7,.7,[1,.96,.9]);break;case"bong":x.phat("xeo",{to:.9}),x.phat("cu",{to:1,cao:1.35}),x.phat("hoet",{to:.35,cao:1.3}),xB(.6),NB(1,60),k.lua(X.x,X.y,0,1,26),p.lonNhao((a.vx>=0?-1:1)*12),iB("lua"),Bi()<.4&&l.noi(Bi()<.5?"Nóng không cháu?":"Mông ai khét thế?",1.8);break;case"nha":x.phat("lo",{to:.16,cao:1.6}),a.dat<=0&&ui(a.vx,a.vy)>9&&(p.lonNhao(-(a.vx>=0?1:-1)*6.5),x.phat("vai",{to:.5}));break;case"hat":{x.phat("dau",{to:1}),x.phat("lo",{to:.55}),Bi()<.6&&x.phat("cu",{to:.55,tre:.12}),xB(X.m===Vt?1.05:.85),X.m===Vt&&n.so===2&&iB("not"),NB(1,40),RB=.075,k.bui(X.x,X.y,X.dx,X.dy,20,1.5,IB[0]),k.manh(X.x,X.y,X.dx,X.dy,14,1.2,IB[1]),p.lonNhao((X.dx>=0?-1:1)*9.5),iB("hat"),hB=E,(AU<1||Bi()<.22&&l.hang.length===0)&&(l.noi(n.loiHat[AU%n.loiHat.length],1.6),AU++);break}case"tuot":x.phat("tuot"),k.bui(X.x,X.y,0,1,8,.7,[.8,.95,1.1]);break;case"va":X.v>6&&(x.phat("va",{to:qt(1,X.v/16),x:KB(X.x)}),k.bui(X.x,X.y,X.nx,X.ny,qt(16,X.v|0),qt(1.4,X.v/13),QB(oB,a.y)[0]),X.v>11&&xB(qt(.55,X.v/34)));break;case"dap":x.phat("dap"),x.phat("cu",{to:.8,cao:.9}),xB(.8),NB(1,60),k.manh(a.x,a.y-.5,0,1,10,.8,QB(oB,a.y)[1]),RB=.06;break;case"het":if(X.loai==="thu"){x.phat("bat"),x.phat("thu",{tre:.2}),k.lapLanh(X.x,X.y,.9,34),xB(.5),RB=.09,iB("nho");let jB=M.thu.find(tU=>tU.v.id===X.id);jB&&(jB.vui=2.2),l.soRang(a.chua.length),l.chuong("Chỉ dài thêm "+Math.round(iU.themTam*10)+" m!"),sB()}else X.loai==="rau"?(x.phat("nho"),x.phat("dau",{to:.6,cao:1.3})):X.loai==="ray"&&(x.phat("nhay",{to:.9}),x.phat("hoet",{to:.3,cao:1.5}),p.lonNhao(-(a.vx>=0?1:-1)*8));break;case"chuong":{let jB=M.chuong[X.i];jB.v=9*(a.vx>=0?1:-1)+2,x.phat("chuong",{to:1,lech:0}),x.phat("chuong2",{to:.4,tre:.42,lech:0}),k.lapLanh(n.chuong[X.i].x,n.chuong[X.i].y+1.4,-.3,26),l.chuong(n.chuong[X.i].ten);{let tU=n.loi[X.i];tU&&vB(1.5,()=>r==="choi"&&u.t<0&&l.noi(tU,2.8))}sB(),q.luu();break}case"roi":x.phat("hoet",{to:.5,cao:.8}),l.den(1,0),vB(.13,()=>l.den(0,.45)),p.dat0(),h.c.x=a.x,h.c.y=a.y+1,eB=a.x,pB=a.y,sB();break}}a.sk.length=0}let lB=X=>`<kbd>${X}</kbd>`;function BU(){let X=null,IB=30,jB=null,tU=0;if(r==="choi"&&!a.xong&&E-ZB>3.4&&a.r.vat?.loai!=="thu"&&a.y<n.dungDich){let $B=(n.chuong[a.chuong]?.y??-9)-11;for(let yB of n.vat)if(yB.loai==="thu"&&(yB.id===n.thuDau||(B.biet.hat||0)>1)&&!a.chua.includes(yB.id)&&yB.y>$B&&yB.y>a.y-13&&yB.y<a.y+17){let SB=ui(yB.rx-a.x,yB.ry-a.y);yB===hU&&SB<32&&(jB=yB,tU=SB),SB<IB&&(IB=SB,X=yB)}}if(jB&&IB>tU*.6&&(X=jB),hU=X,!X)return l.moc(null);let SU=innerWidth,S=innerHeight,F=R.kieu==="cham",tB=BB.set(X.rx,X.ry+1.25,.8).project(h.cam),T=(tB.x+1)/2*SU,H=(1-tB.y)/2*S;l.moc(X,T,H,SU,S,!F||R.anDi?80:SU<S?250:T<240?172:80)}let hU=null,bB=0,KU="",FU=0,Ui=0,$A=-9,Le=0,qA=[],Os=null,Di=0;function Be(){if(FU>0&&r==="choi")return KU;if(r!=="choi"||a.xong)return"";let X=B.biet,IB=a.r,jB=R.kieu,tU=IB.tt==="can"&&IB.cang&&a.dat<=0,SU=jB==="cham"?"Giữ ngón tay":jB==="cam"?"Giữ "+lB("A"):lB("Giữ chuột");if(a.y>n.dungDich)return IB.tt==="can"||ui(n.dich[0]-a.x,n.dich[1]-a.y)>8.2+a.chua.length*iU.themTam?"":SU+(n.so===3?" vào chiếc răng sữa, đừng thả!":" vào cục sâu đỏ trên đỉnh, đừng thả!");if((X.nho||0)<2){for(let S of n.vat)if(S.loai==="thu"&&!a.chua.includes(S.id)&&ui(S.rx-a.x,S.ry-a.y)<7.5)return IB.vat===S?"Giữ chặt!":SU+" vào răng "+S.ten.toLowerCase()+": chỉ dài thêm "+Math.round(iU.themTam*10)+" m"}if(n.so===2){if(gA>0)return"Lửa đang dâng, leo lên cao!";if((X.phut||0)<1){for(let S of n.phut)if(a.x>S.x0-6&&a.x<S.x1+6&&a.y>S.y0-1&&a.y<S.y0+6)return S.kieu==="hoi"?"Chờ hơi nóng phụt, nó đẩy lên":"Vào chỗ sủi bọt, nước phụt đẩy lên"}if((X.bong||0)<1){for(let S of n.vat)if(S.loai==="bong"&&fs(a.x-S.x)<8&&a.y>S.y0-4&&a.y<S.y1-4)return IB.tt==="can"&&IB.vat?"":"Cắn bong bóng, nó chở lên rồi vỡ"}if((X.not||0)<1){for(let S of n.khoi)if(S.m===Vt&&ui(S.hop[0]-a.x,S.hop[1]-a.y)<7)return"Nốt đỏ sưng: cắn vào là văng thật xa"}if((X.nam||0)<2){for(let S of n.nam)if(fs(a.x-S.x)<7&&a.y>S.y-1&&a.y<S.y+6)return"Rơi xuống nấm, rơi mạnh thì nảy cao"}}if(n.so===3){let S=[["quay",1,"Cắn kẹo mút, nó chở đi vòng, thả ra là văng"],["may",1,"Mây kẹo bông: cắn lâu là tan mất"],["den",1,"Cắn đèn lồng, đu theo nó"],["bong",1,"Cắn đèn trời, nó chở lên cao"],["ray",1,"Cắn dây niềng, răng trượt vèo lên"]];if((X.hat||0)>0){for(let[F,tB,T]of S)if((X[F]||0)<tB){for(let H of n.vat)if(H.loai===F){let[$B,yB]=F==="ray"?H.p[0]:F==="bong"?[H.x,ue(H.y0,qt(H.y1,a.y+3))]:F==="den"?[H.x,H.y-H.dai]:[H.x,H.y];if(ui($B-a.x,yB-a.y)<9.5+(H.R||0))return IB.tt==="can"&&IB.vat?"":T}}}if((X.thach||0)<1){for(let F of n.thach)if(ui(ue(F.x0-a.x,0,a.x-F.x1),ue(F.y0-a.y,0,a.y-F.y1))<6)return"Nhào vào thạch, nó bật ra"}}if(R.anDi&&jB==="cham")return a.chuong<0&&(X.hat||0)<1?IB.tt==="can"?"Đừng thả, chờ núi giật mình!":SU+" xuống đất":"";if(a.chuong<0){let S=jB==="cham"?"Nút tròn: đi, và lái lúc đang bay":jB==="cam"?"Cần trái: đi, và lái lúc đang bay":lB("A")+" "+lB("D")+" đi, và lái lúc đang bay",F=E-Ui;if((X.hat||0)<1)return IB.tt==="can"?"Đừng thả, chờ núi giật mình!":SU+" xuống đất";if((X.di||0)<1)return S;if(n.so===1&&a.dat>0&&IB.tt!=="can"){if(a.y<6.5&&a.x<10.5&&F>5)return"Cắn đất, bay lên thì lái sang phải";if(a.y>6.5&&a.y<8&&F>5)return a.x<14.2?"Cắn bệ đất này, bay lên thì lái sang phải":"Lùi về bệ đất vàng rồi cắn xuống";if(a.x<0&&a.y>11&&F>3)return"Cắn đất, bay lên thì lái sang trái";if(a.y>11&&a.y<13&&F>6||a.y>15&&F>6)return"Bay sang trái, cắn mép đá bên kia"}}return E-Ui>28&&E-Ui<34&&a.dat>0?"Mũi tên chỉ hướng núi sẽ hất":n.so===1&&a.chuong<0&&a.x>4&&a.y<7.5&&a.y>3&&(X.hat||0)<3?IB.tt==="can"?"Đừng thả, chờ núi giật mình!":"Cắn xuống đất cho núi hất lên":tU&&(X.du||0)<2?jB==="cham"?"Gạt nút tròn để đu":jB==="cam"?"Gạt cần trái để đu":lB("A")+" "+lB("D")+" để đu":n.so===1&&tU&&a.y>48&&a.y<100&&(X.giu||0)<2?jB==="cham"?"Kéo nút tròn xuống: treo yên, không bị kéo lên":jB==="cam"?lB("B")+" treo yên, không bị kéo lên":lB("S")+" treo yên, không bị kéo lên":""}function KA(X){E+=X;for(let T of R.sk.splice(0))if(T==="dung")qB("dung");else if(T==="kieu")document.getElementById("ui").className=R.kieu;else if(T==="ok"&&r!=="choi")document.activeElement?.click?.();else if(T==="len"||T==="xuong"){let H=[...document.querySelectorAll(".lop.hien .nut button,.lop.hien .the")],$B=H.indexOf(document.activeElement);H.length&&H[($B+(T==="len"?-1:1)+H.length)%H.length].focus()}if(r==="dung"||o)return;for(let T=CU.length-1;T>=0;T--)(CU[T][0]-=X)<=0&&CU.splice(T,1)[0][1]();gB=R.doc(aB,a);let IB=Mi[n.ham];K.may&&(gB=K.may(a)||gB);let jB=1;if(u.t>=0&&u.t<1.25&&(jB=.3),a.xong&&u.t<0&&u.bat(),u.t<1.25)for(RB>0&&(RB-=X,jB=.04),VB+=qt(X,.1)*jB;VB>=iU.dt;){VB-=iU.dt,eB=a.x,pB=a.y,dB=a.r.x,uB=a.r.y;let T=a.nga;K.tung&&(gB=K.tung(a)||gB),r==="choi"?ua(n,a,gB):(a.t+=iU.dt,ua(n,a,{can:!1,ax:1,ay:.4,x:0})),K.ghi&&K.ghi(a,gB),a.sk.length&&kU(),a.nga>T&&(eB=a.x,pB=a.y)}let tU=VB/iU.dt;w.x=eB+(a.x-eB)*tU,w.y=pB+(a.y-pB)*tU,(a.r.tt==="bay"||a.r.tt==="ve"||a.r.tt==="can"&&a.r.vat)&&ui(a.r.x-dB,a.r.y-uB)<1.5?(Y.x=dB+(a.r.x-dB)*tU,Y.y=uB+(a.r.y-uB)*tU):(Y.x=a.r.x,Y.y=a.r.y),w.r=Y;let S={huongHat:xa,caoPx:h.h*h.tl,net:h.net},F=ui(gB.ax,gB.ay)||1;S.nhin=[gB.ax/F,gB.ay/F];let tB=qt(1,F/6);if(S.nhinMay=[S.nhin[0]*tB,S.nhin[1]*tB],r==="choi"&&!a.xong&&a.r.tt==="nghi"){let T=Ia(n,a,IB,gB.ax,gB.ay,gB.cham?iU.hoTroCham:iU.hoTro);if(T){if(T.duoc&&!T.vat){let H=n.dh.phap(T.x,T.y);T.huong=xa(H[0],H[1])}S.ngam=T}R.kieu==="cham"&&!R.ngon&&(S.ngam=null)}if(r==="mo"){let T=h.w/h.h<1,H=q.coTen;if(S.toi=T?[a.x+.4,a.y+(H?7.4:4.2)]:[a.x-6.4,a.y+(H?1.6:2.6)],S.xa=T?1:.86,S.nhin=[.75,.75],S.lac=.1+n8(E*.12)*.12,S.an=!1,d){let[$B,yB,SB]=T$(h.w,h.h);S.toi=[a.x+$B,a.y+yB],S.xa=SB,S.lac=.22+n8(E*.5)*.1,S.cao=.5,S.nhanh=1.6,S.moGan=.5,S.nhin=[.8,.1]}}if(M.n2&&(M.n2.ho=h.nui.hoi),n.so===2&&r==="choi"&&!a.xong&&(a.y>171&&a.y<182&&a.dat>0&&Os!==a&&(Os=a,Di=3.4,l.noi("Răng khôn to thế đấy cháu.",2.6)),(gB.can||gB.x)&&Di<1.8&&(Di=qt(Di,.25)),Di>0&&(Di-=X,S.toi=[1,200],S.nhanh=1.7,S.xa=h.w/h.h<1?2:3.1,S.moGan=.5)),a.r.tt==="can"&&(a.r.vat?.loai==="thu"||a.r.vat?.loai==="cuoi")&&(S.rung=qt(1,a.r.gio/a.r.han)),a.r.vat?.loai==="cuoi"&&(S.xa=.85-.2*qt(1,a.r.gio/5),xB(.2+.5*a.r.gio/5)),a.y>n.dich[1]-28.7&&!a.xong&&!S.xa&&(S.xa=1.12),a.r.tt==="can"&&!a.r.vat&&a.r.m!==At&&(S.xa=(S.xa||1)-.05*qt(1,a.r.gio/a.r.han)),u.t>=0&&u.mot(X,w,S),na(X,gB),K.mu||h.mot(w,X,S),l.mot(X),r==="choi"){let T=Math.max(...n.chang.map((H,$B)=>a.y>=H.y-1.5?$B:0));if(T>P?(a.dat>0||P<0)&&(P=T,u.t<0&&(ZB=E,l.chang("Chặng "+(T+1),n.chang[T].ten),x.nhac(n.nhac[T+1]))):T<P-1&&(P=T),l.soCao(a.y*10),!a.xong&&(a.dat>0||a.r.tt==="can")){let H=q.leo(a.y*10,n.so);if(H&&l.chuong("Vượt "+H+"!"),n.so===1&&!B.mo2&&a.y*10>=ko){let $B=i();B.mo2=1,oi(B),(!$B||!B.tham2)&&(l.chuong("Mở "+ii(2).ten+"!"),x.phat("chuong2",{to:.7}))}n.so===2&&!B.mo3&&a.y*10>=lo&&(B.mo3=1,oi(B),l.chuong("Mở "+ii(3).ten+"!"),x.phat("chuong2",{to:.7}))}if(a.chay>0&&Bi()<.8){let H=a.chay>.9;k.mot1(a.x+(Bi()-.5)*.3,a.y-.25,-.1,Bi()-.5,.6+Bi(),0,.9,H?.4:.7,H&&Bi()<.5?[4,1.3,.2]:[.1,.09,.1],H?.9:.45,{kieu:H&&Bi()<.5?2:0,no:.9,can:1})}a.gioY>20&&(Te+=X)>.35&&(Te=-1e9,iB("phut")),UB+=X,UB>8&&(UB=0,sB()),a.r.tt==="can"&&a.r.cang&&a.dat<=0&&gB.x&&(L+=X,L>.9&&(L=-1,iB("du"))),a.r.tt==="can"&&gB.tha&&a.dat<=0&&(mU+=X,mU>.8&&(mU=-2,iB("giu"))),(a.y>$A+.6||a.y<$A-14)&&($A=a.y,Ui=E),FU-=X,gB.x&&(B.biet.hat||0)>0&&(Le+=X,Le>.7&&(Le=-1e9,iB("di"))),R.can2&&fs(R.can2.x)>.3&&(bB=-1e9),l.nhac(Be()),a.y<5&&(MB.mat=0),M.daMo&&!MB.mat&&!a.xong&&a.r.vat?.loai!=="cuoi"&&(MB.mat=1,xB(.5),x.phat("ren",{cao:.7,to:1.2}),l.noi(n.loiMat,2.8))}else l.nhac("");BU()}function na(X,IB){if(!x.c&&!x.so)return;let jB=a.r,tU=ui(a.vx,a.vy),SU=a.y,S=n.nhip(a.t),F=n.so===1?ue(0,1-fs(SU-126)/26):0,tB=F*fs(S);if(x.nen(qt(.75,.05+(a.dat>0?0:tU/30)+SU/1500+tB*.55),u.t>1?0:ue(0,.42-SU/220),.75+tU/45+tB*.35,r==="dung"?1:0),F>.02&&u.t<0&&(S>.04&&LB<=.04&&x.phat("ngay",{to:F*1.1,lech:.02}),S<-.03&&LB>=-.03&&x.phat("tho",{to:F*.7})),LB=S,jB.tt==="can"&&jB.v>.5&&!IB.tha&&ui(a.vx,a.vy)>1.2&&(EB+=jB.v*X,EB>.46&&(EB=0,x.phat("cot",{to:.16,cao:1+qt(.5,jB.gio*.3)}))),jB.tt==="can"){let T=jB.gio/jB.han;T>.4&&(!jB.vat||jB.vat.loai==="thu"||jB.vat.loai==="cuoi")&&jB.m!==At&&(eU-=X,eU<=0&&(eU=.11-T*.06,x.phat("cot",{to:.2+T*.3,cao:1.7+T*.6}))),jB.vat?.loai==="cuoi"&&Bi()<X*2.4&&x.phat("tiu",{to:.8,cao:.6+T*.6})}if(a.dat>0){let T=Math.floor(p.buocChan/v$);T!==OB&&(OB=T,fs(a.vx)>.5&&x.phat(n.so===3?SU>124?"men":"co":n.so===2?SU>104?"men":"co":SU>150?"men":SU>98?"tuyet":"co",{to:.5}))}a.luon&&r==="choi"?(ve-=X,ve<=0&&(ve=.34,x.phat("luon",{to:.35}))):ve=0,n.so===2&&u.t<0&&He(X),r==="mo"&&(PB-=X,PB<=0&&(PB=9+Bi()*5,x.phat("ren",{to:.8}),xB(.3),innerWidth>innerHeight&&!d&&l.noi(IU?n.loiCho[0]:n.loiCho[Bi()*n.loiCho.length|0],2.6),IU=!1))}let ve=0,Te=0,gA=0,Ue={};function He(X){gA-=X,n.phut.forEach((IB,jB)=>{let tU=(IB.x0+IB.x1)/2,SU=ue(0,1-ui((a.x-tU)*.7,ue(0,IB.y0-a.y,a.y-IB.y1))/13),S=IB.suc(a.t)>0,F=IB.sap(a.t)>0;SU>0&&(S&&!Ue[jB]&&x.phat("phut",{to:SU*.85,x:KB(tU),cao:IB.kieu==="hoi"?.8:1}),F&&!Ue["s"+jB]&&x.phat("soi",{to:SU*.6,x:KB(tU)})),Ue[jB]=S,Ue["s"+jB]=F});for(let IB of n.lua){let jB=IB.dang(a.t+.7)>0;jB&&!Ue.lua&&a.y>IB.y0-6&&a.y<IB.y0+24&&(x.phat("o",{to:1}),xB(.55),(B.biet.lua||0)<2&&a.y<IB.y0+9&&(gA=2.6,iB("lua")),Bi()<.35&&l.noi("Ợ...",1.3)),Ue.lua=jB}}document.getElementById("ui").className=R.kieu,addEventListener("pointerdown",()=>{x.mo(),x.nhac(x.muon||n.nhac[0])},!0),addEventListener("keydown",()=>x.mo(),!0),addEventListener("beforeunload",sB),document.addEventListener("visibilitychange",()=>{document.hidden&&r==="choi"&&!a.xong&&!t&&qB("dung")}),R.an(B.anDi),await h.nap(),j();let ys=0,bs=X=>{if(requestAnimationFrame(bs),K.tay)return;let IB=ys?X-ys:16.7;ys=X,KA(qt(.1,IB/1e3)),r!=="dung"&&v(IB)};requestAnimationFrame(bs),Object.defineProperties(K,Object.getOwnPropertyDescriptors({d:B,sangNui:kB,get s(){return a},get tt(){return r},vao:()=>gB,get muc(){return G},set muc(X){G=X,y=!0,W()},khoa(){y=!0},khung:KA,lam:qB,nhap:R,ket:u,S:iU,buoc:ua,ngam:Ia,dat(X,IB,jB={}){Object.assign(a,{x:X,y:IB,vx:0,vy:0},jB),a.r.tt="nghi",a.r.moc=[],eB=X,pB=IB,p.dat0(),h.c.x=X,h.c.y=IB;for(let tU=n.chuong.length-1;tU>=0;tU--)if(n.chuong[tU].y<=IB){a.chuong=ue(a.chuong,tU);break}},t:performance.now()-e})),window.__g=K})();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
