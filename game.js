(()=>{var Bt={dt:.008333333333333333,g:21,bk:.5,tam:8.2,themTam:.6,bay:52,ve:60,thu:7.2,thuNhanh:26,Lmin:.8,di:4.4,diGia:34,du:9.5,trenKhong:7.5,vmax:25,dau:1.6,hat:15.2,hatDo:20,bang:.85,chun:62,chunCan:1.6,rau:3.2,nam:13.5,namMax:21,bong:19,nguDau:17,roiXa:12,hoTro:.16,hoTroCham:.3},ZB=0,jt=1,ni=2,Bi=3,ji=4,St=5,sn=6,qc=[!0,!1,!0,!1,!0,!0,!0],oe={nhua:{ten:"Răng nhựa",ta:"Hàm cũ của cụ, cái gì cũng vừa phải"},tho:{ten:"Răng thỏ",ta:"Thả ra là bật nhảy. Chỉ hơi ngắn",nhay:9.5,tam:.88},ca:{ten:"Răng cá mập",ta:"Cắn được cả đá đen, kéo vèo vèo. Chỉ hơi ngắn",den:!0,keo:1.75,tam:.88},ma:{ten:"Răng ma cà rồng",ta:"Rơi thì lượn như dơi. Núi hất yếu hơn",luon:.36,hat:.96},cot:{ten:"Răng cót",ta:"Chỉ co giãn như dây chun, nảy tưng tưng",chun:!0,keo:.8},vang:{ten:"Răng vàng",ta:"Núi hất như pháo. Cụ nặng, đu chậm",hat:1.28,du:.6,g:1.12}};var Ir=(U,B)=>{let t=U*374761393+B*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295};function fc(U,B){let t=Math.floor(U),i=Math.floor(B),e=U-t,s=B-i;return e=e*e*(3-2*e),s=s*s*(3-2*s),(Ir(t,i)*(1-e)+Ir(t+1,i)*e)*(1-s)+(Ir(t,i+1)*(1-e)+Ir(t+1,i+1)*e)*s}function uu(U,B,t){let i=1e9,e=!1;for(let s=0,n=U.length,r=n-1;s<n;r=s++){let A=U[s][0],a=U[s][1],d=U[r][0]-A,o=U[r][1]-a,c=B-A,p=t-a,l=(c*d+p*o)/(d*d+o*o);l=l<0?0:l>1?1:l;let I=c-d*l,h=p-o*l,m=I*I+h*h;m<i&&(i=m),a>t!=U[r][1]>t&&B<(U[r][0]-A)*(t-a)/(U[r][1]-a)+A&&(e=!e)}return i=Math.sqrt(i),e?-i:i}var $r=class{constructor(B){this.khoi=B,this.o=new Map,B.forEach((t,i)=>{let e=1e9,s=1e9,n=-1e9,r=-1e9;for(let[a,d]of t.p)e=Math.min(e,a),s=Math.min(s,d),n=Math.max(n,a),r=Math.max(r,d);t.hop=[e,s,n,r];let A=5+t.r;for(let a=Math.floor((s-A)/4);a<=Math.floor((r+A)/4);a++)for(let d=Math.floor((e-A)/4);d<=Math.floor((n+A)/4);d++){let o=d+a*4096;this.o.has(o)||this.o.set(o,[]),this.o.get(o).push(t)}}),this.m=0,this.k=null}d(B,t){let i=this.o.get(Math.floor(B/4)+Math.floor(t/4)*4096),e=5;if(!i)return e;let s=null;for(let n of i){let r=uu(n.p,B,t)-n.r;r<e&&(e=r,s=n)}if(!s)return e;if(this.m=s.m,this.k=s,e<1.2&&e>-1.2){let n=s.go??.22;e+=((fc(B*.55+31,t*.55+7)-.5)*1.5+(fc(B*1.7,t*1.7+50)-.5)*.6)*n}return e}phap(B,t){let e=this.d(B+.06,t)-this.d(B-.06,t),s=this.d(B,t+.06)-this.d(B,t-.06),n=Math.hypot(e,s)||1;return[e/n,s/n]}tia(B,t,i,e,s,n=0){let r=n;for(let A=0;A<160&&r<s;A++){let a=B+i*r,d=t+e*r,o=this.d(a,d);if(o<.02)return{x:a,y:d,t:r,m:this.m};r+=Math.max(o*.75,.025)}return null}};var{sin:Rr,cos:Cc,max:Sc,PI:md,sqrt:ku,abs:xu,floor:Zu}=Math,Mr=(U,B,t,i,e,s,n)=>{let r=e-U,A=s-B,a=r*t+A*i,d=r*r+A*A-a*a;return a<0||d>n*n?null:Sc(0,a-ku(n*n-d))},Kc={de:[.27,1.14],khi:[.15,.9],trau:[.24,.98],coc:[.25,1],"cu-meo":[.26,.99],tuyet:[.07,1.14],heo:[.31,1.07],"ha-ma":[.27,1.06],chui:[.28,1.1],nhim:[.23,1],"ky-nhong":[.2,1.1],rong:[.2,1]},Iu={de:"Dê",khi:"Khỉ",trau:"Trâu",coc:"Cóc","cu-meo":"Cú",tuyet:"Người tuyết",heo:"Heo","ha-ma":"Hà mã",chui:"Chuột chũi",nhim:"Nhím","ky-nhong":"Kỳ nhông",rong:"Rồng con"};function gr(){let U=[],B=[],t=[],i=[],e=(h,m,u=.35,k={})=>{U.push({m:h,p:m,r:u,...k})},s=(h,m,u,k,Z=1.6,R=0,M)=>{let x=u-m,$=.35,q=m+$,g=u-$,f=k-$;R<0?e(h,[[q-2,f],[g,f],[g-.2,f-Z*.35],[g-x*.35,f-Z*.8],[q-2,f-Z*1.7]],$,M):R>0?e(h,[[g+2,f],[q,f],[q+.2,f-Z*.35],[q+x*.35,f-Z*.8],[g+2,f-Z*1.7]],$,M):e(h,[[q,f],[g,f],[g-.15,f-Z*.4],[g-x*.25,f-Z],[q+x*.3,f-Z*1.05],[q+.1,f-Z*.45]],$,M)},n=(h,m,u,k,Z,R=.35,M)=>e(h,[[m+R,u+R],[k-R,u+R],[k-R,Z-R],[m+R,Z-R]],R,M),r=(h,m,u=.55)=>e(ji,[[h-u*.7,m-u*.5],[h+u*.7,m-u*.5],[h+u*.5,m+u*.2],[h-u*.5,m+u*.2]],.42,{go:0}),A=(h,m,u,k=0)=>t.push({x:h,y:m,ten:u,tren:k}),a={go:.16};return{K:U,V:B,C:t,G:i,k:e,go:s,hop:n,not:r,chuong:A,D12:a,vach:h=>e(jt,h,.4,a),thu:(h,m,u,k,Z=1)=>B.push({loai:"thu",id:h,con:m,ten:Iu[m],x:u,y:k,huong:Z,rx:u+Z*Kc[m][0],ry:k+Kc[m][1],an:R=>R.chua.includes(h),cham(R,M,x,$,q){return Mr(M,x,$,q,this.rx,this.ry,.6)},vitri(){return[this.rx,this.ry]},han:()=>1.5,khongThu:!0,het(R){return R.chua.push(h),[Z*9,10]}}),rau:(h,m,u)=>{let k=B.length;B.push({loai:"rau",id:k,x:h,y:m,h:u,chun:!0,an:Z=>(Z.dut?.[k]||-9)>Z.t-5,cham(Z,R,M,x,$){if(xu(x)<.02)return null;let q=(h-R)/x;if(q<.3)return null;let g=M+$*q;return g<m-.4&&g>m-u-.25?q:null},vitri(Z,R){return[h,R.yc]},can(Z,R){R.yc=R.y},han:()=>3.2,het(Z){return Z.dut={...Z.dut||{},[k]:Z.t},null}})},chim:(h,m,u,k,Z,R=0)=>B.push({loai:"chim",id:B.length,x0:h,y0:m,x1:u,y1:k,chu:Z,pha:R,o(M){let x=(M/Z+R)*2*md,$=(1-Cc(x))/2;return[h+(u-h)*$,m+(k-m)*$+Rr(x*3)*.25,(u-h)*Rr(x)/2*2*md/Z,(k-m)*Rr(x)/2*2*md/Z]},cham(M,x,$,q,g){let f=this.o(M.t);return Mr(x,$,q,g,f[0],f[1],.75)},vitri(M){return this.o(M.t)},han:()=>Z*.62,het(){return null}}),bong:(h,m,u,k=3.4,Z=0)=>{let R=B.length,M=3.6,x=(u-m)/M;B.push({loai:"bong",id:R,x:h,y0:m,y1:u,chu:k,pha:Z,song:x,bk:.85,qua($,q){let g=$-(q+Z)*k;return g<0||g>x?null:g},o($,q){return[h+Rr(q*1.7+R)*.35,m+q*M,Cc(q*1.7+R)*.6,M]},moi($){let q=[],g=Zu($.t/k-Z);for(let f=g;f>=0&&f>g-8;f--){let b=this.qua($.t,f);if(b===null)break;$.vo?.[R]!==f&&q.push([f,b])}return q},cham($,q,g,f,b){let J=null;this._n=-1;for(let[S,v]of this.moi($)){let j=this.o($.t,v),X=Mr(q,g,f,b,j[0],j[1],.95);X!==null&&(J===null||X<J)&&(J=X,this._n=S)}return J},can($,q){let g=9,f=0;for(let[J,S]of this.moi($)){let v=this.o($.t,S),j=Math.hypot(v[0]-q.x,v[1]-q.y);j<g&&(g=j,f=J)}q.nb=f;let b=this.qua($.t,f)??0;q.han=Math.min(2.6,x-b)},vitri($,q){let g=this.qua($.t,q.nb);return this.o($.t,g??x)},han:()=>2.6,het($,q){return $.vo={...$.vo||{},[R]:q.nb},[$.vx*.7,Sc($.vy,0)*.4+11]},nha($,q){$.vo={...$.vo||{},[R]:q.nb}}})},cuoi:(h,m,u=.7)=>B.push({loai:"cuoi",id:"cuoi",x:h,y:m,an:k=>k.xong,cham(k,Z,R,M,x){return Mr(Z,R,M,x,h,m,u)},vitri(){return[h,m]},khongThu:!0,han:()=>5,het(k){return k.xong=!0,[0,12]}}),DA:ZB}}var{sin:bc,PI:Nc}=Math,{K:$u,V:Ru,C:Mu,G:Gc,k:ri,go:Mt,hop:zi,not:nn,chuong:qe,D12:rn,vach:ti,thu:es,rau:aU,chim:jc,cuoi:gu}=gr();ri(ZB,[[-60,-40],[3,-40],[3,-.4],[-9,-.4],[-14,.4],[-19,2.6],[-26,4],[-60,7]],.4);zi(ZB,2.6,-40,11,3.1,.4);zi(jt,10.5,-40,40,6.5,.4,rn);zi(ZB,11,5.4,13.9,6.9,.4);ti([[23,6],[60,6],[60,30],[21.6,30],[22.6,20],[24,14]]);Mt(ZB,14.8,19.6,11.4,1.5,0);Mt(ZB,1.2,8.8,15.6,1.9,0);ti([[-60,9.4],[-17,8.2],[-12.4,9.4],[-11.2,12],[-11.6,14],[-60,14]]);ti([[-60,5],[-26,4],[-25,10],[-60,10]]);zi(ZB,-34,13.4,-9.8,15.8,.4);qe(-13,15.8,"Mắt cá");Mt(ZB,-8.8,-4,12.1,1.4,0);Mt(ZB,-7,-3,20,1.5,0);zi(jt,1.4,21.8,8,23.8,.4,rn);Mt(ZB,12.5,18,21.2,1.7,0);Mt(ZB,9.6,13.8,32.8,1.7,0);ti([[-60,15],[-15,15],[-13,20],[-14.5,25],[-12,31],[-60,31]]);Mt(ZB,-4.6,3.4,32,2,0);qe(-.6,32,"Đầu gối");ti([[-60,30],[-12.6,30],[-11,40],[-60,41]]);ti([[27.4,34],[60,34],[60,45],[16.8,45],[16.4,42.6],[19.4,39.4],[26.6,39]]);zi(ZB,19.6,29,60,34.4,.4);zi(ZB,15.4,44.4,60,46.2,.4);Mt(ZB,7.2,10.6,37,1.3,0);Mt(ZB,-6.6,-2.4,43,1.5,0);Mt(ZB,4,7.6,49.6,1.3,0);qe(20,46.2,"Thắt lưng");ti([[-60,40],[-14,40],[-12,46],[-13,53],[-60,53]]);zi(jt,-2.6,55,9.8,57,.45,rn);ri(ZB,[[-60,52],[-13.4,52],[-8.8,54.4],[-9.6,57],[-60,57.6]],.4);ti([[24,46],[60,46],[60,63],[21.6,63],[20.4,58],[22.8,52]]);Mt(ZB,-8.6,-5,50.2,1.3,0);nn(-10.6,58);Mt(ZB,-7.4,-4.4,61,1.2,0);Mt(ZB,-5,1.6,65.4,1.8,0);qe(-1.8,65.4,"Cằm");zi(jt,3.6,72.6,24,74.8,.45,rn);ti([[21.8,62],[60,62],[60,84],[21,84],[20.2,78]]);Mt(ZB,14.4,19,65,1.4,0);Mt(ZB,-2.4,1.4,79,1.4,0);nn(17.2,75.2);ti([[-60,58],[-22,58],[-21,62.4],[-15,63.6],[-13.4,68],[-14.6,76],[-60,77]]);Mt(ZB,-9.6,-5.2,73.4,1.5,0);Mt(ZB,9,15,86,1.8,0);qe(12.4,86,"Môi dưới");zi(jt,-5.8,91.4,5.6,93.6,.45,rn);ti([[20.4,84],[60,84],[60,98.6],[20,98.6],[18,94.6],[21,89]]);Mt(ZB,-14.4,-9.4,90.2,1.6,0);ti([[-60,77],[-16,77],[-15.4,88],[-16.4,100],[-60,100]]);Mt(ZB,-11.2,-6.2,97.3,1.3,0);Mt(ZB,-2,2.2,84.4,1.3,0);Mt(ZB,-4.4,4.8,102.2,2,0);qe(.4,102.2,"Ria mép");Mt(ni,9.4,14,107,1.5,0);ti([[27.6,98],[60,98],[60,112],[19,112],[18.4,109],[20,106.6],[26.8,106.2]]);zi(ni,17.8,98.4,60,101.4,.4);Mt(ZB,6.8,11.2,117.4,1.6,0);Mt(ZB,1.4,5,109.4,1.3,0);ti([[-60,100],[-17.6,100],[-16,108],[-17,113],[-60,113]]);Mt(ni,-6.4,-1.4,113.4,1.5,0);zi(ZB,-40,112.4,-13.4,115.2,.45);qe(-16.6,115.2,"Khoé môi");ti([[-10.8,119],[-7.6,118],[-6.8,125],[-7.4,133],[-10.6,133.6],[-11.8,126]]);ti([[-.6,121.4],[3.2,122.4],[4.2,127],[3,133.6],[-.8,133],[-1.6,126]]);Mt(ZB,-.6,3.4,135.2,1.5,0);Mt(ZB,6.6,11.4,136.4,1.6,0);ti([[20.6,112],[60,112],[60,136],[19.4,136],[18.6,130],[21.6,121]]);zi(ZB,17.2,135.4,60,137.6,.45);qe(20,137.6,"Hơi ngáy");ti([[-60,115],[-20,115],[-18,127],[-19.4,139],[-60,139]]);zi(ZB,-40,138.4,-17.4,140.4,.45);Mt(ni,6.4,10.6,143.6,1.4,0);Mt(ni,-7.6,-3.2,148.6,1.4,0);ti([[-60,140],[-24,140],[-23,145],[-18.4,146.4],[-17,149],[-18,152],[-60,152]]);Mt(ZB,-20,-11.4,153.6,1.9,-1);nn(-6,156,.6);nn(-.6,157.4,.6);nn(6.4,157.2,.6);ri(ZB,[[-6.8,152.4],[10,152.2],[11.8,154.2],[9.4,154.9],[6.4,154.3],[3,155],[-.4,154.4],[-3.8,154.9],[-7.4,153.9]],1.1,{loi:1,go:.1});ri(Bi,[[-3.4,157],[8.6,157],[10.6,165],[11.4,173],[11,178.4],[6.8,178.6],[6.2,173.6],[-.6,172.4],[-1.6,176],[-5,176.6],[-6.4,171],[-5.8,163]],.6,{go:.06,rang:1});ri(St,[[-6.6,164],[-5.4,163.6],[-5.2,165.8],[-6.4,166]],.45,{go:.3});ri(St,[[-6.6,174.6],[-5.6,174.4],[-5.2,176.2],[-6,176.4]],.45,{go:.3});Mt(ZB,-22.6,-18.2,160.3,1.5,0);qe(-20.4,160.3,"Kẽ răng",1);Mt(ZB,-16.4,-11.6,164.4,1.5,0);Mt(ZB,-15.8,-11.2,175.4,1.5,0);qe(-13.4,175.4,"Nướu");ri(St,[[-.4,172.6],[6,173.8],[5.4,174.8],[2.6,174.2],[0,173.8]],.4,{go:.3});ri(Bi,[[-4.6,182.6],[-1.8,182.8],[-1.4,188],[-2.6,193],[-5.8,192],[-6.4,186]],.6,{go:.06,rang:1});ri(Bi,[[7.4,184.4],[11.2,184.2],[12,190],[10.6,195.6],[7.6,196.4],[6.6,190]],.6,{go:.06,rang:1});ri(St,[[-1.6,185.4],[-.9,185.4],[-.9,187.4],[-1.6,187.6]],.4,{go:.3});ri(St,[[6.4,189.6],[7,189.4],[7,192],[6.4,192]],.4,{go:.3});ri(St,[[-3.6,193],[-2.4,193],[-2.4,193.6],[-3.4,193.6]],.4,{go:.3});ri(Bi,[[.2,201.6],[4.6,201.6],[5.2,203.4],[2.4,204],[-.4,203.4]],.6,{go:.06,rang:1});ri(St,[[-1.1,202.3],[-.2,202.1],[.5,203.6],[-.4,203.6]],.45,{go:.3});ri(St,[[4.8,202.7],[5.4,202.9],[5.1,203.6],[4.4,203.6]],.45,{go:.3});ri(St,[[-6.7,187.6],[-6.1,187.4],[-6,189.6],[-6.5,189.6]],.4,{go:.3});ri(St,[[1.4,200.9],[3.4,200.9],[3.2,201.4],[1.6,201.4]],.4,{go:.3});Mt(ZB,-13.4,-9.8,183,1.4,0);Mt(St,-7.2,-4,198.8,1.3,0,{go:.3});ri(St,[[8,195.9],[10.2,195.5],[10,196.5],[8.4,196.8]],.4,{go:.3});var qu=[{m:Bi,r:1.2,go:.2,p:[[-4.6,156],[9.6,156],[11.6,166],[12.6,180],[11.4,192],[8.4,200],[4.4,204.4],[0,204.2],[-3.6,199],[-6.2,190],[-6.8,176],[-6,165]]},{m:St,r:.8,go:1.6,p:[[-1.2,175.4],[6.6,176],[7.2,184],[6.4,192],[4.6,197.4],[.6,197.4],[-1.6,190],[-1.6,182]]}];es("de","de",-6.7,0,1);es("khi","khi",25.4,34.4,-1);es("trau","trau",-18.4,57.6,1);es("coc","coc",25,101.6,-1);es("cu","cu-meo",-21,140.5,1);es("tuyet","tuyet",25,137.6,-1);aU(7.8,55,4.8);aU(3.6,55,5.6);aU(-.8,55,5);aU(8.2,72.6,6.4);aU(12.4,72.6,5);aU(-4,91.4,5.2);aU(.4,91.4,6.4);aU(4.2,91.4,6);jc(14,141.4,-4,151,9,.1);jc(-10.8,182,-9.4,191,7,.4);var Jc=6.4,zc=U=>{let B=U%Jc/Jc;return B<.5?bc(B/.5*Nc):B<.62?0:-.45*bc((B-.62)/.38*Nc)};Gc.push({x0:-6.8,x1:-.9,y0:113.6,y1:137,luc(U){return U.x<this.x0||U.x>this.x1||U.y<this.y0||U.y>this.y1?null:[0,zc(U.t)*44]}});gu(2.4,204.7);var fu=[[[6,3.6],[12.4,7.4],[17,11.9],[5,16.1],[-13,16.4]],[[-5,20.5],[-.6,32.5]],[[9,37.5],[17.5,46.7]],[[5.8,50.1],[-6.8,50.7],[-9.6,58],[-5.9,61.5],[-1.8,65.9]],[[-7.4,73.9],[-.5,79.5],[8,75.3],[16,75.8],[12.4,86.5]],[[4.2,88],[0,84.9],[-4,88.6],[-12,90.7],[-8.7,97.8],[.4,102.7]],[[3.2,109.9],[-4,113.9],[-15,115.7]],[[-4,113.9],[1.4,135.7],[9,136.9],[18.6,138.1]],[[8.5,144.1],[-5.4,149.1],[-13,154.1]],[[-20.4,160.7]],[[-14,164.9],[-13.4,175.9]],[[-11.6,183.5],[-3.4,193.9],[-5.6,199.3],[2.4,204.7]]],Cu=[{y:-99,ten:"Chân núi"},{y:48,ten:"Râu"},{y:104,ten:"Miệng ngáy"},{y:155,ten:"Chiếc răng"}],_c={so:1,ten:"Núi Đau Răng",dinh:2047,khoi:$u,vat:Ru,chuong:Mu,gio:Gc,dau:[-2.5,1],day:-20,lung:qu,moc:fu,chang:Cu,nhip:zc,dich:[2.4,204.7],dungDich:199,moMat:158,thuDau:"de",nhac:[1,1,2,3,4],xongChu:"Hết đau rồi",loi:["Có con gì cắn mắt cá tôi.","Bác sĩ à? Răng tôi ở trên cơ.","Leo nhẹ thôi, thắt lưng yếu lắm.","Đừng giật râu. Đau.","Má tôi sưng to không?","Trăm năm chưa đánh răng.","Khò... khò...","Khò... ư... đau...","Ơ, dậy rồi. Tới nơi rồi à?","Nhẹ tay nhé. Tôi sợ lắm."],loiHat:["Á! Ai cắn đấy?","Đau!","Lại nữa à!","Ui da!","Buồn. Buồn. Á!","Răng ai sắc thế!"],loiMat:"Ơ. Bác sĩ bé thế này á?",loiCho:["Ư... ư... đau quá...","Ư ư...","Ai cứu với...","Nhức quá..."],loiNho:"Khoan khoan khoan..."};var{sin:qr,PI:kd,max:Oc}=Math,{K:Ku,V:Su,C:bu,G:Wc,k:pi,go:Gt,hop:_i,not:xd,chuong:fe,D12:ye,vach:vi,thu:Us,chim:Nu,bong:Zd,cuoi:Ju}=gr(),vc=[],ss=(U,B,t=1.7,i=0)=>{vc.push({x:U,y:B,r:t,mau:i}),pi(sn,[[U-t*.72,B-.95],[U+t*.72,B-.95],[U+t*.5,B-.62],[U,B-.5],[U-t*.5,B-.62]],.5,{go:0,rieng:1})},Hc=[],Id=(U,B,t,i,e=4.2,s=1.9,n=46,r=0,A="nuoc")=>{let a={x0:U,x1:B,y0:t,y1:i,chu:e,lau:s,pha:r,kieu:A,suc(d){let o=(d/e+r)%1*e;return o<s?qr(o/s*kd)**.6:0},sap(d){let o=(d/e+r)%1*e;return o>e-.8?1-(e-o)/.8:0},luc(d){if(d.x<U||d.x>B||d.y<t||d.y>i)return null;let o=this.suc(d.t);return o?[0,o*n]:null}};Hc.push(a),Wc.push(a)};pi(ZB,[[-60,-40],[13.6,-40],[13.6,-.4],[9,-.4],[8.4,-1.4],[4.8,-1.4],[4.2,-.4],[-11,-.4],[-15,.8],[-60,2.4]],.4);Id(4.6,8.6,-1.6,12.6,4.2,1.9,46);vi([[15.4,-40],[60,-40],[60,30],[17,30],[15.8,18],[16.6,8]]);Gt(ZB,9.6,16.4,10.4,1.6,1);_i(jt,-14,6.2,-5.4,8.2,.4,ye);Gt(ZB,-1.6,3.4,14.6,1.7,0);vi([[-60,1],[-18.6,1],[-16.4,9],[-17.4,16.5],[-60,16.5]]);_i(ZB,-40,15.6,-8.4,18.2,.4);fe(-12,18.2,"Gót chân");Zd(-4.6,17.4,33.5,3.3,0);Zd(2.4,19.5,37,3.6,.5);vi([[-60,18],[-18.4,18],[-16.8,26],[-18.8,36],[-17,46],[-17.6,53],[-60,53]]);Gt(ZB,6.8,11.8,26.6,1.6,0);_i(jt,-12.6,27.8,-7.2,29.6,.4,ye);vi([[18,28],[60,28],[60,52],[17.2,52],[18.8,42]]);Gt(ZB,8.8,19,36.4,1.9,1);fe(13.4,36.4,"Bụng nước");Gt(ZB,-.4,5.6,38.4,1.7,0);Id(.4,4.6,38,52.5,4,1.8,46,.4);_i(jt,7.4,46.4,14,48.4,.4,ye);Gt(ZB,-11.6,-7,44.6,1.4,0);_i(ZB,-40,52.2,-6.4,54.4,.45);fe(-10.4,54.4,"Cửa hang");vi([[-60,54],[-17.6,54],[-16,62],[-17.8,72],[-60,72]]);ss(-1.4,54,1.8,0);ss(5,57.6,1.7,1);ss(11.2,61,1.7,0);vi([[20.4,50],[60,50],[60,81],[21.2,81],[19.6,70],[21.4,60]]);_i(jt,-7.6,63.4,3.6,65.4,.45,ye);Gt(ZB,14.4,21,66,1.7,1);Gt(ZB,4.4,8.8,70.4,1.5,0);Gt(ZB,-5.8,.8,74.2,1.9,0);fe(-2.6,74.2,"Tổ nấm");vi([[-60,72],[-16.6,72],[-14.8,80],[-16,90],[-60,90]]);ss(7.6,74.4,2.3,1);Gt(ZB,14,21,80.6,1.7,1);vi([[20.6,80],[60,80],[60,106],[21.4,106],[19.4,97],[21,88]]);_i(jt,-4.2,82.4,5.6,84.4,.45,ye);Nu(13,86,-4.6,90.6,9,.1);ss(-9.4,85.6,1.7,0);Gt(ZB,6.6,10.8,91,1.4,0);_i(ZB,-40,91.6,-8.2,94,.45);fe(-12,94,"Ngã ba hang");ss(-3.2,93.4,1.7,1);Gt(ZB,1.4,6.2,99,1.5,0);Gt(ZB,8.8,13.2,103.8,1.5,0);vi([[-60,94],[-18,94],[-17,104],[-60,108]]);_i(ZB,15.6,107.6,60,110.2,.45);fe(18.6,110.2,"Cuống họng");pi(jt,[[-60,104],[-16,104],[-12,106.2],[-7,106.9],[5.2,106.9],[7.2,107.8],[7.4,110],[6.7,110.2],[6.1,108.6],[-3,108.3],[-60,108.6]],.4,ye);var Xc=9.5,Fc=U=>{let B=U%Xc/Xc;return B<.45?0:B<.62?qr((B-.45)/.17*kd/2):B<.76?1:Oc(0,1-(B-.76)/.2)},ud=-18,yc=6.6,Gu=[{x0:ud,x1:yc,y0:108.8,cao:6.6,muc:(U,B=-6)=>109.9+Fc(U)*6.6*Oc(0,qr((B-ud)/(yc-ud)*kd))**.7+qr(U*1.3)*.12,dang:Fc}];Gt(ZB,8,12.2,113.6,1.4,0);Gt(ZB,.4,5,118.2,1.5,0);_i(jt,9.8,121,16,123,.45,ye);vi([[20.4,110],[60,110],[60,134],[19.6,134],[18.2,126],[20.6,117]]);xd(-2.8,121.4);Gt(ZB,-9.6,-5,121.6,1.5,0);vi([[-60,108],[-18.4,108],[-16.6,116],[-18,125],[-60,125]]);_i(ZB,-40,125.4,-11.8,128,.45);fe(-15,128,"Ợ nóng");Gt(ZB,-7.4,-3,132.8,1.4,0);Id(1.6,5.4,127,146,4.4,2,46,.2,"hoi");_i(jt,-5,139.4,.8,141.4,.45,ye);vi([[-60,128],[-19,128],[-16.8,137],[-18.6,148],[-60,148]]);Gt(ZB,7.6,12.8,140.2,1.6,0);vi([[19.8,134],[60,134],[60,158],[20.6,158],[18.4,148]]);Gt(ZB,.8,5.2,146.8,1.4,0);xd(-3.2,148);_i(ZB,-40,148.4,-8.2,151,.45);fe(-12.6,151,"Lưỡi gà");Zd(-3,150.5,164,3.4,.3);Gt(ZB,3.6,8.4,157,1.5,0);_i(jt,-2.4,166,4.4,167.8,.45,ye);Gt(ZB,11.4,17.4,162.4,1.7,0);Gt(ZB,6.4,10.4,168.6,1.4,0);Gt(ZB,-12.6,-2.6,172.6,2.2,0);fe(-8,172.6,"Miệng núi");Gt(ZB,1.2,5.6,178,1.5,0);Gt(ZB,9.6,14.4,182.8,1.6,0);pi(Bi,[[-9.6,186.6],[-4,185.2],[2,186.4],[9.8,187.4],[10.4,190.4],[6,193.2],[-2,194.6],[-8.6,194.2],[-10.6,190.6]],.7,{go:.06,rang:1});pi(St,[[-1,185],[1,185.4],[.8,186],[-.8,185.8]],.4,{go:.3});pi(St,[[10.4,188.2],[11,188.4],[11,190.2],[10.4,190.2]],.4,{go:.3});pi(St,[[2.4,194],[4.8,193.4],[4.6,194.2],[2.6,194.8]],.4,{go:.3});pi(St,[[-11.2,189.2],[-10.7,189],[-10.6,191.2],[-11.1,191.2]],.4,{go:.3});Gt(ZB,14.8,20,191.6,1.7,0);fe(17.4,191.6,"Lợi sưng");Gt(ZB,7.6,11.6,197,1.4,0);xd(-3.4,196.6,.6);pi(Bi,[[2.6,201.6],[5.4,201.4],[6.2,206],[5.2,211],[2.6,210.6],[1.6,206]],.6,{go:.06,rang:1});pi(St,[[1.2,203.4],[1.8,203.4],[1.7,205.6],[1.1,205.6]],.4,{go:.3});pi(St,[[6.2,206.4],[6.8,206.4],[6.6,208.8],[6.1,208.8]],.4,{go:.3});Gt(ZB,-8.6,-4,204,1.5,0);pi(Bi,[[-10.6,209.4],[-7.8,209.2],[-7,214],[-8.2,218],[-10.8,217.4],[-11.6,213]],.6,{go:.06,rang:1});pi(St,[[-7,211],[-6.4,211],[-6.4,213.2],[-7,213.4]],.4,{go:.3});Gt(St,5.4,8.8,214.6,1.3,0,{go:.3});pi(Bi,[[-3.4,219],[1.6,219],[2.4,220.8],[-.8,221.6],[-4,220.8]],.6,{go:.06,rang:1});pi(St,[[-4.7,219.8],[-3.9,219.6],[-3.4,221],[-4.2,221]],.45,{go:.3});pi(St,[[2,220],[2.7,220.2],[2.4,221],[1.6,221]],.45,{go:.3});pi(St,[[-2,218.3],[.2,218.3],[0,218.9],[-1.8,218.9]],.4,{go:.3});var ju=[{m:Bi,r:1.4,go:.2,p:[[-11.5,182.4],[-7,181.6],[-5,189],[-1.4,195],[3.4,195],[6.6,189.4],[8.2,183],[12.6,183.4],[14.6,191],[15,200],[16.6,208],[15.4,215],[10.6,219],[5.4,217.4],[0,220.6],[-5.4,217.6],[-10.4,219.2],[-15.4,215.4],[-16.8,207],[-14.8,198],[-13.6,190]]},{m:St,r:.8,go:.2,p:[[-8.6,197],[2,197.6],[6,203],[4.6,211],[-1,216.4],[-7.6,213],[-10,204]]}];Us("heo","heo",-1,0,-1);Us("ha-ma","ha-ma",10.4,26.6,-1);Us("chui","chui",17.6,66,-1);Us("nhim","nhim",17.6,80.6,-1);Us("ky-nhong","ky-nhong",11.4,140.2,-1);Us("rong","rong",13,182.8,-1);Ju(-.8,222.3);var Ec={so:2,ten:"Núi Nóng",dinh:2223,khoi:Ku,vat:Su,chuong:bu,gio:Wc,dau:[-5.6,1],day:-20,lung:ju,nam:vc,phut:Hc,lua:Gu,nhip:()=>0,dich:[-.8,222.3],dungDich:217,moMat:180,thuDau:"heo",nhac:[2,2,3,7,6],xongChu:"Mát rồi",chang:[{y:-99,ten:"Suối nóng"},{y:52,ten:"Hang nấm"},{y:106,ten:"Họng lửa"},{y:170,ten:"Răng khôn"}],loi:["Ai gãi chân bà đấy?","Nóng. Nóng hết cả người.","Bà nhiệt miệng cả tháng nay rồi.","Đừng nhảy trên nấm. Nhột.","Tại hôm nọ ăn cay quá.","Coi chừng. Bà sắp ợ.","Ợ... Xin lỗi cháu.","Đấy là lưỡi gà, đừng đu!","Răng khôn to thế đấy cháu.","Nhẹ thôi, sưng cả lợi rồi."],loiHat:["Ái! Con nào cắn bà?","Rát!","Lại cắn à!","Ui da nóng!","Hỗn!","Đau, bà phun bây giờ!"],loiMat:"Bác sĩ đây á? Bé như cái tăm.",loiCho:["Nóng quá... nóng quá...","Ư... nhiệt miệng...","Ai cho bà cốc nước..."],loiNho:"Từ từ, bà chưa sẵn sàng..."};var zu={1:_c,2:Ec},$d=1550,_u={};function ce(U=1){let B=zu[U];return{...B,dh:_u[U]||=new $r(B.khoi),ham:"nhua"}}var Tc="@b2-nui-bin.bin";var Vc="@b2-ba-bin.bin";var Lc="@b2-ba-jpg.jpg";var Pc="@b2-heo-bin.bin";var wc="@b2-heo-jpg.jpg";var Qc="@b2-ha-ma-bin.bin";var Yc="@b2-ha-ma-jpg.jpg";var Dc="@b2-chui-bin.bin";var Bh="@b2-chui-jpg.jpg";var th="@b2-nhim-bin.bin";var ih="@b2-nhim-jpg.jpg";var eh="@b2-ky-nhong-bin.bin";var Uh="@b2-ky-nhong-jpg.jpg";var sh="@b2-rong-bin.bin";var nh="@b2-rong-jpg.jpg";var rh="@b2-rangkhon-bin.bin";var ah="@b2-rangkhon-jpg.jpg";var Ah="@b2-hobac-bin.bin";var dh="@b2-hobac-jpg.jpg";var oh="@b2-mienghoi-bin.bin";var ch="@b2-mienghoi-jpg.jpg";var Hi=U=>typeof U=="string"&&U[0]==="@"?self.__B[U.slice(1)]:U,Rd=U=>self.__tai2?.(U),he={nui:Tc,ba:[Vc,Lc],heo:[Pc,wc],"ha-ma":[Qc,Yc],chui:[Dc,Bh],nhim:[th,ih],"ky-nhong":[eh,Uh],rong:[sh,nh],rangkhon:[rh,ah],hobac:[Ah,dh],mienghoi:[oh,ch]};var{hypot:Ci,min:Oe,max:Ce,abs:Md,sign:ns,sin:s8,cos:n8,atan2:r8,PI:pM}=Math;function Cr(U,B={}){let t=oe[B.ham||"nhua"],i={t:0,x:U.dau[0],y:U.dau[1],vx:0,vy:0,dat:0,nx:0,ny:1,huong:1,r:{tt:"nghi",x:0,y:0,dx:0,dy:0,di:0,nx:0,ny:1,m:0,L:0,v:0,gio:0,han:0,moc:[],ve:null,trat:0},dau:[],chuong:B.chuong??-1,chua:B.chua?[...B.chua]:[],nga:B.nga||0,gio:B.gio||0,caoNhat:B.caoNhat||0,te:0,giu:!1,sk:[],xong:!1,ket:0,lung:0};if(i.chuong>=0){let e=U.chuong[i.chuong];i.x=e.x,i.y=e.y+1}return i}var hh=(U,B)=>(Bt.tam+U.chua.length*Bt.themTam)*(B.tam||1),Kr=(U,B)=>{let t=B>-.35?B+.4:B,i=Ci(U,t)||1;return[U/i,t/i]};function Sr(U,B,t,i,e,s=Bt.hoTro){let n=U.dh,r=hh(B,t),A=r8(e,i),a=null,d=o=>qc[o.m]||t.den&&o.m===jt;for(let o of[0,.2,-.2,.4,-.4,.6,-.6,.8,-.8,1,-1]){let c=A+o*s,p=n8(c),l=s8(c),I=n.tia(B.x,B.y,p,l,r),h=null,m=I?I.t:r;for(let u of U.vat){if(u.an&&u.an(B))continue;let k=u.cham(B,B.x,B.y,p,l,m);k!==null&&k<m&&(m=k,h=u)}if(h)return{x:B.x+p*m,y:B.y+l*m,dx:p,dy:l,t:m,vat:h,m:-1,duoc:!0};if(I){if(I.dx=p,I.dy=l,I.duoc=d(I),I.duoc)return I;a||(a=I)}}return a}function br(U,B,t){let i=Bt.dt,e=U.dh,s=oe[U.ham||"nhua"],n=B.r;B.t+=i,B.xong||(B.gio+=i);let r=B.te>0;r&&(B.te-=i);for(let u of U.vat)u.chay&&u.chay(B,i);let A=t.can&&!B.giu;if(B.giu=t.can,A&&n.tt==="nghi"&&!B.xong){let u=Sr(U,B,s,t.ax,t.ay,t.cham?Bt.hoTroCham:Bt.hoTro),k=Ci(t.ax,t.ay)||1;n.tt="bay",n.di=0,n.dich=u,n.dx=u?u.dx:t.ax/k,n.dy=u?u.dy:t.ay/k,n.x=B.x,n.y=B.y,B.sk.push({k:"phong"}),Md(n.dx)>.1&&(B.huong=ns(n.dx))}if(n.tt==="bay"){n.di+=Bt.bay*i;let u=n.dich,k=u?u.t:hh(B,s);if(!t.can)AU(B,"thoi");else if(n.di>=k)if(!u)AU(B,"hut"),B.sk.push({k:"hut"});else if(u.duoc)A8(U,B,s,u);else{n.x=u.x,n.y=u.y;let Z=e.phap(u.x,u.y);B.sk.push({k:"keng",x:u.x,y:u.y,nx:Z[0],ny:Z[1],m:u.m}),AU(B,"keng")}else n.x=B.x+n.dx*n.di,n.y=B.y+n.dy*n.di}else if(n.tt==="ve"){let u=B.x-n.x,k=B.y-n.y,Z=Ci(u,k),R=Bt.ve*i;Z<R+.3?n.tt="nghi":(n.x+=u/Z*R,n.y+=k/Z*R)}else if(n.tt==="can")if(!t.can)B.sk.push({k:"nha",som:n.gio/n.han}),n.vat?.nha?.(B,n),s.nhay&&!n.vat&&n.gio>.1&&B.t-(B.tNhay??-9)>.45&&(B.tNhay=B.t,B.vy=Ce(B.vy,0)*.5+s.nhay,B.dat=0,B.sk.push({k:"nhay"})),AU(B);else{n.gio+=i;let u=n.vat;if(u){let k=u.vitri(B,n);n.x=k[0],n.y=k[1],n.vx=k[2]||0,n.vy=k[3]||0}n.gio>=n.han&&d8(U,B,s)}let a=r?0:t.x||0;a&&n.tt!=="can"&&(B.huong=ns(a));let d=n.tt==="can"&&n.cang;if(B.dat>0&&!(d&&B.vy>.5)){let u=a*Bt.di,k=B.ny,Z=-B.nx,R=B.vx*k+B.vy*Z,M=Ce(-Bt.diGia*i,Oe(Bt.diGia*i,u-R))*(r?.35:1);B.vx+=k*M,B.vy+=Z*M}else if(d){let[u,k]=fr(B),Z=u-B.x,R=k-B.y,M=Ci(Z,R)||1,x=R/M,$=-Z/M,q=a*Bt.du*(s.du||1)*i;($*q<0||Md(x)>.25)&&(B.vx+=x*q,B.vy+=$*q)}else B.vx+=a*Bt.trenKhong*i*(ns(a)===ns(B.vx)&&Md(B.vx)>7?.15:1);let o=s.luon&&B.vy<0&&n.tt!=="can"&&B.dat<=0&&!r&&!t.tha;B.luon=!!o,B.vy-=Bt.g*(s.g||1)*(o?s.luon:1)*i,o&&B.vy<-7.5&&(B.vy+=(-7.5-B.vy)*Oe(1,i*5));let c=0,p=0;for(let u of U.gio){let k=u.luc(B);k&&(c+=k[0],p+=k[1])}B.gioX=c,B.gioY=p,B.vx+=c*i,B.vy+=p*i;let l=p?.75:.06;B.vx-=B.vx*l*i,B.vy-=B.vy*l*i,n.cang=!1,n.tt==="can"&&o8(U,B,i,t,s);let I=Ci(B.vx,B.vy);I>Bt.vmax&&(B.vx*=Bt.vmax/I,B.vy*=Bt.vmax/I),B.x+=B.vx*i,B.y+=B.vy*i,n.tt==="can"&&h8(B),B.dat=Ce(0,B.dat-i);for(let u=0;u<3;u++){let k=e.d(B.x,B.y)-Bt.bk;if(k>=0)break;let[Z,R]=e.phap(B.x,B.y);B.x-=Z*k,B.y-=R*k;let M=B.vx*Z+B.vy*R;if(M<0){M<-5&&B.sk.push({k:"va",v:-M,x:B.x-Z*.5,y:B.y-R*.5,nx:Z,ny:R}),R>.55&&M<-Bt.nguDau&&B.te<=0&&e.m!==sn&&(B.te=.9,B.sk.push({k:"dap",v:-M}));let x=R>.55?0:.12;B.vx-=Z*M*(1+x),B.vy-=R*M*(1+x),e.m===Bi||e.m===ni||R<.55&&(B.vx*=.995,B.vy*=.995)}if(e.m===sn&&R>.4&&M<-2.5){let x=Oe(Bt.namMax,Ce(Bt.nam,-M*.92));B.vx+=Z*x,B.vy+=R*x-Ce(0,B.vy),B.dat=0,B.te=0,B.sk.push({k:"nay",v:x,x:B.x-Z*.5,y:B.y-R*.5});break}R>.55&&(B.dat=.09,B.nx=Z,B.ny=R)}for(let u of U.lua||[])B.x>u.x0&&B.x<u.x1&&B.y>u.y0-1.6&&B.y-Bt.bk<u.muc(B.t,B.x)&&(B.y=Ce(B.y,u.muc(B.t,B.x)+Bt.bk),B.vy=Bt.bong,B.vx=B.vx*.4+(u.day||0)*((u.x0+u.x1)/2>B.x?1:-1),n.tt!=="nghi"&&(n.vat?.nha?.(B,n),AU(B)),B.giu=!0,B.te=.35,B.chay=1.6,B.sk.push({k:"bong",x:B.x,y:B.y-.5}));B.chay>0&&(B.chay-=i);for(let u of B.dau)n.tt==="can"&&n.cho===u||(u.v-=i*.3);B.dau=B.dau.filter(u=>u.v>0||u===n.cho),n.tt==="can"&&n.cho&&(n.cho.v=Oe(1,n.gio/n.han)),U.chuong.forEach((u,k)=>{k>B.chuong&&(Ci(B.x-u.x,B.y-u.y-.8)<2.1||u.tren&&B.dat>0&&B.y>u.y+.3)&&(B.chuong=k,B.sk.push({k:"chuong",i:k}))}),B.y>B.caoNhat&&(B.caoNhat=B.y);let h=U.chuong[B.chuong],m=h?h.y:U.dau[1];(B.y<m-Bt.roiXa||B.y<U.day)&&(B.nga++,B.sk.push({k:"roi",xa:m-B.y}),a8(U,B))}function a8(U,B){let t=U.chuong[B.chuong];B.x=t?t.x:U.dau[0],B.y=(t?t.y:U.dau[1])+1,B.vx=B.vy=0,B.r.tt="nghi",B.te=0,B.dau=[],B.giu=!0}function AU(U,B){U.r.tt="ve",U.r.vat=null,U.r.moc=[],U.r.cho=null,U.r.vi=B}function A8(U,B,t,i){let e=B.r;if(e.tt="can",e.gio=0,e.v=2,e.moc=[],e.vat=i.vat||null,e.m=i.m,e.cho=null,e.vx=e.vy=0,e.vat)e.x=i.x,e.y=i.y,e.nx=0,e.ny=1,e.han=e.vat.han(B,e,t),e.chun=!!e.vat.chun,e.vat.can?.(B,e);else{let s=U.dh.phap(i.x,i.y);if(e.x=i.x+s[0]*.05,e.y=i.y+s[1]*.05,e.nx=s[0],e.ny=s[1],e.chun=!!t.chun,e.han=i.m===ji?.12:i.m===ni?Bt.bang*(t.bang||1):Bt.dau*(t.dau||1),i.m!==ni){let n=B.dau.find(r=>Ci(r.x-e.x,r.y-e.y)<1.3);n?(e.gio=n.v*e.han*.8,n.x=e.x,n.y=e.y,n.nx=e.nx,n.ny=e.ny):(n={x:e.x,y:e.y,nx:e.nx,ny:e.ny,v:0},B.dau.push(n),B.dau.length>6&&B.dau.shift()),e.cho=n}}e.L=Ce(Bt.Lmin,Ci(B.x-e.x,B.y-e.y)),B.sk.push({k:"can",x:e.x,y:e.y,nx:e.nx,ny:e.ny,m:i.m,vat:e.vat?.loai})}function d8(U,B,t){let i=B.r,e=i.vat;if(e){let A=e.het(B,i);B.sk.push({k:"het",loai:e.loai,x:i.x,y:i.y,id:e.id}),A&&(B.vx=A[0],B.vy=A[1]),AU(B,"het");return}if(i.m===ni){B.sk.push({k:"tuot",x:i.x,y:i.y}),AU(B,"tuot");return}let[s,n]=Kr(i.nx,i.ny),r=(i.m===ji?Bt.hatDo:Bt.hat)*(t.hat||1);B.vx=s*r,B.vy=n*r,B.dat=0,B.lung=B.t,B.sk.push({k:"hat",x:i.x,y:i.y,dx:s,dy:n,m:i.m}),i.cho&&(i.cho.v=1),AU(B,"hat")}var fr=U=>{let B=U.r.moc;return B.length?[B[B.length-1].x,B[B.length-1].y]:[U.r.x,U.r.y]};function ph(U){let B=0,t=U.x,i=U.y;for(let e of U.moc)B+=Ci(e.x-t,e.y-i),t=e.x,i=e.y;return B}function o8(U,B,t,i,e){let s=B.r,n=U.dh,r=i.tha;!r&&!(s.vat&&s.vat.khongThu)?(s.v=Oe(Bt.thu*(e.keo||1),s.v+Bt.thuNhanh*(e.keo||1)*t),s.L=Ce(Bt.Lmin,s.L-s.v*t)):s.v=0;for(let l=0;l<2;l++){let[I,h]=fr(B),m=B.x-I,u=B.y-h,k=Ci(m,u);if(k<.5||s.moc.length>6)break;let Z=-.03,R=null,M=Math.ceil(k/.15);for(let g=2;g<M-2;g++){let f=I+m*g/M,b=h+u*g/M,J=n.d(f,b);J<Z&&(Z=J,R=[f,b])}if(!R)break;let[x,$]=R;for(let g=0;g<6;g++){let f=n.d(x,$)-.05;if(f>=-.005)break;let b=n.phap(x,$);x-=b[0]*f,$-=b[1]*f}if(Ci(x-I,$-h)<.12||Ci(x-B.x,$-B.y)<.12)break;let q=(x-I)*(B.y-$)-($-h)*(B.x-x);s.moc.push({x,y:$,ben:ns(q)||1})}for(;s.moc.length;){let l=s.moc[s.moc.length-1],I=s.moc.length>1?s.moc[s.moc.length-2]:s,h=(l.x-I.x)*(B.y-l.y)-(l.y-I.y)*(B.x-l.x);if(ns(h)!==l.ben&&!c8(n,I,B))s.moc.pop();else break}let[A,a]=fr(B),d=A-B.x,o=a-B.y,c=Ci(d,o)||1e-6,p=Ce(.15,s.L-ph(s));if(c>p-.02){s.cang=!0;let l=d/c,I=o/c,h=(B.vx-s.vx)*l+(B.vy-s.vy)*I;if(s.chun){let m=Oe(75,(c-p)*Bt.chun)-h*Bt.chunCan;m>0&&(B.vx+=l*m*t,B.vy+=I*m*t)}else{let m=Oe(Bt.thu*(e.keo||1)+3,r?0:s.v)+Oe(6,(c-p)*6);if(h<m){let u=Oe(m-h,h<0?1e9:60*t);B.vx+=l*u,B.vy+=I*u}}}}function c8(U,B,t){let i=t.x-B.x,e=t.y-B.y,s=Ci(i,e),n=Math.ceil(s/.15);for(let r=2;r<n-2;r++)if(U.d(B.x+i*r/n,B.y+e*r/n)<-.03)return!0;return!1}function h8(U){let B=U.r;if(B.chun)return;let[t,i]=fr(U),e=t-U.x,s=i-U.y,n=Ci(e,s),r=Ce(.15,B.L-ph(B));if(n>r+.6){let A=(n-r-.6)/n;U.x+=e*A,U.y+=s*A}}var Wa="187";var e0=0,co=1,U0=2;var EU=1,s0=2,Xs=3,MU=0,Lt=1,Rt=2,TU=0,Fs=1,ho=2,po=3,lo=4,va=5;var VU=100,n0=101,r0=102,a0=103,A0=104,d0=200,Ha=201,o0=202,c0=203,mo=204,wn=205,h0=206,p0=207,l0=208,m0=209,u0=210,k0=211,x0=212,Z0=213,I0=214,ra=0,aa=1,Aa=2,Rs=3,da=4,oa=5,ca=6,ha=7,uo=0,$0=1,R0=2,Ue=0,ko=1,xo=2,Zo=3,Io=4,$o=5,Ro=6,Mo=7,Yd="attached",M0="detached",go=300,LU=301,ys=302,Ea=303,Ta=304,Ms=1e3,Se=1001,pa=1002,Ai=1003,g0=1004;var Qn=1005;var li=1006,Va=1007;var Ie=1008;var Xi=1009,qo=1010,fo=1011,Os=1012,La=1013,wi=1014,Qi=1015,Ii=1016,Pa=1017,wa=1018,PU=1020,Co=35902,Ko=35899,So=1021,bo=1022,se=1023,Le=1026,Qe=1027,Qa=1028,Ya=1029,gU=1030,Da=1031;var BA=1033,Yn=33776,Dn=33777,Br=33778,tr=33779,tA=35840,iA=35841,eA=35842,UA=35843,sA=36196,nA=37492,rA=37496,aA=37488,AA=37489,ir=37490,dA=37491,oA=37808,cA=37809,hA=37810,pA=37811,lA=37812,mA=37813,uA=37814,kA=37815,xA=37816,ZA=37817,IA=37818,$A=37819,RA=37820,MA=37821,gA=36492,qA=36494,fA=36495,CA=36283,KA=36284,er=36285,SA=36286;var xn=2300,la=2301,Ua=2302,Dd=2303,Bo=2400,to=2401,io=2402;var q0=3200;var bA=0,f0=1,Ye="",Ki="srgb",_U="srgb-linear",Zn="linear",bt="srgb";var sa=7680;var C0=519,K0=512,S0=513,b0=514,No=515,N0=516,J0=517,Jo=518,Go=519,jo=35044;var zo="300 es",te=2e3,gs=2001;function p8(U){for(let B=U.length-1;B>=0;--B)if(U[B]>=65535)return!0;return!1}function l8(U){return ArrayBuffer.isView(U)&&!(U instanceof DataView)}function qs(U){return document.createElementNS("http://www.w3.org/1999/xhtml",U)}function G0(){let U=qs("canvas");return U.style.display="block",U}var lh={},fs=null;function _o(...U){let B="THREE."+U.shift();fs?fs("log",B,...U):console.log(B,...U)}function j0(U){let B=U[0];if(typeof B=="string"&&B.startsWith("TSL:")){let t=U[1];t&&t.isStackTrace?U[0]+=" "+t.getLocation():U[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return U}function QB(...U){U=j0(U);let B="THREE."+U.shift();if(fs)fs("warn",B,...U);else{let t=U[0];t&&t.isStackTrace?console.warn(t.getError(B)):console.warn(B,...U)}}function tt(...U){U=j0(U);let B="THREE."+U.shift();if(fs)fs("error",B,...U);else{let t=U[0];t&&t.isStackTrace?console.error(t.getError(B)):console.error(B,...U)}}function mn(...U){let B=U.join(" ");B in lh||(lh[B]=!0,QB(...U))}function z0(U,B,t){return new Promise(function(i,e){function s(){switch(U.clientWaitSync(B,U.SYNC_FLUSH_COMMANDS_BIT,0)){case U.WAIT_FAILED:e();break;case U.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var _0={[ra]:ra,[Aa]:ca,[da]:da,[Rs]:oa,[aa]:aa,[ca]:Aa,[ha]:ha,[oa]:Rs},be=class{addEventListener(B,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[B]===void 0&&(i[B]=[]),i[B].indexOf(t)===-1&&i[B].push(t)}hasEventListener(B,t){let i=this._listeners;return i===void 0?!1:i[B]!==void 0&&i[B].indexOf(t)!==-1}removeEventListener(B,t){let i=this._listeners;if(i===void 0)return;let e=i[B];if(e!==void 0){let s=e.indexOf(t);s!==-1&&e.splice(s,1)}}dispatchEvent(B){let t=this._listeners;if(t===void 0)return;let i=t[B.type];if(i!==void 0){B.target=this;let e=i.slice(0);for(let s=0,n=e.length;s<n;s++)e[s].call(this,B);B.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gd=Math.PI/180,ma=180/Math.PI;function De(){let U=Math.random()*4294967295|0,B=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xi[U&255]+xi[U>>8&255]+xi[U>>16&255]+xi[U>>24&255]+"-"+xi[B&255]+xi[B>>8&255]+"-"+xi[B>>16&15|64]+xi[B>>24&255]+"-"+xi[t&63|128]+xi[t>>8&255]+"-"+xi[t>>16&255]+xi[t>>24&255]+xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function kt(U,B,t){return Math.max(B,Math.min(t,U))}function m8(U,B){return(U%B+B)%B}function qd(U,B,t){return(1-t)*U+t*B}function X0(U){return Math.pow(2,Math.floor(Math.log(U)/Math.LN2))}function Xo(U){switch(U.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function u8(U,B){if(B.constructor===Float32Array)return U;let t=Xo(B);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(U/t,-1)}function k8(U,B){if(B.constructor===Float32Array)return U;let t=Xo(B);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(U*t)}var pB=class{static{this.prototype.isVector2=!0}constructor(B=0,t=0){this.x=B,this.y=t}get width(){return this.x}set width(B){this.x=B}get height(){return this.y}set height(B){this.y=B}set(B,t){return this.x=B,this.y=t,this}setScalar(B){return this.x=B,this.y=B,this}setX(B){return this.x=B,this}setY(B){return this.y=B,this}setComponent(B,t){switch(B){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+B)}return this}getComponent(B){switch(B){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+B)}}clone(){return new this.constructor(this.x,this.y)}copy(B){return this.x=B.x,this.y=B.y,this}add(B){return this.x+=B.x,this.y+=B.y,this}addScalar(B){return this.x+=B,this.y+=B,this}addVectors(B,t){return this.x=B.x+t.x,this.y=B.y+t.y,this}addScaledVector(B,t){return this.x+=B.x*t,this.y+=B.y*t,this}sub(B){return this.x-=B.x,this.y-=B.y,this}subScalar(B){return this.x-=B,this.y-=B,this}subVectors(B,t){return this.x=B.x-t.x,this.y=B.y-t.y,this}multiply(B){return this.x*=B.x,this.y*=B.y,this}multiplyScalar(B){return this.x*=B,this.y*=B,this}divide(B){return this.x/=B.x,this.y/=B.y,this}divideScalar(B){return this.multiplyScalar(1/B)}applyMatrix3(B){let t=this.x,i=this.y,e=B.elements;return this.x=e[0]*t+e[3]*i+e[6],this.y=e[1]*t+e[4]*i+e[7],this}min(B){return this.x=Math.min(this.x,B.x),this.y=Math.min(this.y,B.y),this}max(B){return this.x=Math.max(this.x,B.x),this.y=Math.max(this.y,B.y),this}clamp(B,t){return this.x=kt(this.x,B.x,t.x),this.y=kt(this.y,B.y,t.y),this}clampScalar(B,t){return this.x=kt(this.x,B,t),this.y=kt(this.y,B,t),this}clampLength(B,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(kt(i,B,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(B){return this.x*B.x+this.y*B.y}cross(B){return this.x*B.y-this.y*B.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(B){let t=Math.sqrt(this.lengthSq()*B.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(B)/t;return Math.acos(kt(i,-1,1))}distanceTo(B){return Math.sqrt(this.distanceToSquared(B))}distanceToSquared(B){let t=this.x-B.x,i=this.y-B.y;return t*t+i*i}manhattanDistanceTo(B){return Math.abs(this.x-B.x)+Math.abs(this.y-B.y)}setLength(B){return this.normalize().multiplyScalar(B)}lerp(B,t){return this.x+=(B.x-this.x)*t,this.y+=(B.y-this.y)*t,this}lerpVectors(B,t,i){return this.x=B.x+(t.x-B.x)*i,this.y=B.y+(t.y-B.y)*i,this}equals(B){return B.x===this.x&&B.y===this.y}fromArray(B,t=0){return this.x=B[t],this.y=B[t+1],this}toArray(B=[],t=0){return B[t]=this.x,B[t+1]=this.y,B}fromBufferAttribute(B,t){return this.x=B.getX(t),this.y=B.getY(t),this}rotateAround(B,t){let i=Math.cos(t),e=Math.sin(t),s=this.x-B.x,n=this.y-B.y;return this.x=s*i-n*e+B.x,this.y=s*e+n*i+B.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(B=0,t=0,i=0,e=1){this.isQuaternion=!0,this._x=B,this._y=t,this._z=i,this._w=e}static slerpFlat(B,t,i,e,s,n,r){let A=i[e+0],a=i[e+1],d=i[e+2],o=i[e+3],c=s[n+0],p=s[n+1],l=s[n+2],I=s[n+3];if(o!==I||A!==c||a!==p||d!==l){let h=A*c+a*p+d*l+o*I;h<0&&(c=-c,p=-p,l=-l,I=-I,h=-h);let m=1-r;if(h<.9995){let u=Math.acos(h),k=Math.sin(u);m=Math.sin(m*u)/k,r=Math.sin(r*u)/k,A=A*m+c*r,a=a*m+p*r,d=d*m+l*r,o=o*m+I*r}else{A=A*m+c*r,a=a*m+p*r,d=d*m+l*r,o=o*m+I*r;let u=1/Math.sqrt(A*A+a*a+d*d+o*o);A*=u,a*=u,d*=u,o*=u}}B[t]=A,B[t+1]=a,B[t+2]=d,B[t+3]=o}static multiplyQuaternionsFlat(B,t,i,e,s,n){let r=i[e],A=i[e+1],a=i[e+2],d=i[e+3],o=s[n],c=s[n+1],p=s[n+2],l=s[n+3];return B[t]=r*l+d*o+A*p-a*c,B[t+1]=A*l+d*c+a*o-r*p,B[t+2]=a*l+d*p+r*c-A*o,B[t+3]=d*l-r*o-A*c-a*p,B}get x(){return this._x}set x(B){this._x=B,this._onChangeCallback()}get y(){return this._y}set y(B){this._y=B,this._onChangeCallback()}get z(){return this._z}set z(B){this._z=B,this._onChangeCallback()}get w(){return this._w}set w(B){this._w=B,this._onChangeCallback()}set(B,t,i,e){return this._x=B,this._y=t,this._z=i,this._w=e,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(B){return this._x=B.x,this._y=B.y,this._z=B.z,this._w=B.w,this._onChangeCallback(),this}setFromEuler(B,t=!0){let i=B._x,e=B._y,s=B._z,n=B._order,r=Math.cos,A=Math.sin,a=r(i/2),d=r(e/2),o=r(s/2),c=A(i/2),p=A(e/2),l=A(s/2);switch(n){case"XYZ":this._x=c*d*o+a*p*l,this._y=a*p*o-c*d*l,this._z=a*d*l+c*p*o,this._w=a*d*o-c*p*l;break;case"YXZ":this._x=c*d*o+a*p*l,this._y=a*p*o-c*d*l,this._z=a*d*l-c*p*o,this._w=a*d*o+c*p*l;break;case"ZXY":this._x=c*d*o-a*p*l,this._y=a*p*o+c*d*l,this._z=a*d*l+c*p*o,this._w=a*d*o-c*p*l;break;case"ZYX":this._x=c*d*o-a*p*l,this._y=a*p*o+c*d*l,this._z=a*d*l-c*p*o,this._w=a*d*o+c*p*l;break;case"YZX":this._x=c*d*o+a*p*l,this._y=a*p*o+c*d*l,this._z=a*d*l-c*p*o,this._w=a*d*o-c*p*l;break;case"XZY":this._x=c*d*o-a*p*l,this._y=a*p*o-c*d*l,this._z=a*d*l+c*p*o,this._w=a*d*o+c*p*l;break;default:QB("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(B,t){let i=t/2,e=Math.sin(i);return this._x=B.x*e,this._y=B.y*e,this._z=B.z*e,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(B){let t=B.elements,i=t[0],e=t[4],s=t[8],n=t[1],r=t[5],A=t[9],a=t[2],d=t[6],o=t[10],c=i+r+o;if(c>0){let p=.5/Math.sqrt(c+1);this._w=.25/p,this._x=(d-A)*p,this._y=(s-a)*p,this._z=(n-e)*p}else if(i>r&&i>o){let p=2*Math.sqrt(1+i-r-o);this._w=(d-A)/p,this._x=.25*p,this._y=(e+n)/p,this._z=(s+a)/p}else if(r>o){let p=2*Math.sqrt(1+r-i-o);this._w=(s-a)/p,this._x=(e+n)/p,this._y=.25*p,this._z=(A+d)/p}else{let p=2*Math.sqrt(1+o-i-r);this._w=(n-e)/p,this._x=(s+a)/p,this._y=(A+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(B,t){let i=B.dot(t)+1;return i<1e-8?(i=0,Math.abs(B.x)>Math.abs(B.z)?(this._x=-B.y,this._y=B.x,this._z=0,this._w=i):(this._x=0,this._y=-B.z,this._z=B.y,this._w=i)):(this._x=B.y*t.z-B.z*t.y,this._y=B.z*t.x-B.x*t.z,this._z=B.x*t.y-B.y*t.x,this._w=i),this.normalize()}angleTo(B){return 2*Math.acos(Math.abs(kt(this.dot(B),-1,1)))}rotateTowards(B,t){let i=this.angleTo(B);if(i===0)return this;let e=Math.min(1,t/i);return this.slerp(B,e),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(B){return this._x*B._x+this._y*B._y+this._z*B._z+this._w*B._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let B=this.length();return B===0?(this._x=0,this._y=0,this._z=0,this._w=1):(B=1/B,this._x=this._x*B,this._y=this._y*B,this._z=this._z*B,this._w=this._w*B),this._onChangeCallback(),this}multiply(B){return this.multiplyQuaternions(this,B)}premultiply(B){return this.multiplyQuaternions(B,this)}multiplyQuaternions(B,t){let i=B._x,e=B._y,s=B._z,n=B._w,r=t._x,A=t._y,a=t._z,d=t._w;return this._x=i*d+n*r+e*a-s*A,this._y=e*d+n*A+s*r-i*a,this._z=s*d+n*a+i*A-e*r,this._w=n*d-i*r-e*A-s*a,this._onChangeCallback(),this}slerp(B,t){let i=B._x,e=B._y,s=B._z,n=B._w,r=this.dot(B);r<0&&(i=-i,e=-e,s=-s,n=-n,r=-r);let A=1-t;if(r<.9995){let a=Math.acos(r),d=Math.sin(a);A=Math.sin(A*a)/d,t=Math.sin(t*a)/d,this._x=this._x*A+i*t,this._y=this._y*A+e*t,this._z=this._z*A+s*t,this._w=this._w*A+n*t,this._onChangeCallback()}else this._x=this._x*A+i*t,this._y=this._y*A+e*t,this._z=this._z*A+s*t,this._w=this._w*A+n*t,this.normalize();return this}slerpQuaternions(B,t,i){return this.copy(B).slerp(t,i)}random(){let B=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),e=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(e*Math.sin(B),e*Math.cos(B),s*Math.sin(t),s*Math.cos(t))}equals(B){return B._x===this._x&&B._y===this._y&&B._z===this._z&&B._w===this._w}fromArray(B,t=0){return this._x=B[t],this._y=B[t+1],this._z=B[t+2],this._w=B[t+3],this._onChangeCallback(),this}toArray(B=[],t=0){return B[t]=this._x,B[t+1]=this._y,B[t+2]=this._z,B[t+3]=this._w,B}fromBufferAttribute(B,t){return this._x=B.getX(t),this._y=B.getY(t),this._z=B.getZ(t),this._w=B.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(B){return this._onChangeCallback=B,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(B=0,t=0,i=0){this.x=B,this.y=t,this.z=i}set(B,t,i){return i===void 0&&(i=this.z),this.x=B,this.y=t,this.z=i,this}setScalar(B){return this.x=B,this.y=B,this.z=B,this}setX(B){return this.x=B,this}setY(B){return this.y=B,this}setZ(B){return this.z=B,this}setComponent(B,t){switch(B){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+B)}return this}getComponent(B){switch(B){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+B)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(B){return this.x=B.x,this.y=B.y,this.z=B.z,this}add(B){return this.x+=B.x,this.y+=B.y,this.z+=B.z,this}addScalar(B){return this.x+=B,this.y+=B,this.z+=B,this}addVectors(B,t){return this.x=B.x+t.x,this.y=B.y+t.y,this.z=B.z+t.z,this}addScaledVector(B,t){return this.x+=B.x*t,this.y+=B.y*t,this.z+=B.z*t,this}sub(B){return this.x-=B.x,this.y-=B.y,this.z-=B.z,this}subScalar(B){return this.x-=B,this.y-=B,this.z-=B,this}subVectors(B,t){return this.x=B.x-t.x,this.y=B.y-t.y,this.z=B.z-t.z,this}multiply(B){return this.x*=B.x,this.y*=B.y,this.z*=B.z,this}multiplyScalar(B){return this.x*=B,this.y*=B,this.z*=B,this}multiplyVectors(B,t){return this.x=B.x*t.x,this.y=B.y*t.y,this.z=B.z*t.z,this}applyEuler(B){return this.applyQuaternion(mh.setFromEuler(B))}applyAxisAngle(B,t){return this.applyQuaternion(mh.setFromAxisAngle(B,t))}applyMatrix3(B){let t=this.x,i=this.y,e=this.z,s=B.elements;return this.x=s[0]*t+s[3]*i+s[6]*e,this.y=s[1]*t+s[4]*i+s[7]*e,this.z=s[2]*t+s[5]*i+s[8]*e,this}applyNormalMatrix(B){return this.applyMatrix3(B).normalize()}applyMatrix4(B){let t=this.x,i=this.y,e=this.z,s=B.elements,n=1/(s[3]*t+s[7]*i+s[11]*e+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*e+s[12])*n,this.y=(s[1]*t+s[5]*i+s[9]*e+s[13])*n,this.z=(s[2]*t+s[6]*i+s[10]*e+s[14])*n,this}applyQuaternion(B){let t=this.x,i=this.y,e=this.z,s=B.x,n=B.y,r=B.z,A=B.w,a=2*(n*e-r*i),d=2*(r*t-s*e),o=2*(s*i-n*t);return this.x=t+A*a+n*o-r*d,this.y=i+A*d+r*a-s*o,this.z=e+A*o+s*d-n*a,this}project(B){return this.applyMatrix4(B.matrixWorldInverse).applyMatrix4(B.projectionMatrix)}unproject(B){return this.applyMatrix4(B.projectionMatrixInverse).applyMatrix4(B.matrixWorld)}transformDirection(B){let t=this.x,i=this.y,e=this.z,s=B.elements;return this.x=s[0]*t+s[4]*i+s[8]*e,this.y=s[1]*t+s[5]*i+s[9]*e,this.z=s[2]*t+s[6]*i+s[10]*e,this.normalize()}divide(B){return this.x/=B.x,this.y/=B.y,this.z/=B.z,this}divideScalar(B){return this.multiplyScalar(1/B)}min(B){return this.x=Math.min(this.x,B.x),this.y=Math.min(this.y,B.y),this.z=Math.min(this.z,B.z),this}max(B){return this.x=Math.max(this.x,B.x),this.y=Math.max(this.y,B.y),this.z=Math.max(this.z,B.z),this}clamp(B,t){return this.x=kt(this.x,B.x,t.x),this.y=kt(this.y,B.y,t.y),this.z=kt(this.z,B.z,t.z),this}clampScalar(B,t){return this.x=kt(this.x,B,t),this.y=kt(this.y,B,t),this.z=kt(this.z,B,t),this}clampLength(B,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(kt(i,B,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(B){return this.x*B.x+this.y*B.y+this.z*B.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(B){return this.normalize().multiplyScalar(B)}lerp(B,t){return this.x+=(B.x-this.x)*t,this.y+=(B.y-this.y)*t,this.z+=(B.z-this.z)*t,this}lerpVectors(B,t,i){return this.x=B.x+(t.x-B.x)*i,this.y=B.y+(t.y-B.y)*i,this.z=B.z+(t.z-B.z)*i,this}cross(B){return this.crossVectors(this,B)}crossVectors(B,t){let i=B.x,e=B.y,s=B.z,n=t.x,r=t.y,A=t.z;return this.x=e*A-s*r,this.y=s*n-i*A,this.z=i*r-e*n,this}projectOnVector(B){let t=B.lengthSq();if(t===0)return this.set(0,0,0);let i=B.dot(this)/t;return this.copy(B).multiplyScalar(i)}projectOnPlane(B){return fd.copy(this).projectOnVector(B),this.sub(fd)}reflect(B){return this.sub(fd.copy(B).multiplyScalar(2*this.dot(B)))}angleTo(B){let t=Math.sqrt(this.lengthSq()*B.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(B)/t;return Math.acos(kt(i,-1,1))}distanceTo(B){return Math.sqrt(this.distanceToSquared(B))}distanceToSquared(B){let t=this.x-B.x,i=this.y-B.y,e=this.z-B.z;return t*t+i*i+e*e}manhattanDistanceTo(B){return Math.abs(this.x-B.x)+Math.abs(this.y-B.y)+Math.abs(this.z-B.z)}setFromSpherical(B){return this.setFromSphericalCoords(B.radius,B.phi,B.theta)}setFromSphericalCoords(B,t,i){let e=Math.sin(t)*B;return this.x=e*Math.sin(i),this.y=Math.cos(t)*B,this.z=e*Math.cos(i),this}setFromCylindrical(B){return this.setFromCylindricalCoords(B.radius,B.theta,B.y)}setFromCylindricalCoords(B,t,i){return this.x=B*Math.sin(t),this.y=i,this.z=B*Math.cos(t),this}setFromMatrixPosition(B){let t=B.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(B){let t=this.setFromMatrixColumn(B,0).length(),i=this.setFromMatrixColumn(B,1).length(),e=this.setFromMatrixColumn(B,2).length();return this.x=t,this.y=i,this.z=e,this}setFromMatrixColumn(B,t){return this.fromArray(B.elements,t*4)}setFromMatrix3Column(B,t){return this.fromArray(B.elements,t*3)}setFromEuler(B){return this.x=B._x,this.y=B._y,this.z=B._z,this}setFromColor(B){return this.x=B.r,this.y=B.g,this.z=B.b,this}equals(B){return B.x===this.x&&B.y===this.y&&B.z===this.z}fromArray(B,t=0){return this.x=B[t],this.y=B[t+1],this.z=B[t+2],this}toArray(B=[],t=0){return B[t]=this.x,B[t+1]=this.y,B[t+2]=this.z,B}fromBufferAttribute(B,t){return this.x=B.getX(t),this.y=B.getY(t),this.z=B.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let B=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(B),this.y=t,this.z=i*Math.sin(B),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fd=new F,mh=new Qt,nt=class{static{this.prototype.isMatrix3=!0}constructor(B,t,i,e,s,n,r,A,a){this.elements=[1,0,0,0,1,0,0,0,1],B!==void 0&&this.set(B,t,i,e,s,n,r,A,a)}set(B,t,i,e,s,n,r,A,a){let d=this.elements;return d[0]=B,d[1]=e,d[2]=r,d[3]=t,d[4]=s,d[5]=A,d[6]=i,d[7]=n,d[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(B){let t=this.elements,i=B.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(B,t,i){return B.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(B){let t=B.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(B){return this.multiplyMatrices(this,B)}premultiply(B){return this.multiplyMatrices(B,this)}multiplyMatrices(B,t){let i=B.elements,e=t.elements,s=this.elements,n=i[0],r=i[3],A=i[6],a=i[1],d=i[4],o=i[7],c=i[2],p=i[5],l=i[8],I=e[0],h=e[3],m=e[6],u=e[1],k=e[4],Z=e[7],R=e[2],M=e[5],x=e[8];return s[0]=n*I+r*u+A*R,s[3]=n*h+r*k+A*M,s[6]=n*m+r*Z+A*x,s[1]=a*I+d*u+o*R,s[4]=a*h+d*k+o*M,s[7]=a*m+d*Z+o*x,s[2]=c*I+p*u+l*R,s[5]=c*h+p*k+l*M,s[8]=c*m+p*Z+l*x,this}multiplyScalar(B){let t=this.elements;return t[0]*=B,t[3]*=B,t[6]*=B,t[1]*=B,t[4]*=B,t[7]*=B,t[2]*=B,t[5]*=B,t[8]*=B,this}determinant(){let B=this.elements,t=B[0],i=B[1],e=B[2],s=B[3],n=B[4],r=B[5],A=B[6],a=B[7],d=B[8];return t*n*d-t*r*a-i*s*d+i*r*A+e*s*a-e*n*A}invert(){let B=this.elements,t=B[0],i=B[1],e=B[2],s=B[3],n=B[4],r=B[5],A=B[6],a=B[7],d=B[8],o=d*n-r*a,c=r*A-d*s,p=a*s-n*A,l=t*o+i*c+e*p;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/l;return B[0]=o*I,B[1]=(e*a-d*i)*I,B[2]=(r*i-e*n)*I,B[3]=c*I,B[4]=(d*t-e*A)*I,B[5]=(e*s-r*t)*I,B[6]=p*I,B[7]=(i*A-a*t)*I,B[8]=(n*t-i*s)*I,this}transpose(){let B,t=this.elements;return B=t[1],t[1]=t[3],t[3]=B,B=t[2],t[2]=t[6],t[6]=B,B=t[5],t[5]=t[7],t[7]=B,this}getNormalMatrix(B){return this.setFromMatrix4(B).invert().transpose()}transposeIntoArray(B){let t=this.elements;return B[0]=t[0],B[1]=t[3],B[2]=t[6],B[3]=t[1],B[4]=t[4],B[5]=t[7],B[6]=t[2],B[7]=t[5],B[8]=t[8],this}setUvTransform(B,t,i,e,s,n,r){let A=Math.cos(s),a=Math.sin(s);return this.set(i*A,i*a,-i*(A*n+a*r)+n+B,-e*a,e*A,-e*(-a*n+A*r)+r+t,0,0,1),this}scale(B,t){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cd.makeScale(B,t)),this}rotate(B){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cd.makeRotation(-B)),this}translate(B,t){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cd.makeTranslation(B,t)),this}makeTranslation(B,t){return B.isVector2?this.set(1,0,B.x,0,1,B.y,0,0,1):this.set(1,0,B,0,1,t,0,0,1),this}makeRotation(B){let t=Math.cos(B),i=Math.sin(B);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(B,t){return this.set(B,0,0,0,t,0,0,0,1),this}equals(B){let t=this.elements,i=B.elements;for(let e=0;e<9;e++)if(t[e]!==i[e])return!1;return!0}fromArray(B,t=0){for(let i=0;i<9;i++)this.elements[i]=B[i+t];return this}toArray(B=[],t=0){let i=this.elements;return B[t]=i[0],B[t+1]=i[1],B[t+2]=i[2],B[t+3]=i[3],B[t+4]=i[4],B[t+5]=i[5],B[t+6]=i[6],B[t+7]=i[7],B[t+8]=i[8],B}clone(){return new this.constructor().fromArray(this.elements)}},Cd=new nt,uh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x8(){let U={enabled:!0,workingColorSpace:_U,spaces:{},convert:function(e,s,n){return this.enabled===!1||s===n||!s||!n||(this.spaces[s].transfer===bt&&(e.r=Ve(e.r),e.g=Ve(e.g),e.b=Ve(e.b)),this.spaces[s].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[s].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===bt&&(e.r=$s(e.r),e.g=$s(e.g),e.b=$s(e.b))),e},workingToColorSpace:function(e,s){return this.convert(e,this.workingColorSpace,s)},colorSpaceToWorking:function(e,s){return this.convert(e,s,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===Ye?Zn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(e,s=this.workingColorSpace){return e.fromArray(this.spaces[s].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,s,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},B=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return U.define({[_U]:{primaries:B,whitePoint:i,transfer:Zn,toXYZ:uh,fromXYZ:kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ki},outputColorSpaceConfig:{drawingBufferColorSpace:Ki}},[Ki]:{primaries:B,whitePoint:i,transfer:bt,toXYZ:uh,fromXYZ:kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ki}}}),U}var $t=x8();function Ve(U){return U<.04045?U*.0773993808:Math.pow(U*.9478672986+.0521327014,2.4)}function $s(U){return U<.0031308?U*12.92:1.055*Math.pow(U,.41666)-.055}var rs,ua=class{static getDataURL(B,t="image/png"){if(/^data:/i.test(B.src)||typeof HTMLCanvasElement>"u")return B.src;let i;if(B instanceof HTMLCanvasElement)i=B;else{rs===void 0&&(rs=qs("canvas")),rs.width=B.width,rs.height=B.height;let e=rs.getContext("2d");B instanceof ImageData?e.putImageData(B,0,0):e.drawImage(B,0,0,B.width,B.height),i=rs}return i.toDataURL(t)}static sRGBToLinear(B){if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap){let t=qs("canvas");t.width=B.width,t.height=B.height;let i=t.getContext("2d");i.drawImage(B,0,0,B.width,B.height);let e=i.getImageData(0,0,B.width,B.height),s=e.data;for(let n=0;n<s.length;n++)s[n]=Ve(s[n]/255)*255;return i.putImageData(e,0,0),t}else if(B.data){let t=B.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ve(t[i]/255)*255):t[i]=Ve(t[i]);return{data:t,width:B.width,height:B.height}}else return QB("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),B}},Z8=0,Cs=class{constructor(B=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Z8++}),this.uuid=De(),this.data=B,this.dataReady=!0,this.version=0}getSize(B){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?B.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?B.set(t.displayWidth,t.displayHeight,0):t!==null?B.set(t.width||0,t.height||0,t.depth||0):B.set(0,0,0),B}set needsUpdate(B){B===!0&&this.version++}toJSON(B){let t=B===void 0||typeof B=="string";if(!t&&B.images[this.uuid]!==void 0)return B.images[this.uuid];let i={uuid:this.uuid,url:""},e=this.data;if(e!==null){let s;if(Array.isArray(e)){s=[];for(let n=0,r=e.length;n<r;n++)e[n].isDataTexture?s.push(Kd(e[n].image)):s.push(Kd(e[n]))}else s=Kd(e);i.url=s}return t||(B.images[this.uuid]=i),i}};function Kd(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap?ua.getDataURL(U):U.data?{data:Array.from(U.data),width:U.width,height:U.height,type:U.data.constructor.name}:(QB("Texture: Unable to serialize Texture."),{})}var I8=0,Sd=new F,bi=class U extends be{constructor(B=U.DEFAULT_IMAGE,t=U.DEFAULT_MAPPING,i=Se,e=Se,s=li,n=Ie,r=se,A=Xi,a=U.DEFAULT_ANISOTROPY,d=Ye){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I8++}),this.uuid=De(),this.name="",this.source=new Cs(B),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=e,this.magFilter=s,this.minFilter=n,this.anisotropy=a,this.format=r,this.internalFormat=null,this.type=A,this.offset=new pB(0,0),this.repeat=new pB(1,1),this.center=new pB(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(B&&B.depth&&B.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sd).x}get height(){return this.source.getSize(Sd).y}get depth(){return this.source.getSize(Sd).z}get image(){return this.source.data}set image(B){this.source.data=B}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(B,t){this.updateRanges.push({start:B,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(B){return this.name=B.name,this.source=B.source,this.mipmaps=B.mipmaps.slice(0),this.mapping=B.mapping,this.channel=B.channel,this.wrapS=B.wrapS,this.wrapT=B.wrapT,this.magFilter=B.magFilter,this.minFilter=B.minFilter,this.anisotropy=B.anisotropy,this.format=B.format,this.internalFormat=B.internalFormat,this.type=B.type,this.normalized=B.normalized,this.offset.copy(B.offset),this.repeat.copy(B.repeat),this.center.copy(B.center),this.rotation=B.rotation,this.matrixAutoUpdate=B.matrixAutoUpdate,this.matrix.copy(B.matrix),this.generateMipmaps=B.generateMipmaps,this.mipmapsAutoUpdate=B.mipmapsAutoUpdate,this.premultiplyAlpha=B.premultiplyAlpha,this.flipY=B.flipY,this.unpackAlignment=B.unpackAlignment,this.colorSpace=B.colorSpace,this.renderTarget=B.renderTarget,this.isRenderTargetTexture=B.isRenderTargetTexture,this.isPMREMTexture=B.isPMREMTexture,this.isArrayTexture=B.isArrayTexture,this.userData=JSON.parse(JSON.stringify(B.userData)),this.needsUpdate=!0,this}setValues(B){for(let t in B){let i=B[t];if(i===void 0){QB(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let e=this[t];if(e===void 0){QB(`Texture.setValues(): property '${t}' does not exist.`);continue}e&&i&&e.isVector2&&i.isVector2||e&&i&&e.isVector3&&i.isVector3||e&&i&&e.isMatrix3&&i.isMatrix3?e.copy(i):this[t]=i}}toJSON(B){let t=B===void 0||typeof B=="string";if(!t&&B.textures[this.uuid]!==void 0)return B.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(B).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(B.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(B){if(this.mapping!==go)return B;if(B.applyMatrix3(this.matrix),B.x<0||B.x>1)switch(this.wrapS){case Ms:B.x=B.x-Math.floor(B.x);break;case Se:B.x=B.x<0?0:1;break;case pa:Math.abs(Math.floor(B.x)%2)===1?B.x=Math.ceil(B.x)-B.x:B.x=B.x-Math.floor(B.x);break}if(B.y<0||B.y>1)switch(this.wrapT){case Ms:B.y=B.y-Math.floor(B.y);break;case Se:B.y=B.y<0?0:1;break;case pa:Math.abs(Math.floor(B.y)%2)===1?B.y=Math.ceil(B.y)-B.y:B.y=B.y-Math.floor(B.y);break}return this.flipY&&(B.y=1-B.y),B}set needsUpdate(B){B===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(B){B===!0&&this.pmremVersion++}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=go;bi.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(B=0,t=0,i=0,e=1){this.x=B,this.y=t,this.z=i,this.w=e}get width(){return this.z}set width(B){this.z=B}get height(){return this.w}set height(B){this.w=B}set(B,t,i,e){return this.x=B,this.y=t,this.z=i,this.w=e,this}setScalar(B){return this.x=B,this.y=B,this.z=B,this.w=B,this}setX(B){return this.x=B,this}setY(B){return this.y=B,this}setZ(B){return this.z=B,this}setW(B){return this.w=B,this}setComponent(B,t){switch(B){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+B)}return this}getComponent(B){switch(B){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+B)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(B){return this.x=B.x,this.y=B.y,this.z=B.z,this.w=B.w!==void 0?B.w:1,this}add(B){return this.x+=B.x,this.y+=B.y,this.z+=B.z,this.w+=B.w,this}addScalar(B){return this.x+=B,this.y+=B,this.z+=B,this.w+=B,this}addVectors(B,t){return this.x=B.x+t.x,this.y=B.y+t.y,this.z=B.z+t.z,this.w=B.w+t.w,this}addScaledVector(B,t){return this.x+=B.x*t,this.y+=B.y*t,this.z+=B.z*t,this.w+=B.w*t,this}sub(B){return this.x-=B.x,this.y-=B.y,this.z-=B.z,this.w-=B.w,this}subScalar(B){return this.x-=B,this.y-=B,this.z-=B,this.w-=B,this}subVectors(B,t){return this.x=B.x-t.x,this.y=B.y-t.y,this.z=B.z-t.z,this.w=B.w-t.w,this}multiply(B){return this.x*=B.x,this.y*=B.y,this.z*=B.z,this.w*=B.w,this}multiplyScalar(B){return this.x*=B,this.y*=B,this.z*=B,this.w*=B,this}applyMatrix4(B){let t=this.x,i=this.y,e=this.z,s=this.w,n=B.elements;return this.x=n[0]*t+n[4]*i+n[8]*e+n[12]*s,this.y=n[1]*t+n[5]*i+n[9]*e+n[13]*s,this.z=n[2]*t+n[6]*i+n[10]*e+n[14]*s,this.w=n[3]*t+n[7]*i+n[11]*e+n[15]*s,this}divide(B){return this.x/=B.x,this.y/=B.y,this.z/=B.z,this.w/=B.w,this}divideScalar(B){return this.multiplyScalar(1/B)}setAxisAngleFromQuaternion(B){this.w=2*Math.acos(B.w);let t=Math.sqrt(1-B.w*B.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=B.x/t,this.y=B.y/t,this.z=B.z/t),this}setAxisAngleFromRotationMatrix(B){let t,i,e,s,A=B.elements,a=A[0],d=A[4],o=A[8],c=A[1],p=A[5],l=A[9],I=A[2],h=A[6],m=A[10];if(Math.abs(d-c)<.01&&Math.abs(o-I)<.01&&Math.abs(l-h)<.01){if(Math.abs(d+c)<.1&&Math.abs(o+I)<.1&&Math.abs(l+h)<.1&&Math.abs(a+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let k=(a+1)/2,Z=(p+1)/2,R=(m+1)/2,M=(d+c)/4,x=(o+I)/4,$=(l+h)/4;return k>Z&&k>R?k<.01?(i=0,e=.707106781,s=.707106781):(i=Math.sqrt(k),e=M/i,s=x/i):Z>R?Z<.01?(i=.707106781,e=0,s=.707106781):(e=Math.sqrt(Z),i=M/e,s=$/e):R<.01?(i=.707106781,e=.707106781,s=0):(s=Math.sqrt(R),i=x/s,e=$/s),this.set(i,e,s,t),this}let u=Math.sqrt((h-l)*(h-l)+(o-I)*(o-I)+(c-d)*(c-d));return Math.abs(u)<.001&&(u=1),this.x=(h-l)/u,this.y=(o-I)/u,this.z=(c-d)/u,this.w=Math.acos((a+p+m-1)/2),this}setFromMatrixPosition(B){let t=B.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(B){return this.x=Math.min(this.x,B.x),this.y=Math.min(this.y,B.y),this.z=Math.min(this.z,B.z),this.w=Math.min(this.w,B.w),this}max(B){return this.x=Math.max(this.x,B.x),this.y=Math.max(this.y,B.y),this.z=Math.max(this.z,B.z),this.w=Math.max(this.w,B.w),this}clamp(B,t){return this.x=kt(this.x,B.x,t.x),this.y=kt(this.y,B.y,t.y),this.z=kt(this.z,B.z,t.z),this.w=kt(this.w,B.w,t.w),this}clampScalar(B,t){return this.x=kt(this.x,B,t),this.y=kt(this.y,B,t),this.z=kt(this.z,B,t),this.w=kt(this.w,B,t),this}clampLength(B,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(kt(i,B,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(B){return this.x*B.x+this.y*B.y+this.z*B.z+this.w*B.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(B){return this.normalize().multiplyScalar(B)}lerp(B,t){return this.x+=(B.x-this.x)*t,this.y+=(B.y-this.y)*t,this.z+=(B.z-this.z)*t,this.w+=(B.w-this.w)*t,this}lerpVectors(B,t,i){return this.x=B.x+(t.x-B.x)*i,this.y=B.y+(t.y-B.y)*i,this.z=B.z+(t.z-B.z)*i,this.w=B.w+(t.w-B.w)*i,this}equals(B){return B.x===this.x&&B.y===this.y&&B.z===this.z&&B.w===this.w}fromArray(B,t=0){return this.x=B[t],this.y=B[t+1],this.z=B[t+2],this.w=B[t+3],this}toArray(B=[],t=0){return B[t]=this.x,B[t+1]=this.y,B[t+2]=this.z,B[t+3]=this.w,B}fromBufferAttribute(B,t){return this.x=B.getX(t),this.y=B.getY(t),this.z=B.getZ(t),this.w=B.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends be{constructor(B=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=B,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,B,t),this.scissorTest=!1,this.viewport=new ft(0,0,B,t),this.textures=[];let e=i.count;for(let s=0;s<e;s++)this.textures[s]=new bi({width:B,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(B={}){let t={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};B.mapping!==void 0&&(t.mapping=B.mapping),B.wrapS!==void 0&&(t.wrapS=B.wrapS),B.wrapT!==void 0&&(t.wrapT=B.wrapT),B.wrapR!==void 0&&(t.wrapR=B.wrapR),B.magFilter!==void 0&&(t.magFilter=B.magFilter),B.minFilter!==void 0&&(t.minFilter=B.minFilter),B.format!==void 0&&(t.format=B.format),B.type!==void 0&&(t.type=B.type),B.anisotropy!==void 0&&(t.anisotropy=B.anisotropy),B.colorSpace!==void 0&&(t.colorSpace=B.colorSpace),B.flipY!==void 0&&(t.flipY=B.flipY),B.generateMipmaps!==void 0&&(t.generateMipmaps=B.generateMipmaps),B.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=B.mipmapsAutoUpdate),B.internalFormat!==void 0&&(t.internalFormat=B.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(B){this.textures[0]=B}set depthTexture(B){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),B!==null&&B.renderTarget===null&&(B.renderTarget=this),this._depthTexture=B}get depthTexture(){return this._depthTexture}setSize(B,t,i=1){if(this.width!==B||this.height!==t||this.depth!==i){this.width=B,this.height=t,this.depth=i;for(let e=0,s=this.textures.length;e<s;e++)this.textures[e].image.width=B,this.textures[e].image.height=t,this.textures[e].image.depth=i,this.textures[e].isData3DTexture!==!0&&(this.textures[e].isArrayTexture=this.textures[e].image.depth>1);this.dispose()}this.viewport.set(0,0,B,t),this.scissor.set(0,0,B,t)}clone(){return new this.constructor().copy(this)}copy(B){this.width=B.width,this.height=B.height,this.depth=B.depth,this.scissor.copy(B.scissor),this.scissorTest=B.scissorTest,this.viewport.copy(B.viewport),this.textures.length=0;for(let t=0,i=B.textures.length;t<i;t++){this.textures[t]=B.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let e=Object.assign({},B.textures[t].image);this.textures[t].source=new Cs(e)}if(this.depthBuffer=B.depthBuffer,this.stencilBuffer=B.stencilBuffer,this.resolveColorBuffer=B.resolveColorBuffer,this.resolveDepthBuffer=B.resolveDepthBuffer,this.resolveStencilBuffer=B.resolveStencilBuffer,this.storeMultisampledColorBuffer=B.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=B.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=B.storeMultisampledStencilBuffer,B.depthTexture!==null)if(B.depthTexture.renderTarget===B){let t=B.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=B.depthTexture;else this.depthTexture=null;return this.samples=B.samples,this.multiview=B.multiview,this.useArrayDepthTexture=B.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends ka{constructor(B=1,t=1,i={}){super(B,t,i),this.isWebGLRenderTarget=!0}},In=class extends bi{constructor(B=null,t=1,i=1,e=1){super(null),this.isDataArrayTexture=!0,this.image={data:B,width:t,height:i,depth:e},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(B){return super.copy(B),this.wrapR=B.wrapR,this}addLayerUpdate(B){this.layerUpdates.add(B)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends bi{constructor(B=null,t=1,i=1,e=1){super(null),this.isData3DTexture=!0,this.image={data:B,width:t,height:i,depth:e},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(B){return super.copy(B),this.wrapR=B.wrapR,this}};var Ut=class U{static{this.prototype.isMatrix4=!0}constructor(B,t,i,e,s,n,r,A,a,d,o,c,p,l,I,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],B!==void 0&&this.set(B,t,i,e,s,n,r,A,a,d,o,c,p,l,I,h)}set(B,t,i,e,s,n,r,A,a,d,o,c,p,l,I,h){let m=this.elements;return m[0]=B,m[4]=t,m[8]=i,m[12]=e,m[1]=s,m[5]=n,m[9]=r,m[13]=A,m[2]=a,m[6]=d,m[10]=o,m[14]=c,m[3]=p,m[7]=l,m[11]=I,m[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new U().fromArray(this.elements)}copy(B){let t=this.elements,i=B.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(B){let t=this.elements,i=B.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(B){let t=B.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(B,t,i){return this.determinantAffine()===0?(B.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(B.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(B,t,i){return this.set(B.x,t.x,i.x,0,B.y,t.y,i.y,0,B.z,t.z,i.z,0,0,0,0,1),this}extractRotation(B){if(B.determinantAffine()===0)return this.identity();let t=this.elements,i=B.elements,e=1/as.setFromMatrixColumn(B,0).length(),s=1/as.setFromMatrixColumn(B,1).length(),n=1/as.setFromMatrixColumn(B,2).length();return t[0]=i[0]*e,t[1]=i[1]*e,t[2]=i[2]*e,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*n,t[9]=i[9]*n,t[10]=i[10]*n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(B){let t=this.elements,i=B.x,e=B.y,s=B.z,n=Math.cos(i),r=Math.sin(i),A=Math.cos(e),a=Math.sin(e),d=Math.cos(s),o=Math.sin(s);if(B.order==="XYZ"){let c=n*d,p=n*o,l=r*d,I=r*o;t[0]=A*d,t[4]=-A*o,t[8]=a,t[1]=p+l*a,t[5]=c-I*a,t[9]=-r*A,t[2]=I-c*a,t[6]=l+p*a,t[10]=n*A}else if(B.order==="YXZ"){let c=A*d,p=A*o,l=a*d,I=a*o;t[0]=c+I*r,t[4]=l*r-p,t[8]=n*a,t[1]=n*o,t[5]=n*d,t[9]=-r,t[2]=p*r-l,t[6]=I+c*r,t[10]=n*A}else if(B.order==="ZXY"){let c=A*d,p=A*o,l=a*d,I=a*o;t[0]=c-I*r,t[4]=-n*o,t[8]=l+p*r,t[1]=p+l*r,t[5]=n*d,t[9]=I-c*r,t[2]=-n*a,t[6]=r,t[10]=n*A}else if(B.order==="ZYX"){let c=n*d,p=n*o,l=r*d,I=r*o;t[0]=A*d,t[4]=l*a-p,t[8]=c*a+I,t[1]=A*o,t[5]=I*a+c,t[9]=p*a-l,t[2]=-a,t[6]=r*A,t[10]=n*A}else if(B.order==="YZX"){let c=n*A,p=n*a,l=r*A,I=r*a;t[0]=A*d,t[4]=I-c*o,t[8]=l*o+p,t[1]=o,t[5]=n*d,t[9]=-r*d,t[2]=-a*d,t[6]=p*o+l,t[10]=c-I*o}else if(B.order==="XZY"){let c=n*A,p=n*a,l=r*A,I=r*a;t[0]=A*d,t[4]=-o,t[8]=a*d,t[1]=c*o+I,t[5]=n*d,t[9]=p*o-l,t[2]=l*o-p,t[6]=r*d,t[10]=I*o+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(B){return this.compose($8,B,R8)}lookAt(B,t,i){let e=this.elements;return Ei.subVectors(B,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),dU.crossVectors(i,Ei),dU.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),dU.crossVectors(i,Ei)),dU.normalize(),Nr.crossVectors(Ei,dU),e[0]=dU.x,e[4]=Nr.x,e[8]=Ei.x,e[1]=dU.y,e[5]=Nr.y,e[9]=Ei.y,e[2]=dU.z,e[6]=Nr.z,e[10]=Ei.z,this}multiply(B){return this.multiplyMatrices(this,B)}premultiply(B){return this.multiplyMatrices(B,this)}multiplyMatrices(B,t){let i=B.elements,e=t.elements,s=this.elements,n=i[0],r=i[4],A=i[8],a=i[12],d=i[1],o=i[5],c=i[9],p=i[13],l=i[2],I=i[6],h=i[10],m=i[14],u=i[3],k=i[7],Z=i[11],R=i[15],M=e[0],x=e[4],$=e[8],q=e[12],g=e[1],f=e[5],b=e[9],J=e[13],S=e[2],v=e[6],j=e[10],X=e[14],W=e[3],z=e[7],O=e[11],H=e[15];return s[0]=n*M+r*g+A*S+a*W,s[4]=n*x+r*f+A*v+a*z,s[8]=n*$+r*b+A*j+a*O,s[12]=n*q+r*J+A*X+a*H,s[1]=d*M+o*g+c*S+p*W,s[5]=d*x+o*f+c*v+p*z,s[9]=d*$+o*b+c*j+p*O,s[13]=d*q+o*J+c*X+p*H,s[2]=l*M+I*g+h*S+m*W,s[6]=l*x+I*f+h*v+m*z,s[10]=l*$+I*b+h*j+m*O,s[14]=l*q+I*J+h*X+m*H,s[3]=u*M+k*g+Z*S+R*W,s[7]=u*x+k*f+Z*v+R*z,s[11]=u*$+k*b+Z*j+R*O,s[15]=u*q+k*J+Z*X+R*H,this}multiplyScalar(B){let t=this.elements;return t[0]*=B,t[4]*=B,t[8]*=B,t[12]*=B,t[1]*=B,t[5]*=B,t[9]*=B,t[13]*=B,t[2]*=B,t[6]*=B,t[10]*=B,t[14]*=B,t[3]*=B,t[7]*=B,t[11]*=B,t[15]*=B,this}determinant(){let B=this.elements,t=B[0],i=B[4],e=B[8],s=B[12],n=B[1],r=B[5],A=B[9],a=B[13],d=B[2],o=B[6],c=B[10],p=B[14],l=B[3],I=B[7],h=B[11],m=B[15],u=A*p-a*c,k=r*p-a*o,Z=r*c-A*o,R=n*p-a*d,M=n*c-A*d,x=n*o-r*d;return t*(I*u-h*k+m*Z)-i*(l*u-h*R+m*M)+e*(l*k-I*R+m*x)-s*(l*Z-I*M+h*x)}determinantAffine(){let B=this.elements,t=B[0],i=B[4],e=B[8],s=B[1],n=B[5],r=B[9],A=B[2],a=B[6],d=B[10];return t*(n*d-r*a)-i*(s*d-r*A)+e*(s*a-n*A)}transpose(){let B=this.elements,t;return t=B[1],B[1]=B[4],B[4]=t,t=B[2],B[2]=B[8],B[8]=t,t=B[6],B[6]=B[9],B[9]=t,t=B[3],B[3]=B[12],B[12]=t,t=B[7],B[7]=B[13],B[13]=t,t=B[11],B[11]=B[14],B[14]=t,this}setPosition(B,t,i){let e=this.elements;return B.isVector3?(e[12]=B.x,e[13]=B.y,e[14]=B.z):(e[12]=B,e[13]=t,e[14]=i),this}invert(){let B=this.elements,t=B[0],i=B[1],e=B[2],s=B[3],n=B[4],r=B[5],A=B[6],a=B[7],d=B[8],o=B[9],c=B[10],p=B[11],l=B[12],I=B[13],h=B[14],m=B[15],u=t*r-i*n,k=t*A-e*n,Z=t*a-s*n,R=i*A-e*r,M=i*a-s*r,x=e*a-s*A,$=d*I-o*l,q=d*h-c*l,g=d*m-p*l,f=o*h-c*I,b=o*m-p*I,J=c*m-p*h,S=u*J-k*b+Z*f+R*g-M*q+x*$;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/S;return B[0]=(r*J-A*b+a*f)*v,B[1]=(e*b-i*J-s*f)*v,B[2]=(I*x-h*M+m*R)*v,B[3]=(c*M-o*x-p*R)*v,B[4]=(A*g-n*J-a*q)*v,B[5]=(t*J-e*g+s*q)*v,B[6]=(h*Z-l*x-m*k)*v,B[7]=(d*x-c*Z+p*k)*v,B[8]=(n*b-r*g+a*$)*v,B[9]=(i*g-t*b-s*$)*v,B[10]=(l*M-I*Z+m*u)*v,B[11]=(o*Z-d*M-p*u)*v,B[12]=(r*q-n*f-A*$)*v,B[13]=(t*f-i*q+e*$)*v,B[14]=(I*k-l*R-h*u)*v,B[15]=(d*R-o*k+c*u)*v,this}scale(B){let t=this.elements,i=B.x,e=B.y,s=B.z;return t[0]*=i,t[4]*=e,t[8]*=s,t[1]*=i,t[5]*=e,t[9]*=s,t[2]*=i,t[6]*=e,t[10]*=s,t[3]*=i,t[7]*=e,t[11]*=s,this}getMaxScaleOnAxis(){let B=this.elements,t=B[0]*B[0]+B[1]*B[1]+B[2]*B[2],i=B[4]*B[4]+B[5]*B[5]+B[6]*B[6],e=B[8]*B[8]+B[9]*B[9]+B[10]*B[10];return Math.sqrt(Math.max(t,i,e))}makeTranslation(B,t,i){return B.isVector3?this.set(1,0,0,B.x,0,1,0,B.y,0,0,1,B.z,0,0,0,1):this.set(1,0,0,B,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(B){let t=Math.cos(B),i=Math.sin(B);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(B){let t=Math.cos(B),i=Math.sin(B);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(B){let t=Math.cos(B),i=Math.sin(B);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(B,t){let i=Math.cos(t),e=Math.sin(t),s=1-i,n=B.x,r=B.y,A=B.z,a=s*n,d=s*r;return this.set(a*n+i,a*r-e*A,a*A+e*r,0,a*r+e*A,d*r+i,d*A-e*n,0,a*A-e*r,d*A+e*n,s*A*A+i,0,0,0,0,1),this}makeScale(B,t,i){return this.set(B,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(B,t,i,e,s,n){return this.set(1,i,s,0,B,1,n,0,t,e,1,0,0,0,0,1),this}compose(B,t,i){let e=this.elements,s=t._x,n=t._y,r=t._z,A=t._w,a=s+s,d=n+n,o=r+r,c=s*a,p=s*d,l=s*o,I=n*d,h=n*o,m=r*o,u=A*a,k=A*d,Z=A*o,R=i.x,M=i.y,x=i.z;return e[0]=(1-(I+m))*R,e[1]=(p+Z)*R,e[2]=(l-k)*R,e[3]=0,e[4]=(p-Z)*M,e[5]=(1-(c+m))*M,e[6]=(h+u)*M,e[7]=0,e[8]=(l+k)*x,e[9]=(h-u)*x,e[10]=(1-(c+I))*x,e[11]=0,e[12]=B.x,e[13]=B.y,e[14]=B.z,e[15]=1,this}decompose(B,t,i){let e=this.elements;B.x=e[12],B.y=e[13],B.z=e[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let n=as.set(e[0],e[1],e[2]).length(),r=as.set(e[4],e[5],e[6]).length(),A=as.set(e[8],e[9],e[10]).length();s<0&&(n=-n),pe.copy(this);let a=1/n,d=1/r,o=1/A;return pe.elements[0]*=a,pe.elements[1]*=a,pe.elements[2]*=a,pe.elements[4]*=d,pe.elements[5]*=d,pe.elements[6]*=d,pe.elements[8]*=o,pe.elements[9]*=o,pe.elements[10]*=o,t.setFromRotationMatrix(pe),i.x=n,i.y=r,i.z=A,this}makePerspective(B,t,i,e,s,n,r=te,A=!1){let a=this.elements,d=2*s/(t-B),o=2*s/(i-e),c=(t+B)/(t-B),p=(i+e)/(i-e),l,I;if(A)l=s/(n-s),I=n*s/(n-s);else if(r===te)l=-(n+s)/(n-s),I=-2*n*s/(n-s);else if(r===gs)l=-n/(n-s),I=-n*s/(n-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return a[0]=d,a[4]=0,a[8]=c,a[12]=0,a[1]=0,a[5]=o,a[9]=p,a[13]=0,a[2]=0,a[6]=0,a[10]=l,a[14]=I,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(B,t,i,e,s,n,r=te,A=!1){let a=this.elements,d=2/(t-B),o=2/(i-e),c=-(t+B)/(t-B),p=-(i+e)/(i-e),l,I;if(A)l=1/(n-s),I=n/(n-s);else if(r===te)l=-2/(n-s),I=-(n+s)/(n-s);else if(r===gs)l=-1/(n-s),I=-s/(n-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return a[0]=d,a[4]=0,a[8]=0,a[12]=c,a[1]=0,a[5]=o,a[9]=0,a[13]=p,a[2]=0,a[6]=0,a[10]=l,a[14]=I,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(B){let t=this.elements,i=B.elements;for(let e=0;e<16;e++)if(t[e]!==i[e])return!1;return!0}fromArray(B,t=0){for(let i=0;i<16;i++)this.elements[i]=B[i+t];return this}toArray(B=[],t=0){let i=this.elements;return B[t]=i[0],B[t+1]=i[1],B[t+2]=i[2],B[t+3]=i[3],B[t+4]=i[4],B[t+5]=i[5],B[t+6]=i[6],B[t+7]=i[7],B[t+8]=i[8],B[t+9]=i[9],B[t+10]=i[10],B[t+11]=i[11],B[t+12]=i[12],B[t+13]=i[13],B[t+14]=i[14],B[t+15]=i[15],B}},as=new F,pe=new Ut,$8=new F(0,0,0),R8=new F(1,1,1),dU=new F,Nr=new F,Ei=new F,xh=new Ut,Zh=new Qt,mi=class U{constructor(B=0,t=0,i=0,e=U.DEFAULT_ORDER){this.isEuler=!0,this._x=B,this._y=t,this._z=i,this._order=e}get x(){return this._x}set x(B){this._x=B,this._onChangeCallback()}get y(){return this._y}set y(B){this._y=B,this._onChangeCallback()}get z(){return this._z}set z(B){this._z=B,this._onChangeCallback()}get order(){return this._order}set order(B){this._order=B,this._onChangeCallback()}set(B,t,i,e=this._order){return this._x=B,this._y=t,this._z=i,this._order=e,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(B){return this._x=B._x,this._y=B._y,this._z=B._z,this._order=B._order,this._onChangeCallback(),this}setFromRotationMatrix(B,t=this._order,i=!0){let e=B.elements,s=e[0],n=e[4],r=e[8],A=e[1],a=e[5],d=e[9],o=e[2],c=e[6],p=e[10];switch(t){case"XYZ":this._y=Math.asin(kt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(c,a),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(A,a)):(this._y=Math.atan2(-o,s),this._z=0);break;case"ZXY":this._x=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-o,p),this._z=Math.atan2(-n,a)):(this._y=0,this._z=Math.atan2(A,s));break;case"ZYX":this._y=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(A,s)):(this._x=0,this._z=Math.atan2(-n,a));break;case"YZX":this._z=Math.asin(kt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-d,a),this._y=Math.atan2(-o,s)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-kt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(c,a),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:QB("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(B,t,i){return xh.makeRotationFromQuaternion(B),this.setFromRotationMatrix(xh,t,i)}setFromVector3(B,t=this._order){return this.set(B.x,B.y,B.z,t)}reorder(B){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,B)}equals(B){return B._x===this._x&&B._y===this._y&&B._z===this._z&&B._order===this._order}fromArray(B){return this._x=B[0],this._y=B[1],this._z=B[2],B[3]!==void 0&&(this._order=B[3]),this._onChangeCallback(),this}toArray(B=[],t=0){return B[t]=this._x,B[t+1]=this._y,B[t+2]=this._z,B[t+3]=this._order,B}_onChange(B){return this._onChangeCallback=B,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(B){this.mask=(1<<B|0)>>>0}enable(B){this.mask|=1<<B|0}enableAll(){this.mask=-1}toggle(B){this.mask^=1<<B|0}disable(B){this.mask&=~(1<<B|0)}disableAll(){this.mask=0}test(B){return(this.mask&B.mask)!==0}isEnabled(B){return(this.mask&(1<<B|0))!==0}},M8=0,Ih=new F,As=new Qt,We=new Ut,Jr=new F,an=new F,g8=new F,q8=new Qt,$h=new F(1,0,0),Rh=new F(0,1,0),Mh=new F(0,0,1),gh={type:"added"},f8={type:"removed"},ds={type:"childadded",child:null},bd={type:"childremoved",child:null},Dt=class U extends be{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M8++}),this.uuid=De(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=U.DEFAULT_UP.clone();let B=new F,t=new mi,i=new Qt,e=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function n(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:B},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:e},modelViewMatrix:{value:new Ut},normalMatrix:{value:new nt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=U.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=U.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(B){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(B),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(B){return this.quaternion.premultiply(B),this}setRotationFromAxisAngle(B,t){this.quaternion.setFromAxisAngle(B,t)}setRotationFromEuler(B){this.quaternion.setFromEuler(B,!0)}setRotationFromMatrix(B){this.quaternion.setFromRotationMatrix(B)}setRotationFromQuaternion(B){this.quaternion.copy(B)}rotateOnAxis(B,t){return As.setFromAxisAngle(B,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(B,t){return As.setFromAxisAngle(B,t),this.quaternion.premultiply(As),this}rotateX(B){return this.rotateOnAxis($h,B)}rotateY(B){return this.rotateOnAxis(Rh,B)}rotateZ(B){return this.rotateOnAxis(Mh,B)}translateOnAxis(B,t){return Ih.copy(B).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(t)),this}translateX(B){return this.translateOnAxis($h,B)}translateY(B){return this.translateOnAxis(Rh,B)}translateZ(B){return this.translateOnAxis(Mh,B)}localToWorld(B){return this.updateWorldMatrix(!0,!1),B.applyMatrix4(this.matrixWorld)}worldToLocal(B){return this.updateWorldMatrix(!0,!1),B.applyMatrix4(We.copy(this.matrixWorld).invert())}lookAt(B,t,i){B.isVector3?Jr.copy(B):Jr.set(B,t,i);let e=this.parent;this.updateWorldMatrix(!0,!1),an.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?We.lookAt(an,Jr,this.up):We.lookAt(Jr,an,this.up),this.quaternion.setFromRotationMatrix(We),e&&(We.extractRotation(e.matrixWorld),As.setFromRotationMatrix(We),this.quaternion.premultiply(As.invert()))}add(B){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return B===this?(tt("Object3D.add: object can't be added as a child of itself.",B),this):(B&&B.isObject3D?(B.removeFromParent(),B.parent=this,this.children.push(B),B.dispatchEvent(gh),ds.child=B,this.dispatchEvent(ds),ds.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",B),this)}remove(B){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(B);return t!==-1&&(B.parent=null,this.children.splice(t,1),B.dispatchEvent(f8),bd.child=B,this.dispatchEvent(bd),bd.child=null),this}removeFromParent(){let B=this.parent;return B!==null&&B.remove(this),this}clear(){return this.remove(...this.children)}attach(B){return this.updateWorldMatrix(!0,!1),We.copy(this.matrixWorld).invert(),B.parent!==null&&(B.parent.updateWorldMatrix(!0,!1),We.multiply(B.parent.matrixWorld)),B.applyMatrix4(We),B.removeFromParent(),B.parent=this,this.children.push(B),B.updateWorldMatrix(!1,!0),B.dispatchEvent(gh),ds.child=B,this.dispatchEvent(ds),ds.child=null,this}getObjectById(B){return this.getObjectByProperty("id",B)}getObjectByName(B){return this.getObjectByProperty("name",B)}getObjectByProperty(B,t){if(this[B]===t)return this;for(let i=0,e=this.children.length;i<e;i++){let n=this.children[i].getObjectByProperty(B,t);if(n!==void 0)return n}}getObjectsByProperty(B,t,i=[]){this[B]===t&&i.push(this);let e=this.children;for(let s=0,n=e.length;s<n;s++)e[s].getObjectsByProperty(B,t,i);return i}getWorldPosition(B){return this.updateWorldMatrix(!0,!1),B.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(B){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(an,B,g8),B}getWorldScale(B){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(an,q8,B),B}getWorldDirection(B){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return B.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(B){B(this);let t=this.children;for(let i=0,e=t.length;i<e;i++)t[i].traverse(B)}traverseVisible(B){if(this.visible===!1)return;B(this);let t=this.children;for(let i=0,e=t.length;i<e;i++)t[i].traverseVisible(B)}traverseAncestors(B){let t=this.parent;t!==null&&(B(t),t.traverseAncestors(B))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let B=this.pivot;if(B!==null){let t=B.x,i=B.y,e=B.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*e,s[13]+=i-s[1]*t-s[5]*i-s[9]*e,s[14]+=e-s[2]*t-s[6]*i-s[10]*e}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(B){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||B)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,B=!0);let t=this.children;for(let i=0,e=t.length;i<e;i++)t[i].updateMatrixWorld(B)}updateWorldMatrix(B,t,i=!1){let e=this.parent;if(B===!0&&e!==null&&e.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let n=0,r=s.length;n<r;n++)s[n].updateWorldMatrix(!1,!0,i)}}toJSON(B){let t=B===void 0||typeof B=="string",i={};t&&(B={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let e={};e.uuid=this.uuid,e.type=this.type,e.name=this.name,e.castShadow=this.castShadow,e.receiveShadow=this.receiveShadow,e.visible=this.visible,e.frustumCulled=this.frustumCulled,e.renderOrder=this.renderOrder,e.static=this.static,e.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(e.userData=this.userData),e.layers=this.layers.mask,e.matrix=this.matrix.toArray(),e.up=this.up.toArray(),this.pivot!==null&&(e.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(e.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(e.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(e.type="InstancedMesh",e.count=this.count,e.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(e.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(e.type="BatchedMesh",e.perObjectFrustumCulled=this.perObjectFrustumCulled,e.sortObjects=this.sortObjects,e.drawRanges=this._drawRanges,e.reservedRanges=this._reservedRanges,e.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),e.instanceInfo=this._instanceInfo.map(r=>({...r})),e.availableInstanceIds=this._availableInstanceIds.slice(),e.availableGeometryIds=this._availableGeometryIds.slice(),e.nextIndexStart=this._nextIndexStart,e.nextVertexStart=this._nextVertexStart,e.geometryCount=this._geometryCount,e.maxInstanceCount=this._maxInstanceCount,e.maxVertexCount=this._maxVertexCount,e.maxIndexCount=this._maxIndexCount,e.geometryInitialized=this._geometryInitialized,e.matricesTexture=this._matricesTexture.toJSON(B),e.indirectTexture=this._indirectTexture.toJSON(B),this._colorsTexture!==null&&(e.colorsTexture=this._colorsTexture.toJSON(B)),this.boundingSphere!==null&&(e.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(e.boundingBox=this.boundingBox.toJSON()));function s(r,A){return r[A.uuid]===void 0&&(r[A.uuid]=A.toJSON(B)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?e.background=this.background.toJSON():this.background.isTexture&&(e.background=this.background.toJSON(B).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(e.environment=this.environment.toJSON(B).uuid);else if(this.isMesh||this.isLine||this.isPoints){e.geometry=s(B.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let A=r.shapes;if(Array.isArray(A))for(let a=0,d=A.length;a<d;a++){let o=A[a];s(B.shapes,o)}else s(B.shapes,A)}}if(this.isSkinnedMesh&&(e.bindMode=this.bindMode,e.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(B.skeletons,this.skeleton),e.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let A=0,a=this.material.length;A<a;A++)r.push(s(B.materials,this.material[A]));e.material=r}else e.material=s(B.materials,this.material);if(this.children.length>0){e.children=[];for(let r=0;r<this.children.length;r++)e.children.push(this.children[r].toJSON(B).object)}if(this.animations.length>0){e.animations=[];for(let r=0;r<this.animations.length;r++){let A=this.animations[r];e.animations.push(s(B.animations,A))}}if(t){let r=n(B.geometries),A=n(B.materials),a=n(B.textures),d=n(B.images),o=n(B.shapes),c=n(B.skeletons),p=n(B.animations),l=n(B.nodes);r.length>0&&(i.geometries=r),A.length>0&&(i.materials=A),a.length>0&&(i.textures=a),d.length>0&&(i.images=d),o.length>0&&(i.shapes=o),c.length>0&&(i.skeletons=c),p.length>0&&(i.animations=p),l.length>0&&(i.nodes=l)}return i.object=e,i;function n(r){let A=[];for(let a in r){let d=r[a];delete d.metadata,A.push(d)}return A}}clone(B){return new this.constructor().copy(this,B)}copy(B,t=!0){if(this.name=B.name,this.up.copy(B.up),this.position.copy(B.position),this.rotation.order=B.rotation.order,this.quaternion.copy(B.quaternion),this.scale.copy(B.scale),this.pivot=B.pivot!==null?B.pivot.clone():null,this.matrix.copy(B.matrix),this.matrixWorld.copy(B.matrixWorld),this.matrixAutoUpdate=B.matrixAutoUpdate,this.matrixWorldAutoUpdate=B.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=B.matrixWorldNeedsUpdate,this.layers.mask=B.layers.mask,this.visible=B.visible,this.castShadow=B.castShadow,this.receiveShadow=B.receiveShadow,this.frustumCulled=B.frustumCulled,this.renderOrder=B.renderOrder,this.static=B.static,this.animations=B.animations.slice(),this.userData=JSON.parse(JSON.stringify(B.userData)),t===!0)for(let i=0;i<B.children.length;i++){let e=B.children[i];this.add(e.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Dt.DEFAULT_UP=new F(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},C8={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(B){return this._targetRay!==null&&this._targetRay.dispatchEvent(B),this._grip!==null&&this._grip.dispatchEvent(B),this._hand!==null&&this._hand.dispatchEvent(B),this}connect(B){if(B&&B.hand){let t=this._hand;if(t)for(let i of B.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:B}),this}disconnect(B){return this.dispatchEvent({type:"disconnected",data:B}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(B,t,i){let e=null,s=null,n=null,r=this._targetRay,A=this._grip,a=this._hand;if(B&&t.session.visibilityState!=="visible-blurred"){if(a&&B.hand){n=!0;for(let I of B.hand.values()){let h=t.getJointPose(I,i),m=this._getHandJoint(a,I);h!==null&&(m.matrix.fromArray(h.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=h.radius),m.visible=h!==null}let d=a.joints["index-finger-tip"],o=a.joints["thumb-tip"],c=d.position.distanceTo(o.position),p=.02,l=.005;a.inputState.pinching&&c>p+l?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:B.handedness,target:this})):!a.inputState.pinching&&c<=p-l&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:B.handedness,target:this}))}else A!==null&&B.gripSpace&&(s=t.getPose(B.gripSpace,i),s!==null&&(A.matrix.fromArray(s.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,s.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(s.linearVelocity)):A.hasLinearVelocity=!1,s.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(s.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:B,target:this})));r!==null&&(e=t.getPose(B.targetRaySpace,i),e===null&&s!==null&&(e=s),e!==null&&(r.matrix.fromArray(e.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,e.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(e.linearVelocity)):r.hasLinearVelocity=!1,e.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(e.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(C8)))}return r!==null&&(r.visible=e!==null),A!==null&&(A.visible=s!==null),a!==null&&(a.visible=n!==null),this}_getHandJoint(B,t){if(B.joints[t.jointName]===void 0){let i=new mt;i.matrixAutoUpdate=!1,i.visible=!1,B.joints[t.jointName]=i,B.add(i)}return B.joints[t.jointName]}},F0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oU={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Nd(U,B,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?U+(B-U)*6*t:t<1/2?B:t<2/3?U+(B-U)*6*(2/3-t):U}var VB=class{constructor(B,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(B,t,i)}set(B,t,i){if(t===void 0&&i===void 0){let e=B;e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e)}else this.setRGB(B,t,i);return this}setScalar(B){return this.r=B,this.g=B,this.b=B,this}setHex(B,t=Ki){return B=Math.floor(B),this.r=(B>>16&255)/255,this.g=(B>>8&255)/255,this.b=(B&255)/255,$t.colorSpaceToWorking(this,t),this}setRGB(B,t,i,e=$t.workingColorSpace){return this.r=B,this.g=t,this.b=i,$t.colorSpaceToWorking(this,e),this}setHSL(B,t,i,e=$t.workingColorSpace){if(B=m8(B,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,n=2*i-s;this.r=Nd(n,s,B+1/3),this.g=Nd(n,s,B),this.b=Nd(n,s,B-1/3)}return $t.colorSpaceToWorking(this,e),this}setStyle(B,t=Ki){function i(s){s!==void 0&&parseFloat(s)<1&&QB("Color: Alpha component of "+B+" will be ignored.")}let e;if(e=/^(\w+)\(([^\)]*)\)/.exec(B)){let s,n=e[1],r=e[2];switch(n){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:QB("Color: Unknown color model "+B)}}else if(e=/^\#([A-Fa-f\d]+)$/.exec(B)){let s=e[1],n=s.length;if(n===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(s,16),t);QB("Color: Invalid hex color "+B)}else if(B&&B.length>0)return this.setColorName(B,t);return this}setColorName(B,t=Ki){let i=F0[B.toLowerCase()];return i!==void 0?this.setHex(i,t):QB("Color: Unknown color "+B),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(B){return this.r=B.r,this.g=B.g,this.b=B.b,this}copySRGBToLinear(B){return this.r=Ve(B.r),this.g=Ve(B.g),this.b=Ve(B.b),this}copyLinearToSRGB(B){return this.r=$s(B.r),this.g=$s(B.g),this.b=$s(B.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(B=Ki){return $t.workingToColorSpace(Zi.copy(this),B),Math.round(kt(Zi.r*255,0,255))*65536+Math.round(kt(Zi.g*255,0,255))*256+Math.round(kt(Zi.b*255,0,255))}getHexString(B=Ki){return("000000"+this.getHex(B).toString(16)).slice(-6)}getHSL(B,t=$t.workingColorSpace){$t.workingToColorSpace(Zi.copy(this),t);let i=Zi.r,e=Zi.g,s=Zi.b,n=Math.max(i,e,s),r=Math.min(i,e,s),A,a,d=(r+n)/2;if(r===n)A=0,a=0;else{let o=n-r;switch(a=d<=.5?o/(n+r):o/(2-n-r),n){case i:A=(e-s)/o+(e<s?6:0);break;case e:A=(s-i)/o+2;break;case s:A=(i-e)/o+4;break}A/=6}return B.h=A,B.s=a,B.l=d,B}getRGB(B,t=$t.workingColorSpace){return $t.workingToColorSpace(Zi.copy(this),t),B.r=Zi.r,B.g=Zi.g,B.b=Zi.b,B}getStyle(B=Ki){$t.workingToColorSpace(Zi.copy(this),B);let t=Zi.r,i=Zi.g,e=Zi.b;return B!==Ki?`color(${B} ${t.toFixed(3)} ${i.toFixed(3)} ${e.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(e*255)})`}offsetHSL(B,t,i){return this.getHSL(oU),this.setHSL(oU.h+B,oU.s+t,oU.l+i)}add(B){return this.r+=B.r,this.g+=B.g,this.b+=B.b,this}addColors(B,t){return this.r=B.r+t.r,this.g=B.g+t.g,this.b=B.b+t.b,this}addScalar(B){return this.r+=B,this.g+=B,this.b+=B,this}sub(B){return this.r=Math.max(0,this.r-B.r),this.g=Math.max(0,this.g-B.g),this.b=Math.max(0,this.b-B.b),this}multiply(B){return this.r*=B.r,this.g*=B.g,this.b*=B.b,this}multiplyScalar(B){return this.r*=B,this.g*=B,this.b*=B,this}lerp(B,t){return this.r+=(B.r-this.r)*t,this.g+=(B.g-this.g)*t,this.b+=(B.b-this.b)*t,this}lerpColors(B,t,i){return this.r=B.r+(t.r-B.r)*i,this.g=B.g+(t.g-B.g)*i,this.b=B.b+(t.b-B.b)*i,this}lerpHSL(B,t){this.getHSL(oU),B.getHSL(Gr);let i=qd(oU.h,Gr.h,t),e=qd(oU.s,Gr.s,t),s=qd(oU.l,Gr.l,t);return this.setHSL(i,e,s),this}setFromVector3(B){return this.r=B.x,this.g=B.y,this.b=B.z,this}applyMatrix3(B){let t=this.r,i=this.g,e=this.b,s=B.elements;return this.r=s[0]*t+s[3]*i+s[6]*e,this.g=s[1]*t+s[4]*i+s[7]*e,this.b=s[2]*t+s[5]*i+s[8]*e,this}equals(B){return B.r===this.r&&B.g===this.g&&B.b===this.b}fromArray(B,t=0){return this.r=B[t],this.g=B[t+1],this.b=B[t+2],this}toArray(B=[],t=0){return B[t]=this.r,B[t+1]=this.g,B[t+2]=this.b,B}fromBufferAttribute(B,t){return this.r=B.getX(t),this.g=B.getY(t),this.b=B.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zi=new VB;VB.NAMES=F0;var mU=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(B,t){return super.copy(B,t),this.background=B.background!==null?B.background.clone():null,this.environment=B.environment!==null?B.environment.clone():null,this.fog=B.fog!==null?B.fog.clone():null,this.backgroundBlurriness=B.backgroundBlurriness,this.backgroundIntensity=B.backgroundIntensity,this.backgroundRotation.copy(B.backgroundRotation),this.environmentIntensity=B.environmentIntensity,this.environmentRotation.copy(B.environmentRotation),this.overrideMaterial=B.overrideMaterial!==null?B.overrideMaterial.clone():null,this.matrixAutoUpdate=B.matrixAutoUpdate,this}toJSON(B){let t=super.toJSON(B);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},le=new F,ve=new F,Jd=new F,He=new F,os=new F,cs=new F,qh=new F,Gd=new F,jd=new F,zd=new F,_d=new ft,Xd=new ft,Fd=new ft,lU=class U{constructor(B=new F,t=new F,i=new F){this.a=B,this.b=t,this.c=i}static getNormal(B,t,i,e){e.subVectors(i,t),le.subVectors(B,t),e.cross(le);let s=e.lengthSq();return s>0?e.multiplyScalar(1/Math.sqrt(s)):e.set(0,0,0)}static getBarycoord(B,t,i,e,s){le.subVectors(e,t),ve.subVectors(i,t),Jd.subVectors(B,t);let n=le.dot(le),r=le.dot(ve),A=le.dot(Jd),a=ve.dot(ve),d=ve.dot(Jd),o=n*a-r*r;if(o===0)return s.set(0,0,0),null;let c=1/o,p=(a*A-r*d)*c,l=(n*d-r*A)*c;return s.set(1-p-l,l,p)}static containsPoint(B,t,i,e){return this.getBarycoord(B,t,i,e,He)===null?!1:He.x>=0&&He.y>=0&&He.x+He.y<=1}static getInterpolation(B,t,i,e,s,n,r,A){return this.getBarycoord(B,t,i,e,He)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(s,He.x),A.addScaledVector(n,He.y),A.addScaledVector(r,He.z),A)}static getInterpolatedAttribute(B,t,i,e,s,n){return _d.setScalar(0),Xd.setScalar(0),Fd.setScalar(0),_d.fromBufferAttribute(B,t),Xd.fromBufferAttribute(B,i),Fd.fromBufferAttribute(B,e),n.setScalar(0),n.addScaledVector(_d,s.x),n.addScaledVector(Xd,s.y),n.addScaledVector(Fd,s.z),n}static isFrontFacing(B,t,i,e){return le.subVectors(i,t),ve.subVectors(B,t),le.cross(ve).dot(e)<0}set(B,t,i){return this.a.copy(B),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(B,t,i,e){return this.a.copy(B[t]),this.b.copy(B[i]),this.c.copy(B[e]),this}setFromAttributeAndIndices(B,t,i,e){return this.a.fromBufferAttribute(B,t),this.b.fromBufferAttribute(B,i),this.c.fromBufferAttribute(B,e),this}clone(){return new this.constructor().copy(this)}copy(B){return this.a.copy(B.a),this.b.copy(B.b),this.c.copy(B.c),this}getArea(){return le.subVectors(this.c,this.b),ve.subVectors(this.a,this.b),le.cross(ve).length()*.5}getMidpoint(B){return B.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(B){return U.getNormal(this.a,this.b,this.c,B)}getPlane(B){return B.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(B,t){return U.getBarycoord(B,this.a,this.b,this.c,t)}getInterpolation(B,t,i,e,s){return U.getInterpolation(B,this.a,this.b,this.c,t,i,e,s)}containsPoint(B){return U.containsPoint(B,this.a,this.b,this.c)}isFrontFacing(B){return U.isFrontFacing(this.a,this.b,this.c,B)}intersectsBox(B){return B.intersectsTriangle(this)}closestPointToPoint(B,t){let i=this.a,e=this.b,s=this.c,n,r;os.subVectors(e,i),cs.subVectors(s,i),Gd.subVectors(B,i);let A=os.dot(Gd),a=cs.dot(Gd);if(A<=0&&a<=0)return t.copy(i);jd.subVectors(B,e);let d=os.dot(jd),o=cs.dot(jd);if(d>=0&&o<=d)return t.copy(e);let c=A*o-d*a;if(c<=0&&A>=0&&d<=0&&A-d>0)return n=A/(A-d),t.copy(i).addScaledVector(os,n);zd.subVectors(B,s);let p=os.dot(zd),l=cs.dot(zd);if(l>=0&&p<=l)return t.copy(s);let I=p*a-A*l;if(I<=0&&a>=0&&l<=0)return r=a/(a-l),t.copy(i).addScaledVector(cs,r);let h=d*l-p*o;if(h<=0&&o-d>=0&&p-l>=0)return qh.subVectors(s,e),r=(o-d)/(o-d+(p-l)),t.copy(e).addScaledVector(qh,r);let m=1/(h+I+c);return n=I*m,r=c*m,t.copy(i).addScaledVector(os,n).addScaledVector(cs,r)}equals(B){return B.a.equals(this.a)&&B.b.equals(this.b)&&B.c.equals(this.c)}},Vi=class{constructor(B=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=B,this.max=t}set(B,t){return this.min.copy(B),this.max.copy(t),this}setFromArray(B){this.makeEmpty();for(let t=0,i=B.length;t<i;t+=3)this.expandByPoint(me.fromArray(B,t));return this}setFromBufferAttribute(B){this.makeEmpty();for(let t=0,i=B.count;t<i;t++)this.expandByPoint(me.fromBufferAttribute(B,t));return this}setFromPoints(B){this.makeEmpty();for(let t=0,i=B.length;t<i;t++)this.expandByPoint(B[t]);return this}setFromCenterAndSize(B,t){let i=me.copy(t).multiplyScalar(.5);return this.min.copy(B).sub(i),this.max.copy(B).add(i),this}setFromObject(B,t=!1){return this.makeEmpty(),this.expandByObject(B,t)}clone(){return new this.constructor().copy(this)}copy(B){return this.min.copy(B.min),this.max.copy(B.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(B){return this.isEmpty()?B.set(0,0,0):B.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(B){return this.isEmpty()?B.set(0,0,0):B.subVectors(this.max,this.min)}expandByPoint(B){return this.min.min(B),this.max.max(B),this}expandByVector(B){return this.min.sub(B),this.max.add(B),this}expandByScalar(B){return this.min.addScalar(-B),this.max.addScalar(B),this}expandByObject(B,t=!1){B.updateWorldMatrix(!1,!1);let i=B.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&B.isInstancedMesh!==!0&&B.isBatchedMesh!==!0)for(let n=0,r=s.count;n<r;n++)B.isMesh===!0?B.getVertexPosition(n,me):me.fromBufferAttribute(s,n),me.applyMatrix4(B.matrixWorld),this.expandByPoint(me);else B.boundingBox!==void 0?(B.boundingBox===null&&B.computeBoundingBox(),jr.copy(B.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(B.matrixWorld),this.union(jr)}let e=B.children;for(let s=0,n=e.length;s<n;s++)this.expandByObject(e[s],t);return this}containsPoint(B){return B.x>=this.min.x&&B.x<=this.max.x&&B.y>=this.min.y&&B.y<=this.max.y&&B.z>=this.min.z&&B.z<=this.max.z}containsBox(B){return this.min.x<=B.min.x&&B.max.x<=this.max.x&&this.min.y<=B.min.y&&B.max.y<=this.max.y&&this.min.z<=B.min.z&&B.max.z<=this.max.z}getParameter(B,t){return t.set((B.x-this.min.x)/(this.max.x-this.min.x),(B.y-this.min.y)/(this.max.y-this.min.y),(B.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(B){return B.max.x>=this.min.x&&B.min.x<=this.max.x&&B.max.y>=this.min.y&&B.min.y<=this.max.y&&B.max.z>=this.min.z&&B.min.z<=this.max.z}intersectsSphere(B){return this.clampPoint(B.center,me),me.distanceToSquared(B.center)<=B.radius*B.radius}intersectsPlane(B){let t,i;return B.normal.x>0?(t=B.normal.x*this.min.x,i=B.normal.x*this.max.x):(t=B.normal.x*this.max.x,i=B.normal.x*this.min.x),B.normal.y>0?(t+=B.normal.y*this.min.y,i+=B.normal.y*this.max.y):(t+=B.normal.y*this.max.y,i+=B.normal.y*this.min.y),B.normal.z>0?(t+=B.normal.z*this.min.z,i+=B.normal.z*this.max.z):(t+=B.normal.z*this.max.z,i+=B.normal.z*this.min.z),t<=-B.constant&&i>=-B.constant}intersectsTriangle(B){if(this.isEmpty())return!1;this.getCenter(An),zr.subVectors(this.max,An),hs.subVectors(B.a,An),ps.subVectors(B.b,An),ls.subVectors(B.c,An),cU.subVectors(ps,hs),hU.subVectors(ls,ps),NU.subVectors(hs,ls);let t=[0,-cU.z,cU.y,0,-hU.z,hU.y,0,-NU.z,NU.y,cU.z,0,-cU.x,hU.z,0,-hU.x,NU.z,0,-NU.x,-cU.y,cU.x,0,-hU.y,hU.x,0,-NU.y,NU.x,0];return!yd(t,hs,ps,ls,zr)||(t=[1,0,0,0,1,0,0,0,1],!yd(t,hs,ps,ls,zr))?!1:(_r.crossVectors(cU,hU),t=[_r.x,_r.y,_r.z],yd(t,hs,ps,ls,zr))}clampPoint(B,t){return t.copy(B).clamp(this.min,this.max)}distanceToPoint(B){return this.clampPoint(B,me).distanceTo(B)}getBoundingSphere(B){return this.isEmpty()?B.makeEmpty():(this.getCenter(B.center),B.radius=this.getSize(me).length()*.5),B}intersect(B){return this.min.max(B.min),this.max.min(B.max),this.isEmpty()&&this.makeEmpty(),this}union(B){return this.min.min(B.min),this.max.max(B.max),this}applyMatrix4(B){return this.isEmpty()?this:(Ee[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(B),Ee[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(B),Ee[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(B),Ee[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(B),Ee[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(B),Ee[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(B),Ee[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(B),Ee[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(B),this.setFromPoints(Ee),this)}translate(B){return this.min.add(B),this.max.add(B),this}equals(B){return B.min.equals(this.min)&&B.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(B){return this.min.fromArray(B.min),this.max.fromArray(B.max),this}},Ee=[new F,new F,new F,new F,new F,new F,new F,new F],me=new F,jr=new Vi,hs=new F,ps=new F,ls=new F,cU=new F,hU=new F,NU=new F,An=new F,zr=new F,_r=new F,JU=new F;function yd(U,B,t,i,e){for(let s=0,n=U.length-3;s<=n;s+=3){JU.fromArray(U,s);let r=e.x*Math.abs(JU.x)+e.y*Math.abs(JU.y)+e.z*Math.abs(JU.z),A=B.dot(JU),a=t.dot(JU),d=i.dot(JU);if(Math.max(-Math.max(A,a,d),Math.min(A,a,d))>r)return!1}return!0}var wt=new F,Xr=new pB,K8=0,At=class extends be{constructor(B,t,i=!1){if(super(),Array.isArray(B))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K8++}),this.name="",this.array=B,this.itemSize=t,this.count=B!==void 0?B.length/t:0,this.normalized=i,this.usage=jo,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=B!==void 0?Xo(B):void 0}onUploadCallback(){}set needsUpdate(B){B===!0&&this.version++}setUsage(B){return this.usage=B,this}addUpdateRange(B,t){this.updateRanges.push({start:B,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(B){return this.name=B.name,this.array=new B.array.constructor(B.array),this.itemSize=B.itemSize,this.count=B.count,this.normalized=B.normalized,this.usage=B.usage,this.gpuType=B.gpuType,this._normalizationScale=B._normalizationScale,this}copyAt(B,t,i){B*=this.itemSize,i*=t.itemSize;for(let e=0,s=this.itemSize;e<s;e++)this.array[B+e]=t.array[i+e];return this}copyArray(B){return this.array.set(B),this}applyMatrix3(B){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(B),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(B),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(B){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(B),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(B){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(B),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(B){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(B),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(B,t=0){return this.array.set(B,t),this}getComponent(B,t){let i=this.array[B*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(B,t,i){return this.normalized&&(i=this._normalize(i)),this.array[B*this.itemSize+t]=i,this}getX(B){let t=this.array[B*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(B,t){return this.normalized&&(t=this._normalize(t)),this.array[B*this.itemSize]=t,this}getY(B){let t=this.array[B*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(B,t){return this.normalized&&(t=this._normalize(t)),this.array[B*this.itemSize+1]=t,this}getZ(B){let t=this.array[B*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(B,t){return this.normalized&&(t=this._normalize(t)),this.array[B*this.itemSize+2]=t,this}getW(B){let t=this.array[B*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(B,t){return this.normalized&&(t=this._normalize(t)),this.array[B*this.itemSize+3]=t,this}setXY(B,t,i){return B*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[B+0]=t,this.array[B+1]=i,this}setXYZ(B,t,i,e){return B*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),e=this._normalize(e)),this.array[B+0]=t,this.array[B+1]=i,this.array[B+2]=e,this}setXYZW(B,t,i,e,s){return B*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),e=this._normalize(e),s=this._normalize(s)),this.array[B+0]=t,this.array[B+1]=i,this.array[B+2]=e,this.array[B+3]=s,this}onUpload(B){return this.onUploadCallback=B,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let B={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return B.name=this.name,B.usage=this.usage,B.gpuType=this.gpuType,B}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(B){let t=this._normalizationScale;return t!==void 0?Math.max(B/t,-1):u8(B,this.array)}_normalize(B){let t=this._normalizationScale;return t!==void 0?Math.round(B*t):k8(B,this.array)}};var $n=class extends At{constructor(B,t,i){super(new Uint16Array(B),t,i)}};var Rn=class extends At{constructor(B,t,i){super(new Uint32Array(B),t,i)}};var EB=class extends At{constructor(B,t,i){super(new Float32Array(B),t,i)}},S8=new Vi,dn=new F,Od=new F,ke=class{constructor(B=new F,t=-1){this.isSphere=!0,this.center=B,this.radius=t}set(B,t){return this.center.copy(B),this.radius=t,this}setFromPoints(B,t){let i=this.center;t!==void 0?i.copy(t):S8.setFromPoints(B).getCenter(i);let e=0;for(let s=0,n=B.length;s<n;s++)e=Math.max(e,i.distanceToSquared(B[s]));return this.radius=Math.sqrt(e),this}copy(B){return this.center.copy(B.center),this.radius=B.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(B){return B.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(B){return B.distanceTo(this.center)-this.radius}intersectsSphere(B){let t=this.radius+B.radius;return B.center.distanceToSquared(this.center)<=t*t}intersectsBox(B){return B.intersectsSphere(this)}intersectsPlane(B){return Math.abs(B.distanceToPoint(this.center))<=this.radius}clampPoint(B,t){let i=this.center.distanceToSquared(B);return t.copy(B),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(B){return this.isEmpty()?(B.makeEmpty(),B):(B.set(this.center,this.center),B.expandByScalar(this.radius),B)}applyMatrix4(B){return this.center.applyMatrix4(B),this.radius=this.radius*B.getMaxScaleOnAxis(),this}translate(B){return this.center.add(B),this}expandByPoint(B){if(this.isEmpty())return this.center.copy(B),this.radius=0,this;dn.subVectors(B,this.center);let t=dn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),e=(i-this.radius)*.5;this.center.addScaledVector(dn,e/i),this.radius+=e}return this}union(B){return B.isEmpty()?this:this.isEmpty()?(this.copy(B),this):(this.center.equals(B.center)===!0?this.radius=Math.max(this.radius,B.radius):(Od.subVectors(B.center,this.center).setLength(B.radius),this.expandByPoint(dn.copy(B.center).add(Od)),this.expandByPoint(dn.copy(B.center).sub(Od))),this)}equals(B){return B.center.equals(this.center)&&B.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(B){return this.radius=B.radius,this.center.fromArray(B.center),this}},b8=0,Be=new Ut,Wd=new Dt,ms=new F,Ti=new Vi,on=new Vi,ai=new F,pt=class U extends be{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b8++}),this.uuid=De(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(B){return Array.isArray(B)?this.index=new(p8(B)?Rn:$n)(B,1):this.index=B,this}setIndirect(B,t=0){return this.indirect=B,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(B){return this.attributes[B]}setAttribute(B,t){return this.attributes[B]=t,this}deleteAttribute(B){return delete this.attributes[B],this}hasAttribute(B){return this.attributes[B]!==void 0}addGroup(B,t,i=0){this.groups.push({start:B,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(B,t){this.drawRange.start=B,this.drawRange.count=t}applyMatrix4(B){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(B),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new nt().getNormalMatrix(B);i.applyNormalMatrix(s),i.needsUpdate=!0}let e=this.attributes.tangent;return e!==void 0&&(e.transformDirection(B),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(B){return Be.makeRotationFromQuaternion(B),this.applyMatrix4(Be),this}rotateX(B){return Be.makeRotationX(B),this.applyMatrix4(Be),this}rotateY(B){return Be.makeRotationY(B),this.applyMatrix4(Be),this}rotateZ(B){return Be.makeRotationZ(B),this.applyMatrix4(Be),this}translate(B,t,i){return Be.makeTranslation(B,t,i),this.applyMatrix4(Be),this}scale(B,t,i){return Be.makeScale(B,t,i),this.applyMatrix4(Be),this}lookAt(B){return Wd.lookAt(B),Wd.updateMatrix(),this.applyMatrix4(Wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(B){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let e=0,s=B.length;e<s;e++){let n=B[e];i.push(n.x,n.y,n.z||0)}this.setAttribute("position",new EB(i,3))}else{let i=Math.min(B.length,t.count);for(let e=0;e<i;e++){let s=B[e];t.setXYZ(e,s.x,s.y,s.z||0)}B.length>t.count&&QB("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let B=this.attributes.position,t=this.morphAttributes.position;if(B&&B.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(B!==void 0){if(this.boundingBox.setFromBufferAttribute(B),t)for(let i=0,e=t.length;i<e;i++){let s=t[i];Ti.setFromBufferAttribute(s),this.morphTargetsRelative?(ai.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(ai),ai.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(ai)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ke);let B=this.attributes.position,t=this.morphAttributes.position;if(B&&B.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(B){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(B),t)for(let s=0,n=t.length;s<n;s++){let r=t[s];on.setFromBufferAttribute(r),this.morphTargetsRelative?(ai.addVectors(Ti.min,on.min),Ti.expandByPoint(ai),ai.addVectors(Ti.max,on.max),Ti.expandByPoint(ai)):(Ti.expandByPoint(on.min),Ti.expandByPoint(on.max))}Ti.getCenter(i);let e=0;for(let s=0,n=B.count;s<n;s++)ai.fromBufferAttribute(B,s),e=Math.max(e,i.distanceToSquared(ai));if(t)for(let s=0,n=t.length;s<n;s++){let r=t[s],A=this.morphTargetsRelative;for(let a=0,d=r.count;a<d;a++)ai.fromBufferAttribute(r,a),A&&(ms.fromBufferAttribute(B,a),ai.add(ms)),e=Math.max(e,i.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(e),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let B=this.index,t=this.attributes;if(B===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,e=t.normal,s=t.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==i.count)&&(n=new At(new Float32Array(4*i.count),4),this.setAttribute("tangent",n));let r=[],A=[],a=new Uint8Array(i.count);for(let q=0;q<i.count;q++)r[q]=new F,A[q]=new F;let d=new F,o=new F,c=new F,p=new pB,l=new pB,I=new pB,h=new F,m=new F;function u(q,g,f){a[q]=a[g]=a[f]=1,d.fromBufferAttribute(i,q),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,f),p.fromBufferAttribute(s,q),l.fromBufferAttribute(s,g),I.fromBufferAttribute(s,f),o.sub(d),c.sub(d),l.sub(p),I.sub(p);let b=1/(l.x*I.y-I.x*l.y);isFinite(b)&&(h.copy(o).multiplyScalar(I.y).addScaledVector(c,-l.y).multiplyScalar(b),m.copy(c).multiplyScalar(l.x).addScaledVector(o,-I.x).multiplyScalar(b),r[q].add(h),r[g].add(h),r[f].add(h),A[q].add(m),A[g].add(m),A[f].add(m))}let k=this.groups;k.length===0&&(k=[{start:0,count:B.count}]);for(let q=0,g=k.length;q<g;++q){let f=k[q],b=f.start,J=f.count;for(let S=b,v=b+J;S<v;S+=3)u(B.getX(S+0),B.getX(S+1),B.getX(S+2))}let Z=new F,R=new F,M=new F,x=new F;function $(q){M.fromBufferAttribute(e,q),x.copy(M);let g=r[q];Z.copy(g),Z.sub(M.multiplyScalar(M.dot(g))).normalize(),R.crossVectors(x,g);let b=R.dot(A[q])<0?-1:1;n.setXYZW(q,Z.x,Z.y,Z.z,b)}for(let q=0,g=i.count;q<g;++q)a[q]&&$(q);this._transformed=!0}computeVertexNormals(){let B=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let c=0,p=i.count;c<p;c++)i.setXYZ(c,0,0,0);let e=new F,s=new F,n=new F,r=new F,A=new F,a=new F,d=new F,o=new F;if(B)for(let c=0,p=B.count;c<p;c+=3){let l=B.getX(c+0),I=B.getX(c+1),h=B.getX(c+2);e.fromBufferAttribute(t,l),s.fromBufferAttribute(t,I),n.fromBufferAttribute(t,h),d.subVectors(n,s),o.subVectors(e,s),d.cross(o),r.fromBufferAttribute(i,l),A.fromBufferAttribute(i,I),a.fromBufferAttribute(i,h),r.add(d),A.add(d),a.add(d),i.setXYZ(l,r.x,r.y,r.z),i.setXYZ(I,A.x,A.y,A.z),i.setXYZ(h,a.x,a.y,a.z)}else for(let c=0,p=t.count;c<p;c+=3)e.fromBufferAttribute(t,c+0),s.fromBufferAttribute(t,c+1),n.fromBufferAttribute(t,c+2),d.subVectors(n,s),o.subVectors(e,s),d.cross(o),i.setXYZ(c+0,d.x,d.y,d.z),i.setXYZ(c+1,d.x,d.y,d.z),i.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let B=this.attributes.normal;for(let t=0,i=B.count;t<i;t++)ai.fromBufferAttribute(B,t),ai.normalize(),B.setXYZ(t,ai.x,ai.y,ai.z)}toNonIndexed(){function B(r,A){let a=r.array,d=r.itemSize,o=r.normalized,c=new a.constructor(A.length*d),p=0,l=0;for(let I=0,h=A.length;I<h;I++){r.isInterleavedBufferAttribute?p=A[I]*r.data.stride+r.offset:p=A[I]*d;for(let m=0;m<d;m++)c[l++]=a[p++]}return new At(c,d,o)}if(this.index===null)return QB("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new U,i=this.index.array,e=this.attributes;for(let r in e){let A=e[r],a=B(A,i);t.setAttribute(r,a)}let s=this.morphAttributes;for(let r in s){let A=[],a=s[r];for(let d=0,o=a.length;d<o;d++){let c=a[d],p=B(c,i);A.push(p)}t.morphAttributes[r]=A}t.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let r=0,A=n.length;r<A;r++){let a=n[r];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let B={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(B.uuid=this.uuid,B.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,B.name=this.name,Object.keys(this.userData).length>0&&(B.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let a in A)A[a]!==void 0&&(B[a]=A[a]);return B}B.data={attributes:{}};let t=this.index;t!==null&&(B.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let A in i){let a=i[A];B.data.attributes[A]=a.toJSON(B.data)}let e={},s=!1;for(let A in this.morphAttributes){let a=this.morphAttributes[A],d=[];for(let o=0,c=a.length;o<c;o++){let p=a[o];d.push(p.toJSON(B.data))}d.length>0&&(e[A]=d,s=!0)}s&&(B.data.morphAttributes=e,B.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(B.data.groups=JSON.parse(JSON.stringify(n)));let r=this.boundingSphere;return r!==null&&(B.data.boundingSphere=r.toJSON()),B}clone(){return new this.constructor().copy(this)}copy(B){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=B.name;let i=B.index;i!==null&&this.setIndex(i.clone());let e=B.attributes;for(let a in e){let d=e[a];this.setAttribute(a,d.clone(t))}let s=B.morphAttributes;for(let a in s){let d=[],o=s[a];for(let c=0,p=o.length;c<p;c++)d.push(o[c].clone(t));this.morphAttributes[a]=d}this.morphTargetsRelative=B.morphTargetsRelative;let n=B.groups;for(let a=0,d=n.length;a<d;a++){let o=n[a];this.addGroup(o.start,o.count,o.materialIndex)}let r=B.boundingBox;r!==null&&(this.boundingBox=r.clone());let A=B.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=B.drawRange.start,this.drawRange.count=B.drawRange.count,this.userData=B.userData,this._transformed=B._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},XU=class{constructor(B,t){this.isInterleavedBuffer=!0,this.array=B,this.stride=t,this.count=B!==void 0?B.length/t:0,this.usage=jo,this.updateRanges=[],this.version=0,this.uuid=De()}onUploadCallback(){}set needsUpdate(B){B===!0&&this.version++}setUsage(B){return this.usage=B,this}addUpdateRange(B,t){this.updateRanges.push({start:B,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(B){return this.array=new B.array.constructor(B.array),this.count=B.count,this.stride=B.stride,this.usage=B.usage,this}copyAt(B,t,i){B*=this.stride,i*=t.stride;for(let e=0,s=this.stride;e<s;e++)this.array[B+e]=t.array[i+e];return this}set(B,t=0){return this.array.set(B,t),this}clone(B){B.arrayBuffers===void 0&&(B.arrayBuffers={});let t=fh(this.array);B.arrayBuffers[t]===void 0&&(B.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(B.arrayBuffers[t]),e=new this.constructor(i,this.stride);return e.setUsage(this.usage),e}onUpload(B){return this.onUploadCallback=B,this}toJSON(B){B.arrayBuffers===void 0&&(B.arrayBuffers={});let t=fh(this.array);B.arrayBuffers[t]===void 0&&(B.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function fh(U){return U.buffer._uuid===void 0&&(U.buffer._uuid=De()),U.byteOffset===0&&U.byteLength===U.buffer.byteLength?U.buffer._uuid:U.buffer._uuid+":"+U.byteOffset+":"+U.byteLength}var vd=new F,N8=new F,J8=new nt,ue=class{constructor(B=new F(1,0,0),t=0){this.isPlane=!0,this.normal=B,this.constant=t}set(B,t){return this.normal.copy(B),this.constant=t,this}setComponents(B,t,i,e){return this.normal.set(B,t,i),this.constant=e,this}setFromNormalAndCoplanarPoint(B,t){return this.normal.copy(B),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(B,t,i){let e=vd.subVectors(i,t).cross(N8.subVectors(B,t)).normalize();return this.setFromNormalAndCoplanarPoint(e,B),this}copy(B){return this.normal.copy(B.normal),this.constant=B.constant,this}normalize(){let B=1/this.normal.length();return this.normal.multiplyScalar(B),this.constant*=B,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(B){return this.normal.dot(B)+this.constant}distanceToSphere(B){return this.distanceToPoint(B.center)-B.radius}projectPoint(B,t){return t.copy(B).addScaledVector(this.normal,-this.distanceToPoint(B))}intersectLine(B,t,i=!0){let e=B.delta(vd),s=this.normal.dot(e);if(s===0)return this.distanceToPoint(B.start)===0?t.copy(B.start):null;let n=-(B.start.dot(this.normal)+this.constant)/s;return i===!0&&(n<0||n>1)?null:t.copy(B.start).addScaledVector(e,n)}intersectsLine(B){let t=this.distanceToPoint(B.start),i=this.distanceToPoint(B.end);return t<0&&i>0||i<0&&t>0}intersectsBox(B){return B.intersectsPlane(this)}intersectsSphere(B){return B.intersectsPlane(this)}coplanarPoint(B){return B.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(B,t){let i=t||J8.getNormalMatrix(B),e=this.coplanarPoint(vd).applyMatrix4(B),s=this.normal.applyMatrix3(i).normalize();return this.constant=-e.dot(s),this}translate(B){return this.constant-=B.dot(this.normal),this}equals(B){return B.normal.equals(this.normal)&&B.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(B){return this.normal.fromArray(B.normal),this.constant=B.constant,this}},G8=0,Pe=class extends be{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G8++}),this.uuid=De(),this.name="",this.type="Material",this.blending=Fs,this.side=MU,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mo,this.blendDst=wn,this.blendEquation=VU,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new VB(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=C0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(B){this._alphaTest>0!=B>0&&this.version++,this._alphaTest=B}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(B){if(B!==void 0)for(let t in B){let i=B[t];if(i===void 0){QB(`Material: parameter '${t}' has value of undefined.`);continue}let e=this[t];if(e===void 0){QB(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}e&&e.isColor?e.set(i):e&&e.isVector2&&i&&i.isVector2||e&&e.isEuler&&i&&i.isEuler||e&&e.isVector3&&i&&i.isVector3?e.copy(i):this[t]=i}}toJSON(B){let t=B===void 0||typeof B=="string";t&&(B={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(B).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(B).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(B).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(B).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(B).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(B).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(B).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(B).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(B).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(B).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(B).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(B).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(B).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(B).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(B).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(B).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(B).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(B).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(B).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(B).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(B).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(B).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(B).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(B).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(B).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(B).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(B).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function e(s){let n=[];for(let r in s){let A=s[r];delete A.metadata,n.push(A)}return n}if(t){let s=e(B.textures),n=e(B.images);s.length>0&&(i.textures=s),n.length>0&&(i.images=n)}return i}fromJSON(B,t){if(B.uuid!==void 0&&(this.uuid=B.uuid),B.name!==void 0&&(this.name=B.name),B.color!==void 0&&this.color!==void 0&&this.color.setHex(B.color),B.roughness!==void 0&&(this.roughness=B.roughness),B.metalness!==void 0&&(this.metalness=B.metalness),B.sheen!==void 0&&(this.sheen=B.sheen),B.sheenColor!==void 0&&(this.sheenColor=new VB().setHex(B.sheenColor)),B.sheenRoughness!==void 0&&(this.sheenRoughness=B.sheenRoughness),B.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(B.emissive),B.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(B.specular),B.specularIntensity!==void 0&&(this.specularIntensity=B.specularIntensity),B.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(B.specularColor),B.shininess!==void 0&&(this.shininess=B.shininess),B.clearcoat!==void 0&&(this.clearcoat=B.clearcoat),B.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=B.clearcoatRoughness),B.diffuseRoughness!==void 0&&(this.diffuseRoughness=B.diffuseRoughness),B.dispersion!==void 0&&(this.dispersion=B.dispersion),B.retroreflectivity!==void 0&&(this.retroreflectivity=B.retroreflectivity),B.iridescence!==void 0&&(this.iridescence=B.iridescence),B.iridescenceIOR!==void 0&&(this.iridescenceIOR=B.iridescenceIOR),B.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=B.iridescenceThicknessMinimum),B.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=B.iridescenceThicknessMaximum),B.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=B.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=B.iridescenceThicknessRange[1]),B.transmission!==void 0&&(this.transmission=B.transmission),B.thickness!==void 0&&(this.thickness=B.thickness),B.attenuationDistance!==void 0&&(this.attenuationDistance=B.attenuationDistance),B.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(B.attenuationColor),B.anisotropy!==void 0&&(this.anisotropy=B.anisotropy),B.anisotropyRotation!==void 0&&(this.anisotropyRotation=B.anisotropyRotation),B.fog!==void 0&&(this.fog=B.fog),B.flatShading!==void 0&&(this.flatShading=B.flatShading),B.blending!==void 0&&(this.blending=B.blending),B.combine!==void 0&&(this.combine=B.combine),B.side!==void 0&&(this.side=B.side),B.shadowSide!==void 0&&(this.shadowSide=B.shadowSide),B.opacity!==void 0&&(this.opacity=B.opacity),B.transparent!==void 0&&(this.transparent=B.transparent),B.alphaTest!==void 0&&(this.alphaTest=B.alphaTest),B.alphaHash!==void 0&&(this.alphaHash=B.alphaHash),B.depthFunc!==void 0&&(this.depthFunc=B.depthFunc),B.depthTest!==void 0&&(this.depthTest=B.depthTest),B.depthWrite!==void 0&&(this.depthWrite=B.depthWrite),B.colorWrite!==void 0&&(this.colorWrite=B.colorWrite),B.clippingPlanes!==void 0&&(this.clippingPlanes=B.clippingPlanes.map(i=>new ue().fromJSON(i))),B.clipIntersection!==void 0&&(this.clipIntersection=B.clipIntersection),B.clipShadows!==void 0&&(this.clipShadows=B.clipShadows),B.depthPacking!==void 0&&(this.depthPacking=B.depthPacking),B.blendSrc!==void 0&&(this.blendSrc=B.blendSrc),B.blendDst!==void 0&&(this.blendDst=B.blendDst),B.blendEquation!==void 0&&(this.blendEquation=B.blendEquation),B.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=B.blendSrcAlpha),B.blendDstAlpha!==void 0&&(this.blendDstAlpha=B.blendDstAlpha),B.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=B.blendEquationAlpha),B.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(B.blendColor),B.blendAlpha!==void 0&&(this.blendAlpha=B.blendAlpha),B.stencilWriteMask!==void 0&&(this.stencilWriteMask=B.stencilWriteMask),B.stencilFunc!==void 0&&(this.stencilFunc=B.stencilFunc),B.stencilRef!==void 0&&(this.stencilRef=B.stencilRef),B.stencilFuncMask!==void 0&&(this.stencilFuncMask=B.stencilFuncMask),B.stencilFail!==void 0&&(this.stencilFail=B.stencilFail),B.stencilZFail!==void 0&&(this.stencilZFail=B.stencilZFail),B.stencilZPass!==void 0&&(this.stencilZPass=B.stencilZPass),B.stencilWrite!==void 0&&(this.stencilWrite=B.stencilWrite),B.wireframe!==void 0&&(this.wireframe=B.wireframe),B.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=B.wireframeLinewidth),B.wireframeLinecap!==void 0&&(this.wireframeLinecap=B.wireframeLinecap),B.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=B.wireframeLinejoin),B.rotation!==void 0&&(this.rotation=B.rotation),B.linewidth!==void 0&&(this.linewidth=B.linewidth),B.linecap!==void 0&&(this.linecap=B.linecap),B.linejoin!==void 0&&(this.linejoin=B.linejoin),B.dashSize!==void 0&&(this.dashSize=B.dashSize),B.gapSize!==void 0&&(this.gapSize=B.gapSize),B.scale!==void 0&&(this.scale=B.scale),B.polygonOffset!==void 0&&(this.polygonOffset=B.polygonOffset),B.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=B.polygonOffsetFactor),B.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=B.polygonOffsetUnits),B.dithering!==void 0&&(this.dithering=B.dithering),B.alphaToCoverage!==void 0&&(this.alphaToCoverage=B.alphaToCoverage),B.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=B.premultipliedAlpha),B.forceSinglePass!==void 0&&(this.forceSinglePass=B.forceSinglePass),B.allowOverride!==void 0&&(this.allowOverride=B.allowOverride),B.visible!==void 0&&(this.visible=B.visible),B.toneMapped!==void 0&&(this.toneMapped=B.toneMapped),B.userData!==void 0&&(this.userData=B.userData),B.vertexColors!==void 0&&(typeof B.vertexColors=="number"?this.vertexColors=B.vertexColors>0:this.vertexColors=B.vertexColors),B.size!==void 0&&(this.size=B.size),B.sizeAttenuation!==void 0&&(this.sizeAttenuation=B.sizeAttenuation),B.map!==void 0&&(this.map=t[B.map]||null),B.matcap!==void 0&&(this.matcap=t[B.matcap]||null),B.alphaMap!==void 0&&(this.alphaMap=t[B.alphaMap]||null),B.bumpMap!==void 0&&(this.bumpMap=t[B.bumpMap]||null),B.bumpScale!==void 0&&(this.bumpScale=B.bumpScale),B.normalMap!==void 0&&(this.normalMap=t[B.normalMap]||null),B.normalMapType!==void 0&&(this.normalMapType=B.normalMapType),B.normalScale!==void 0){let i=B.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pB().fromArray(i)}return B.displacementMap!==void 0&&(this.displacementMap=t[B.displacementMap]||null),B.displacementScale!==void 0&&(this.displacementScale=B.displacementScale),B.displacementBias!==void 0&&(this.displacementBias=B.displacementBias),B.roughnessMap!==void 0&&(this.roughnessMap=t[B.roughnessMap]||null),B.metalnessMap!==void 0&&(this.metalnessMap=t[B.metalnessMap]||null),B.emissiveMap!==void 0&&(this.emissiveMap=t[B.emissiveMap]||null),B.emissiveIntensity!==void 0&&(this.emissiveIntensity=B.emissiveIntensity),B.specularMap!==void 0&&(this.specularMap=t[B.specularMap]||null),B.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[B.specularIntensityMap]||null),B.specularColorMap!==void 0&&(this.specularColorMap=t[B.specularColorMap]||null),B.envMap!==void 0&&(this.envMap=t[B.envMap]||null),B.envMapRotation!==void 0&&this.envMapRotation.fromArray(B.envMapRotation),B.envMapIntensity!==void 0&&(this.envMapIntensity=B.envMapIntensity),B.reflectivity!==void 0&&(this.reflectivity=B.reflectivity),B.refractionRatio!==void 0&&(this.refractionRatio=B.refractionRatio),B.lightMap!==void 0&&(this.lightMap=t[B.lightMap]||null),B.lightMapIntensity!==void 0&&(this.lightMapIntensity=B.lightMapIntensity),B.aoMap!==void 0&&(this.aoMap=t[B.aoMap]||null),B.aoMapIntensity!==void 0&&(this.aoMapIntensity=B.aoMapIntensity),B.gradientMap!==void 0&&(this.gradientMap=t[B.gradientMap]||null),B.clearcoatMap!==void 0&&(this.clearcoatMap=t[B.clearcoatMap]||null),B.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[B.clearcoatRoughnessMap]||null),B.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[B.clearcoatNormalMap]||null),B.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pB().fromArray(B.clearcoatNormalScale)),B.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[B.diffuseRoughnessMap]||null),B.iridescenceMap!==void 0&&(this.iridescenceMap=t[B.iridescenceMap]||null),B.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[B.iridescenceThicknessMap]||null),B.transmissionMap!==void 0&&(this.transmissionMap=t[B.transmissionMap]||null),B.thicknessMap!==void 0&&(this.thicknessMap=t[B.thicknessMap]||null),B.anisotropyMap!==void 0&&(this.anisotropyMap=t[B.anisotropyMap]||null),B.sheenColorMap!==void 0&&(this.sheenColorMap=t[B.sheenColorMap]||null),B.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[B.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(B){this.name=B.name,this.blending=B.blending,this.side=B.side,this.vertexColors=B.vertexColors,this.opacity=B.opacity,this.transparent=B.transparent,this.blendSrc=B.blendSrc,this.blendDst=B.blendDst,this.blendEquation=B.blendEquation,this.blendSrcAlpha=B.blendSrcAlpha,this.blendDstAlpha=B.blendDstAlpha,this.blendEquationAlpha=B.blendEquationAlpha,this.blendColor.copy(B.blendColor),this.blendAlpha=B.blendAlpha,this.depthFunc=B.depthFunc,this.depthTest=B.depthTest,this.depthWrite=B.depthWrite,this.stencilWriteMask=B.stencilWriteMask,this.stencilFunc=B.stencilFunc,this.stencilRef=B.stencilRef,this.stencilFuncMask=B.stencilFuncMask,this.stencilFail=B.stencilFail,this.stencilZFail=B.stencilZFail,this.stencilZPass=B.stencilZPass,this.stencilWrite=B.stencilWrite;let t=B.clippingPlanes,i=null;if(t!==null){let e=t.length;i=new Array(e);for(let s=0;s!==e;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=B.clipIntersection,this.clipShadows=B.clipShadows,this.shadowSide=B.shadowSide,this.colorWrite=B.colorWrite,this.precision=B.precision,this.polygonOffset=B.polygonOffset,this.polygonOffsetFactor=B.polygonOffsetFactor,this.polygonOffsetUnits=B.polygonOffsetUnits,this.dithering=B.dithering,this.alphaTest=B.alphaTest,this.alphaHash=B.alphaHash,this.alphaToCoverage=B.alphaToCoverage,this.premultipliedAlpha=B.premultipliedAlpha,this.forceSinglePass=B.forceSinglePass,this.allowOverride=B.allowOverride,this.visible=B.visible,this.toneMapped=B.toneMapped,this.userData=JSON.parse(JSON.stringify(B.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(B){B===!0&&this.version++}};var Te=new F,Hd=new F,Fr=new F,yr=new F,FU=class{constructor(B=new F,t=new F(0,0,-1)){this.origin=B,this.direction=t}set(B,t){return this.origin.copy(B),this.direction.copy(t),this}copy(B){return this.origin.copy(B.origin),this.direction.copy(B.direction),this}at(B,t){return t.copy(this.origin).addScaledVector(this.direction,B)}lookAt(B){return this.direction.copy(B).sub(this.origin).normalize(),this}recast(B){return this.origin.copy(this.at(B,Te)),this}closestPointToPoint(B,t){t.subVectors(B,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(B){return Math.sqrt(this.distanceSqToPoint(B))}distanceSqToPoint(B){let t=Te.subVectors(B,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(B):(Te.copy(this.origin).addScaledVector(this.direction,t),Te.distanceToSquared(B))}distanceSqToSegment(B,t,i,e){Hd.copy(B).add(t).multiplyScalar(.5),Fr.copy(t).sub(B).normalize(),yr.copy(this.origin).sub(Hd);let s=B.distanceTo(t)*.5,n=-this.direction.dot(Fr),r=yr.dot(this.direction),A=-yr.dot(Fr),a=yr.lengthSq(),d=Math.abs(1-n*n),o,c,p,l;if(d>0)if(o=n*A-r,c=n*r-A,l=s*d,o>=0)if(c>=-l)if(c<=l){let I=1/d;o*=I,c*=I,p=o*(o+n*c+2*r)+c*(n*o+c+2*A)+a}else c=s,o=Math.max(0,-(n*c+r)),p=-o*o+c*(c+2*A)+a;else c=-s,o=Math.max(0,-(n*c+r)),p=-o*o+c*(c+2*A)+a;else c<=-l?(o=Math.max(0,-(-n*s+r)),c=o>0?-s:Math.min(Math.max(-s,-A),s),p=-o*o+c*(c+2*A)+a):c<=l?(o=0,c=Math.min(Math.max(-s,-A),s),p=c*(c+2*A)+a):(o=Math.max(0,-(n*s+r)),c=o>0?s:Math.min(Math.max(-s,-A),s),p=-o*o+c*(c+2*A)+a);else c=n>0?-s:s,o=Math.max(0,-(n*c+r)),p=-o*o+c*(c+2*A)+a;return i&&i.copy(this.origin).addScaledVector(this.direction,o),e&&e.copy(Hd).addScaledVector(Fr,c),p}intersectSphere(B,t){if(B.radius<0)return null;Te.subVectors(B.center,this.origin);let i=Te.dot(this.direction),e=Te.dot(Te)-i*i,s=B.radius*B.radius;if(e>s)return null;let n=Math.sqrt(s-e),r=i-n,A=i+n;return A<0?null:r<0?this.at(A,t):this.at(r,t)}intersectsSphere(B){return B.radius<0?!1:this.distanceSqToPoint(B.center)<=B.radius*B.radius}distanceToPlane(B){let t=B.normal.dot(this.direction);if(t===0)return B.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(B.normal)+B.constant)/t;return i>=0?i:null}intersectPlane(B,t){let i=this.distanceToPlane(B);return i===null?null:this.at(i,t)}intersectsPlane(B){let t=B.distanceToPoint(this.origin);return t===0||B.normal.dot(this.direction)*t<0}intersectBox(B,t){let i,e,s,n,r,A,a=1/this.direction.x,d=1/this.direction.y,o=1/this.direction.z,c=this.origin;return a>=0?(i=(B.min.x-c.x)*a,e=(B.max.x-c.x)*a):(i=(B.max.x-c.x)*a,e=(B.min.x-c.x)*a),d>=0?(s=(B.min.y-c.y)*d,n=(B.max.y-c.y)*d):(s=(B.max.y-c.y)*d,n=(B.min.y-c.y)*d),i>n||s>e||((s>i||isNaN(i))&&(i=s),(n<e||isNaN(e))&&(e=n),o>=0?(r=(B.min.z-c.z)*o,A=(B.max.z-c.z)*o):(r=(B.max.z-c.z)*o,A=(B.min.z-c.z)*o),i>A||r>e)||((r>i||i!==i)&&(i=r),(A<e||e!==e)&&(e=A),e<0)?null:this.at(i>=0?i:e,t)}intersectsBox(B){return this.intersectBox(B,Te)!==null}intersectTriangle(B,t,i,e,s){let n=this.origin,r=this.direction,A=r.x,a=r.y,d=r.z,o=B.x-n.x,c=B.y-n.y,p=B.z-n.z,l=t.x-n.x,I=t.y-n.y,h=t.z-n.z,m=i.x-n.x,u=i.y-n.y,k=i.z-n.z,Z=Math.abs(A),R=Math.abs(a),M=Math.abs(d),x,$,q,g,f,b,J,S,v,j,X,W;if(Z>=R&&Z>=M?(q=A,b=o,v=l,W=m,A>=0?(x=a,$=d,g=c,f=p,J=I,S=h,j=u,X=k):(x=d,$=a,g=p,f=c,J=h,S=I,j=k,X=u)):R>=M?(q=a,b=c,v=I,W=u,a>=0?(x=d,$=A,g=p,f=o,J=h,S=l,j=k,X=m):(x=A,$=d,g=o,f=p,J=l,S=h,j=m,X=k)):(q=d,b=p,v=h,W=k,d>=0?(x=A,$=a,g=o,f=c,J=l,S=I,j=m,X=u):(x=a,$=A,g=c,f=o,J=I,S=l,j=u,X=m)),q===0)return null;let z=x/q,O=$/q,H=1/q,Y=g-z*b,aB=f-O*b,T=J-z*v,V=S-O*v,iB=j-z*W,dB=X-O*W,AB=iB*V-dB*T,kB=Y*dB-aB*iB,wB=T*aB-V*Y;if(e){if(AB<0||kB<0||wB<0)return null}else if((AB<0||kB<0||wB<0)&&(AB>0||kB>0||wB>0))return null;let cB=AB+kB+wB;if(cB===0)return null;let jB=H*(AB*b+kB*v+wB*W);return(cB>0?jB<0:jB>0)?null:this.at(jB/cB,s)}applyMatrix4(B){return this.origin.applyMatrix4(B),this.direction.transformDirection(B),this}equals(B){return B.origin.equals(this.origin)&&B.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class extends Pe{constructor(B){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new VB(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(B)}copy(B){return super.copy(B),this.color.copy(B.color),this.map=B.map,this.lightMap=B.lightMap,this.lightMapIntensity=B.lightMapIntensity,this.aoMap=B.aoMap,this.aoMapIntensity=B.aoMapIntensity,this.specularMap=B.specularMap,this.alphaMap=B.alphaMap,this.envMap=B.envMap,this.envMapRotation.copy(B.envMapRotation),this.combine=B.combine,this.reflectivity=B.reflectivity,this.refractionRatio=B.refractionRatio,this.wireframe=B.wireframe,this.wireframeLinewidth=B.wireframeLinewidth,this.wireframeLinecap=B.wireframeLinecap,this.wireframeLinejoin=B.wireframeLinejoin,this.fog=B.fog,this}},Ch=new Ut,GU=new FU,Or=new ke,Kh=new F,Wr=new F,vr=new F,Hr=new F,Ed=new F,Er=new F,Sh=new F,Tr=new F,NB=class extends Dt{constructor(B=new pt,t=new ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=B,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(B,t){return super.copy(B,t),B.morphTargetInfluences!==void 0?this.morphTargetInfluences=B.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,B.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},B.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(B.material)?B.material.slice():B.material,this.geometry=B.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let e=t[i[0]];if(e!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=e.length;s<n;s++){let r=e[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(B,t){let i=this.geometry,e=i.attributes.position,s=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(e,B);let r=this.morphTargetInfluences;if(s&&r){Er.set(0,0,0);for(let A=0,a=s.length;A<a;A++){let d=r[A],o=s[A];d!==0&&(Ed.fromBufferAttribute(o,B),n?Er.addScaledVector(Ed,d):Er.addScaledVector(Ed.sub(t),d))}t.add(Er)}return t}intersectsFrustum(B){return B.intersectsObject(this)}raycast(B,t){let i=this.geometry,e=this.material,s=this.matrixWorld;e!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(s),GU.copy(B.ray).recast(B.near),!(Or.containsPoint(GU.origin)===!1&&(GU.intersectSphere(Or,Kh)===null||GU.origin.distanceToSquared(Kh)>(B.far-B.near)**2))&&(Ch.copy(s).invert(),GU.copy(B.ray).applyMatrix4(Ch),!(i.boundingBox!==null&&GU.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(B,t,GU)))}_computeIntersections(B,t,i){let e,s=this.geometry,n=this.material,r=s.index,A=s.attributes.position,a=s.attributes.uv,d=s.attributes.uv1,o=s.attributes.normal,c=s.groups,p=s.drawRange;if(r!==null)if(Array.isArray(n))for(let l=0,I=c.length;l<I;l++){let h=c[l],m=n[h.materialIndex],u=Math.max(h.start,p.start),k=Math.min(r.count,Math.min(h.start+h.count,p.start+p.count));for(let Z=u,R=k;Z<R;Z+=3){let M=r.getX(Z),x=r.getX(Z+1),$=r.getX(Z+2);e=Vr(this,m,B,i,a,d,o,M,x,$),e&&(e.faceIndex=Math.floor(Z/3),e.face.materialIndex=h.materialIndex,t.push(e))}}else{let l=Math.max(0,p.start),I=Math.min(r.count,p.start+p.count);for(let h=l,m=I;h<m;h+=3){let u=r.getX(h),k=r.getX(h+1),Z=r.getX(h+2);e=Vr(this,n,B,i,a,d,o,u,k,Z),e&&(e.faceIndex=Math.floor(h/3),t.push(e))}}else if(A!==void 0)if(Array.isArray(n))for(let l=0,I=c.length;l<I;l++){let h=c[l],m=n[h.materialIndex],u=Math.max(h.start,p.start),k=Math.min(A.count,Math.min(h.start+h.count,p.start+p.count));for(let Z=u,R=k;Z<R;Z+=3){let M=Z,x=Z+1,$=Z+2;e=Vr(this,m,B,i,a,d,o,M,x,$),e&&(e.faceIndex=Math.floor(Z/3),e.face.materialIndex=h.materialIndex,t.push(e))}}else{let l=Math.max(0,p.start),I=Math.min(A.count,p.start+p.count);for(let h=l,m=I;h<m;h+=3){let u=h,k=h+1,Z=h+2;e=Vr(this,n,B,i,a,d,o,u,k,Z),e&&(e.faceIndex=Math.floor(h/3),t.push(e))}}}};function j8(U,B,t,i,e,s,n,r){let A;if(B.side===Lt?A=i.intersectTriangle(n,s,e,!0,r):A=i.intersectTriangle(e,s,n,B.side===MU,r),A===null)return null;Tr.copy(r),Tr.applyMatrix4(U.matrixWorld);let a=t.ray.origin.distanceTo(Tr);return a<t.near||a>t.far?null:{distance:a,point:Tr.clone(),object:U}}function Vr(U,B,t,i,e,s,n,r,A,a){U.getVertexPosition(r,Wr),U.getVertexPosition(A,vr),U.getVertexPosition(a,Hr);let d=j8(U,B,t,i,Wr,vr,Hr,Sh);if(d){let o=new F;lU.getBarycoord(Sh,Wr,vr,Hr,o),e&&(d.uv=lU.getInterpolatedAttribute(e,r,A,a,o,new pB)),s&&(d.uv1=lU.getInterpolatedAttribute(s,r,A,a,o,new pB)),n&&(d.normal=lU.getInterpolatedAttribute(n,r,A,a,o,new F),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let c={a:r,b:A,c:a,normal:new F,materialIndex:0};lU.getNormal(Wr,vr,Hr,c.normal),d.face=c,d.barycoord=o}return d}var cn=new ft,bh=new ft,Nh=new ft,z8=new ft,Jh=new Ut,Lr=new F,Td=new ke,Gh=new Ut,Vd=new FU,Mn=class extends NB{constructor(B,t){super(B,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yd,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let B=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vi),this.boundingBox.makeEmpty();let t=B.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Lr),this.boundingBox.expandByPoint(Lr)}computeBoundingSphere(){let B=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ke),this.boundingSphere.makeEmpty();let t=B.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Lr),this.boundingSphere.expandByPoint(Lr)}copy(B,t){return super.copy(B,t),this.bindMode=B.bindMode,this.bindMatrix.copy(B.bindMatrix),this.bindMatrixInverse.copy(B.bindMatrixInverse),this.skeleton=B.skeleton,this.boundingBox=B.boundingBox!==null?B.boundingBox.clone():null,this.boundingSphere=B.boundingSphere!==null?B.boundingSphere.clone():null,this}raycast(B,t){let i=this.material,e=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Td.copy(this.boundingSphere),Td.applyMatrix4(e),B.ray.intersectsSphere(Td)!==!1&&(Gh.copy(e).invert(),Vd.copy(B.ray).applyMatrix4(Gh),!(this.boundingBox!==null&&Vd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(B,t,Vd)))}getVertexPosition(B,t){return super.getVertexPosition(B,t),this.applyBoneTransform(B,t),t}bind(B,t){this.skeleton=B,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let B=new ft,t=this.geometry.attributes.skinWeight;for(let i=0,e=t.count;i<e;i++){B.fromBufferAttribute(t,i);let s=1/B.manhattanLength();s!==1/0?B.multiplyScalar(s):B.set(1,0,0,0),t.setXYZW(i,B.x,B.y,B.z,B.w)}}updateMatrixWorld(B){super.updateMatrixWorld(B),this.bindMode===Yd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===M0?this.bindMatrixInverse.copy(this.bindMatrix).invert():QB("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(B,t){let i=this.skeleton,e=this.geometry;bh.fromBufferAttribute(e.attributes.skinIndex,B),Nh.fromBufferAttribute(e.attributes.skinWeight,B),t.isVector4?(cn.copy(t),t.set(0,0,0,0)):(cn.set(t.x,t.y,t.z,1),t.set(0,0,0)),cn.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let n=Nh.getComponent(s);if(n!==0){let r=bh.getComponent(s);Jh.multiplyMatrices(i.bones[r].matrixWorld,i.boneInverses[r]),t.addScaledVector(z8.copy(cn).applyMatrix4(Jh),n)}}return t.isVector4&&(t.w=cn.w),t.applyMatrix4(this.bindMatrixInverse)}},bs=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},uU=class extends bi{constructor(B=null,t=1,i=1,e,s,n,r,A,a=Ai,d=Ai,o,c){super(null,n,r,A,a,d,e,s,o,c),this.isDataTexture=!0,this.image={data:B,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jh=new Ut,_8=new Ut,gn=class U{constructor(B=[],t=[]){this.uuid=De(),this.bones=B.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let B=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(B.length*16),t.length===0)this.calculateInverses();else if(B.length!==t.length){QB("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,e=this.bones.length;i<e;i++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let B=0,t=this.bones.length;B<t;B++){let i=new Ut;this.bones[B]&&i.copy(this.bones[B].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let B=0,t=this.bones.length;B<t;B++){let i=this.bones[B];i&&i.matrixWorld.copy(this.boneInverses[B]).invert()}for(let B=0,t=this.bones.length;B<t;B++){let i=this.bones[B];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let B=this.bones,t=this.boneInverses,i=this.boneMatrices,e=this.boneTexture;for(let s=0,n=B.length;s<n;s++){let r=B[s]?B[s].matrixWorld:_8;jh.multiplyMatrices(r,t[s]),jh.toArray(i,s*16)}e!==null&&(e.needsUpdate=!0)}clone(){return new U(this.bones,this.boneInverses)}computeBoneTexture(){let B=Math.sqrt(this.bones.length*4);B=Math.ceil(B/4)*4,B=Math.max(B,4);let t=new Float32Array(B*B*4);t.set(this.boneMatrices);let i=new uU(t,B,B,se,Qi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(B){for(let t=0,i=this.bones.length;t<i;t++){let e=this.bones[t];if(e.name===B)return e}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(B,t){this.uuid=B.uuid;for(let i=0,e=B.bones.length;i<e;i++){let s=B.bones[i],n=t[s];n===void 0&&(QB("Skeleton: No bone found with UUID:",s),n=new bs),this.bones.push(n),this.boneInverses.push(new Ut().fromArray(B.boneInverses[i]))}return this.init(),this}toJSON(){let B={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};B.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let e=0,s=t.length;e<s;e++){let n=t[e];B.bones.push(n.uuid);let r=i[e];B.boneInverses.push(r.toArray())}return B}},qn=class extends At{constructor(B,t,i,e=1){super(B,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=e}copy(B){return super.copy(B),this.meshPerAttribute=B.meshPerAttribute,this}toJSON(){let B=super.toJSON();return B.meshPerAttribute=this.meshPerAttribute,B.isInstancedBufferAttribute=!0,B}},us=new Ut,zh=new Ut,Pr=[],_h=new Vi,X8=new Ut,hn=new NB,pn=new ke,Li=class extends NB{constructor(B,t,i){super(B,t),this.isInstancedMesh=!0,this.instanceMatrix=new qn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<i;e++)this.setMatrixAt(e,X8)}computeBoundingBox(){let B=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),B.boundingBox===null&&B.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,us),_h.copy(B.boundingBox).applyMatrix4(us),this.boundingBox.union(_h)}computeBoundingSphere(){let B=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ke),B.boundingSphere===null&&B.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,us),pn.copy(B.boundingSphere).applyMatrix4(us),this.boundingSphere.union(pn)}copy(B,t){return super.copy(B,t),this.instanceMatrix.copy(B.instanceMatrix),this.morphTexture=B.morphTexture!==null?B.morphTexture.clone():null,this.instanceColor=B.instanceColor!==null?B.instanceColor.clone():null,this.count=B.count,this.boundingBox=B.boundingBox!==null?B.boundingBox.clone():null,this.boundingSphere=B.boundingSphere!==null?B.boundingSphere.clone():null,this}getColorAt(B,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,B*3)}getMatrixAt(B,t){return t.fromArray(this.instanceMatrix.array,B*16)}getMorphAt(B,t){let i=t.morphTargetInfluences,e=this.morphTexture.source.data.data,s=i.length+1,n=B*s+1;for(let r=0;r<i.length;r++)i[r]=e[n+r]}raycast(B,t){let i=this.matrixWorld,e=this.count;if(hn.geometry=this.geometry,hn.material=this.material,hn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pn.copy(this.boundingSphere),pn.applyMatrix4(i),B.ray.intersectsSphere(pn)!==!1))for(let s=0;s<e;s++){this.getMatrixAt(s,us),zh.multiplyMatrices(i,us),hn.matrixWorld=zh,hn.raycast(B,Pr);for(let n=0,r=Pr.length;n<r;n++){let A=Pr[n];A.instanceId=s,A.object=this,t.push(A)}Pr.length=0}}setColorAt(B,t){return this.instanceColor===null&&(this.instanceColor=new qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,B*3),this}setMatrixAt(B,t){return t.toArray(this.instanceMatrix.array,B*16),this}setMorphAt(B,t){let i=t.morphTargetInfluences,e=i.length+1;this.morphTexture===null&&(this.morphTexture=new uU(new Float32Array(e*this.count),e,this.count,Qa,Qi));let s=this.morphTexture.source.data.data,n=0;for(let a=0;a<i.length;a++)n+=i[a];let r=this.geometry.morphTargetsRelative?1:1-n,A=e*B;return s[A]=r,s.set(i,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jU=new ke,F8=new pB(.5,.5),wr=new F,kU=class{constructor(B=new ue,t=new ue,i=new ue,e=new ue,s=new ue,n=new ue){this.planes=[B,t,i,e,s,n]}set(B,t,i,e,s,n){let r=this.planes;return r[0].copy(B),r[1].copy(t),r[2].copy(i),r[3].copy(e),r[4].copy(s),r[5].copy(n),this}copy(B){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(B.planes[i]);return this}setFromProjectionMatrix(B,t=te,i=!1){let e=this.planes,s=B.elements,n=s[0],r=s[1],A=s[2],a=s[3],d=s[4],o=s[5],c=s[6],p=s[7],l=s[8],I=s[9],h=s[10],m=s[11],u=s[12],k=s[13],Z=s[14],R=s[15];if(e[0].setComponents(a-n,p-d,m-l,R-u).normalize(),e[1].setComponents(a+n,p+d,m+l,R+u).normalize(),e[2].setComponents(a+r,p+o,m+I,R+k).normalize(),e[3].setComponents(a-r,p-o,m-I,R-k).normalize(),i)e[4].setComponents(A,c,h,Z).normalize(),e[5].setComponents(a-A,p-c,m-h,R-Z).normalize();else if(e[4].setComponents(a-A,p-c,m-h,R-Z).normalize(),t===te)e[5].setComponents(a+A,p+c,m+h,R+Z).normalize();else if(t===gs)e[5].setComponents(A,c,h,Z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(B){if(B.boundingSphere!==void 0)B.boundingSphere===null&&B.computeBoundingSphere(),jU.copy(B.boundingSphere).applyMatrix4(B.matrixWorld);else{let t=B.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jU.copy(t.boundingSphere).applyMatrix4(B.matrixWorld)}return this.intersectsSphere(jU)}intersectsSprite(B){jU.center.set(0,0,0);let t=F8.distanceTo(B.center);return jU.radius=.7071067811865476+t,jU.applyMatrix4(B.matrixWorld),this.intersectsSphere(jU)}intersectsSphere(B){let t=this.planes,i=B.center,e=-B.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<e)return!1;return!0}intersectsBox(B){let t=this.planes;for(let i=0;i<6;i++){let e=t[i];if(wr.x=e.normal.x>0?B.max.x:B.min.x,wr.y=e.normal.y>0?B.max.y:B.min.y,wr.z=e.normal.z>0?B.max.z:B.min.z,e.distanceToPoint(wr)<0)return!1}return!0}containsPoint(B){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(B)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new Ut,Za=class U{constructor(){this.coordinateSystem=te,this._frustums=[],this._count=0}setFromArrayCamera(B){let t=B.cameras,i=this._frustums;for(let e=0;e<t.length;e++){let s=t[e];Xh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[e]===void 0&&(i[e]=new kU),i[e].setFromProjectionMatrix(Xh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(B){return this._frustums[B]}intersectsObject(B){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(B))return!0;return!1}intersectsSprite(B){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(B))return!0;return!1}intersectsSphere(B){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(B))return!0;return!1}intersectsBox(B){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(B))return!0;return!1}containsPoint(B){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(B))return!0;return!1}copy(B){this.coordinateSystem=B.coordinateSystem;let t=this._frustums,i=B._frustums;for(let e=0;e<B._count;e++)t[e]===void 0&&(t[e]=new kU),t[e].copy(i[e]);return this._count=B._count,this}clone(){return new U().copy(this)}};var Ia=class extends Pe{constructor(B){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new VB(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(B)}copy(B){return super.copy(B),this.color.copy(B.color),this.map=B.map,this.alphaMap=B.alphaMap,this.size=B.size,this.sizeAttenuation=B.sizeAttenuation,this.fog=B.fog,this}},Fh=new Ut,eo=new FU,Qr=new ke,Yr=new F,fn=class extends Dt{constructor(B=new pt,t=new Ia){super(),this.isPoints=!0,this.type="Points",this.geometry=B,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(B,t){return super.copy(B,t),B.morphTargetInfluences!==void 0?this.morphTargetInfluences=B.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,B.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},B.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(B.material)?B.material.slice():B.material,this.geometry=B.geometry,this}intersectsFrustum(B){return B.intersectsObject(this)}raycast(B,t){let i=this.geometry,e=this.matrixWorld,s=B.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(e),Qr.radius+=s,B.ray.intersectsSphere(Qr)===!1)return;Fh.copy(e).invert(),eo.copy(B.ray).applyMatrix4(Fh);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),A=r*r,a=i.index,o=i.attributes.position;if(a!==null){let c=Math.max(0,n.start),p=Math.min(a.count,n.start+n.count);for(let l=c,I=p;l<I;l++){let h=a.getX(l);Yr.fromBufferAttribute(o,h),yh(Yr,h,A,e,B,t,this)}}else{let c=Math.max(0,n.start),p=Math.min(o.count,n.start+n.count);for(let l=c,I=p;l<I;l++)Yr.fromBufferAttribute(o,l),yh(Yr,l,A,e,B,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let e=t[i[0]];if(e!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=e.length;s<n;s++){let r=e[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}};function yh(U,B,t,i,e,s,n){let r=eo.distanceSqToPoint(U);if(r<t){let A=new F;eo.closestPointToPoint(U,A),A.applyMatrix4(i);let a=e.ray.origin.distanceTo(A);if(a<e.near||a>e.far)return;s.push({distance:a,distanceToRay:Math.sqrt(r),point:A,index:B,face:null,faceIndex:null,barycoord:null,object:n})}}var Cn=class extends bi{constructor(B=[],t=LU,i,e,s,n,r,A,a,d){super(B,t,i,e,s,n,r,A,a,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(B){this.image=B}};var xe=class extends bi{constructor(B,t,i=wi,e,s,n,r=Ai,A=Ai,a,d=Le,o=1){if(d!==Le&&d!==Qe)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:B,height:t,depth:o};super(c,e,s,n,r,A,d,i,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(B){return super.copy(B),this.source=new Cs(Object.assign({},B.image)),this.compareFunction=B.compareFunction,this}toJSON(B){let t=super.toJSON(B);return t.compareFunction=this.compareFunction,t}},Kn=class extends xe{constructor(B,t=wi,i=LU,e,s,n=Ai,r=Ai,A,a=Le){let d={width:B,height:B,depth:1},o=[d,d,d,d,d,d];super(B,B,t,i,e,s,n,r,A,a),this.image=o,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(B){this.image=B}},Sn=class extends bi{constructor(B=null){super(),this.sourceTexture=B,this.isExternalTexture=!0}copy(B){return super.copy(B),this.sourceTexture=B.sourceTexture,this}},Ne=class U extends pt{constructor(B=1,t=1,i=1,e=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:B,height:t,depth:i,widthSegments:e,heightSegments:s,depthSegments:n};let r=this;e=Math.floor(e),s=Math.floor(s),n=Math.floor(n);let A=[],a=[],d=[],o=[],c=0,p=0;l("z","y","x",-1,-1,i,t,B,n,s,0),l("z","y","x",1,-1,i,t,-B,n,s,1),l("x","z","y",1,1,B,i,t,e,n,2),l("x","z","y",1,-1,B,i,-t,e,n,3),l("x","y","z",1,-1,B,t,i,e,s,4),l("x","y","z",-1,-1,B,t,-i,e,s,5),this.setIndex(A),this.setAttribute("position",new EB(a,3)),this.setAttribute("normal",new EB(d,3)),this.setAttribute("uv",new EB(o,2));function l(I,h,m,u,k,Z,R,M,x,$,q){let g=Z/x,f=R/$,b=Z/2,J=R/2,S=M/2,v=x+1,j=$+1,X=0,W=0,z=new F;for(let O=0;O<j;O++){let H=O*f-J;for(let Y=0;Y<v;Y++){let aB=Y*g-b;z[I]=aB*u,z[h]=H*k,z[m]=S,a.push(z.x,z.y,z.z),z[I]=0,z[h]=0,z[m]=M>0?1:-1,d.push(z.x,z.y,z.z),o.push(Y/x),o.push(1-O/$),X+=1}}for(let O=0;O<$;O++)for(let H=0;H<x;H++){let Y=c+H+v*O,aB=c+H+v*(O+1),T=c+(H+1)+v*(O+1),V=c+(H+1)+v*O;A.push(Y,aB,V),A.push(aB,T,V),W+=6}r.addGroup(p,W,q),p+=W,c+=X}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new U(B.width,B.height,B.depth,B.widthSegments,B.heightSegments,B.depthSegments)}},bn=class U extends pt{constructor(B=1,t=1,i=4,e=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:B,height:t,capSegments:i,radialSegments:e,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),e=Math.max(3,Math.floor(e)),s=Math.max(1,Math.floor(s));let n=[],r=[],A=[],a=[],d=t/2,o=Math.PI/2*B,c=t,p=2*o+c,l=i*2+s,I=e+1,h=new F,m=new F;for(let u=0;u<=l;u++){let k=0,Z=0,R=0,M=0;if(u<=i){let q=u/i,g=q*Math.PI/2;Z=-d-B*Math.cos(g),R=B*Math.sin(g),M=-B*Math.cos(g),k=q*o}else if(u<=i+s){let q=(u-i)/s;Z=-d+q*t,R=B,M=0,k=o+q*c}else{let q=(u-i-s)/i,g=q*Math.PI/2;Z=d+B*Math.sin(g),R=B*Math.cos(g),M=B*Math.sin(g),k=o+c+q*o}let x=Math.max(0,Math.min(1,k/p)),$=0;u===0?$=.5/e:u===l&&($=-.5/e);for(let q=0;q<=e;q++){let g=q/e,f=g*Math.PI*2,b=Math.sin(f),J=Math.cos(f);m.x=-R*J,m.y=Z,m.z=R*b,r.push(m.x,m.y,m.z),h.set(-R*J,M,R*b),h.normalize(),A.push(h.x,h.y,h.z),a.push(g+$,x)}if(u>0){let q=(u-1)*I;for(let g=0;g<e;g++){let f=q+g,b=q+g+1,J=u*I+g,S=u*I+g+1;n.push(f,b,J),n.push(b,S,J)}}}this.setIndex(n),this.setAttribute("position",new EB(r,3)),this.setAttribute("normal",new EB(A,3)),this.setAttribute("uv",new EB(a,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new U(B.radius,B.height,B.capSegments,B.radialSegments,B.heightSegments)}},xU=class U extends pt{constructor(B=1,t=32,i=0,e=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:B,segments:t,thetaStart:i,thetaLength:e},t=Math.max(3,t);let s=[],n=[],r=[],A=[],a=new F,d=new pB;n.push(0,0,0),r.push(0,0,1),A.push(.5,.5);for(let o=0,c=3;o<=t;o++,c+=3){let p=i+o/t*e;a.x=B*Math.cos(p),a.y=B*Math.sin(p),n.push(a.x,a.y,a.z),r.push(0,0,1),d.x=(n[c]/B+1)/2,d.y=(n[c+1]/B+1)/2,A.push(d.x,d.y)}for(let o=1;o<=t;o++)s.push(o,o+1,0);this.setIndex(s),this.setAttribute("position",new EB(n,3)),this.setAttribute("normal",new EB(r,3)),this.setAttribute("uv",new EB(A,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new U(B.radius,B.segments,B.thetaStart,B.thetaLength)}},Ze=class U extends pt{constructor(B=1,t=1,i=1,e=32,s=1,n=!1,r=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:B,radiusBottom:t,height:i,radialSegments:e,heightSegments:s,openEnded:n,thetaStart:r,thetaLength:A};let a=this;e=Math.floor(e),s=Math.floor(s);let d=[],o=[],c=[],p=[],l=0,I=[],h=i/2,m=0;u(),n===!1&&(B>0&&k(!0),t>0&&k(!1)),this.setIndex(d),this.setAttribute("position",new EB(o,3)),this.setAttribute("normal",new EB(c,3)),this.setAttribute("uv",new EB(p,2));function u(){let Z=new F,R=new F,M=0,x=(t-B)/i;for(let $=0;$<=s;$++){let q=[],g=$/s,f=g*(t-B)+B;for(let b=0;b<=e;b++){let J=b/e,S=J*A+r,v=Math.sin(S),j=Math.cos(S);R.x=f*v,R.y=-g*i+h,R.z=f*j,o.push(R.x,R.y,R.z),Z.set(v,x,j).normalize(),c.push(Z.x,Z.y,Z.z),p.push(J,1-g),q.push(l++)}I.push(q)}for(let $=0;$<e;$++)for(let q=0;q<s;q++){let g=I[q][$],f=I[q+1][$],b=I[q+1][$+1],J=I[q][$+1];(B>0||q!==0)&&(d.push(g,f,J),M+=3),(t>0||q!==s-1)&&(d.push(f,b,J),M+=3)}a.addGroup(m,M,0),m+=M}function k(Z){let R=l,M=new pB,x=new F,$=0,q=Z===!0?B:t,g=Z===!0?1:-1;for(let b=1;b<=e;b++)o.push(0,h*g,0),c.push(0,g,0),p.push(.5,.5),l++;let f=l;for(let b=0;b<=e;b++){let S=b/e*A+r,v=Math.cos(S),j=Math.sin(S);x.x=q*j,x.y=h*g,x.z=q*v,o.push(x.x,x.y,x.z),c.push(0,g,0),M.x=v*.5+.5,M.y=j*.5*g+.5,p.push(M.x,M.y),l++}for(let b=0;b<e;b++){let J=R+b,S=f+b;Z===!0?d.push(S,S+1,J):d.push(S+1,S,J),$+=3}a.addGroup(m,$,Z===!0?1:2),m+=$}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new U(B.radiusTop,B.radiusBottom,B.height,B.radialSegments,B.heightSegments,B.openEnded,B.thetaStart,B.thetaLength)}},Ns=class U extends Ze{constructor(B=1,t=1,i=32,e=1,s=!1,n=0,r=Math.PI*2){super(0,B,t,i,e,s,n,r),this.type="ConeGeometry",this.parameters={radius:B,height:t,radialSegments:i,heightSegments:e,openEnded:s,thetaStart:n,thetaLength:r}}static fromJSON(B){return new U(B.radius,B.height,B.radialSegments,B.heightSegments,B.openEnded,B.thetaStart,B.thetaLength)}},Nn=class U extends pt{constructor(B=[],t=[],i=1,e=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:B,indices:t,radius:i,detail:e};let s=[],n=[];r(e),a(i),d(),this.setAttribute("position",new EB(s,3)),this.setAttribute("normal",new EB(s.slice(),3)),this.setAttribute("uv",new EB(n,2)),e===0?this.computeVertexNormals():this.normalizeNormals();function r(u){let k=new F,Z=new F,R=new F;for(let M=0;M<t.length;M+=3)p(t[M+0],k),p(t[M+1],Z),p(t[M+2],R),A(k,Z,R,u)}function A(u,k,Z,R){let M=R+1,x=[];for(let $=0;$<=M;$++){x[$]=[];let q=u.clone().lerp(Z,$/M),g=k.clone().lerp(Z,$/M),f=M-$;for(let b=0;b<=f;b++)b===0&&$===M?x[$][b]=q:x[$][b]=q.clone().lerp(g,b/f)}for(let $=0;$<M;$++)for(let q=0;q<2*(M-$)-1;q++){let g=Math.floor(q/2);q%2===0?(c(x[$][g+1]),c(x[$+1][g]),c(x[$][g])):(c(x[$][g+1]),c(x[$+1][g+1]),c(x[$+1][g]))}}function a(u){let k=new F;for(let Z=0;Z<s.length;Z+=3)k.x=s[Z+0],k.y=s[Z+1],k.z=s[Z+2],k.normalize().multiplyScalar(u),s[Z+0]=k.x,s[Z+1]=k.y,s[Z+2]=k.z}function d(){let u=new F;for(let k=0;k<s.length;k+=3){u.x=s[k+0],u.y=s[k+1],u.z=s[k+2];let Z=h(u)/2/Math.PI+.5,R=m(u)/Math.PI+.5;n.push(Z,1-R)}l(),o()}function o(){for(let u=0;u<n.length;u+=6){let k=n[u+0],Z=n[u+2],R=n[u+4],M=Math.max(k,Z,R),x=Math.min(k,Z,R);M>.9&&x<.1&&(k<.2&&(n[u+0]+=1),Z<.2&&(n[u+2]+=1),R<.2&&(n[u+4]+=1))}}function c(u){s.push(u.x,u.y,u.z)}function p(u,k){let Z=u*3;k.x=B[Z+0],k.y=B[Z+1],k.z=B[Z+2]}function l(){let u=new F,k=new F,Z=new F,R=new F,M=new pB,x=new pB,$=new pB;for(let q=0,g=0;q<s.length;q+=9,g+=6){u.set(s[q+0],s[q+1],s[q+2]),k.set(s[q+3],s[q+4],s[q+5]),Z.set(s[q+6],s[q+7],s[q+8]),M.set(n[g+0],n[g+1]),x.set(n[g+2],n[g+3]),$.set(n[g+4],n[g+5]),R.copy(u).add(k).add(Z).divideScalar(3);let f=h(R);I(M,g+0,u,f),I(x,g+2,k,f),I($,g+4,Z,f)}}function I(u,k,Z,R){R<0&&u.x===1&&(n[k]=u.x-1),Z.x===0&&Z.z===0&&(n[k]=R/2/Math.PI+.5)}function h(u){return Math.atan2(u.z,-u.x)}function m(u){return Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new U(B.vertices,B.indices,B.radius,B.detail)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){QB("Curve: .getPoint() not implemented.")}getPointAt(B,t){let i=this.getUtoTmapping(B);return this.getPoint(i,t)}getPoints(B=5){let t=[];for(let i=0;i<=B;i++)t.push(this.getPoint(i/B));return t}getSpacedPoints(B=5){let t=[];for(let i=0;i<=B;i++)t.push(this.getPointAt(i/B));return t}getLength(){let B=this.getLengths();return B[B.length-1]}getLengths(B=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===B+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,e=this.getPoint(0),s=0;t.push(0);for(let n=1;n<=B;n++)i=this.getPoint(n/B),s+=i.distanceTo(e),t.push(s),e=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(B,t=null){let i=this.getLengths(),e=0,s=i.length,n;t?n=t:n=B*i[s-1];let r=0,A=s-1,a;for(;r<=A;)if(e=Math.floor(r+(A-r)/2),a=i[e]-n,a<0)r=e+1;else if(a>0)A=e-1;else{A=e;break}if(e=A,i[e]===n)return e/(s-1);let d=i[e],c=i[e+1]-d,p=(n-d)/c;return(e+p)/(s-1)}getTangent(B,t){let e=B-1e-4,s=B+1e-4;e<0&&(e=0),s>1&&(s=1);let n=this.getPoint(e),r=this.getPoint(s),A=t||(n.isVector2?new pB:new F);return A.copy(r).sub(n).normalize(),A}getTangentAt(B,t){let i=this.getUtoTmapping(B);return this.getTangent(i,t)}computeFrenetFrames(B,t=!1){let i=new F,e=[],s=[],n=[],r=new F,A=new Ut;for(let p=0;p<=B;p++){let l=p/B;e[p]=this.getTangentAt(l,new F)}s[0]=new F,n[0]=new F;let a=Number.MAX_VALUE,d=Math.abs(e[0].x),o=Math.abs(e[0].y),c=Math.abs(e[0].z);d<=a&&(a=d,i.set(1,0,0)),o<=a&&(a=o,i.set(0,1,0)),c<=a&&i.set(0,0,1),r.crossVectors(e[0],i).normalize(),s[0].crossVectors(e[0],r),n[0].crossVectors(e[0],s[0]);for(let p=1;p<=B;p++){if(s[p]=s[p-1].clone(),n[p]=n[p-1].clone(),r.crossVectors(e[p-1],e[p]),r.length()>Number.EPSILON){r.normalize();let l=Math.acos(kt(e[p-1].dot(e[p]),-1,1));s[p].applyMatrix4(A.makeRotationAxis(r,l))}n[p].crossVectors(e[p],s[p])}if(t===!0){let p=Math.acos(kt(s[0].dot(s[B]),-1,1));p/=B,e[0].dot(r.crossVectors(s[0],s[B]))>0&&(p=-p);for(let l=1;l<=B;l++)s[l].applyMatrix4(A.makeRotationAxis(e[l],p*l)),n[l].crossVectors(e[l],s[l])}return{tangents:e,normals:s,binormals:n}}clone(){return new this.constructor().copy(this)}copy(B){return this.arcLengthDivisions=B.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let B={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return B.arcLengthDivisions=this.arcLengthDivisions,B.type=this.type,B}fromJSON(B){return this.arcLengthDivisions=B.arcLengthDivisions,this.cacheArcLengths=null,this}},Js=class extends Ni{constructor(B=0,t=0,i=1,e=1,s=0,n=Math.PI*2,r=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=B,this.aY=t,this.xRadius=i,this.yRadius=e,this.aStartAngle=s,this.aEndAngle=n,this.aClockwise=r,this.aRotation=A}getPoint(B,t=new pB){let i=t,e=Math.PI*2,s=this.aEndAngle-this.aStartAngle,n=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=e;for(;s>e;)s-=e;s<Number.EPSILON&&(n?s=0:s=e),this.aClockwise===!0&&!n&&(s===e?s=-e:s=s-e);let r=this.aStartAngle+B*s,A=this.aX+this.xRadius*Math.cos(r),a=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){let d=Math.cos(this.aRotation),o=Math.sin(this.aRotation),c=A-this.aX,p=a-this.aY;A=c*d-p*o+this.aX,a=c*o+p*d+this.aY}return i.set(A,a)}copy(B){return super.copy(B),this.aX=B.aX,this.aY=B.aY,this.xRadius=B.xRadius,this.yRadius=B.yRadius,this.aStartAngle=B.aStartAngle,this.aEndAngle=B.aEndAngle,this.aClockwise=B.aClockwise,this.aRotation=B.aRotation,this}toJSON(){let B=super.toJSON();return B.aX=this.aX,B.aY=this.aY,B.xRadius=this.xRadius,B.yRadius=this.yRadius,B.aStartAngle=this.aStartAngle,B.aEndAngle=this.aEndAngle,B.aClockwise=this.aClockwise,B.aRotation=this.aRotation,B}fromJSON(B){return super.fromJSON(B),this.aX=B.aX,this.aY=B.aY,this.xRadius=B.xRadius,this.yRadius=B.yRadius,this.aStartAngle=B.aStartAngle,this.aEndAngle=B.aEndAngle,this.aClockwise=B.aClockwise,this.aRotation=B.aRotation,this}},$a=class extends Js{constructor(B,t,i,e,s,n){super(B,t,i,i,e,s,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Fo(){let U=0,B=0,t=0,i=0;function e(s,n,r,A){U=s,B=r,t=-3*s+3*n-2*r-A,i=2*s-2*n+r+A}return{initCatmullRom:function(s,n,r,A,a){e(n,r,a*(r-s),a*(A-n))},initNonuniformCatmullRom:function(s,n,r,A,a,d,o){let c=(n-s)/a-(r-s)/(a+d)+(r-n)/d,p=(r-n)/d-(A-n)/(d+o)+(A-r)/o;c*=d,p*=d,e(n,r,c,p)},calc:function(s){let n=s*s,r=n*s;return U+B*s+t*n+i*r}}}var Oh=new F,Wh=new F,Ld=new Fo,Pd=new Fo,wd=new Fo,Gs=class extends Ni{constructor(B=[],t=!1,i="centripetal",e=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=B,this.closed=t,this.curveType=i,this.tension=e}getPoint(B,t=new F){let i=t,e=this.points,s=e.length,n=(s-(this.closed?0:1))*B,r=Math.floor(n),A=n-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:A===0&&r===s-1&&(r=s-2,A=1);let a,d;this.closed||r>0?a=e[(r-1)%s]:(Wh.subVectors(e[0],e[1]).add(e[0]),a=Wh);let o=e[r%s],c=e[(r+1)%s];if(this.closed||r+2<s?d=e[(r+2)%s]:(Oh.subVectors(e[s-1],e[s-2]).add(e[s-1]),d=Oh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,l=Math.pow(a.distanceToSquared(o),p),I=Math.pow(o.distanceToSquared(c),p),h=Math.pow(c.distanceToSquared(d),p);I<1e-4&&(I=1),l<1e-4&&(l=I),h<1e-4&&(h=I),Ld.initNonuniformCatmullRom(a.x,o.x,c.x,d.x,l,I,h),Pd.initNonuniformCatmullRom(a.y,o.y,c.y,d.y,l,I,h),wd.initNonuniformCatmullRom(a.z,o.z,c.z,d.z,l,I,h)}else this.curveType==="catmullrom"&&(Ld.initCatmullRom(a.x,o.x,c.x,d.x,this.tension),Pd.initCatmullRom(a.y,o.y,c.y,d.y,this.tension),wd.initCatmullRom(a.z,o.z,c.z,d.z,this.tension));return i.set(Ld.calc(A),Pd.calc(A),wd.calc(A)),i}copy(B){super.copy(B),this.points=[];for(let t=0,i=B.points.length;t<i;t++){let e=B.points[t];this.points.push(e.clone())}return this.closed=B.closed,this.curveType=B.curveType,this.tension=B.tension,this}toJSON(){let B=super.toJSON();B.points=[];for(let t=0,i=this.points.length;t<i;t++){let e=this.points[t];B.points.push(e.toArray())}return B.closed=this.closed,B.curveType=this.curveType,B.tension=this.tension,B}fromJSON(B){super.fromJSON(B),this.points=[];for(let t=0,i=B.points.length;t<i;t++){let e=B.points[t];this.points.push(new F().fromArray(e))}return this.closed=B.closed,this.curveType=B.curveType,this.tension=B.tension,this}};function vh(U,B,t,i,e){let s=(i-B)*.5,n=(e-t)*.5,r=U*U,A=U*r;return(2*t-2*i+s+n)*A+(-3*t+3*i-2*s-n)*r+s*U+t}function y8(U,B){let t=1-U;return t*t*B}function O8(U,B){return 2*(1-U)*U*B}function W8(U,B){return U*U*B}function un(U,B,t,i){return y8(U,B)+O8(U,t)+W8(U,i)}function v8(U,B){let t=1-U;return t*t*t*B}function H8(U,B){let t=1-U;return 3*t*t*U*B}function E8(U,B){return 3*(1-U)*U*U*B}function T8(U,B){return U*U*U*B}function kn(U,B,t,i,e){return v8(U,B)+H8(U,t)+E8(U,i)+T8(U,e)}var Jn=class extends Ni{constructor(B=new pB,t=new pB,i=new pB,e=new pB){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=B,this.v1=t,this.v2=i,this.v3=e}getPoint(B,t=new pB){let i=t,e=this.v0,s=this.v1,n=this.v2,r=this.v3;return i.set(kn(B,e.x,s.x,n.x,r.x),kn(B,e.y,s.y,n.y,r.y)),i}copy(B){return super.copy(B),this.v0.copy(B.v0),this.v1.copy(B.v1),this.v2.copy(B.v2),this.v3.copy(B.v3),this}toJSON(){let B=super.toJSON();return B.v0=this.v0.toArray(),B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B.v3=this.v3.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v0.fromArray(B.v0),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this.v3.fromArray(B.v3),this}},Ra=class extends Ni{constructor(B=new F,t=new F,i=new F,e=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=B,this.v1=t,this.v2=i,this.v3=e}getPoint(B,t=new F){let i=t,e=this.v0,s=this.v1,n=this.v2,r=this.v3;return i.set(kn(B,e.x,s.x,n.x,r.x),kn(B,e.y,s.y,n.y,r.y),kn(B,e.z,s.z,n.z,r.z)),i}copy(B){return super.copy(B),this.v0.copy(B.v0),this.v1.copy(B.v1),this.v2.copy(B.v2),this.v3.copy(B.v3),this}toJSON(){let B=super.toJSON();return B.v0=this.v0.toArray(),B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B.v3=this.v3.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v0.fromArray(B.v0),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this.v3.fromArray(B.v3),this}},Gn=class extends Ni{constructor(B=new pB,t=new pB){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=B,this.v2=t}getPoint(B,t=new pB){let i=t;return B===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(B).add(this.v1)),i}getPointAt(B,t){return this.getPoint(B,t)}getTangent(B,t=new pB){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(B,t){return this.getTangent(B,t)}copy(B){return super.copy(B),this.v1.copy(B.v1),this.v2.copy(B.v2),this}toJSON(){let B=super.toJSON();return B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this}},Ma=class extends Ni{constructor(B=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=B,this.v2=t}getPoint(B,t=new F){let i=t;return B===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(B).add(this.v1)),i}getPointAt(B,t){return this.getPoint(B,t)}getTangent(B,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(B,t){return this.getTangent(B,t)}copy(B){return super.copy(B),this.v1.copy(B.v1),this.v2.copy(B.v2),this}toJSON(){let B=super.toJSON();return B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this}},jn=class extends Ni{constructor(B=new pB,t=new pB,i=new pB){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=B,this.v1=t,this.v2=i}getPoint(B,t=new pB){let i=t,e=this.v0,s=this.v1,n=this.v2;return i.set(un(B,e.x,s.x,n.x),un(B,e.y,s.y,n.y)),i}copy(B){return super.copy(B),this.v0.copy(B.v0),this.v1.copy(B.v1),this.v2.copy(B.v2),this}toJSON(){let B=super.toJSON();return B.v0=this.v0.toArray(),B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v0.fromArray(B.v0),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this}},zn=class extends Ni{constructor(B=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=B,this.v1=t,this.v2=i}getPoint(B,t=new F){let i=t,e=this.v0,s=this.v1,n=this.v2;return i.set(un(B,e.x,s.x,n.x),un(B,e.y,s.y,n.y),un(B,e.z,s.z,n.z)),i}copy(B){return super.copy(B),this.v0.copy(B.v0),this.v1.copy(B.v1),this.v2.copy(B.v2),this}toJSON(){let B=super.toJSON();return B.v0=this.v0.toArray(),B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v0.fromArray(B.v0),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this}},_n=class extends Ni{constructor(B=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=B}getPoint(B,t=new pB){let i=t,e=this.points,s=(e.length-1)*B,n=Math.floor(s),r=s-n,A=e[n===0?n:n-1],a=e[n],d=e[n>e.length-2?e.length-1:n+1],o=e[n>e.length-3?e.length-1:n+2];return i.set(vh(r,A.x,a.x,d.x,o.x),vh(r,A.y,a.y,d.y,o.y)),i}copy(B){super.copy(B),this.points=[];for(let t=0,i=B.points.length;t<i;t++){let e=B.points[t];this.points.push(e.clone())}return this}toJSON(){let B=super.toJSON();B.points=[];for(let t=0,i=this.points.length;t<i;t++){let e=this.points[t];B.points.push(e.toArray())}return B}fromJSON(B){super.fromJSON(B),this.points=[];for(let t=0,i=B.points.length;t<i;t++){let e=B.points[t];this.points.push(new pB().fromArray(e))}return this}},ga=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:Gs,CubicBezierCurve:Jn,CubicBezierCurve3:Ra,EllipseCurve:Js,LineCurve:Gn,LineCurve3:Ma,QuadraticBezierCurve:jn,QuadraticBezierCurve3:zn,SplineCurve:_n}),qa=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(B){this.curves.push(B)}closePath(){let B=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!B.equals(t)){let i=B.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ga[i](t,B))}return this}getPoint(B,t){let i=B*this.getLength(),e=this.getCurveLengths(),s=0;for(;s<e.length;){if(e[s]>=i){let n=e[s]-i,r=this.curves[s],A=r.getLength(),a=A===0?0:1-n/A;return r.getPointAt(a,t)}s++}return null}getLength(){let B=this.getCurveLengths();return B[B.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let B=[],t=0;for(let i=0,e=this.curves.length;i<e;i++)t+=this.curves[i].getLength(),B.push(t);return this.cacheLengths=B,B}getSpacedPoints(B=40){let t=[];for(let i=0;i<=B;i++)t.push(this.getPoint(i/B));return this.autoClose&&t.push(t[0]),t}getPoints(B=12){let t=[],i;for(let e=0,s=this.curves;e<s.length;e++){let n=s[e],r=n.isEllipseCurve?B*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?B*n.points.length:B,A=n.getPoints(r);for(let a=0;a<A.length;a++){let d=A[a];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(B){super.copy(B),this.curves=[];for(let t=0,i=B.curves.length;t<i;t++){let e=B.curves[t];this.curves.push(e.clone())}return this.autoClose=B.autoClose,this.cacheLengths=null,this}toJSON(){let B=super.toJSON();B.autoClose=this.autoClose,B.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let e=this.curves[t];B.curves.push(e.toJSON())}return B}fromJSON(B){super.fromJSON(B),this.autoClose=B.autoClose,this.curves=[];for(let t=0,i=B.curves.length;t<i;t++){let e=B.curves[t];this.curves.push(new ga[e.type]().fromJSON(e))}return this.cacheLengths=null,this}},Xn=class extends qa{constructor(B){super(),this.type="Path",this.currentPoint=new pB,B&&this.setFromPoints(B)}setFromPoints(B){this.moveTo(B[0].x,B[0].y);for(let t=1,i=B.length;t<i;t++)this.lineTo(B[t].x,B[t].y);return this}moveTo(B,t){return this.currentPoint.set(B,t),this}lineTo(B,t){let i=new Gn(this.currentPoint.clone(),new pB(B,t));return this.curves.push(i),this.currentPoint.set(B,t),this}quadraticCurveTo(B,t,i,e){let s=new jn(this.currentPoint.clone(),new pB(B,t),new pB(i,e));return this.curves.push(s),this.currentPoint.set(i,e),this}bezierCurveTo(B,t,i,e,s,n){let r=new Jn(this.currentPoint.clone(),new pB(B,t),new pB(i,e),new pB(s,n));return this.curves.push(r),this.currentPoint.set(s,n),this}splineThru(B){let t=[this.currentPoint.clone()].concat(B),i=new _n(t);return this.curves.push(i),this.currentPoint.copy(B[B.length-1]),this}arc(B,t,i,e,s,n){let r=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(B+r,t+A,i,e,s,n),this}absarc(B,t,i,e,s,n){return this.absellipse(B,t,i,i,e,s,n),this}ellipse(B,t,i,e,s,n,r,A){let a=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(B+a,t+d,i,e,s,n,r,A),this}absellipse(B,t,i,e,s,n,r,A){let a=new Js(B,t,i,e,s,n,r,A);if(this.curves.length>0){let o=a.getPoint(0);o.equals(this.currentPoint)||this.lineTo(o.x,o.y)}this.curves.push(a);let d=a.getPoint(1);return this.currentPoint.copy(d),this}copy(B){return super.copy(B),this.currentPoint.copy(B.currentPoint),this}toJSON(){let B=super.toJSON();return B.currentPoint=this.currentPoint.toArray(),B}fromJSON(B){return super.fromJSON(B),this.currentPoint.fromArray(B.currentPoint),this}},ZU=class extends Xn{constructor(B){super(B),this.uuid=De(),this.type="Shape",this.holes=[]}getPointsHoles(B){let t=[];for(let i=0,e=this.holes.length;i<e;i++)t[i]=this.holes[i].getPoints(B);return t}extractPoints(B){return{shape:this.getPoints(B),holes:this.getPointsHoles(B)}}copy(B){super.copy(B),this.holes=[];for(let t=0,i=B.holes.length;t<i;t++){let e=B.holes[t];this.holes.push(e.clone())}return this}toJSON(){let B=super.toJSON();B.uuid=this.uuid,B.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let e=this.holes[t];B.holes.push(e.toJSON())}return B}fromJSON(B){super.fromJSON(B),this.uuid=B.uuid,this.holes=[];for(let t=0,i=B.holes.length;t<i;t++){let e=B.holes[t];this.holes.push(new Xn().fromJSON(e))}return this}};function V8(U,B,t=2){let i=B&&B.length,e=i?B[0]*t:U.length,s=y0(U,0,e,t,!0),n=[];if(!s||s.next===s.prev)return n;let r,A,a;if(i&&(s=Y8(U,B,s,t)),U.length>80*t){r=U[0],A=U[1];let d=r,o=A;for(let c=t;c<e;c+=t){let p=U[c],l=U[c+1];p<r&&(r=p),l<A&&(A=l),p>d&&(d=p),l>o&&(o=l)}a=Math.max(d-r,o-A),a=a!==0?32767/a:0}return Fn(s,n,t,r,A,a,0),n}function y0(U,B,t,i,e){let s;if(e===Ak(U,B,t,i)>0)for(let n=B;n<t;n+=i)s=Hh(n/i|0,U[n],U[n+1],s);else for(let n=t-i;n>=B;n-=i)s=Hh(n/i|0,U[n],U[n+1],s);return s&&js(s,s.next)&&(On(s),s=s.next),s}function yU(U,B){if(!U)return U;B||(B=U);let t=U,i;do if(i=!1,!t.steiner&&(js(t,t.next)||Et(t.prev,t,t.next)===0)){if(On(t),t=B=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==B);return B}function Fn(U,B,t,i,e,s,n){if(!U)return;!n&&s&&ek(U,i,e,s);let r=U;for(;U.prev!==U.next;){let A=U.prev,a=U.next;if(s?P8(U,i,e,s):L8(U)){B.push(A.i,U.i,a.i),On(U),U=a.next,r=a.next;continue}if(U=a,U===r){n?n===1?(U=w8(yU(U),B),Fn(U,B,t,i,e,s,2)):n===2&&Q8(U,B,t,i,e,s):Fn(yU(U),B,t,i,e,s,1);break}}}function L8(U){let B=U.prev,t=U,i=U.next;if(Et(B,t,i)>=0)return!1;let e=B.x,s=t.x,n=i.x,r=B.y,A=t.y,a=i.y,d=Math.min(e,s,n),o=Math.min(r,A,a),c=Math.max(e,s,n),p=Math.max(r,A,a),l=i.next;for(;l!==B;){if(l.x>=d&&l.x<=c&&l.y>=o&&l.y<=p&&ln(e,r,s,A,n,a,l.x,l.y)&&Et(l.prev,l,l.next)>=0)return!1;l=l.next}return!0}function P8(U,B,t,i){let e=U.prev,s=U,n=U.next;if(Et(e,s,n)>=0)return!1;let r=e.x,A=s.x,a=n.x,d=e.y,o=s.y,c=n.y,p=Math.min(r,A,a),l=Math.min(d,o,c),I=Math.max(r,A,a),h=Math.max(d,o,c),m=Uo(p,l,B,t,i),u=Uo(I,h,B,t,i),k=U.prevZ,Z=U.nextZ;for(;k&&k.z>=m&&Z&&Z.z<=u;){if(k.x>=p&&k.x<=I&&k.y>=l&&k.y<=h&&k!==e&&k!==n&&ln(r,d,A,o,a,c,k.x,k.y)&&Et(k.prev,k,k.next)>=0||(k=k.prevZ,Z.x>=p&&Z.x<=I&&Z.y>=l&&Z.y<=h&&Z!==e&&Z!==n&&ln(r,d,A,o,a,c,Z.x,Z.y)&&Et(Z.prev,Z,Z.next)>=0))return!1;Z=Z.nextZ}for(;k&&k.z>=m;){if(k.x>=p&&k.x<=I&&k.y>=l&&k.y<=h&&k!==e&&k!==n&&ln(r,d,A,o,a,c,k.x,k.y)&&Et(k.prev,k,k.next)>=0)return!1;k=k.prevZ}for(;Z&&Z.z<=u;){if(Z.x>=p&&Z.x<=I&&Z.y>=l&&Z.y<=h&&Z!==e&&Z!==n&&ln(r,d,A,o,a,c,Z.x,Z.y)&&Et(Z.prev,Z,Z.next)>=0)return!1;Z=Z.nextZ}return!0}function w8(U,B){let t=U;do{let i=t.prev,e=t.next.next;!js(i,e)&&W0(i,t,t.next,e)&&yn(i,e)&&yn(e,i)&&(B.push(i.i,t.i,e.i),On(t),On(t.next),t=U=e),t=t.next}while(t!==U);return yU(t)}function Q8(U,B,t,i,e,s){let n=U;do{let r=n.next.next;for(;r!==n.prev;){if(n.i!==r.i&&nk(n,r)){let A=v0(n,r);n=yU(n,n.next),A=yU(A,A.next),Fn(n,B,t,i,e,s,0),Fn(A,B,t,i,e,s,0);return}r=r.next}n=n.next}while(n!==U)}function Y8(U,B,t,i){let e=[];for(let s=0,n=B.length;s<n;s++){let r=B[s]*i,A=s<n-1?B[s+1]*i:U.length,a=y0(U,r,A,i,!1);a===a.next&&(a.steiner=!0),e.push(sk(a))}e.sort(D8);for(let s=0;s<e.length;s++)t=Bk(e[s],t);return t}function D8(U,B){let t=U.x-B.x;if(t===0&&(t=U.y-B.y,t===0)){let i=(U.next.y-U.y)/(U.next.x-U.x),e=(B.next.y-B.y)/(B.next.x-B.x);t=i-e}return t}function Bk(U,B){let t=tk(U,B);if(!t)return B;let i=v0(t,U);return yU(i,i.next),yU(t,t.next)}function tk(U,B){let t=B,i=U.x,e=U.y,s=-1/0,n;if(js(U,t))return t;do{if(js(U,t.next))return t.next;if(e<=t.y&&e>=t.next.y&&t.next.y!==t.y){let o=t.x+(e-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(o<=i&&o>s&&(s=o,n=t.x<t.next.x?t:t.next,o===i))return n}t=t.next}while(t!==B);if(!n)return null;let r=n,A=n.x,a=n.y,d=1/0;t=n;do{if(i>=t.x&&t.x>=A&&i!==t.x&&O0(e<a?i:s,e,A,a,e<a?s:i,e,t.x,t.y)){let o=Math.abs(e-t.y)/(i-t.x);yn(t,U)&&(o<d||o===d&&(t.x>n.x||t.x===n.x&&ik(n,t)))&&(n=t,d=o)}t=t.next}while(t!==r);return n}function ik(U,B){return Et(U.prev,U,B.prev)<0&&Et(B.next,U,U.next)<0}function ek(U,B,t,i){let e=U;do e.z===0&&(e.z=Uo(e.x,e.y,B,t,i)),e.prevZ=e.prev,e.nextZ=e.next,e=e.next;while(e!==U);e.prevZ.nextZ=null,e.prevZ=null,Uk(e)}function Uk(U){let B,t=1;do{let i=U,e;U=null;let s=null;for(B=0;i;){B++;let n=i,r=0;for(let a=0;a<t&&(r++,n=n.nextZ,!!n);a++);let A=t;for(;r>0||A>0&&n;)r!==0&&(A===0||!n||i.z<=n.z)?(e=i,i=i.nextZ,r--):(e=n,n=n.nextZ,A--),s?s.nextZ=e:U=e,e.prevZ=s,s=e;i=n}s.nextZ=null,t*=2}while(B>1);return U}function Uo(U,B,t,i,e){return U=(U-t)*e|0,B=(B-i)*e|0,U=(U|U<<8)&16711935,U=(U|U<<4)&252645135,U=(U|U<<2)&858993459,U=(U|U<<1)&1431655765,B=(B|B<<8)&16711935,B=(B|B<<4)&252645135,B=(B|B<<2)&858993459,B=(B|B<<1)&1431655765,U|B<<1}function sk(U){let B=U,t=U;do(B.x<t.x||B.x===t.x&&B.y<t.y)&&(t=B),B=B.next;while(B!==U);return t}function O0(U,B,t,i,e,s,n,r){return(e-n)*(B-r)>=(U-n)*(s-r)&&(U-n)*(i-r)>=(t-n)*(B-r)&&(t-n)*(s-r)>=(e-n)*(i-r)}function ln(U,B,t,i,e,s,n,r){return!(U===n&&B===r)&&O0(U,B,t,i,e,s,n,r)}function nk(U,B){return U.next.i!==B.i&&U.prev.i!==B.i&&!rk(U,B)&&(yn(U,B)&&yn(B,U)&&ak(U,B)&&(Et(U.prev,U,B.prev)||Et(U,B.prev,B))||js(U,B)&&Et(U.prev,U,U.next)>0&&Et(B.prev,B,B.next)>0)}function Et(U,B,t){return(B.y-U.y)*(t.x-B.x)-(B.x-U.x)*(t.y-B.y)}function js(U,B){return U.x===B.x&&U.y===B.y}function W0(U,B,t,i){let e=Ba(Et(U,B,t)),s=Ba(Et(U,B,i)),n=Ba(Et(t,i,U)),r=Ba(Et(t,i,B));return!!(e!==s&&n!==r||e===0&&Dr(U,t,B)||s===0&&Dr(U,i,B)||n===0&&Dr(t,U,i)||r===0&&Dr(t,B,i))}function Dr(U,B,t){return B.x<=Math.max(U.x,t.x)&&B.x>=Math.min(U.x,t.x)&&B.y<=Math.max(U.y,t.y)&&B.y>=Math.min(U.y,t.y)}function Ba(U){return U>0?1:U<0?-1:0}function rk(U,B){let t=U;do{if(t.i!==U.i&&t.next.i!==U.i&&t.i!==B.i&&t.next.i!==B.i&&W0(t,t.next,U,B))return!0;t=t.next}while(t!==U);return!1}function yn(U,B){return Et(U.prev,U,U.next)<0?Et(U,B,U.next)>=0&&Et(U,U.prev,B)>=0:Et(U,B,U.prev)<0||Et(U,U.next,B)<0}function ak(U,B){let t=U,i=!1,e=(U.x+B.x)/2,s=(U.y+B.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&e<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==U);return i}function v0(U,B){let t=so(U.i,U.x,U.y),i=so(B.i,B.x,B.y),e=U.next,s=B.prev;return U.next=B,B.prev=U,t.next=e,e.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Hh(U,B,t,i){let e=so(U,B,t);return i?(e.next=i.next,e.prev=i,i.next.prev=e,i.next=e):(e.prev=e,e.next=e),e}function On(U){U.next.prev=U.prev,U.prev.next=U.next,U.prevZ&&(U.prevZ.nextZ=U.nextZ),U.nextZ&&(U.nextZ.prevZ=U.prevZ)}function so(U,B,t){return{i:U,x:B,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ak(U,B,t,i){let e=0;for(let s=B,n=t-i;s<t;s+=i)e+=(U[n]-U[s])*(U[s+1]+U[n+1]),n=s;return e}var no=class{static triangulate(B,t,i=2){return V8(B,t,i)}},zU=class U{static area(B){let t=B.length,i=0;for(let e=t-1,s=0;s<t;e=s++)i+=B[e].x*B[s].y-B[s].x*B[e].y;return i*.5}static isClockWise(B){return U.area(B)<0}static triangulateShape(B,t){let i=[],e=[],s=[];Eh(B),Th(i,B);let n=B.length;t.forEach(Eh);for(let A=0;A<t.length;A++)e.push(n),n+=t[A].length,Th(i,t[A]);let r=no.triangulate(i,e);for(let A=0;A<r.length;A+=3)s.push(r.slice(A,A+3));return s}};function Eh(U){let B=U.length;B>2&&U[B-1].equals(U[0])&&U.pop()}function Th(U,B){for(let t=0;t<B.length;t++)U.push(B[t].x),U.push(B[t].y)}var OU=class U extends pt{constructor(B=new ZU([new pB(.5,.5),new pB(-.5,.5),new pB(-.5,-.5),new pB(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:B,options:t},B=Array.isArray(B)?B:[B];let i=this,e=[],s=[];for(let r=0,A=B.length;r<A;r++){let a=B[r];n(a)}this.setAttribute("position",new EB(e,3)),this.setAttribute("uv",new EB(s,2)),this.computeVertexNormals();function n(r){let A=[],a=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,o=t.depth!==void 0?t.depth:1,c=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,l=t.bevelSize!==void 0?t.bevelSize:p-.1,I=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,u=t.UVGenerator!==void 0?t.UVGenerator:dk,k,Z=!1,R,M,x,$;if(m){k=m.getSpacedPoints(d),Z=!0,c=!1;let BB=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(d,BB),M=new F,x=new F,$=new F}c||(h=0,p=0,l=0,I=0);let q=r.extractPoints(a),g=q.shape,f=q.holes;if(!zU.isClockWise(g)){g=g.reverse();for(let BB=0,oB=f.length;BB<oB;BB++){let rB=f[BB];zU.isClockWise(rB)&&(f[BB]=rB.reverse())}}function J(BB){let rB=10000000000000001e-36,JB=BB[0];for(let CB=1;CB<=BB.length;CB++){let et=CB%BB.length,vB=BB[et],ot=vB.x-JB.x,ht=vB.y-JB.y,xt=ot*ot+ht*ht,E=Math.max(Math.abs(vB.x),Math.abs(vB.y),Math.abs(JB.x),Math.abs(JB.y)),vt=rB*E*E;if(xt<=vt){BB.splice(et,1),CB--;continue}JB=vB}}J(g),f.forEach(J);let S=f.length,v=g;for(let BB=0;BB<S;BB++){let oB=f[BB];g=g.concat(oB)}function j(BB,oB,rB){return oB||tt("ExtrudeGeometry: vec does not exist"),BB.clone().addScaledVector(oB,rB)}let X=g.length;function W(BB,oB,rB){let JB,CB,et,vB=BB.x-oB.x,ot=BB.y-oB.y,ht=rB.x-BB.x,xt=rB.y-BB.y,E=vB*vB+ot*ot,vt=vB*xt-ot*ht;if(Math.abs(vt)>Number.EPSILON){let rt=Math.sqrt(E),Ct=Math.sqrt(ht*ht+xt*xt),qB=oB.x-ot/rt,yt=oB.y+vB/rt,LB=rB.x-xt/Ct,PB=rB.y+ht/Ct,N=((LB-qB)*xt-(PB-yt)*ht)/(vB*xt-ot*ht);JB=qB+vB*N-BB.x,CB=yt+ot*N-BB.y;let C=JB*JB+CB*CB;if(C<=2)return new pB(JB,CB);et=Math.sqrt(C/2)}else{let rt=!1;vB>Number.EPSILON?ht>Number.EPSILON&&(rt=!0):vB<-Number.EPSILON?ht<-Number.EPSILON&&(rt=!0):Math.sign(ot)===Math.sign(xt)&&(rt=!0),rt?(JB=-ot,CB=vB,et=Math.sqrt(E)):(JB=vB,CB=ot,et=Math.sqrt(E/2))}return new pB(JB/et,CB/et)}let z=[];for(let BB=0,oB=v.length,rB=oB-1,JB=BB+1;BB<oB;BB++,rB++,JB++)rB===oB&&(rB=0),JB===oB&&(JB=0),z[BB]=W(v[BB],v[rB],v[JB]);let O=[],H,Y=z.concat();for(let BB=0,oB=S;BB<oB;BB++){let rB=f[BB];H=[];for(let JB=0,CB=rB.length,et=CB-1,vB=JB+1;JB<CB;JB++,et++,vB++)et===CB&&(et=0),vB===CB&&(vB=0),H[JB]=W(rB[JB],rB[et],rB[vB]);O.push(H),Y=Y.concat(H)}let aB;if(h===0)aB=zU.triangulateShape(v,f);else{let BB=[],oB=[];for(let rB=0;rB<h;rB++){let JB=rB/h,CB=p*Math.cos(JB*Math.PI/2),et=l*Math.sin(JB*Math.PI/2)+I;for(let vB=0,ot=v.length;vB<ot;vB++){let ht=j(v[vB],z[vB],et);kB(ht.x,ht.y,-CB),JB===0&&BB.push(ht)}for(let vB=0,ot=S;vB<ot;vB++){let ht=f[vB];H=O[vB];let xt=[];for(let E=0,vt=ht.length;E<vt;E++){let rt=j(ht[E],H[E],et);kB(rt.x,rt.y,-CB),JB===0&&xt.push(rt)}JB===0&&oB.push(xt)}}aB=zU.triangulateShape(BB,oB)}let T=aB.length,V=l+I;for(let BB=0;BB<X;BB++){let oB=c?j(g[BB],Y[BB],V):g[BB];Z?(x.copy(R.normals[0]).multiplyScalar(oB.x),M.copy(R.binormals[0]).multiplyScalar(oB.y),$.copy(k[0]).add(x).add(M),kB($.x,$.y,$.z)):kB(oB.x,oB.y,0)}for(let BB=1;BB<=d;BB++)for(let oB=0;oB<X;oB++){let rB=c?j(g[oB],Y[oB],V):g[oB];Z?(x.copy(R.normals[BB]).multiplyScalar(rB.x),M.copy(R.binormals[BB]).multiplyScalar(rB.y),$.copy(k[BB]).add(x).add(M),kB($.x,$.y,$.z)):kB(rB.x,rB.y,o/d*BB)}for(let BB=h-1;BB>=0;BB--){let oB=BB/h,rB=p*Math.cos(oB*Math.PI/2),JB=l*Math.sin(oB*Math.PI/2)+I;for(let CB=0,et=v.length;CB<et;CB++){let vB=j(v[CB],z[CB],JB);kB(vB.x,vB.y,o+rB)}for(let CB=0,et=f.length;CB<et;CB++){let vB=f[CB];H=O[CB];for(let ot=0,ht=vB.length;ot<ht;ot++){let xt=j(vB[ot],H[ot],JB);Z?kB(xt.x,xt.y+k[d-1].y,k[d-1].x+rB):kB(xt.x,xt.y,o+rB)}}}iB(),dB();function iB(){let BB=e.length/3;if(c){let oB=0,rB=X*oB;for(let JB=0;JB<T;JB++){let CB=aB[JB];wB(CB[2]+rB,CB[1]+rB,CB[0]+rB)}oB=d+h*2,rB=X*oB;for(let JB=0;JB<T;JB++){let CB=aB[JB];wB(CB[0]+rB,CB[1]+rB,CB[2]+rB)}}else{for(let oB=0;oB<T;oB++){let rB=aB[oB];wB(rB[2],rB[1],rB[0])}for(let oB=0;oB<T;oB++){let rB=aB[oB];wB(rB[0]+X*d,rB[1]+X*d,rB[2]+X*d)}}i.addGroup(BB,e.length/3-BB,0)}function dB(){let BB=e.length/3,oB=0;AB(v,oB),oB+=v.length;for(let rB=0,JB=f.length;rB<JB;rB++){let CB=f[rB];AB(CB,oB),oB+=CB.length}i.addGroup(BB,e.length/3-BB,1)}function AB(BB,oB){let rB=BB.length;for(;--rB>=0;){let JB=rB,CB=rB-1;CB<0&&(CB=BB.length-1);for(let et=0,vB=d+h*2;et<vB;et++){let ot=X*et,ht=X*(et+1),xt=oB+JB+ot,E=oB+CB+ot,vt=oB+CB+ht,rt=oB+JB+ht;cB(xt,E,vt,rt)}}}function kB(BB,oB,rB){A.push(BB),A.push(oB),A.push(rB)}function wB(BB,oB,rB){jB(BB),jB(oB),jB(rB);let JB=e.length/3,CB=u.generateTopUV(i,e,JB-3,JB-2,JB-1);XB(CB[0]),XB(CB[1]),XB(CB[2])}function cB(BB,oB,rB,JB){jB(BB),jB(oB),jB(JB),jB(oB),jB(rB),jB(JB);let CB=e.length/3,et=u.generateSideWallUV(i,e,CB-6,CB-3,CB-2,CB-1);XB(et[0]),XB(et[1]),XB(et[3]),XB(et[1]),XB(et[2]),XB(et[3])}function jB(BB){e.push(A[BB*3+0]),e.push(A[BB*3+1]),e.push(A[BB*3+2])}function XB(BB){s.push(BB.x),s.push(BB.y)}}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}toJSON(){let B=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ok(t,i,B)}static fromJSON(B,t){let i=[];for(let s=0,n=B.shapes.length;s<n;s++){let r=t[B.shapes[s]];i.push(r)}let e=B.options.extrudePath;return e!==void 0&&(B.options.extrudePath=new ga[e.type]().fromJSON(e)),new U(i,B.options)}},dk={generateTopUV:function(U,B,t,i,e){let s=B[t*3],n=B[t*3+1],r=B[i*3],A=B[i*3+1],a=B[e*3],d=B[e*3+1];return[new pB(s,n),new pB(r,A),new pB(a,d)]},generateSideWallUV:function(U,B,t,i,e,s){let n=B[t*3],r=B[t*3+1],A=B[t*3+2],a=B[i*3],d=B[i*3+1],o=B[i*3+2],c=B[e*3],p=B[e*3+1],l=B[e*3+2],I=B[s*3],h=B[s*3+1],m=B[s*3+2];return Math.abs(r-d)<Math.abs(n-a)?[new pB(n,1-A),new pB(a,1-o),new pB(c,1-l),new pB(I,1-m)]:[new pB(r,1-A),new pB(d,1-o),new pB(p,1-l),new pB(h,1-m)]}};function ok(U,B,t){if(t.shapes=[],Array.isArray(U))for(let i=0,e=U.length;i<e;i++){let s=U[i];t.shapes.push(s.uuid)}else t.shapes.push(U.uuid);return t.options=Object.assign({},B),B.extrudePath!==void 0&&(t.options.extrudePath=B.extrudePath.toJSON()),t}var WU=class U extends Nn{constructor(B=1,t=0){let i=(1+Math.sqrt(5))/2,e=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(e,s,B,t),this.type="IcosahedronGeometry",this.parameters={radius:B,detail:t}}static fromJSON(B){return new U(B.radius,B.detail)}},we=class U extends pt{constructor(B=[new pB(0,-.5),new pB(.5,0),new pB(0,.5)],t=12,i=0,e=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:B,segments:t,phiStart:i,phiLength:e},t=Math.floor(t),e=kt(e,0,Math.PI*2);let s=[],n=[],r=[],A=[],a=[],d=1/t,o=new F,c=new pB,p=new F,l=new F,I=new F,h=0,m=0;for(let u=0;u<=B.length-1;u++)switch(u){case 0:h=B[u+1].x-B[u].x,m=B[u+1].y-B[u].y,p.x=m*1,p.y=-h,p.z=m*0,I.copy(p),p.normalize(),A.push(p.x,p.y,p.z);break;case B.length-1:I.normalize(),A.push(I.x,I.y,I.z);break;default:h=B[u+1].x-B[u].x,m=B[u+1].y-B[u].y,p.x=m*1,p.y=-h,p.z=m*0,l.copy(p),p.x+=I.x,p.y+=I.y,p.z+=I.z,p.normalize(),A.push(p.x,p.y,p.z),I.copy(l)}for(let u=0;u<=t;u++){let k=i+u*d*e,Z=Math.sin(k),R=Math.cos(k);for(let M=0;M<=B.length-1;M++){o.x=B[M].x*Z,o.y=B[M].y,o.z=B[M].x*R,n.push(o.x,o.y,o.z),c.x=u/t,c.y=M/(B.length-1),r.push(c.x,c.y);let x=A[3*M+0]*Z,$=A[3*M+1],q=A[3*M+0]*R;a.push(x,$,q)}}for(let u=0;u<t;u++)for(let k=0;k<B.length-1;k++){let Z=k+u*B.length,R=Z,M=Z+B.length,x=Z+B.length+1,$=Z+1;s.push(R,M,$),s.push(x,$,M)}this.setIndex(s),this.setAttribute("position",new EB(n,3)),this.setAttribute("uv",new EB(r,2)),this.setAttribute("normal",new EB(a,3))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new U(B.points,B.segments,B.phiStart,B.phiLength)}},Wn=class U extends Nn{constructor(B=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],e=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,e,B,t),this.type="OctahedronGeometry",this.parameters={radius:B,detail:t}}static fromJSON(B){return new U(B.radius,B.detail)}},Ji=class U extends pt{constructor(B=1,t=1,i=1,e=1){super(),this.type="PlaneGeometry",this.parameters={width:B,height:t,widthSegments:i,heightSegments:e};let s=B/2,n=t/2,r=Math.floor(i),A=Math.floor(e),a=r+1,d=A+1,o=B/r,c=t/A,p=[],l=[],I=[],h=[];for(let m=0;m<d;m++){let u=m*c-n;for(let k=0;k<a;k++){let Z=k*o-s;l.push(Z,-u,0),I.push(0,0,1),h.push(k/r),h.push(1-m/A)}}for(let m=0;m<A;m++)for(let u=0;u<r;u++){let k=u+a*m,Z=u+a*(m+1),R=u+1+a*(m+1),M=u+1+a*m;p.push(k,Z,M),p.push(Z,R,M)}this.setIndex(p),this.setAttribute("position",new EB(l,3)),this.setAttribute("normal",new EB(I,3)),this.setAttribute("uv",new EB(h,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new U(B.width,B.height,B.widthSegments,B.heightSegments)}};var zt=class U extends pt{constructor(B=1,t=32,i=16,e=0,s=Math.PI*2,n=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:B,widthSegments:t,heightSegments:i,phiStart:e,phiLength:s,thetaStart:n,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let A=Math.min(n+r,Math.PI),a=0,d=[],o=new F,c=new F,p=[],l=[],I=[],h=[];for(let m=0;m<=i;m++){let u=[],k=m/i,Z=n+k*r,R=B*Math.cos(Z),M=Math.sqrt(B*B-R*R),x=0;m===0&&n===0?x=.5/t:m===i&&A===Math.PI&&(x=-.5/t);for(let $=0;$<=t;$++){let q=$/t,g=e+q*s;o.x=-M*Math.cos(g),o.y=R,o.z=M*Math.sin(g),l.push(o.x,o.y,o.z),c.copy(o).normalize(),I.push(c.x,c.y,c.z),h.push(q+x,1-k),u.push(a++)}d.push(u)}for(let m=0;m<i;m++)for(let u=0;u<t;u++){let k=d[m][u+1],Z=d[m][u],R=d[m+1][u],M=d[m+1][u+1];(m!==0||n>0)&&p.push(k,Z,M),(m!==i-1||A<Math.PI)&&p.push(Z,R,M)}this.setIndex(p),this.setAttribute("position",new EB(l,3)),this.setAttribute("normal",new EB(I,3)),this.setAttribute("uv",new EB(h,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new U(B.radius,B.widthSegments,B.heightSegments,B.phiStart,B.phiLength,B.thetaStart,B.thetaLength)}};var ee=class U extends pt{constructor(B=1,t=.4,i=12,e=48,s=Math.PI*2,n=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:B,tube:t,radialSegments:i,tubularSegments:e,arc:s,thetaStart:n,thetaLength:r},i=Math.floor(i),e=Math.floor(e);let A=[],a=[],d=[],o=[],c=new F,p=new F,l=new F;for(let I=0;I<=i;I++){let h=n+I/i*r;for(let m=0;m<=e;m++){let u=m/e*s;p.x=(B+t*Math.cos(h))*Math.cos(u),p.y=(B+t*Math.cos(h))*Math.sin(u),p.z=t*Math.sin(h),a.push(p.x,p.y,p.z),c.x=B*Math.cos(u),c.y=B*Math.sin(u),l.subVectors(p,c).normalize(),d.push(l.x,l.y,l.z),o.push(m/e),o.push(I/i)}}for(let I=1;I<=i;I++)for(let h=1;h<=e;h++){let m=(e+1)*I+h-1,u=(e+1)*(I-1)+h-1,k=(e+1)*(I-1)+h,Z=(e+1)*I+h;A.push(m,u,Z),A.push(u,k,Z)}this.setIndex(A),this.setAttribute("position",new EB(a,3)),this.setAttribute("normal",new EB(d,3)),this.setAttribute("uv",new EB(o,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new U(B.radius,B.tube,B.radialSegments,B.tubularSegments,B.arc,B.thetaStart,B.thetaLength)}};var vU=class U extends pt{constructor(B=new zn(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,e=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:B,tubularSegments:t,radius:i,radialSegments:e,closed:s};let n=B.computeFrenetFrames(t,s);this.tangents=n.tangents,this.normals=n.normals,this.binormals=n.binormals;let r=new F,A=new F,a=new pB,d=new F,o=[],c=[],p=[],l=[];I(),this.setIndex(l),this.setAttribute("position",new EB(o,3)),this.setAttribute("normal",new EB(c,3)),this.setAttribute("uv",new EB(p,2));function I(){for(let k=0;k<t;k++)h(k);h(s===!1?t:0),u(),m()}function h(k){d=B.getPointAt(k/t,d);let Z=n.normals[k],R=n.binormals[k];for(let M=0;M<=e;M++){let x=M/e*Math.PI*2,$=Math.sin(x),q=-Math.cos(x);A.x=q*Z.x+$*R.x,A.y=q*Z.y+$*R.y,A.z=q*Z.z+$*R.z,A.normalize(),c.push(A.x,A.y,A.z),r.x=d.x+i*A.x,r.y=d.y+i*A.y,r.z=d.z+i*A.z,o.push(r.x,r.y,r.z)}}function m(){for(let k=1;k<=t;k++)for(let Z=1;Z<=e;Z++){let R=(e+1)*(k-1)+(Z-1),M=(e+1)*k+(Z-1),x=(e+1)*k+Z,$=(e+1)*(k-1)+Z;l.push(R,M,$),l.push(M,x,$)}}function u(){for(let k=0;k<=t;k++)for(let Z=0;Z<=e;Z++)a.x=k/t,a.y=Z/e,p.push(a.x,a.y)}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}toJSON(){let B=super.toJSON();return B.path=this.parameters.path.toJSON(),B}static fromJSON(B){return new U(new ga[B.path.type]().fromJSON(B.path),B.tubularSegments,B.radius,B.radialSegments,B.closed)}};function wU(U){let B={};for(let t in U){B[t]={};for(let i in U[t]){let e=U[t][i];if(Vh(e))e.isRenderTargetTexture?(QB("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),B[t][i]=null):B[t][i]=e.clone();else if(Array.isArray(e))if(Vh(e[0])){let s=[];for(let n=0,r=e.length;n<r;n++)s[n]=e[n].clone();B[t][i]=s}else B[t][i]=e.slice();else B[t][i]=e}}return B}function $i(U){let B={};for(let t=0;t<U.length;t++){let i=wU(U[t]);for(let e in i)B[e]=i[e]}return B}function Vh(U){return U&&(U.isColor||U.isMatrix3||U.isMatrix4||U.isVector2||U.isVector3||U.isVector4||U.isTexture||U.isQuaternion)}function ck(U){let B=[];for(let t=0;t<U.length;t++)B.push(U[t].clone());return B}function yo(U){let B=U.getRenderTarget();return B===null?U.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:$t.workingColorSpace}var H0={clone:wU,merge:$i},hk=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pk=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends Pe{constructor(B){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hk,this.fragmentShader=pk,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,B!==void 0&&this.setValues(B)}copy(B){return super.copy(B),this.fragmentShader=B.fragmentShader,this.vertexShader=B.vertexShader,this.uniforms=wU(B.uniforms),this.uniformsGroups=ck(B.uniformsGroups),this.defines=Object.assign({},B.defines),this.wireframe=B.wireframe,this.wireframeLinewidth=B.wireframeLinewidth,this.fog=B.fog,this.lights=B.lights,this.clipping=B.clipping,this.extensions=Object.assign({},B.extensions),this.glslVersion=B.glslVersion,this.defaultAttributeValues=Object.assign({},B.defaultAttributeValues),this.index0AttributeName=B.index0AttributeName,this.uniformsNeedUpdate=B.uniformsNeedUpdate,this}toJSON(B){let t=super.toJSON(B);t.glslVersion=this.glslVersion,t.uniforms={};for(let e in this.uniforms){let n=this.uniforms[e].value;n&&n.isTexture?t.uniforms[e]={type:"t",value:n.toJSON(B).uuid}:n&&n.isColor?t.uniforms[e]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[e]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[e]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[e]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[e]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[e]={type:"m4",value:n.toArray()}:t.uniforms[e]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let e in this.extensions)this.extensions[e]===!0&&(i[e]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(B,t){if(super.fromJSON(B,t),B.uniforms!==void 0)for(let i in B.uniforms){let e=B.uniforms[i];switch(this.uniforms[i]={},e.type){case"t":this.uniforms[i].value=t[e.value]||null;break;case"c":this.uniforms[i].value=new VB().setHex(e.value);break;case"v2":this.uniforms[i].value=new pB().fromArray(e.value);break;case"v3":this.uniforms[i].value=new F().fromArray(e.value);break;case"v4":this.uniforms[i].value=new ft().fromArray(e.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(e.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(e.value);break;default:this.uniforms[i].value=e.value}}if(B.defines!==void 0&&(this.defines=B.defines),B.vertexShader!==void 0&&(this.vertexShader=B.vertexShader),B.fragmentShader!==void 0&&(this.fragmentShader=B.fragmentShader),B.glslVersion!==void 0&&(this.glslVersion=B.glslVersion),B.extensions!==void 0)for(let i in B.extensions)this.extensions[i]=B.extensions[i];return B.lights!==void 0&&(this.lights=B.lights),B.clipping!==void 0&&(this.clipping=B.clipping),this}},fa=class extends Nt{constructor(B){super(B),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},DB=class extends Pe{constructor(B){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new VB(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new VB(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bA,this.normalScale=new pB(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(B)}copy(B){return super.copy(B),this.defines={STANDARD:""},this.color.copy(B.color),this.roughness=B.roughness,this.metalness=B.metalness,this.map=B.map,this.lightMap=B.lightMap,this.lightMapIntensity=B.lightMapIntensity,this.aoMap=B.aoMap,this.aoMapIntensity=B.aoMapIntensity,this.emissive.copy(B.emissive),this.emissiveMap=B.emissiveMap,this.emissiveIntensity=B.emissiveIntensity,this.bumpMap=B.bumpMap,this.bumpScale=B.bumpScale,this.normalMap=B.normalMap,this.normalMapType=B.normalMapType,this.normalScale.copy(B.normalScale),this.displacementMap=B.displacementMap,this.displacementScale=B.displacementScale,this.displacementBias=B.displacementBias,this.roughnessMap=B.roughnessMap,this.metalnessMap=B.metalnessMap,this.alphaMap=B.alphaMap,this.envMap=B.envMap,this.envMapRotation.copy(B.envMapRotation),this.envMapIntensity=B.envMapIntensity,this.wireframe=B.wireframe,this.wireframeLinewidth=B.wireframeLinewidth,this.wireframeLinecap=B.wireframeLinecap,this.wireframeLinejoin=B.wireframeLinejoin,this.flatShading=B.flatShading,this.fog=B.fog,this}};var Ca=class extends Pe{constructor(B){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(B)}copy(B){return super.copy(B),this.depthPacking=B.depthPacking,this.map=B.map,this.alphaMap=B.alphaMap,this.displacementMap=B.displacementMap,this.displacementScale=B.displacementScale,this.displacementBias=B.displacementBias,this.wireframe=B.wireframe,this.wireframeLinewidth=B.wireframeLinewidth,this}},Ka=class extends Pe{constructor(B){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(B)}copy(B){return super.copy(B),this.map=B.map,this.alphaMap=B.alphaMap,this.displacementMap=B.displacementMap,this.displacementScale=B.displacementScale,this.displacementBias=B.displacementBias,this}};function ks(U,B){return!U||U.constructor===B?U:typeof B.BYTES_PER_ELEMENT=="number"?new B(U):Array.prototype.slice.call(U)}function ta(U){return U!==void 0&&U.inTangents!==void 0&&U.outTangents!==void 0}var IU=class{constructor(B,t,i,e){this.parameterPositions=B,this._cachedIndex=0,this.resultBuffer=e!==void 0?e:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(B){let t=this.parameterPositions,i=this._cachedIndex,e=t[i],s=t[i-1];i:{B:{let n;t:{e:if(!(B<e)){for(let r=i+2;;){if(e===void 0){if(B<s)break e;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===r)break;if(s=e,e=t[++i],B<e)break B}n=t.length;break t}if(!(B>=s)){let r=t[1];B<r&&(i=2,s=r);for(let A=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===A)break;if(e=s,s=t[--i-1],B>=s)break B}n=i,i=0;break t}break i}for(;i<n;){let r=i+n>>>1;B<t[r]?n=r:i=r+1}if(e=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(e===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,e)}return this.interpolate_(i,s,B,e)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(B){let t=this.resultBuffer,i=this.sampleValues,e=this.valueSize,s=B*e;for(let n=0;n!==e;++n)t[n]=i[s+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sa=class extends IU{constructor(B,t,i,e){super(B,t,i,e),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bo,endingEnd:Bo}}intervalChanged_(B,t,i){let e=this.parameterPositions,s=B-2,n=B+1,r=e[s],A=e[n];if(r===void 0)switch(this.getSettings_().endingStart){case to:s=B,r=2*t-i;break;case io:s=e.length-2,r=t+e[s]-e[s+1];break;default:s=B,r=i}if(A===void 0)switch(this.getSettings_().endingEnd){case to:n=B,A=2*i-t;break;case io:n=1,A=i+e[1]-e[0];break;default:n=B-1,A=t}let a=(i-t)*.5,d=this.valueSize;this._weightPrev=a/(t-r),this._weightNext=a/(A-i),this._offsetPrev=s*d,this._offsetNext=n*d}interpolate_(B,t,i,e){let s=this.resultBuffer,n=this.sampleValues,r=this.valueSize,A=B*r,a=A-r,d=this._offsetPrev,o=this._offsetNext,c=this._weightPrev,p=this._weightNext,l=(i-t)/(e-t),I=l*l,h=I*l,m=-c*h+2*c*I-c*l,u=(1+c)*h+(-1.5-2*c)*I+(-.5+c)*l+1,k=(-1-p)*h+(1.5+p)*I+.5*l,Z=p*h-p*I;for(let R=0;R!==r;++R)s[R]=m*n[d+R]+u*n[a+R]+k*n[A+R]+Z*n[o+R];return s}},ba=class extends IU{constructor(B,t,i,e){super(B,t,i,e)}interpolate_(B,t,i,e){let s=this.resultBuffer,n=this.sampleValues,r=this.valueSize,A=B*r,a=A-r,d=(i-t)/(e-t),o=1-d;for(let c=0;c!==r;++c)s[c]=n[a+c]*o+n[A+c]*d;return s}},Na=class extends IU{constructor(B,t,i,e){super(B,t,i,e)}interpolate_(B){return this.copySampleValue_(B-1)}},Ja=class extends IU{interpolate_(B,t,i,e){let s=this.resultBuffer,n=this.sampleValues,r=this.valueSize,A=B*r,a=A-r,d=this.inTangents,o=this.outTangents;if(!d||!o){let l=(i-t)/(e-t),I=1-l;for(let h=0;h!==r;++h)s[h]=n[a+h]*I+n[A+h]*l;return s}let c=r*2,p=B-1;for(let l=0;l!==r;++l){let I=n[a+l],h=n[A+l],m=p*c+l*2,u=o[m],k=o[m+1],Z=B*c+l*2,R=d[Z],M=d[Z+1],x=mk(i,t,u,R,e);s[l]=E0(x,I,k,M,h)}return s}};function E0(U,B,t,i,e){let s=1-U;return s*s*s*B+3*s*s*U*t+3*s*U*U*i+U*U*U*e}function lk(U,B,t,i,e){let s=1-U;return 3*s*s*(t-B)+6*s*U*(i-t)+3*U*U*(e-i)}function mk(U,B,t,i,e){let s=(U-B)/(e-B);for(let n=0;n<8;n++){let r=E0(s,B,t,i,e)-U;if(Math.abs(r)<1e-10)break;let A=lk(s,B,t,i,e);if(Math.abs(A)<1e-10)break;s=Math.max(0,Math.min(1,s-r/A))}return s}var Pi=class{constructor(B,t,i,e){if(B===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+B);this.name=B,this.times=ks(t,this.TimeBufferType),this.values=ks(i,this.ValueBufferType),this.setInterpolation(e||this.DefaultInterpolation)}static toJSON(B){let t=B.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(B);else{i={name:B.name,times:ks(B.times,Array),values:ks(B.values,Array)};let e=B.getInterpolation();e!==B.DefaultInterpolation&&(i.interpolation=e),ta(B.settings)&&(i.settings={inTangents:ks(B.settings.inTangents,Array),outTangents:ks(B.settings.outTangents,Array)})}return i.type=B.ValueTypeName,i}InterpolantFactoryMethodDiscrete(B){return new Na(this.times,this.values,this.getValueSize(),B)}InterpolantFactoryMethodLinear(B){return new ba(this.times,this.values,this.getValueSize(),B)}InterpolantFactoryMethodSmooth(B){return new Sa(this.times,this.values,this.getValueSize(),B)}InterpolantFactoryMethodBezier(B){let t=new Ja(this.times,this.values,this.getValueSize(),B);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(B){let t;switch(B){case xn:t=this.InterpolantFactoryMethodDiscrete;break;case la:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break;case Dd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(B!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return QB("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xn;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return Ua;case this.InterpolantFactoryMethodBezier:return Dd}}getValueSize(){return this.values.length/this.times.length}shift(B){if(B!==0){let t=this.times;for(let i=0,e=t.length;i!==e;++i)t[i]+=B;ta(this.settings)&&(Lh(this.settings.inTangents,B),Lh(this.settings.outTangents,B))}return this}scale(B){if(B!==1){let t=this.times;for(let i=0,e=t.length;i!==e;++i)t[i]*=B;ta(this.settings)&&(Ph(this.settings.inTangents,B),Ph(this.settings.outTangents,B))}return this}trim(B,t){let i=this.times,e=i.length,s=0,n=e-1;for(;s!==e&&i[s]<B;)++s;for(;n!==-1&&i[n]>t;)--n;if(++n,s!==0||n!==e){s>=n&&(n=Math.max(n,1),s=n-1);let r=this.getValueSize();this.times=i.slice(s,n),this.values=this.values.slice(s*r,n*r)}return this}validate(){let B=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),B=!1);let i=this.times,e=this.values,s=i.length;s===0&&(tt("KeyframeTrack: Track is empty.",this),B=!1);let n=null;for(let r=0;r!==s;r++){let A=i[r];if(typeof A=="number"&&isNaN(A)){tt("KeyframeTrack: Time is not a valid number.",this,r,A),B=!1;break}if(n!==null&&n>A){tt("KeyframeTrack: Out of order keys.",this,r,A,n),B=!1;break}n=A}if(e!==void 0&&l8(e))for(let r=0,A=e.length;r!==A;++r){let a=e[r];if(isNaN(a)){tt("KeyframeTrack: Value is not a valid number.",this,r,a),B=!1;break}}return B}optimize(){let B=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),e=this.getInterpolation()===Ua,s=B.length-1,n=1;for(let r=1;r<s;++r){let A=!1,a=B[r],d=B[r+1];if(a!==d&&(r!==1||a!==B[0]))if(e)A=!0;else{let o=r*i,c=o-i,p=o+i;for(let l=0;l!==i;++l){let I=t[o+l];if(I!==t[c+l]||I!==t[p+l]){A=!0;break}}}if(A){if(r!==n){B[n]=B[r];let o=r*i,c=n*i;for(let p=0;p!==i;++p)t[c+p]=t[o+p]}++n}}if(s>0){B[n]=B[s];for(let r=s*i,A=n*i,a=0;a!==i;++a)t[A+a]=t[r+a];++n}return n!==B.length?(this.times=B.slice(0,n),this.values=t.slice(0,n*i)):(this.times=B,this.values=t),this}clone(){let B=this.times.slice(),t=this.values.slice(),i=this.constructor,e=new i(this.name,B,t);return e.createInterpolant=this.createInterpolant,ta(this.settings)&&(e.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),e}};function Lh(U,B){for(let t=0,i=U.length;t!==i;t+=2)U[t]+=B}function Ph(U,B){for(let t=0,i=U.length;t!==i;t+=2)U[t]*=B}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=la;var $U=class extends Pi{constructor(B,t,i){super(B,t,i)}};$U.prototype.ValueTypeName="bool";$U.prototype.ValueBufferType=Array;$U.prototype.DefaultInterpolation=xn;$U.prototype.InterpolantFactoryMethodLinear=void 0;$U.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Pi{constructor(B,t,i,e){super(B,t,i,e)}};Ga.prototype.ValueTypeName="color";var ja=class extends Pi{constructor(B,t,i,e){super(B,t,i,e)}};ja.prototype.ValueTypeName="number";var za=class extends IU{constructor(B,t,i,e){super(B,t,i,e)}interpolate_(B,t,i,e){let s=this.resultBuffer,n=this.sampleValues,r=this.valueSize,A=(i-t)/(e-t),a=B*r;for(let d=a+r;a!==d;a+=4)Qt.slerpFlat(s,0,n,a-r,n,a,A);return s}},vn=class extends Pi{constructor(B,t,i,e){super(B,t,i,e)}InterpolantFactoryMethodLinear(B){return new za(this.times,this.values,this.getValueSize(),B)}};vn.prototype.ValueTypeName="quaternion";vn.prototype.InterpolantFactoryMethodSmooth=void 0;var RU=class extends Pi{constructor(B,t,i){super(B,t,i)}};RU.prototype.ValueTypeName="string";RU.prototype.ValueBufferType=Array;RU.prototype.DefaultInterpolation=xn;RU.prototype.InterpolantFactoryMethodLinear=void 0;RU.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Pi{constructor(B,t,i,e){super(B,t,i,e)}};_a.prototype.ValueTypeName="vector";var na={enabled:!1,files:{},add:function(U,B){this.enabled!==!1&&(wh(U)||(this.files[U]=B))},get:function(U){if(this.enabled!==!1&&!wh(U))return this.files[U]},remove:function(U){delete this.files[U]},clear:function(){this.files={}}};function wh(U){try{let B=U.slice(U.indexOf(":")+1);return new URL(B).protocol==="blob:"}catch{return!1}}var Xa=class{constructor(B,t,i){let e=this,s=!1,n=0,r=0,A,a=[];this.onStart=void 0,this.onLoad=B,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){r++,s===!1&&e.onStart!==void 0&&e.onStart(d,n,r),s=!0},this.itemEnd=function(d){n++,e.onProgress!==void 0&&e.onProgress(d,n,r),n===r&&(s=!1,e.onLoad!==void 0&&e.onLoad())},this.itemError=function(d){e.onError!==void 0&&e.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),A?A(d):d},this.setURLModifier=function(d){return A=d,this},this.addHandler=function(d,o){return a.push(d,o),this},this.removeHandler=function(d){let o=a.indexOf(d);return o!==-1&&a.splice(o,2),this},this.getHandler=function(d){for(let o=0,c=a.length;o<c;o+=2){let p=a[o],l=a[o+1];if(p.global&&(p.lastIndex=0),p.test(d))return l}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},T0=new Xa,zs=class{constructor(B){this.manager=B!==void 0?B:T0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(B,t){let i=this;return new Promise(function(e,s){i.load(B,e,t,s)})}parse(){}setCrossOrigin(B){return this.crossOrigin=B,this}setWithCredentials(B){return this.withCredentials=B,this}setPath(B){return this.path=B,this}setResourcePath(B){return this.resourcePath=B,this}setRequestHeader(B){return this.requestHeader=B,this}setPriority(B){return this.priority=B,this}setCache(B){return this.cache=B,this}abort(){return this}};zs.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=new WeakMap,Fa=class extends zs{constructor(B){super(B)}load(B,t,i,e){this.path!==void 0&&(B=this.path+B),B=this.manager.resolveURL(B);let s=this,n=na.get(`image:${B}`);if(n!==void 0){if(n.complete===!0)s.manager.itemStart(B),setTimeout(function(){t&&t(n),s.manager.itemEnd(B)},0);else{let o=xs.get(n);o===void 0&&(o=[],xs.set(n,o)),o.push({onLoad:t,onError:e})}return n}let r=qs("img");function A(){d(),t&&t(this);let o=xs.get(this)||[];for(let c=0;c<o.length;c++){let p=o[c];p.onLoad&&p.onLoad(this)}xs.delete(this),s.manager.itemEnd(B)}function a(o){d(),e&&e(o),na.remove(`image:${B}`);let c=xs.get(this)||[];for(let p=0;p<c.length;p++){let l=c[p];l.onError&&l.onError(o)}xs.delete(this),s.manager.itemError(B),s.manager.itemEnd(B)}function d(){r.removeEventListener("load",A,!1),r.removeEventListener("error",a,!1)}return r.addEventListener("load",A,!1),r.addEventListener("error",a,!1),B.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),na.add(`image:${B}`,r),s.manager.itemStart(B),r.fetchPriority=this.priority,r.src=B,r}};var Hn=class extends zs{constructor(B){super(B)}load(B,t,i,e){let s=new bi,n=new Fa(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(B,function(r){s.image=r,s.needsUpdate=!0,t!==void 0&&t(s)},i,e),s}},En=class extends Dt{static registerNode(B){this.prototype._lightNode=B}constructor(B,t=1){super(),this.isLight=!0,this.type="Light",this.color=new VB(B),this.intensity=t}copy(B,t){return super.copy(B,t),this.color.copy(B.color),this.intensity=B.intensity,this}toJSON(B){let t=super.toJSON(B);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Tn=class extends En{constructor(B,t,i){super(B,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new VB(t)}copy(B,t){return super.copy(B,t),this.groundColor.copy(B.groundColor),this}toJSON(B){let t=super.toJSON(B);return t.object.groundColor=this.groundColor.getHex(),t}},Qd=new Ut,Qh=new F,Yh=new F,ya=class{constructor(B){this.camera=B,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pB(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kU,this._frameExtents=new pB(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(B){let t=this.camera;Qh.setFromMatrixPosition(B.matrixWorld),t.position.copy(Qh),Yh.setFromMatrixPosition(B.target.matrixWorld),t.lookAt(Yh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(B,t,i,e){Qd.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),i.setFromProjectionMatrix(Qd,B.coordinateSystem,B.reversedDepth);let s=this._frameExtents,n=e?e.z/s.x:1,r=e?e.w/s.y:1,A=e?e.x/s.x:0,a=e?e.y/s.y:0;B.coordinateSystem===gs||B.reversedDepth?t.set(.5*n,0,0,.5*n+A,0,.5*r,0,.5*r+a,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+A,0,.5*r,0,.5*r+a,0,0,.5,.5,0,0,0,1),t.multiply(Qd)}getViewport(B){return this._viewports[B]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(B){return this.camera=B.camera.clone(),this.intensity=B.intensity,this.bias=B.bias,this.radius=B.radius,this.autoUpdate=B.autoUpdate,this.needsUpdate=B.needsUpdate,this.normalBias=B.normalBias,this.blurSamples=B.blurSamples,this.mapSize.copy(B.mapSize),this.mapType=B.mapType,this.biasNode=B.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let B={};return B.intensity=this.intensity,B.bias=this.bias,B.normalBias=this.normalBias,B.radius=this.radius,B.blurSamples=this.blurSamples,B.mapSize=this.mapSize.toArray(),B.mapType=this.mapType,B.camera=this.camera.toJSON(!1).object,delete B.camera.matrix,B}},ia=new F,ea=new Qt,Ke=new F,Vn=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=te,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(B,t){return super.copy(B,t),this.matrixWorldInverse.copy(B.matrixWorldInverse),this.projectionMatrix.copy(B.projectionMatrix),this.projectionMatrixInverse.copy(B.projectionMatrixInverse),this.coordinateSystem=B.coordinateSystem,this}getWorldDirection(B){return super.getWorldDirection(B).negate()}updateMatrixWorld(B){super.updateMatrixWorld(B),this.matrixWorld.decompose(ia,ea,Ke),Ke.x===1&&Ke.y===1&&Ke.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,ea,Ke.set(1,1,1)).invert()}updateWorldMatrix(B,t,i=!1){super.updateWorldMatrix(B,t,i),this.matrixWorld.decompose(ia,ea,Ke),Ke.x===1&&Ke.y===1&&Ke.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,ea,Ke.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pU=new F,Dh=new pB,B0=new pB,Si=class extends Vn{constructor(B=50,t=1,i=.1,e=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=B,this.zoom=1,this.near=i,this.far=e,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(B,t){return super.copy(B,t),this.fov=B.fov,this.zoom=B.zoom,this.near=B.near,this.far=B.far,this.focus=B.focus,this.aspect=B.aspect,this.view=B.view===null?null:Object.assign({},B.view),this.filmGauge=B.filmGauge,this.filmOffset=B.filmOffset,this}setFocalLength(B){let t=.5*this.getFilmHeight()/B;this.fov=ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let B=Math.tan(gd*.5*this.fov);return .5*this.getFilmHeight()/B}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(gd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(B,t,i){pU.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pU.x,pU.y).multiplyScalar(-B/pU.z),pU.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pU.x,pU.y).multiplyScalar(-B/pU.z)}getViewSize(B,t){return this.getViewBounds(B,Dh,B0),t.subVectors(B0,Dh)}setViewOffset(B,t,i,e,s,n){this.aspect=B/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=B,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=e,this.view.width=s,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let B=this.near,t=B*Math.tan(gd*.5*this.fov)/this.zoom,i=2*t,e=this.aspect*i,s=-.5*e,n=this.view;if(this.view!==null&&this.view.enabled){let A=n.fullWidth,a=n.fullHeight;s+=n.offsetX*e/A,t-=n.offsetY*i/a,e*=n.width/A,i*=n.height/a}let r=this.filmOffset;r!==0&&(s+=B*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+e,t,t-i,B,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(B){let t=super.toJSON(B);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var HU=class extends Vn{constructor(B=-1,t=1,i=1,e=-1,s=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=B,this.right=t,this.top=i,this.bottom=e,this.near=s,this.far=n,this.updateProjectionMatrix()}copy(B,t){return super.copy(B,t),this.left=B.left,this.right=B.right,this.top=B.top,this.bottom=B.bottom,this.near=B.near,this.far=B.far,this.zoom=B.zoom,this.view=B.view===null?null:Object.assign({},B.view),this}setViewOffset(B,t,i,e,s,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=B,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=e,this.view.width=s,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let B=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,e=(this.top+this.bottom)/2,s=i-B,n=i+B,r=e+t,A=e-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=a*this.view.offsetX,n=s+a*this.view.width,r-=d*this.view.offsetY,A=r-d*this.view.height}this.projectionMatrix.makeOrthographic(s,n,r,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(B){let t=super.toJSON(B);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ro=class extends ya{constructor(){super(new HU(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ln=class extends En{constructor(B,t){super(B,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new ro}dispose(){super.dispose(),this.shadow.dispose()}copy(B){return super.copy(B),this.target=B.target.clone(),this.shadow=B.shadow.clone(),this}toJSON(B){let t=super.toJSON(B);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zs=-90,Is=1,_s=class extends Dt{constructor(B,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let e=new Si(Zs,Is,B,t);e.layers=this.layers,this.add(e);let s=new Si(Zs,Is,B,t);s.layers=this.layers,this.add(s);let n=new Si(Zs,Is,B,t);n.layers=this.layers,this.add(n);let r=new Si(Zs,Is,B,t);r.layers=this.layers,this.add(r);let A=new Si(Zs,Is,B,t);A.layers=this.layers,this.add(A);let a=new Si(Zs,Is,B,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let B=this.coordinateSystem,t=this.children.concat(),[i,e,s,n,r,A]=t;for(let a of t)this.remove(a);if(B===te)i.up.set(0,1,0),i.lookAt(1,0,0),e.up.set(0,1,0),e.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(B===gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),e.up.set(0,-1,0),e.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+B);for(let a of t)this.add(a),a.updateMatrixWorld()}update(B,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:e}=this;this.coordinateSystem!==B.coordinateSystem&&(this.coordinateSystem=B.coordinateSystem,this.updateCoordinateSystem());let[s,n,r,A,a,d]=this.children,o=B.getRenderTarget(),c=B.getActiveCubeFace(),p=B.getActiveMipmapLevel(),l=B.xr.enabled;B.xr.enabled=!1;let I=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;B.isWebGLRenderer===!0?h=B.state.buffers.depth.getReversed():h=B.reversedDepthBuffer,B.setRenderTarget(i,0,e),h&&B.autoClear===!1&&B.clearDepth(),B.render(t,s),B.setRenderTarget(i,1,e),h&&B.autoClear===!1&&B.clearDepth(),B.render(t,n),B.setRenderTarget(i,2,e),h&&B.autoClear===!1&&B.clearDepth(),B.render(t,r),B.setRenderTarget(i,3,e),h&&B.autoClear===!1&&B.clearDepth(),B.render(t,A),B.setRenderTarget(i,4,e),h&&B.autoClear===!1&&B.clearDepth(),B.render(t,a),i.texture.mipmapsAutoUpdate=I,B.setRenderTarget(i,5,e),h&&B.autoClear===!1&&B.clearDepth(),B.render(t,d),B.setRenderTarget(o,c,p),B.xr.enabled=l,i.texture.needsPMREMUpdate=!0}},Oa=class extends Si{constructor(B=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=B,this.perCameraFrustumCulled=!1}};var Oo="\\[\\]\\.:\\/",uk=new RegExp("["+Oo+"]","g"),Wo="[^"+Oo+"]",kk="[^"+Oo.replace("\\.","")+"]",xk=/((?:WC+[\/:])*)/.source.replace("WC",Wo),Zk=/(WCOD+)?/.source.replace("WCOD",kk),Ik=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wo),$k=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wo),Rk=new RegExp("^"+xk+Zk+Ik+$k+"$"),Mk=["material","materials","bones","map"],ao=class{constructor(B,t,i){let e=i||Ot.parseTrackName(t);this._targetGroup=B,this._bindings=B.subscribe_(t,e)}getValue(B,t){this.bind();let i=this._targetGroup.nCachedObjects_,e=this._bindings[i];e!==void 0&&e.getValue(B,t)}setValue(B,t){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=i.length;e!==s;++e)i[e].setValue(B,t)}bind(){let B=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=B.length;t!==i;++t)B[t].bind()}unbind(){let B=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=B.length;t!==i;++t)B[t].unbind()}},Ot=class U{constructor(B,t,i){this.path=t,this.parsedPath=i||U.parseTrackName(t),this.node=U.findNode(B,this.parsedPath.nodeName),this.rootNode=B,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(B,t,i){return B&&B.isAnimationObjectGroup?new U.Composite(B,t,i):new U(B,t,i)}static sanitizeNodeName(B){return B.replace(/\s/g,"_").replace(uk,"")}static parseTrackName(B){let t=Rk.exec(B);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+B);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},e=i.nodeName&&i.nodeName.lastIndexOf(".");if(e!==void 0&&e!==-1){let s=i.nodeName.substring(e+1);Mk.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,e),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+B);return i}static findNode(B,t){if(t===void 0||t===""||t==="."||t===-1||t===B.name||t===B.uuid)return B;if(B.skeleton){let i=B.skeleton.getBoneByName(t);if(i!==void 0)return i}if(B.children){let i=function(s){for(let n=0;n<s.length;n++){let r=s[n];if(r.name===t||r.uuid===t)return r;let A=i(r.children);if(A)return A}return null},e=i(B.children);if(e)return e}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(B,t){B[t]=this.targetObject[this.propertyName]}_getValue_array(B,t){let i=this.resolvedProperty;for(let e=0,s=i.length;e!==s;++e)B[t++]=i[e]}_getValue_arrayElement(B,t){B[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(B,t){this.resolvedProperty.toArray(B,t)}_setValue_direct(B,t){this.targetObject[this.propertyName]=B[t]}_setValue_direct_setNeedsUpdate(B,t){this.targetObject[this.propertyName]=B[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(B,t){this.targetObject[this.propertyName]=B[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(B,t){let i=this.resolvedProperty;for(let e=0,s=i.length;e!==s;++e)i[e]=B[t++]}_setValue_array_setNeedsUpdate(B,t){let i=this.resolvedProperty;for(let e=0,s=i.length;e!==s;++e)i[e]=B[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(B,t){let i=this.resolvedProperty;for(let e=0,s=i.length;e!==s;++e)i[e]=B[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(B,t){this.resolvedProperty[this.propertyIndex]=B[t]}_setValue_arrayElement_setNeedsUpdate(B,t){this.resolvedProperty[this.propertyIndex]=B[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(B,t){this.resolvedProperty[this.propertyIndex]=B[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(B,t){this.resolvedProperty.fromArray(B,t)}_setValue_fromArray_setNeedsUpdate(B,t){this.resolvedProperty.fromArray(B,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(B,t){this.resolvedProperty.fromArray(B,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(B,t){this.bind(),this.getValue(B,t)}_setValue_unbound(B,t){this.bind(),this.setValue(B,t)}bind(){let B=this.node,t=this.parsedPath,i=t.objectName,e=t.propertyName,s=t.propertyIndex;if(B||(B=U.findNode(this.rootNode,t.nodeName),this.node=B),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!B){QB("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let a=t.objectIndex;switch(i){case"materials":if(!B.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!B.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}B=B.material.materials;break;case"bones":if(!B.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}B=B.skeleton.bones;for(let d=0;d<B.length;d++)if(B[d].name===a){a=d;break}break;case"map":if("map"in B){B=B.map;break}if(!B.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!B.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}B=B.material.map;break;default:if(B[i]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}B=B[i]}if(a!==void 0){if(B[a]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,B);return}B=B[a]}}let n=B[e];if(n===void 0){let a=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+a+"."+e+" but it wasn't found.",B);return}let r=this.Versioning.None;this.targetObject=B,B.isMaterial===!0?r=this.Versioning.NeedsUpdate:B.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(s!==void 0){if(e==="morphTargetInfluences"){if(!B.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!B.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}B.morphTargetDictionary[s]!==void 0&&(s=B.morphTargetDictionary[s])}A=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(A=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=e;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=ao;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mM=new Float32Array(1);var t0=new Ut,Pn=class{constructor(B,t,i=0,e=1/0){this.ray=new FU(B,t),this.near=i,this.far=e,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(B,t){this.ray.set(B,t)}setFromCamera(B,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(B.x,B.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(B.x,B.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(B){return t0.identity().extractRotation(B.matrixWorld),this.ray.origin.setFromMatrixPosition(B.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(t0),this}intersectObject(B,t=!0,i=[]){return Ao(B,this,i,t),i.sort(i0),i}intersectObjects(B,t=!0,i=[]){for(let e=0,s=B.length;e<s;e++)Ao(B[e],this,i,t);return i.sort(i0),i}};function i0(U,B){return U.distance-B.distance}function Ao(U,B,t,i){let e=!0;if(U.layers.test(B.layers)&&U.raycast(B,t)===!1&&(e=!1),e===!0&&i===!0){let s=U.children;for(let n=0,r=s.length;n<r;n++)Ao(s[n],B,t,!0)}}var oo=class{static{this.prototype.isMatrix2=!0}constructor(B,t,i,e){this.elements=[1,0,0,1],B!==void 0&&this.set(B,t,i,e)}identity(){return this.set(1,0,0,1),this}fromArray(B,t=0){for(let i=0;i<4;i++)this.elements[i]=B[i+t];return this}set(B,t,i,e){let s=this.elements;return s[0]=B,s[2]=t,s[1]=i,s[3]=e,this}};function vo(U,B,t,i){let e=gk(i);switch(t){case So:return U*B;case Qa:return U*B/e.components*e.byteLength;case Ya:return U*B/e.components*e.byteLength;case gU:return U*B*2/e.components*e.byteLength;case Da:return U*B*2/e.components*e.byteLength;case bo:return U*B*3/e.components*e.byteLength;case se:return U*B*4/e.components*e.byteLength;case BA:return U*B*4/e.components*e.byteLength;case Yn:case Dn:return Math.floor((U+3)/4)*Math.floor((B+3)/4)*8;case Br:case tr:return Math.floor((U+3)/4)*Math.floor((B+3)/4)*16;case iA:case UA:return Math.max(U,16)*Math.max(B,8)/4;case tA:case eA:return Math.max(U,8)*Math.max(B,8)/2;case sA:case nA:case aA:case AA:return Math.floor((U+3)/4)*Math.floor((B+3)/4)*8;case rA:case ir:case dA:return Math.floor((U+3)/4)*Math.floor((B+3)/4)*16;case oA:return Math.floor((U+3)/4)*Math.floor((B+3)/4)*16;case cA:return Math.floor((U+4)/5)*Math.floor((B+3)/4)*16;case hA:return Math.floor((U+4)/5)*Math.floor((B+4)/5)*16;case pA:return Math.floor((U+5)/6)*Math.floor((B+4)/5)*16;case lA:return Math.floor((U+5)/6)*Math.floor((B+5)/6)*16;case mA:return Math.floor((U+7)/8)*Math.floor((B+4)/5)*16;case uA:return Math.floor((U+7)/8)*Math.floor((B+5)/6)*16;case kA:return Math.floor((U+7)/8)*Math.floor((B+7)/8)*16;case xA:return Math.floor((U+9)/10)*Math.floor((B+4)/5)*16;case ZA:return Math.floor((U+9)/10)*Math.floor((B+5)/6)*16;case IA:return Math.floor((U+9)/10)*Math.floor((B+7)/8)*16;case $A:return Math.floor((U+9)/10)*Math.floor((B+9)/10)*16;case RA:return Math.floor((U+11)/12)*Math.floor((B+9)/10)*16;case MA:return Math.floor((U+11)/12)*Math.floor((B+11)/12)*16;case gA:case qA:case fA:return Math.ceil(U/4)*Math.ceil(B/4)*16;case CA:case KA:return Math.ceil(U/4)*Math.ceil(B/4)*8;case er:case SA:return Math.ceil(U/4)*Math.ceil(B/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gk(U){switch(U){case Xi:case qo:return{byteLength:1,components:1};case Os:case fo:case Ii:return{byteLength:2,components:1};case Pa:case wa:return{byteLength:2,components:4};case wi:case La:case Qi:return{byteLength:4,components:1};case Co:case Ko:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${U}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}}));typeof window<"u"&&(window.__THREE__?QB("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);function pp(){let U=null,B=!1,t=null,i=null;function e(s,n){i=U.requestAnimationFrame(e),t(s,n)}return{start:function(){B!==!0&&t!==null&&U!==null&&(i=U.requestAnimationFrame(e),B=!0)},stop:function(){U!==null&&U.cancelAnimationFrame(i),B=!1},setAnimationLoop:function(s){t=s},setContext:function(s){U=s}}}function qk(U){let B=new WeakMap;function t(r,A){let a=r.array,d=r.usage,o=a.byteLength,c=U.createBuffer();U.bindBuffer(A,c),U.bufferData(A,a,d),r.onUploadCallback();let p;if(a instanceof Float32Array)p=U.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)p=U.HALF_FLOAT;else if(a instanceof Uint16Array)r.isFloat16BufferAttribute?p=U.HALF_FLOAT:p=U.UNSIGNED_SHORT;else if(a instanceof Int16Array)p=U.SHORT;else if(a instanceof Uint32Array)p=U.UNSIGNED_INT;else if(a instanceof Int32Array)p=U.INT;else if(a instanceof Int8Array)p=U.BYTE;else if(a instanceof Uint8Array)p=U.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)p=U.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:c,type:p,bytesPerElement:a.BYTES_PER_ELEMENT,version:r.version,size:o}}function i(r,A,a){let d=A.array,o=A.updateRanges;if(U.bindBuffer(a,r),o.length===0)U.bufferSubData(a,0,d);else{o.sort((p,l)=>p.start-l.start);let c=0;for(let p=1;p<o.length;p++){let l=o[c],I=o[p];I.start<=l.start+l.count+1?l.count=Math.max(l.count,I.start+I.count-l.start):(++c,o[c]=I)}o.length=c+1;for(let p=0,l=o.length;p<l;p++){let I=o[p];U.bufferSubData(a,I.start*d.BYTES_PER_ELEMENT,d,I.start,I.count)}A.clearUpdateRanges()}A.onUploadCallback()}function e(r){return r.isInterleavedBufferAttribute&&(r=r.data),B.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);let A=B.get(r);A&&(U.deleteBuffer(A.buffer),B.delete(r))}function n(r,A){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let d=B.get(r);(!d||d.version<r.version)&&B.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=B.get(r);if(a===void 0)B.set(r,t(r,A));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(a.buffer,r,A),a.version=r.version}}return{get:e,remove:s,update:n}}var fk=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ck=`#ifdef USE_ALPHAHASH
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
#endif`,Kk=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sk=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bk=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nk=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jk=`#ifdef USE_AOMAP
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
#endif`,Gk=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jk=`#ifdef USE_BATCHING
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
#endif`,zk=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_k=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xk=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fk=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yk=`#ifdef USE_IRIDESCENCE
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
#endif`,Ok=`#ifdef USE_BUMPMAP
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
#endif`,Wk=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vk=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hk=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ek=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tk=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vk=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lk=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pk=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wk=`#define PI 3.141592653589793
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
} // validated`,Qk=`vec3 transformedNormal = objectNormal;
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
#endif`,Yk=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dk=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kx=`#ifdef USE_ENVMAP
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
#endif`,xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rx=`PhysicalMaterial material;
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
#endif`,Mx=`uniform sampler2D dfgLUT;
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
}`,gx=`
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zx=`#if defined( USE_POINTS_UV )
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
#endif`,_x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Px=`#ifdef USE_NORMALMAP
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
#endif`,wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t4=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o4=`float getShadowMask() {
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
}`,c4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h4=`#ifdef USE_SKINNING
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
#endif`,p4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l4=`#ifdef USE_SKINNING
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
#endif`,m4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z4=`#ifdef USE_TRANSMISSION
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
#endif`,I4=`#ifdef USE_TRANSMISSION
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
#endif`,$4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f4=`uniform sampler2D t2D;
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
}`,C4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K4=`uniform float backgroundBlurriness;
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
}`,S4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N4=`#include <common>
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
}`,J4=`#if DEPTH_PACKING == 3200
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
}`,G4=`#define DISTANCE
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
}`,j4=`#define DISTANCE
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
}`,z4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X4=`uniform float scale;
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
}`,F4=`uniform vec3 diffuse;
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
}`,y4=`#include <common>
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
}`,O4=`uniform vec3 diffuse;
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
}`,W4=`#define LAMBERT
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
}`,v4=`#define LAMBERT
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
}`,H4=`#define MATCAP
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
}`,E4=`#define MATCAP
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
}`,T4=`#define NORMAL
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
}`,V4=`#define NORMAL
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
}`,L4=`#define PHONG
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
}`,P4=`#define PHONG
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
}`,w4=`#define STANDARD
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
}`,Q4=`#define STANDARD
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
}`,Y4=`#define TOON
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
}`,D4=`#define TOON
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
}`,BZ=`uniform float size;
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
}`,tZ=`uniform vec3 diffuse;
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
}`,iZ=`#include <common>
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
}`,eZ=`uniform vec3 color;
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
}`,UZ=`uniform float rotation;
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
}`,sZ=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:fk,alphahash_pars_fragment:Ck,alphamap_fragment:Kk,alphamap_pars_fragment:Sk,alphatest_fragment:bk,alphatest_pars_fragment:Nk,aomap_fragment:Jk,aomap_pars_fragment:Gk,batching_pars_vertex:jk,batching_vertex:zk,begin_vertex:_k,beginnormal_vertex:Xk,bsdfs:Fk,iridescence_fragment:yk,bumpmap_pars_fragment:Ok,clipping_planes_fragment:Wk,clipping_planes_pars_fragment:vk,clipping_planes_pars_vertex:Hk,clipping_planes_vertex:Ek,color_fragment:Tk,color_pars_fragment:Vk,color_pars_vertex:Lk,color_vertex:Pk,common:wk,defaultnormal_vertex:Qk,displacementmap_pars_vertex:Yk,displacementmap_vertex:Dk,emissivemap_fragment:Bx,emissivemap_pars_fragment:tx,colorspace_fragment:ix,colorspace_pars_fragment:ex,envmap_fragment:Ux,envmap_common_pars_fragment:sx,envmap_pars_fragment:nx,envmap_pars_vertex:rx,envmap_physical_pars_fragment:kx,envmap_vertex:ax,fog_vertex:Ax,fog_pars_vertex:dx,fog_fragment:ox,fog_pars_fragment:cx,gradientmap_pars_fragment:hx,lightmap_pars_fragment:px,lights_lambert_fragment:lx,lights_lambert_pars_fragment:mx,lights_pars_begin:ux,lights_toon_fragment:xx,lights_toon_pars_fragment:Zx,lights_phong_fragment:Ix,lights_phong_pars_fragment:$x,lights_physical_fragment:Rx,lights_physical_pars_fragment:Mx,lights_fragment_begin:gx,lights_fragment_maps:qx,lights_fragment_end:fx,lightprobes_pars_fragment:Cx,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:Sx,logdepthbuf_pars_vertex:bx,logdepthbuf_vertex:Nx,map_fragment:Jx,map_pars_fragment:Gx,map_particle_fragment:jx,map_particle_pars_fragment:zx,metalnessmap_fragment:_x,metalnessmap_pars_fragment:Xx,morphinstance_vertex:Fx,morphcolor_vertex:yx,morphnormal_vertex:Ox,morphtarget_pars_vertex:Wx,morphtarget_vertex:vx,normal_fragment_begin:Hx,normal_fragment_maps:Ex,normal_pars_fragment:Tx,normal_pars_vertex:Vx,normal_vertex:Lx,normalmap_pars_fragment:Px,clearcoat_normal_fragment_begin:wx,clearcoat_normal_fragment_maps:Qx,clearcoat_pars_fragment:Yx,iridescence_pars_fragment:Dx,opaque_fragment:B4,packing:t4,premultiplied_alpha_fragment:i4,project_vertex:e4,dithering_fragment:U4,dithering_pars_fragment:s4,roughnessmap_fragment:n4,roughnessmap_pars_fragment:r4,shadowmap_pars_fragment:a4,shadowmap_pars_vertex:A4,shadowmap_vertex:d4,shadowmask_pars_fragment:o4,skinbase_vertex:c4,skinning_pars_vertex:h4,skinning_vertex:p4,skinnormal_vertex:l4,specularmap_fragment:m4,specularmap_pars_fragment:u4,tonemapping_fragment:k4,tonemapping_pars_fragment:x4,transmission_fragment:Z4,transmission_pars_fragment:I4,uv_pars_fragment:$4,uv_pars_vertex:R4,uv_vertex:M4,worldpos_vertex:g4,background_vert:q4,background_frag:f4,backgroundCube_vert:C4,backgroundCube_frag:K4,cube_vert:S4,cube_frag:b4,depth_vert:N4,depth_frag:J4,distance_vert:G4,distance_frag:j4,equirect_vert:z4,equirect_frag:_4,linedashed_vert:X4,linedashed_frag:F4,meshbasic_vert:y4,meshbasic_frag:O4,meshlambert_vert:W4,meshlambert_frag:v4,meshmatcap_vert:H4,meshmatcap_frag:E4,meshnormal_vert:T4,meshnormal_frag:V4,meshphong_vert:L4,meshphong_frag:P4,meshphysical_vert:w4,meshphysical_frag:Q4,meshtoon_vert:Y4,meshtoon_frag:D4,points_vert:BZ,points_frag:tZ,shadow_vert:iZ,shadow_frag:eZ,sprite_vert:UZ,sprite_frag:sZ},GB={common:{diffuse:{value:new VB(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new pB(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new VB(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new VB(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new VB(16777215)},opacity:{value:1},center:{value:new pB(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ge={basic:{uniforms:$i([GB.common,GB.specularmap,GB.envmap,GB.aomap,GB.lightmap,GB.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:$i([GB.common,GB.specularmap,GB.envmap,GB.aomap,GB.lightmap,GB.emissivemap,GB.bumpmap,GB.normalmap,GB.displacementmap,GB.fog,GB.lights,{emissive:{value:new VB(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:$i([GB.common,GB.specularmap,GB.envmap,GB.aomap,GB.lightmap,GB.emissivemap,GB.bumpmap,GB.normalmap,GB.displacementmap,GB.fog,GB.lights,{emissive:{value:new VB(0)},specular:{value:new VB(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:$i([GB.common,GB.envmap,GB.aomap,GB.lightmap,GB.emissivemap,GB.bumpmap,GB.normalmap,GB.displacementmap,GB.roughnessmap,GB.metalnessmap,GB.fog,GB.lights,{emissive:{value:new VB(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:$i([GB.common,GB.aomap,GB.lightmap,GB.emissivemap,GB.bumpmap,GB.normalmap,GB.displacementmap,GB.gradientmap,GB.fog,GB.lights,{emissive:{value:new VB(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:$i([GB.common,GB.bumpmap,GB.normalmap,GB.displacementmap,GB.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:$i([GB.points,GB.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:$i([GB.common,GB.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:$i([GB.common,GB.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:$i([GB.common,GB.bumpmap,GB.normalmap,GB.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:$i([GB.sprite,GB.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:$i([GB.common,GB.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:$i([GB.lights,GB.fog,{color:{value:new VB(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Ge.physical={uniforms:$i([Ge.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new pB(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new VB(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new pB},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new VB(0)},specularColor:{value:new VB(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new pB},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var NA={r:0,b:0,g:0},nZ=new Ut,lp=new nt;lp.set(-1,0,0,0,1,0,0,0,1);function rZ(U,B,t,i,e,s){let n=new VB(0),r=e===!0?0:1,A,a,d=null,o=0,c=null;function p(u){let k=u.isScene===!0?u.background:null;if(k&&k.isTexture){let Z=u.backgroundBlurriness>0;k=B.get(k,Z)}return k}function l(u){let k=!1,Z=p(u);Z===null?h(n,r):Z&&Z.isColor&&(h(Z,1),k=!0);let R=U.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(U.autoClear||k)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),U.clear(U.autoClearColor,U.autoClearDepth,U.autoClearStencil))}function I(u,k){let Z=p(k);Z&&Z.isCubeTexture?(a===void 0&&(a=new NB(new Ne(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:wU(Ge.backgroundCube.uniforms),vertexShader:Ge.backgroundCube.vertexShader,fragmentShader:Ge.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(R,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(a)),a.material.uniforms.envMap.value=Z,a.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(nZ.makeRotationFromEuler(k.backgroundRotation)).transpose(),Z.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(lp),a.material.toneMapped=$t.getTransfer(Z.colorSpace)!==bt,(d!==Z||o!==Z.version||c!==U.toneMapping)&&(a.material.needsUpdate=!0,d=Z,o=Z.version,c=U.toneMapping),a.layers.enableAll(),u.unshift(a,a.geometry,a.material,0,0,null)):Z&&Z.isTexture&&(A===void 0&&(A=new NB(new Ji(2,2),new Nt({name:"BackgroundMaterial",uniforms:wU(Ge.background.uniforms),vertexShader:Ge.background.vertexShader,fragmentShader:Ge.background.fragmentShader,side:MU,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(A)),A.material.uniforms.t2D.value=Z,A.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,A.material.toneMapped=$t.getTransfer(Z.colorSpace)!==bt,Z.matrixAutoUpdate===!0&&Z.updateMatrix(),A.material.uniforms.uvTransform.value.copy(Z.matrix),(d!==Z||o!==Z.version||c!==U.toneMapping)&&(A.material.needsUpdate=!0,d=Z,o=Z.version,c=U.toneMapping),A.layers.enableAll(),u.unshift(A,A.geometry,A.material,0,0,null))}function h(u,k){u.getRGB(NA,yo(U)),t.buffers.color.setClear(NA.r,NA.g,NA.b,k,s)}function m(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0)}return{getClearColor:function(){return n},setClearColor:function(u,k=1){n.set(u),r=k,h(n,r)},getClearAlpha:function(){return r},setClearAlpha:function(u){r=u,h(n,r)},render:l,addToRenderList:I,dispose:m}}function aZ(U,B){let t=U.getParameter(U.MAX_VERTEX_ATTRIBS),i={},e=c(null),s=e,n=!1;function r(f,b,J,S,v){let j=!1,X=o(f,S,J,b);s!==X&&(s=X,a(s.object)),j=p(f,S,J,v),j&&l(f,S,J,v),v!==null&&B.update(v,U.ELEMENT_ARRAY_BUFFER),(j||n)&&(n=!1,Z(f,b,J,S),v!==null&&U.bindBuffer(U.ELEMENT_ARRAY_BUFFER,B.get(v).buffer))}function A(){return U.createVertexArray()}function a(f){return U.bindVertexArray(f)}function d(f){return U.deleteVertexArray(f)}function o(f,b,J,S){let v=S.wireframe===!0,j=i[b.id];j===void 0&&(j={},i[b.id]=j);let X=f.isInstancedMesh===!0?f.id:0,W=j[X];W===void 0&&(W={},j[X]=W);let z=W[J.id];z===void 0&&(z={},W[J.id]=z);let O=z[v];return O===void 0&&(O=c(A()),z[v]=O),O}function c(f){let b=[],J=[],S=[];for(let v=0;v<t;v++)b[v]=0,J[v]=0,S[v]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:J,attributeDivisors:S,object:f,attributes:{},index:null}}function p(f,b,J,S){let v=s.attributes,j=b.attributes,X=0,W=J.getAttributes();for(let z in W)if(W[z].location>=0){let H=v[z],Y=j[z];if(Y===void 0&&(z==="instanceMatrix"&&f.instanceMatrix&&(Y=f.instanceMatrix),z==="instanceColor"&&f.instanceColor&&(Y=f.instanceColor)),H===void 0||H.attribute!==Y||Y&&H.data!==Y.data)return!0;X++}return s.attributesNum!==X||s.index!==S}function l(f,b,J,S){let v={},j=b.attributes,X=0,W=J.getAttributes();for(let z in W)if(W[z].location>=0){let H=j[z];H===void 0&&(z==="instanceMatrix"&&f.instanceMatrix&&(H=f.instanceMatrix),z==="instanceColor"&&f.instanceColor&&(H=f.instanceColor));let Y={};Y.attribute=H,H&&H.data&&(Y.data=H.data),v[z]=Y,X++}s.attributes=v,s.attributesNum=X,s.index=S}function I(){let f=s.newAttributes;for(let b=0,J=f.length;b<J;b++)f[b]=0}function h(f){m(f,0)}function m(f,b){let J=s.newAttributes,S=s.enabledAttributes,v=s.attributeDivisors;J[f]=1,S[f]===0&&(U.enableVertexAttribArray(f),S[f]=1),v[f]!==b&&(U.vertexAttribDivisor(f,b),v[f]=b)}function u(){let f=s.newAttributes,b=s.enabledAttributes;for(let J=0,S=b.length;J<S;J++)b[J]!==f[J]&&(U.disableVertexAttribArray(J),b[J]=0)}function k(f,b,J,S,v,j,X){X===!0?U.vertexAttribIPointer(f,b,J,v,j):U.vertexAttribPointer(f,b,J,S,v,j)}function Z(f,b,J,S){I();let v=S.attributes,j=J.getAttributes(),X=b.defaultAttributeValues;for(let W in j){let z=j[W];if(z.location>=0){let O=v[W];if(O===void 0&&(W==="instanceMatrix"&&f.instanceMatrix&&(O=f.instanceMatrix),W==="instanceColor"&&f.instanceColor&&(O=f.instanceColor)),O!==void 0){let H=O.normalized,Y=O.itemSize,aB=B.get(O);if(aB===void 0)continue;let T=aB.buffer,V=aB.type,iB=aB.bytesPerElement,dB=V===U.INT||V===U.UNSIGNED_INT||O.gpuType===La;if(O.isInterleavedBufferAttribute){let AB=O.data,kB=AB.isInterleavedBuffer===!0?AB.stride:AB.itemSize,wB=O.offset;if(AB.isInstancedInterleavedBuffer||AB.isInstancedBufferAttribute){for(let cB=0;cB<z.locationSize;cB++)m(z.location+cB,AB.meshPerAttribute);f.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=AB.meshPerAttribute*AB.count)}else for(let cB=0;cB<z.locationSize;cB++)h(z.location+cB);U.bindBuffer(U.ARRAY_BUFFER,T);for(let cB=0;cB<z.locationSize;cB++)k(z.location+cB,Y/z.locationSize,V,H,kB*iB,(wB+Y/z.locationSize*cB)*iB,dB)}else{if(O.isInstancedBufferAttribute){for(let AB=0;AB<z.locationSize;AB++)m(z.location+AB,O.meshPerAttribute);f.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let AB=0;AB<z.locationSize;AB++)h(z.location+AB);U.bindBuffer(U.ARRAY_BUFFER,T);for(let AB=0;AB<z.locationSize;AB++)k(z.location+AB,Y/z.locationSize,V,H,Y*iB,Y/z.locationSize*AB*iB,dB)}}else if(X!==void 0){let H=X[W];if(H!==void 0)switch(H.length){case 2:U.vertexAttrib2fv(z.location,H);break;case 3:U.vertexAttrib3fv(z.location,H);break;case 4:U.vertexAttrib4fv(z.location,H);break;default:U.vertexAttrib1fv(z.location,H)}}}}u()}function R(){q();for(let f in i){let b=i[f];for(let J in b){let S=b[J];for(let v in S){let j=S[v];for(let X in j)d(j[X].object),delete j[X];delete S[v]}}delete i[f]}}function M(f){if(i[f.id]===void 0)return;let b=i[f.id];for(let J in b){let S=b[J];for(let v in S){let j=S[v];for(let X in j)d(j[X].object),delete j[X];delete S[v]}}delete i[f.id]}function x(f){for(let b in i){let J=i[b];for(let S in J){let v=J[S];if(v[f.id]===void 0)continue;let j=v[f.id];for(let X in j)d(j[X].object),delete j[X];delete v[f.id]}}}function $(f){for(let b in i){let J=i[b],S=f.isInstancedMesh===!0?f.id:0,v=J[S];if(v!==void 0){for(let j in v){let X=v[j];for(let W in X)d(X[W].object),delete X[W];delete v[j]}delete J[S],Object.keys(J).length===0&&delete i[b]}}}function q(){g(),n=!0,s!==e&&(s=e,a(s.object))}function g(){e.geometry=null,e.program=null,e.wireframe=!1}return{setup:r,reset:q,resetDefaultState:g,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:$,releaseStatesOfProgram:x,initAttributes:I,enableAttribute:h,disableUnusedAttributes:u}}function AZ(U,B,t){let i;function e(A){i=A}function s(A,a){U.drawArrays(i,A,a),t.update(a,i,1)}function n(A,a,d){d!==0&&(U.drawArraysInstanced(i,A,a,d),t.update(a,i,d))}function r(A,a,d){if(d===0)return;B.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,A,0,a,0,d);let c=0;for(let p=0;p<d;p++)c+=a[p];t.update(c,i,1)}this.setMode=e,this.render=s,this.renderInstances=n,this.renderMultiDraw=r}function dZ(U,B,t,i){let e;function s(){if(e!==void 0)return e;if(B.has("EXT_texture_filter_anisotropic")===!0){let x=B.get("EXT_texture_filter_anisotropic");e=U.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else e=0;return e}function n(x){return!(x!==se&&i.convert(x)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(x){let $=x===Ii&&(B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float"));return!(x!==Xi&&x!==Qi&&!$&&i.convert(x)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE))}function A(x){if(x==="highp"){if(U.getShaderPrecisionFormat(U.VERTEX_SHADER,U.HIGH_FLOAT).precision>0&&U.getShaderPrecisionFormat(U.FRAGMENT_SHADER,U.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&U.getShaderPrecisionFormat(U.VERTEX_SHADER,U.MEDIUM_FLOAT).precision>0&&U.getShaderPrecisionFormat(U.FRAGMENT_SHADER,U.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",d=A(a);d!==a&&(QB("WebGLRenderer:",a,"not supported, using",d,"instead."),a=d);let o=t.reversedDepthBuffer===!0&&B.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&o===!1;t.reversedDepthBuffer===!0&&o===!1&&QB("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&o===!0&&QB("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=U.getParameter(U.MAX_TEXTURE_IMAGE_UNITS),l=U.getParameter(U.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=U.getParameter(U.MAX_TEXTURE_SIZE),h=U.getParameter(U.MAX_CUBE_MAP_TEXTURE_SIZE),m=U.getParameter(U.MAX_VERTEX_ATTRIBS),u=U.getParameter(U.MAX_VERTEX_UNIFORM_VECTORS),k=U.getParameter(U.MAX_VARYING_VECTORS),Z=U.getParameter(U.MAX_FRAGMENT_UNIFORM_VECTORS),R=U.getParameter(U.MAX_SAMPLES),M=U.getParameter(U.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:A,textureFormatReadable:n,textureTypeReadable:r,precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:o,maxTextures:p,maxVertexTextures:l,maxTextureSize:I,maxCubemapSize:h,maxAttributes:m,maxVertexUniforms:u,maxVaryings:k,maxFragmentUniforms:Z,maxSamples:R,samples:M}}function oZ(U){let B=this,t=null,i=0,e=!1,s=!1,n=new ue,r=new nt,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(o,c){let p=o.length!==0||c||i!==0||e;return e=c,i=o.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(o,c){t=d(o,c,0)},this.setState=function(o,c,p){let l=o.clippingPlanes,I=o.clipIntersection,h=o.clipShadows,m=U.get(o);if(!e||l===null||l.length===0||s&&!h)s?d(null):a();else{let u=s?0:i,k=u*4,Z=m.clippingState||null;A.value=Z,Z=d(l,c,k,p);for(let R=0;R!==k;++R)Z[R]=t[R];m.clippingState=Z,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=u}};function a(){A.value!==t&&(A.value=t,A.needsUpdate=i>0),B.numPlanes=i,B.numIntersection=0}function d(o,c,p,l){let I=o!==null?o.length:0,h=null;if(I!==0){if(h=A.value,l!==!0||h===null){let m=p+I*4,u=c.matrixWorldInverse;r.getNormalMatrix(u),(h===null||h.length<m)&&(h=new Float32Array(m));for(let k=0,Z=p;k!==I;++k,Z+=4)n.copy(o[k]).applyMatrix4(u,r),n.normal.toArray(h,Z),h[Z+3]=n.constant}A.value=h,A.needsUpdate=!0}return B.numPlanes=I,B.numIntersection=0,h}}var nr=class extends Yt{constructor(B=1,t={}){super(B,B,t),this.isWebGLCubeRenderTarget=!0;let i={width:B,height:B,depth:1},e=[i,i,i,i,i,i];this.texture=new Cn(e),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(B,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},e=new Ne(5,5,5),s=new Nt({name:"CubemapFromEquirect",uniforms:wU(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Lt,blending:TU});s.uniforms.tEquirect.value=t;let n=new NB(e,s),r=t.minFilter;return t.minFilter===Ie&&(t.minFilter=li),new _s(1,10,this).update(B,n),t.minFilter=r,n.geometry.dispose(),n.material.dispose(),this}clear(B,t=!0,i=!0,e=!0){let s=B.getRenderTarget();for(let n=0;n<6;n++)B.setRenderTarget(this,n),B.clear(t,i,e);B.setRenderTarget(s)}},V0=256,cZ=3,hZ=20,mp=256,up=16,pZ=3,lZ=new F,mZ=new VB,vs=class U{constructor(B){this._renderer=B,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _s(1,10,null),this._boxMesh=new NB(new Ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(B,t=0,i=.1,e=100,s={}){let{size:n=256,position:r=lZ}=s,A=this._renderer;this._setSize(n);let a=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let o=A.autoClear,c=A.autoClearColor,p=A.autoClearDepth,l=A.autoClearStencil,I=B.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,I===null&&(B.background=A.getClearColor(mZ));let h=new _s(i,e,d);return h.position.copy(r),h.update(A,B),A.autoClear=o,A.autoClearColor=c,A.autoClearDepth=p,A.autoClearStencil=l,B.background=I,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(a,t)),this._applyPMREM(a),a}fromEquirectangular(B,t=null){return this._fromTexture(B,t)}fromCubemap(B,t=null){return this._fromTexture(B,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=P0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(B,t){return t>0?1-Math.sqrt(1-B/t):0}_setSize(B){this._cubeSize=Math.max(V0,X0(B))}_fromTexture(B,t){B.mapping===LU||B.mapping===ys?this._setSize(B.image.length===0?V0:B.image[0].width||B.image[0].image.width):this._setSize(B.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(B),this._applyPMREM(i),i}_allocateTarget(){let B=this._cubeSize,t=L0(B,!1,!1),i=Math.log2(B)-cZ;for(let e=0;e<=i;e++)t.texture.mipmaps.push({width:B>>e,height:B>>e});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(B=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||B&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=L0(t,!0,B)),this._sourceTarget}_compileMaterial(B){this._boxMesh.material=B,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(B,t,i){let e=this._boxMesh,s=this._cubeCamera;e.material=i,s.renderTarget=B,s.activeMipmapLevel=t;let n=B.width>>t;B.viewport.set(0,0,n,n),s.update(this._renderer,e),B.viewport.set(0,0,B.width,B.height)}_textureToCubemap(B){let t;B.mapping===LU||B.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=B.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=P0()),t=this._equirectMaterial),t.uniforms.envMap.value=B,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(B){this._ggxMaterial===null&&(this._ggxMaterial=uZ(),this._integrationMaterial=kZ());let t=this._cubeSize,i=B.texture.mipmaps.length-1,e=this._ggxMaterial.uniforms;e.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/up);for(let n=0;n<=i;n++){let r=U.lodToRoughness(n,i);if(n>i-pZ)s.roughness.value=r,this._renderCube(B,n,this._integrationMaterial);else{let A=r>0?Math.log2(t)+.5*Math.log2(6/(mp*Math.pow(r,4)))+.5:0;e.roughness.value=r,e.lodBias.value=A,this._renderCube(B,n,this._ggxMaterial)}}}_blur(B,t){this._blurMaterial===null&&(this._blurMaterial=xZ());let i=this._blurMaterial,e=i.uniforms,s=this._sourceTarget;e.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,e.envMap.value=s.texture,this._renderCube(B,0,i),e.envMap.value=B.texture,this._renderCube(s,0,i)}};function L0(U,B,t){return new nr(U,{minFilter:Ie,generateMipmaps:B,type:Ii,colorSpace:_U,depthBuffer:t})}function rr(U,B,t){return new Nt({name:U,uniforms:B,vertexShader:lt.cube_vert,fragmentShader:t,side:Lt,blending:TU,depthTest:!1,depthWrite:!1})}function uZ(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mp}u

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
	`)}function kZ(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`)}function xZ(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hZ}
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
	`)}function P0(){return rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function w0(){return rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ZZ(U){let B=new WeakMap,t=new WeakMap,i=null;function e(c,p=!1){return c==null?null:p?n(c):s(c)}function s(c){if(c&&c.isTexture){let p=c.mapping;if(p===Ea||p===Ta)if(B.has(c)){let l=B.get(c).texture;return r(l,c.mapping)}else{let l=c.image;if(l&&l.height>0){let I=new nr(l.height);return I.fromEquirectangularTexture(U,c),B.set(c,I),c.addEventListener("dispose",a),r(I.texture,c.mapping)}else return null}}return c}function n(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let p=c.mapping,l=p===Ea||p===Ta,I=p===LU||p===ys;if(l||I){let h=t.get(c),m=h!==void 0?h.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return i===null&&(i=new vs(U)),h=l?i.fromEquirectangular(c,h):i.fromCubemap(c,h),h.texture.pmremVersion=c.pmremVersion,t.set(c,h),h.texture;if(h!==void 0)return h.texture;{let u=c.image;return l&&u&&u.height>0||I&&u&&A(u)?(i===null&&(i=new vs(U)),h=l?i.fromEquirectangular(c):i.fromCubemap(c),h.texture.pmremVersion=c.pmremVersion,t.set(c,h),c.addEventListener("dispose",d),h.texture):null}}}return c}function r(c,p){return p===Ea?c.mapping=LU:p===Ta&&(c.mapping=ys),c}function A(c){let p=0,l=6;for(let I=0;I<l;I++)c[I]!==void 0&&p++;return p===l}function a(c){let p=c.target;p.removeEventListener("dispose",a);let l=B.get(p);l!==void 0&&(B.delete(p),l.dispose())}function d(c){let p=c.target;p.removeEventListener("dispose",d);let l=t.get(p);l!==void 0&&(t.delete(p),l.dispose())}function o(){B=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:e,dispose:o}}function IZ(U){let B={};function t(i){if(B[i]!==void 0)return B[i];let e=U.getExtension(i);return B[i]=e,e}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let e=t(i);return e===null&&mn("WebGLRenderer: "+i+" extension not supported."),e}}}function $Z(U,B,t,i){let e={},s=new WeakMap,n=new FinalizationRegistry(l=>delete e[l]);function r(l){A(l.target)}function A(l){l.index!==null&&B.remove(l.index);for(let h in l.attributes)B.remove(l.attributes[h]);l.removeEventListener("dispose",r),delete e[l.id],n.unregister(l);let I=s.get(l);I&&(B.remove(I),s.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function a(l,I){return e[I.id]!==void 0||(I.addEventListener("dispose",r),e[I.id]=new WeakRef(I),n.register(I,I.id,I),t.memory.geometries++),I}function d(l){let I=l.attributes;for(let h in I)B.update(I[h],U.ARRAY_BUFFER)}function o(l){let I=l.index,h=l.attributes.position,m=0;if(h===void 0)return;let u=I!==null?I.array.length:h.array.length/3-1,k=h.count>=65535?Rn:$n,Z=new k(Math.ceil(u/3)*6,1),R=Z.array;if(I!==null){let x=I.array;m=I.version;for(let $=0,q=0;$<u;$+=3){let g=x[$+0],f=x[$+1],b=x[$+2];R[q++]=g,R[q++]=f,R[q++]=f,R[q++]=b,R[q++]=b,R[q++]=g}}else{m=h.version;for(let x=0,$=0;x<u;x+=3){let q=x+0,g=x+1,f=x+2;R[$++]=q,R[$++]=g,R[$++]=g,R[$++]=f,R[$++]=f,R[$++]=q}}Z.version=m;let M=s.get(l);M&&B.remove(M),s.set(l,Z)}function c(l){let I=s.get(l);if(I){let h=l.index;h!==null&&I.version<h.version&&o(l)}else o(l);return s.get(l)}function p(){for(let l in e){let I=e[l].deref();I!==void 0&&A(I)}}return{get:a,update:d,getWireframeAttribute:c,dispose:p}}function RZ(U,B,t){let i;function e(o){i=o}let s,n;function r(o){s=o.type,n=o.bytesPerElement}function A(o,c){U.drawElements(i,c,s,o*n),t.update(c,i,1)}function a(o,c,p){p!==0&&(U.drawElementsInstanced(i,c,s,o*n,p),t.update(c,i,p))}function d(o,c,p){if(p===0)return;B.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,o,0,p);let I=0;for(let h=0;h<p;h++)I+=c[h];t.update(I,i,1)}this.setMode=e,this.setIndex=r,this.render=A,this.renderInstances=a,this.renderMultiDraw=d}function MZ(U){let B={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,n,r){switch(t.calls++,n){case U.TRIANGLES:t.triangles+=r*(s/3);break;case U.LINES:t.lines+=r*(s/2);break;case U.LINE_STRIP:t.lines+=r*(s-1);break;case U.LINE_LOOP:t.lines+=r*s;break;case U.POINTS:t.points+=r*s;break;default:tt("WebGLInfo: Unknown draw mode:",n);break}}function e(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:B,render:t,programs:null,autoReset:!0,reset:e,update:i}}function gZ(U,B,t){let i=new WeakMap,e=new ft;function s(n,r,A){let a=n.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,o=d!==void 0?d.length:0,c=i.get(r);if(c===void 0||c.count!==o){let q=function(){x.dispose(),i.delete(r),r.removeEventListener("dispose",q)};c!==void 0&&c.texture.dispose();let p=r.morphAttributes.position!==void 0,l=r.morphAttributes.normal!==void 0,I=r.morphAttributes.color!==void 0,h=r.morphAttributes.position||[],m=r.morphAttributes.normal||[],u=r.morphAttributes.color||[],k=0;p===!0&&(k=1),l===!0&&(k=2),I===!0&&(k=3);let Z=r.attributes.position.count*k,R=1;Z>B.maxTextureSize&&(R=Math.ceil(Z/B.maxTextureSize),Z=B.maxTextureSize);let M=new Float32Array(Z*R*4*o),x=new In(M,Z,R,o);x.type=Qi,x.needsUpdate=!0;let $=k*4;for(let g=0;g<o;g++){let f=h[g],b=m[g],J=u[g],S=Z*R*4*g;for(let v=0;v<f.count;v++){let j=v*$;p===!0&&(e.fromBufferAttribute(f,v),M[S+j+0]=e.x,M[S+j+1]=e.y,M[S+j+2]=e.z,M[S+j+3]=0),l===!0&&(e.fromBufferAttribute(b,v),M[S+j+4]=e.x,M[S+j+5]=e.y,M[S+j+6]=e.z,M[S+j+7]=0),I===!0&&(e.fromBufferAttribute(J,v),M[S+j+8]=e.x,M[S+j+9]=e.y,M[S+j+10]=e.z,M[S+j+11]=J.itemSize===4?e.w:1)}}c={count:o,texture:x,size:new pB(Z,R)},i.set(r,c),r.addEventListener("dispose",q)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)A.getUniforms().setValue(U,"morphTexture",n.morphTexture,t);else{let p=0;for(let I=0;I<a.length;I++)p+=a[I];let l=r.morphTargetsRelative?1:1-p;A.getUniforms().setValue(U,"morphTargetBaseInfluence",l),A.getUniforms().setValue(U,"morphTargetInfluences",a)}A.getUniforms().setValue(U,"morphTargetsTexture",c.texture,t),A.getUniforms().setValue(U,"morphTargetsTextureSize",c.size)}return{update:s}}function qZ(U,B,t,i,e){let s=new WeakMap;function n(a){let d=e.render.frame,o=a.geometry,c=B.get(a,o);if(s.get(c)!==d&&(B.update(c),s.set(c,d)),a.isInstancedMesh&&(a.hasEventListener("dispose",A)===!1&&a.addEventListener("dispose",A),s.get(a)!==d&&(t.update(a.instanceMatrix,U.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,U.ARRAY_BUFFER),s.set(a,d))),a.isSkinnedMesh){let p=a.skeleton;s.get(p)!==d&&(p.update(),s.set(p,d))}return c}function r(){s=new WeakMap}function A(a){let d=a.target;d.removeEventListener("dispose",A),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:n,dispose:r}}var fZ={[ko]:"LINEAR_TONE_MAPPING",[xo]:"REINHARD_TONE_MAPPING",[Zo]:"CINEON_TONE_MAPPING",[Io]:"ACES_FILMIC_TONE_MAPPING",[Ro]:"AGX_TONE_MAPPING",[Mo]:"NEUTRAL_TONE_MAPPING",[$o]:"CUSTOM_TONE_MAPPING"};function CZ(U,B,t,i,e,s){let n=new Yt(B,t,{type:U,depthBuffer:e,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),r=null,A=null,a=null,d=new pt;d.setAttribute("position",new EB([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new EB([0,2,0,0,2,0],2));let o=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new NB(d,o),p=new HU(-1,1,1,-1,0,1),l=null,I=null,h=!1,m,u=null,k=[],Z=!1;this.setSize=function(R,M){n.setSize(R,M),r!==null&&r.setSize(R,M),A!==null&&A.setSize(R,M);for(let x=0;x<k.length;x++){let $=k[x];$.setSize&&$.setSize(R,M)}},this.setEffects=function(R){k=R,Z=k.length>0&&k[0].isRenderPass===!0;let M=n.width,x=n.height;k.length>0&&r===null&&(r=new Yt(M,x,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),A=new Yt(M,x,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let $=e===!0&&k.some(q=>q.needsDepthTexture===!0);$!==(n.depthTexture!==null)&&($===!0&&a===null&&(a=new xe(M,x),s===!0&&(a.format=Qe,a.type=PU)),n.dispose(),n.depthTexture=$?a:null,n.resolveDepthBuffer=$,n.storeMultisampledDepthBuffer=$);for(let q=0;q<k.length;q++){let g=k[q];g.setSize&&g.setSize(M,x),$&&g.needsDepthTexture===!0&&g.setDepthTexture&&g.setDepthTexture(a)}},this.begin=function(R,M){if(h||R.toneMapping===Ue&&k.length===0)return!1;if(u=M,M!==null){let x=M.width,$=M.height;(n.width!==x||n.height!==$)&&this.setSize(x,$)}return Z===!1&&R.setRenderTarget(n),m=R.toneMapping,R.toneMapping=Ue,!0},this.hasRenderPass=function(){return Z},this.end=function(R,M){R.toneMapping=m,h=!0;let x=n,$=r;for(let q=0;q<k.length;q++){let g=k[q];g.enabled!==!1&&(g.render(R,$,x,M),g.needsSwap!==!1&&(x=$,$=$===r?A:r))}if(l!==R.outputColorSpace||I!==R.toneMapping){l=R.outputColorSpace,I=R.toneMapping,o.defines={},$t.getTransfer(l)===bt&&(o.defines.SRGB_TRANSFER="");let q=fZ[I];q&&(o.defines[q]=""),o.needsUpdate=!0}o.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(u),R.render(c,p),u=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){n.dispose(),r!==null&&r.dispose(),A!==null&&A.dispose(),d.dispose(),o.dispose()}}var kp=new bi,xp=new xe(1,1),Zp=new Kn(1),Ip=new In,$p=new xa,Rp=new Cn,Q0=[],Y0=[],D0=new Float32Array(16),Bp=new Float32Array(9),tp=new Float32Array(4);function Hs(U,B,t){let i=U[0];if(i<=0||i>0)return U;let e=B*t,s=Q0[e];if(s===void 0&&(s=new Float32Array(e),Q0[e]=s),B!==0){i.toArray(s,0);for(let n=1,r=0;n!==B;++n)r+=t,U[n].toArray(s,r)}return s}function ii(U,B){if(U.length!==B.length)return!1;for(let t=0,i=U.length;t<i;t++)if(U[t]!==B[t])return!1;return!0}function ei(U,B){for(let t=0,i=B.length;t<i;t++)U[t]=B[t]}function jA(U,B){let t=Y0[B];t===void 0&&(t=new Int32Array(B),Y0[B]=t);for(let i=0;i!==B;++i)t[i]=U.allocateTextureUnit();return t}function KZ(U,B){let t=this.cache;t[0]!==B&&(U.uniform1f(this.addr,B),t[0]=B)}function SZ(U,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y)&&(U.uniform2f(this.addr,B.x,B.y),t[0]=B.x,t[1]=B.y);else{if(ii(t,B))return;U.uniform2fv(this.addr,B),ei(t,B)}}function bZ(U,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y||t[2]!==B.z)&&(U.uniform3f(this.addr,B.x,B.y,B.z),t[0]=B.x,t[1]=B.y,t[2]=B.z);else if(B.r!==void 0)(t[0]!==B.r||t[1]!==B.g||t[2]!==B.b)&&(U.uniform3f(this.addr,B.r,B.g,B.b),t[0]=B.r,t[1]=B.g,t[2]=B.b);else{if(ii(t,B))return;U.uniform3fv(this.addr,B),ei(t,B)}}function NZ(U,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y||t[2]!==B.z||t[3]!==B.w)&&(U.uniform4f(this.addr,B.x,B.y,B.z,B.w),t[0]=B.x,t[1]=B.y,t[2]=B.z,t[3]=B.w);else{if(ii(t,B))return;U.uniform4fv(this.addr,B),ei(t,B)}}function JZ(U,B){let t=this.cache,i=B.elements;if(i===void 0){if(ii(t,B))return;U.uniformMatrix2fv(this.addr,!1,B),ei(t,B)}else{if(ii(t,i))return;tp.set(i),U.uniformMatrix2fv(this.addr,!1,tp),ei(t,i)}}function GZ(U,B){let t=this.cache,i=B.elements;if(i===void 0){if(ii(t,B))return;U.uniformMatrix3fv(this.addr,!1,B),ei(t,B)}else{if(ii(t,i))return;Bp.set(i),U.uniformMatrix3fv(this.addr,!1,Bp),ei(t,i)}}function jZ(U,B){let t=this.cache,i=B.elements;if(i===void 0){if(ii(t,B))return;U.uniformMatrix4fv(this.addr,!1,B),ei(t,B)}else{if(ii(t,i))return;D0.set(i),U.uniformMatrix4fv(this.addr,!1,D0),ei(t,i)}}function zZ(U,B){let t=this.cache;t[0]!==B&&(U.uniform1i(this.addr,B),t[0]=B)}function _Z(U,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y)&&(U.uniform2i(this.addr,B.x,B.y),t[0]=B.x,t[1]=B.y);else{if(ii(t,B))return;U.uniform2iv(this.addr,B),ei(t,B)}}function XZ(U,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y||t[2]!==B.z)&&(U.uniform3i(this.addr,B.x,B.y,B.z),t[0]=B.x,t[1]=B.y,t[2]=B.z);else{if(ii(t,B))return;U.uniform3iv(this.addr,B),ei(t,B)}}function FZ(U,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y||t[2]!==B.z||t[3]!==B.w)&&(U.uniform4i(this.addr,B.x,B.y,B.z,B.w),t[0]=B.x,t[1]=B.y,t[2]=B.z,t[3]=B.w);else{if(ii(t,B))return;U.uniform4iv(this.addr,B),ei(t,B)}}function yZ(U,B){let t=this.cache;t[0]!==B&&(U.uniform1ui(this.addr,B),t[0]=B)}function OZ(U,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y)&&(U.uniform2ui(this.addr,B.x,B.y),t[0]=B.x,t[1]=B.y);else{if(ii(t,B))return;U.uniform2uiv(this.addr,B),ei(t,B)}}function WZ(U,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y||t[2]!==B.z)&&(U.uniform3ui(this.addr,B.x,B.y,B.z),t[0]=B.x,t[1]=B.y,t[2]=B.z);else{if(ii(t,B))return;U.uniform3uiv(this.addr,B),ei(t,B)}}function vZ(U,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y||t[2]!==B.z||t[3]!==B.w)&&(U.uniform4ui(this.addr,B.x,B.y,B.z,B.w),t[0]=B.x,t[1]=B.y,t[2]=B.z,t[3]=B.w);else{if(ii(t,B))return;U.uniform4uiv(this.addr,B),ei(t,B)}}function zA(U){return U.version===0&&(U.compareFunction=Go,U.needsUpdate=!0),U}function HZ(U,B,t){let i=this.cache,e=t.allocateTextureUnit();i[0]!==e&&(U.uniform1i(this.addr,e),i[0]=e);let s;this.type===U.SAMPLER_2D_SHADOW?s=zA(xp):s=kp,t.setTexture2D(B||s,e)}function EZ(U,B,t){let i=this.cache,e=t.allocateTextureUnit();i[0]!==e&&(U.uniform1i(this.addr,e),i[0]=e),t.setTexture3D(B||$p,e)}function TZ(U,B,t){let i=this.cache,e=t.allocateTextureUnit();i[0]!==e&&(U.uniform1i(this.addr,e),i[0]=e);let s;this.type===U.SAMPLER_CUBE_SHADOW?s=zA(Zp):s=Rp,t.setTextureCube(B||s,e)}function VZ(U,B,t){let i=this.cache,e=t.allocateTextureUnit();i[0]!==e&&(U.uniform1i(this.addr,e),i[0]=e),t.setTexture2DArray(B||Ip,e)}function LZ(U){switch(U){case 5126:return KZ;case 35664:return SZ;case 35665:return bZ;case 35666:return NZ;case 35674:return JZ;case 35675:return GZ;case 35676:return jZ;case 5124:case 35670:return zZ;case 35667:case 35671:return _Z;case 35668:case 35672:return XZ;case 35669:case 35673:return FZ;case 5125:return yZ;case 36294:return OZ;case 36295:return WZ;case 36296:return vZ;case 35678:case 36198:case 36298:case 36306:case 35682:return HZ;case 35679:case 36299:case 36307:return EZ;case 35680:case 36300:case 36308:case 36293:return TZ;case 36289:case 36303:case 36311:case 36292:return VZ}}function PZ(U,B){U.uniform1fv(this.addr,B)}function wZ(U,B){let t=Hs(B,this.size,2);U.uniform2fv(this.addr,t)}function QZ(U,B){let t=Hs(B,this.size,3);U.uniform3fv(this.addr,t)}function YZ(U,B){let t=Hs(B,this.size,4);U.uniform4fv(this.addr,t)}function DZ(U,B){let t=Hs(B,this.size,4);U.uniformMatrix2fv(this.addr,!1,t)}function BI(U,B){let t=Hs(B,this.size,9);U.uniformMatrix3fv(this.addr,!1,t)}function tI(U,B){let t=Hs(B,this.size,16);U.uniformMatrix4fv(this.addr,!1,t)}function iI(U,B){U.uniform1iv(this.addr,B)}function eI(U,B){U.uniform2iv(this.addr,B)}function UI(U,B){U.uniform3iv(this.addr,B)}function sI(U,B){U.uniform4iv(this.addr,B)}function nI(U,B){U.uniform1uiv(this.addr,B)}function rI(U,B){U.uniform2uiv(this.addr,B)}function aI(U,B){U.uniform3uiv(this.addr,B)}function AI(U,B){U.uniform4uiv(this.addr,B)}function dI(U,B,t){let i=this.cache,e=B.length,s=jA(t,e);ii(i,s)||(U.uniform1iv(this.addr,s),ei(i,s));let n;this.type===U.SAMPLER_2D_SHADOW?n=zA(xp):n=kp;for(let r=0;r!==e;++r)t.setTexture2D(B[r]||n,s[r])}function oI(U,B,t){let i=this.cache,e=B.length,s=jA(t,e);ii(i,s)||(U.uniform1iv(this.addr,s),ei(i,s));for(let n=0;n!==e;++n)t.setTexture3D(B[n]||$p,s[n])}function cI(U,B,t){let i=this.cache,e=B.length,s=jA(t,e);ii(i,s)||(U.uniform1iv(this.addr,s),ei(i,s));let n;this.type===U.SAMPLER_CUBE_SHADOW?n=zA(Zp):n=Rp;for(let r=0;r!==e;++r)t.setTextureCube(B[r]||n,s[r])}function hI(U,B,t){let i=this.cache,e=B.length,s=jA(t,e);ii(i,s)||(U.uniform1iv(this.addr,s),ei(i,s));for(let n=0;n!==e;++n)t.setTexture2DArray(B[n]||Ip,s[n])}function pI(U){switch(U){case 5126:return PZ;case 35664:return wZ;case 35665:return QZ;case 35666:return YZ;case 35674:return DZ;case 35675:return BI;case 35676:return tI;case 5124:case 35670:return iI;case 35667:case 35671:return eI;case 35668:case 35672:return UI;case 35669:case 35673:return sI;case 5125:return nI;case 36294:return rI;case 36295:return aI;case 36296:return AI;case 35678:case 36198:case 36298:case 36306:case 35682:return dI;case 35679:case 36299:case 36307:return oI;case 35680:case 36300:case 36308:case 36293:return cI;case 36289:case 36303:case 36311:case 36292:return hI}}var To=class{constructor(B,t,i){this.id=B,this.addr=i,this.cache=[],this.type=t.type,this.setValue=LZ(t.type)}},Vo=class{constructor(B,t,i){this.id=B,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pI(t.type)}},Lo=class{constructor(B){this.id=B,this.seq=[],this.map={}}setValue(B,t,i){let e=this.seq;for(let s=0,n=e.length;s!==n;++s){let r=e[s];r.setValue(B,t[r.id],i)}}},Ho=/(\w+)(\])?(\[|\.)?/g;function ip(U,B){U.seq.push(B),U.map[B.id]=B}function lI(U,B,t){let i=U.name,e=i.length;for(Ho.lastIndex=0;;){let s=Ho.exec(i),n=Ho.lastIndex,r=s[1],A=s[2]==="]",a=s[3];if(A&&(r=r|0),a===void 0||a==="["&&n+2===e){ip(t,a===void 0?new To(r,U,B):new Vo(r,U,B));break}else{let o=t.map[r];o===void 0&&(o=new Lo(r),ip(t,o)),t=o}}}var Ws=class{constructor(B,t){this.seq=[],this.map={};let i=B.getProgramParameter(t,B.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=B.getActiveUniform(t,n),A=B.getUniformLocation(t,r.name);lI(r,A,this)}let e=[],s=[];for(let n of this.seq)n.type===B.SAMPLER_2D_SHADOW||n.type===B.SAMPLER_CUBE_SHADOW||n.type===B.SAMPLER_2D_ARRAY_SHADOW?e.push(n):s.push(n);e.length>0&&(this.seq=e.concat(s))}setValue(B,t,i,e){let s=this.map[t];s!==void 0&&s.setValue(B,i,e)}setOptional(B,t,i){let e=t[i];e!==void 0&&this.setValue(B,i,e)}static upload(B,t,i,e){for(let s=0,n=t.length;s!==n;++s){let r=t[s],A=i[r.id];A.needsUpdate!==!1&&r.setValue(B,A.value,e)}}static seqWithValue(B,t){let i=[];for(let e=0,s=B.length;e!==s;++e){let n=B[e];n.id in t&&i.push(n)}return i}};function ep(U,B,t){let i=U.createShader(B);return U.shaderSource(i,t),U.compileShader(i),i}var mI=37297,uI=0;function kI(U,B){let t=U.split(`
`),i=[],e=Math.max(B-6,0),s=Math.min(B+6,t.length);for(let n=e;n<s;n++){let r=n+1;i.push(`${r===B?">":" "} ${r}: ${t[n]}`)}return i.join(`
`)}var Up=new nt;function xI(U){$t._getMatrix(Up,$t.workingColorSpace,U);let B=`mat3( ${Up.elements.map(t=>t.toFixed(4))} )`;switch($t.getTransfer(U)){case Zn:return[B,"LinearTransferOETF"];case bt:return[B,"sRGBTransferOETF"];default:return QB("WebGLProgram: Unsupported color space: ",U),[B,"LinearTransferOETF"]}}function sp(U,B,t){let i=U.getShaderParameter(B,U.COMPILE_STATUS),s=(U.getShaderInfoLog(B)||"").trim();if(i&&s==="")return"";let n=/ERROR: 0:(\d+)/.exec(s);if(n){let r=parseInt(n[1]);return t.toUpperCase()+`

`+s+`

`+kI(U.getShaderSource(B),r)}else return s}function ZI(U,B){let t=xI(B);return[`vec4 ${U}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var II={[ko]:"Linear",[xo]:"Reinhard",[Zo]:"Cineon",[Io]:"ACESFilmic",[Ro]:"AgX",[Mo]:"Neutral",[$o]:"Custom"};function $I(U,B){let t=II[B];return t===void 0?(QB("WebGLProgram: Unsupported toneMapping:",B),"vec3 "+U+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+U+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var JA=new F;function RI(){$t.getLuminanceCoefficients(JA);let U=JA.x.toFixed(4),B=JA.y.toFixed(4),t=JA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${U}, ${B}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MI(U){return[U.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",U.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function gI(U){let B=[];for(let t in U){let i=U[t];i!==!1&&B.push("#define "+t+" "+i)}return B.join(`
`)}function qI(U,B){let t={},i=U.getProgramParameter(B,U.ACTIVE_ATTRIBUTES);for(let e=0;e<i;e++){let s=U.getActiveAttrib(B,e),n=s.name,r=1;s.type===U.FLOAT_MAT2&&(r=2),s.type===U.FLOAT_MAT3&&(r=3),s.type===U.FLOAT_MAT4&&(r=4),t[n]={type:s.type,location:U.getAttribLocation(B,n),locationSize:r}}return t}function sr(U){return U!==""}function np(U,B){let t=B.numSpotLightShadows+B.numSpotLightMaps-B.numSpotLightShadowsWithMaps;return U.replace(/NUM_SUN_LIGHTS/g,B.numSunLights).replace(/NUM_DIR_LIGHTS/g,B.numDirLights).replace(/NUM_SPOT_LIGHTS/g,B.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,B.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,B.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,B.numPointLights).replace(/NUM_HEMI_LIGHTS/g,B.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,B.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,B.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,B.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,B.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,B.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,B.numLightProbeGrids)}function rp(U,B){return U.replace(/NUM_CLIPPING_PLANES/g,B.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,B.numClippingPlanes-B.numClipIntersection)}var fI=/^[ \t]*#include +<([\w\d./]+)>/gm;function Po(U){return U.replace(fI,CI)}function CI(U,B){let t=lt[B];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+B+">");return Po(t)}var KI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ap(U){return U.replace(KI,SI)}function SI(U,B,t,i){let e="";for(let s=parseInt(B);s<parseInt(t);s++)e+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return e}function Ap(U){let B=`precision ${U.precision} float;
	precision ${U.precision} int;
	precision ${U.precision} sampler2D;
	precision ${U.precision} samplerCube;
	precision ${U.precision} sampler3D;
	precision ${U.precision} sampler2DArray;
	precision ${U.precision} sampler2DShadow;
	precision ${U.precision} samplerCubeShadow;
	precision ${U.precision} sampler2DArrayShadow;
	precision ${U.precision} isampler2D;
	precision ${U.precision} isampler3D;
	precision ${U.precision} isamplerCube;
	precision ${U.precision} isampler2DArray;
	precision ${U.precision} usampler2D;
	precision ${U.precision} usampler3D;
	precision ${U.precision} usamplerCube;
	precision ${U.precision} usampler2DArray;
	`;return U.precision==="highp"?B+=`
#define HIGH_PRECISION`:U.precision==="mediump"?B+=`
#define MEDIUM_PRECISION`:U.precision==="lowp"&&(B+=`
#define LOW_PRECISION`),B}var bI={[EU]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function NI(U){return bI[U.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var JI={[ys]:"ENVMAP_MODE_REFRACTION"};function GI(U){return U.envMap===!1?"ENVMAP_MODE_REFLECTION":JI[U.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jI={[uo]:"ENVMAP_BLENDING_MULTIPLY",[$0]:"ENVMAP_BLENDING_MIX",[R0]:"ENVMAP_BLENDING_ADD"};function zI(U){return U.envMap===!1?"ENVMAP_BLENDING_NONE":jI[U.combine]||"ENVMAP_BLENDING_NONE"}function _I(U,B,t,i){let e=U.getContext(),s=t.defines,n=t.vertexShader,r=t.fragmentShader,A=NI(t),a=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=GI(t),o=zI(t),c=MI(t),p=gI(s),l=e.createProgram(),I,h,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(I=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(sr).join(`
`),I.length>0&&(I+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(sr).join(`
`),h.length>0&&(h+=`
`)):(I=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),h=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+d:"",t.envMap?"#define "+o:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ue?"#define TONE_MAPPING":"",t.toneMapping!==Ue?lt.tonemapping_pars_fragment:"",t.toneMapping!==Ue?$I("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,ZI("linearToOutputTexel",t.outputColorSpace),RI(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sr).join(`
`)),n=Po(n),n=np(n,t),n=rp(n,t),r=Po(r),r=np(r,t),r=rp(r,t),n=ap(n),r=ap(r),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,I=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,h=["#define varying in",t.glslVersion===zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let u=m+I+n,k=m+h+r,Z=ep(e,e.VERTEX_SHADER,u),R=ep(e,e.FRAGMENT_SHADER,k);e.attachShader(l,Z),e.attachShader(l,R),t.index0AttributeName!==void 0?e.bindAttribLocation(l,0,t.index0AttributeName):t.hasPositionAttribute===!0&&e.bindAttribLocation(l,0,"position"),e.linkProgram(l);function M(g){if(U.debug.checkShaderErrors){let f=e.getProgramInfoLog(l)||"",b=e.getShaderInfoLog(Z)||"",J=e.getShaderInfoLog(R)||"",S=f.trim(),v=b.trim(),j=J.trim(),X=!0,W=!0;if(e.getProgramParameter(l,e.LINK_STATUS)===!1)if(X=!1,typeof U.debug.onShaderError=="function")U.debug.onShaderError(e,l,Z,R);else{let z=sp(e,Z,"vertex"),O=sp(e,R,"fragment");tt("WebGLProgram: Shader Error "+e.getError()+" - VALIDATE_STATUS "+e.getProgramParameter(l,e.VALIDATE_STATUS)+`

Material Name: `+g.name+`
Material Type: `+g.type+`

Program Info Log: `+S+`
`+z+`
`+O)}else S!==""?QB("WebGLProgram: Program Info Log:",S):(v===""||j==="")&&(W=!1);W&&(g.diagnostics={runnable:X,programLog:S,vertexShader:{log:v,prefix:I},fragmentShader:{log:j,prefix:h}})}e.deleteShader(Z),e.deleteShader(R),x=new Ws(e,l),$=qI(e,l)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let $;this.getAttributes=function(){return $===void 0&&M(this),$};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=e.getProgramParameter(l,mI)),q},this.destroy=function(){i.releaseStatesOfProgram(this),e.deleteProgram(l),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uI++,this.cacheKey=B,this.usedTimes=1,this.program=l,this.vertexShader=Z,this.fragmentShader=R,this}var XI=0,wo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(B,t,i){let e=this._getShaderCacheForMaterial(B);return e.has(t)===!1&&(e.add(t),t.usedTimes++),e.has(i)===!1&&(e.add(i),i.usedTimes++),this}remove(B){let t=this.materialCache.get(B);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(B),this}getVertexShaderStage(B){return this._getShaderStage(B.vertexShader)}getFragmentShaderStage(B){return this._getShaderStage(B.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(B){let t=this.materialCache,i=t.get(B);return i===void 0&&(i=new Set,t.set(B,i)),i}_getShaderStage(B){let t=this.shaderCache,i=t.get(B);return i===void 0&&(i=new Qo(B),t.set(B,i)),i}},Qo=class{constructor(B){this.id=XI++,this.code=B,this.usedTimes=0}};function FI(U){return U===gU||U===ir||U===er}function yI(U,B,t,i,e,s){let n=new Ks,r=new wo,A=new Set,a=[],d=new Map,o=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return A.add(x),x===0?"uv":`uv${x}`}function l(x,$,q,g,f,b){let J=g.fog,S=f.geometry,v=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?g.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=B.get(x.envMap||v,j),W=c[x.type],z=i.precision;x.precision!==null&&(z=i.getMaxPrecision(x.precision),z!==x.precision&&QB("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let O=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,H=O!==void 0?O.length:0,Y=0;S.morphAttributes.position!==void 0&&(Y=1),S.morphAttributes.normal!==void 0&&(Y=2),S.morphAttributes.color!==void 0&&(Y=3);let aB,T,V,iB;if(W){let SB=Ge[W];aB=SB.vertexShader,T=SB.fragmentShader}else{aB=x.vertexShader,T=x.fragmentShader;let SB=r.getVertexShaderStage(x),gt=r.getFragmentShaderStage(x);r.update(x,SB,gt),V=SB.id,iB=gt.id}let dB=U.getRenderTarget(),AB=U.state.buffers.depth.getReversed(),kB=f.isInstancedMesh===!0,wB=f.isBatchedMesh===!0,cB=!!x.map,jB=!!x.matcap,XB=!!X,BB=XB&&X.isPMREMTexture===!0,oB=!!x.aoMap,rB=!!x.lightMap,JB=!!x.bumpMap&&x.wireframe===!1,CB=!!x.normalMap,et=!!x.displacementMap,vB=!!x.emissiveMap,ot=!!x.metalnessMap,ht=!!x.roughnessMap,xt=x.anisotropy>0,E=x.clearcoat>0,vt=x.diffuseRoughness>0,rt=x.dispersion>0,Ct=x.retroreflectivity>0,qB=x.iridescence>0,yt=x.sheen>0,LB=x.transmission>0,PB=xt&&!!x.anisotropyMap,N=E&&!!x.clearcoatMap,C=E&&!!x.clearcoatNormalMap,Q=E&&!!x.clearcoatRoughnessMap,hB=vt&&!!x.diffuseRoughnessMap,nB=qB&&!!x.iridescenceMap,$B=qB&&!!x.iridescenceThicknessMap,fB=yt&&!!x.sheenColorMap,tB=yt&&!!x.sheenRoughnessMap,UB=!!x.specularMap,xB=!!x.specularColorMap,_=!!x.specularIntensityMap,eB=LB&&!!x.transmissionMap,D=LB&&!!x.thicknessMap,RB=!!x.gradientMap,uB=!!x.alphaMap,MB=x.alphaTest>0,FB=!!x.alphaHash,dt=!!x.extensions,mB=Ue;x.toneMapped&&(dB===null||dB.isXRRenderTarget===!0)&&(mB=U.toneMapping);let TB=BB?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,st={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:aB,fragmentShader:T,defines:x.defines,customVertexShaderID:V,customFragmentShaderID:iB,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:wB,batchingColor:wB&&f._colorsTexture!==null,instancing:kB,instancingColor:kB&&f.instanceColor!==null,instancingMorph:kB&&f.morphTexture!==null,outputColorSpace:dB===null?U.outputColorSpace:dB.isXRRenderTarget===!0?dB.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:cB,matcap:jB,envMap:XB,envMapMode:XB&&X.mapping,envMapPMREM:BB,envMapMaxLod:BB?TB.length-1:null,envMapSize:BB?TB[0].width:null,aoMap:oB,lightMap:rB,bumpMap:JB,normalMap:CB,displacementMap:et,emissiveMap:vB,normalMapObjectSpace:CB&&x.normalMapType===f0,normalMapTangentSpace:CB&&x.normalMapType===bA,packedNormalMap:CB&&x.normalMapType===bA&&FI(x.normalMap.format),metalnessMap:ot,roughnessMap:ht,anisotropy:xt,anisotropyMap:PB,clearcoat:E,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:Q,diffuseRoughness:vt,diffuseRoughnessMap:hB,dispersion:rt,retroreflection:Ct,iridescence:qB,iridescenceMap:nB,iridescenceThicknessMap:$B,sheen:yt,sheenColorMap:fB,sheenRoughnessMap:tB,specularMap:UB,specularColorMap:xB,specularIntensityMap:_,transmission:LB,transmissionMap:eB,thicknessMap:D,gradientMap:RB,opaque:x.transparent===!1&&x.blending===Fs&&x.alphaToCoverage===!1,alphaMap:uB,alphaTest:MB,alphaHash:FB,combine:x.combine,mapUv:cB&&p(x.map.channel),aoMapUv:oB&&p(x.aoMap.channel),lightMapUv:rB&&p(x.lightMap.channel),bumpMapUv:JB&&p(x.bumpMap.channel),normalMapUv:CB&&p(x.normalMap.channel),displacementMapUv:et&&p(x.displacementMap.channel),emissiveMapUv:vB&&p(x.emissiveMap.channel),metalnessMapUv:ot&&p(x.metalnessMap.channel),roughnessMapUv:ht&&p(x.roughnessMap.channel),anisotropyMapUv:PB&&p(x.anisotropyMap.channel),clearcoatMapUv:N&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:hB&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:nB&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:$B&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:fB&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:tB&&p(x.sheenRoughnessMap.channel),specularMapUv:UB&&p(x.specularMap.channel),specularColorMapUv:xB&&p(x.specularColorMap.channel),specularIntensityMapUv:_&&p(x.specularIntensityMap.channel),transmissionMapUv:eB&&p(x.transmissionMap.channel),thicknessMapUv:D&&p(x.thicknessMap.channel),alphaMapUv:uB&&p(x.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(CB||xt),vertexNormals:!!S.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:f.isPoints===!0&&!!S.attributes.uv&&(cB||uB),fog:!!J,useFog:x.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||S.attributes.normal===void 0&&CB===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:o,reversedDepthBuffer:AB,skinning:f.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Y,numSunLights:$.sun.length,numDirLights:$.directional.length,numPointLights:$.point.length,numSpotLights:$.spot.length,numSpotLightMaps:$.spotLightMap.length,numRectAreaLights:$.rectArea.length,numHemiLights:$.hemi.length,numSunLightShadows:$.sunShadowMap.length,numDirLightShadows:$.directionalShadowMap.length,numPointLightShadows:$.pointShadowMap.length,numSpotLightShadows:$.spotShadowMap.length,numSpotLightShadowsWithMaps:$.numSpotLightShadowsWithMaps,numLightProbes:$.numLightProbes,numLightProbeGrids:b.filter(SB=>SB.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:U.shadowMap.enabled&&q.length>0,shadowMapType:U.shadowMap.type,toneMapping:mB,decodeVideoTexture:cB&&x.map.isVideoTexture===!0&&$t.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:vB&&x.emissiveMap.isVideoTexture===!0&&$t.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Rt,flipSided:x.side===Lt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:dt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&x.extensions.multiDraw===!0||wB)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return st.vertexUv1s=A.has(1),st.vertexUv2s=A.has(2),st.vertexUv3s=A.has(3),A.clear(),st}function I(x){let $=[];if(x.shaderID?$.push(x.shaderID):($.push(x.customVertexShaderID),$.push(x.customFragmentShaderID)),x.defines!==void 0)for(let q in x.defines)$.push(q),$.push(x.defines[q]);return x.isRawShaderMaterial===!1&&(h($,x),m($,x),$.push(U.outputColorSpace)),$.push(x.customProgramCacheKey),$.join()}function h(x,$){x.push($.precision),x.push($.outputColorSpace),x.push($.envMapMode),x.push($.envMapPMREM),x.push($.envMapMaxLod),x.push($.envMapSize),x.push($.mapUv),x.push($.alphaMapUv),x.push($.lightMapUv),x.push($.aoMapUv),x.push($.bumpMapUv),x.push($.normalMapUv),x.push($.displacementMapUv),x.push($.emissiveMapUv),x.push($.metalnessMapUv),x.push($.roughnessMapUv),x.push($.anisotropyMapUv),x.push($.clearcoatMapUv),x.push($.clearcoatNormalMapUv),x.push($.clearcoatRoughnessMapUv),x.push($.diffuseRoughnessMapUv),x.push($.iridescenceMapUv),x.push($.iridescenceThicknessMapUv),x.push($.sheenColorMapUv),x.push($.sheenRoughnessMapUv),x.push($.specularMapUv),x.push($.specularColorMapUv),x.push($.specularIntensityMapUv),x.push($.transmissionMapUv),x.push($.thicknessMapUv),x.push($.combine),x.push($.fogExp2),x.push($.sizeAttenuation),x.push($.morphTargetsCount),x.push($.numSunLights),x.push($.numDirLights),x.push($.numPointLights),x.push($.numSpotLights),x.push($.numSpotLightMaps),x.push($.numHemiLights),x.push($.numRectAreaLights),x.push($.numSunLightShadows),x.push($.numDirLightShadows),x.push($.numPointLightShadows),x.push($.numSpotLightShadows),x.push($.numSpotLightShadowsWithMaps),x.push($.numLightProbes),x.push($.numLightProbeGrids),x.push($.shadowMapType),x.push($.toneMapping),x.push($.numClippingPlanes),x.push($.numClipIntersection),x.push($.depthPacking)}function m(x,$){n.disableAll(),$.instancing&&n.enable(0),$.instancingColor&&n.enable(1),$.instancingMorph&&n.enable(2),$.matcap&&n.enable(3),$.envMap&&n.enable(4),$.normalMapObjectSpace&&n.enable(5),$.normalMapTangentSpace&&n.enable(6),$.clearcoat&&n.enable(7),$.iridescence&&n.enable(8),$.alphaTest&&n.enable(9),$.vertexColors&&n.enable(10),$.vertexAlphas&&n.enable(11),$.vertexUv1s&&n.enable(12),$.vertexUv2s&&n.enable(13),$.vertexUv3s&&n.enable(14),$.vertexTangents&&n.enable(15),$.anisotropy&&n.enable(16),$.alphaHash&&n.enable(17),$.batching&&n.enable(18),$.dispersion&&n.enable(19),$.retroreflection&&n.enable(24),$.diffuseRoughness&&n.enable(25),$.batchingColor&&n.enable(20),$.gradientMap&&n.enable(21),$.packedNormalMap&&n.enable(22),$.vertexNormals&&n.enable(23),x.push(n.mask),n.disableAll(),$.fog&&n.enable(0),$.useFog&&n.enable(1),$.flatShading&&n.enable(2),$.logarithmicDepthBuffer&&n.enable(3),$.reversedDepthBuffer&&n.enable(4),$.skinning&&n.enable(5),$.morphTargets&&n.enable(6),$.morphNormals&&n.enable(7),$.morphColors&&n.enable(8),$.premultipliedAlpha&&n.enable(9),$.shadowMapEnabled&&n.enable(10),$.doubleSided&&n.enable(11),$.flipSided&&n.enable(12),$.useDepthPacking&&n.enable(13),$.dithering&&n.enable(14),$.transmission&&n.enable(15),$.sheen&&n.enable(16),$.opaque&&n.enable(17),$.pointsUvs&&n.enable(18),$.decodeVideoTexture&&n.enable(19),$.decodeVideoTextureEmissive&&n.enable(20),$.alphaToCoverage&&n.enable(21),$.numLightProbeGrids>0&&n.enable(22),$.hasPositionAttribute&&n.enable(23),x.push(n.mask)}function u(x){let $=c[x.type],q;if($){let g=Ge[$];q=H0.clone(g.uniforms)}else q=x.uniforms;return q}function k(x,$){let q=d.get($);return q!==void 0?++q.usedTimes:(q=new _I(U,$,x,e),a.push(q),d.set($,q)),q}function Z(x){if(--x.usedTimes===0){let $=a.indexOf(x);a[$]=a[a.length-1],a.pop(),d.delete(x.cacheKey),x.destroy()}}function R(x){r.remove(x)}function M(){r.dispose()}return{getParameters:l,getProgramCacheKey:I,getUniforms:u,acquireProgram:k,releaseProgram:Z,releaseShaderCache:R,programs:a,dispose:M}}function OI(){let U=new WeakMap;function B(n){return U.has(n)}function t(n){let r=U.get(n);return r===void 0&&(r={},U.set(n,r)),r}function i(n){U.delete(n)}function e(n,r,A){U.get(n)[r]=A}function s(){U=new WeakMap}return{has:B,get:t,remove:i,update:e,dispose:s}}function WI(U,B){return U.groupOrder!==B.groupOrder?U.groupOrder-B.groupOrder:U.renderOrder!==B.renderOrder?U.renderOrder-B.renderOrder:U.material.id!==B.material.id?U.material.id-B.material.id:U.materialVariant!==B.materialVariant?U.materialVariant-B.materialVariant:U.z!==B.z?U.z-B.z:U.id-B.id}function dp(U,B){return U.groupOrder!==B.groupOrder?U.groupOrder-B.groupOrder:U.renderOrder!==B.renderOrder?U.renderOrder-B.renderOrder:U.z!==B.z?B.z-U.z:U.id-B.id}function op(){let U=[],B=0,t=[],i=[],e=[];function s(){B=0,t.length=0,i.length=0,e.length=0}function n(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function r(c,p,l,I,h,m){let u=U[B];return u===void 0?(u={id:c.id,object:c,geometry:p,material:l,materialVariant:n(c),groupOrder:I,renderOrder:c.renderOrder,z:h,group:m},U[B]=u):(u.id=c.id,u.object=c,u.geometry=p,u.material=l,u.materialVariant=n(c),u.groupOrder=I,u.renderOrder=c.renderOrder,u.z=h,u.group=m),B++,u}function A(c,p,l,I,h,m,u){u.reversedDepth===!0&&(h=-h);let k=r(c,p,l,I,h,m);l.transmission>0?i.push(k):l.transparent===!0?e.push(k):t.push(k)}function a(c,p,l,I,h,m){let u=r(c,p,l,I,h,m);l.transmission>0?i.unshift(u):l.transparent===!0?e.unshift(u):t.unshift(u)}function d(c,p){t.length>1&&t.sort(c||WI),i.length>1&&i.sort(p||dp),e.length>1&&e.sort(p||dp)}function o(){for(let c=B,p=U.length;c<p;c++){let l=U[c];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:e,init:s,push:A,unshift:a,finish:o,sort:d}}function vI(){let U=new WeakMap;function B(i,e){let s=U.get(i),n;return s===void 0?(n=new op,U.set(i,[n])):e>=s.length?(n=new op,s.push(n)):n=s[e],n}function t(){U=new WeakMap}return{get:B,dispose:t}}function HI(){let U={};return{get:function(B){if(U[B.id]!==void 0)return U[B.id];let t;switch(B.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new VB};break;case"SpotLight":t={position:new F,direction:new F,color:new VB,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new VB,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new VB,groundColor:new VB};break;case"RectAreaLight":t={color:new VB,position:new F,halfWidth:new F,halfHeight:new F};break}return U[B.id]=t,t}}}function EI(){let U={};return{get:function(B){if(U[B.id]!==void 0)return U[B.id];let t;switch(B.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pB};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pB};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pB,shadowCameraNear:1,shadowCameraFar:1e3};break}return U[B.id]=t,t}}}var TI=0;function VI(U,B){return(B.castShadow?2:0)-(U.castShadow?2:0)+(B.map?1:0)-(U.map?1:0)}function LI(U){let B=new HI,t=EI(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)i.probe.push(new F);let e=new F,s=new Ut,n=new Ut;function r(a){let d=0,o=0,c=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,l=0,I=0,h=0,m=0,u=0,k=0,Z=0,R=0,M=0,x=0,$=0,q=0,g=0;a.sort(VI);for(let b=0,J=a.length;b<J;b++){let S=a[b],v=S.color,j=S.intensity,X=S.distance,W=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===gU?W=S.shadow.map.texture:W=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)d+=v.r*j,o+=v.g*j,c+=v.b*j;else if(S.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(S.sh.coefficients[z],j);g++}else if(S.isSunLight){let z=B.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let O=S.shadow,H=t.get(S);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[l]=H,i.sunShadowMap[l]=W;let Y=O.getViewportCount();for(let aB=0;aB<Y;aB++)i.sunShadowMatrix[I+aB]=O.getMatrix(aB),i.sunShadowCascade[I+aB]=O._cascadeData[aB];I+=Y,l++}i.sun[p]=z,p++}else if(S.isDirectionalLight){let z=B.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let O=S.shadow,H=t.get(S);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.directionalShadow[h]=H,i.directionalShadowMap[h]=W,i.directionalShadowMatrix[h]=S.shadow.matrix,R++}i.directional[h]=z,h++}else if(S.isSpotLight){let z=B.get(S);z.position.setFromMatrixPosition(S.matrixWorld),z.color.copy(v).multiplyScalar(j),z.distance=X,z.coneCos=Math.cos(S.angle),z.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),z.decay=S.decay,i.spot[u]=z;let O=S.shadow;if(S.map&&(i.spotLightMap[$]=S.map,$++,O.updateMatrices(S),S.castShadow&&q++),i.spotLightMatrix[u]=O.matrix,S.castShadow){let H=t.get(S);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.spotShadow[u]=H,i.spotShadowMap[u]=W,x++}u++}else if(S.isRectAreaLight){let z=B.get(S);z.color.copy(v).multiplyScalar(j),z.halfWidth.set(S.width*.5,0,0),z.halfHeight.set(0,S.height*.5,0),i.rectArea[k]=z,k++}else if(S.isPointLight){let z=B.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity),z.distance=S.distance,z.decay=S.decay,S.castShadow){let O=S.shadow,H=t.get(S);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,H.shadowCameraNear=O.camera.near,H.shadowCameraFar=O.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=S.shadow.matrix,M++}i.point[m]=z,m++}else if(S.isHemisphereLight){let z=B.get(S);z.skyColor.copy(S.color).multiplyScalar(j),z.groundColor.copy(S.groundColor).multiplyScalar(j),i.hemi[Z]=z,Z++}}k>0&&(U.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=GB.LTC_FLOAT_1,i.rectAreaLTC2=GB.LTC_FLOAT_2):(i.rectAreaLTC1=GB.LTC_HALF_1,i.rectAreaLTC2=GB.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=o,i.ambient[2]=c;let f=i.hash;(f.sunLength!==p||f.directionalLength!==h||f.pointLength!==m||f.spotLength!==u||f.rectAreaLength!==k||f.hemiLength!==Z||f.numSunShadows!==l||f.numDirectionalShadows!==R||f.numPointShadows!==M||f.numSpotShadows!==x||f.numSpotMaps!==$||f.numLightProbes!==g)&&(i.sun.length=p,i.directional.length=h,i.spot.length=u,i.rectArea.length=k,i.point.length=m,i.hemi.length=Z,i.sunShadow.length=l,i.sunShadowMap.length=l,i.sunShadowMatrix.length=I,i.sunShadowCascade.length=I,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+$-q,i.spotLightMap.length=$,i.numSpotLightShadowsWithMaps=q,i.numLightProbes=g,f.sunLength=p,f.directionalLength=h,f.pointLength=m,f.spotLength=u,f.rectAreaLength=k,f.hemiLength=Z,f.numSunShadows=l,f.numDirectionalShadows=R,f.numPointShadows=M,f.numSpotShadows=x,f.numSpotMaps=$,f.numLightProbes=g,i.version=TI++)}function A(a,d){let o=0,c=0,p=0,l=0,I=0,h=0,m=d.matrixWorldInverse;for(let u=0,k=a.length;u<k;u++){let Z=a[u];if(Z.isSunLight){let R=i.sun[o];R.direction.setFromMatrixPosition(Z.matrixWorld),R.direction.transformDirection(m),o++}else if(Z.isDirectionalLight){let R=i.directional[c];R.direction.setFromMatrixPosition(Z.matrixWorld),e.setFromMatrixPosition(Z.target.matrixWorld),R.direction.sub(e),R.direction.transformDirection(m),c++}else if(Z.isSpotLight){let R=i.spot[l];R.position.setFromMatrixPosition(Z.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(Z.matrixWorld),e.setFromMatrixPosition(Z.target.matrixWorld),R.direction.sub(e),R.direction.transformDirection(m),l++}else if(Z.isRectAreaLight){let R=i.rectArea[I];R.position.setFromMatrixPosition(Z.matrixWorld),R.position.applyMatrix4(m),n.identity(),s.copy(Z.matrixWorld),s.premultiply(m),n.extractRotation(s),R.halfWidth.set(Z.width*.5,0,0),R.halfHeight.set(0,Z.height*.5,0),R.halfWidth.applyMatrix4(n),R.halfHeight.applyMatrix4(n),I++}else if(Z.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(Z.matrixWorld),R.position.applyMatrix4(m),p++}else if(Z.isHemisphereLight){let R=i.hemi[h];R.direction.setFromMatrixPosition(Z.matrixWorld),R.direction.transformDirection(m),h++}}}return{setup:r,setupView:A,state:i}}function cp(U){let B=new LI(U),t=[],i=[],e=[];function s(o){d.camera=o,t.length=0,i.length=0,e.length=0}function n(o){o.isLightProbeGrid?e.push(o):t.push(o)}function r(o){i.push(o)}function A(){B.setup(t),e.sort((o,c)=>o.priority-c.priority||o.id-c.id)}function a(o){B.setupView(t,o)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:e,camera:null,lights:B,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:A,setupLightsView:a,pushLight:n,pushShadow:r}}function PI(U){let B=new WeakMap;function t(e,s=0){let n=B.get(e),r;return n===void 0?(r=new cp(U),B.set(e,[r])):s>=n.length?(r=new cp(U),n.push(r)):r=n[s],r}function i(){B=new WeakMap}return{get:t,dispose:i}}var wI=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QI=`uniform sampler2D shadow_pass;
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
}`,YI=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],DI=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],hp=new Ut,Ur=new F,Eo=new F;function B1(U,B,t){let i=new kU,e=new pB,s=new pB,n=new ft,r=new Ca,A=new Ka,a={},d=t.maxTextureSize,o={[MU]:Lt,[Lt]:MU,[Rt]:Rt},c=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pB},radius:{value:4}},vertexShader:wI,fragmentShader:QI}),p=c.clone();p.defines.HORIZONTAL_PASS=1;let l=new pt;l.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new NB(l,c),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=EU;let m=this.type;this.render=function(M,x,$){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||M.length===0)return;this.type===s0&&(QB("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=EU);let q=U.getRenderTarget(),g=U.getActiveCubeFace(),f=U.getActiveMipmapLevel(),b=U.state;b.setBlending(TU),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let J=m!==this.type;J&&x.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(v=>v.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,v=M.length;S<v;S++){let j=M[S],X=j.shadow;if(X===void 0){QB("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;e.copy(X.mapSize);let W=X.getFrameExtents();e.multiply(W),s.copy(X.mapSize),(e.x>d||e.y>d)&&(e.x>d&&(s.x=Math.floor(d/W.x),e.x=s.x*W.x,X.mapSize.x=s.x),e.y>d&&(s.y=Math.floor(d/W.y),e.y=s.y*W.y,X.mapSize.y=s.y));let z=U.state.buffers.depth.getReversed();if(X.camera._reversedDepth=z,X.map===null||J===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Xs){if(j.isPointLight){QB("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Yt(e.x,e.y,{format:gU,type:Ii,minFilter:li,magFilter:li,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new xe(e.x,e.y,Qi),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=Le,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ai,X.map.depthTexture.magFilter=Ai}else j.isPointLight?(X.map=new nr(e.x),X.map.depthTexture=new Kn(e.x,wi)):(X.map=new Yt(e.x,e.y),X.map.depthTexture=new xe(e.x,e.y,wi)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=Le,this.type===EU?(X.map.depthTexture.compareFunction=z?Jo:No,X.map.depthTexture.minFilter=li,X.map.depthTexture.magFilter=li):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ai,X.map.depthTexture.magFilter=Ai);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==e.x||X.map.height!==e.y)&&X.map.setSize(e.x,e.y);let O=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,$);let H=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:$.layers;for(let Y=0;Y<O;Y++){let aB=X.getCamera(Y);if(j.isPointLight){let T=X.camera,V=X.matrix,iB=j.distance||T.far;iB!==T.far&&(T.far=iB,T.updateProjectionMatrix()),Ur.setFromMatrixPosition(j.matrixWorld),T.position.copy(Ur),Eo.copy(T.position),Eo.add(YI[Y]),T.up.copy(DI[Y]),T.lookAt(Eo),T.updateMatrixWorld(),V.makeTranslation(-Ur.x,-Ur.y,-Ur.z),hp.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),X._frustum.setFromProjectionMatrix(hp,T.coordinateSystem,T.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)U.setRenderTarget(X.map,Y),U.clear();else{Y===0&&(U.setRenderTarget(X.map),U.clear());let T=X.getViewport(Y);n.set(s.x*T.x,s.y*T.y,s.x*T.z,s.y*T.w),b.viewport(n)}i=X.getFrustum(Y),Z(x,$,aB,j,H,this.type)}X.isPointLightShadow!==!0&&this.type===Xs&&u(X,$),X.needsUpdate=!1}m=this.type,h.needsUpdate=!1,U.setRenderTarget(q,g,f)};function u(M,x){let $=B.update(I);c.defines.VSM_SAMPLES!==M.blurSamples&&(c.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Yt(e.x,e.y,{format:gU,type:Ii}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),c.uniforms.shadow_pass.value=M.map.depthTexture,c.uniforms.resolution.value.set(M.map.width,M.map.height),c.uniforms.radius.value=M.radius,U.setRenderTarget(M.mapPass),U.clear(),U.renderBufferDirect(x,null,$,c,I,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,U.setRenderTarget(M.map),U.clear(),U.renderBufferDirect(x,null,$,p,I,null)}function k(M,x,$,q){let g=null,f=$.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(f!==void 0)g=f;else if(g=$.isPointLight===!0?A:r,U.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let b=g.uuid,J=x.uuid,S=a[b];S===void 0&&(S={},a[b]=S);let v=S[J];v===void 0&&(v=g.clone(),S[J]=v,x.addEventListener("dispose",R)),g=v}if(g.visible=x.visible,g.wireframe=x.wireframe,q===Xs?g.side=x.shadowSide!==null?x.shadowSide:x.side:g.side=x.shadowSide!==null?x.shadowSide:o[x.side],g.alphaMap=x.alphaMap,g.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,g.map=x.map,g.clipShadows=x.clipShadows,g.clippingPlanes=x.clippingPlanes,g.clipIntersection=x.clipIntersection,g.displacementMap=x.displacementMap,g.displacementScale=x.displacementScale,g.displacementBias=x.displacementBias,g.wireframeLinewidth=x.wireframeLinewidth,g.linewidth=x.linewidth,$.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let b=U.properties.get(g);b.light=$}return g}function Z(M,x,$,q,g,f){if(M.visible===!1)return;if(M.layers.test(g)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&f===Xs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld);let S=B.update(M),v=M.material;if(Array.isArray(v)){let j=S.groups;for(let X=0,W=j.length;X<W;X++){let z=j[X],O=v[z.materialIndex];if(O&&O.visible){let H=k(M,O,q,f);M.onBeforeShadow(U,M,x,$,S,H,z),U.renderBufferDirect($,null,S,H,M,z),M.onAfterShadow(U,M,x,$,S,H,z)}}}else if(v.visible){let j=k(M,v,q,f);M.onBeforeShadow(U,M,x,$,S,j,null),U.renderBufferDirect($,null,S,j,M,null),M.onAfterShadow(U,M,x,$,S,j,null)}}let J=M.children;for(let S=0,v=J.length;S<v;S++)Z(J[S],x,$,q,g,f)}function R(M){M.target.removeEventListener("dispose",R);for(let $ in a){let q=a[$],g=M.target.uuid;g in q&&(q[g].dispose(),delete q[g])}}}function t1(U,B){function t(){let _=!1,eB=new ft,D=null,RB=new ft(0,0,0,0);return{setMask:function(uB){D!==uB&&!_&&(U.colorMask(uB,uB,uB,uB),D=uB)},setLocked:function(uB){_=uB},setClear:function(uB,MB,FB,dt,mB){mB===!0&&(uB*=dt,MB*=dt,FB*=dt),eB.set(uB,MB,FB,dt),RB.equals(eB)===!1&&(U.clearColor(uB,MB,FB,dt),RB.copy(eB))},reset:function(){_=!1,D=null,RB.set(-1,0,0,0)}}}function i(){let _=!1,eB=!1,D=null,RB=null,uB=null;return{setReversed:function(MB){if(eB!==MB){let FB=B.get("EXT_clip_control");MB?FB.clipControlEXT(FB.LOWER_LEFT_EXT,FB.ZERO_TO_ONE_EXT):FB.clipControlEXT(FB.LOWER_LEFT_EXT,FB.NEGATIVE_ONE_TO_ONE_EXT),eB=MB;let dt=uB;uB=null,this.setClear(dt)}},getReversed:function(){return eB},setTest:function(MB){MB?AB(U.DEPTH_TEST):kB(U.DEPTH_TEST)},setMask:function(MB){D!==MB&&!_&&(U.depthMask(MB),D=MB)},setFunc:function(MB){if(eB&&(MB=_0[MB]),RB!==MB){switch(MB){case ra:U.depthFunc(U.NEVER);break;case aa:U.depthFunc(U.ALWAYS);break;case Aa:U.depthFunc(U.LESS);break;case Rs:U.depthFunc(U.LEQUAL);break;case da:U.depthFunc(U.EQUAL);break;case oa:U.depthFunc(U.GEQUAL);break;case ca:U.depthFunc(U.GREATER);break;case ha:U.depthFunc(U.NOTEQUAL);break;default:U.depthFunc(U.LEQUAL)}RB=MB}},setLocked:function(MB){_=MB},setClear:function(MB){uB!==MB&&(uB=MB,eB&&(MB=1-MB),U.clearDepth(MB))},reset:function(){_=!1,D=null,RB=null,uB=null,eB=!1}}}function e(){let _=!1,eB=null,D=null,RB=null,uB=null,MB=null,FB=null,dt=null,mB=null;return{setTest:function(TB){_||(TB?AB(U.STENCIL_TEST):kB(U.STENCIL_TEST))},setMask:function(TB){eB!==TB&&!_&&(U.stencilMask(TB),eB=TB)},setFunc:function(TB,st,SB){(D!==TB||RB!==st||uB!==SB)&&(U.stencilFunc(TB,st,SB),D=TB,RB=st,uB=SB)},setOp:function(TB,st,SB){(MB!==TB||FB!==st||dt!==SB)&&(U.stencilOp(TB,st,SB),MB=TB,FB=st,dt=SB)},setLocked:function(TB){_=TB},setClear:function(TB){mB!==TB&&(U.clearStencil(TB),mB=TB)},reset:function(){_=!1,eB=null,D=null,RB=null,uB=null,MB=null,FB=null,dt=null,mB=null}}}let s=new t,n=new i,r=new e,A={},a=new WeakMap,d={},o={},c={},p=new WeakMap,l=[],I=null,h=!1,m=null,u=null,k=null,Z=null,R=null,M=null,x=null,$=new VB(0,0,0),q=0,g=!1,f=null,b=null,J=null,S=null,v=null,j=U.getParameter(U.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,W=0,z=U.getParameter(U.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),X=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),X=W>=2);let O=null,H={},Y=U.getParameter(U.SCISSOR_BOX),aB=U.getParameter(U.VIEWPORT),T=new ft().fromArray(Y),V=new ft().fromArray(aB);function iB(_,eB,D,RB){let uB=new Uint8Array(4),MB=U.createTexture();U.bindTexture(_,MB),U.texParameteri(_,U.TEXTURE_MIN_FILTER,U.NEAREST),U.texParameteri(_,U.TEXTURE_MAG_FILTER,U.NEAREST);for(let FB=0;FB<D;FB++)_===U.TEXTURE_3D||_===U.TEXTURE_2D_ARRAY?U.texImage3D(eB,0,U.RGBA,1,1,RB,0,U.RGBA,U.UNSIGNED_BYTE,uB):U.texImage2D(eB+FB,0,U.RGBA,1,1,0,U.RGBA,U.UNSIGNED_BYTE,uB);return MB}let dB={};dB[U.TEXTURE_2D]=iB(U.TEXTURE_2D,U.TEXTURE_2D,1),dB[U.TEXTURE_CUBE_MAP]=iB(U.TEXTURE_CUBE_MAP,U.TEXTURE_CUBE_MAP_POSITIVE_X,6),dB[U.TEXTURE_2D_ARRAY]=iB(U.TEXTURE_2D_ARRAY,U.TEXTURE_2D_ARRAY,1,1),dB[U.TEXTURE_3D]=iB(U.TEXTURE_3D,U.TEXTURE_3D,1,1),s.setClear(0,0,0,1),n.setClear(1),r.setClear(0),AB(U.DEPTH_TEST),n.setFunc(Rs),JB(!1),CB(co),AB(U.CULL_FACE),oB(TU);function AB(_){d[_]!==!0&&(U.enable(_),d[_]=!0)}function kB(_){d[_]!==!1&&(U.disable(_),d[_]=!1)}function wB(_,eB){return c[_]!==eB?(U.bindFramebuffer(_,eB),c[_]=eB,_===U.DRAW_FRAMEBUFFER&&(c[U.FRAMEBUFFER]=eB),_===U.FRAMEBUFFER&&(c[U.DRAW_FRAMEBUFFER]=eB),!0):!1}function cB(_,eB){let D=l,RB=!1;if(_){D=p.get(eB),D===void 0&&(D=[],p.set(eB,D));let uB=_.textures;if(D.length!==uB.length||D[0]!==U.COLOR_ATTACHMENT0){for(let MB=0,FB=uB.length;MB<FB;MB++)D[MB]=U.COLOR_ATTACHMENT0+MB;D.length=uB.length,RB=!0}}else D[0]!==U.BACK&&(D[0]=U.BACK,RB=!0);RB&&U.drawBuffers(D)}function jB(_){return I!==_?(U.useProgram(_),I=_,!0):!1}let XB={[VU]:U.FUNC_ADD,[n0]:U.FUNC_SUBTRACT,[r0]:U.FUNC_REVERSE_SUBTRACT};XB[a0]=U.MIN,XB[A0]=U.MAX;let BB={[d0]:U.ZERO,[Ha]:U.ONE,[o0]:U.SRC_COLOR,[mo]:U.SRC_ALPHA,[u0]:U.SRC_ALPHA_SATURATE,[l0]:U.DST_COLOR,[h0]:U.DST_ALPHA,[c0]:U.ONE_MINUS_SRC_COLOR,[wn]:U.ONE_MINUS_SRC_ALPHA,[m0]:U.ONE_MINUS_DST_COLOR,[p0]:U.ONE_MINUS_DST_ALPHA,[k0]:U.CONSTANT_COLOR,[x0]:U.ONE_MINUS_CONSTANT_COLOR,[Z0]:U.CONSTANT_ALPHA,[I0]:U.ONE_MINUS_CONSTANT_ALPHA};function oB(_,eB,D,RB,uB,MB,FB,dt,mB,TB){if(_===TU){h===!0&&(kB(U.BLEND),h=!1);return}if(h===!1&&(AB(U.BLEND),h=!0),_!==va){if(_!==m||TB!==g){if((u!==VU||R!==VU)&&(U.blendEquation(U.FUNC_ADD),u=VU,R=VU),TB)switch(_){case Fs:U.blendFuncSeparate(U.ONE,U.ONE_MINUS_SRC_ALPHA,U.ONE,U.ONE_MINUS_SRC_ALPHA);break;case ho:U.blendFunc(U.ONE,U.ONE);break;case po:U.blendFuncSeparate(U.ZERO,U.ONE_MINUS_SRC_COLOR,U.ZERO,U.ONE);break;case lo:U.blendFuncSeparate(U.DST_COLOR,U.ONE_MINUS_SRC_ALPHA,U.ZERO,U.ONE);break;default:tt("WebGLState: Invalid blending: ",_);break}else switch(_){case Fs:U.blendFuncSeparate(U.SRC_ALPHA,U.ONE_MINUS_SRC_ALPHA,U.ONE,U.ONE_MINUS_SRC_ALPHA);break;case ho:U.blendFuncSeparate(U.SRC_ALPHA,U.ONE,U.ONE,U.ONE);break;case po:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lo:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",_);break}k=null,Z=null,M=null,x=null,$.set(0,0,0),q=0,m=_,g=TB}return}uB=uB||eB,MB=MB||D,FB=FB||RB,(eB!==u||uB!==R)&&(U.blendEquationSeparate(XB[eB],XB[uB]),u=eB,R=uB),(D!==k||RB!==Z||MB!==M||FB!==x)&&(U.blendFuncSeparate(BB[D],BB[RB],BB[MB],BB[FB]),k=D,Z=RB,M=MB,x=FB),(dt.equals($)===!1||mB!==q)&&(U.blendColor(dt.r,dt.g,dt.b,mB),$.copy(dt),q=mB),m=_,g=!1}function rB(_,eB){_.side===Rt?kB(U.CULL_FACE):AB(U.CULL_FACE);let D=_.side===Lt;eB&&(D=!D),JB(D),_.blending===Fs&&_.transparent===!1?oB(TU):oB(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),n.setFunc(_.depthFunc),n.setTest(_.depthTest),n.setMask(_.depthWrite),s.setMask(_.colorWrite);let RB=_.stencilWrite;r.setTest(RB),RB&&(r.setMask(_.stencilWriteMask),r.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),r.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),vB(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?AB(U.SAMPLE_ALPHA_TO_COVERAGE):kB(U.SAMPLE_ALPHA_TO_COVERAGE)}function JB(_){f!==_&&(_?U.frontFace(U.CW):U.frontFace(U.CCW),f=_)}function CB(_){_!==e0?(AB(U.CULL_FACE),_!==b&&(_===co?U.cullFace(U.BACK):_===U0?U.cullFace(U.FRONT):U.cullFace(U.FRONT_AND_BACK))):kB(U.CULL_FACE),b=_}function et(_){_!==J&&(X&&U.lineWidth(_),J=_)}function vB(_,eB,D){_?(AB(U.POLYGON_OFFSET_FILL),(S!==eB||v!==D)&&(S=eB,v=D,n.getReversed()&&(eB=-eB,D=-D),U.polygonOffset(eB,D))):kB(U.POLYGON_OFFSET_FILL)}function ot(_){_?AB(U.SCISSOR_TEST):kB(U.SCISSOR_TEST)}function ht(_){_===void 0&&(_=U.TEXTURE0+j-1),O!==_&&(U.activeTexture(_),O=_)}function xt(_,eB,D){D===void 0&&(O===null?D=U.TEXTURE0+j-1:D=O);let RB=H[D];RB===void 0&&(RB={type:void 0,texture:void 0},H[D]=RB),(RB.type!==_||RB.texture!==eB)&&(O!==D&&(U.activeTexture(D),O=D),U.bindTexture(_,eB||dB[_]),RB.type=_,RB.texture=eB)}function E(){let _=H[O];_!==void 0&&_.type!==void 0&&(U.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function vt(){try{U.compressedTexImage2D(...arguments)}catch(_){tt("WebGLState:",_)}}function rt(){try{U.compressedTexImage3D(...arguments)}catch(_){tt("WebGLState:",_)}}function Ct(){try{U.texSubImage2D(...arguments)}catch(_){tt("WebGLState:",_)}}function qB(){try{U.texSubImage3D(...arguments)}catch(_){tt("WebGLState:",_)}}function yt(){try{U.compressedTexSubImage2D(...arguments)}catch(_){tt("WebGLState:",_)}}function LB(){try{U.compressedTexSubImage3D(...arguments)}catch(_){tt("WebGLState:",_)}}function PB(){try{U.texStorage2D(...arguments)}catch(_){tt("WebGLState:",_)}}function N(){try{U.texStorage3D(...arguments)}catch(_){tt("WebGLState:",_)}}function C(){try{U.texImage2D(...arguments)}catch(_){tt("WebGLState:",_)}}function Q(){try{U.texImage3D(...arguments)}catch(_){tt("WebGLState:",_)}}function hB(_){return o[_]!==void 0?o[_]:U.getParameter(_)}function nB(_,eB){o[_]!==eB&&(U.pixelStorei(_,eB),o[_]=eB)}function $B(_){T.equals(_)===!1&&(U.scissor(_.x,_.y,_.z,_.w),T.copy(_))}function fB(_){V.equals(_)===!1&&(U.viewport(_.x,_.y,_.z,_.w),V.copy(_))}function tB(_,eB){let D=a.get(eB);D===void 0&&(D=new WeakMap,a.set(eB,D));let RB=D.get(_);RB===void 0&&(RB=U.getUniformBlockIndex(eB,_.name),U.uniformBlockBinding(eB,RB,RB),D.set(_,RB))}function UB(_,eB,D){let uB=a.get(eB).get(_);A[uB]!==D&&(U.bindBufferBase(U.UNIFORM_BUFFER,uB,D),A[uB]=D)}function xB(){U.disable(U.BLEND),U.disable(U.CULL_FACE),U.disable(U.DEPTH_TEST),U.disable(U.POLYGON_OFFSET_FILL),U.disable(U.SCISSOR_TEST),U.disable(U.STENCIL_TEST),U.disable(U.SAMPLE_ALPHA_TO_COVERAGE),U.blendEquation(U.FUNC_ADD),U.blendFunc(U.ONE,U.ZERO),U.blendFuncSeparate(U.ONE,U.ZERO,U.ONE,U.ZERO),U.blendColor(0,0,0,0),U.colorMask(!0,!0,!0,!0),U.clearColor(0,0,0,0),U.depthMask(!0),U.depthFunc(U.LESS),n.setReversed(!1),U.clearDepth(1),U.stencilMask(4294967295),U.stencilFunc(U.ALWAYS,0,4294967295),U.stencilOp(U.KEEP,U.KEEP,U.KEEP),U.clearStencil(0),U.cullFace(U.BACK),U.frontFace(U.CCW),U.polygonOffset(0,0),U.activeTexture(U.TEXTURE0),U.bindFramebuffer(U.FRAMEBUFFER,null),U.bindFramebuffer(U.DRAW_FRAMEBUFFER,null),U.bindFramebuffer(U.READ_FRAMEBUFFER,null),U.useProgram(null),U.lineWidth(1),U.scissor(0,0,U.canvas.width,U.canvas.height),U.viewport(0,0,U.canvas.width,U.canvas.height),U.pixelStorei(U.PACK_ALIGNMENT,4),U.pixelStorei(U.UNPACK_ALIGNMENT,4),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,!1),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),U.pixelStorei(U.UNPACK_COLORSPACE_CONVERSION_WEBGL,U.BROWSER_DEFAULT_WEBGL),U.pixelStorei(U.PACK_ROW_LENGTH,0),U.pixelStorei(U.PACK_SKIP_PIXELS,0),U.pixelStorei(U.PACK_SKIP_ROWS,0),U.pixelStorei(U.UNPACK_ROW_LENGTH,0),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,0),U.pixelStorei(U.UNPACK_SKIP_PIXELS,0),U.pixelStorei(U.UNPACK_SKIP_ROWS,0),U.pixelStorei(U.UNPACK_SKIP_IMAGES,0),d={},o={},O=null,H={},c={},A={},p=new WeakMap,l=[],I=null,h=!1,m=null,u=null,k=null,Z=null,R=null,M=null,x=null,$=new VB(0,0,0),q=0,g=!1,f=null,b=null,J=null,S=null,v=null,T.set(0,0,U.canvas.width,U.canvas.height),V.set(0,0,U.canvas.width,U.canvas.height),s.reset(),n.reset(),r.reset()}return{buffers:{color:s,depth:n,stencil:r},enable:AB,disable:kB,bindFramebuffer:wB,drawBuffers:cB,useProgram:jB,setBlending:oB,setMaterial:rB,setFlipSided:JB,setCullFace:CB,setLineWidth:et,setPolygonOffset:vB,setScissorTest:ot,activeTexture:ht,bindTexture:xt,unbindTexture:E,compressedTexImage2D:vt,compressedTexImage3D:rt,texImage2D:C,texImage3D:Q,pixelStorei:nB,getParameter:hB,updateUBOMapping:tB,uniformBlockBinding:UB,texStorage2D:PB,texStorage3D:N,texSubImage2D:Ct,texSubImage3D:qB,compressedTexSubImage2D:yt,compressedTexSubImage3D:LB,scissor:$B,viewport:fB,reset:xB}}function i1(U,B,t,i,e,s,n){let r=B.has("WEBGL_multisampled_render_to_texture")?B.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new pB,d=new WeakMap,o=new Set,c,p=new WeakMap,l=new Set,I=new FinalizationRegistry(N=>l.delete(N)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,C){return h?new OffscreenCanvas(N,C):qs("canvas")}function u(N,C,Q){let hB=1,nB=PB(N);if((nB.width>Q||nB.height>Q)&&(hB=Q/Math.max(nB.width,nB.height)),hB<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let $B=Math.floor(hB*nB.width),fB=Math.floor(hB*nB.height);c===void 0&&(c=m($B,fB));let tB=C?m($B,fB):c;return tB.width=$B,tB.height=fB,tB.getContext("2d").drawImage(N,0,0,$B,fB),QB("WebGLRenderer: Texture has been resized from ("+nB.width+"x"+nB.height+") to ("+$B+"x"+fB+")."),tB}else return"data"in N&&QB("WebGLRenderer: Image in DataTexture is too big ("+nB.width+"x"+nB.height+")."),N;return N}function k(N){return N.generateMipmaps}function Z(N){U.generateMipmap(N)}function R(N){return N.isWebGLCubeRenderTarget?U.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?U.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?U.TEXTURE_2D_ARRAY:U.TEXTURE_2D}function M(N,C,Q,hB,nB,$B=!1){if(N!==null){if(U[N]!==void 0)return U[N];QB("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let fB;hB&&(fB=B.get("EXT_texture_norm16"),fB||QB("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tB=C;if(C===U.RED&&(Q===U.FLOAT&&(tB=U.R32F),Q===U.HALF_FLOAT&&(tB=U.R16F),Q===U.UNSIGNED_BYTE&&(tB=U.R8),Q===U.UNSIGNED_SHORT&&fB&&(tB=fB.R16_EXT),Q===U.SHORT&&fB&&(tB=fB.R16_SNORM_EXT)),C===U.RED_INTEGER&&(Q===U.UNSIGNED_BYTE&&(tB=U.R8UI),Q===U.UNSIGNED_SHORT&&(tB=U.R16UI),Q===U.UNSIGNED_INT&&(tB=U.R32UI),Q===U.BYTE&&(tB=U.R8I),Q===U.SHORT&&(tB=U.R16I),Q===U.INT&&(tB=U.R32I)),C===U.RG&&(Q===U.FLOAT&&(tB=U.RG32F),Q===U.HALF_FLOAT&&(tB=U.RG16F),Q===U.UNSIGNED_BYTE&&(tB=U.RG8),Q===U.UNSIGNED_SHORT&&fB&&(tB=fB.RG16_EXT),Q===U.SHORT&&fB&&(tB=fB.RG16_SNORM_EXT)),C===U.RG_INTEGER&&(Q===U.UNSIGNED_BYTE&&(tB=U.RG8UI),Q===U.UNSIGNED_SHORT&&(tB=U.RG16UI),Q===U.UNSIGNED_INT&&(tB=U.RG32UI),Q===U.BYTE&&(tB=U.RG8I),Q===U.SHORT&&(tB=U.RG16I),Q===U.INT&&(tB=U.RG32I)),C===U.RGB_INTEGER&&(Q===U.UNSIGNED_BYTE&&(tB=U.RGB8UI),Q===U.UNSIGNED_SHORT&&(tB=U.RGB16UI),Q===U.UNSIGNED_INT&&(tB=U.RGB32UI),Q===U.BYTE&&(tB=U.RGB8I),Q===U.SHORT&&(tB=U.RGB16I),Q===U.INT&&(tB=U.RGB32I)),C===U.RGBA_INTEGER&&(Q===U.UNSIGNED_BYTE&&(tB=U.RGBA8UI),Q===U.UNSIGNED_SHORT&&(tB=U.RGBA16UI),Q===U.UNSIGNED_INT&&(tB=U.RGBA32UI),Q===U.BYTE&&(tB=U.RGBA8I),Q===U.SHORT&&(tB=U.RGBA16I),Q===U.INT&&(tB=U.RGBA32I)),C===U.RGB&&(Q===U.UNSIGNED_SHORT&&fB&&(tB=fB.RGB16_EXT),Q===U.SHORT&&fB&&(tB=fB.RGB16_SNORM_EXT),Q===U.UNSIGNED_INT_5_9_9_9_REV&&(tB=U.RGB9_E5),Q===U.UNSIGNED_INT_10F_11F_11F_REV&&(tB=U.R11F_G11F_B10F)),C===U.RGBA){let UB=$B?Zn:$t.getTransfer(nB);Q===U.FLOAT&&(tB=U.RGBA32F),Q===U.HALF_FLOAT&&(tB=U.RGBA16F),Q===U.UNSIGNED_BYTE&&(tB=UB===bt?U.SRGB8_ALPHA8:U.RGBA8),Q===U.UNSIGNED_SHORT&&fB&&(tB=fB.RGBA16_EXT),Q===U.SHORT&&fB&&(tB=fB.RGBA16_SNORM_EXT),Q===U.UNSIGNED_SHORT_4_4_4_4&&(tB=U.RGBA4),Q===U.UNSIGNED_SHORT_5_5_5_1&&(tB=U.RGB5_A1)}return(tB===U.R16F||tB===U.R32F||tB===U.RG16F||tB===U.RG32F||tB===U.RGBA16F||tB===U.RGBA32F)&&B.get("EXT_color_buffer_float"),tB}function x(N,C){let Q;return N?C===null||C===wi||C===PU?Q=U.DEPTH24_STENCIL8:C===Qi?Q=U.DEPTH32F_STENCIL8:C===Os&&(Q=U.DEPTH24_STENCIL8,QB("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===wi||C===PU?Q=U.DEPTH_COMPONENT24:C===Qi?Q=U.DEPTH_COMPONENT32F:C===Os&&(Q=U.DEPTH_COMPONENT16),Q}function $(N,C){return k(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ai&&N.minFilter!==li?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function q(N){let C=new WeakRef(N);i.get(N).__ref=C,l.add(C),I.register(N,C,C)}function g(N){let C=i.get(N).__ref;C!==void 0&&(l.delete(C),I.unregister(C))}function f(N){J(N.target)}function b(N){S(N.target)}function J(N){N.removeEventListener("dispose",f),g(N),j(N),N.isVideoTexture&&d.delete(N),N.isHTMLTexture&&o.delete(N)}function S(N){N.removeEventListener("dispose",b),g(N),W(N)}function v(){for(let N of l){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?S(C):J(C))}l.clear(),o.clear()}function j(N){let C=i.get(N);if(C.__webglInit===void 0)return;let Q=N.source,hB=p.get(Q);if(hB){let nB=hB[C.__cacheKey];nB.usedTimes--,nB.usedTimes===0&&X(N),Object.keys(hB).length===0&&p.delete(Q)}i.remove(N)}function X(N){let C=i.get(N);U.deleteTexture(C.__webglTexture);let Q=N.source,hB=p.get(Q);delete hB[C.__cacheKey],n.memory.textures--}function W(N){let C=i.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Q=N.depthTexture;if(Q&&Q.renderTarget===N&&J(Q),N.isWebGLCubeRenderTarget)for(let nB=0;nB<6;nB++){if(Array.isArray(C.__webglFramebuffer[nB]))for(let $B=0;$B<C.__webglFramebuffer[nB].length;$B++)U.deleteFramebuffer(C.__webglFramebuffer[nB][$B]);else U.deleteFramebuffer(C.__webglFramebuffer[nB]);C.__webglDepthbuffer&&U.deleteRenderbuffer(C.__webglDepthbuffer[nB])}else{if(Array.isArray(C.__webglFramebuffer))for(let nB=0;nB<C.__webglFramebuffer.length;nB++)U.deleteFramebuffer(C.__webglFramebuffer[nB]);else U.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&U.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&U.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let nB=0;nB<C.__webglColorRenderbuffer.length;nB++)C.__webglColorRenderbuffer[nB]&&U.deleteRenderbuffer(C.__webglColorRenderbuffer[nB]);C.__webglDepthRenderbuffer&&U.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let hB=N.textures;for(let nB=0,$B=hB.length;nB<$B;nB++){let fB=i.get(hB[nB]);fB.__webglTexture&&(U.deleteTexture(fB.__webglTexture),n.memory.textures--),i.remove(hB[nB])}i.remove(N)}let z=0;function O(){z=0}function H(){return z}function Y(N){z=N}function aB(){let N=z;return N>=e.maxTextures&&QB("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+e.maxTextures),z+=1,N}function T(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function V(N,C){let Q=i.get(N);if(N.isVideoTexture&&yt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Q.__version!==N.version){let hB=N.image;if(hB===null)QB("WebGLRenderer: Texture marked for update but no image data found.");else if(hB.complete===!1)QB("WebGLRenderer: Texture marked for update but image is incomplete");else{rB(Q,N,C);return}}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(U.TEXTURE_2D,Q.__webglTexture,U.TEXTURE0+C)}function iB(N,C){let Q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){rB(Q,N,C);return}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(U.TEXTURE_2D_ARRAY,Q.__webglTexture,U.TEXTURE0+C)}function dB(N,C){let Q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){rB(Q,N,C);return}t.bindTexture(U.TEXTURE_3D,Q.__webglTexture,U.TEXTURE0+C)}function AB(N,C){let Q=i.get(N);if(N.version>0&&Q.__version!==N.version){JB(Q,N,C);return}t.bindTexture(U.TEXTURE_CUBE_MAP,Q.__webglTexture,U.TEXTURE0+C)}let kB={[Ms]:U.REPEAT,[Se]:U.CLAMP_TO_EDGE,[pa]:U.MIRRORED_REPEAT},wB={[Ai]:U.NEAREST,[g0]:U.NEAREST_MIPMAP_NEAREST,[Qn]:U.NEAREST_MIPMAP_LINEAR,[li]:U.LINEAR,[Va]:U.LINEAR_MIPMAP_NEAREST,[Ie]:U.LINEAR_MIPMAP_LINEAR},cB={[K0]:U.NEVER,[Go]:U.ALWAYS,[S0]:U.LESS,[No]:U.LEQUAL,[b0]:U.EQUAL,[Jo]:U.GEQUAL,[N0]:U.GREATER,[J0]:U.NOTEQUAL};function jB(N,C){if(C.type===Qi&&B.has("OES_texture_float_linear")===!1&&(C.magFilter===li||C.magFilter===Va||C.magFilter===Qn||C.magFilter===Ie||C.minFilter===li||C.minFilter===Va||C.minFilter===Qn||C.minFilter===Ie)&&QB("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),U.texParameteri(N,U.TEXTURE_WRAP_S,kB[C.wrapS]),U.texParameteri(N,U.TEXTURE_WRAP_T,kB[C.wrapT]),(N===U.TEXTURE_3D||N===U.TEXTURE_2D_ARRAY)&&U.texParameteri(N,U.TEXTURE_WRAP_R,kB[C.wrapR]),U.texParameteri(N,U.TEXTURE_MAG_FILTER,wB[C.magFilter]),U.texParameteri(N,U.TEXTURE_MIN_FILTER,wB[C.minFilter]),C.compareFunction&&(U.texParameteri(N,U.TEXTURE_COMPARE_MODE,U.COMPARE_REF_TO_TEXTURE),U.texParameteri(N,U.TEXTURE_COMPARE_FUNC,cB[C.compareFunction])),B.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ai||C.minFilter!==Qn&&C.minFilter!==Ie||C.type===Qi&&B.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Q=B.get("EXT_texture_filter_anisotropic");U.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,e.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function XB(N,C){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",f),q(C));let hB=C.source,nB=p.get(hB);nB===void 0&&(nB={},p.set(hB,nB));let $B=T(C);if($B!==N.__cacheKey){nB[$B]===void 0&&(nB[$B]={texture:U.createTexture(),usedTimes:0},n.memory.textures++,Q=!0),nB[$B].usedTimes++;let fB=nB[N.__cacheKey];fB!==void 0&&(nB[N.__cacheKey].usedTimes--,fB.usedTimes===0&&X(C)),N.__cacheKey=$B,N.__webglTexture=nB[$B].texture}return Q}function BB(N,C,Q){return Math.floor(Math.floor(N/Q)/C)}function oB(N,C,Q,hB){let $B=N.updateRanges;if($B.length===0)t.texSubImage2D(U.TEXTURE_2D,0,0,0,C.width,C.height,Q,hB,C.data);else{$B.sort((_,eB)=>_.start-eB.start);let fB=0;for(let _=1;_<$B.length;_++){let eB=$B[fB],D=$B[_],RB=eB.start+eB.count,uB=BB(D.start,C.width,4),MB=BB(eB.start,C.width,4);D.start<=RB+1&&uB===MB&&BB(D.start+D.count-1,C.width,4)===uB?eB.count=Math.max(eB.count,D.start+D.count-eB.start):(++fB,$B[fB]=D)}$B.length=fB+1;let tB=t.getParameter(U.UNPACK_ROW_LENGTH),UB=t.getParameter(U.UNPACK_SKIP_PIXELS),xB=t.getParameter(U.UNPACK_SKIP_ROWS);t.pixelStorei(U.UNPACK_ROW_LENGTH,C.width);for(let _=0,eB=$B.length;_<eB;_++){let D=$B[_],RB=Math.floor(D.start/4),uB=Math.ceil(D.count/4),MB=RB%C.width,FB=Math.floor(RB/C.width),dt=uB,mB=1;t.pixelStorei(U.UNPACK_SKIP_PIXELS,MB),t.pixelStorei(U.UNPACK_SKIP_ROWS,FB),t.texSubImage2D(U.TEXTURE_2D,0,MB,FB,dt,mB,Q,hB,C.data)}N.clearUpdateRanges(),t.pixelStorei(U.UNPACK_ROW_LENGTH,tB),t.pixelStorei(U.UNPACK_SKIP_PIXELS,UB),t.pixelStorei(U.UNPACK_SKIP_ROWS,xB)}}function rB(N,C,Q){let hB=U.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(hB=U.TEXTURE_2D_ARRAY),C.isData3DTexture&&(hB=U.TEXTURE_3D);let nB=XB(N,C),$B=C.source;t.bindTexture(hB,N.__webglTexture,U.TEXTURE0+Q);let fB=i.get($B);if($B.version!==fB.__version||nB===!0){if(t.activeTexture(U.TEXTURE0+Q),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let mB=$t.getPrimaries($t.workingColorSpace),TB=C.colorSpace===Ye?null:$t.getPrimaries(C.colorSpace),st=C.colorSpace===Ye||mB===TB?U.NONE:U.BROWSER_DEFAULT_WEBGL;t.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(U.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(U.UNPACK_ALIGNMENT,C.unpackAlignment);let UB=u(C.image,!1,e.maxTextureSize);UB=LB(C,UB);let xB=s.convert(C.format,C.colorSpace),_=s.convert(C.type),eB=M(C.internalFormat,xB,_,C.normalized,C.colorSpace,C.isVideoTexture);jB(hB,C);let D,RB=C.mipmaps,uB=C.isVideoTexture!==!0,MB=fB.__version===void 0||nB===!0,FB=$B.dataReady,dt=$(C,UB);if(C.isDepthTexture)eB=x(C.format===Qe,C.type),MB&&(uB?t.texStorage2D(U.TEXTURE_2D,1,eB,UB.width,UB.height):t.texImage2D(U.TEXTURE_2D,0,eB,UB.width,UB.height,0,xB,_,null));else if(C.isDataTexture)if(RB.length>0){uB&&MB&&t.texStorage2D(U.TEXTURE_2D,dt,eB,RB[0].width,RB[0].height);for(let mB=0,TB=RB.length;mB<TB;mB++)D=RB[mB],uB?FB&&t.texSubImage2D(U.TEXTURE_2D,mB,0,0,D.width,D.height,xB,_,D.data):t.texImage2D(U.TEXTURE_2D,mB,eB,D.width,D.height,0,xB,_,D.data);C.generateMipmaps=!1}else uB?(MB&&t.texStorage2D(U.TEXTURE_2D,dt,eB,UB.width,UB.height),FB&&oB(C,UB,xB,_)):t.texImage2D(U.TEXTURE_2D,0,eB,UB.width,UB.height,0,xB,_,UB.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){uB&&MB&&t.texStorage3D(U.TEXTURE_2D_ARRAY,dt,eB,RB[0].width,RB[0].height,UB.depth);for(let mB=0,TB=RB.length;mB<TB;mB++)if(D=RB[mB],C.format!==se)if(xB!==null)if(uB){if(FB)if(C.layerUpdates.size>0){let st=vo(D.width,D.height,C.format,C.type);for(let SB of C.layerUpdates){let gt=D.data.subarray(SB*st/D.data.BYTES_PER_ELEMENT,(SB+1)*st/D.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(U.TEXTURE_2D_ARRAY,mB,0,0,SB,D.width,D.height,1,xB,gt)}}else t.compressedTexSubImage3D(U.TEXTURE_2D_ARRAY,mB,0,0,0,D.width,D.height,UB.depth,xB,D.data)}else t.compressedTexImage3D(U.TEXTURE_2D_ARRAY,mB,eB,D.width,D.height,UB.depth,0,D.data,0,0);else QB("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else uB?FB&&t.texSubImage3D(U.TEXTURE_2D_ARRAY,mB,0,0,0,D.width,D.height,UB.depth,xB,_,D.data):t.texImage3D(U.TEXTURE_2D_ARRAY,mB,eB,D.width,D.height,UB.depth,0,xB,_,D.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{uB&&MB&&t.texStorage2D(U.TEXTURE_2D,dt,eB,RB[0].width,RB[0].height);for(let mB=0,TB=RB.length;mB<TB;mB++)D=RB[mB],C.format!==se?xB!==null?uB?FB&&t.compressedTexSubImage2D(U.TEXTURE_2D,mB,0,0,D.width,D.height,xB,D.data):t.compressedTexImage2D(U.TEXTURE_2D,mB,eB,D.width,D.height,0,D.data):QB("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):uB?FB&&t.texSubImage2D(U.TEXTURE_2D,mB,0,0,D.width,D.height,xB,_,D.data):t.texImage2D(U.TEXTURE_2D,mB,eB,D.width,D.height,0,xB,_,D.data)}else if(C.isDataArrayTexture)if(uB){if(MB&&t.texStorage3D(U.TEXTURE_2D_ARRAY,dt,eB,UB.width,UB.height,UB.depth),FB)if(C.layerUpdates.size>0){let mB=vo(UB.width,UB.height,C.format,C.type);for(let TB of C.layerUpdates){let st=UB.data.subarray(TB*mB/UB.data.BYTES_PER_ELEMENT,(TB+1)*mB/UB.data.BYTES_PER_ELEMENT);t.texSubImage3D(U.TEXTURE_2D_ARRAY,0,0,0,TB,UB.width,UB.height,1,xB,_,st)}C.clearLayerUpdates()}else t.texSubImage3D(U.TEXTURE_2D_ARRAY,0,0,0,0,UB.width,UB.height,UB.depth,xB,_,UB.data)}else t.texImage3D(U.TEXTURE_2D_ARRAY,0,eB,UB.width,UB.height,UB.depth,0,xB,_,UB.data);else if(C.isData3DTexture)uB?(MB&&t.texStorage3D(U.TEXTURE_3D,dt,eB,UB.width,UB.height,UB.depth),FB&&t.texSubImage3D(U.TEXTURE_3D,0,0,0,0,UB.width,UB.height,UB.depth,xB,_,UB.data)):t.texImage3D(U.TEXTURE_3D,0,eB,UB.width,UB.height,UB.depth,0,xB,_,UB.data);else if(C.isFramebufferTexture){if(MB)if(uB)t.texStorage2D(U.TEXTURE_2D,dt,eB,UB.width,UB.height);else{let mB=UB.width,TB=UB.height;for(let st=0;st<dt;st++)t.texImage2D(U.TEXTURE_2D,st,eB,mB,TB,0,xB,_,null),mB>>=1,TB>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in U){let mB=U.canvas;if(mB.hasAttribute("layoutsubtree")||mB.setAttribute("layoutsubtree","true"),UB.parentNode!==mB){mB.appendChild(UB),o.add(C),mB.onpaint=TB=>{let st=TB.changedElements;for(let SB of o)st.includes(SB.image)&&(SB.needsUpdate=!0)},mB.requestPaint();return}if(U.texElementImage2D.length===3)U.texElementImage2D(U.TEXTURE_2D,U.RGBA8,UB);else{let st=U.RGBA,SB=U.RGBA,gt=U.UNSIGNED_BYTE;U.texElementImage2D(U.TEXTURE_2D,0,st,SB,gt,UB)}U.texParameteri(U.TEXTURE_2D,U.TEXTURE_MIN_FILTER,U.LINEAR),U.texParameteri(U.TEXTURE_2D,U.TEXTURE_WRAP_S,U.CLAMP_TO_EDGE),U.texParameteri(U.TEXTURE_2D,U.TEXTURE_WRAP_T,U.CLAMP_TO_EDGE)}}else if(RB.length>0){if(uB&&MB){let mB=PB(RB[0]);t.texStorage2D(U.TEXTURE_2D,dt,eB,mB.width,mB.height)}for(let mB=0,TB=RB.length;mB<TB;mB++)D=RB[mB],uB?FB&&t.texSubImage2D(U.TEXTURE_2D,mB,0,0,xB,_,D):t.texImage2D(U.TEXTURE_2D,mB,eB,xB,_,D);C.generateMipmaps=!1}else if(uB){if(MB){let mB=PB(UB);t.texStorage2D(U.TEXTURE_2D,dt,eB,mB.width,mB.height)}FB&&t.texSubImage2D(U.TEXTURE_2D,0,0,0,xB,_,UB)}else t.texImage2D(U.TEXTURE_2D,0,eB,xB,_,UB);k(C)&&C.mipmapsAutoUpdate===!0&&Z(hB),fB.__version=$B.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function JB(N,C,Q){if(C.image.length!==6)return;let hB=XB(N,C),nB=C.source;t.bindTexture(U.TEXTURE_CUBE_MAP,N.__webglTexture,U.TEXTURE0+Q);let $B=i.get(nB);if(nB.version!==$B.__version||hB===!0){t.activeTexture(U.TEXTURE0+Q);let fB=$t.getPrimaries($t.workingColorSpace),tB=C.colorSpace===Ye?null:$t.getPrimaries(C.colorSpace),UB=C.colorSpace===Ye||fB===tB?U.NONE:U.BROWSER_DEFAULT_WEBGL;t.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(U.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(U.UNPACK_COLORSPACE_CONVERSION_WEBGL,UB);let xB=C.isCompressedTexture||C.image[0].isCompressedTexture,_=C.image[0]&&C.image[0].isDataTexture,eB=[];for(let SB=0;SB<6;SB++)!xB&&!_?eB[SB]=u(C.image[SB],!0,e.maxCubemapSize):eB[SB]=_?C.image[SB].image:C.image[SB],eB[SB]=LB(C,eB[SB]);let D=eB[0],RB=s.convert(C.format,C.colorSpace),uB=s.convert(C.type),MB=M(C.internalFormat,RB,uB,C.normalized,C.colorSpace),FB=C.isVideoTexture!==!0,dt=$B.__version===void 0||hB===!0,mB=nB.dataReady,TB=$(C,D);jB(U.TEXTURE_CUBE_MAP,C);let st;if(C.isDepthTexture){if(MB=x(C.format===Qe,C.type),dt)if(FB)t.texStorage2D(U.TEXTURE_CUBE_MAP,1,MB,D.width,D.height);else for(let SB=0;SB<6;SB++)t.texImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+SB,0,MB,D.width,D.height,0,RB,uB,null)}else if(xB){FB&&dt&&t.texStorage2D(U.TEXTURE_CUBE_MAP,TB,MB,D.width,D.height);for(let SB=0;SB<6;SB++){st=eB[SB].mipmaps;for(let gt=0;gt<st.length;gt++){let Tt=st[gt];C.format!==se?RB!==null?FB?mB&&t.compressedTexSubImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+SB,gt,0,0,Tt.width,Tt.height,RB,Tt.data):t.compressedTexImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+SB,gt,MB,Tt.width,Tt.height,0,Tt.data):QB("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):FB?mB&&t.texSubImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+SB,gt,0,0,Tt.width,Tt.height,RB,uB,Tt.data):t.texImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+SB,gt,MB,Tt.width,Tt.height,0,RB,uB,Tt.data)}}}else{if(st=C.mipmaps,FB&&dt){st.length>0&&TB++;let SB=PB(eB[0]);t.texStorage2D(U.TEXTURE_CUBE_MAP,TB,MB,SB.width,SB.height)}for(let SB=0;SB<6;SB++)if(_){FB?mB&&t.texSubImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+SB,0,0,0,eB[SB].width,eB[SB].height,RB,uB,eB[SB].data):t.texImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+SB,0,MB,eB[SB].width,eB[SB].height,0,RB,uB,eB[SB].data);for(let gt=0;gt<st.length;gt++){let Di=st[gt].image[SB].image;FB?mB&&t.texSubImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+SB,gt+1,0,0,Di.width,Di.height,RB,uB,Di.data):t.texImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+SB,gt+1,MB,Di.width,Di.height,0,RB,uB,Di.data)}}else{FB?mB&&t.texSubImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+SB,0,0,0,RB,uB,eB[SB]):t.texImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+SB,0,MB,RB,uB,eB[SB]);for(let gt=0;gt<st.length;gt++){let Tt=st[gt];FB?mB&&t.texSubImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+SB,gt+1,0,0,RB,uB,Tt.image[SB]):t.texImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+SB,gt+1,MB,RB,uB,Tt.image[SB])}}}k(C)&&C.mipmapsAutoUpdate===!0&&Z(U.TEXTURE_CUBE_MAP),$B.__version=nB.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function CB(N,C,Q,hB,nB,$B){let fB=s.convert(Q.format,Q.colorSpace),tB=s.convert(Q.type),UB=M(Q.internalFormat,fB,tB,Q.normalized,Q.colorSpace),xB=i.get(C),_=i.get(Q);if(_.__renderTarget=C,!xB.__hasExternalTextures){let eB=Math.max(1,C.width>>$B),D=Math.max(1,C.height>>$B);nB===U.TEXTURE_3D||nB===U.TEXTURE_2D_ARRAY?t.texImage3D(nB,$B,UB,eB,D,C.depth,0,fB,tB,null):t.texImage2D(nB,$B,UB,eB,D,0,fB,tB,null)}t.bindFramebuffer(U.FRAMEBUFFER,N),qB(C)?r.framebufferTexture2DMultisampleEXT(U.FRAMEBUFFER,hB,nB,_.__webglTexture,0,Ct(C)):(nB===U.TEXTURE_2D||nB>=U.TEXTURE_CUBE_MAP_POSITIVE_X&&nB<=U.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&U.framebufferTexture2D(U.FRAMEBUFFER,hB,nB,_.__webglTexture,$B),t.bindFramebuffer(U.FRAMEBUFFER,null)}function et(N,C,Q){if(U.bindRenderbuffer(U.RENDERBUFFER,N),C.depthBuffer){let hB=C.depthTexture,nB=hB&&hB.isDepthTexture?hB.type:null,$B=x(C.stencilBuffer,nB),fB=C.stencilBuffer?U.DEPTH_STENCIL_ATTACHMENT:U.DEPTH_ATTACHMENT;qB(C)?r.renderbufferStorageMultisampleEXT(U.RENDERBUFFER,Ct(C),$B,C.width,C.height):Q?U.renderbufferStorageMultisample(U.RENDERBUFFER,Ct(C),$B,C.width,C.height):U.renderbufferStorage(U.RENDERBUFFER,$B,C.width,C.height),U.framebufferRenderbuffer(U.FRAMEBUFFER,fB,U.RENDERBUFFER,N)}else{let hB=C.textures;for(let nB=0;nB<hB.length;nB++){let $B=hB[nB],fB=s.convert($B.format,$B.colorSpace),tB=s.convert($B.type),UB=M($B.internalFormat,fB,tB,$B.normalized,$B.colorSpace);qB(C)?r.renderbufferStorageMultisampleEXT(U.RENDERBUFFER,Ct(C),UB,C.width,C.height):Q?U.renderbufferStorageMultisample(U.RENDERBUFFER,Ct(C),UB,C.width,C.height):U.renderbufferStorage(U.RENDERBUFFER,UB,C.width,C.height)}}U.bindRenderbuffer(U.RENDERBUFFER,null)}function vB(N,C,Q){let hB=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(U.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nB=i.get(C.depthTexture);nB.__renderTarget=C;let $B=hB?C.depthTexture.image[0]:C.depthTexture.image;(!nB.__webglTexture||$B.width!==C.width||$B.height!==C.height)&&($B.width=C.width,$B.height=C.height,C.depthTexture.needsUpdate=!0),hB?AB(C.depthTexture,0):V(C.depthTexture,0);let fB=nB.__webglTexture,tB=Ct(C),UB=hB?U.TEXTURE_CUBE_MAP_POSITIVE_X+Q:U.TEXTURE_2D,xB=C.depthTexture.format===Qe?U.DEPTH_STENCIL_ATTACHMENT:U.DEPTH_ATTACHMENT;if(C.depthTexture.format===Le)qB(C)?r.framebufferTexture2DMultisampleEXT(U.FRAMEBUFFER,xB,UB,fB,0,tB):U.framebufferTexture2D(U.FRAMEBUFFER,xB,UB,fB,0);else if(C.depthTexture.format===Qe)qB(C)?r.framebufferTexture2DMultisampleEXT(U.FRAMEBUFFER,xB,UB,fB,0,tB):U.framebufferTexture2D(U.FRAMEBUFFER,xB,UB,fB,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(N){let C=i.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let hB=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),hB){let nB=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,hB.removeEventListener("dispose",nB)};hB.addEventListener("dispose",nB),C.__depthDisposeCallback=nB}C.__boundDepthTexture=hB}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(Q)for(let hB=0;hB<6;hB++)vB(C.__webglFramebuffer[hB],N,hB);else N.texture.mipmaps.length>0?vB(C.__webglFramebuffer[0],N,0):vB(C.__webglFramebuffer,N,0);else if(Q){C.__webglDepthbuffer=[];for(let hB=0;hB<6;hB++)if(t.bindFramebuffer(U.FRAMEBUFFER,C.__webglFramebuffer[hB]),C.__webglDepthbuffer[hB]===void 0)C.__webglDepthbuffer[hB]=U.createRenderbuffer(),et(C.__webglDepthbuffer[hB],N,!1);else{let nB=N.stencilBuffer?U.DEPTH_STENCIL_ATTACHMENT:U.DEPTH_ATTACHMENT,$B=C.__webglDepthbuffer[hB];U.bindRenderbuffer(U.RENDERBUFFER,$B),U.framebufferRenderbuffer(U.FRAMEBUFFER,nB,U.RENDERBUFFER,$B)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(U.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(U.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=U.createRenderbuffer(),et(C.__webglDepthbuffer,N,!1);else{let nB=N.stencilBuffer?U.DEPTH_STENCIL_ATTACHMENT:U.DEPTH_ATTACHMENT,$B=C.__webglDepthbuffer;U.bindRenderbuffer(U.RENDERBUFFER,$B),U.framebufferRenderbuffer(U.FRAMEBUFFER,nB,U.RENDERBUFFER,$B)}t.bindFramebuffer(U.FRAMEBUFFER,null)}function ht(N,C,Q){let hB=i.get(N);C!==void 0&&CB(hB.__webglFramebuffer,N,N.texture,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,0),Q!==void 0&&ot(N)}function xt(N){let C=N.texture,Q=i.get(N),hB=i.get(C);N.addEventListener("dispose",b),q(N);let nB=N.textures,$B=N.isWebGLCubeRenderTarget===!0,fB=nB.length>1;if(fB||(hB.__webglTexture===void 0&&(hB.__webglTexture=U.createTexture()),hB.__version=C.version,n.memory.textures++),$B){Q.__webglFramebuffer=[];for(let tB=0;tB<6;tB++)if(C.mipmaps.length>0){Q.__webglFramebuffer[tB]=[];for(let UB=0;UB<C.mipmaps.length;UB++)Q.__webglFramebuffer[tB][UB]=U.createFramebuffer()}else Q.__webglFramebuffer[tB]=U.createFramebuffer()}else{if(C.mipmaps.length>0){Q.__webglFramebuffer=[];for(let tB=0;tB<C.mipmaps.length;tB++)Q.__webglFramebuffer[tB]=U.createFramebuffer()}else Q.__webglFramebuffer=U.createFramebuffer();if(fB)for(let tB=0,UB=nB.length;tB<UB;tB++){let xB=i.get(nB[tB]);xB.__webglTexture===void 0&&(xB.__webglTexture=U.createTexture(),n.memory.textures++)}if(N.samples>0&&qB(N)===!1){Q.__webglMultisampledFramebuffer=U.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(U.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let tB=0;tB<nB.length;tB++){let UB=nB[tB];Q.__webglColorRenderbuffer[tB]=U.createRenderbuffer(),U.bindRenderbuffer(U.RENDERBUFFER,Q.__webglColorRenderbuffer[tB]);let xB=s.convert(UB.format,UB.colorSpace),_=s.convert(UB.type),eB=M(UB.internalFormat,xB,_,UB.normalized,UB.colorSpace,N.isXRRenderTarget===!0),D=Ct(N);U.renderbufferStorageMultisample(U.RENDERBUFFER,D,eB,N.width,N.height),U.framebufferRenderbuffer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+tB,U.RENDERBUFFER,Q.__webglColorRenderbuffer[tB])}U.bindRenderbuffer(U.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=U.createRenderbuffer(),et(Q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(U.FRAMEBUFFER,null)}}if($B){t.bindTexture(U.TEXTURE_CUBE_MAP,hB.__webglTexture),jB(U.TEXTURE_CUBE_MAP,C);for(let tB=0;tB<6;tB++)if(C.mipmaps.length>0)for(let UB=0;UB<C.mipmaps.length;UB++)CB(Q.__webglFramebuffer[tB][UB],N,C,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+tB,UB);else CB(Q.__webglFramebuffer[tB],N,C,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+tB,0);k(C)?Z(U.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&U.texParameteri(U.TEXTURE_CUBE_MAP,U.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(fB){for(let tB=0,UB=nB.length;tB<UB;tB++){let xB=nB[tB],_=i.get(xB),eB=U.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(eB=N.isWebGL3DRenderTarget?U.TEXTURE_3D:U.TEXTURE_2D_ARRAY),t.bindTexture(eB,_.__webglTexture),jB(eB,xB),CB(Q.__webglFramebuffer,N,xB,U.COLOR_ATTACHMENT0+tB,eB,0),k(xB)&&Z(eB)}t.unbindTexture()}else{let tB=U.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(tB=N.isWebGL3DRenderTarget?U.TEXTURE_3D:U.TEXTURE_2D_ARRAY),t.bindTexture(tB,hB.__webglTexture),jB(tB,C),C.mipmaps.length>0)for(let UB=0;UB<C.mipmaps.length;UB++)CB(Q.__webglFramebuffer[UB],N,C,U.COLOR_ATTACHMENT0,tB,UB);else CB(Q.__webglFramebuffer,N,C,U.COLOR_ATTACHMENT0,tB,0);k(C)?Z(tB):C.mipmaps.length>0&&U.texParameteri(tB,U.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&ot(N)}function E(N){let C=N.textures;for(let Q=0,hB=C.length;Q<hB;Q++){let nB=C[Q];if(k(nB)&&nB.mipmapsAutoUpdate===!0){let $B=R(N),fB=i.get(nB).__webglTexture;t.bindTexture($B,fB),Z($B),t.unbindTexture()}}}let vt=[];function rt(N){if(N.samples>0){if(qB(N)===!1){let C=N.textures,Q=N.width,hB=N.height,nB=U.COLOR_BUFFER_BIT,$B=N.stencilBuffer?U.DEPTH_STENCIL_ATTACHMENT:U.DEPTH_ATTACHMENT,fB=i.get(N),tB=C.length>1;if(tB)for(let xB=0;xB<C.length;xB++)t.bindFramebuffer(U.FRAMEBUFFER,fB.__webglMultisampledFramebuffer),U.framebufferRenderbuffer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xB,U.RENDERBUFFER,null),t.bindFramebuffer(U.FRAMEBUFFER,fB.__webglFramebuffer),U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0+xB,U.TEXTURE_2D,null,0);t.bindFramebuffer(U.READ_FRAMEBUFFER,fB.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(U.DRAW_FRAMEBUFFER,fB.__webglFramebuffer[0]):t.bindFramebuffer(U.DRAW_FRAMEBUFFER,fB.__webglFramebuffer);for(let xB=0;xB<C.length;xB++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(nB|=U.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(nB|=U.STENCIL_BUFFER_BIT)),tB){U.framebufferRenderbuffer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.RENDERBUFFER,fB.__webglColorRenderbuffer[xB]);let _=i.get(C[xB]).__webglTexture;U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_,0)}U.blitFramebuffer(0,0,Q,hB,0,0,Q,hB,nB,U.NEAREST),A===!0&&(vt.length=0,vt.push(U.COLOR_ATTACHMENT0+xB),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&vt.push($B),U.invalidateFramebuffer(U.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(U.READ_FRAMEBUFFER,null),t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null),tB)for(let xB=0;xB<C.length;xB++){t.bindFramebuffer(U.FRAMEBUFFER,fB.__webglMultisampledFramebuffer),U.framebufferRenderbuffer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xB,U.RENDERBUFFER,fB.__webglColorRenderbuffer[xB]);let _=i.get(C[xB]).__webglTexture;t.bindFramebuffer(U.FRAMEBUFFER,fB.__webglFramebuffer),U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0+xB,U.TEXTURE_2D,_,0)}t.bindFramebuffer(U.DRAW_FRAMEBUFFER,fB.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&A){let C=N.stencilBuffer?U.DEPTH_STENCIL_ATTACHMENT:U.DEPTH_ATTACHMENT;U.invalidateFramebuffer(U.DRAW_FRAMEBUFFER,[C])}}}function Ct(N){return Math.min(e.maxSamples,N.samples)}function qB(N){let C=i.get(N);return N.samples>0&&B.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function yt(N){let C=n.render.frame;d.get(N)!==C&&(d.set(N,C),N.update())}function LB(N,C){let Q=N.colorSpace,hB=N.format,nB=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==_U&&Q!==Ye&&($t.getTransfer(Q)===bt?(hB!==se||nB!==Xi)&&QB("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",Q)),C}function PB(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(a.width=N.naturalWidth||N.width,a.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(a.width=N.displayWidth,a.height=N.displayHeight):(a.width=N.width,a.height=N.height),a}this.allocateTextureUnit=aB,this.resetTextureUnits=O,this.getTextureUnits=H,this.setTextureUnits=Y,this.setTexture2D=V,this.setTexture2DArray=iB,this.setTexture3D=dB,this.setTextureCube=AB,this.rebindTextures=ht,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=CB,this.useMultisampledRTT=qB,this.dispose=v}function e1(U,B){function t(i,e=Ye){let s,n=$t.getTransfer(e);if(i===Xi)return U.UNSIGNED_BYTE;if(i===Pa)return U.UNSIGNED_SHORT_4_4_4_4;if(i===wa)return U.UNSIGNED_SHORT_5_5_5_1;if(i===Co)return U.UNSIGNED_INT_5_9_9_9_REV;if(i===Ko)return U.UNSIGNED_INT_10F_11F_11F_REV;if(i===qo)return U.BYTE;if(i===fo)return U.SHORT;if(i===Os)return U.UNSIGNED_SHORT;if(i===La)return U.INT;if(i===wi)return U.UNSIGNED_INT;if(i===Qi)return U.FLOAT;if(i===Ii)return U.HALF_FLOAT;if(i===So)return U.ALPHA;if(i===bo)return U.RGB;if(i===se)return U.RGBA;if(i===Le)return U.DEPTH_COMPONENT;if(i===Qe)return U.DEPTH_STENCIL;if(i===Qa)return U.RED;if(i===Ya)return U.RED_INTEGER;if(i===gU)return U.RG;if(i===Da)return U.RG_INTEGER;if(i===BA)return U.RGBA_INTEGER;if(i===Yn||i===Dn||i===Br||i===tr)if(n===bt)if(s=B.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Yn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=B.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Yn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dn)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Br)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tA||i===iA||i===eA||i===UA)if(s=B.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tA)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===iA)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eA)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===UA)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sA||i===nA||i===rA||i===aA||i===AA||i===ir||i===dA)if(s=B.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sA||i===nA)return n===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===aA)return s.COMPRESSED_R11_EAC;if(i===AA)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ir)return s.COMPRESSED_RG11_EAC;if(i===dA)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oA||i===cA||i===hA||i===pA||i===lA||i===mA||i===uA||i===kA||i===xA||i===ZA||i===IA||i===$A||i===RA||i===MA)if(s=B.get("WEBGL_compressed_texture_astc"),s!==null){if(i===oA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ZA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===IA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$A)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===RA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===MA)return n===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gA||i===qA||i===fA)if(s=B.get("EXT_texture_compression_bptc"),s!==null){if(i===gA)return n===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qA)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fA)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===CA||i===KA||i===er||i===SA)if(s=B.get("EXT_texture_compression_rgtc"),s!==null){if(i===CA)return s.COMPRESSED_RED_RGTC1_EXT;if(i===KA)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===er)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===SA)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===PU?U.UNSIGNED_INT_24_8:U[i]!==void 0?U[i]:null}return{convert:t}}var U1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`,Yo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(B,t){if(this.texture===null){let i=new Sn(B.texture);(B.depthNear!==t.depthNear||B.depthFar!==t.depthFar)&&(this.depthNear=B.depthNear,this.depthFar=B.depthFar),this.texture=i}}getMesh(B){if(this.texture!==null&&this.mesh===null){let t=B.cameras[0].viewport,i=new Nt({vertexShader:U1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new NB(new Ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Do=class extends be{constructor(B,t){super();let i=this,e=null,s=1,n=null,r="local-floor",A=1,a=null,d=null,o=null,c=null,p=null,l=null,I=typeof XRWebGLBinding<"u",h=new Yo,m={},u=t.getContextAttributes(),k=null,Z=null,R=[],M=[],x=new pB,$=null,q=null,g=new Si;g.viewport=new ft;let f=new Si;f.viewport=new ft;let b=[g,f],J=new Oa,S=null,v=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let V=R[T];return V===void 0&&(V=new Ss,R[T]=V),V.getTargetRaySpace()},this.getControllerGrip=function(T){let V=R[T];return V===void 0&&(V=new Ss,R[T]=V),V.getGripSpace()},this.getHand=function(T){let V=R[T];return V===void 0&&(V=new Ss,R[T]=V),V.getHandSpace()};function j(T){let V=M.indexOf(T.inputSource);if(V===-1)return;let iB=R[V];iB!==void 0&&(iB.update(T.inputSource,T.frame,a||n),iB.dispatchEvent({type:T.type,data:T.inputSource}))}function X(){e.removeEventListener("select",j),e.removeEventListener("selectstart",j),e.removeEventListener("selectend",j),e.removeEventListener("squeeze",j),e.removeEventListener("squeezestart",j),e.removeEventListener("squeezeend",j),e.removeEventListener("end",X),e.removeEventListener("inputsourceschange",W);for(let T=0;T<R.length;T++){let V=M[T];V!==null&&(M[T]=null,R[T].disconnect(V))}S=null,v=null,h.reset();for(let T in m)delete m[T];if(B.setRenderTarget(k),p=null,c=null,o=null,e=null,Z=null,aB.stop(),i.isPresenting=!1,B.setPixelRatio($),B.setSize(x.width,x.height,!1),q!==null){let T=q.camera;T.fov=q.fov,T.zoom=q.zoom,T.updateProjectionMatrix(),q=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){s=T,i.isPresenting===!0&&QB("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){r=T,i.isPresenting===!0&&QB("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||n},this.setReferenceSpace=function(T){a=T},this.getBaseLayer=function(){return c!==null?c:p},this.getBinding=function(){return o===null&&I&&(o=new XRWebGLBinding(e,t)),o},this.getFrame=function(){return l},this.getSession=function(){return e},this.setSession=async function(T){if(e=T,e!==null){if(k=B.getRenderTarget(),e.addEventListener("select",j),e.addEventListener("selectstart",j),e.addEventListener("selectend",j),e.addEventListener("squeeze",j),e.addEventListener("squeezestart",j),e.addEventListener("squeezeend",j),e.addEventListener("end",X),e.addEventListener("inputsourceschange",W),u.xrCompatible!==!0&&await t.makeXRCompatible(),$=B.getPixelRatio(),B.getSize(x),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let iB=null,dB=null,AB=null;u.depth&&(AB=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,iB=u.stencil?Qe:Le,dB=u.stencil?PU:wi);let kB={colorFormat:t.RGBA8,depthFormat:AB,scaleFactor:s};o=this.getBinding(),c=o.createProjectionLayer(kB),e.updateRenderState({layers:[c]}),B.setPixelRatio(1),B.setSize(c.textureWidth,c.textureHeight,!1),Z=new Yt(c.textureWidth,c.textureHeight,{format:se,type:Xi,depthTexture:new xe(c.textureWidth,c.textureHeight,dB,void 0,void 0,void 0,void 0,void 0,void 0,iB),stencilBuffer:u.stencil,colorSpace:B.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let iB={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(e,t,iB),e.updateRenderState({baseLayer:p}),B.setPixelRatio(1),B.setSize(p.framebufferWidth,p.framebufferHeight,!1),Z=new Yt(p.framebufferWidth,p.framebufferHeight,{format:se,type:Xi,colorSpace:B.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}Z.isXRRenderTarget=!0,this.setFoveation(A),a=null,n=await e.requestReferenceSpace(r),aB.setContext(e),aB.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(e!==null)return e.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function W(T){for(let V=0;V<T.removed.length;V++){let iB=T.removed[V],dB=M.indexOf(iB);dB>=0&&(M[dB]=null,R[dB].disconnect(iB))}for(let V=0;V<T.added.length;V++){let iB=T.added[V],dB=M.indexOf(iB);if(dB===-1){for(let kB=0;kB<R.length;kB++)if(kB>=M.length){M.push(iB),dB=kB;break}else if(M[kB]===null){M[kB]=iB,dB=kB;break}if(dB===-1)break}let AB=R[dB];AB&&AB.connect(iB)}}function z(T,V){V===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(V.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(e===null)return;let V=T.near,iB=T.far;h.texture!==null&&(h.depthNear>0&&(V=h.depthNear),h.depthFar>0&&(iB=h.depthFar)),J.near=f.near=g.near=V,J.far=f.far=g.far=iB,(S!==J.near||v!==J.far)&&(e.updateRenderState({depthNear:J.near,depthFar:J.far}),S=J.near,v=J.far),J.layers.mask=T.layers.mask|6,g.layers.mask=J.layers.mask&-5,f.layers.mask=J.layers.mask&-3;let dB=T.parent,AB=J.cameras;z(J,dB);for(let kB=0;kB<AB.length;kB++)z(AB[kB],dB);J.projectionMatrix.copy(g.projectionMatrix),J.projectionMatrixInverse.copy(g.projectionMatrixInverse),q===null&&T.isPerspectiveCamera&&(q={camera:T,fov:T.fov,zoom:T.zoom}),O(T,J,dB)};function O(T,V,iB){iB===null?T.matrix.copy(V.matrixWorld):(T.matrix.copy(iB.matrixWorld),T.matrix.invert(),T.matrix.multiply(V.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(V.projectionMatrix),T.projectionMatrixInverse.copy(V.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=ma*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(c===null&&p===null))return A},this.setFoveation=function(T){A=T,c!==null&&(c.fixedFoveation=T),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=T)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(J)},this.getCameraTexture=function(T){return m[T]};let H=null;function Y(T,V){if(d=V.getViewerPose(a||n),l=V,d!==null){let iB=d.views;p!==null&&(B.setRenderTargetFramebuffer(Z,p.framebuffer),B.setRenderTarget(Z));let dB=!1;iB.length!==J.cameras.length&&(J.cameras.length=0,dB=!0);for(let cB=0;cB<iB.length;cB++){let jB=iB[cB],XB=null;if(p!==null)XB=p.getViewport(jB);else{let oB=o.getViewSubImage(c,jB);XB=oB.viewport,cB===0&&(B.setRenderTargetTextures(Z,oB.colorTexture,oB.depthStencilTexture),B.setRenderTarget(Z))}let BB=b[cB];BB===void 0&&(BB=new Si,BB.layers.enable(cB),BB.viewport=new ft,b[cB]=BB),BB.matrix.fromArray(jB.transform.matrix),BB.matrix.decompose(BB.position,BB.quaternion,BB.scale),BB.projectionMatrix.fromArray(jB.projectionMatrix),BB.projectionMatrixInverse.copy(BB.projectionMatrix).invert(),BB.viewport.set(XB.x,XB.y,XB.width,XB.height),cB===0&&(J.matrix.copy(BB.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),dB===!0&&J.cameras.push(BB)}let AB=e.enabledFeatures;if(AB&&AB.includes("depth-sensing")&&e.depthUsage=="gpu-optimized"&&I){o=i.getBinding();let cB=o.getDepthInformation(iB[0]);cB&&cB.isValid&&cB.texture&&h.init(cB,e.renderState)}if(AB&&AB.includes("camera-access")&&I){B.state.unbindTexture(),o=i.getBinding();for(let cB=0;cB<iB.length;cB++){let jB=iB[cB].camera;if(jB){let XB=m[jB];XB||(XB=new Sn,m[jB]=XB);let BB=o.getCameraImage(jB);XB.sourceTexture=BB}}}}for(let iB=0;iB<R.length;iB++){let dB=M[iB],AB=R[iB];dB!==null&&AB!==void 0&&AB.update(dB,V,a||n)}H&&H(T,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),l=null}let aB=new pp;aB.setAnimationLoop(Y),this.setAnimationLoop=function(T){H=T},this.dispose=function(){}}},n1=new Ut,Mp=new nt;Mp.set(-1,0,0,0,1,0,0,0,1);function r1(U,B){function t(h,m){h.matrixAutoUpdate===!0&&h.updateMatrix(),m.value.copy(h.matrix)}function i(h,m){m.color.getRGB(h.fogColor.value,yo(U)),m.isFog?(h.fogNear.value=m.near,h.fogFar.value=m.far):m.isFogExp2&&(h.fogDensity.value=m.density)}function e(h,m,u,k,Z){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(h,m):m.isMeshLambertMaterial?(s(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(h,m),o(h,m)):m.isMeshPhongMaterial?(s(h,m),d(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(h,m),c(h,m),m.isMeshPhysicalMaterial&&p(h,m,Z)):m.isMeshMatcapMaterial?(s(h,m),l(h,m)):m.isMeshDepthMaterial?s(h,m):m.isMeshDistanceMaterial?(s(h,m),I(h,m)):m.isMeshNormalMaterial?s(h,m):m.isLineBasicMaterial?(n(h,m),m.isLineDashedMaterial&&r(h,m)):m.isPointsMaterial?A(h,m,u,k):m.isSpriteMaterial?a(h,m):m.isShadowMaterial?(h.color.value.copy(m.color),h.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(h,m){h.opacity.value=m.opacity,m.color&&h.diffuse.value.copy(m.color),m.emissive&&h.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.bumpMap&&(h.bumpMap.value=m.bumpMap,t(m.bumpMap,h.bumpMapTransform),h.bumpScale.value=m.bumpScale,m.side===Lt&&(h.bumpScale.value*=-1)),m.normalMap&&(h.normalMap.value=m.normalMap,t(m.normalMap,h.normalMapTransform),h.normalScale.value.copy(m.normalScale),m.side===Lt&&h.normalScale.value.negate()),m.displacementMap&&(h.displacementMap.value=m.displacementMap,t(m.displacementMap,h.displacementMapTransform),h.displacementScale.value=m.displacementScale,h.displacementBias.value=m.displacementBias),m.emissiveMap&&(h.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,h.emissiveMapTransform)),m.specularMap&&(h.specularMap.value=m.specularMap,t(m.specularMap,h.specularMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);let u=B.get(m),k=u.envMap,Z=u.envMapRotation;k&&(h.envMap.value=k,h.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(Z)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Mp),h.reflectivity.value=m.reflectivity,h.ior.value=m.ior,h.refractionRatio.value=m.refractionRatio),m.lightMap&&(h.lightMap.value=m.lightMap,h.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,h.lightMapTransform)),m.aoMap&&(h.aoMap.value=m.aoMap,h.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,h.aoMapTransform))}function n(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform))}function r(h,m){h.dashSize.value=m.dashSize,h.totalSize.value=m.dashSize+m.gapSize,h.scale.value=m.scale}function A(h,m,u,k){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.size.value=m.size*u,h.scale.value=k*.5,m.map&&(h.map.value=m.map,t(m.map,h.uvTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function a(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.rotation.value=m.rotation,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function d(h,m){h.specular.value.copy(m.specular),h.shininess.value=Math.max(m.shininess,1e-4)}function o(h,m){m.gradientMap&&(h.gradientMap.value=m.gradientMap)}function c(h,m){h.metalness.value=m.metalness,m.metalnessMap&&(h.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,h.metalnessMapTransform)),h.roughness.value=m.roughness,m.roughnessMap&&(h.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,h.roughnessMapTransform)),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)}function p(h,m,u){h.ior.value=m.ior,m.diffuseRoughness>0&&(h.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),m.sheen>0&&(h.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),h.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(h.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,h.sheenColorMapTransform)),m.sheenRoughnessMap&&(h.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,h.sheenRoughnessMapTransform))),m.clearcoat>0&&(h.clearcoat.value=m.clearcoat,h.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(h.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,h.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(h.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Lt&&h.clearcoatNormalScale.value.negate())),m.dispersion>0&&(h.dispersion.value=m.dispersion),m.retroreflectivity>0&&(h.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(h.iridescence.value=m.iridescence,h.iridescenceIOR.value=m.iridescenceIOR,h.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(h.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,h.iridescenceMapTransform)),m.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),m.transmission>0&&(h.transmission.value=m.transmission,h.transmissionSamplerMap.value=u.texture,h.transmissionSamplerSize.value.set(u.width,u.height),m.transmissionMap&&(h.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,h.transmissionMapTransform)),h.thickness.value=m.thickness,m.thicknessMap&&(h.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=m.attenuationDistance,h.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(h.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(h.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=m.specularIntensity,h.specularColor.value.copy(m.specularColor),m.specularColorMap&&(h.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,h.specularColorMapTransform)),m.specularIntensityMap&&(h.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,h.specularIntensityMapTransform))}function l(h,m){m.matcap&&(h.matcap.value=m.matcap)}function I(h,m){let u=B.get(m).light;h.referencePosition.value.setFromMatrixPosition(u.matrixWorld),h.nearDistance.value=u.shadow.camera.near,h.farDistance.value=u.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:e}}function a1(U,B,t,i){let e={},s={};function n(u,k){let Z=k.program;i.uniformBlockBinding(u,Z,e[u.id])}function r(u,k){let Z=e[u.id];Z===void 0&&(l(u),Z=A(u),e[u.id]=Z,u.addEventListener("dispose",h));let R=k.program;i.updateUBOMapping(u,R);let M=B.render.frame;s[u.id]!==M&&(a(u),s[u.id]=M)}function A(u){let k=U.createBuffer(),Z=u.__size,R=u.usage;return U.bindBuffer(U.UNIFORM_BUFFER,k),U.bufferData(U.UNIFORM_BUFFER,Z,R),U.bindBuffer(U.UNIFORM_BUFFER,null),k}function a(u){let k=e[u.id],Z=u.uniforms,R=u.__cache;U.bindBuffer(U.UNIFORM_BUFFER,k);for(let M=0,x=Z.length;M<x;M++){let $=Z[M];if(Array.isArray($))for(let q=0,g=$.length;q<g;q++)d($[q],M,q,R);else d($,M,0,R)}U.bindBuffer(U.UNIFORM_BUFFER,null)}function d(u,k,Z,R){if(c(u,k,Z,R)===!0){let M=u.__offset,x=u.value;if(Array.isArray(x)){let $=0;for(let q=0;q<x.length;q++){let g=x[q],f=I(g,!0);o(g,u.__data,$),$+=f.storage/Float32Array.BYTES_PER_ELEMENT}}else o(x,u.__data,0);U.bufferSubData(U.UNIFORM_BUFFER,M,u.__data)}}function o(u,k,Z){typeof u=="number"||typeof u=="boolean"?k[Z]=u:u.isMatrix3?(k[Z]=u.elements[0],k[Z+1]=u.elements[1],k[Z+2]=u.elements[2],k[Z+3]=0,k[Z+4]=u.elements[3],k[Z+5]=u.elements[4],k[Z+6]=u.elements[5],k[Z+7]=0,k[Z+8]=u.elements[6],k[Z+9]=u.elements[7],k[Z+10]=u.elements[8],k[Z+11]=0):ArrayBuffer.isView(u)?k.set(u.subarray(0,k.length-Z),Z):u.toArray(k,Z)}function c(u,k,Z,R){let M=u.value,x=k+"_"+Z;if(Array.isArray(M)){R[x]===void 0&&(R[x]=[]);let $=R[x],q=!1;for(let g=0;g<M.length;g++)p(M[g],$,g)===!0&&(q=!0);return q}return p(M,R,x)}function p(u,k,Z){if(k[Z]===void 0)return typeof u=="number"||typeof u=="boolean"?k[Z]=u:ArrayBuffer.isView(u)?k[Z]=u.slice():k[Z]=u.clone(),!0;{let R=k[Z];if(typeof u=="number"||typeof u=="boolean"){if(R!==u)return k[Z]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(R.equals(u)===!1)return R.copy(u),!0}}return!1}function l(u){let k=u.uniforms,Z=0,R=16;for(let x=0,$=k.length;x<$;x++){let q=Array.isArray(k[x])?k[x]:[k[x]];for(let g=0,f=q.length;g<f;g++){let b=q[g],J=Array.isArray(b.value)?b.value:[b.value],S=Array.isArray(k[x])||Array.isArray(b.value),v=Z;for(let X=0,W=J.length;X<W;X++){let z=J[X],O=I(z,S),H=Z%R,Y=H%O.boundary,aB=H+Y;Z+=Y,aB!==0&&R-aB<O.storage&&(Z+=R-aB),X===0&&(v=Z),Z+=O.storage}let j=b.type==="int"?Int32Array:b.type==="uint"?Uint32Array:Float32Array;b.__data=new j((Z-v)/Float32Array.BYTES_PER_ELEMENT),b.__offset=v}}let M=Z%R;return M>0&&(Z+=R-M),u.__size=Z,u.__cache={},this}function I(u,k){let Z={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(Z.boundary=4,Z.storage=4):u.isVector2?(Z.boundary=8,Z.storage=8):u.isVector3||u.isColor?(Z.boundary=16,Z.storage=12):u.isVector4?(Z.boundary=16,Z.storage=16):u.isMatrix3?(Z.boundary=16,Z.storage=48):u.isMatrix4?(Z.boundary=16,Z.storage=64):u.isTexture?QB("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(Z.boundary=16,Z.storage=u.byteLength):QB("WebGLRenderer: Unsupported uniform value type.",u),k===!0&&(Z.boundary=16,Z.storage=Math.ceil(Z.storage/16)*16),Z}function h(u){let k=u.target;k.removeEventListener("dispose",h),U.deleteBuffer(e[k.id]),delete e[k.id],delete s[k.id]}function m(){for(let u in e)U.deleteBuffer(e[u]);e={},s={}}return{bind:n,update:r,dispose:m}}var A1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Je=null;function d1(){return Je===null&&(Je=new uU(A1,16,16,gU,Ii),Je.name="DFG_LUT",Je.minFilter=li,Je.magFilter=li,Je.wrapS=Se,Je.wrapT=Se,Je.generateMipmaps=!1,Je.needsUpdate=!0),Je}var GA=class{constructor(B={}){let{canvas:t=G0(),context:i=null,depth:e=!0,stencil:s=!1,alpha:n=!1,antialias:r=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:a=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:o=!1,reversedDepthBuffer:c=!1,outputBufferType:p=Xi}=B;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=n;let I=p,h=new Set([BA,Da,Ya]),m=new Set([Xi,wi,Os,PU,Pa,wa]),u=new Uint32Array(4),k=new Int32Array(4),Z={textures:[],min:[],max:[],resolution:[]},R=null,M=null,x=[],$=[],q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ue,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,f=!1,b=null,J=null,S=null,v=null;this._outputColorSpace=Ki;let j=0,X=0,W=null,z=-1,O=null,H=new ft,Y=new ft,aB=null,T=new VB(0),V=0,iB=t.width,dB=t.height,AB=1,kB=null,wB=null,cB=new ft(0,0,iB,dB),jB=new ft(0,0,iB,dB),XB=!1,BB=new kU,oB=new Za,rB=!1,JB=!1,CB=new Ut,et=new F,vB=new ft,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function xt(){return W===null?AB:1}let E=i;function vt(K,G){return t.getContext(K,G)}let rt,Ct,qB,yt,LB,PB,N,C,Q,hB,nB,$B,fB,tB,UB,xB,_,eB,D,RB,uB,MB,FB;try{let K={alpha:!0,depth:e,stencil:s,antialias:r,premultipliedAlpha:A,preserveDrawingBuffer:a,powerPreference:d,failIfMajorPerformanceCaveat:o};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wa}`),t.addEventListener("webglcontextlost",TB,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",SB,!1),E===null){let G="webgl2";if(E=vt(G,K),E===null)throw vt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(K){throw t.removeEventListener("webglcontextlost",TB,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",SB,!1),tt("WebGLRenderer: "+K.message),K}function dt(){rt=new IZ(E),rt.init(),uB=new e1(E,rt),Ct=new dZ(E,rt,B,uB),qB=new t1(E,rt),Ct.reversedDepthBuffer&&c&&qB.buffers.depth.setReversed(!0),J=E.createFramebuffer(),S=E.createFramebuffer(),v=E.createFramebuffer(),yt=new MZ(E),LB=new OI,PB=new i1(E,rt,qB,LB,Ct,uB,yt),N=new ZZ(g),C=new qk(E),MB=new aZ(E,C),Q=new $Z(E,C,yt,MB),hB=new qZ(E,Q,C,MB,yt),eB=new gZ(E,Ct,PB),UB=new oZ(LB),nB=new yI(g,N,rt,Ct,MB,UB),$B=new r1(g,LB),fB=new vI,tB=new PI(rt),_=new rZ(g,N,qB,hB,l,A),xB=new B1(g,hB,Ct),FB=new a1(E,yt,Ct,qB),D=new AZ(E,rt,yt),RB=new RZ(E,rt,yt),yt.programs=nB.programs,g.capabilities=Ct,g.extensions=rt,g.properties=LB,g.renderLists=fB,g.shadowMap=xB,g.state=qB,g.info=yt}I!==Xi&&(q=new CZ(I,t.width,t.height,r,e,s));let mB=new Do(g,E);this.xr=mB,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let K=rt.get("WEBGL_lose_context");K&&K.loseContext()},this.forceContextRestore=function(){let K=rt.get("WEBGL_lose_context");K&&K.restoreContext()},this.getPixelRatio=function(){return AB},this.setPixelRatio=function(K){K!==void 0&&(AB=K,this.setSize(iB,dB,!1))},this.getSize=function(K){return K.set(iB,dB)},this.setSize=function(K,G,w=!0){if(mB.isPresenting){QB("WebGLRenderer: Can't change size while VR device is presenting.");return}iB=K,dB=G,t.width=Math.floor(K*AB),t.height=Math.floor(G*AB),w===!0&&(t.style.width=K+"px",t.style.height=G+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,K,G)},this.getDrawingBufferSize=function(K){return K.set(iB*AB,dB*AB).floor()},this.setDrawingBufferSize=function(K,G,w){iB=K,dB=G,AB=w,t.width=Math.floor(K*w),t.height=Math.floor(G*w),this.setViewport(0,0,K,G)},this.setEffects=function(K){if(I===Xi){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(K){for(let G=0;G<K.length;G++)if(K[G].isOutputPass===!0){QB("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(K||[])},this.getCurrentViewport=function(K){return K.copy(H)},this.getViewport=function(K){return K.copy(cB)},this.setViewport=function(K,G,w,L){K.isVector4?cB.set(K.x,K.y,K.z,K.w):cB.set(K,G,w,L),qB.viewport(H.copy(cB).multiplyScalar(xt()).round())},this.getScissor=function(K){return K.copy(jB)},this.setScissor=function(K,G,w,L){K.isVector4?jB.set(K.x,K.y,K.z,K.w):jB.set(K,G,w,L),qB.scissor(Y.copy(jB).multiplyScalar(xt()).round())},this.getScissorTest=function(){return XB},this.setScissorTest=function(K){qB.setScissorTest(XB=K)},this.setOpaqueSort=function(K){kB=K},this.setTransparentSort=function(K){wB=K},this.getClearColor=function(K){return K.copy(_.getClearColor())},this.setClearColor=function(){_.setClearColor(...arguments)},this.getClearAlpha=function(){return _.getClearAlpha()},this.setClearAlpha=function(){_.setClearAlpha(...arguments)},this.clear=function(K=!0,G=!0,w=!0){let L=0;if(K){let P=!1;if(W!==null){let IB=W.texture.format;P=h.has(IB)}if(P){let IB=W.texture.type,yB=m.has(IB),KB=_.getClearColor(),zB=_.getClearAlpha(),HB=KB.r,at=KB.g,Zt=KB.b;yB?(u[0]=HB,u[1]=at,u[2]=Zt,u[3]=zB,E.clearBufferuiv(E.COLOR,0,u)):(k[0]=HB,k[1]=at,k[2]=Zt,k[3]=zB,E.clearBufferiv(E.COLOR,0,k))}else L|=E.COLOR_BUFFER_BIT}G&&(L|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),w&&(L|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&E.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(K){K.setRenderer(this),b=K},this.dispose=function(){t.removeEventListener("webglcontextlost",TB,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",SB,!1),_.dispose(),fB.dispose(),tB.dispose(),PB.dispose(),LB.dispose(),N.dispose(),hB.dispose(),Q.dispose(),MB.dispose(),FB.dispose(),nB.dispose(),mB.dispose(),mB.removeEventListener("sessionstart",kr),mB.removeEventListener("sessionend",en),Xe.stop()};function TB(K){K.preventDefault(),_o("WebGLRenderer: Context Lost."),f=!0}function st(){_o("WebGLRenderer: Context Restored."),f=!1;let K=yt.autoReset,G=xB.enabled,w=xB.autoUpdate,L=xB.needsUpdate,P=xB.type;dt(),yt.autoReset=K,xB.enabled=G,xB.autoUpdate=w,xB.needsUpdate=L,xB.type=P}function SB(K){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",K.statusMessage)}function gt(K){let G=K.target;G.removeEventListener("dispose",gt),Tt(G)}function Tt(K){Di(K),LB.remove(K)}function Di(K){let G=LB.get(K).programs;G!==void 0&&(G.forEach(function(w){nB.releaseProgram(w)}),K.isShaderMaterial&&nB.releaseShaderCache(K))}this.renderBufferDirect=function(K,G,w,L,P,IB){G===null&&(G=ot);let yB=P.isMesh&&P.matrixWorld.determinantAffine()<0,KB=YB(K,G,w,L,P);qB.setMaterial(L,yB);let zB=w.index,HB=1;if(L.wireframe===!0){if(zB=Q.getWireframeAttribute(w),zB===void 0)return;HB=2}let at=w.drawRange,Zt=w.attributes.position,OB=at.start*HB,It=(at.start+at.count)*HB;IB!==null&&(OB=Math.max(OB,IB.start*HB),It=Math.min(It,(IB.start+IB.count)*HB)),zB!==null?(OB=Math.max(OB,0),It=Math.min(It,zB.count)):Zt!=null&&(OB=Math.max(OB,0),It=Math.min(It,Zt.count));let Pt=It-OB;if(Pt<0||Pt===1/0)return;MB.setup(P,L,KB,w,zB);let Ft,_t=D;if(zB!==null&&(Ft=C.get(zB),_t=RB,_t.setIndex(Ft)),P.isMesh)L.wireframe===!0?(qB.setLineWidth(L.wireframeLinewidth*xt()),_t.setMode(E.LINES)):_t.setMode(E.TRIANGLES);else if(P.isLine){let ui=L.linewidth;ui===void 0&&(ui=1),qB.setLineWidth(ui*xt()),P.isLineSegments?_t.setMode(E.LINES):P.isLineLoop?_t.setMode(E.LINE_LOOP):_t.setMode(E.LINE_STRIP)}else P.isPoints?_t.setMode(E.POINTS):P.isSprite&&_t.setMode(E.TRIANGLES);if(P.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))_t.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let ui=P._multiDrawStarts,WB=P._multiDrawCounts,fi=P._multiDrawCount,Kt=zB?C.get(zB).bytesPerElement:1,SU=LB.get(L).currentProgram.getUniforms();for(let ki=0;ki<fi;ki++)SU.setValue(E,"_gl_DrawID",ki),_t.render(ui[ki]/Kt,WB[ki])}else if(P.isInstancedMesh)_t.renderInstances(OB,Pt,P.count);else if(w.isInstancedBufferGeometry){let ui=w._maxInstanceCount!==void 0?w._maxInstanceCount:1/0,WB=Math.min(w.instanceCount,ui);_t.renderInstances(OB,Pt,WB)}else _t.render(OB,Pt)};function KU(K,G,w,L){b!==null&&K.isNodeMaterial&&b.setObject(L,K),rB===!0&&UB.setState(K,w,!1),K.transparent===!0&&K.side===Rt&&K.forceSinglePass===!1?(K.side=Lt,K.needsUpdate=!0,nU(K,G,L),K.side=MU,K.needsUpdate=!0,nU(K,G,L),K.side=Rt):nU(K,G,L)}this.compile=function(K,G,w=null){w===null&&(w=K),b!==null&&b.renderStart(K,G,w),M=tB.get(w),M.init(G),$.push(M),w.traverseVisible(function(P){P.isLight&&P.layers.test(G.layers)&&(M.pushLight(P),P.castShadow&&M.pushShadow(P))}),K!==w&&K.traverseVisible(function(P){P.isLight&&P.layers.test(G.layers)&&(M.pushLight(P),P.castShadow&&M.pushShadow(P))}),M.setupLights(),b!==null&&b.updateLights(M.state.lightsArray),JB=this.localClippingEnabled,rB=UB.init(this.clippingPlanes,JB),rB===!0&&UB.setGlobalState(this.clippingPlanes,G),b!==null&&xB.render(M.state.shadowsArray,w,G);let L=new Set;return K.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let IB=P.material;if(IB)if(Array.isArray(IB))for(let yB=0;yB<IB.length;yB++){let KB=IB[yB];KU(KB,w,G,P),L.add(KB)}else KU(IB,w,G,P),L.add(IB)}),M=$.pop(),b!==null&&b.renderEnd(),L},this.compileAsync=function(K,G,w=null){let L=this.compile(K,G,w);return new Promise(P=>{function IB(){if(L.forEach(function(yB){let zB=LB.get(yB).currentProgram;(zB===void 0||zB.isReady())&&L.delete(yB)}),L.size===0){P(K);return}setTimeout(IB,10)}rt.get("KHR_parallel_shader_compile")!==null?IB():setTimeout(IB,10)})};let Bs=null;function UU(K){Bs&&Bs(K)}function kr(){Xe.stop()}function en(){Xe.start()}let Xe=new pp;Xe.setAnimationLoop(UU),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(K){Bs=K,mB.setAnimationLoop(K),K===null?Xe.stop():Xe.start()},mB.addEventListener("sessionstart",kr),mB.addEventListener("sessionend",en),this.render=function(K,G){if(G!==void 0&&G.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;b!==null&&b.renderStart(K,G);let w=mB.enabled===!0&&mB.isPresenting===!0,L=q!==null&&(W===null||w)&&q.begin(g,W);if(K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),mB.enabled===!0&&mB.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(mB.cameraAutoUpdate===!0&&mB.updateCamera(G),G=mB.getCamera()),K.isScene===!0&&K.onBeforeRender(g,K,G,W),M=tB.get(K,$.length),M.init(G),M.state.textureUnits=PB.getTextureUnits(),$.push(M),CB.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?oB.setFromArrayCamera(G):BB.setFromProjectionMatrix(CB,te,G.reversedDepth),JB=this.localClippingEnabled,rB=UB.init(this.clippingPlanes,JB),R=fB.get(K,x.length),R.init(),x.push(R),this.info.render.frame++,mB.enabled===!0&&mB.isPresenting===!0){let yB=g.xr.getDepthSensingMesh();yB!==null&&sU(yB,G,-1/0,g.sortObjects)}sU(K,G,0,g.sortObjects),R.finish(),b!==null&&b.updateLights(M.state.lightsArray),g.sortObjects===!0&&R.sort(kB,wB),ht=mB.enabled===!1||mB.isPresenting===!1||mB.hasDepthSensing()===!1,ht&&_.addToRenderList(R,K),this.info.autoReset===!0&&this.info.reset(),rB===!0&&UB.beginShadows();let P=M.state.shadowsArray;if(xB.render(P,K,G),rB===!0&&UB.endShadows(),(L&&q.hasRenderPass())===!1){let yB=R.opaque,KB=R.transmissive;if(M.setupLights(),G.isArrayCamera){let zB=G.cameras;if(KB.length>0)for(let HB=0,at=zB.length;HB<at;HB++){let Zt=zB[HB];ts(yB,KB,K,Zt)}ht&&_.render(K);for(let HB=0,at=zB.length;HB<at;HB++){let Zt=zB[HB];Un(R,K,Zt,Zt.viewport)}}else KB.length>0&&ts(yB,KB,K,G),ht&&_.render(K),Un(R,K,G)}W!==null&&X===0&&(PB.updateMultisampleRenderTarget(W),PB.updateRenderTargetMipmap(W)),L&&q.end(g),K.isScene===!0&&K.onAfterRender(g,K,G),MB.resetDefaultState(),z=-1,O=null,$.pop(),$.length>0?(M=$[$.length-1],PB.setTextureUnits(M.state.textureUnits),rB===!0&&UB.setGlobalState(g.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,b!==null&&b.renderEnd()};function sU(K,G,w,L){if(K.visible===!1)return;if(K.layers.test(G.layers)){if(K.isGroup)w=K.renderOrder;else if(K.isLOD)K.autoUpdate===!0&&K.update(G);else if(K.isLight)M.pushLight(K),K.castShadow&&M.pushShadow(K);else if(K.isSprite){let yB=G.isArrayCamera?oB:BB;if(!K.frustumCulled||K.intersectsFrustum(yB)){L&&vB.setFromMatrixPosition(K.matrixWorld).applyMatrix4(CB);let KB=hB.update(K),zB=K.material;zB.visible&&R.push(K,KB,zB,w,vB.z,null,G)}}else if(K.isMesh||K.isLine||K.isPoints){let yB=G.isArrayCamera?oB:BB;if(!K.frustumCulled||K.intersectsFrustum(yB)){let KB=hB.update(K),zB=K.material;if(L&&(K.boundingSphere!==void 0?(K.boundingSphere===null&&K.computeBoundingSphere(),vB.copy(K.boundingSphere.center)):(KB.boundingSphere===null&&KB.computeBoundingSphere(),vB.copy(KB.boundingSphere.center)),vB.applyMatrix4(K.matrixWorld).applyMatrix4(CB)),Array.isArray(zB)){let HB=KB.groups;for(let at=0,Zt=HB.length;at<Zt;at++){let OB=HB[at],It=zB[OB.materialIndex];It&&It.visible&&R.push(K,KB,It,w,vB.z,OB,G)}}else zB.visible&&R.push(K,KB,zB,w,vB.z,null,G)}}}let IB=K.children;for(let yB=0,KB=IB.length;yB<KB;yB++)sU(IB[yB],G,w,L)}function Un(K,G,w,L){let{opaque:P,transmissive:IB,transparent:yB}=K;M.setupLightsView(w),rB===!0&&UB.setGlobalState(g.clippingPlanes,w),L&&qB.viewport(H.copy(L)),P.length>0&&Ae(P,G,w),IB.length>0&&Ae(IB,G,w),yB.length>0&&Ae(yB,G,w),qB.buffers.depth.setTest(!0),qB.buffers.depth.setMask(!0),qB.buffers.color.setMask(!0),qB.setPolygonOffset(!1)}function ts(K,G,w,L){if((w.isScene===!0?w.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[L.id]===void 0){let OB=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[L.id]=new Yt(1,1,{generateMipmaps:!0,type:OB?Ii:Xi,minFilter:Ie,samples:Math.max(4,Ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}let IB=M.state.transmissionRenderTarget[L.id],yB=L.viewport||H;IB.setSize(yB.z*g.transmissionResolutionScale,yB.w*g.transmissionResolutionScale);let KB=g.getRenderTarget(),zB=g.getActiveCubeFace(),HB=g.getActiveMipmapLevel();g.setRenderTarget(IB),g.getClearColor(T),V=g.getClearAlpha(),V<1&&g.setClearColor(16777215,.5),g.clear(),ht&&_.render(w);let at=g.toneMapping;g.toneMapping=Ue;let Zt=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),M.setupLightsView(L),rB===!0&&UB.setGlobalState(g.clippingPlanes,L),Ae(K,w,L),PB.updateMultisampleRenderTarget(IB),PB.updateRenderTargetMipmap(IB),rt.has("WEBGL_multisampled_render_to_texture")===!1){let OB=!1;for(let It=0,Pt=G.length;It<Pt;It++){let Ft=G[It],{object:_t,geometry:ui,material:WB,group:fi}=Ft;if(WB.side===Rt&&_t.layers.test(L.layers)){let Kt=WB.side;WB.side=Lt,WB.needsUpdate=!0,xr(_t,w,L,ui,WB,fi),WB.side=Kt,WB.needsUpdate=!0,OB=!0}}OB===!0&&(PB.updateMultisampleRenderTarget(IB),PB.updateRenderTargetMipmap(IB))}g.setRenderTarget(KB,zB,HB),g.setClearColor(T,V),Zt!==void 0&&(L.viewport=Zt),g.toneMapping=at}function Ae(K,G,w){let L=G.isScene===!0?G.overrideMaterial:null;for(let P=0,IB=K.length;P<IB;P++){let yB=K[P],{object:KB,geometry:zB,group:HB}=yB,at=yB.material;at.allowOverride===!0&&L!==null&&(at=L),KB.layers.test(w.layers)&&xr(KB,G,w,zB,at,HB)}}function xr(K,G,w,L,P,IB){b!==null&&P.isNodeMaterial&&b.setObject(K,P),K.onBeforeRender(g,G,w,L,P,IB),K.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,K.matrixWorld),K.normalMatrix.getNormalMatrix(K.modelViewMatrix),P.onBeforeRender(g,G,w,L,K,IB),P.transparent===!0&&P.side===Rt&&P.forceSinglePass===!1?(P.side=Lt,P.needsUpdate=!0,g.renderBufferDirect(w,G,L,P,K,IB),P.side=MU,P.needsUpdate=!0,g.renderBufferDirect(w,G,L,P,K,IB),P.side=Rt):g.renderBufferDirect(w,G,L,P,K,IB),K.onAfterRender(g,G,w,L,P,IB)}function is(K){let G=0;for(let w of K)w.texture!==null&&G++;return G}function nU(K,G,w){G.isScene!==!0&&(G=ot);let L=LB.get(K),P=M.state.lights,IB=M.state.shadowsArray,yB=P.state.version,KB=nB.getParameters(K,P.state,IB,G,w,M.state.lightProbeGridArray),zB=nB.getProgramCacheKey(KB),HB=L.programs;L.environment=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,L.fog=G.fog;let at=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap;L.envMap=N.get(K.envMap||L.environment,at),L.envMapRotation=L.environment!==null&&K.envMap===null?G.environmentRotation:K.envMapRotation,HB===void 0&&(K.addEventListener("dispose",gt),HB=new Map,L.programs=HB,L.programVariants=new Map);let Zt=HB.get(zB);if(Zt!==void 0){if(L.currentProgram===Zt&&L.lightsStateVersion===yB)return gB(K,KB),Zt}else KB.uniforms=nB.getUniforms(K),b!==null&&K.isNodeMaterial&&b.build(K,w,KB),K.onBeforeCompile(KB,g),Zt=nB.acquireProgram(KB,zB),HB.set(zB,Zt),L.uniforms=KB.uniforms;let OB=L.uniforms;return(!K.isShaderMaterial&&!K.isRawShaderMaterial||K.clipping===!0)&&(OB.clippingPlanes=UB.uniform),gB(K,KB),L.needsLights=bB(K),L.lightsStateVersion=yB,L.needsLights&&(OB.ambientLightColor.value=P.state.ambient,OB.lightProbe.value=P.state.probe,OB.sunLights.value=P.state.sun,OB.sunLightShadows.value=P.state.sunShadow,OB.directionalLights.value=P.state.directional,OB.directionalLightShadows.value=P.state.directionalShadow,OB.spotLights.value=P.state.spot,OB.spotLightShadows.value=P.state.spotShadow,OB.rectAreaLights.value=P.state.rectArea,OB.ltc_1.value=P.state.rectAreaLTC1,OB.ltc_2.value=P.state.rectAreaLTC2,OB.pointLights.value=P.state.point,OB.pointLightShadows.value=P.state.pointShadow,OB.hemisphereLights.value=P.state.hemi,OB.sunShadowMatrix.value=P.state.sunShadowMatrix,OB.sunShadowCascade.value=P.state.sunShadowCascade,OB.directionalShadowMatrix.value=P.state.directionalShadowMatrix,OB.spotLightMatrix.value=P.state.spotLightMatrix,OB.spotLightMap.value=P.state.spotLightMap,OB.pointShadowMatrix.value=P.state.pointShadowMatrix),L.numLightProbeGrids=is(M.state.lightProbeGridArray),L.currentProgram=Zt,L.uniformsList=null,Zt}function y(K,G,w,L,P){let IB=LB.get(K),yB=IB.currentProgram.id+","+L+","+P,KB=IB.programVariants.get(yB);return KB===void 0?(KB=nU(K,G,w),IB.programVariants.set(yB,KB)):(IB.currentProgram=KB,IB.uniformsList=null,IB.outputColorSpace=L,IB.toneMapping=P),KB}function lB(K){if(K.uniformsList===null){let G=K.currentProgram.getUniforms();K.uniformsList=Ws.seqWithValue(G.seq,K.uniforms)}return K.uniformsList}function gB(K,G){let w=LB.get(K);w.outputColorSpace=G.outputColorSpace,w.batching=G.batching,w.batchingColor=G.batchingColor,w.instancing=G.instancing,w.instancingColor=G.instancingColor,w.instancingMorph=G.instancingMorph,w.skinning=G.skinning,w.morphTargets=G.morphTargets,w.morphNormals=G.morphNormals,w.morphColors=G.morphColors,w.morphTargetsCount=G.morphTargetsCount,w.numClippingPlanes=G.numClippingPlanes,w.numIntersection=G.numClipIntersection,w.vertexAlphas=G.vertexAlphas,w.vertexTangents=G.vertexTangents,w.toneMapping=G.toneMapping}function YB(K,G,w,L,P){G.isScene!==!0&&(G=ot),PB.resetTextureUnits();let IB=G.fog,yB=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?G.environment:null,KB=W===null?g.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:$t.workingColorSpace,zB=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,HB=N.get(L.envMap||yB,zB),at=L.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,Zt=!!w.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),OB=!!w.morphAttributes.position,It=!!w.morphAttributes.normal,Pt=!!w.morphAttributes.color,Ft=Ue;L.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ft=g.toneMapping);let _t=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,ui=_t!==void 0?_t.length:0,WB=LB.get(L),fi=M.state.lights;if(rB===!0&&(JB===!0||K!==O)){let Ht=K===O&&L.id===z;UB.setState(L,K,Ht)}let Kt=!1,SU=!1;L.version===WB.__version?WB.needsLights&&WB.lightsStateVersion!==fi.state.version||P.isBatchedMesh&&WB.batching===!1||!P.isBatchedMesh&&WB.batching===!0||P.isBatchedMesh&&WB.batchingColor===!0&&P._colorsTexture===null||P.isBatchedMesh&&WB.batchingColor===!1&&P._colorsTexture!==null||P.isInstancedMesh&&WB.instancing===!1||!P.isInstancedMesh&&WB.instancing===!0||P.isSkinnedMesh&&WB.skinning===!1||!P.isSkinnedMesh&&WB.skinning===!0||P.isInstancedMesh&&WB.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&WB.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&WB.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&WB.instancingMorph===!1&&P.morphTexture!==null||WB.envMap!==HB||L.fog===!0&&WB.fog!==IB||WB.numClippingPlanes!==void 0&&(WB.numClippingPlanes!==UB.numPlanes||WB.numIntersection!==UB.numIntersection)||WB.vertexAlphas!==at||WB.vertexTangents!==Zt||WB.morphTargets!==OB||WB.morphNormals!==It||WB.morphColors!==Pt||WB.morphTargetsCount!==ui||WB.numLightProbeGrids!==is(M.state.lightProbeGridArray)?Kt=!0:(WB.outputColorSpace!==KB||WB.toneMapping!==Ft)&&(SU=!0):(Kt=!0,WB.__version=L.version);let ki=WB.currentProgram;(Kt===!0||SU===!0)&&(ki=SU===!0?y(L,G,P,KB,Ft):nU(L,G,P),b&&L.isNodeMaterial&&b.onUpdateProgram(L,ki,WB));let Zr=!1,rU=!1,bU=!1,qt=ki.getUniforms(),hi=WB.uniforms;if(qB.useProgram(ki.program)&&(Zr=!0,rU=!0,bU=!0),L.id!==z&&(z=L.id,rU=!0),Zr||O!==K){qB.buffers.depth.getReversed()&&K.reversedDepth!==!0&&(K._reversedDepth=!0,K.updateProjectionMatrix()),qt.setValue(E,"projectionMatrix",K.projectionMatrix),qt.setValue(E,"viewMatrix",K.matrixWorldInverse);let si=qt.map.cameraPosition;si!==void 0&&si.setValue(E,et.setFromMatrixPosition(K.matrixWorld)),Ct.logarithmicDepthBuffer&&qt.setValue(E,"logDepthBufFC",2/(Math.log(K.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&qt.setValue(E,"isOrthographic",K.isOrthographicCamera===!0),O!==K&&(O=K,rU=!0,bU=!0)}if(WB.needsLights&&(fi.state.sunShadowMap.length>0&&qt.setValue(E,"sunShadowMap",fi.state.sunShadowMap,PB),fi.state.directionalShadowMap.length>0&&qt.setValue(E,"directionalShadowMap",fi.state.directionalShadowMap,PB),fi.state.spotShadowMap.length>0&&qt.setValue(E,"spotShadowMap",fi.state.spotShadowMap,PB),fi.state.pointShadowMap.length>0&&qt.setValue(E,"pointShadowMap",fi.state.pointShadowMap,PB)),P.isSkinnedMesh){qt.setOptional(E,P,"bindMatrix"),qt.setOptional(E,P,"bindMatrixInverse");let Ht=P.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),qt.setValue(E,"boneTexture",Ht.boneTexture,PB))}P.isBatchedMesh&&(qt.setOptional(E,P,"batchingTexture"),qt.setValue(E,"batchingTexture",P._matricesTexture,PB),qt.setOptional(E,P,"batchingIdTexture"),qt.setValue(E,"batchingIdTexture",P._indirectTexture,PB),qt.setOptional(E,P,"batchingColorTexture"),P._colorsTexture!==null&&qt.setValue(E,"batchingColorTexture",P._colorsTexture,PB));let de=w.morphAttributes;if((de.position!==void 0||de.normal!==void 0||de.color!==void 0)&&eB.update(P,w,ki),(rU||WB.receiveShadow!==P.receiveShadow)&&(WB.receiveShadow=P.receiveShadow,qt.setValue(E,"receiveShadow",P.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&G.environment!==null&&(hi.envMapIntensity.value=G.environmentIntensity),hi.dfgLUT!==void 0&&(hi.dfgLUT.value=d1()),rU){if(qt.setValue(E,"toneMappingExposure",g.toneMappingExposure),WB.needsLights&&Jt(hi,bU),IB&&L.fog===!0&&$B.refreshFogUniforms(hi,IB),$B.refreshMaterialUniforms(hi,L,AB,dB,M.state.transmissionRenderTarget[K.id]),WB.needsLights&&WB.numLightProbeGrids>0){let Ht=Z,si=0;for(let Fe of M.state.lightProbeGridArray)Fe.texture!==null&&(Ht.textures[si]=Fe.texture,Ht.min[si]=Fe.boundingBox.min,Ht.max[si]=Fe.boundingBox.max,Ht.resolution[si]=Fe.resolution,si++);for(let Fe in Ht)Ht[Fe].length=si;hi.probesSH.value=Ht.textures,hi.probesMin.value=Ht.min,hi.probesMax.value=Ht.max,hi.probesResolution.value=Ht.resolution}Ws.upload(E,lB(WB),hi,PB)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(Ws.upload(E,lB(WB),hi,PB),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&qt.setValue(E,"center",P.center),qt.setValue(E,"modelViewMatrix",P.modelViewMatrix),qt.setValue(E,"normalMatrix",P.normalMatrix),qt.setValue(E,"modelMatrix",P.matrixWorld),L.uniformsGroups!==void 0){let Ht=L.uniformsGroups;for(let si=0,Fe=Ht.length;si<Fe;si++){let gc=Ht[si];FB.update(gc,ki),FB.bind(gc,ki)}}return ki}function Jt(K,G){K.ambientLightColor.needsUpdate=G,K.lightProbe.needsUpdate=G,K.sunLights.needsUpdate=G,K.sunLightShadows.needsUpdate=G,K.directionalLights.needsUpdate=G,K.directionalLightShadows.needsUpdate=G,K.pointLights.needsUpdate=G,K.pointLightShadows.needsUpdate=G,K.spotLights.needsUpdate=G,K.spotLightShadows.needsUpdate=G,K.rectAreaLights.needsUpdate=G,K.hemisphereLights.needsUpdate=G}function bB(K){return K.isMeshLambertMaterial||K.isMeshToonMaterial||K.isMeshPhongMaterial||K.isMeshStandardMaterial||K.isShadowMaterial||K.isShaderMaterial&&K.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(K,G,w){let L=LB.get(K);L.__autoAllocateDepthBuffer=K.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),LB.get(K.texture).__webglTexture=G,LB.get(K.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:w,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(K,G){let w=LB.get(K);w.__webglFramebuffer=G,w.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(K,G=0,w=0){W=K,j=G,X=w;let L=null,P=!1,IB=!1;if(K){let KB=LB.get(K);if(KB.__useDefaultFramebuffer!==void 0){qB.bindFramebuffer(E.FRAMEBUFFER,KB.__webglFramebuffer),H.copy(K.viewport),Y.copy(K.scissor),aB=K.scissorTest,qB.viewport(H),qB.scissor(Y),qB.setScissorTest(aB),z=-1;return}else if(KB.__webglFramebuffer===void 0)PB.setupRenderTarget(K);else if(KB.__hasExternalTextures)PB.rebindTextures(K,LB.get(K.texture).__webglTexture,LB.get(K.depthTexture).__webglTexture);else if(K.depthBuffer){let at=K.depthTexture;if(KB.__boundDepthTexture!==at){if(at!==null&&LB.has(at)&&(K.width!==at.image.width||K.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");PB.setupDepthRenderbuffer(K)}}let zB=K.texture;(zB.isData3DTexture||zB.isDataArrayTexture||zB.isCompressedArrayTexture)&&(IB=!0);let HB=LB.get(K).__webglFramebuffer;K.isWebGLCubeRenderTarget?(Array.isArray(HB[G])?L=HB[G][w]:L=HB[G],P=!0):K.samples>0&&PB.useMultisampledRTT(K)===!1?L=LB.get(K).__webglMultisampledFramebuffer:Array.isArray(HB)?L=HB[w]:L=HB,H.copy(K.viewport),Y.copy(K.scissor),aB=K.scissorTest}else H.copy(cB).multiplyScalar(AB).floor(),Y.copy(jB).multiplyScalar(AB).floor(),aB=XB;if(w!==0&&(L=J),qB.bindFramebuffer(E.FRAMEBUFFER,L)&&qB.drawBuffers(K,L),qB.viewport(H),qB.scissor(Y),qB.setScissorTest(aB),P){let KB=LB.get(K.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+G,KB.__webglTexture,w)}else if(IB){let KB=G;for(let zB=0;zB<K.textures.length;zB++){let HB=LB.get(K.textures[zB]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+zB,HB.__webglTexture,w,KB)}}else if(K!==null&&w!==0){let KB=LB.get(K.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,KB.__webglTexture,w)}z=-1};function Vt(K){let G=LB.get(K);return(G.__readFormat!==K.format||G.__readType!==K.type)&&(G.__readFormat=K.format,G.__readType=K.type,G.__formatReadable=Ct.textureFormatReadable(K.format),G.__typeReadable=Ct.textureTypeReadable(K.type)),G}this.readRenderTargetPixels=function(K,G,w,L,P,IB,yB,KB=0){if(!(K&&K.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zB=LB.get(K).__webglFramebuffer;if(K.isWebGLCubeRenderTarget&&yB!==void 0&&(zB=zB[yB],Array.isArray(zB)&&(zB=zB[0])),zB){qB.bindFramebuffer(E.FRAMEBUFFER,zB);try{let HB=K.textures[KB],at=HB.format,Zt=HB.type;K.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+KB);let OB=Vt(HB);if(OB.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(OB.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=K.width-L&&w>=0&&w<=K.height-P&&E.readPixels(G,w,L,P,uB.convert(at),uB.convert(Zt),IB)}finally{let HB=W!==null?LB.get(W).__webglFramebuffer:null;qB.bindFramebuffer(E.FRAMEBUFFER,HB)}}},this.readRenderTargetPixelsAsync=async function(K,G,w,L,P,IB,yB,KB=0){if(!(K&&K.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zB=LB.get(K).__webglFramebuffer;if(K.isWebGLCubeRenderTarget&&yB!==void 0&&(zB=zB[yB],Array.isArray(zB)&&(zB=zB[0])),zB)if(G>=0&&G<=K.width-L&&w>=0&&w<=K.height-P){qB.bindFramebuffer(E.FRAMEBUFFER,zB);let HB=K.textures[KB],at=HB.format,Zt=HB.type;K.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+KB);let OB=Vt(HB);if(OB.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(OB.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,It),E.bufferData(E.PIXEL_PACK_BUFFER,IB.byteLength,E.STREAM_READ),E.readPixels(G,w,L,P,uB.convert(at),uB.convert(Zt),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null);let Pt=W!==null?LB.get(W).__webglFramebuffer:null;qB.bindFramebuffer(E.FRAMEBUFFER,Pt);let Ft=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await z0(E,Ft,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,It),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,IB),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(It),E.deleteSync(Ft),IB}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(K,G=null,w=0){let L=Math.pow(2,-w),P=Math.floor(K.image.width*L),IB=Math.floor(K.image.height*L),yB=G!==null?G.x:0,KB=G!==null?G.y:0;PB.setTexture2D(K,0),E.copyTexSubImage2D(E.TEXTURE_2D,w,0,0,yB,KB,P,IB),qB.unbindTexture()},this.copyTextureToTexture=function(K,G,w=null,L=null,P=0,IB=0){let yB,KB,zB,HB,at,Zt,OB,It,Pt,Ft=K.isCompressedTexture?K.mipmaps[IB]:K.image;if(w!==null)yB=w.max.x-w.min.x,KB=w.max.y-w.min.y,zB=w.isBox3?w.max.z-w.min.z:1,HB=w.min.x,at=w.min.y,Zt=w.isBox3?w.min.z:0;else{let qt=Math.pow(2,-P);yB=Math.floor(Ft.width*qt),KB=Math.floor(Ft.height*qt),K.isDataArrayTexture?zB=Ft.depth:K.isData3DTexture?zB=Math.floor(Ft.depth*qt):zB=1,HB=0,at=0,Zt=0}L!==null?(OB=L.x,It=L.y,Pt=L.z):(OB=0,It=0,Pt=0);let _t=uB.convert(G.format),ui=uB.convert(G.type),WB;G.isData3DTexture?(PB.setTexture3D(G,0),WB=E.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(PB.setTexture2DArray(G,0),WB=E.TEXTURE_2D_ARRAY):(PB.setTexture2D(G,0),WB=E.TEXTURE_2D),qB.activeTexture(E.TEXTURE0),qB.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,G.flipY),qB.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),qB.pixelStorei(E.UNPACK_ALIGNMENT,G.unpackAlignment);let fi=qB.getParameter(E.UNPACK_ROW_LENGTH),Kt=qB.getParameter(E.UNPACK_IMAGE_HEIGHT),SU=qB.getParameter(E.UNPACK_SKIP_PIXELS),ki=qB.getParameter(E.UNPACK_SKIP_ROWS),Zr=qB.getParameter(E.UNPACK_SKIP_IMAGES);qB.pixelStorei(E.UNPACK_ROW_LENGTH,Ft.width),qB.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ft.height),qB.pixelStorei(E.UNPACK_SKIP_PIXELS,HB),qB.pixelStorei(E.UNPACK_SKIP_ROWS,at),qB.pixelStorei(E.UNPACK_SKIP_IMAGES,Zt);let rU=K.isDataArrayTexture||K.isData3DTexture,bU=G.isDataArrayTexture||G.isData3DTexture;if(K.isDepthTexture){let qt=LB.get(K),hi=LB.get(G),de=LB.get(qt.__renderTarget),Ht=LB.get(hi.__renderTarget);qB.bindFramebuffer(E.READ_FRAMEBUFFER,de.__webglFramebuffer),qB.bindFramebuffer(E.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let si=0;si<zB;si++)rU&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,LB.get(K).__webglTexture,P,Zt+si),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,LB.get(G).__webglTexture,IB,Pt+si)),E.blitFramebuffer(HB,at,HB+yB,at+KB,OB,It,OB+yB,It+KB,E.DEPTH_BUFFER_BIT,E.NEAREST);qB.bindFramebuffer(E.READ_FRAMEBUFFER,null),qB.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(P!==0||K.isRenderTargetTexture||LB.has(K)){let qt=LB.get(K),hi=LB.get(G);qB.bindFramebuffer(E.READ_FRAMEBUFFER,S),qB.bindFramebuffer(E.DRAW_FRAMEBUFFER,v);for(let de=0;de<zB;de++)rU?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,qt.__webglTexture,P,Zt+de):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,qt.__webglTexture,P),bU?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,hi.__webglTexture,IB,Pt+de):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,hi.__webglTexture,IB),P!==0?E.blitFramebuffer(HB,at,HB+yB,at+KB,OB,It,OB+yB,It+KB,E.COLOR_BUFFER_BIT,E.NEAREST):bU?E.copyTexSubImage3D(WB,IB,OB,It,Pt+de,HB,at,yB,KB):E.copyTexSubImage2D(WB,IB,OB,It,HB,at,yB,KB);qB.bindFramebuffer(E.READ_FRAMEBUFFER,null),qB.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else bU?K.isDataTexture||K.isData3DTexture?E.texSubImage3D(WB,IB,OB,It,Pt,yB,KB,zB,_t,ui,Ft.data):G.isCompressedArrayTexture?E.compressedTexSubImage3D(WB,IB,OB,It,Pt,yB,KB,zB,_t,Ft.data):E.texSubImage3D(WB,IB,OB,It,Pt,yB,KB,zB,_t,ui,Ft):K.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,IB,OB,It,yB,KB,_t,ui,Ft.data):K.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,IB,OB,It,Ft.width,Ft.height,_t,Ft.data):E.texSubImage2D(E.TEXTURE_2D,IB,OB,It,yB,KB,_t,ui,Ft);qB.pixelStorei(E.UNPACK_ROW_LENGTH,fi),qB.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Kt),qB.pixelStorei(E.UNPACK_SKIP_PIXELS,SU),qB.pixelStorei(E.UNPACK_SKIP_ROWS,ki),qB.pixelStorei(E.UNPACK_SKIP_IMAGES,Zr),IB===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&E.generateMipmap(WB),qB.unbindTexture()},this.initRenderTarget=function(K){LB.get(K).__webglFramebuffer===void 0&&PB.setupRenderTarget(K)},this.initTexture=function(K){K.isCubeTexture?PB.setTextureCube(K,0):K.isData3DTexture?PB.setTexture3D(K,0):K.isDataArrayTexture||K.isCompressedArrayTexture?PB.setTexture2DArray(K,0):PB.setTexture2D(K,0),qB.unbindTexture()},this.resetState=function(){j=0,X=0,W=null,qB.reset(),MB.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return te}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(B){this._outputColorSpace=B;let t=this.getContext();t.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(B),t.unpackColorSpace=$t._getUnpackColorSpace()}};var ut={uT:{value:0},uSuong:{value:new VB},uSuongN:{value:new VB},uMat:{value:.01},uNangTroi:{value:new F(-.5,.1,-1).normalize()},uCam:{value:new F},uNguoi:{value:new F},uDau:{value:Array.from({length:6},()=>new ft(0,0,0,0))},uGio:{value:.4},uRim:{value:new VB},uTuyet:{value:0},uRung:{value:0}},Yi=`
uniform vec3 uSuong,uSuongN,uNangTroi,uCam; uniform float uMat;
vec3 suong(vec3 c, vec3 w){ vec3 v=w-uCam; float d=length(v); v/=d; float x=max(d-15.,0.); float f=1.-exp(-pow(x*uMat,1.25)); f=max(f, smoothstep(-2.3,-5.4,w.z)*.46*smoothstep(200.,30.,d)); f=max(f, smoothstep(9.,26.,uCam.y-w.y)*.85*smoothstep(140.,40.,d));
 float s=pow(max(dot(v,uNangTroi),0.),5.); return mix(c, mix(uSuong,uSuongN,s*.85), clamp(f,0.,1.)); }`;function it(U,B={}){return U.onBeforeCompile=t=>{Object.assign(t.uniforms,ut,B.u||{}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTG; uniform float uT,uGio; ${B.vDau||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${B.vThan||""}`).replace("#include <project_vertex>",`vec4 tgw=vec4(transformed,1.);
#ifdef USE_INSTANCING
 tgw=instanceMatrix*tgw;
#endif
 tgw=modelMatrix*tgw; ${B.vTG||""} vTG=tgw.xyz; vec4 mvPosition=viewMatrix*tgw; gl_Position=projectionMatrix*mvPosition;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTG; uniform float uT; uniform vec3 uRim; ${Yi} ${B.fDau||""}`).replace("#include <map_fragment>",`#include <map_fragment>
${B.fMau||""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${B.fNham||""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${B.fPhap||""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${B.fSang||""}`).replace("#include <opaque_fragment>",`{ vec3 nW=inverseTransformDirection(normal,viewMatrix); float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.); outgoingLight+=uRim*rm*(.35+.65*saturate(nW.y+.3))*${(B.rim??.6).toFixed(2)}; } ${B.fCuoi||""}
#include <opaque_fragment>
 gl_FragColor.rgb=${B.kS===void 0?"suong(gl_FragColor.rgb,vTG)":`mix(gl_FragColor.rgb,suong(gl_FragColor.rgb,vTG),${B.kS.toFixed(2)})`};`)},U.customProgramCacheKey=()=>B.ten||"chung",U}var o1="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",_A=(U,B)=>new Nt({vertexShader:o1,fragmentShader:U,uniforms:B,depthTest:!1,depthWrite:!1,toneMapped:!1}),XA=class{constructor(B){this.r=B,this.canh=new mU,this.cam=new HU(-1,1,1,-1,0,1),this.o=new NB(new Ji(2,2)),this.o.frustumCulled=!1,this.canh.add(this.o),this.msaa=4,this.muc=[],this.xuong=_A("varying vec2 v; uniform sampler2D a; uniform vec2 p; uniform float dau; void main(){ vec3 c=texture2D(a,v).rgb*4.; c+=(texture2D(a,v+p*vec2(1,1)).rgb+texture2D(a,v+p*vec2(-1,1)).rgb+texture2D(a,v+p*vec2(1,-1)).rgb+texture2D(a,v+p*vec2(-1,-1)).rgb); c/=8.; if(dau>.5) c=min(c,vec3(14.)); gl_FragColor=vec4(c,1.); }",{a:{value:null},p:{value:new pB},dau:{value:0}}),this.len=_A("varying vec2 v; uniform sampler2D a,b; uniform vec2 p; uniform float k; void main(){ vec3 c=vec3(0.); for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){ float w=(i==0?2.:1.)*(j==0?2.:1.); c+=texture2D(a,v+p*vec2(i,j)).rgb*w; } gl_FragColor=vec4(mix(texture2D(b,v).rgb,c/16.,k),1.); }",{a:{value:null},b:{value:null},p:{value:new pB},k:{value:.6}}),this.tia=_A("varying vec2 v; uniform sampler2D a,z; uniform vec2 m; uniform float k; void main(){ vec2 d=(m-v)/28.; vec2 p=v; float w=1.; vec3 c=vec3(0.); float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5); p+=d*j; for(int i=0;i<28;i++){ if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.) c+=min(texture2D(a,p).rgb,vec3(3.))*step(.9999,texture2D(z,p).r)*w; w*=.955; p+=d; } gl_FragColor=vec4(c/28.*k,1.); }",{a:{value:null},z:{value:null},m:{value:new pB},k:{value:0}}),this.cuoi=_A(`varying vec2 v; uniform sampler2D a,b,mo,tia,z; uniform float sac,moXa,moGan,t,gan,xa,phoi,toi,rung,lech; uniform vec3 nang,ha,tia2; uniform vec2 kt;
 float sau(float d){ return gan*xa/(xa-d*(xa-gan)); }
 vec3 aces(vec3 x){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(B*x,0.,1.); }
 void main(){ vec2 q=v-.5; float r2=dot(q,q); vec2 ca=q*r2*lech; vec3 g0=texture2D(a,v).rgb, c=vec3(texture2D(a,v+ca).r,g0.g,texture2D(a,v-ca).b);
 if(sac>0.){ vec3 n1=texture2D(a,v+vec2(kt.x,0.)).rgb,n2=texture2D(a,v-vec2(kt.x,0.)).rgb,n3=texture2D(a,v+vec2(0.,kt.y)).rgb,n4=texture2D(a,v-vec2(0.,kt.y)).rgb; vec3 lo=min(g0,min(min(n1,n2),min(n3,n4))),hi=max(g0,max(max(n1,n2),max(n3,n4))); c=clamp(c+(g0*4.-n1-n2-n3-n4)*sac,lo*.86,hi*1.1); }
 float d=sau(texture2D(z,v).r); float m=smoothstep(34.,120.,d)*.8*moXa; m=max(m,smoothstep(10.5*moGan,7.*moGan,d)*.9); c=mix(c,texture2D(mo,v).rgb,m);
 c+=texture2D(b,v).rgb*.075; vec3 g=texture2D(tia,v).rgb; c+=g*tia2; c*=phoi; c=aces(c*1.16); c=mix(c,c*c*(3.-2.*c),.32);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.14); c=mix(c,c*nang,smoothstep(.25,.95,l)); c+=ha*(1.-smoothstep(0.,.45,l))*.5; c*=1.-r2*.75*smoothstep(.0,.5,r2+.12); c*=1.-toi;
 c=pow(clamp(c,0.,1.),vec3(1./2.2)); c+=(fract(sin(dot(gl_FragCoord.xy+fract(t)*91.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; gl_FragColor=vec4(c,1.); }`,{a:{value:null},b:{value:null},mo:{value:null},tia:{value:null},z:{value:null},t:{value:0},gan:{value:1},xa:{value:1},phoi:{value:1},toi:{value:0},rung:{value:0},lech:{value:.006},moXa:{value:1},moGan:{value:1},nang:{value:new VB(1,1,1)},ha:{value:new VB(0,0,0)},tia2:{value:new VB(1,1,1)},kt:{value:new pB},sac:{value:0}})}co(B,t){this.chinh?.dispose(),this.muc.forEach(n=>n.forEach(r=>r.dispose())),this.tt?.dispose();let i={type:Ii,depthBuffer:!1};this.chinh=new Yt(B,t,{type:Ii,samples:this.msaa,depthTexture:new xe(B,t,wi)}),this.muc=[];let e=B,s=t;for(let n=0;n<6;n++)e=Math.max(2,e>>1),s=Math.max(2,s>>1),this.muc.push([new Yt(e,s,i),new Yt(e,s,i)]);this.tt=new Yt(Math.max(2,B>>2),Math.max(2,t>>2),i)}net(B){let t=this.cuoi.uniforms;t.kt.value.set(1/this.chinh.width,1/this.chinh.height),t.sac.value=B?.2:.12,t.lech.value=B?.002:.006}qua(B,t){this.o.material=B,this.r.setRenderTarget(t),this.r.render(this.canh,this.cam)}ve(B,t,i){let e=this.r,s=this.muc;e.setRenderTarget(this.chinh),e.render(B,t);let n=this.chinh.texture,r=this.xuong.uniforms,A=this.len.uniforms;s.forEach(([c],p)=>{r.a.value=n,r.p.value.set(1/c.width,1/c.height).multiplyScalar(.5),r.dau.value=p===0?1:0,this.qua(this.xuong,c),n=c.texture});let a=s[5][0].texture;for(let c=4;c>=0;c--)A.a.value=a,A.b.value=s[c][0].texture,A.p.value.set(1/s[c+1][0].width,1/s[c+1][0].height),A.k.value=.68,this.qua(this.len,s[c][1]),a=s[c][1].texture;let d=this.tia.uniforms;d.a.value=s[1][0].texture,d.z.value=this.chinh.depthTexture,d.m.value.copy(i.vt),d.k.value=i.k,this.qua(this.tia,this.tt);let o=this.cuoi.uniforms;o.a.value=this.chinh.texture,o.b.value=a,o.mo.value=s[1][0].texture,o.tia.value=this.tt.texture,o.z.value=this.chinh.depthTexture,o.gan.value=t.near,o.xa.value=t.far,o.t.value=ut.uT.value,this.qua(this.cuoi,null)}};function gp(U=256){let B=(r,A)=>{let a=Array.from({length:r*r},(d,o)=>{let c=Math.sin(o*127.1+A*311.7)*43758.5453;return c-Math.floor(c)});return(d,o)=>{d*=r,o*=r;let c=Math.floor(d),p=Math.floor(o),l=d-c,I=o-p;l=l*l*(3-2*l),I=I*I*(3-2*I);let h=(m,u)=>a[(c+m)%r+(p+u)%r*r];return(h(0,0)*(1-l)+h(1,0)*l)*(1-I)+(h(0,1)*(1-l)+h(1,1)*l)*I}},t=[4,8,16,32,64].map((r,A)=>[B(r,A+1),.5**A]),i=B(128,9),e=new Float32Array(U*U),s=new Uint8Array(U*U*4);for(let r=0;r<U;r++)for(let A=0;A<U;A++){let a=0,d=0;for(let[o,c]of t)a+=o(A/U,r/U)*c,d+=c;e[A+r*U]=a/d}for(let r=0;r<U;r++)for(let A=0;A<U;A++){let a=(A+r*U)*4,d=e[(A+1)%U+r*U]-e[(A+U-1)%U+r*U],o=e[A+(r+1)%U*U]-e[A+(r+U-1)%U*U];s[a]=128+d*900,s[a+1]=128+o*900,s[a+2]=Math.max(0,Math.min(255,(e[A+r*U]-.2)/.6*255)),s[a+3]=i(A/U,r/U)*255}let n=new uU(s,U,U);return n.wrapS=n.wrapT=Ms,n.magFilter=li,n.minFilter=Ie,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}var sB=U=>new VB(U),Ri=(U,B,t)=>new F(U,B,t).normalize(),c1=[{tren:sB("#3f86c9"),giua:sB("#a9cfe0"),duoi:sB("#ffe2ad"),mt:sB("#fff0c4"),tia:.62,dMT:Ri(-.62,.17,-1),suong:sB("#c3d5de"),suongN:sB("#ffdca0"),mat:.0105,den:sB("#ffe0b0"),kDen:4.4,dDen:Ri(-.6,.66,.42),hT:sB("#9fc6f0"),hD:sB("#a5794e"),kH:.95,sao:0,may:sB("#fff4e2"),mayT:sB("#9fb6d4"),rim:sB("#ffd9a0"),phoi:.98,nang:sB("#fff6e6"),ha:sB("#0b1420"),xa:sB("#7f9fc0")},{tren:sB("#4a3c86"),giua:sB("#c8688f"),duoi:sB("#ffae62"),mt:sB("#ffcf87"),tia:.8,dMT:Ri(.5,.075,-1),suong:sB("#b0789d"),suongN:sB("#ffa964"),mat:.013,den:sB("#ffb070"),kDen:4.3,dDen:Ri(.66,.52,.42),hT:sB("#a57fd0"),hD:sB("#8a4a50"),kH:.95,sao:.12,may:sB("#ffc7a6"),mayT:sB("#7b5f9f"),rim:sB("#ff9f6e"),phoi:.98,nang:sB("#ffeedd"),ha:sB("#170c22"),xa:sB("#7c5a92")},{tren:sB("#071736"),giua:sB("#1c4676"),duoi:sB("#5f9cc0"),mt:sB("#dcecff"),tia:.3,dMT:Ri(-.36,.34,-1),suong:sB("#2f6088"),suongN:sB("#8fc0dd"),mat:.013,den:sB("#bcd8ff"),kDen:3.4,dDen:Ri(-.55,.7,.42),hT:sB("#5f95d2"),hD:sB("#2c3f66"),kH:1.15,sao:1,may:sB("#93b9d8"),mayT:sB("#1d3a63"),rim:sB("#9fd4ff"),phoi:1.12,nang:sB("#eaf4ff"),ha:sB("#06101f"),xa:sB("#234a72")},{tren:sB("#4c7fd0"),giua:sB("#f0b3c0"),duoi:sB("#ffe9b8"),mt:sB("#fff3cf"),tia:.75,dMT:Ri(.42,.13,-1),suong:sB("#e6c3c9"),suongN:sB("#ffe3ad"),mat:.0095,den:sB("#ffe2b8"),kDen:3.7,dDen:Ri(.72,.6,.3),hT:sB("#a9bff5"),hD:sB("#c08a86"),kH:.8,sao:.06,may:sB("#fff1e6"),mayT:sB("#c79bb8"),rim:sB("#ffdcb4"),phoi:.94,nang:sB("#fff7ea"),ha:sB("#140f20"),xa:sB("#a98fb8")}],h1=[{tren:sB("#4fb9cf"),giua:sB("#b4ecdf"),duoi:sB("#ffe3c4"),mt:sB("#ffe6b8"),tia:.2,dMT:Ri(-.5,.2,-1),suong:sB("#8fdcd8"),suongN:sB("#ffd9ae"),mat:.0042,den:sB("#ffeccb"),kDen:4.7,dDen:Ri(-.5,.72,.44),hT:sB("#a9dff0"),hD:sB("#7fb39f"),kH:1.05,sao:0,may:sB("#ffffff"),mayT:sB("#a4d3d8"),rim:sB("#ffe2bd"),phoi:1,nang:sB("#fffaf0"),ha:sB("#08201f"),xa:sB("#7fb8b8")},{tren:sB("#5a3fb0"),giua:sB("#9a7bea"),duoi:sB("#c9b2ff"),mt:sB("#d9c8ff"),tia:1.15,dMT:Ri(.3,.42,-1),suong:sB("#3a2a78"),suongN:sB("#8f78e6"),mat:.017,den:sB("#c9b6ff"),kDen:2.7,dDen:Ri(.4,.8,.42),hT:sB("#7a66d8"),hD:sB("#1f6f86"),kH:1.2,sao:0,may:sB("#c7b3ff"),mayT:sB("#5a49a8"),rim:sB("#9fe8ff"),phoi:1.12,nang:sB("#f0eaff"),ha:sB("#0a0820"),xa:sB("#5c4aa8")},{tren:sB("#3a0d0a"),giua:sB("#a3301a"),duoi:sB("#ff9a3c"),mt:sB("#ffb054"),tia:1,dMT:Ri(-.25,.2,-1),suong:sB("#3a1520"),suongN:sB("#d2552a"),mat:.015,den:sB("#ffdcb8"),kDen:3.4,dDen:Ri(-.5,.74,.44),hT:sB("#8f6a88"),hD:sB("#e8602a"),kH:.95,sao:0,may:sB("#ffb35a"),mayT:sB("#b32c10"),rim:sB("#ff8a3c"),phoi:1.06,nang:sB("#fff0dc"),ha:sB("#1c0606"),xa:sB("#7a2416")},{tren:sB("#050b1e"),giua:sB("#141a3c"),duoi:sB("#6e3222"),mt:sB("#7f8fbd"),tia:.18,dMT:Ri(.4,.36,-1),suong:sB("#1c2040"),suongN:sB("#5a3436"),mat:.0098,den:sB("#cfdcff"),kDen:3.1,dDen:Ri(.6,.7,.42),hT:sB("#5fb8a8"),hD:sB("#c2582c"),kH:.95,sao:1,may:sB("#2c2a40"),mayT:sB("#9a3a16"),rim:sB("#b6ffd9"),phoi:1.1,nang:sB("#f2f4ff"),ha:sB("#070818"),xa:sB("#1b1c38")}],p1={1:[c1,[[40,20],[94,18],[146,18]]],2:[h1,[[44,12],[101,10],[162,14]]]};function l1(U,B,t=1){let[i,e]=p1[t],s=0,n=0;e.forEach(([a,d],o)=>{U>=a+d?s=o+1:U>=a&&(s=o,n=(U-a)/d)}),n=n*n*(3-2*n);let r=i[s],A=i[Math.min(3,s+1)];for(let a in r){let d=r[a];typeof d=="number"?B[a]=d+(A[a]-d)*n:(B[a]||(B[a]=d.clone()),B[a].copy(d).lerp(A[a],n),d.isVector3&&B[a].normalize())}return B.chang=s+n,B}var Bc="float bm(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(bm(i),bm(i+vec2(1,0)),f.x),mix(bm(i+vec2(0,1)),bm(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ float a=0.,w=.5; for(int i=0;i<5;i++){ a+=nh(p)*w; p=p*2.03+17.1; w*=.5; } return a; }",ar=class{constructor(B,t=1){this.so=t,this.t={};let i=this.u={tren:{value:sB("#000")},giua:{value:sB("#000")},duoi:{value:sB("#000")},mt:{value:sB("#000")},may:{value:sB("#000")},mayT:{value:sB("#000")},xa:{value:sB("#000")},sao:{value:0},xanh:{value:t===2?1:0},dMT:{value:new F},cy:{value:0},...ut};this.vom=new NB(new zt(900,48,32),new Nt({side:Lt,depthWrite:!1,toneMapped:!1,uniforms:i,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`varying vec3 d; uniform vec3 tren,giua,duoi,mt,may,mayT,dMT; uniform vec3 uSuong; uniform float sao,uT,xanh; ${Bc}
 void main(){ vec3 n=normalize(d); float h=n.y; vec3 k=mix(duoi,giua,smoothstep(-.02,.2,h)); k=mix(k,tren,smoothstep(.14,.75,h)); k=mix(k,mix(uSuong,may,.35),smoothstep(0.,-.12,h)); float s=max(dot(n,dMT),0.); k+=mt*(pow(s,9.)*.28+pow(s,60.)*.42); float dia=smoothstep(.99905,.99935,s); k=mix(k,mt*7.,dia);
 if(sao>.01){ vec2 q=vec2(atan(n.x,-n.z),n.y)*62.; vec2 i=floor(q); float r=bm(i); vec2 f=fract(q)-.5-(vec2(bm(i+3.),bm(i+7.))-.5)*.7; float st=smoothstep(.09,.0,length(f))*step(.86,r)*(.5+.5*sin(uT*2.+r*90.)); k+=vec3(.9,.95,1.)*st*sao*smoothstep(.02,.35,h)*(.6+r*2.); vec2 g=vec2(n.x*2.2-n.y*1.3,n.y*2.+n.x); float nn=fb(g*3.); k+=vec3(.25,.36,.62)*sao*exp(-pow((g.y-.9-nn*.4)*2.6,2.))*nn*.55;
  float a=exp(-pow((h-.36-.09*sin(n.x*5.+uT*.12))*7.,2.)); float b=.5+.5*sin(n.x*42.+fb(vec2(n.x*7.,uT*.14))*9.); if(xanh<.5) k+=mix(vec3(.12,.9,.62),vec3(.35,.4,1.),smoothstep(.3,.5,h))*a*(.35+.65*b)*sao*.34*step(.5,sao); else for(int i=0;i<3;i++){ float fi=float(i), ch=.13+fi*.10+.05*sin(n.x*(4.+fi)+uT*.10+fi*2.)+.02*sin(n.x*13.-uT*.2); float t=(h-ch)/(.20+fi*.05); float man=smoothstep(-.05,.02,t)*exp(-max(t,0.)*3.2); float soc=.45+.55*fb(vec2(n.x*34.+fi*7.+sin(h*9.)*.6,uT*.22+fi)); float dam=smoothstep(.30,.62,fb(vec2(n.x*2.6+fi*5.,uT*.05))); k+=mix(mix(vec3(.10,1.,.45),vec3(.10,.85,.75),fi*.5),vec3(.75,.22,.85),smoothstep(.15,.85,t))*man*soc*dam*sao*1.05; } }
 float hh=max(h,.012); vec2 p=n.xz/(hh+.16)*1.15; p.x+=uT*.006; float f=fb(p*1.5+vec2(0.,uT*.002)); float m=smoothstep(.47,.74,f)*smoothstep(.015,.14,h); float f2=fb(p*1.5+dMT.xz*.18+vec2(0.,uT*.002)); float ls=clamp(.55+(f-f2)*3.2,0.,1.); vec3 mc=mix(mayT,may,ls)+mt*pow(s,14.)*.7; k=mix(k,mc,m*.86); gl_FragColor=vec4(k,1.); }`})),this.vom.renderOrder=-10,this.vom.frustumCulled=!1,B.add(this.vom);let e=new Ji(1,1,200,110);e.rotateX(-Math.PI/2),e.translate(0,0,-.5),this.bien=new NB(e,new Nt({toneMapped:!1,uniforms:i,transparent:!0,vertexShader:`varying vec3 w; varying float cao; varying vec3 nn; uniform float uT,cy; ${Bc} float ca(vec2 p){ p+=vec2(uT*.35,0.); float a=nh(p*.028)*.55+nh(p*.066+9.)*.28+nh(p*.15+4.)*.13+nh(p*.36)*.05; a=pow(a,1.5); return a*24.; }
 void main(){ vec2 p=vec2(position.x*(260.+(-position.z)*1500.), position.z*position.z*-760.-26.); vec2 q=p+vec2(cameraPosition.x*.6,0.); float h=ca(q), e=1.6+(-p.y)*.012; cao=h/16.; nn=normalize(vec3(h-ca(q+vec2(e,0.)),e*1.0,h-ca(q+vec2(0.,e)))); w=vec3(p.x+cameraPosition.x,cy+h,p.y+max(0.,cameraPosition.z-20.)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`varying vec3 w; varying float cao; varying vec3 nn; uniform vec3 may,mayT,mt,dMT; ${Yi} void main(){ vec3 n=normalize(nn); vec3 l=normalize(dMT+vec3(0.,.25,0.)); float a=dot(n,l)*.5+.5; float s=pow(max(dot(normalize(w-uCam),dMT),0.),8.); vec3 k=mix(mayT,may,smoothstep(.3,.95,a)*.75+cao*.4)+mt*s*(.25+cao*.7); float d=length(w-uCam); float f=1.-exp(-pow(d*.0028,1.5)); k=mix(k,mix(uSuong,uSuongN,.35+s*.6),f*.92); gl_FragColor=vec4(k,smoothstep(43.,65.,uCam.z-w.z)); }`})),this.bien.frustumCulled=!1,this.bien.renderOrder=-4,B.add(this.bien),this.nui=[],[[-190,38,.55,3],[-330,66,.72,11],[-560,105,.86,23]].forEach(([s,n,r,A],a)=>{let c=[],p=[],l=[];for(let m=0;m<=220;m++){let u=(m/220-.5)*1500,k=0,Z=1,R=.007+a*.001;for(let M=0;M<5;M++){let x=u*R+A*(M+1)*3.1,$=Math.floor(x),q=x-$,g=J=>{let S=Math.sin(J*91.7+M*13.1+A)*43758.5;return S-Math.floor(S)},f=q*q*(3-2*q),b=g($)*(1-f)+g($+1)*f;k+=Z*(1-Math.abs(b*2-1)),Z*=.5,R*=2.05}k=Math.max(4,(k-.55)*n),c.push(u,k,0,u,-500,0),l.push(k/n,0),m<220&&p.push(m*2,m*2+1,m*2+2,m*2+2,m*2+1,m*2+3)}let I=new pt;I.setAttribute("position",new EB(c,3)),I.setAttribute("h",new EB(l,1)),I.setIndex(p);let h=new NB(I,new Nt({toneMapped:!1,uniforms:{...i,mo:{value:r},cao:{value:n}},vertexShader:"varying vec3 w; attribute float h; varying float hh; void main(){ hh=h; w=position; vec4 q=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 w; varying float hh; uniform vec3 xa,duoi,giua,may; uniform float mo,cao; ${Bc} void main(){ float r=fb(vec2(w.x*.035+w.y*.03,w.y*.05)); float r2=fb(vec2(w.x*.035+w.y*.03+.25,w.y*.05+.1)); float s=clamp(.5+(r-r2)*3.,0.,1.); vec3 k=xa*(.62+.5*s); float t=smoothstep(cao*.52,cao*.72,w.y+(r-.5)*cao*.5); k=mix(k,mix(xa*1.15,may,.35+.6*s),t*.9); k=mix(k,mix(giua,duoi,.55),mo*.72+(1.-smoothstep(-20.,cao*.45,w.y))*.28); gl_FragColor=vec4(k,1.); }`}));h.position.set(0,0,s),h.frustumCulled=!1,h.renderOrder=-6-a,B.add(h),this.nui.push([h,s])})}mot(B,t,i){let e=l1(t,this.t,this.so),s=this.u;for(let r of["tren","giua","duoi","mt","may","mayT","xa"])s[r].value.copy(e[r]);s.sao.value=e.sao,s.dMT.value.copy(e.dMT),ut.uNangTroi.value.copy(e.dMT),ut.uSuong.value.copy(e.suong),ut.uSuongN.value.copy(e.suongN),ut.uMat.value=e.mat,ut.uRim.value.copy(e.rim);let n=B.position.y-17-Math.min(26,t*.17);s.cy.value=n;for(let[r,A]of this.nui)r.position.y=n+8+A/-560*6-t*.12,r.position.x=B.position.x*.9;return e}};var qp=self.__B["cu-bin.bin"];var Mi={V:12931,F:37839,ten:["hong","lung1","lung2","co","dau","tay1T","tay2T","banT","duiT","cangT","chanT","tay1P","tay2P","banP","duiP","cangP","chanP","ta0","ta1","ta2","ta3"],cha:[-1,0,1,2,3,2,5,6,0,8,9,2,11,12,0,14,15,0,0,0,0],J:[[.0058,.8942,-.0545],[.0058,1.1281,-.0237],[.0058,1.3251,.0021],[.0058,1.5098,.0264],[.0058,1.5552,.06],[.1852,1.3954,-.0572],[.3772,1.1346,-.1036],[.5519,.8708,.0115],[.0986,.8342,-.0466],[.1238,.5033,.0095],[.1395,.1678,-.0699],[-.1705,1.3954,-.0758],[-.372,1.1346,-.1762],[-.5577,.8876,-.1051],[-.0871,.8342,-.0624],[-.1186,.5033,-.0154],[-.139,.1678,-.0932],[.13,.8942,.09],[-.13,.8942,.09],[.13,.8942,-.1],[-.13,.8942,-.1]],D:[[.0058,1.1281,-.0237],[.0058,1.3251,.0021],[.0058,1.5098,.0264],[.0058,1.5552,.06],[.0058,1.9063,.1263],[.3772,1.1346,-.1036],[.5519,.8708,.0115],[.7282,.7442,.0886],[.1238,.5033,.0095],[.1395,.1678,-.0699],[.2324,.03,.1301],[-.372,1.1346,-.1762],[-.5577,.8876,-.1051],[-.7135,.729,-.0747],[-.1186,.5033,-.0154],[-.139,.1678,-.0932],[-.2319,.03,.1068],[.13,.3942,.09],[-.13,.3942,.09],[.13,.3942,-.1],[-.13,.3942,-.1]]};var fp=self.__B["cu-jpg.jpg"];var Cp=self.__B["dau-bin.bin"];var Kp=self.__B["dau-jpg.jpg"];var{sin:di,cos:qU,min:FA,max:BU,abs:yA,PI:$e,exp:Sp,atan2:bp,hypot:tc,acos:Cq,sign:Kq}=Math,tU=(U=0,B=0,t=0)=>new F(U,B,t),Np=()=>new Qt,je=(U,B,t)=>U<B?B:U>t?t:U;function Re(U){let B=new DataView(U.buffer,U.byteOffset,U.byteLength),t=B.getUint32(0,!0),i=B.getUint32(4,!0),e=new Float32Array(U.slice(8,8+t*32).buffer),s=new Uint32Array(U.slice(8+t*32,8+t*32+i*4).buffer),n=new pt;return n.setAttribute("position",new At(e.subarray(0,t*3),3)),n.setAttribute("normal",new At(e.subarray(t*3,t*6),3)),n.setAttribute("uv",new At(e.subarray(t*6),2)),n.setIndex(new At(s,1)),n}function re(U){let B=new Hn().load(U);return B.colorSpace=Ki,B.flipY=!1,B.anisotropy=8,B}var Ar=class{constructor(B=200,t=.6){this.p=tU(),this.v=tU(),this.k=B,this.d=t,this.moi=!0}mot(B,t,i=this.k,e=this.d){if(this.moi)return this.p.copy(B),this.moi=!1,this.p;let s=BU(1,Math.ceil(t*120)),n=t/s,r=2*e*Math.sqrt(i);for(let A=0;A<s;A++)this.v.x+=((B.x-this.p.x)*i-this.v.x*r)*n,this.v.y+=((B.y-this.p.y)*i-this.v.y*r)*n,this.v.z+=((B.z-this.p.z)*i-this.v.z*r)*n,this.p.addScaledVector(this.v,n);return this.p}},OA=class{constructor(B){let t=qp,i=Mi.V,e=Mi.F,s=new Float32Array(t.slice(0,i*32).buffer),n=new pt;n.setAttribute("position",new At(s.subarray(0,i*3),3)),n.setAttribute("normal",new At(s.subarray(i*3,i*6),3)),n.setAttribute("uv",new At(s.subarray(i*6),2));let r=i*32;n.setAttribute("skinIndex",new At(new Uint8Array(t.slice(r,r+=i*4)),4)),n.setAttribute("skinWeight",new At(new Uint8Array(t.slice(r,r+=i*4)),4,!0)),n.setIndex(new At(new Uint16Array(t.slice(r,r+e*2).buffer),1)),this.vl=it(new DB({map:re(fp),roughness:.78}),{ten:"cu",rim:1.1,fMau:"diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.92))*1.08;"}),this.goc=new mt,B.add(this.goc),this.J=Mi.J.map(o=>tU(...o)),this.D=Mi.D.map(o=>tU(...o)),this.i=Object.fromEntries(Mi.ten.map((o,c)=>[o,c])),this.x=Mi.ten.map(()=>new bs),Mi.cha.forEach((o,c)=>{o<0?this.x[c].position.copy(this.J[c]):(this.x[c].position.copy(this.J[c]).sub(this.J[o]),this.x[o].add(this.x[c]))}),this.wq=this.x.map(Np);let A=this.luoi=new Mn(n,this.vl);A.add(this.x[0]),A.bind(new gn(this.x)),A.castShadow=A.receiveShadow=!0,A.frustumCulled=!1,this.goc.add(A);let a=Re(Cp),d=this.dau=new NB(a,it(new DB({map:re(Kp),roughness:.62}),{ten:"dau",rim:.9,u:{gap:this.gap={value:0}},vDau:"varying vec3 vH; uniform float gap;",vThan:"vH=position; { float ca=smoothstep(.19,.05,position.y)*(1.-smoothstep(.02,.08,position.z)), a=gap*ca, cg=cos(a), sg=sin(a); vec2 q=transformed.yz-vec2(.185,-.05); transformed.yz=vec2(q.x*cg+q.y*sg,-q.x*sg+q.y*cg)+vec2(.185,-.05); }",fDau:"varying vec3 vH;",fMau:"float da=smoothstep(1.35,1.9,diffuseColor.r/max(diffuseColor.b,.001)); vec3 mau=vec3(.60,.32,.19)*(.8+.6*smoothstep(.0,.5,dot(diffuseColor.rgb,vec3(.5,.35,.15)))); diffuseColor.rgb=mix(diffuseColor.rgb,mau,da*.85*smoothstep(.10,-.06,vH.z)); diffuseColor.rgb*=1.12; vec2 mt=vec2(abs(vH.x-.001)-.078,vH.y-.287); float mr=length(mt); if(vH.z>.03){ diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.075,.02),smoothstep(.0205,.0185,mr)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.008),smoothstep(.0115,.0095,mr)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.4),smoothstep(.0055,.0040,length(vec2(vH.x-(vH.x>0.?.078:-.078)+.007,mt.y-.007)))); }"}));d.castShadow=d.receiveShadow=!0,this.x[this.i.dau].add(d),this.ganDau(d),this.xoay=1,this.ng=0,this.treo=0,this.lon=0,this.lonV=0,this.buocChan=0,this.lx={};for(let o of"TP")this.lx["tay"+o]=new Ar,this.lx["chan"+o]=new Ar;this.ta=[0,1,2,3].map(()=>new Ar(90,.35)),this.nem=0,this.nhin=tU(1,0,0),this.tayThe=tU(),this.hon=0,this.nhun=0,this.nhunV=0,this._=Array.from({length:14},()=>tU()),this._q=Array.from({length:6},Np),this.dt0=0}ganDau(B){let t=this.hopDau=new Vi().setFromBufferAttribute(B.geometry.attributes.position),i=.52/(t.max.y-t.min.y);B.scale.setScalar(i),B.position.set(0,-.175,.055);let e=it(new DB({color:14673646,metalness:1,roughness:.16}),{ten:"guong",rim:1}),s=it(new DB({color:2827040,roughness:.8}),{ten:"day",rim:.6}),n=new NB(new ee(1,.055,8,48),s);n.rotation.x=$e/2-.1,n.scale.set(.142,.178,.2),n.position.set(0,.425,-.03);let r=new mt,A=[[.012,-.002],[.03,.002],[.05,.012],[.066,.026],[.07,.025],[.068,.018],[.05,.002],[.012,-.01]].map(o=>new pB(...o)),a=new NB(new we(A,36),e),d=new NB(new xU(.013,16),new ie({color:1182730}));a.rotation.x=$e/2,d.position.z=.001,r.add(a,d),r.position.set(0,.455,.15),r.rotation.x=-.35;for(let o of[n,a])o.castShadow=!0;B.add(n,r)}dat(B,t,i){let e=this.wq[B],s=this._[12].copy(this.D[B]).sub(this.J[B]).normalize();e.setFromUnitVectors(s,this._[13].copy(t).normalize()),i&&e.multiply(i)}vt(B){let t=Mi.cha[B];return t<0?this.g0:(this._w[B]||(this._w[B]=tU())).copy(this.J[B]).sub(this.J[t]).applyQuaternion(this.wq[t]).add(this.vtS[t])}chi(B,t,i,e){let s=this.vtS[B],n=this.J[t].distanceTo(this.J[B]),r=this.D[t].distanceTo(this.J[t]),A=this._[0].copy(i).sub(s),a=je(A.length(),.08,n+r-.004);A.normalize();let d=je((n*n+a*a-r*r)/(2*n*a),-1,1),o=Math.sqrt(1-d*d)*n,c=this._[1].copy(e).addScaledVector(A,-e.dot(A));c.lengthSq()<1e-5&&c.set(0,0,1),c.normalize();let p=this._[2].copy(s).addScaledVector(A,d*n).addScaledVector(c,o);this.dat(B,this._[3].copy(p).sub(s)),this.vtS[t].copy(this.J[t]).sub(this.J[B]).applyQuaternion(this.wq[B]).add(s),this.dat(t,this._[3].copy(s).addScaledVector(A,a).sub(this.vtS[t]))}mot(B,t,i){if(t<=0)return;let e=ut.uT.value,s=B.r,n=s.tt==="can"&&s.cang&&B.dat<=0,r=B.dat>0,A=V=>1-Sp(-t*V),a=B.te>0,d=this.lx,o=this.i;this.xoay+=(B.huong-this.xoay)*A(11),this.treo+=((n?1:0)-this.treo)*A(n?14:9),this.nem=BU(0,this.nem-t*3.2);let c=0,p=s.moc,l=p.length?p[p.length-1].x:s.x,I=p.length?p[p.length-1].y:s.y;n?(c=-bp(l-B.x,I-B.y),c=je(c,-2.5,2.5)*.88):r?c=-B.vx*.03:c=-je(B.vx*.03,-.4,.4),a&&(c=B.huong*-1.35*FA(1,B.te*4,(.95-B.te)*12));let h=c-this.ng;for(;h>$e;)h-=2*$e;for(;h<-$e;)h+=2*$e;if(this.ng+=h*A(a?20:11),r||n){let V=Math.round(this.lon/(2*$e))*2*$e;this.lon+=(V-this.lon)*A(16),this.lonV=0}else this.lon+=this.lonV*t,this.lonV*=Sp(-t*.5);r&&!this.datCu&&(this.nhunV-=FA(7,BU(0,-(this.vyCu||0))*.42)),this.datCu=r,this.vyCu=B.vy;let m=BU(1,Math.ceil(t*120));for(let V=0;V<m;V++)this.nhunV+=(-this.nhun*260-this.nhunV*17)*t/m,this.nhun+=this.nhunV*t/m;this.nhun=je(this.nhun,-.32,.12);let u=this.goc,k=.5+this.treo*.55,Z=this._q[0].setFromAxisAngle(this._[4].set(0,1,0),this.xoay*1.08*(1-this.treo*.25)),R=this._q[1].setFromAxisAngle(this._[4].set(0,0,1),this.ng+this.lon);if(u.quaternion.copy(R).multiply(Z),u.position.set(B.x,B.y,.12).sub(this._[4].set(0,k,0).applyQuaternion(u.quaternion)),this.lon%(2*$e)!==0&&!n){let V=this._[4].set(0,.95-k,0);u.position.add(V).sub(V.applyQuaternion(u.quaternion))}u.updateMatrixWorld();let M=(this._m=this._m||new Ut).copy(u.matrixWorld).invert(),x=(V,iB)=>V.copy(iB).applyMatrix4(M);this.vtS=this.vtS||this.x.map(()=>tU()),this._w=this._w||[];let $=B.vx*B.ny-B.vy*B.nx,q=r?yA($):0;this.buocChan+=(r?$*B.huong:0)*t*3.9;let g=this.buocChan,f=FA(1,q/2.4),b=di(e*2.1)*.012,J=this.vtS;J[0].copy(this.J[0]),J[0].y+=this.nhun*.8+yA(qU(g))*.045*f-.035*f-(r?.03:0),J[0].x+=di(g)*.015*f;let S=this._e=this._e||new mi,v=this.nem,j=r?.1+f*.12-this.nhun*1.4:n?-.12:.05;this.wq[0].setFromEuler(S.set(j*.4,di(g)*.12*f,0));for(let[V,iB]of[["lung1",1],["lung2",1.7]]){let dB=o[V];J[dB].copy(this.J[dB]).sub(this.J[Mi.cha[dB]]).applyQuaternion(this.wq[Mi.cha[dB]]).add(J[Mi.cha[dB]]),J[dB].y+=b*iB,this.wq[dB].setFromEuler(S.set(j*(.5+iB*.35),-di(g)*.13*f*iB-v*.4*iB,n?di(e*2.3)*.05:0))}let X=V=>J[V].copy(this.J[V]).sub(this.J[Mi.cha[V]]).applyQuaternion(this.wq[Mi.cha[V]]).add(J[Mi.cha[V]]);X(o.co);let W=this._[5].set(i.nhin?.[0]??B.huong,i.nhin?.[1]??0,.35);n&&W.set(l-B.x,I-B.y,1.5),a&&W.set(di(e*9),.6,1),this.nhin.lerp(W.normalize(),A(9));let z=this._[6].copy(this.nhin).applyQuaternion(this._q[2].copy(u.quaternion).invert()),O=je(bp(z.x,BU(.15,z.z)),-1,1),H=je(-Math.asin(je(z.y,-1,1)),-.75,.55);this.wq[o.co].setFromEuler(S.set(j*.5+H*.3,O*.35,0)),X(o.dau);let Y=i.rung?di(e*60)*.06*i.rung:0;this.gap.value=H*.85*1.1,this.wq[o.dau].setFromEuler(S.set(H*.85+Y,O*.85,di(g)*.05*f+di(e*1.3)*.02+Y));let aB=this._[7],T=this._[8];for(let V of"TP"){let iB=V==="T"?1:-1,dB=o["dui"+V],AB=o["cang"+V],kB=o["chan"+V];X(dB);let wB=g+(V==="T"?0:$e),cB=aB,jB=900,XB=1;if(r&&!a){let rB=.13+.03*f;cB.set(iB*rB,.17+BU(0,di(wB+.6))*.2*f,0+qU(wB)*.36*f+(f<.2?V==="T"?.05:-.05:0)),cB.applyMatrix4(u.matrixWorld)}else if(n||a)cB.set(J[dB].x*1.25,J[dB].y-.66,-.06).applyMatrix4(u.matrixWorld),cB.x+=-B.vx*.045+di(e*5.2+iB*1.4)*.09,cB.y+=FA(.3,yA(B.vx)*.02)+BU(0,B.vy)*-.012,cB.z+=iB*.06,jB=120,XB=.28;else{let rB=e*(B.vy>2?15:11)+iB*1.57;cB.set(J[dB].x*1.3,J[dB].y-.5+qU(rB)*.13,.05+di(rB)*.42).applyMatrix4(u.matrixWorld),cB.x-=B.vx*.012,cB.y-=B.vy*.012,jB=260,XB=.6}let BB=d["chan"+V].mot(cB,t,jB,XB);x(this._[9],BB),T.set(iB*.18,0,1),this.chi(dB,AB,this._[9],T),J[kB].copy(this.J[kB]).sub(this.J[AB]).applyQuaternion(this.wq[AB]).add(J[AB]);let oB=this._[10];if(r&&!a){let rB=BU(0,di(wB+.6))*f;oB.set(this.D[kB].x-this.J[kB].x,-.13-rB*.12,.26)}else oB.set(.02*iB,-.2,.2).applyQuaternion(this.wq[AB]).add(this._[11].set(0,.02,.05));this.dat(kB,oB)}for(let V of"TP"){let iB=V==="T"?1:-1,dB=o["tay1"+V],AB=o["tay2"+V],kB=o["ban"+V];X(dB);let wB=aB,cB=260,jB=.7;T.set(iB*.7,-.5,-.6);let XB=B.huong>0==(V==="P");if(n){let rB=tc(l-B.x,I-B.y)||1,JB=V==="P"?.98:.84;wB.set(B.x+(l-B.x)/rB*JB,B.y+(I-B.y)/rB*JB,.12+(V==="P"?.05:-.03)),cB=1400,jB=1,T.set(iB*1,.1,-.2)}else if(a)wB.set(iB*.62,1.5,.2).applyMatrix4(u.matrixWorld);else if((v>0||s.tt==="bay"||s.tt==="can")&&!XB){if(wB.set(B.x+(s.x-B.x)*.02+s.dx*.68,B.y+.82+s.dy*.6,.3),s.tt==="can"){let rB=tc(l-B.x,I-B.y-.8)||1;wB.set(B.x+(l-B.x)/rB*.62,B.y+.8+(I-B.y-.8)/rB*.6,.3)}cB=1100}else if(r){if(!XB)wB.set(iB*.22,1.06+di(e*2.1)*.012+yA(qU(g))*.03*f,.42).applyMatrix4(u.matrixWorld);else{let rB=g+(V==="T"?$e:0);wB.set(iB*(.3+.04*f),.86+BU(0,qU(rB))*.12*f,qU(rB)*.34*f+.05).applyMatrix4(u.matrixWorld)}cB=300}else{let rB=e*(B.vy>2?14:17)*-iB+iB;wB.set(iB*.46+qU(rB)*.12,1.42+di(rB)*.42,.18+qU(rB)*.36).applyMatrix4(u.matrixWorld),wB.y-=B.vy*.014,cB=330,jB=.55}let BB=d["tay"+V].mot(wB,t,cB,jB);this.chi(dB,AB,x(this._[9],BB),T),J[kB].copy(this.J[kB]).sub(this.J[AB]).applyQuaternion(this.wq[AB]).add(J[AB]);let oB=this._[10];n?oB.set(l-B.x,I-B.y,0).applyQuaternion(this._q[2]):oB.copy(J[kB]).sub(J[AB]),this.dat(kB,oB),XB||this.tayThe.copy(J[kB]).addScaledVector(oB.normalize(),.12).applyMatrix4(u.matrixWorld)}for(let V=0;V<4;V++){let iB=o["ta"+V];X(iB);let dB=this._[9].copy(J[iB]).applyMatrix4(u.matrixWorld),AB=aB,kB=V%2?-1:1,wB=V<2?1:-1,cB=r?.1+f*.1*(V%2?di(g):-di(g))*wB:.24;AB.set(kB*cB*.7,0,wB*cB).applyQuaternion(u.quaternion).add(dB);let jB=je(-B.vy*.05,-.35,1.1);if(AB.x-=je(B.vx*.055,-.6,.6)-(B.gioX||0)*.005+di(e*9+V)*.012*(1+tc(B.vx,B.vy)*.14),AB.y-=.5*(1-jB*.75),jB>.3){let BB=(jB-.3)*.5;AB.x+=kB*BB*.6,AB.z+=wB*BB*.4}this.ta[V].mot(AB,t,r?150:100,.34);let XB=this._[10].copy(this.ta[V].p).sub(dB).applyQuaternion(this._q[2]);XB.x+=kB*.03,wB>0&&XB.z<.02&&(XB.z=.02),wB<0&&XB.z>-.02&&(XB.z=-.02),this.dat(iB,XB)}for(let V=0;V<this.x.length;V++){let iB=Mi.cha[V];iB<0?(this.x[V].quaternion.copy(this.wq[V]),this.x[V].position.copy(J[V])):this.x[V].quaternion.copy(this._q[3].copy(this.wq[iB]).invert()).multiply(this.wq[V])}}lonNhao(B){this.lonV=B}dat0(){for(let B in this.lx)this.lx[B].moi=!0;this.ta.forEach(B=>B.moi=!0),this.lon=0,this.lonV=0}tay2(B){return B.copy(this.lx.tayT.p).add(this.lx.tayP.p).multiplyScalar(.5)}};var vA=U=>()=>(U=U*16807%2147483647)/2147483647,{sin:oi,cos:Fi,PI:Jp,max:zq,min:_q,hypot:ic,floor:WA,abs:I1}=Math,HA={value:-99},ec=["#25d8e8","#ff4fc3"];function jp(U,B){let t=Array.from({length:8},(i,e)=>{let s=B.nam[e];return new ft(s?.x??0,s?.y??-999,s?.mau??0,s?.r??0)});U.ten="da2",U.u={...U.u,uLua:HA,uNam:{value:t},uNm:{value:ec.map(i=>new VB(i))}},U.fDau+=" uniform float uLua; uniform vec4 uNam[8]; uniform vec3 uNm[2]; float g_z2,g_z3,g_z4,g_nut,g_mem;",U.fMau=`vec3 n0=normalize(vNg); g_a=ba(van,vTG,n0,.075); g_b=ba(van,vTG+3.,n0,.31); g_c=ba(van,mat3(.80,.60,0.,-.60,.80,0.,.28,.0,.96)*(vTG+vec3(g_b.b,g_b.r,g_b.g)*.55),n0,.83); g_n=vec3(g_b.rg-.5,0.)*1.1+vec3(g_a.rg-.5,0.)*.8; float y=vTG.y; g_vl=smoothstep(.34,.66,vVl+(vec4(g_b.b,g_b.r,g_b.g,g_b.b)-.5)*.55); g_n+=vec3(g_c.rg-.5,0.)*1.15*(1.-max(max(g_vl.y*.7,g_vl.z),max(vDo,vLoi)));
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
 kc*=1.-.58*g_z3*smoothstep(-1.6,-3.6,vTG.z); kc*=1.-.4*smoothstep(-1.5,-3.1,vTG.z)*smoothstep(.15,.7,n0.z)*(1.-max(g_vl.z,g_vl.w)); float ps=smoothstep(.02,.75,vPhong+(g_b.b-.5)*.25*step(.02,vPhong)); kc=mix(kc,mix(vec3(.75,.16,.12),vec3(.95,.09,.07),ps),ps*.9); float kh=mix(.42,1.,smoothstep(.2,.95,vAo)); kc*=mix(vec3(kh)*mix(vec3(1.05,.8,.72),vec3(1.),kh),vec3(1.),.12); diffuseColor.rgb=kc;`,U.fNham="roughnessFactor=mix(.9,.26+g_b.b*.3,g_vl.x); roughnessFactor=mix(roughnessFactor,.5,(1.-g_vl.x)*smoothstep(52.,44.,vTG.y)*.5); roughnessFactor=mix(roughnessFactor,.2+g_a.b*.22,g_vl.z); roughnessFactor=mix(roughnessFactor,.32,g_vl.w); roughnessFactor=mix(roughnessFactor,.3,max(vDo,vLoi)); roughnessFactor=mix(roughnessFactor,.8,g_tuyet); roughnessFactor=mix(roughnessFactor,.45,smoothstep(.1,.8,vPhong));",U.fSang=`totalEmissiveRadiance+=vec3(1.,.12,.05)*pow(max(vPhong,0.),1.6)*(.75+.35*sin(uT*30.))*1.25; totalEmissiveRadiance+=vec3(.8,.1,.06)*vDo*(.12+.14*(.5+.5*sin(uT*3.2))); totalEmissiveRadiance+=g_vl.z*vec3(.05,.035,.03); totalEmissiveRadiance+=g_vl.w*vec3(.35,.13,.02)*smoothstep(.7,.95,g_b.b)*.5*smoothstep(-4.,-1.,vTG.z);
 float nd=.62+.38*sin(uT*1.6+vTG.y*.35+g_a.b*9.); float sauz=smoothstep(-9.,1.,vTG.z)*.75+.25; totalEmissiveRadiance+=vec3(3.4,.72,.07)*g_nut*nd*sauz*(1.-smoothstep(.3,.8,vPhong));
 if(g_z2>.01){ vec3 as=vec3(0.); for(int i=0;i<8;i++){ vec3 d=vTG-vec3(uNam[i].x,uNam[i].y-.6,.4); as+=uNm[uNam[i].z>.5?1:0]*exp(-dot(d,d)*.045)*uNam[i].w; } totalEmissiveRadiance+=as*(diffuseColor.rgb*1.5+.012)*g_z2; totalEmissiveRadiance+=vec3(.25,.95,1.)*g_co*g_z2*.10; float tl=smoothstep(.80,.92,g_c.a)*step(.5,g_vl.x); totalEmissiveRadiance+=mix(vec3(.2,.9,1.),vec3(1.,.4,.9),step(.5,g_a.b))*tl*.55*g_z2*(.5+.5*sin(uT*1.4+g_a.g*40.)); }
 float gl=exp(-max(0.,vTG.y-uLua)*.19)*smoothstep(13.,3.,vTG.x)*step(uLua-3.,vTG.y)*step(90.,vTG.y); totalEmissiveRadiance+=vec3(1.,.27,.05)*(diffuseColor.rgb*1.5+.012)*gl*(1.15-.75*nn2.y)*(.9+.1*sin(uT*5.+vTG.x));`.replace("nn2.y","normalize(vNg).y")}var dr=(U,B,t,i="color",e=3)=>{let s=new pt;return s.setAttribute("position",new EB(U,3)),B&&s.setAttribute("normal",new EB(B,3)),t&&s.setAttribute(i,new EB(t,e)),B||s.computeVertexNormals(),s};function $1(U,B,t,i){let e=[],s=[],n=[];for(let r=0;r<B;r++){let A=U()*6.28,a=U()*.17,d=Fi(A)*a,o=oi(A)*a,c=U()*6.28,p=t*(.55+U()*.6),l=.35+U()*.5,I=Fi(c),h=oi(c),m=i*(.7+U()*.5),u=d,k=0,Z=o,R=m;for(let M=1;M<=3;M++){let x=M/3,$=d+I*l*p*x*x*.7,q=o+h*l*p*x*x*.7,g=p*x*(1-l*.22*x),f=m*(1-x*x);e.push(u-h*R,k,Z+I*R,u+h*R,k,Z-I*R,$-h*f,g,q+I*f,$-h*f,g,q+I*f,u+h*R,k,Z-I*R,$+h*f,g,q-I*f);let b=(M-1)/3;n.push(b,b,x,x,b,x);for(let J=0;J<6;J++)s.push(I*.35,1,h*.35+.35);u=$,k=g,Z=q,R=f}}return dr(e,s,n,"aT",1)}function R1(U){let B=vA(U),t=[],i=[],e=[],s=(d,o,c)=>{d.forEach((p,l)=>{t.push(...p),e.push(...o[l]||o[0]),i.push(...c[l]||c[0])})},n=[],r=(B()-.5)*1.3,A=(d,o,c,p)=>{for(let I=0;I<6;I++){let h=I/6*2*Jp,m=(I+1)/6*2*Jp,u=[.17,.085,.07],k=(g,f,b)=>[g[0]+Fi(b)*f,g[1],g[2]+oi(b)*f],Z=k(d,c,h),R=k(d,c,m),M=k(o,p,h),x=k(o,p,m),$=[Fi(h),.2,oi(h)],q=[Fi(m),.2,oi(m)];s([Z,M,R],[u],[$,$,q]),s([R,M,x],[u],[q,$,q])}},a=[0,-.3,0];for(let d=1;d<=4;d++){let o=[oi(d*.8)*r*.35,d*.42,(B()-.5)*.2];A(a,o,.17-d*.022,.15-d*.022),a=o}for(let d=0;d<5;d++){let o=d/5*6.28+B(),c=.7+B()*.7,p=[a[0]+Fi(o)*c,a[1]+.45+B()*.7,a[2]+oi(o)*c*.7];A(a,p,.075,.03),n.push([...p,.62+B()*.3])}n.push([a[0],a[1]+1.15,a[2],.85]);for(let[d,o,c,p]of n){let l=new WU(1,3),I=l.attributes.position;for(let h=0;h<I.count;h+=3){let m=[],u=[],k=[];for(let Z=0;Z<3;Z++){let R=I.getX(h+Z),M=I.getY(h+Z),x=I.getZ(h+Z),$=p*(1+.2*oi(R*7+d*5)*oi(M*8+o)+.12*oi(x*13+R*9));m.push([d+R*$,o+M*$*.78,c+x*$]);let q=.5+.5*M+(B()-.5)*.35;u.push([.62+.38*q,.2+.42*q,.36+.36*q]),k.push([R,M+.35,x])}s(m,u,k)}for(let h=0;h<74;h++){let m=B()*6.28,u=B()*2-1,k=Math.sqrt(1-u*u),Z=p*(1.02+B()*.16),R=[d+Fi(m)*k*Z,o+u*Z*.8,c+oi(m)*k*Z],M=.042+B()*.04,x=B()*6.28,$=[Fi(x)*M,oi(x)*M,(B()-.5)*M],q=[-oi(x)*M,Fi(x)*M,(B()-.5)*M],g=B()<.3?[1,.86,.9]:[1,.52+B()*.2,.7],f=[Fi(m)*k,u+.3,oi(m)*k+.3];s([[R[0]-$[0],R[1]-$[1],R[2]-$[2]],[R[0]+q[0],R[1]+q[1],R[2]+q[2]],[R[0]+$[0],R[1]+$[1],R[2]+$[2]]],[g],[f]),s([[R[0]-$[0],R[1]-$[1],R[2]-$[2]],[R[0]+$[0],R[1]+$[1],R[2]+$[2]],[R[0]-q[0],R[1]-q[1],R[2]-q[2]]],[g],[f])}}return dr(t,i,e)}function M1(U){let B=vA(U),t=[],i=[],e=[];for(let s=0;s<5;s++){let n=(B()-.5)*.9,r=(B()-.5)*.7,A=.25+B()*.6,a=.12+B()*.17,d=(B()-.5)*.3,o=10,c=[[.035,0,0],[.03,A*.6,.15],[.03,A,.5],[a,A-.02,1],[a*.98,A+a*.18,.55],[a*.7,A+a*.55,.4],[a*.3,A+a*.74,.35],[0,A+a*.78,.35]];for(let p=0;p<c.length-1;p++)for(let l=0;l<o;l++){let I=l/o*6.283,h=(l+1)/o*6.283,[m,u,k]=c[p],[Z,R,M]=c[p+1],x=(q,g,f)=>[n+d*g+Fi(f)*q,g,r+oi(f)*q],$=p>3?.4+(p-3)*.25:p===2?-1:.1;for(let[q,g,f]of[[x(m,u,I),k,I],[x(Z,R,I),M,I],[x(m,u,h),k,h],[x(m,u,h),k,h],[x(Z,R,I),M,I],[x(Z,R,h),M,h]])t.push(...q),e.push(g),i.push(Fi(f),$,oi(f))}}return dr(t,i,e,"aS",1)}function Gp(U){let B=vA(U),t=[],i=[];for(let e=0;e<6;e++){let s=(B()-.5)*.5,n=(B()-.5)*.4,r=.4+B()*1.1,A=.06+B()*.09,a=(B()-.5)*.9,d=(B()-.5)*.7,o=6,c=(p,l,I)=>[s+a*l+Fi(I)*p,l-.08,n+d*l+oi(I)*p];for(let p=0;p<o;p++){let l=p/o*6.283,I=(p+1)/o*6.283,h=[c(A*.8,0,l),c(A,r*.7,l),c(A*.8,0,I),c(A,r*.7,I)],m=c(0,r,0);for(let[u,k]of[[h[0],0],[h[1],.7],[h[2],0],[h[2],0],[h[1],.7],[h[3],.7],[h[1],.7],[m,1],[h[3],.7]])t.push(...u),i.push(k)}}return dr(t,null,i,"aS",1)}function g1(U){let B=[],t=[],i=[];for(let e=0;e<7;e++){let s=(U()-.5)*.5,n=(U()-.5)*.4,r=.7+U()*1.3,A=.022+U()*.022,a=U()*6.28,d=s,o=n;for(let c=0;c<4;c++){let p=c/4,l=(c+1)/4,I=s+oi(a+l*3)*.06,h=n+Fi(a+l*3)*.05,m=A*(1-p*.5)+0,u=A*(1-l*.82);B.push(d-m,-r*p,o,d+m,-r*p,o,I-u,-r*l,h,I-u,-r*l,h,d+m,-r*p,o,I+u,-r*l,h),i.push(p,p,l,l,p,l);for(let k=0;k<6;k++)t.push(.2,.25,1);d=I,o=h}}return dr(B,t,i,"aT",1)}function zp(U,B,t){let i=vA(77),e=U.man.dh,s=new Ut,n=new Qt,r=new mi,A=new F,a=new F,d=(W,z,O,H,Y={})=>{if(!O.length)return null;let aB=new Li(W,z,O.length);return O.forEach((T,V)=>{H(T,V),aB.setMatrixAt(V,s.compose(a,n,A))}),aB.receiveShadow=!0,aB.castShadow=!!Y.bong,aB.computeBoundingSphere(),aB.userData.tong=O.length,U.canh.add(aB),aB},o=$1(i,9,.5,.024),c=it(new DB({side:Rt,roughness:.75}),{ten:"co-2",rim:.5,vDau:"attribute float aT; varying float vCao; varying vec3 vGoc; uniform vec3 uNguoi;",vTG:"vCao=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGoc=g0; float gi=sin(uT*1.7+g0.x*.5+g0.z*.4)*.5+sin(uT*3.9+g0.x*1.3)*.25; tgw.x+=(gi*.16*uGio+.05)*aT*aT; vec3 dn=g0-uNguoi; float dd=length(dn); if(dd<1.1) tgw.xyz+=normalize(dn+vec3(.001))*vec3(1.,.0,1.)*(1.1-dd)*.45*aT-vec3(0.,(1.1-dd)*.22*aT,0.);",fDau:"varying float vCao; varying vec3 vGoc; uniform sampler2D van;",u:{van:{value:t}},fMau:"float q=texture2D(van,vGoc.xz*.09+vGoc.y*.03).b; float hg=smoothstep(49.,54.,vGoc.y); vec3 k1=mix(vec3(.10,.26,.12),vec3(.01,.12,.17),hg), k2=mix(mix(vec3(.42,.72,.34),vec3(.80,.86,.42),q),mix(vec3(.05,.55,.60),vec3(.30,.90,.80),q),hg); diffuseColor.rgb=mix(k1,k2,vCao);",fSang:"totalEmissiveRadiance+=vec3(.05,.55,.62)*smoothstep(49.,54.,vGoc.y)*vCao*vCao*.5;",fCuoi:"outgoingLight*=mix(.55,1.,vCao);"}),p=new Map,l=[],I=[],h=[],m=[];for(let[W,z,O,H]of B){if(z>168||H<.25)continue;let Y=i(),aB=z<50?1:z<106?2:3;if(aB===1&&Y<.006&&O<-2&&O>-8.5&&l.push([W,z,O]),aB===2&&(Y<.012&&(O<-1.4||O>.55)?I.push([W,z,O]):Y<.02&&O<-1.6&&h.push([W,z,O])),aB===3&&Y<.014&&O<-1.5&&m.push([W,z,O]),aB===3||O<-7.5||i()>(O>-2?.5:.3)*(aB===2?.7:1))continue;let T=WA(z/12);p.has(T)||p.set(T,[]),p.get(T).push([W,z,O])}for(let[W,z]of p)U.dai.push([d(o,c,z,([O,H,Y])=>{a.set(O+(i()-.5)*.25,H-.05,Y+(i()-.5)*.25),n.setFromEuler(r.set(0,i()*6.28,0));let aB=(.5+i()*.75)*(Y>.3?.62:1);A.set(aB,aB*(.8+i()*.5),aB)}),W*12]);U.dai2=[];let u=(W,z,O)=>{W&&(W.frustumCulled=!1,U.le.push(W),U.dai2.push([W,z,O]))},k=(W,z)=>{let O=[];for(let H of W)O.every(Y=>ic(Y[0]-H[0],Y[1]-H[1],Y[2]-H[2])>z)&&O.push(H);return O};U.ho=[];let Z=new Map,R=(W,z,O)=>WA(W)+WA(z/1.5)*1e3+WA(O)*1e6;for(let[W,z,O]of B)if(z<50){let H=R(W,z,O);Z.set(H,(Z.get(H)||0)+1)}let M=(W,z,O)=>{let H=0;for(let Y=-1;Y<2;Y++)for(let aB=-1;aB<2;aB++){let T=0;for(let V=-1;V<2;V++)T+=Z.get(R(W+Y*1.1,z+V*1.5,O+aB))||0;T>2&&H++}return H},x=B.filter(([W,z,O,H])=>z>.4&&z<49&&O<-2.2&&O>-5.6&&H>.4&&I1(W)<19&&e.d(W,z+2)>.7).map(W=>[...W,M(...W)]).filter(W=>W[4]>=7).sort((W,z)=>z[4]-W[4]);for(let[W,z,O]of x)U.ho.every(H=>ic(H[0]-W,H[1]-z)>7)&&U.ho.push([W,z,O]);{let[W,z]=he.hobac.map(Hi),O=it(new DB({map:re(z),roughness:.75}),{ten:"hobac",rim:.6,fMau:"float g_nc=smoothstep(.45,.65,1.-diffuseColor.r/max(diffuseColor.g,.01)); diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.62,1.12,.84),vec3(.16,.72,.68)+.10*sin(vTG.x*5.+uT*1.3)*sin(vTG.z*6.-uT)+.05*sin(vTG.x*13.-uT*2.),g_nc);",fNham:"roughnessFactor=mix(roughnessFactor,.12,g_nc);",fSang:"totalEmissiveRadiance+=vec3(.02,.16,.15)*g_nc;"});u(d(Re(W),O,U.ho,([H,Y,aB],T)=>{let V=2+i()*.8;a.set(H,Y-.34*V,aB),n.setFromEuler(r.set(.2,T*2.4,0)),A.set(V,V,V)},{bong:!0}),0,54)}let $=it(new DB({vertexColors:!0,side:Rt,roughness:.85}),{ten:"hoa",rim:.55,vTG:"vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float gi=sin(uT*1.1+g0.x*.3)*.6+sin(uT*2.7+g0.x+position.y*2.)*.3; tgw.x+=gi*.03*uGio*position.y*position.y;",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(.26,.15,.18)*step(.4,diffuseColor.r);"}),q=k(l,2.6).filter(([W,z,O])=>e.d(W,z+2.6)>.7&&U.ho.every(H=>ic(H[0]-W,H[1]-z,H[2]-O)>2.4));[5,11,23].forEach((W,z)=>u(d(R1(W),$,q.filter((O,H)=>H%3===z),([O,H,Y])=>{a.set(O,H-.1,Y),n.setFromEuler(r.set((i()-.5)*.1,i()*6.28,(i()-.5)*.12));let aB=.62+i()*.55;A.set(aB,aB,aB)},{bong:!0}),0,56));{let[W,z]=he.rangkhon.map(Hi),O=new mt,H=it(new DB({map:re(z),roughness:.3}),{ten:"rangto",rim:.9,u:{van:{value:t}},vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR; uniform sampler2D van; float g_h;",fMau:"vec4 vb=texture2D(van,vTG.xy*.05),vc=texture2D(van,vTG.xy*.17+.3); g_h=length((vTG.xy-vec2(-.6,205.5))/vec2(6.6,8.2))+(vb.b-.5)*.34+(vc.b-.5)*.12; if(vR.z>0.&&g_h<1.) discard; float soc=texture2D(van,vec2(vTG.x*.09,vTG.y*.006)).b; vec3 me=mix(vec3(.80,.75,.64),vec3(.95,.93,.87),smoothstep(.25,.75,soc)); me=mix(me,vec3(.86,.66,.36),smoothstep(.6,.9,vb.g)*.35); me=mix(me,vec3(.84,.63,.36),smoothstep(.95,.3,vR.y)*.6); me*=.86+.28*vc.b; if(vR.z>0.) me=mix(me,mix(vec3(.10,.04,.02),vec3(.52,.27,.08),vc.b),smoothstep(1.24,1.02,g_h)); diffuseColor.rgb=me;",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.07;"}),Y=new NB(Re(W),H);Y.scale.setScalar(21),Y.position.set(0,178.5,-13),Y.receiveShadow=!0;let aB=new NB(new zt(1,48,32),it(new DB({side:Lt,roughness:.42}),{ten:"hoctrong",rim:.25,u:{van:{value:t}},fDau:"uniform sampler2D van;",fMau:"vec4 vb=texture2D(van,vTG.xy*.045),vc=texture2D(van,vTG.xy*.15); diffuseColor.rgb=mix(vec3(.09,.035,.02),vec3(.46,.22,.08),vb.b*.6+vc.b*.4)*smoothstep(-18.,-9.,vTG.z);",fPhap:"normal=normalize(normal+vec3(vc.rg-.5,0.)*1.1);",fSang:"totalEmissiveRadiance+=vec3(.5,.13,.02)*smoothstep(.72,.95,vc.a)*.6;"}));aB.scale.set(9,10.4,7),aB.position.set(-.6,205.2,-9.5),O.add(Y,aB),O.userData.tong=1,U.canh.add(O),u(O,172,226)}let g=(W,z,O,H)=>it(new DB({roughness:.35,side:Rt}),{ten:W,rim:.9,vDau:"attribute float aS; varying float vS; varying float vR;",vTG:"vS=aS; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vR=fract(sin(dot(g0.xy,vec2(12.9,78.2)))*437.5);",fDau:"varying float vS; varying float vR;",fMau:`vec3 ms=mix(vec3(${z}),vec3(${O}),step(.5,vR)); diffuseColor.rgb=mix(vec3(.10,.07,.20),ms,vS);`,fSang:`totalEmissiveRadiance+=ms*vS*vS*${H}*(.8+.2*sin(uT*1.7+vR*30.));`}),f=g("namnho",".08,.80,.90","1.,.22,.70","1.05"),b=g("tinhthe",".25,.80,1.",".72,.35,1.",".75"),J=g("than","1.,.26,.03","1.,.42,.06","1.5"),S=([W,z,O])=>{a.set(W,z-.05,O),n.setFromEuler(r.set(0,i()*6.28,(i()-.5)*.2));let H=(.55+i()*.8)*(O>0?.5:1);A.set(H,H,H)},v=k(I,.9);[3,9].forEach((W,z)=>u(d(M1(W),f,v.filter((O,H)=>H%2===z),S),48,110)),u(d(Gp(7),b,k(h,1.2),S),48,110),u(d(Gp(15),J,k(m,1.4),S),104,172);let j=[];for(let W of U.man.khoi){if(W.m!==ZB&&W.m!==jt)continue;let[z,O,H,Y]=W.hop;if(O<12||O>104||H-z>30)continue;let aB=O>48?4:2.5;for(let T=z;T<H;T+=1/aB){let V=T+i()*.3,iB=O-1.5,dB=0;for(;e.d(V,iB)>.03&&dB++<60&&iB<Y;)iB+=.08;iB<Y&&e.d(V,iB+.5)<0&&j.push([V,iB+.12,(i()-.75)*2.4])}}let X=it(new DB({side:Rt,roughness:.9}),{ten:"reu-2",rim:.5,vDau:"attribute float aT; varying float vC; varying float vGy;",vTG:"vC=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGy=g0.y; tgw.x+=(sin(uT*1.3+g0.x)*.5+sin(uT*2.9+g0.x*2.)*.25)*.13*uGio*aT*aT;",fDau:"varying float vC; varying float vGy;",fMau:"float hg=smoothstep(50.,54.,vGy); diffuseColor.rgb=mix(mix(vec3(.10,.24,.10),vec3(.42,.66,.32),vC),mix(vec3(.05,.05,.14),vec3(.10,.50,.55),vC),hg);",fSang:"totalEmissiveRadiance+=mix(vec3(.1,.9,1.),vec3(1.,.35,.85),step(.6,fract(vGy*.37)))*smoothstep(.55,1.,vC)*smoothstep(50.,54.,vGy)*1.3;"});u(d(g1(i),X,j,([W,z,O])=>{a.set(W,z,O),n.setFromEuler(r.set(0,i()*6.28,0));let H=.5+i()*.9;A.set(H,H,H)}),8,108),U.dem={co:B.length,cay:q.length,nam:v.length,day:j.length}}var _p=U=>()=>(U=U*16807%2147483647)/2147483647;async function Xp(U){return new Response(new Blob([U]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}function q1(U,B){let t={ten:"da",rim:.75,u:{van:{value:U}},vDau:"attribute vec2 aDa; attribute vec4 aVl; attribute vec2 aVk; varying float vAo,vDo,vLoi,vPhong; varying vec4 vVl; varying vec3 vNg; uniform vec4 uDau[6]; uniform float uRung;",vThan:`vAo=aDa.x; vVl=aVl; vDo=aVk.x; vLoi=aVk.y; vNg=normal;
 vPhong=0.; vec3 pw=(modelMatrix*vec4(position,1.)).xyz; for(int i=0;i<6;i++){ vec4 d=uDau[i]; if(d.z<=0.) continue; float r=length(vec3(pw.xy-d.xy,pw.z*.7)); float k=exp(-r*r*1.1)*d.z; vPhong=max(vPhong,k); } float mach=vDo*(.5+.5*sin(uT*3.2)); transformed+=normal*(vPhong*(.2+.07*sin(uT*46.)*smoothstep(.45,1.,vPhong))+mach*.06);`,fDau:`varying float vAo,vDo,vLoi,vPhong; varying vec4 vVl; varying vec3 vNg; uniform sampler2D van; uniform float uTuyet; vec4 g_a,g_b,g_c,g_vl; vec3 g_n; float g_tuyet,g_co;
 vec4 ba(sampler2D t, vec3 p, vec3 n, float s){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; return texture2D(t,p.zy*s)*w.x+texture2D(t,p.xz*s)*w.y+texture2D(t,p.xy*s)*w.z; }`,fMau:`vec3 n0=normalize(vNg); g_a=ba(van,vTG,n0,.075); g_b=ba(van,vTG+3.,n0,.31); g_c=ba(van,mat3(.80,.60,0.,-.60,.80,0.,.28,.0,.96)*(vTG+vec3(g_b.b,g_b.r,g_b.g)*.55),n0,.83); g_n=vec3(g_b.rg-.5,0.)*1.1+vec3(g_a.rg-.5,0.)*.8; float y=vTG.y; g_vl=smoothstep(.34,.66,vVl+(vec4(g_b.b,g_b.r,g_b.g,g_b.b)-.5)*.55); g_n+=vec3(g_c.rg-.5,0.)*1.15*(1.-max(max(g_vl.y*.7,g_vl.z),max(vDo,vLoi)));
 float lop=texture2D(van,vec2(vTG.x*.006+vTG.z*.01,y*.055+g_a.b*.09)).b; vec3 d1=vec3(.62,.37,.19),d2=vec3(.47,.26,.135),d3=vec3(.78,.53,.31); vec3 da=mix(d2,d1,smoothstep(.3,.62,lop)); da=mix(da,d3,smoothstep(.62,.86,lop)*.8); da*=.72+.55*g_a.b; da*=.88+.24*g_b.b; da*=.93+.14*g_c.b; da*=.9+.2*g_c.a; da*=1.+clamp((g_c.g-g_c.r)*.55,-.16,.16); float toa=smoothstep(35.,75.,y); da=mix(da,da*vec3(.95,.76,.78),toa); da=mix(da,mix(vec3(dot(da,vec3(.33))),da,.5)*vec3(.78,.9,1.12),smoothstep(94.,116.,y)*(1.-smoothstep(150.,170.,y)*.6));
 vec3 den=mix(vec3(.045,.05,.068),vec3(.105,.115,.15),g_a.b)*(.75+.5*g_b.b); den=mix(den,vec3(.15,.13,.24),.22*smoothstep(.5,.9,lop)); vec3 bang=mix(vec3(.36,.66,.83),vec3(.75,.92,.98),smoothstep(.25,.8,g_a.b*.6+g_b.b*.4));
 float vach=texture2D(van,vec2(vTG.x*.32+vTG.z*.2,y*.012)).b; vec3 men=mix(vec3(.84,.80,.71),vec3(.91,.89,.84),smoothstep(.3,.7,vach)); men=mix(men,vec3(.86,.68,.36),smoothstep(.66,.95,g_a.b)*.3); men=mix(men,vec3(.8,.62,.35),(1.-smoothstep(156.,164.,y))*.5); vec3 sau=mix(vec3(.10,.045,.022),vec3(.34,.17,.06),smoothstep(.3,.75,g_b.b*.35+g_a.b*.25+texture2D(van,vTG.xy*.021+.3).b*.4));
 vec3 kc=da; kc=mix(kc,den,g_vl.x); kc=mix(kc,bang,g_vl.y); kc=mix(kc,men,g_vl.z); kc=mix(kc,sau,g_vl.w); vec3 thit=mix(vec3(.62,.12,.11),vec3(.86,.29,.25),g_a.b); kc=mix(kc,thit,max(vDo,vLoi));
 float mem=1.-max(max(g_vl.x,g_vl.y),max(max(g_vl.z,g_vl.w),max(vDo,vLoi))); g_co=smoothstep(.52,.8,n0.y+(g_b.b-.5)*.5)*mem*(1.-smoothstep(92.,106.,y)); vec3 co=mix(vec3(.13,.24,.045),vec3(.36,.47,.10),g_b.b); co=mix(co,co*vec3(1.05,.82,.6),toa*.7); kc=mix(kc,co,g_co); float reu=smoothstep(.55,.8,g_a.b)*smoothstep(-.2,.6,n0.y)*mem*(1.-smoothstep(90.,110.,y)); kc=mix(kc,vec3(.23,.29,.09),reu*.55);
 g_tuyet=smoothstep(.36,.62,n0.y+(g_b.b-.5)*.45)*(1.-max(g_vl.z,max(g_vl.w,max(vDo,vLoi))))*smoothstep(98.,110.,y)*(1.-smoothstep(150.,158.,y))*smoothstep(.3,.6,vAo); kc=mix(kc,vec3(.86,.93,1.),g_tuyet);
 kc*=1.-.4*smoothstep(-1.5,-3.1,vTG.z)*smoothstep(.15,.7,n0.z)*(1.-max(g_vl.z,g_vl.w)); float ps=smoothstep(.02,.75,vPhong+(g_b.b-.5)*.25*step(.02,vPhong)); kc=mix(kc,mix(vec3(.75,.16,.12),vec3(.95,.09,.07),ps),ps*.9); float kh=mix(.42,1.,smoothstep(.2,.95,vAo)); kc*=mix(vec3(kh)*mix(vec3(1.05,.8,.72),vec3(1.),kh),vec3(1.),.12); diffuseColor.rgb=kc;`,fNham:"roughnessFactor=mix(.92,.34+g_b.b*.3,g_vl.x); roughnessFactor=mix(roughnessFactor,.14+g_b.b*.2,g_vl.y); roughnessFactor=mix(roughnessFactor,.2+g_a.b*.22,g_vl.z); roughnessFactor=mix(roughnessFactor,.32,g_vl.w); roughnessFactor=mix(roughnessFactor,.3,max(vDo,vLoi)); roughnessFactor=mix(roughnessFactor,.75,g_tuyet); roughnessFactor=mix(roughnessFactor,.45,smoothstep(.1,.8,vPhong));",fPhap:"float pm=mix(1.,.35,max(g_vl.z,g_tuyet)); normal=normalize(normal+(viewMatrix*vec4(g_n.x,g_n.y,g_n.x*.6,0.)).xyz*pm);",fSang:"totalEmissiveRadiance+=vec3(1.,.12,.05)*pow(max(vPhong,0.),1.6)*(.75+.35*sin(uT*30.))*1.25; totalEmissiveRadiance+=vec3(.8,.1,.06)*vDo*(.12+.14*(.5+.5*sin(uT*3.2))); totalEmissiveRadiance+=g_vl.y*vec3(.05,.2,.32)*.55*(1.-g_tuyet); totalEmissiveRadiance+=g_vl.z*vec3(.05,.035,.03); totalEmissiveRadiance+=g_vl.w*vec3(.35,.13,.02)*smoothstep(.7,.95,g_b.b)*.5;",fCuoi:"outgoingLight*=mix(.5,1.,smoothstep(.0,.75,vAo));"};return B?.so===2&&jp(t,B),it(new DB({roughness:.92,metalness:0}),t)}var EA=class{constructor(B,t,i,e){this.canh=B,this.man=e;let s=new DataView(t),n=8,r=s.getUint32(0,!0),A=s.getFloat32(4,!0);this.vl=q1(i,e),this.manh=[],this.dai=[],this.thong=[],this.le=[];let a=[];for(let d=0;d<r;d++){let o=s.getFloat32(n,!0),c=s.getFloat32(n+4,!0),p=s.getFloat32(n+8,!0),l=s.getUint32(n+12,!0),I=s.getUint32(n+16,!0);n+=20;let h=new XU(new Uint16Array(t,n,l*6),6),m=new XU(new Int8Array(t,n,l*12),12),u=new XU(new Uint8Array(t,n,l*12),12),k=new Float32Array(l*3),Z=new Int8Array(l*4),R=new Float32Array(l*2),M=new Float32Array(l);for(let g=0;g<l;g++){k[g*3]=(h.array[g*6]/800-2)*A,k[g*3+1]=(h.array[g*6+1]/800-2)*A,k[g*3+2]=(h.array[g*6+2]/800-2)*A,Z[g*4]=m.array[g*12+8],Z[g*4+1]=m.array[g*12+9],Z[g*4+2]=m.array[g*12+10],R[g*2]=u.array[g*12+6]/255,R[g*2+1]=u.array[g*12+7],M[g]=u.array[g*12+11];let f=Z[g*4+1]/127,b=R[g*2+1];f>.8&&b===ZB&&M[g]===0&&a.push([k[g*3]+o,k[g*3+1]+c,k[g*3+2]+p,R[g*2]])}n+=l*12;let x=new Uint16Array(t.slice(n,n+I*2));n+=I*2,n+=(4-I*2%4)%4;let $=new pt;$.setAttribute("position",new At(k,3)),$.setAttribute("normal",new At(Z,4,!0)),$.setAttribute("aDa",new At(R,2));{let g=new Float32Array(l*6),f=new Uint16Array(l);for(let j=0;j<l;j++){let X=R[j*2+1],W=X===jt?0:X===ni?1:X===Bi?2:X===St?3:X===ji?4:-1;W>=0&&(g[j*6+W]=1),M[j]===1&&(g[j*6+5]=1)}for(let j=0;j<I;j+=3)f[x[j]]+=2,f[x[j+1]]+=2,f[x[j+2]]+=2;for(let j=0;j<2;j++){let X=new Float32Array(l*6);for(let W=0;W<I;W+=3){let z=x[W]*6,O=x[W+1]*6,H=x[W+2]*6;for(let Y=0;Y<6;Y++){let aB=g[z+Y],T=g[O+Y],V=g[H+Y];X[z+Y]+=T+V,X[O+Y]+=aB+V,X[H+Y]+=aB+T}}for(let W=0;W<l;W++)for(let z=0;z<6;z++)X[W*6+z]=g[W*6+z]*.35+(f[W]?X[W*6+z]/f[W]:g[W*6+z])*.65;g=X}let b=new Float32Array(l*4),J=new Float32Array(l*4);for(let j=0;j<l;j++)J[j*4]=Z[j*4]/127,J[j*4+1]=Z[j*4+1]/127,J[j*4+2]=Z[j*4+2]/127,J[j*4+3]=R[j*2];for(let j=0;j<I;j+=3){let X=x[j]*4,W=x[j+1]*4,z=x[j+2]*4;for(let O=0;O<4;O++)b[X+O]+=J[W+O]+J[z+O],b[W+O]+=J[X+O]+J[z+O],b[z+O]+=J[X+O]+J[W+O]}for(let j=0;j<l;j++){let X=j*4,W=Math.hypot(b[X],b[X+1],b[X+2])||1,z=(J[X]*b[X]+J[X+1]*b[X+1]+J[X+2]*b[X+2])/W,O=f[j]?b[X+3]/f[j]:J[X+3];if(z<.45)for(let H=0;H<3;H++)Z[X+H]=b[X+H]/W*127;Math.abs(O-J[X+3])>.22&&(R[j*2]=O)}let S=new Uint8Array(l*4),v=new Uint8Array(l*2);for(let j=0;j<l;j++){for(let X=0;X<4;X++)S[j*4+X]=g[j*6+X]*255;v[j*2]=g[j*6+4]*255,v[j*2+1]=g[j*6+5]*255}$.setAttribute("aVl",new At(S,4,!0)),$.setAttribute("aVk",new At(v,2,!0))}$.setIndex(new At(x,1)),$.computeBoundingSphere(),$.computeBoundingBox();let q=new NB($,this.vl);q.position.set(o,c,p),q.castShadow=q.receiveShadow=!0,q.matrixAutoUpdate=!1,q.updateMatrix(),B.add(q),this.manh.push(q)}e.so===2?zp(this,a,i):this.trong(a,i)}trong(B,t){let i=_p(77),e=this.man.dh,n=((M,x,$)=>{let q=[],g=[],f=[];for(let J=0;J<M;J++){let S=i()*6.28,v=i()*.17,j=Math.cos(S)*v,X=Math.sin(S)*v,W=i()*6.28,z=x*(.55+i()*.6),O=.35+i()*.5,H=Math.cos(W),Y=Math.sin(W),aB=$*(.7+i()*.5),T=j,V=0,iB=X,dB=aB;for(let AB=1;AB<=3;AB++){let kB=AB/3,wB=j+H*O*z*kB*kB*.7,cB=X+Y*O*z*kB*kB*.7,jB=z*kB*(1-O*.22*kB),XB=aB*(1-kB*kB);q.push(T-Y*dB,V,iB+H*dB,T+Y*dB,V,iB-H*dB,wB-Y*XB,jB,cB+H*XB,wB-Y*XB,jB,cB+H*XB,T+Y*dB,V,iB-H*dB,wB+Y*XB,jB,cB-H*XB);let BB=(AB-1)/3;f.push(BB,BB,kB,kB,BB,kB);for(let oB=0;oB<6;oB++)g.push(H*.35,1,Y*.35+.35);T=wB,V=jB,iB=cB,dB=XB}}let b=new pt;return b.setAttribute("position",new EB(q,3)),b.setAttribute("normal",new EB(g,3)),b.setAttribute("aT",new EB(f,1)),b})(9,.5,.022),r=it(new DB({side:Rt,roughness:.75}),{ten:"co",rim:.5,vDau:"attribute float aT; varying float vCao; varying vec3 vGoc; uniform vec3 uNguoi;",vTG:"vCao=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGoc=g0; float gi=sin(uT*1.7+g0.x*.5+g0.z*.4)*.5+sin(uT*3.9+g0.x*1.3)*.25; tgw.x+=(gi*.16*uGio+.05)*aT*aT; vec3 dn=g0-uNguoi; float dd=length(dn); if(dd<1.1) tgw.xyz+=normalize(dn+vec3(.001))*vec3(1.,.0,1.)*(1.1-dd)*.45*aT-vec3(0.,(1.1-dd)*.22*aT,0.);",fDau:"varying float vCao; varying vec3 vGoc; uniform sampler2D van;",u:{van:{value:t}},fMau:"float q=texture2D(van,vGoc.xz*.09+vGoc.y*.03).b; vec3 k1=mix(vec3(.06,.13,.02),vec3(.12,.17,.03),q), k2=mix(vec3(.30,.47,.09),vec3(.58,.60,.16),q); vec3 kk=mix(k1,k2,vCao); kk=mix(kk,kk*vec3(1.12,.78,.55),smoothstep(35.,75.,vGoc.y)*.75); kk=mix(kk,vec3(.72,.83,.9)*(.45+.55*vCao),smoothstep(96.,106.,vGoc.y)); diffuseColor.rgb=kk;",fCuoi:"outgoingLight*=mix(.55,1.,vCao);"}),A=new Ut,a=new Qt,d=new mi,o=new F,c=new F,p=new Map;this.dai=[];let l=[];for(let[M,x,$,q]of B){if(x>104||q<.25)continue;let g=i();if((g<.0045&&$<-1.8&&$>-8.5&&x<100||g<.002&&$<-2.2&&x>=100)&&l.push([M,x,$]),$<-7.5||i()>($>-2?.5:.3))continue;let f=Math.floor(x/12);p.has(f)||p.set(f,[]),p.get(f).push([M,x,$])}for(let[M,x]of p){let $=new Li(n,r,x.length);x.forEach(([q,g,f],b)=>{c.set(q+(i()-.5)*.25,g-.05,f+(i()-.5)*.25),a.setFromEuler(d.set(0,i()*6.28,0));let J=(.5+i()*.75)*(f>.3?.62:1);o.set(J,J*(.8+i()*.5),J),$.setMatrixAt(b,A.compose(c,a,o))}),$.receiveShadow=!0,$.computeBoundingSphere(),$.userData.tong=x.length,this.canh.add($),this.dai.push([$,M*12])}let I=M=>{let x=_p(M),$=[],q=[],g=[],f=(j,X,W,z,O,H,Y,aB,T)=>{$.push(...j,...X,...W),g.push(...z,...O,...H);for(let V=0;V<3;V++)q.push(Y,aB,T)},b=[.16,.085,.045],J=(x()-.5)*.3;for(let j=0;j<7;j++){let X=j/7*6.283,W=(j+1)/7*6.283,z=.09;f([Math.cos(X)*z,-.3,Math.sin(X)*z],[J,3.6,0],[Math.cos(W)*z,-.3,Math.sin(W)*z],b,b,b,Math.cos(X+.4),.2,Math.sin(X+.4))}let S=8;for(let j=0;j<S;j++){let X=j/(S-1),W=.75+X*2.75,z=(1.25*(1-X)+.16)*(.9+x()*.25),O=11-Math.floor(X*4),H=J*W/3.6;for(let Y=0;Y<O;Y++){let aB=(Y+x()*.5)/O*6.283+j,T=z*(.8+x()*.35),V=.34*(1-X*.5)+.05,iB=Math.cos(aB),dB=Math.sin(aB),AB=[H,W+.16,0],kB=[H+iB*T*.55-dB*V,W-T*.1-.03,dB*T*.55+iB*V],wB=[H+iB*T*.55+dB*V,W-T*.1-.03,dB*T*.55-iB*V],cB=[H+iB*T,W-T*.34-.1,dB*T],jB=[H+iB*T*.6,W-T*.02+.05,dB*T*.6],XB=[.05,.12,.06],BB=[.09,.2,.08],oB=[.2,.34,.11],rB=[iB*.6,.75,dB*.6];f(AB,kB,jB,XB,BB,BB,rB[0]-dB*.35,rB[1],rB[2]+iB*.35),f(AB,jB,wB,XB,BB,BB,rB[0]+dB*.35,rB[1],rB[2]-iB*.35),f(kB,cB,jB,BB,oB,BB,rB[0]-dB*.35,rB[1],rB[2]+iB*.35),f(jB,cB,wB,BB,oB,BB,rB[0]+dB*.35,rB[1],rB[2]-iB*.35)}}let v=new pt;return v.setAttribute("position",new EB($,3)),v.setAttribute("normal",new EB(q,3)),v.setAttribute("color",new EB(g,3)),v},h=it(new DB({vertexColors:!0,side:Rt,roughness:.85}),{ten:"thong",rim:.45,vDau:"varying float vNy; varying float vGy;",vTG:"vNy=normal.y; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGy=g0.y; float gi=sin(uT*1.1+g0.x*.3)*.6+sin(uT*2.7+g0.x+position.y)*.3; tgw.x+=gi*.022*uGio*position.y*position.y;",fDau:"varying float vNy; varying float vGy;",fMau:"diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.5,.85,.6),smoothstep(35.,75.,vGy)*.6); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.92,1.),smoothstep(96.,108.,vGy)*smoothstep(.55,.8,vNy)*step(.1,diffuseColor.g)*.85);"}),m=[];for(let M of l)m.every(x=>Math.hypot(x[0]-M[0],x[1]-M[1],x[2]-M[2])>1.7)&&e.d(M[0],M[1]+2.6)>.6&&m.push(M);this.thong=[],[3,8,19].forEach((M,x)=>{let $=m.filter((g,f)=>f%3===x),q=new Li(I(M),h,$.length);$.forEach(([g,f,b],J)=>{c.set(g,f-.1,b),a.setFromEuler(d.set((i()-.5)*.12,i()*6.28,(i()-.5)*.14));let S=.55+i()*.85;o.set(S*(.9+i()*.3),S*(.9+i()*.4),S),q.setMatrixAt(J,A.compose(c,a,o))}),q.castShadow=q.receiveShadow=!0,q.frustumCulled=!1,this.canh.add(q),this.thong.push(q)});let u=()=>{let M=[],x=[],$=[];for(let g=0;g<7;g++){let f=(i()-.5)*.5,b=(i()-.5)*.4,J=.7+i()*1.3,S=.03+i()*.03,v=i()*6.28,j=f,X=b;for(let W=0;W<4;W++){let z=W/4,O=(W+1)/4,H=f+Math.sin(v+O*3)*.06,Y=b+Math.cos(v+O*3)*.05,aB=S*(1-z*.7),T=S*(1-O*.85);M.push(j-aB,-J*z,X,j+aB,-J*z,X,H-T,-J*O,Y,H-T,-J*O,Y,j+aB,-J*z,X,H+T,-J*O,Y),$.push(z*J,z*J,O*J,O*J,z*J,O*J);for(let V=0;V<6;V++)x.push(.2,.25,1);j=H,X=Y}}let q=new pt;return q.setAttribute("position",new EB(M,3)),q.setAttribute("normal",new EB(x,3)),q.setAttribute("aT",new EB($,1)),q},k=[];for(let M of this.man.khoi){if(M.m!==ZB&&M.m!==jt||M.loi)continue;let[x,$,q,g]=M.hop;if($<12||$>100||q-x>30)continue;let f=$>40?5:2;for(let b=x;b<q;b+=1/f){let J=b+i()*.3,S=$-1.5,v=0;for(;e.d(J,S)>.03&&v++<60&&S<g;)S+=.08;S<g&&e.d(J,S+.5)<0&&k.push([J,S+.12,(i()-.75)*2.4])}}let Z=it(new DB({side:Rt,roughness:.9}),{ten:"reu",rim:.5,vDau:"attribute float aT; varying float vC; varying float vGy;",vTG:"vC=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGy=g0.y; tgw.x+=(sin(uT*1.3+g0.x)*.5+sin(uT*2.9+g0.x*2.)*.25)*.09*uGio*aT*aT;",fDau:"varying float vC; varying float vGy;",fMau:"diffuseColor.rgb=mix(vec3(.10,.15,.03),vec3(.36,.42,.12),clamp(vC*.7,0.,1.)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.2,.85,.6),smoothstep(35.,75.,vGy)*.6);"}),R=this.reu=new Li(u(),Z,k.length);k.forEach(([M,x,$],q)=>{c.set(M,x,$),a.setFromEuler(d.set(0,i()*6.28,0));let g=.5+i()*.9;o.set(g,g,g),R.setMatrixAt(q,A.compose(c,a,o))}),R.frustumCulled=!1,R.receiveShadow=!0,this.canh.add(R),this.dem={co:B.length,thong:m.length,reu:k.length}}get cay(){return[...this.dai.map(B=>B[0]),...this.thong,...this.le,...this.reu?[this.reu]:[]]}mot(B,t){for(let[i,e,s]of this.dai2||[])i.visible=B>e-13&&B<s+13;for(let[i,e]of this.dai)i.visible=Math.abs(e+6-B)<24,i.count=Math.floor(i.userData.tong*t);for(let i of this.manh)i.visible=Math.abs(i.position.y+8-B)<34}};var Fp=self.__B["nui-bin.bin"];var{sin:Es,cos:yp,min:Uc,max:QU,hypot:C1,exp:K1,PI:sc}=Math,TA=class U{static async tao(B,t){let i=new U;return await i.dung(B,t),i}async dung(B,t){this.man=B;let i=this.r=new GA({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});i.shadowMap.enabled=!0,i.shadowMap.type=EU,i.toneMapping=Ue,i.outputColorSpace=_U,i.info.autoReset=!1;let e=this.S=new mU;this.cam=new Si(40,1,.5,2400),this.van=gp(256),this.troi=new ar(e),this.den=new Ln(16777215,3),this.den.castShadow=!0,this.datBong(2048),e.add(this.den,this.den.target),this.vom=new Tn(16777215,8947848,1),e.add(this.vom),await this.dungNui(B),this.hk=new XA(i),this.vt={vt:new pB,k:0},this.c={x:B.dau[0],y:B.dau[1],z:19,lx:0,ly:0,rung:0,nx:0,ny:0,lac:0,xa:1},this.dongBo=[],this.net=1,this.muc=1,this.lamMoiTruong()}async dungNui(B){this.man=B,this.troi.so=B.so,this.goc=new mt,this.S.add(this.goc),this.nui=new EA(this.goc,await Xp(B.so===2?Hi(he.nui):Fp),this.van,B)}async doiNui(B){this.goc.traverse(t=>{t.geometry?.dispose(),t.dispose?.();for(let i of t.material?[].concat(t.material):[])i.map?.dispose(),i.dispose()}),this.S.remove(this.goc),this.mt.forEach(t=>t.dispose()),await this.dungNui(B),this.lamMoiTruong(),Object.assign(this.c,{x:B.dau[0],y:B.dau[1],xa:1,rung:0})}async nap(){let B=performance.now(),t=this.r,i=new Yt(64,64,{type:Ii}),e=[];this.S.environment=this.mt[0],this.S.traverse(s=>{(s.isMesh||s.isPoints||s.isSprite||s.isLine)&&e.push(s)});try{t.setRenderTarget(i);let s=t.compileAsync(this.S,this.cam);t.setRenderTarget(null),await Promise.race([s,new Promise(n=>setTimeout(n,6e3))])}catch(s){console.warn(s)}this.tNap0=performance.now()-B|0;for(let s=0;s<e.length;s+=14){let n=new Set(e.slice(s,s+14)),r=[];this.S.traverse(A=>{A.isLight||(r.push([A,A.visible,A.frustumCulled]),A.visible=!e.includes(A)||n.has(A),A.frustumCulled=!1)});try{t.setRenderTarget(i),t.render(this.S,this.cam)}finally{for(let[A,a,d]of r)A.visible=a,A.frustumCulled=d;t.setRenderTarget(null)}await new Promise(A=>setTimeout(A,0))}i.dispose(),this.tNap=[performance.now()-B|0,e.length]}datBong(B){let t=this.den.shadow;t.mapSize.set(B,B),t.map?.dispose(),t.map=null;let i=t.camera;i.left=-24,i.right=24,i.top=20,i.bottom=-20,i.near=1,i.far=120,t.bias=-6e-4,t.normalBias=.06,t.radius=3,i.updateProjectionMatrix()}lamMoiTruong(){let B=new vs(this.r);this.mt=[20,75,130,195].map(t=>{let i=new mU,e=new ar(i,this.troi.so);e.bien.visible=!1,e.nui.forEach(n=>n[0].visible=!1),e.mot({position:new F(0,t,0)},t,0);let s=new NB(new zt(500,24,12,0,6.3,sc/2,sc/2),new ie({color:e.t.suong.clone().lerp(e.t.hD,.4),side:Lt}));return s.position.y=-4,i.add(s),B.fromScene(i,.02,.5,1200).texture}),B.dispose()}co(B,t,i){this.w=B,this.h=t,this.r.setPixelRatio(1);let e=QU(2,Math.round(B*i)),s=QU(2,Math.round(t*i));this.r.setSize(e,s,!1),this.hk.co(e,s),this.cam.aspect=B/t,this.cam.updateProjectionMatrix(),this.tl=i}khoangCach(){let B=this.w/this.h;return(B>1.2?13.6:QU(13.6,11.5/B))/2/Math.tan(this.cam.fov*sc/360)}may(B,t,i){let e=this.c,s=I=>1-K1(-t*I),n=B.x+QU(-2.6,Uc(2.6,B.vx*.16))+(i.nhinMay?.[0]||0)*1.5,r=B.y+1.1+QU(-3.4,Uc(1.6,B.vy*.11))+(i.nhinMay?.[1]||0)*1.5;i.toi&&(n=i.toi[0],r=i.toi[1]);let A=i.nhanh||1;e.x+=(n-e.x)*s(4.2*A),e.y+=(r-e.y)*s((B.vy<-12?7:4.2)*A);let a=i.xa||1;e.xa+=(a-e.xa)*s(1.8),e.rung=QU(0,e.rung-t*2.4);let d=this.khoangCach()*e.xa,o=e.rung*e.rung*.5,c=ut.uT.value;e.lac+=((i.lac??Es(B.y*.05)*.16)-e.lac)*s(.8);let p=(Es(c*47)+Es(c*31.3))*o*.4,l=(yp(c*53)+Es(c*37.1))*o*.4;if(this.cam.position.set(e.x+Es(e.lac)*d+p,e.y+(i.cao??1.7)+l,yp(e.lac)*d),this.cam.lookAt(e.x+p*.6,e.y+l*.6,0),this.cam.rotateZ(Es(c*.23)*.004+p*.012),i.dat){let[I,h,m]=i.dat.p,[u,k,Z]=i.dat.n,R=this.khoangCach()*.05;this.cam.position.set(I+p*R,h+l*R,m),this.cam.lookAt(u+p*R,k+l*R,Z),e.x=I,e.y=h}this.cam.updateMatrixWorld(),ut.uCam.value.copy(this.cam.position)}mot(B,t,i={}){ut.uT.value+=t,this.may(B,t,i);let e=this.c.y,s=this.troi.mot(this.cam,e,t);ut.uMat.value*=i.suong??1,this.hk.cuoi.uniforms.moXa.value=i.moXa??1,this.hk.cuoi.uniforms.moGan.value=i.moGan??1,ut.uNguoi.value.set(B.x,B.y-.4,0),this.den.color.copy(s.den),this.den.intensity=s.kDen,this.den.target.position.set(this.c.x,this.c.y,-2),this.den.position.copy(this.den.target.position).addScaledVector(s.dDen,60),this.vom.color.copy(s.hT),this.vom.groundColor.copy(s.hD),this.vom.intensity=s.kH;let n=Uc(3,Math.round(s.chang));this.S.environment=this.mt[n],this.S.environmentIntensity=.55;let r=this.hk.cuoi.uniforms;r.phoi.value=s.phoi,r.nang.value.copy(s.nang),r.ha.value.copy(s.ha),r.toi.value=i.den||0,r.tia2.value.copy(s.mt);let A=this._v=this._v||new F;A.copy(s.dMT).multiplyScalar(800).add(this.cam.position).project(this.cam),this.vt.vt.set(A.x*.5+.5,A.y*.5+.5),this.vt.k=A.z<1?s.tia*QU(0,1.5-C1(A.x,A.y)*.55):0,this.an||this.nui.mot(e,this.net);for(let a of this.dongBo)a(B,t,i);this.r.info.reset(),this.hk.ve(this.S,this.cam,this.vt)}};var{sin:Xt,cos:Gi,min:Ts,max:or,abs:fU,PI:Wt,exp:Op,hypot:nc,atan2:VA}=Math;function S1(U){let B=0,t=0;for(let a of U)B+=a.attributes.position.count,t+=a.index.count;let i=new Float32Array(B*3),e=new Float32Array(B*3),s=new Uint32Array(t),n=0,r=0;for(let a of U){i.set(a.attributes.position.array,n*3),e.set(a.attributes.normal.array,n*3);for(let d=0;d<a.index.count;d++)s[r+d]=a.index.array[d]+n;n+=a.attributes.position.count,r+=a.index.count}let A=new pt;return A.setAttribute("position",new At(i,3)),A.setAttribute("normal",new At(e,3)),A.setIndex(new At(s,1)),A}function wA(U,B,t,i=.5,e=0){let s=new Ne(2,2,2,8,8,8),n=s.attributes.position;for(let r=0;r<n.count;r++){let A=n.getX(r),a=n.getY(r),d=n.getZ(r),o=4.2,c=(fU(A)**o+fU(a)**o+fU(d)**o)**(1/o),p=or(fU(A),fU(a),fU(d));A*=p/c,a*=p/c,d*=p/c;let l=(a+1)/2,I=.82+.18*Xt(Ts(1,l*1.15)*Wt*.62)-e*l*l;n.setXYZ(r,A*U*.5*I,l*B,d*t*.5*(I-l*l*.18))}return s.computeVertexNormals(),new pt().copy(s)}var b1=()=>it(new DB({color:16774882,roughness:.16,envMapIntensity:1.5}),{ten:"menrang",rim:1.1,fSang:"totalEmissiveRadiance+=vec3(.16,.14,.11);"}),N1=(U=16740230)=>it(new DB({color:U,roughness:.24,envMapIntensity:1.3}),{ten:"loi",rim:1.2,fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.13;"}),rc={nhua:{l:16740230,r:16774882,n:10,chi:["#9edbd1","#fffffa",0,.021]},tho:{l:16754884,r:16777215,n:8,chi:["#ff9a3d","#ffe0b0",0,.027]},ca:{l:5997736,r:15924223,n:9,chi:["#5d7388","#d8ecff",0,.03]},ma:{l:7212070,r:16182746,n:10,chi:["#7d0a20","#ff5a5a",0,.024]},cot:{l:14692392,r:16777215,n:8,chi:["#8b98a8","#ffffff",1,.1]},vang:{l:8068920,r:16762429,n:10,chi:["#a8690c","#ffe487",2,.055]}},Me=(U,B,t={},i={})=>it(new DB({color:B,roughness:.5,...t}),{ten:U,rim:1,...i}),gi=(U,B,t=0,i=0,e=0,s)=>{let n=new NB(U,B);return n.position.set(t,i,e),s&&n.rotation.set(...s),n.castShadow=!0,n},Wp=(U,B,t,i=0)=>{let e=new Ns(.5,1,4,3).rotateY(Wt/4),s=e.attributes.position;for(let n=0;n<s.count;n++){let r=s.getY(n)+.5;s.setXYZ(n,s.getX(n)*U*1.42*(1+.25*Xt(r*Wt)),r*B,s.getZ(n)*t*1.42-i*r*r)}return e.computeVertexNormals(),e},J1=(U,B)=>{let t=new Ns(.5,1,14,6),i=t.attributes.position;for(let e=0;e<i.count;e++){let s=i.getY(e)+.5;i.setXYZ(e,i.getX(e)*U*(1+.5*Xt(s*Wt*.9)),s*B,i.getZ(e)*U-.05*s*s)}return t.computeVertexNormals(),t},ac=(U,B=.02)=>{let t=new ZU;t.moveTo(...U[0]);for(let i=1;i<U.length;i++)U[i].length===4?t.quadraticCurveTo(...U[i]):t.lineTo(...U[i]);return new OU(t,{depth:B,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10}).translate(0,0,-B/2)},Vs=()=>ac([[0,0],[.12,.3,.42,.34],[.5,.2,.62,.02],[.48,.08,.42,-.06],[.34,.04,.24,-.12],[.16,-.02,.02,-.12],[0,0]],.012),Ac=U=>{let B=new mt,t=gi(new Ze(.022,.022,.2,10).rotateZ(Wt/2),U,-.1,0,0),i=new ee(.075,.024,8,20);return B.add(t,gi(i,U,-.2,.085,0,[0,Wt/2,0]),gi(i,U,-.2,-.085,0,[0,Wt/2,0])),B},dc=(U,B,t=.15)=>{let i=new mt,e=7,s=[],n=[];for(let A=0;A<=e*2;A++){let a=A/(e*2)*2*Wt,d=A%2?.15:.075,o=A%2?1.16:1.04;s.push(Gi(a)*t,0,Xt(a)*t,Gi(a)*t*o,d,Xt(a)*t*o),A<e*2&&n.push(A*2,A*2+1,A*2+2,A*2+2,A*2+1,A*2+3)}let r=new pt;r.setAttribute("position",new EB(s,3)),r.setIndex(n),r.computeVertexNormals(),U.side=Rt,i.add(gi(r,U),gi(new ee(t,.016,8,28).rotateX(Wt/2),U));for(let A=0;A<e;A++){let a=(A*2+1)/(e*2)*2*Wt;i.add(gi(new zt(.02,10,8),A%2?B:U,Gi(a)*t*1.16,.165,Xt(a)*t*1.16))}return i},oc=()=>Me("vang2",16762429,{metalness:1,roughness:.2},{fSang:"totalEmissiveRadiance+=vec3(.16,.09,.01);"}),LA=(U=16723797)=>Me("ngoc",U,{roughness:.08,envMapIntensity:2},{fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.45;"});function G1(U="nhua"){let B=new mt,t=rc[U]||rc.nhua,i=N1(t.l),e=b1(),s=t.n;e.color.set(t.r),U==="vang"&&(e.metalness=1,e.roughness=.2),U==="ma"&&(e.roughness=.1);let n=o=>{let c=new mt,p=[],l=.235,I=.3,h=b=>{let J=(b-.5)*Wt*1.04;return[Gi(J)*I*1.05,Xt(J)*l,J]},m=(b,J,S=0)=>{let[v,j,X]=h(J);b.rotateY(-X+Wt/2),b.translate(v*(1-S),.035,j*(1-S)),p.push(b)};for(let b=0;b<s;b++){let J=(b+.5)/s,S=1-fU(J-.5)*2;if(U==="ca"){m(Wp(.098,.2+.06*S,.05,.04),J+(o?0:.5/s)),b<s-1&&m(Wp(.08,.14,.04,.02),J+(o?.5:0)/s+.02,.24);continue}if(U==="ma"&&S>.4&&S<.62){m(J1(.085,o?.36:.22),J);continue}let v=U==="cot",j=v?.115:.082+.035*S,X=v?.15:(o?.135:.11)+.03*S+(U==="tho"?o&&S>.7?.2:-.03:0)-(U==="ma"?.03:0);m(wA(U==="tho"&&o&&S>.7?.14:j,X,.075,.5,v?0:S>.45&&S<.68?.3:.05),U==="tho"&&S>.7?.5+(J>.5?.072:-.072):J)}let u=new NB(S1(p),e),k=34,Z=12,R=[],M=[],x=[];for(let b=0;b<=k;b++){let J=-.03+1.06*b/k,[S,v,j]=h(J),X=Gi(j)*1,W=Xt(j)*1,z=1-or(0,fU(J-.5)*2-.92)*6;for(let O=0;O<=Z;O++){let H=O/Z*2*Wt,Y=1+(U==="cot"?0:.12)*Gi(J*s*2*Wt),aB=.066*z*(Xt(H)>0?Y:1),T=.06*z*(Xt(H)>0?Y:1);R.push(S+X*Gi(H)*aB,Xt(H)*T,v+W*Gi(H)*aB),M.push(X*Gi(H),Xt(H),W*Gi(H))}}for(let b=0;b<k;b++)for(let J=0;J<Z;J++){let S=b*(Z+1)+J,v=S+Z+1;x.push(S,S+1,v,v,S+1,v+1)}let $=new pt;$.setAttribute("position",new EB(R,3)),$.setAttribute("normal",new EB(M,3)),$.setIndex(x),$.computeVertexNormals();let q=new NB($,i);i.side=Rt;let g=new NB(new zt(.2,20,10,0,6.3,0,1.2),i);g.scale.set(1.25,.28,.95),g.position.set(.07,-.045,0),c.add(u,q,g),c.children.forEach(b=>b.castShadow=!0);let f=new mt;return c.position.set(.05,0,0),o&&(c.scale.y=-1),f.add(c),f};B.tren=n(!0),B.duoi=n(!1),B.tren.position.y=.17,B.duoi.position.y=-.17;let r=Me("kl",13621472,{metalness:1,roughness:.25}),A=new NB(new ee(.06,.018,10,20),r);A.position.x=-.1,B.add(B.tren,B.duoi,A);let a=B.tren,d=B.duoi;if(B.dong=()=>{},U==="tho"){let o=Me("tai",16777215,{roughness:.8}),c=Me("tai",16752059,{roughness:.8}),p=[-1,1].map(l=>{let I=new mt,h=gi(new zt(1,16,12),o,0,.17,0),m=gi(new zt(1,16,12),c,.02,.17,0);return h.scale.set(.032,.19,.062),m.scale.set(.024,.14,.038),I.add(h,m),I.position.set(.02,.05,l*.1),a.add(I),I});B.dong=(l,I)=>p.forEach((h,m)=>h.rotation.set((m?1:-1)*.22,0,.35+Ts(1.1,I*.05)+Xt(l*7+m*1.7)*.09))}if(U==="ca"){let o=Me("vay",5997736,{roughness:.35});a.add(gi(ac([[.16,0],[.08,.2,-.12,.3],[-.06,.12,-.1,0]],.03),o,.04,.03,0));for(let c of[-1,1])a.add(gi(new zt(.045,14,10),Me("mat",16777215,{roughness:.1}),.2,.09,c*.16),gi(new zt(.026,12,8),Me("mat",658708,{roughness:.05}),.228,.1,c*.182)),d.add(gi(ac([[0,0],[-.05,.1,-.2,.16],[-.12,.05,-.1,0]],.02),o,.02,-.02,c*.24,[c*1.9,0,0]))}if(U==="ma"){let o=Me("doi",2756656,{roughness:.6,side:Rt}),c=[-1,1].map(p=>{let l=new mt,I=gi(Vs(),o);return I.rotation.set(0,p>0?-Wt/2:Wt/2,0),l.add(I),l.position.set(.02,.05,p*.16),a.add(l),l});B.dong=(p,l,I)=>c.forEach((h,m)=>h.rotation.x=(m?-1:1)*(.35+Xt(p*(I?7:15))*(I?.35:.5)))}if(U==="cot"){let o=Me("chan",16758062,{roughness:.35}),c=Ac(Me("kl2",15249482,{metalness:1,roughness:.25}));c.position.set(-.12,0,0),B.add(c);for(let I of[-1,1]){let h=gi(new zt(1,16,10),o,.1,-.1,I*.13);h.scale.set(.12,.05,.075),d.add(h)}let p=new vU(new class extends Ni{getPoint(I,h=new F){let m=I*Wt*10;return h.set(Gi(m)*.05+.02,(I-.5)*.3,Xt(m)*.05)}},70,.011,6),l=gi(p,r);B.add(l),B.dong=(I,h,m,u)=>{c.rotation.x=-I*(u?9:2.5),l.scale.y=B.tren.position.y/.15}}if(U==="vang"){let o=oc(),c=dc(o,LA(),.13);c.position.set(.05,.045,0),a.add(c);let p=gi(new Wn(.036,0),LA(10479871),.375,-.1,0);a.add(p),B.dong=l=>p.rotation.x=l*1.5}return B.mo=o=>{B.tren.rotation.z=o*.55,B.duoi.rotation.z=-o*.55;let c=.13+o*.05;B.tren.position.y=c,B.duoi.position.y=-c},B.mo(.4),B}var PA=class{constructor(B,t){this.canh=B,this.cu=t,this.doi("nhua");let i=this.n=60,e=this.g=new pt;this.P=new Float32Array((i+1)*6),this.Uv=new Float32Array((i+1)*4),e.setAttribute("position",new At(this.P,3)),e.setAttribute("uv",new At(this.Uv,2));let s=[];for(let n=0;n<i;n++)s.push(n*2,n*2+1,n*2+2,n*2+2,n*2+1,n*2+3);e.setIndex(s),this.m=new NB(e,new Nt({side:Rt,toneMapped:!1,uniforms:this.uc={cang:{value:0},m1:{value:new VB},m2:{value:new VB},kieu:{value:0},dai:{value:1}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform float cang,kieu,dai; uniform vec3 m1,m2; void main(){ float x=abs(v.x-.5)*2.; float t=.5+.5*sin(v.y*46.+v.x*5.); vec3 c=mix(m1,m2,t*.6+.4*(1.-x)); float k=1.05+cang*.55; if(kieu>1.5){ float u=fract(v.y*6.5),i=mod(floor(v.y*6.5),2.); vec2 q=vec2((v.x-.5)*2.,(u-.5)*2.3); if(i<.5){ float d=abs(length(q*vec2(1.15,.8))-.78); if(d>.25) discard; c=mix(m2,m1,d*3.4); } else { if(abs(q.x)>.24||abs(q.y)>1.1) discard; c=mix(m2,m1,abs(q.x)*2.6); } x=0.; } else if(kieu>.5){ float a=v.y/dai*150.; float d=abs((v.x-.5)*2.-sin(a)*.8); float w=.26+.34*abs(cos(a)); if(d>w) discard; c=mix(m2,m1,.25+.5*(.5-.5*cos(a))+d*.4); x=0.; } gl_FragColor=vec4(c*k*(1.-x*x*.35),1.); }"})),this.datChi(),this.m.frustumCulled=!1,B.add(this.m),this.goc=0,this.mo=.4,this.day=0,this.diem=[],this.tuT=new F,this.nay=0}doi(B){this.ham&&(this.canh.remove(this.ham),this.ham.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()})),this.ham=G1(B),this.canh.add(this.ham),this.loai=B,this.datChi()}datChi(){let B=rc[this.loai].chi;this.rong=B[3],this.uc&&(this.uc.m1.value.set(B[0]),this.uc.m2.value.set(B[1]),this.uc.kieu.value=B[2])}mot(B,t,i){let e=B.r,s=this.ham,n=ut.uT.value,r=q=>1-Op(-t*q),A,a,d=.25,o,c,p=this.cu.tayThe,I=e.tt==="can"&&e.cang&&B.dat<=0?this.cu.tay2(this.tuT):this.tuT.copy(p);if(e.tt==="nghi")A=p.x+B.huong*.12,a=p.y+.06,d=p.z+.1,o=B.huong>0?.15:Wt-.15,c=Xt(n*.7)+Xt(n*1.9)>.6?.35+.35*Xt(n*34):.22,s.scale.setScalar(1),i.an&&(s.visible=!1);else{if(s.visible=!0,A=e.x,a=e.y,e.tt==="can"){let q=Ts(1,e.gio/e.han);o=e.vat?VA(e.y-B.y,e.x-B.x):VA(-e.ny,-e.nx),c=e.gio<.05?1-e.gio*20:.12+.05*Xt(n*20);let g=e.vat&&e.vat.loai!=="thu"?0:or(0,q-.35)*.09;A+=(e.nx||0)*.03+Xt(n*71)*g,a+=(e.ny||0)*.03+Gi(n*83)*g}else o=e.tt==="bay"?VA(e.dy,e.dx):VA(e.y-B.y,e.x-B.x)+Xt(n*30)*.5,c=e.tt==="bay"?1.5:.5+.4*Xt(n*40);d=e.vat?e.vat.zRang??.5:.3}let h=o-this.goc;for(;h>Wt;)h-=2*Wt;for(;h<-Wt;)h+=2*Wt;this.goc+=h*r(e.tt==="nghi"?14:60),this.mo+=(c-this.mo)*r(70),s.position.set(A-(e.tt==="can"?Gi(this.goc)*.2:0),a-(e.tt==="can"?Xt(this.goc)*.2:0),d),s.rotation.set(0,0,this.goc),s.rotateX(Gi(this.goc)<0?Wt+.25:.25),s.rotateY(-.25),s.mo(this.mo),s.dong(n,nc(B.vx,B.vy),B.luon,e.tt==="can"),this.vtHam=s.position;let m=this.diem;m.length=0,m.push(I.x,I.y,I.z);for(let q=e.moc.length-1;q>=0;q--)m.push(e.moc[q].x,e.moc[q].y,.35);m.push(s.position.x-Gi(this.goc)*.12,s.position.y-Xt(this.goc)*.12,d);let u=this.n,k=e.tt==="nghi";if(this.m.visible=!k,k){this.nay=0;return}let Z=0,R=[];for(let q=3;q<m.length;q+=3){let g=nc(m[q]-m[q-3],m[q+1]-m[q-2],m[q+2]-m[q-1]);R.push(g),Z+=g}this.uc.dai.value=or(1.2,Z);let M=e.tt==="can"?e.cang?0:Ts(1.4,or(0,e.L-Z)*.5+.05):e.tt==="ve"?.5:.12;this.day+=(M-this.day)*r(18),e.tt==="can"&&e.gio<t*1.5&&(this.nay=.16),this.nay*=Op(-t*6),this.m.material.uniforms.cang.value=e.cang?Ts(1,e.gio/e.han)*.6+.3:0;let x=0,$=0;for(let q=0;q<=u;q++){let g=q/u*Z;for(;x<R.length-1&&g>$+R[x];)$+=R[x],x++;let f=R[x]>1e-5?Ts(1,(g-$)/R[x]):0,b=x*3,J=m[b+3]-m[b],S=m[b+4]-m[b+1],v=nc(J,S)||1,j=Xt(f*Wt),X=this.nay*j*Xt(n*90+f*9)+(e.tt==="ve"?Xt(f*14+n*30)*.12*j:0),W=m[b]+J*f-S/v*X,z=m[b+1]+S*f+J/v*X-j*this.day,O=m[b+2]+(m[b+5]-m[b+2])*f,H=this.rong,Y=q*6;this.P[Y]=W-S/v*H,this.P[Y+1]=z+J/v*H,this.P[Y+2]=O,this.P[Y+3]=W+S/v*H,this.P[Y+4]=z-J/v*H,this.P[Y+5]=O,this.Uv.set([0,g,1,g],q*4)}this.g.attributes.position.needsUpdate=!0,this.g.attributes.uv.needsUpdate=!0}};var{sin:yi,cos:j1,min:Oi,max:iU,PI:Ls,exp:rf,hypot:cc,random:ct,abs:z1}=Math,YU="float bm(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(bm(i),bm(i+vec2(1,0)),f.x),mix(bm(i+vec2(0,1)),bm(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ return nh(p)*.55+nh(p*2.1+7.)*.3+nh(p*4.3+3.)*.15; }",_1=[[-19.2,1.8,16,2.6,1.9,0],[18.6,-3,31,2.4,1.9,0],[-9.5,18.2,37,2.2,-2,0],[14.6,36.4,53,2.6,-1.9,0],[-20,18.2,46,2.4,1.7,0],[2.2,14.6,38,1.8,-2.1,0],[-21,109.8,126,2,1.9,1],[3.5,109.6,125.6,1.5,-1.5,1],[-10.5,109.6,148.6,2.3,-2.4,1],[21.5,110.2,158.6,2.4,1.9,1],[-10.8,151,171.4,1.9,-2.4,1]],QA=class{constructor(B,t){this.goc=B,this.man=t,this.nam=[],this.phut=[],this.thac=[],this.buom=[],this.vo={},this.noVo=null;let i=ec.map(l=>it(new DB({roughness:.3,side:Rt}),{ten:"namto",rim:1.3,u:{mn:{value:new VB(l)},chop:{value:0}},vDau:"varying vec3 vR,vNo;",vThan:"vR=position; vNo=normal;",fDau:`varying vec3 vR,vNo; uniform vec3 mn; float g_day,g_cham; ${YU}`,fMau:"float rr=length(vR.xz), gg=atan(vR.z,vR.x); g_day=smoothstep(-.52,-.66,vR.y)*step(rr,.99)*smoothstep(-.76,-.71,vR.y); float th=smoothstep(.0,-.75,vR.y); g_cham=0.; for(int i=0;i<13;i++){ float a=float(i)*2.4, q=.16+.8*sqrt(float(i)/13.); vec2 c=vec2(cos(a),sin(a))*q; g_cham=max(g_cham,smoothstep(1.,.75,length(vR.xz-c)/(.07+.06*bm(vec2(a,q))))); } g_cham*=1.-g_day; vec3 tr=mix(mn*.75+.06,mn*mn*.34,th); diffuseColor.rgb=mix(tr,vec3(1.,.96,.86),g_cham); if(rr<.34&&vR.y<-.7) diffuseColor.rgb=mix(vec3(.75,.80,.92),mn,.35+.25*sin(vR.y*9.)); diffuseColor.rgb=mix(diffuseColor.rgb,mn,g_day);",fSang:"float khia=.55+.45*sin(gg*34.); totalEmissiveRadiance+=mn*g_day*(.55+khia*1.5)*(.85+.15*sin(uT*2.)); totalEmissiveRadiance+=mn*.20+g_cham*vec3(.32,.30,.26); if(rr<.34&&vR.y<-.7) totalEmissiveRadiance+=mn*.22;"})),e=[[0,0],[.28,-.015],[.55,-.075],[.78,-.2],[.94,-.4],[1,-.58],[.985,-.68],[.9,-.66],[.6,-.6],[.26,-.58],[.2,-.62]].map(l=>new pB(...l)),s=new we(e,40),n=new vU(new Gs([[0,-.6,0],[0,-1.15,-.05],[.06,-1.7,-.5],[.12,-2,-.9],[.16,-2.6,-1.5]].map(l=>new F(...l))),20,.19,12),r=new zt(1,22,14);{let l=r.attributes.position;for(let I=0;I<l.count;I++){let h=l.getX(I),m=l.getY(I),u=l.getZ(I),k=1+.13*yi(h*4+u*3)+.1*yi(m*5-h*3)+.05*yi(u*11+m*9);l.setXYZ(I,h*k,iU(m,-.7)*k,u*k)}r.computeVertexNormals()}let A=it(new DB({roughness:.9}),{ten:"danam",rim:.9,vDau:"varying vec3 vNo;",vThan:"vNo=normal;",fDau:"varying vec3 vNo;",fMau:"diffuseColor.rgb=mix(vec3(.17,.11,.36),vec3(.07,.44,.46),smoothstep(.35,.75,vNo.y));",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.32;"});t.nam.forEach((l,I)=>{let h=new mt,m=new NB(s,i[l.mau]),u=new NB(n,i[l.mau]);m.castShadow=u.castShadow=m.receiveShadow=!0,h.add(m,u),h.position.set(l.x,l.y,0),h.scale.setScalar(l.r),I%2&&(u.scale.x=-1);let k=new NB(r,A);k.scale.set(.8,.55,1.7),k.position.set((I%2?-1:1)*.16,-2.8,-2.3),k.rotation.set(.12,.2*yi(I*3),.1*yi(I*5)),k.castShadow=k.receiveShadow=!0,h.add(k),B.add(h),this.nam.push({n:l,g:h,m,p:0,v:0})});for(let l of t.phut){let I=l.y1-l.y0,h=(l.x1-l.x0)/2,m=new Ze(1,1,1,28,24,!0).translate(0,.5,0),u={...ut,suc:{value:0},hoi:{value:l.kieu==="hoi"?1:0},H:{value:I}},k=[.55,.92].map((x,$)=>{let q=new NB(m,new Nt({transparent:!0,depthWrite:!1,side:Rt,toneMapped:!1,uniforms:{...u,lop:{value:$}},vertexShader:"varying vec2 v; varying vec3 w,n; uniform float suc,uT,lop,H; void main(){ v=uv; vec3 p=position; float no=mix(.42,1.,smoothstep(0.,.5,p.y))+.35*smoothstep(.75,1.,p.y); p.xz*=no*(1.+.12*sin(p.y*14.-uT*13.+lop*2.)); vec4 q=modelMatrix*vec4(p,1.); w=q.xyz; n=normalize(vec3(position.x,0.,position.z)); gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec2 v; varying vec3 w,n; uniform float suc,uT,hoi,lop,H; ${Yi} ${YU} void main(){ float y=v.y; float a=nh(vec2(v.x*14.+lop*5.,w.y*.45-uT*(hoi>.5?6.:12.)))*.6+nh(vec2(v.x*30.,w.y*.9-uT*18.))*.4; float d=abs(n.z); float k=smoothstep(.28,.72,a+.18*lop-.1)*mix(.25,1.,d); float ngon=smoothstep(1.,.72,y+(a-.5)*.35); k*=ngon*smoothstep(0.,.03,y); vec3 c=mix(mix(vec3(.45,.86,.92),vec3(1.05,1.12,1.12),smoothstep(.4,.75,a)),mix(vec3(1.,.42,.16),vec3(1.2,.86,.62),smoothstep(.35,.75,a)),hoi); c=suong(c,w); float al=k*smoothstep(0.,.25,suc)*mix(.82,.5,hoi)*(lop>.5?.6:.9); gl_FragColor=vec4(c,al); }`}));return q.position.set((l.x0+l.x1)/2,l.y0,0),q.userData.r=h*x,q.renderOrder=8+$,q.frustumCulled=!1,B.add(q),q}),Z=new NB(new ee(h*.62,.2,10,30),it(new DB({color:l.kieu==="hoi"?5907477:14205852,roughness:.7}),{ten:"mieng",rim:.6})),R=new NB(new xU(h*.6,26),new ie({color:l.kieu==="hoi"?10103816:3127216}));Z.rotation.x=R.rotation.x=-Ls/2;let M=l.y0+.4;for(;t.dh.d((l.x0+l.x1)/2,M)>.05&&M>l.y0-4;)M-=.05;if(Z.position.set((l.x0+l.x1)/2,M+.05,-.6),R.position.set((l.x0+l.x1)/2,M+.09,-.6),Z.receiveShadow=!0,l.kieu==="hoi"){let[x,$]=he.mienghoi.map(Hi),q=new NB(Re(x),it(new DB({map:re($),roughness:.8}),{ten:"mienghoi",rim:.8,u:{suc:u.suc},vDau:"varying float vh;",vThan:"vh=position.y;",fDau:"uniform float suc; varying float vh;",fMau:"float g_lu=max(smoothstep(.03,.14,diffuseColor.r-diffuseColor.b),smoothstep(1.42,1.6,vh)*.7); diffuseColor.rgb*=1.9;",fSang:"totalEmissiveRadiance+=vec3(3.2,.85,.1)*g_lu*(.55+.25*sin(uT*3.)+suc*1.2);"}));M=l.y0+.5,q.scale.setScalar(1.75),q.position.set((l.x0+l.x1)/2,M-2.75,-1.5),q.rotation.x=.28,q.castShadow=q.receiveShadow=!0,B.add(q)}else B.add(Z,R);l.day=M,this.phut.push({z:l,lop:k,h:I,u,r:h,t:0})}this.bong=t.vat.filter(l=>l.loai==="bong");let a=new Nt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{...ut,sap:{value:0}},vertexShader:"varying vec3 n,w,o; uniform float uT,sap; void main(){ vec3 p=position; float l=.03+.05*sap; p*=1.+l*sin(uT*3.1+p.y*3.)+l*sin(uT*4.3+p.x*4.); o=position; vec4 q=modelMatrix*vec4(p,1.); w=q.xyz; n=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 n,w,o; uniform float uT,sap; ${Yi} ${YU} void main(){ vec3 N=normalize(n),V=normalize(uCam-w); float f=1.-max(dot(N,V),0.); float t=fb(o.xy*1.6+vec2(uT*.2,-uT*.13))*3.+f*4.+o.y; vec3 cv=.55+.45*cos(6.283*(t*.35+vec3(.0,.33,.67))); vec3 h=normalize(V+vec3(-.45,.75,.5)); float sp=pow(max(dot(N,h),0.),70.)*1.6+pow(max(dot(N,normalize(V+vec3(.6,-.5,.4))),0.),40.)*.35; vec3 c=mix(vec3(.75,.97,1.),cv*1.25,.55); c=mix(c,vec3(1.,.55,.5),sap*.6); float a=.10+pow(f,2.2)*.85+sp; gl_FragColor=vec4(suong(c+sp,w),min(a,1.)); }`}),d=new zt(1,36,24);this.qua=Array.from({length:14},()=>{let l=new NB(d,a.clone());return l.material.uniforms={...ut,sap:{value:0}},l.visible=!1,l.renderOrder=9,l.frustumCulled=!1,B.add(l),l}),this.lua=(t.lua||[]).map(l=>{let I=new Ji(1,1,90,40),h=I.attributes.position,m=l.x1-l.x0+3;for(let k=0;k<h.count;k++){let Z=h.getX(k)*m,M=1.75-12.75*(1-(.5-h.getY(k)))**1.7,x=iU(0,M-1.1)/.65;h.setXYZ(k,Z,-x*x*.7,M)}I.computeBoundingSphere();let u=new NB(I,new Nt({side:Rt,toneMapped:!1,uniforms:{...ut,dang:{value:0},x0:{value:l.x0},x1:{value:l.x1},cao:{value:l.cao}},vertexShader:"varying vec3 w; varying float mt; uniform float uT,dang,x0,x1,cao; void main(){ vec3 p=position; mt=p.y; float wx=(modelMatrix*vec4(p,1.)).x; float ph=dang*cao*pow(max(0.,sin((wx-x0)/(x1-x0)*3.14159)),.7)*smoothstep(-11.5,-5.,p.z)*sqrt(max(0.,1.-pow(max(0.,p.z-.3)/1.45,2.))); p.y+=ph; p.y+=(sin(p.x*.55+uT*1.3+p.z*.4)*.14+sin(p.x*1.3-uT*1.9+p.z)*.08); vec4 q=modelMatrix*vec4(p,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 w; varying float mt; uniform float uT,dang; ${Yi} ${YU} float o2(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){ vec2 g=vec2(x,y); float h=bm(i+g); vec2 c=g+.5+.36*sin(uT*.35+vec2(h,fract(h*7.3))*6.28)-f; float d=dot(c,c); if(d<a){ b=a; a=d; } else if(d<b) b=d; } return sqrt(b)-sqrt(a); } void main(){ vec2 p=vec2(w.x*.42,w.z*.62-w.y*.62-uT*.14); p+=vec2(fb(p*1.4+uT*.1),fb(p*1.4+9.-uT*.08))*.9; float e=o2(p); float n=fb(p*2.4+uT*.12); float nut=smoothstep(.34,.02,e+n*.12); vec3 vo=mix(vec3(.10,.018,.012),vec3(.42,.06,.015),n); vec3 lu=mix(vec3(1.9,.34,.03),vec3(3.2,1.5,.28),smoothstep(.35,1.,nut)); vec3 c=mix(vo,lu,nut*(.8+.2*sin(uT*2.+w.x))); vec3 N=normalize(cross(dFdx(w),dFdy(w))); c*=.72+.5*abs(N.y)*(.8+dang*.45)+.35*abs(N.z)*dang; gl_FragColor=vec4(mix(c,suong(c,w),.35),1.); }`}));return u.position.set((l.x0+l.x1)/2-1.2,0,0),u.frustumCulled=!1,B.add(u),{z:l,m:u}});for(let[l,I,h,m,u,k]of _1){let Z=new Ji(1,1,10,40),R=Z.attributes.position;for(let x=0;x<R.count;x++){let $=R.getY(x)+.5,q=1-$;R.setXYZ(x,R.getX(x)*m*(.72+.4*q),$*(h-I),.5*yi(Oi(1,q*5)*Ls/2)+j1(R.getX(x)*Ls)*.3)}let M=new NB(Z,new Nt({transparent:!0,depthWrite:!1,side:Rt,toneMapped:!1,uniforms:{...ut,lua:{value:k},H:{value:h-I},hat:{value:(l*.37+I*.11)%7}},vertexShader:"varying vec2 v; varying vec3 w; void main(){ v=uv; vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec2 v; varying vec3 w; uniform float uT,lua,H,hat; ${Yi} ${YU} void main(){ float x=v.x-.5; float sp=lua>.5?1.6:9.; x+=lua*(nh(vec2(w.y*.22+uT*.25,hat))-.5)*.22; float a=nh(vec2((x+hat)*9.,w.y*.30+uT*sp*.45))*.55+nh(vec2((x+hat)*24.,w.y*.55+uT*sp*.8))*.45; float me=smoothstep(.5,.30,abs(x)+(nh(vec2(w.y*.8+uT*sp*.6,3.))-.5)*.16); float dau=smoothstep(1.,.97,v.y),cuoi=smoothstep(0.,.5/H,v.y); vec3 c; float al; if(lua>.5){ c=mix(vec3(.42,.045,.01),vec3(3.1,1.25,.18),smoothstep(.34,.74,a+.12*sin(w.y*.5+uT*1.1+hat))); c=mix(c,vec3(.28,.03,.012),smoothstep(.22,.42,abs(x))*.8); c+=vec3(2.2,.8,.12)*smoothstep(1.6/H,0.,v.y)*.6; al=me*dau*cuoi; } else { c=mix(vec3(.30,.74,.76),vec3(1.02,1.1,1.08),smoothstep(.38,.72,a)); c=mix(c,vec3(1.1),smoothstep(.16,.0,v.y)*.7); al=me*dau*cuoi*mix(.55,.95,smoothstep(.3,.7,a)); } gl_FragColor=vec4(suong(c,w),al); }`}));if(M.position.set(l,I,u),M.renderOrder=6,B.add(M),this.thac.push({m:M,x:l,a:I,b:h,k,z:u,r:m}),k){let x=!0;for(let $=h;$>I;$-=.15){let q=t.dh.d(l,$)<0;if(q&&!x){let g=new NB(new xU(1,28),new Nt({transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{...ut},vertexShader:"varying vec2 v; void main(){ v=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 v; uniform float uT; ${YU} void main(){ float r=length(v)+(nh(v*3.+uT*.3)-.5)*.5; vec3 c=mix(vec3(3.2,1.5,.25),vec3(.9,.12,.02),smoothstep(.2,.75,r+(nh(v*5.-uT*.5)-.5)*.3)); gl_FragColor=vec4(c,smoothstep(.95,.6,r)); }`}));g.rotation.x=-Ls/2,g.scale.set(m*.95,1.5,1),g.position.set(l,$+.24,u+.5),g.renderOrder=7,B.add(g),this.thac.push({m:g,x:l,a:$,b:$,k,z:u,r:m})}x=q}}}for(let l of t.vat)if(l.loai==="chim"){let I=new mt,h=it(new DB({color:9434111,roughness:.6,side:Rt}),{ten:"buom",rim:1.2,vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR;",fMau:"float vv=length(vR.xy); diffuseColor.rgb=mix(vec3(.05,.16,.34),vec3(.25,.95,1.),smoothstep(.62,.12,vv)); float mt=length(vR.xy-vec2(.36,.12)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.5,.95),smoothstep(.09,.06,mt)); ",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.8;"}),m=it(new DB({color:3814752,roughness:.8}),{ten:"buomthan",rim:1}),u=new NB(new bn(.13,.5,6,14),m),k=[-1,1].map(R=>{let M=new mt,x=new NB(Vs(),h),$=new NB(Vs(),h);return x.scale.set(2.4,2.6,1),$.scale.set(1.5,-1.9,1),$.position.y=-.12,M.add(x,$),M.scale.x=R,I.add(M),M}),Z=[-1,1].map(R=>{let M=new NB(new ee(.22,.014,6,14,1.7),m);return M.position.set(R*.05,.36,0),M.rotation.set(0,R>0?0:Ls,.2),M});I.add(u,...Z),I.traverse(R=>R.castShadow=!0),B.add(I),l.zRang=.3,this.buom.push({v:l,g:I,L:k})}let o=new Ji(1,1,24,44),c=o.attributes.position;for(let l=0;l<c.count;l++){let I=.5-c.getY(l),h=c.getX(l),m=Oi(1,I/.62),u=iU(0,I-.62)/.38,k=.12*yi(h*17)*u;c.setXYZ(l,h*(3.7-.5*u),-u*u*3.4-(u>0?.05:0),-6.4+m*8+yi(Oi(1,u*3)*Ls/2)*.55+k)}let p=new NB(o,new Nt({transparent:!0,toneMapped:!1,depthWrite:!1,side:Rt,uniforms:{...ut},vertexShader:"varying vec3 w; varying vec2 v; void main(){ v=uv; vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 w; varying vec2 v; uniform float uT; ${Yi} ${YU} void main(){ float d=smoothstep(.42,.30,v.y); float n=fb(w.xz*1.5+uT*.4); vec3 c=mix(vec3(.05,.55,.56),vec3(.55,.96,.90),n); c+=smoothstep(.62,.7,n)*.4; float a=nh(vec2(v.x*26.,w.y*.6+uT*4.))*.55+nh(vec2(v.x*60.,w.y*1.1+uT*7.))*.45; vec3 c2=mix(vec3(.30,.74,.76),vec3(1.02,1.1,1.08),smoothstep(.36,.7,a)); c=mix(c,c2,d); float me=smoothstep(.5,.40,abs(v.x-.5)+(nh(vec2(w.y*1.1,2.))-.5)*.14*d); float al=.94*mix(1.,me*smoothstep(0.,.22,v.y+(a-.5)*.2)*mix(.55,.95,a),d); gl_FragColor=vec4(suong(c,w),al); }`}));p.position.set(6.6,-.5,0),p.renderOrder=5,B.add(p);{let l=it(new DB({roughness:.8}),{ten:"dabo",rim:.7,vDau:"varying vec3 vNo;",vThan:"vNo=normal;",fDau:"varying vec3 vNo;",fMau:"diffuseColor.rgb=mix(vec3(.60,.50,.38),vec3(.90,.84,.70),smoothstep(-.3,.6,vNo.y));"}),I=[];for(let u=0;u<26;u++){let k=u%2?1:-1,Z=(u>>1)/12,R=1.5-Z*7.2,M=1.62+.42*yi(Z*9+k)-(Z<.1?.35:0)-Z*.25;I.push([6.6+k*M,-.42,R,.3+.2*z1(yi(u*2.7))])}I.push([5.5,-.62,1.75,.3],[7.9,-.64,1.7,.34],[6.35,-.72,1.85,.2]);let h=new Li(r,l,I.length),m=new Dt;I.forEach(([u,k,Z,R],M)=>{m.position.set(u,k,Z),m.rotation.set(0,M*1.9,.2*yi(M)),m.scale.set(R*1.25,R*.85,R),m.updateMatrix(),h.setMatrixAt(M,m.matrix)}),h.castShadow=h.receiveShadow=!0,B.add(h)}{let l=new zt(1,22,16),I=it(new DB({color:16048762,roughness:.2}),{ten:"mu",rim:1,vDau:"varying float vZ;",vThan:"vZ=position.z;",fDau:"varying float vZ;",fMau:"diffuseColor.rgb=mix(vec3(.93,.20,.12),mix(vec3(.95,.66,.22),vec3(1.,.97,.70),smoothstep(.45,.95,vZ)),smoothstep(.12,.42,vZ));",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*(.18+.12*sin(uT*3.2));"});this.mu=t.khoi.filter(h=>h.m===ji).map((h,m)=>{let[u,k,Z,R]=h.hop,M=new mt,x=(Z-u)/2+h.r*.6;return[[-.14,.1,.5],[.4,.3,.33],[.2,-.5,.2],[-.62,-.32,.13]].forEach(([$,q,g])=>{let f=new NB(l,I);f.scale.set(g,g*.95,g*.62),f.position.set($,q,-.32*cc($,q)**2),f.rotation.set(-q*.8,$*.8,0),M.add(f)}),M.rotation.z=m*1.1,M.position.set((u+Z)/2,(k+R)/2,.74),B.add(M),{g:M,y:k,r:iU(.75,Oi(1.1,x))}})}}nay(B,t,i){let e=null,s=9;for(let n of this.nam){let r=cc(n.n.x-B,n.n.y-t);r<s&&(s=r,e=n)}return e&&(e.v=-Oi(9,3+i*.35)),e}mot(B,t,i,e,s=1){let n=ut.uT.value,r=(a,d)=>i>a-14&&i<d+14;for(let a of this.nam){a.v+=(-a.p*190-a.v*7)*Oi(t,.02),a.p+=a.v*Oi(t,.02),a.g.visible=r(a.n.y,a.n.y);let d=iU(-.4,Oi(.4,a.p))+yi(n*1.3+a.n.x)*.012;a.m.scale.set(1-d*.45,1+d,1-d*.45),a.g.visible&&ct()<t*2.2&&e.mot1(a.n.x+(ct()-.5)*a.n.r*1.8,a.n.y-.7,(ct()-.5)*2,(ct()-.5)*.3,-.25,0,3,.09,a.n.mau?[2.2,.5,1.6]:[.4,1.9,2.2],.9,{kieu:1,can:.2})}for(let a of this.phut){let{z:d}=a,o=d.suc(B.t),c=d.sap(B.t),p=r(d.y0,d.y1);a.t+=t;for(let m of a.lop)m.visible=p&&o>.01,m.scale.set(m.userData.r,a.h*(.25+.75*Oi(1,o*1.15)),m.userData.r);if(a.u.suc.value=o,!p)continue;let l=(d.x0+d.x1)/2,I=d.kieu==="hoi",h=I?[1.1,.62,.38]:[.95,1.08,1.1];if(o>.05){for(let m=0;m<2;m++)ct()<s&&e.mot1(l+(ct()-.5)*a.r*1.4,d.day+ct()*a.h*.7,(ct()-.3)*1.4,(ct()-.5)*2,12+ct()*7,0,.7,I?.6:.13+ct()*.12,h,I?.16:.85,{kieu:I?0:1,g:I?0:-14,can:.3,no:I?1.2:0});ct()<.6&&e.mot1(l+(ct()-.5)*a.r*2.4,d.y0+a.h*(.75+ct()*.25),(ct()-.3)*2,(ct()-.5)*3,1.5,0,1.3,.8+ct()*.8,h,.2,{no:1.6,can:1.5})}else c>0&&ct()<c*.8?e.mot1(l+(ct()-.5)*a.r*1.3,d.day+.1,ct()-.4,ct()-.5,2+ct()*4*c,0,.5,.14,h,.9,{kieu:1,g:-9,can:.2}):ct()<.1&&e.mot1(l+(ct()-.5)*a.r,d.day+.3,0,0,.8,0,1.8,.7,h,.12,{no:.6,can:.2})}for(let a of this.mu)a.g.visible=r(a.y,a.y),a.g.scale.setScalar(a.r*(1+.09*yi(n*3.2)));if(i<60)for(let a of this.ho||[])ct()<.05*s&&r(a[1],a[1])&&e.mot1(a[0]+(ct()-.5)*1.6,a[1]+.6,a[2]+.4,.15,.5+ct()*.4,0,2.6,.9+ct()*.7,[.95,1.05,1.02],.13,{no:.7,can:.15});let A=0;for(let a of this.bong){let d=B.vo?.[a.id];if(d!==this.vo[a.id]&&(this.vo[a.id]=d,d!==void 0)){let o=a.o(B.t,Oi(a.song,iU(0,B.t-(d+a.pha)*a.chu)));cc(o[0]-B.x,o[1]-B.y)<14&&(e.lapLanh(o[0],o[1],.3,16,[1.4,2.6,2.8]),e.keu?.("bop",o[0]))}if(r(a.y0,a.y1))for(let[o,c]of a.moi(B)){let p=this.qua[A++];if(!p)break;let l=a.o(B.t,c),I=B.r.tt==="can"&&B.r.vat===a&&B.r.nb===o,h=.9*Oi(1,c*2.2)*(I?1.08:1);p.visible=!0,p.position.set(l[0],l[1],.25),p.scale.set(h*(I?1.08:1),h*(I?.94:1),h),p.material.uniforms.sap.value=I?Oi(1,B.r.gio/B.r.han):iU(0,1-(a.song-c)/.5),c>a.song-t*1.5&&e.lapLanh(l[0],l[1],.3,8,[1.2,2,2.2])}}for(;A<this.qua.length;A++)this.qua[A].visible=!1;HA.value=-99;for(let{z:a,m:d}of this.lua){let o=a.muc(B.t),c=a.dang(B.t),p=a.muc(B.t,a.x0);if(HA.value=o,d.visible=r(a.y0-4,124),d.position.y=p,d.material.uniforms.dang.value=c,d.visible&&ct()<(.25+c*.9)*s){let l=a.x0+ct()*(a.x1-a.x0);e.mot1(l,a.muc(B.t,l)+.1,-4+ct()*6,(ct()-.5)*2,2+ct()*(3+c*7),0,1+ct(),.12+ct()*.14,[5,1.7,.3],1,{kieu:2,g:-4,can:.4})}}for(let a of this.thac)a.m.visible=r(a.a,a.b),a.m.visible&&ct()<.3*s&&e.mot1(a.x+(ct()-.5)*a.r,a.a+.4,a.z+.4,(ct()-.5)*1.5,1+ct()*2,0,1.1,a.k?.16:.7,a.k?[5,1.6,.25]:[.9,1.05,1.05],a.k?1:.16,a.k?{kieu:2,g:-5,can:.4}:{no:1,can:1});for(let a of this.buom){let d=a.v.o(B.t);a.g.visible=r(d[1],d[1]),a.g.position.set(d[0],d[1]+.05,.05);let o=yi(n*11)*.75;a.L.forEach((c,p)=>c.rotation.y=(p?-1:1)*(.35+o)),a.g.rotation.set(-.35,iU(-.5,Oi(.5,d[2]*.12)),-iU(-.3,Oi(.3,d[2]*.05))),a.g.visible&&ct()<.35&&e.mot1(d[0]+(ct()-.5),d[1]-.3,0,0,-.4,0,1.6,.12,[.5,2.2,2.6],.9,{kieu:2,can:.5})}}};var vp=self.__B["de-bin.bin"];var Hp=self.__B["de-jpg.jpg"];var Ep=self.__B["khi-bin.bin"];var Tp=self.__B["khi-jpg.jpg"];var Vp=self.__B["trau-bin.bin"];var Lp=self.__B["trau-jpg.jpg"];var Pp=self.__B["coc-bin.bin"];var wp=self.__B["coc-jpg.jpg"];var Qp=self.__B["cu-meo-bin.bin"];var Yp=self.__B["cu-meo-jpg.jpg"];var Dp=self.__B["tuyet-bin.bin"];var Bl=self.__B["tuyet-jpg.jpg"];var tl=self.__B["co-bin.bin"];var il=self.__B["co-jpg.jpg"];var el=self.__B["nguoinui-bin.bin"];var Ul=self.__B["nguoinui-jpg.jpg"];var{sin:ci,cos:YA,min:hc,max:cr,abs:Ps,PI:hr,exp:B$,hypot:pc,atan2:t$}=Math,DU=(U=0,B=0,t=0)=>new F(U,B,t),i$={de:[vp,Hp,2,.55],khi:[Ep,Tp,1.7,.6],trau:[Vp,Lp,2,.62],coc:[Pp,wp,1.65,.7],"cu-meo":[Qp,Yp,1.6,.68],tuyet:[Dp,Bl,2,.62]},e$={1:{lay:()=>[el,Ul],H:141,mayV:[8.5,.16],fx:.148,fy:.725,rm:8.2,ke:1,mieng:[68,13,.038,17,6.5],may:[112,8],ma:[82,27],y:85,kS:void 0,da:[".62,.33,.2",".86,.55,.38"],hoc:8014384,sang:1.1},2:{lay:()=>he.ba.map(Hi),H:150,mayV:[16,.36],fx:.128,fy:.585,rm:9.4,ke:1.12,sau:1.14,mieng:[54,12.5,.058,27.5,10],may:[101,8],ma:[72,27],y:112,kS:.6,da:[".36,.40,.42",".60,.67,.71"],hoc:6972768,sang:.9}},pr=class{constructor(B,t){this.canh=B,this.man=t,this.thu=[],this.chim=[],this.rau=[],this.chuong=[];for(let d of t.vat){if(d.loai==="thu"){let[o,c]=i$[d.con]||he[d.con].map(Hi),p=new mt,l=new NB(Re(o),it(new DB({map:re(c),roughness:.68}),t.so===2?{ten:"thu2",rim:.9,fMau:"diffuseColor.rgb=max(vec3(0.),mix(vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),diffuseColor.rgb,1.35))*1.12+.012;"}:{ten:"thu",rim:.9,fMau:"diffuseColor.rgb*=1.06;"}));l.castShadow=l.receiveShadow=!0,p.add(l),p.position.set(d.x,d.y-.05,-.1),p.rotation.y=d.huong*.45,B.add(p),d.zRang=.85;let I=new NB(wA(.17,.24,.13),it(new DB({color:15779402,roughness:.25}),{ten:"rangsau",fSang:"totalEmissiveRadiance+=vec3(1.,.16,.05)*(.25+.35*(.5+.5*sin(uT*6.)));"}));I.rotation.z=hr,I.scale.setScalar(.72),I.position.set(d.rx,d.ry+.1,.85),B.add(I),this.thu.push({v:d,g:p,m:l,r:I,vui:0,x:p.position.x}),l.position.y=d.con==="coc"||d.con==="cu-meo"?-.08:0}if(d.loai==="chim"&&t.so===1){let o=new NB(Re(tl),it(new DB({map:re(il),roughness:.7,side:Rt}),{ten:"co2",rim:.9,vDau:"",vThan:"float cx=abs(position.x)-.16; if(cx>0.&&position.y>1.0){ float f=sin(uT*6.4-cx*1.5); float a=f*.95*smoothstep(0.,.5,cx)-.12; transformed.y=mix(position.y,1.52,.75)+sin(a)*cx; transformed.x=sign(position.x)*(.16+cos(a)*cx); }"}));o.castShadow=!0;let c=new mt;c.add(o),o.position.y=-.75,B.add(c),this.chim.push({v:d,g:c})}if(d.loai==="rau"){let c=new pt,p=7,l=new Float32Array(15*p*3*5),I=new Float32Array(l.length),h=[],m=new Float32Array(15*p*5);for(let k=0;k<5;k++)for(let Z=0;Z<=14;Z++)for(let R=0;R<p;R++){let M=k*15*p+Z*p+R;if(m[M]=Z/14,Z<14){let x=(R+1)%p,$=M,q=k*15*p+Z*p+x;h.push($,$+p,q,q,$+p,q+p)}}c.setAttribute("position",new At(l,3)),c.setAttribute("normal",new At(I,3)),c.setAttribute("aT",new At(m,1)),c.setIndex(h);let u=new NB(c,it(new DB({roughness:.6,side:Rt}),{ten:"rau",rim:1.3,vDau:"attribute float aT; varying float vC;",vTG:"vC=aT;",fDau:"varying float vC;",fMau:"float vs=.5+.5*sin(vC*70.); diffuseColor.rgb=mix(vec3(.30,.15,.06),vec3(.78,.50,.20),smoothstep(.0,.9,vC))*(.78+.3*vs);"}));u.castShadow=!0,u.frustumCulled=!1,B.add(u),this.rau.push({v:d,m:u,n:14,S:p,lx:0,vx:0,ly:0,keo:0})}}let i=it(new DB({color:12157506,metalness:1,roughness:.34}),{ten:"dong",rim:1}),e=it(new DB({color:7224098,roughness:.75}),{ten:"go",rim:.7}),s=[[0,.98],[.12,.97],[.21,.9],[.25,.76],[.27,.55],[.3,.34],[.37,.14],[.46,0],[.42,-.02],[.34,.1],[.25,.3]].map(([d,o])=>new pB(d,o)),n=new we(s,32),r=new Ze(.075,.1,2.5,10),A=new Ze(.085,.085,2.3,10),a=new Ne(2.7,.09,.75,14,1,1);{let d=a.attributes.position;for(let o=0;o<d.count;o++)d.setY(o,d.getY(o)+(d.getX(o)/1.35)**2*.24-Ps(d.getZ(o))*.45);a.computeVertexNormals()}t.chuong.forEach((d,o)=>{let c=new mt,p=new NB(r,e),l=new NB(r,e),I=new NB(A,e),h=new NB(a,it(new DB({color:10238762,roughness:.6}),{ten:"mai",rim:.8})),m=new mt,u=new NB(n,i);p.position.set(-.95,1.2,0),l.position.set(.95,1.2,0),I.rotation.z=hr/2,I.position.y=2.2,h.position.y=2.52,u.position.y=-1.12,m.position.y=2.15,m.add(u);let k=new NB(new zt(.17,16,12),new ie({color:3811874}));k.scale.y=1.25,k.position.set(1.2,1.95,.15),c.add(p,l,I,h,m,k),c.traverse(R=>{R.isMesh&&R!==k&&(R.castShadow=R.receiveShadow=!0)});let Z=d.y;for(;t.dh.d(d.x,Z)>.02&&Z>d.y-1.5;)Z-=.03;c.position.set(d.x,Z-.06,-1.15),B.add(c),this.chuong.push({q:m,den:k,v:0,a:0,sang:0})}),t.so===2&&(this.n2g=new mt,B.add(this.n2g),this.n2=new QA(this.n2g,t)),this.khongLo()}khongLo(){let B=this.Q=e$[this.man.so],[t,i]=B.lay(),e=Re(t),[s,n,r,A,a]=B.mieng,d=k=>k.toFixed(3);this.uMat={mo:{value:0},vui:{value:0},so:{value:0},m1:{value:DU()},m2:{value:DU()},nhin:{value:DU(0,0,1)},con:{value:.35}};let o=this.uMat,c="float khe(vec3 p,vec3 m){ vec2 q=(p.xy-m.xy)/"+d(B.ke)+"; float a=1.-q.x*q.x/42.; float up=5.2*mo*(1.-vui*.3)*max(a,0.), dn=(4.4*mo*(1.-vui*1.55))*max(a,0.); return max(q.y>0.?q.y-up:-q.y-dn, -a*4.); }";this.kl=new NB(e,it(new DB({map:re(i),roughness:.9}),{ten:"klo"+this.man.so,rim:.8,kS:B.kS,u:o,vDau:"varying vec3 vR; uniform float vui,so;",vThan:"vR=position; float ben=abs(position.x); float mm=exp(-pow((position.y-"+d(s)+")/"+d(n)+",2.))*smoothstep(16.,30.,position.z)*smoothstep(50.,28.,ben); transformed.y+=vui*mm*(min(ben*ben*"+d(r)+","+d(A)+")-"+d(a)+"); float my=exp(-pow((position.y-"+d(B.may[0])+")/"+d(B.may[1])+",2.))*smoothstep(12.,26.,position.z)*smoothstep(44.,30.,ben); transformed.y+=my*(so*6.5+vui*("+d(B.mayV[0])+"-ben*"+d(B.mayV[1])+")); float ma=exp(-pow((position.y-"+d(B.ma[0])+")/9.,2.)-pow((ben-"+d(B.ma[1])+")/9.,2.))*smoothstep(8.,22.,position.z); transformed+=vec3(sign(position.x)*1.2,2.6,2.4)*ma*vui;",fDau:"varying vec3 vR; uniform float mo,vui; uniform vec3 m1,m2; "+c,fMau:"float kk=min(khe(vR,m1),khe(vR,m2)); if(mo>.02&&kk<0.&&vR.z>20.) discard; diffuseColor.rgb*="+d(B.sang)+"; if(mo>.02&&vR.z>20.) diffuseColor.rgb*=mix(.25,1.,smoothstep(0.,1.3,kk)); "})),this.kl.position.set(0,B.y,-92),this.kl.frustumCulled=!1,this.canh.add(this.kl);let p=new Pn;p.far=400,this.kl.updateMatrixWorld();let l=(k,Z)=>{p.set(DU(k,Z,100),DU(0,0,-1));let R=p.intersectObject(this.kl)[0];return R?R.point.z+92:30};this.matCau=[];let I=B.H;[[-B.fx,B.fy,"m1"],[B.fx,B.fy,"m2"]].forEach(([k,Z,R])=>{let M=k*I,x=Z*I,$=l(M,x+B.y);o[R].value.set(M,x,$);let q=B.rm,g=new NB(new zt(q,48,32),new Nt({toneMapped:!1,uniforms:{...ut,...o},vertexShader:"varying vec3 n,w; void main(){ n=normalize(position); w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 n,w; uniform vec3 nhin; uniform float con,uT,mo,vui; ${Yi} float b(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(b(i),b(i+vec2(1,0)),f.x),mix(b(i+vec2(0,1)),b(i+vec2(1,1)),f.x),f.y); }
 void main(){ vec3 N=normalize(n); vec3 F=normalize(nhin); vec3 X=normalize(cross(vec3(0,1,0),F)),Y=cross(F,X); vec2 p=vec2(dot(N,X),dot(N,Y)); float r=length(p),a=atan(p.y,p.x); vec3 c=mix(vec3(.92,.86,.74),vec3(.75,.35,.28),smoothstep(.62,1.,r)*.7); float gan=smoothstep(.62,.7,nh(vec2(a*9.,r*7.))) *smoothstep(.45,.9,r); c=mix(c,vec3(.7,.16,.12),gan*.6); float ir=.50; float t=nh(vec2(a*22.,r*5.)); vec3 k=mix(vec3(.95,.52,.08),vec3(.35,.12,.02),smoothstep(con,ir,r)+t*.35-.1); k=mix(k,vec3(1.,.82,.3),smoothstep(con+.12,con,r)*.8); c=mix(c,k,smoothstep(ir+.015,ir-.015,r)); c=mix(c,vec3(.06,.02,.01),smoothstep(.03,0.,abs(r-ir))*.8); c=mix(c,vec3(.01,.006,.01),smoothstep(con+.02,con-.02,r)); vec3 l=normalize(vec3(-.35,.75,.7)); c*=.35+.75*max(dot(N,l),0.); vec3 v=normalize(uCam-w),h=normalize(l+v); c+=vec3(1.)*pow(max(dot(N,h),0.),160.)*2.2+vec3(.6,.7,.9)*pow(max(dot(N,normalize(vec3(.4,.3,.8)+v)),0.),40.)*.25; c+=k*smoothstep(ir,.1,r)*.45; c*=mix(.4,1.,smoothstep(.95,.3,N.y+.25)); float yU=mix(-.25,.62,mo)+${this.man.so===2?"-.34":".12"}*vui-.35*N.x*N.x, yL=mix(-.3,-.62,mo)+.2*N.x*N.x; yL=mix(yL,${this.man.so===2?".0-.34*N.x*N.x":"-.1-.55*N.x*N.x"},vui); float mi=max(smoothstep(yU-.012,yU+.012,N.y),smoothstep(yL+.012,yL-.012,N.y)); float mep=min(abs(N.y-yU),abs(N.y-yL)); vec3 da=mix(vec3(${B.da[0]}),vec3(${B.da[1]}),nh(N.xy*7.)*.5+.3)*(${this.man.so===2?".42+.46":".42+.75"}*max(dot(N,l),0.)); da*=mix(.45,1.,smoothstep(0.,.07,mep)); da*=${this.man.so===2?".98+.02*sin(mep*30.)":".9+.1*sin(mep*46.)"}; c*=mix(.45,1.,smoothstep(0.,.13,yU-N.y)); c=mix(c,da,mi); gl_FragColor=vec4(suong(c,w),1.); }`}));g.position.set(M,x,$-q*(B.sau||.8));let f=new NB(new zt(q*(B.sau?1.12:1.5),24,16),it(new DB({color:B.hoc,roughness:.95}),{ten:"hoc",rim:0}));f.position.set(M,x,$-q*1.9),this.kl.add(f),this.kl.add(g),this.matCau.push(g,f)});let h=wA(17,56,15,.5,.12);{let k=h.attributes.position;for(let Z=0;Z<k.count;Z++){let R=k.getY(Z),M=R/56,x=t$(k.getZ(Z),k.getX(Z)),$=1+.05*YA(x*4)*M;k.setX(Z,k.getX(Z)*$),k.setZ(Z,k.getZ(Z)*$),M>.86&&k.setY(Z,R-2.4*cr(0,1-pc(k.getX(Z),k.getZ(Z))/6))}h.computeVertexNormals()}if(this.dinh=new NB(h,it(new DB({roughness:.25}),{ten:"dinh",kS:.4,rim:1,vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR;",fMau:"float hs=length((vR.xy-vec2(1.6,31.))/vec2(3.6,7.4)); float nn=sin(vR.x*2.1+vR.y)*.12+sin(vR.y*1.7)*.1; diffuseColor.rgb=mix(vec3(.9,.87,.8),vec3(.8,.66,.42),smoothstep(18.,2.,vR.y)*.8); if(vR.z>0.) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.04,.02),smoothstep(1.08,.92,hs+nn)); "})),this.man.so===2){let[k,Z]=he.rangkhon.map(Hi),R=new NB(Re(k),it(new DB({map:re(Z),roughness:.22}),{ten:"rangkhon",kS:.4,rim:1,fMau:"diffuseColor.rgb*=1.06;"}));R.scale.setScalar(15),R.frustumCulled=!1,this.dinh=new mt,this.dinh.add(R)}this.dinh.frustumCulled=!1,this.canh.add(this.dinh);let m=new zt(1,32,20),u=m.attributes.position;for(let k=0;k<u.count;k++){let Z=u.getX(k),R=u.getY(k),M=u.getZ(k),x=1+.16*ci(Z*5+R*3)+.1*ci(R*9+M*6);u.setXYZ(k,Z*x,R*x,M*x)}m.computeVertexNormals(),this.sau=new NB(m,this.man.so===2?it(new DB({roughness:.24}),{ten:"sau2",rim:1.2,vDau:"varying vec3 vR,vNo;",vThan:"vR=position; vNo=normal;",fDau:"varying vec3 vR,vNo; float g_ne;",fMau:"vec3 q=vR*3.1; q+=.45*vec3(sin(q.y*1.7),sin(q.z*1.9+q.x),sin(q.x*1.5)); g_ne=smoothstep(.17,.0,abs(sin(q.x)*cos(q.y)+sin(q.z)*.5)); float lo=smoothstep(.75,1.25,length(vR)); diffuseColor.rgb=mix(vec3(.05,.012,.012),vec3(.40,.05,.035),lo)*(.55+.45*vNo.y*.5+.25);",fSang:"float np=.5+.5*sin(uT*5.); totalEmissiveRadiance+=vec3(1.5,.22,.03)*g_ne*(.35+.9*np*np);"}):it(new DB({color:1837830,roughness:.28}),{ten:"sau",rim:1.4,fSang:"float np=.5+.5*sin(uT*5.); totalEmissiveRadiance+=vec3(1.,.11,.03)*(.42+.5*np*np)*(.35+.65*max(0.,normal.z));"})),this.sau.position.set(this.man.dich[0],this.man.dich[1]-.15,.95),this.sau.scale.set(.72,.62,.42),this.canh.add(this.sau)}mot(B,t,i,e){let s=ut.uT.value,n=k=>1-B$(-t*k),r=B.r,A=i.camY??B.y,a=this.man,d=a.so===2;this.n2?.mot(B,t,A,e,i.net);for(let k of this.thu){let{v:Z,g:R,m:M}=k,x=B.chua.includes(Z.id);if(k.r.visible=!x&&Ps(Z.y-A)<30,R.visible=Ps(Z.y-A)<30,!R.visible)continue;let $=r.tt==="can"&&r.vat===Z,q=$?r.gio/r.han:0,g=ci(s*2.2+Z.x)*.018;k.vui=cr(0,k.vui-t);let f=x?Ps(ci(s*3.2+Z.x))*.1+(k.vui>0?Ps(ci(s*11))*.55:0):0;R.position.y=Z.y-.05+f,R.position.x=k.x+($?ci(s*68)*.05*q:0),M.scale.set(1-g*.6+q*.12,1+g-q*.1,1-g*.6+q*.12),M.rotation.z=$?ci(s*41)*.05*q:x?ci(s*3.2+Z.x)*.05:ci(s*1.1)*.035,k.r.position.set(Z.rx,Z.ry+.1+g*2,.85),k.r.rotation.z=hr+ci(s*($?50:7))*($?.3:.07),!x&&Math.random()<t*1.6&&e.nuocMat(Z.rx-Z.huong*.1,Z.ry+.45,.8)}for(let k of this.chim){let Z=k.v.o(B.t);k.g.position.set(Z[0],Z[1]+.35,.05);let R=Z[2]>=0?1:-1;k.h=(k.h??R)+(R-(k.h??R))*n(5),k.g.rotation.set(.35,k.h*.95,-k.h*.08),k.v.zRang=.3}for(let k of this.rau){let Z=k.v,R=Z.an(B);if(k.m.visible=Ps(Z.y-A)<26,!k.m.visible)continue;let M=r.tt==="can"&&r.vat===Z,x=0,$=0,q=Z.y-Z.h*.7;if(M){let S=pc(B.x-Z.x,B.y-r.yc)||1,v=cr(0,S-r.L)*.35;x=(B.x-Z.x)/S*v,$=(B.y-r.yc)/S*v,q=r.yc,k.yc=q}else pc(B.x-Z.x,B.y-(Z.y-Z.h*.6))<1.3&&(x=-(B.x-Z.x)*0+B.vx*.05);k.vx+=((x+ci(s*1.1+Z.x)*.1-k.lx)*130-k.vx*5)*hc(t,.02),k.lx+=k.vx*hc(t,.02),k.ly+=($-k.ly)*n(20);let g=Z.h*(R?cr(.12,1-(B.t-B.dut[Z.id])*5)*(B.t-B.dut[Z.id]>3?(B.t-B.dut[Z.id]-3)/2:1):1),f=k.m.geometry.attributes.position.array,b=k.m.geometry.attributes.normal.array,J=(Z.y-(k.yc??q))/Z.h;Z.lx=k.lx,Z.ly=k.ly;for(let S=0;S<5;S++)for(let v=0;v<=k.n;v++){let j=v/k.n,X=j*g,W=hc(1,j/cr(.1,J)),z=Z.x+k.lx*W+ci(s*1.4+j*3+Z.x)*.05*j,O=Z.y+.15-X+k.ly*W,H=S/5*2*hr+j*9,Y=.085*(1-j*.35)+(j>.88?(j-.88)*.8:0),aB=.062*(1-j*.45)*(j>.97?.4:1),T=z+YA(H)*Y,V=ci(H)*Y+.05;for(let iB=0;iB<k.S;iB++){let dB=iB/k.S*2*hr,AB=(S*(k.n+1)*k.S+v*k.S+iB)*3;f[AB]=T+YA(dB)*aB,f[AB+1]=O,f[AB+2]=V+ci(dB)*aB,b[AB]=YA(dB),b[AB+1]=.15,b[AB+2]=ci(dB)}}k.m.geometry.attributes.position.needsUpdate=!0,k.m.geometry.attributes.normal.needsUpdate=!0}this.chuong.forEach((k,Z)=>{k.v+=(-k.a*34-k.v*.9)*t,k.a+=k.v*t,k.q.rotation.z=k.a;let R=Z<=B.chuong?1:0;k.sang+=(R-k.sang)*n(4),k.den.material.color.setRGB(.12+5.5*k.sang,.08+2.6*k.sang,.06+.7*k.sang)});let o=this.uMat,c=i.mat??(B.y>a.moMat||this.daMo?1:0);c&&!this.daMo&&i.mat===void 0&&(this.daMo=!0,i.sk?.("mat"));let p=c*(i.mat===void 0?.92:1),l=i.mat!==void 0||i.ketPhim?1:s%5.3<.16||s%11.7<.12?.6:1;o.mo.value+=(p*l-o.mo.value)*n(this.moXong?26:1.6),o.mo.value>.8&&(this.moXong=!0),c||(this.moXong=!1),o.vui.value+=((i.vui||0)-o.vui.value)*n(2.5),o.so.value+=((i.so?1:i.mat===void 0&&this.moXong?.35:0)-o.so.value)*n(9),this.kl.position.z=-92+(i.klz||0);let I=this._t=this._t||DU();I.set((i.nhinToi?.[0]??B.x)*1.6,((i.nhinToi?.[1]??B.y)-a.dich[1]+16.7)*1.2,60).normalize(),o.nhin.value.lerp(I,n(7)).normalize(),o.con.value+=((r.tt==="can"&&B.y>a.moMat-8||i.so?.17:.27)-o.con.value)*n(6),this.matCau.forEach(k=>k.visible=o.mo.value>.02);let h=d&&A<80&&!i.ketPhim;this.kl.visible=d?h?A<58:A>150||!!i.ketPhim:A>60||!!i.ketPhim,this.kl.position.y=this.Q.y+ci(s*.55)*.7,this.kl.position.x=0,this.kl.scale.setScalar(1),h&&(this.kl.position.set(34+(i.camX||0)*.93,(i.cy??A)-52,-300),this.kl.scale.setScalar(.9));let m=this.sau;if(m.visible=!B.xong&&A>a.dungDich-19&&!i.ketPhim,m.visible){let k=r.vat?.loai==="cuoi"?r.gio/r.han:0,Z=1+.06*ci(s*5)+k*.45;m.scale.set(.72*Z,.62*Z,.42*Z),m.position.x=a.dich[0]+ci(s*61)*.08*k,m.position.y=a.dich[1]-.15+k*.35}let u=this.dinh;i.ketPhim||(d?(u.visible=this.kl.visible&&h,u.scale.set(.62,.72,.62),u.position.copy(this.kl.position).add(this._d||=DU(17,131,14)),u.rotation.set(.2,-.2,1.28)):(u.visible=A<100,u.scale.setScalar(1.12),u.position.set(27+(i.camX||0)*.93,(i.cy??A)+3,-235),u.rotation.set(0,-.3,-.06)))}};var{sin:eU,cos:DA,min:lc,max:Pf,PI:wf,hypot:Qf,atan2:ws,random:_B,exp:U$}=Math,Bd=class{constructor(B){let t=this.n=1400;this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.c=new Float32Array(t*4),this.k=new Float32Array(t*3),this.t=new Float32Array(t),this.T=new Float32Array(t).fill(1),this.f=new Float32Array(t*3),this.mau=new Float32Array(t*4),this.i=0;let i=this.g=new pt;i.setAttribute("position",new At(this.p,3)),i.setAttribute("c",new At(this.c,4)),i.setAttribute("k",new At(this.k,3)),this.m=new fn(i,new Nt({transparent:!0,depthWrite:!1,toneMapped:!1,blending:va,blendSrc:Ha,blendDst:wn,uniforms:{...ut,cao:{value:720}},vertexShader:"attribute vec4 c; attribute vec3 k; varying vec4 vc; varying vec3 vk; varying vec3 w; uniform float cao; void main(){ vc=c; vk=k; w=position; vec4 q=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=k.x*cao*projectionMatrix[1][1]*.5/-q.z; }",fragmentShader:`varying vec4 vc; varying vec3 vk; varying vec3 w; ${Yi} void main(){ vec2 p=gl_PointCoord-.5; float a; float s=sin(vk.y),e=cos(vk.y); p=mat2(e,s,-s,e)*p; float l=length(p)*2.; if(vk.z<.5){ float n=sin(p.x*9.+vk.y*5.)*sin(p.y*11.+vk.y*3.)*.16; a=smoothstep(1.,.15,l+n); a*=a; } else if(vk.z<1.5){ a=smoothstep(1.,.5,l*.95); } else if(vk.z<2.5){ a=max(0.,1.-l)*max(max(0.,1.-abs(p.x)*16.),max(0.,1.-abs(p.y)*16.))+exp(-l*l*14.); } else { a=smoothstep(1.,.7,length(p*vec2(5.,2.))); } a*=vc.a; float ph=1.-vk.z*0.; vec3 k=vc.rgb; if(vk.z<.5) k*=.75+.5*smoothstep(.4,-.4,gl_PointCoord.y-.5); gl_FragColor=vec4(k*a, a*(vk.z>1.5&&vk.z<2.5?.0:1.)); }`})),this.m.frustumCulled=!1,this.m.renderOrder=20,B.add(this.m);let e=this.nM=90,s=this.vlM=it(new DB({roughness:.9}),{ten:"manh",rim:.6}),n=new WU(1,0);this.mn=new Li(n,s,e),this.mn.castShadow=!0,this.mn.frustumCulled=!1,this.mn.setColorAt(0,new VB(1,1,1)),this.mp=Array.from({length:e},()=>({s:0,t:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,r:new mi,w:0})),this.im=0,B.add(this.mn),this.mt=new Ut,this.q=new Qt,this.vv=new F,this.vs=new F;for(let A=0;A<e;A++)this.mn.setMatrixAt(A,this.mt.makeScale(0,0,0));let r=(A,a)=>{let d=new NB(new Ji(1,1),new Nt({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...ut,...a},vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:A}));return d.renderOrder=30,d.frustumCulled=!1,B.add(d),d};this.ngam=r("varying vec2 v; uniform float ok,a; uniform float uT; void main(){ float r=length(v)*2.; float g=atan(v.y,v.x); float k; vec3 c; if(ok>.5){ float rang=.5+.5*cos(g*12.); float vong=smoothstep(.06,.02,abs(r-.62+rang*.09))*step(.22,abs(sin(g))); k=vong+smoothstep(.13,.07,r); c=vec3(1.,1.,.96)*1.5; } else { vec2 q=abs(v); k=smoothstep(.05,.02,abs(q.x-q.y))*step(r,.62); c=vec3(.75,.78,.86); } float bong=smoothstep(.95,.5,r)*.28; gl_FragColor=vec4(mix(vec3(0.),c,k),max(k,bong)*a); }",{ok:{value:1},a:{value:1}}),this.ten=r("varying vec2 v; uniform float q,a; void main(){ float x=v.x+.5,y=abs(v.y); float than=step(x,.66)*smoothstep(.12,.10,y)*smoothstep(.0,.06,x); float dau=step(.62,x)*smoothstep(.0,.02,(1.-x)*.78-y); float k=max(than,dau); float vien=max(step(x,.68)*smoothstep(.17,.15,y),step(.58,x)*smoothstep(.0,.02,(1.05-x)*.86-y)); vec3 c=mix(vec3(1.,.96,.88),vec3(1.7,.16,.08),smoothstep(.15,.9,q)); float day=smoothstep(q+.02,q-.02,x); c=mix(vec3(.95,.93,.9)*.75,c,day); gl_FragColor=vec4(mix(vec3(.08,.03,.05),c,k),max(k,vien*.75)*a); }",{q:{value:0},a:{value:0}}),this.troi=0}mot1(B,t,i,e,s,n,r,A,a,d,o={}){let c=this.i=(this.i+1)%this.n,p=c*3;this.p[p]=B,this.p[p+1]=t,this.p[p+2]=i,this.v[p]=e,this.v[p+1]=s,this.v[p+2]=n,this.t[c]=0,this.T[c]=r,this.k[p]=A,this.k[p+1]=_B()*6.28,this.k[p+2]=o.kieu??0,this.f[p]=o.g??0,this.f[p+1]=o.no??0,this.f[p+2]=o.can??1.5,this.mau.set([a[0],a[1],a[2],d],c*4)}bui(B,t,i,e,s=10,n=1,r=[.8,.64,.46]){for(let A=0;A<s;A++){let a=ws(e,i)+(_B()-.5)*2.6,d=(.8+_B()*3)*n;this.mot1(B,t,.3+(_B()-.4)*1.2,DA(a)*d,eU(a)*d,(_B()-.3)*1.6,.6+_B()*.7,.35+_B()*.5,r,.42,{no:1.6,can:3.4,g:-.4})}}manh(B,t,i,e,s=8,n=1,r=11039551){let A=this._c=this._c||new VB;for(let a=0;a<s;a++){let d=this.mp[this.im=(this.im+1)%this.nM],o=ws(e,i)+(_B()-.5)*2,c=(3+_B()*6)*n;Object.assign(d,{s:.05+_B()*.13,t:0,x:B,y:t,z:.3,vx:DA(o)*c,vy:eU(o)*c+2,vz:(_B()-.2)*4,w:(_B()-.5)*20}),this.mn.setColorAt(this.im,A.set(r).multiplyScalar(.7+_B()*.6))}this.mn.instanceColor.needsUpdate=!0}lua(B,t,i,e,s=16){for(let n=0;n<s;n++){let r=ws(e,i)+(_B()-.5)*2.2,A=3+_B()*9;this.mot1(B,t,.4,DA(r)*A,eU(r)*A,_B()*3,.2+_B()*.3,.14+_B()*.12,[6,3.4,1.2],1,{kieu:2,g:-14})}}lapLanh(B,t,i,e=14,s=[4,3.2,1.6]){for(let n=0;n<e;n++){let r=_B()*6.28,A=1+_B()*3.5;this.mot1(B,t,i,DA(r)*A,eU(r)*A+1,_B()-.5,.5+_B()*.8,.2+_B()*.25,s,1,{kieu:2,g:-2,can:2})}}nuocMat(B,t,i){this.mot1(B,t,i,(_B()-.5)*1.2,1.4,.3,.7,.09,[.7,.9,1.1],.9,{kieu:1,g:-9,can:.2})}khong2(B,t,i,e){e<.5?_B()<.6?this.mot1(B,t+4,i,.8+_B(),-.6-_B()*.5,0,6,.13+_B()*.1,_B()<.5?[1.05,.55,.68]:[1.1,.8,.84],.95,{kieu:3,can:0}):this.mot1(B,t-5,i-1,.2,.7+_B()*.6,0,5,1+_B()*1.4,[.95,1.02,1],.07,{no:.5,can:0}):e<1.5?this.mot1(B,t-2,i,(_B()-.5)*.5,.25+_B()*.5,0,6,.07+_B()*.09,_B()<.55?[.35,1.9,2.2]:[2.1,.5,1.6],.9,{kieu:_B()<.3?2:1,can:0}):e<2.5?this.mot1(B,t-7,i,(_B()-.5)*1.2,1.6+_B()*2.2,0,5,.08+_B()*.12,[4.5,1.4,.25],.9,{kieu:2,can:0}):_B()<.7?this.mot1(B,t+5,i,-.5-_B()*.6,-.7-_B()*.7,0,7,.09+_B()*.09,[.5,.47,.52],.85,{kieu:1,can:0}):this.mot1(B,t-6,i,.2,1.2+_B(),0,6,.1,[4,1.3,.3],.8,{kieu:2,can:0})}mot(B,t,i,e,s){this.m.material.uniforms.cao.value=i.caoPx||720;let n=ut.uT.value,r=[e.position.x,e.position.y];this.troi+=t;let A=i.net??1;for(;this.troi>0;){this.troi-=.045/A;let q=r[0]+(_B()-.5)*34,g=r[1]+(_B()-.35)*20,f=-5+_B()*9;if(this.man?.so===2)this.khong2(q,g,f,s);else if(s<.6)this.mot1(q,g,f,.3+_B()*.4,(_B()-.4)*.3,0,5,.06+_B()*.05,[2.2,1.9,1.1],.8,{kieu:1,can:0});else if(s<1.6)this.mot1(q,g+4,f,.9+_B(),-.6-_B()*.5,0,6,.17+_B()*.12,_B()<.5?[.85,.32,.12]:[.9,.55,.16],.95,{kieu:3,can:0,g:0});else if(s<2.6)for(let b=0;b<2;b++)this.mot1(q+(b?_B()*8:0),g+5,f,-1.2-_B(),-1.3-_B()*1.2,0,7,.07+_B()*.09,[1,1.05,1.2],.9,{kieu:1,can:0});else this.mot1(q,g,f,.3,.25+_B()*.4,0,5,.08+_B()*.1,[3,2.3,1.2],.8,{kieu:2,can:0})}if(this.man?.so===1&&Math.abs(B.y-126)<24){let q=this.man.nhip(B.t);if(_B()<Math.abs(q)*t*95){let g=q>0;this.mot1(-6.4+_B()*5.2,g?114+_B()*14:121+_B()*16,_B()*1.6-.8,(_B()-.5)*.4,q*(15+_B()*6),0,.9,.7+_B()*.8,[.75,.9,1.05],.17,{no:1.2,can:.4}),_B()<.5&&this.mot1(-6.4+_B()*5.2,g?114+_B()*12:124+_B()*13,.6,0,q*(18+_B()*8),0,.7,.14,[1.4,1.6,1.9],.8,{kieu:1,can:0})}}let{p:a,v:d,c:o,k:c,f:p,mau:l}=this;for(let q=0;q<this.n;q++){if(this.t[q]>=this.T[q]){c[q*3]=0;continue}this.t[q]+=t;let g=q*3,f=lc(1,this.t[q]/this.T[q]),b=U$(-p[g+2]*t);d[g]*=b,d[g+1]=d[g+1]*b+p[g]*t,d[g+2]*=b,a[g]+=d[g]*t,a[g+1]+=d[g+1]*t,a[g+2]+=d[g+2]*t,c[g]+=p[g+1]*t*(1-f),c[g+2]>2.5&&(c[g+1]+=t*3,d[g]+=eU(n*2+q)*t*2);let J=q*4,S=l[J+3]*lc(1,f*9)*(1-f*f);o[J]=l[J],o[J+1]=l[J+1],o[J+2]=l[J+2],o[J+3]=f>=1?0:S,f>=1&&(c[g]=0)}for(let q of["position","c","k"])this.g.attributes[q].needsUpdate=!0;for(let q=0;q<this.nM;q++){let g=this.mp[q];if(g.t>1.6)continue;g.t+=t,g.vy-=20*t,g.x+=g.vx*t,g.y+=g.vy*t,g.z+=g.vz*t,g.r.x+=g.w*t,g.r.y+=g.w*.7*t;let f=g.t>1.6?0:g.s*lc(1,(1.6-g.t)*3);this.mn.setMatrixAt(q,this.mt.compose(this.vv.set(g.x,g.y,g.z),this.q.setFromEuler(g.r),this.vs.set(f,f*.75,f)))}this.mn.instanceMatrix.needsUpdate=!0;let I=this.ngam,h=i.ngam,m=B.r;if(I.visible=!!h&&m.tt==="nghi"&&!i.an,I.visible){let q=this.vn||(this.vn={x:h.x,y:h.y,g:0,t:-9}),g=n-q.t>.12,f=g?1:1-Math.exp(-(n-q.t)*26);if(q.t=n,q.x+=(h.x-q.x)*f,q.y+=(h.y-q.y)*f,h.huong){let J=ws(h.huong[1],h.huong[0])-q.g;J=ws(eU(J),Math.cos(J)),q.g+=J*(g?1:f*.7)}I.position.set(q.x,q.y,.9);let b=.95+eU(n*6)*.05;I.scale.setScalar(b),I.material.uniforms.ok.value=h.duoc?1:0,I.material.uniforms.a.value=.95}let u=this.ten;u.visible=!1;let k,Z,R=0,M=0,x,$;if(m.tt==="can"&&!m.vat&&m.m!==2?([k,Z]=i.huongHat(m.nx,m.ny),R=m.gio/m.han,M=1,x=m.x,$=m.y):I.visible&&h.duoc&&!h.vat&&h.m!==2&&h.huong&&(k=Math.cos(this.vn.g),Z=eU(this.vn.g),M=.6,x=this.vn.x,$=this.vn.y),M){u.visible=!0;let q=1.25+R*.75+(R>.7?eU(n*40)*.08:0);u.scale.set(q,.85+R*.3,1),u.position.set(x+k*(.55+q*.5),$+Z*(.55+q*.5),1),u.rotation.z=ws(Z,k),u.material.uniforms.q.value=R,u.material.uniforms.a.value=M}}};var{sin:lr,min:mc,max:s$,exp:sl,PI:Qs,abs:tC}=Math,mr=(U,B,t={})=>it(new DB({color:B,roughness:.6,...t}),{ten:U,rim:1}),n$=U=>(U.traverse(B=>B.castShadow=!0),U),td=class{constructor(B){this.cu=B,this.g=null,this.mo=0}doi(B){this.g&&(this.g.removeFromParent(),this.g.traverse(s=>{s.geometry?.dispose(),s.material?.dispose()}));let t=this.g=new mt,i=this.cu.dau,e=this.cu.x[this.cu.i.lung2];if(this.dong=()=>{},B==="tho"){let s=mr("tai",16775152,{roughness:.85}),n=mr("tai",16752059,{roughness:.85}),r=[-1,1].map(d=>{let o=new mt,c=new mt,p=(l,I,h,m,u)=>{let k=new NB(new zt(1,16,12),l);return k.scale.set(I,u,.03),k.position.set(0,h,m),k};return o.add(p(s,.06,.1,0,.13)),c.position.y=.2,c.add(p(s,.058,.1,0,.14),p(n,.034,.07,.016,.11)),o.add(c,p(n,.036,.11,.016,.1)),o.position.set(d*.075,.45,-.03),t.add(o),[o,c]});i.add(t);let A=0,a=0;this.dong=(d,o,c)=>{A+=((-d.vy*.055-a)*160-A*9)*mc(o,.02),a+=A*mc(o,.02),r.forEach(([p,l],I)=>{let h=I?1:-1,m=s$(-.9,mc(1.1,a));p.rotation.set(-.12+m*.4,0,-h*(.2-m*.12)+lr(c*1.7+I)*.03),l.rotation.set(.25+m*.7,0,-h*.18+lr(c*2.3+I*2)*.06)})}}if(B==="ca"){let s=new ZU;s.moveTo(-.17,0),s.quadraticCurveTo(-.05,.3,.24,.42),s.quadraticCurveTo(.12,.2,.17,0),s.lineTo(-.17,0);let n=new NB(new OU(s,{depth:.035,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:3,curveSegments:12}).translate(0,0,-.018),mr("vay",5997736,{roughness:.35}));n.rotation.set(-Qs/2,0,Qs/2,"YXZ"),n.rotation.set(0,Qs/2,-Qs/2+.25,"YZX"),t.position.set(0,.06,-.13),t.add(n),e.add(t),this.dong=(r,A,a)=>t.rotation.y=lr(a*3)*.12}if(B==="ma"){let s=mr("doi",2756656,{side:Rt}),n=[-1,1].map(r=>{let A=new mt,a=new NB(Vs(),s);return a.scale.set(r*1.75,1.75,1),A.add(a),A.position.set(r*.05,.12,-.17),t.add(A),A});e.add(t),this.dong=(r,A,a)=>{this.mo+=((r.luon?1:0)-this.mo)*(1-sl(-A*9));let d=this.mo;n.forEach((o,c)=>{let p=c?1:-1;o.rotation.set(0,p*(1.15-d*1.05)+p*lr(a*6)*.06*(1-d),p*(-.9+d*1+lr(a*8)*.16*d));let l=.62+d*.5;o.scale.set(l,l,1)})}}if(B==="cot"){let s=Ac(mr("kl2",15249482,{metalness:1,roughness:.25}));s.scale.setScalar(1.6),s.rotation.y=-Qs/2,t.add(s),t.position.set(0,.04,-.13),e.add(t);let n=0,r=0;this.dong=(A,a)=>{let d=A.r.tt==="can"?11:A.dat>0?1.2:4;r+=(d-r)*(1-sl(-a*5)),n+=r*a,s.children.forEach(()=>{}),s.quaternion.setFromAxisAngle(r$,n).multiply(a$)}}if(B==="vang"){let s=dc(oc(),LA(),.105);s.position.set(0,.475,-.035),s.rotation.set(-.12,0,.1),t.add(s),i.add(t)}n$(t)}mot(B,t){this.dong(B,t,ut.uT.value)}},r$=new F(0,0,1),a$=new Qt().setFromAxisAngle(new F(0,1,0),-Qs/2);var id=class{constructor(B){this.kieu=matchMedia("(pointer:coarse)").matches?"cham":"chuot",this.ph={},this.mx=innerWidth*.6,this.my=innerHeight*.35,this.bam=!1,this.phai=!1,this.ngon=null,this.can2=null,this.tay=null,this.sk=[],this.tat=!0,this.rx=1,this.ry=.6;let t=(e,s)=>{if(e.repeat){/^(Key[AD]|Arrow(Left|Right))$/.test(e.code)&&(this.ph[e.code]=!0),/^(Space|Arrow)/.test(e.code)&&!(e.target.closest&&e.target.closest("button"))&&e.preventDefault();return}["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.code)&&!(e.target.closest&&e.target.closest("button"))&&e.preventDefault(),this.ph[e.code]=s,s&&(this.kieu==="cham"&&this.doiKieu("chuot"),(e.code==="Escape"||e.code==="KeyP")&&this.sk.push("dung"))};addEventListener("keydown",e=>t(e,!0)),addEventListener("keyup",e=>t(e,!1)),addEventListener("contextmenu",e=>e.preventDefault()),addEventListener("blur",()=>this.nhaHet()),document.addEventListener("visibilitychange",()=>document.hidden&&this.nhaHet()),B.addEventListener("pointerdown",e=>{if(e.pointerType==="touch"){this.doiKieu("cham");try{B.setPointerCapture(e.pointerId)}catch{}let s=innerWidth,n=innerHeight,r=Math.min(s*.46,300),A=Math.min(n*.52,300);if(!this.anDi&&!this.can2&&e.clientX<r&&e.clientY>n-A){this.can2={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:0,y:0},this.veCan();return}this.ngon||(this.ngon={id:e.pointerId},this.mx=this.nx=e.clientX,this.my=this.ny=e.clientY,this.bam=!0);return}this.doiKieu("chuot"),this.mx=e.clientX,this.my=e.clientY,e.button===0&&(this.bam=!0),e.button===2&&(this.phai=!0)}),addEventListener("pointermove",e=>{if(e.pointerType==="touch"){if(this.can2?.id===e.pointerId){let s=this.can2,n=e.clientX-s.x0,r=e.clientY-s.y0,A=Math.hypot(n,r),a=44;if(A>a){let d=1-a/A;s.x0+=n*d,s.y0+=r*d,n-=n*d,r-=r*d}s.x=n/a,s.y=r/a,this.veCan()}else this.ngon?.id===e.pointerId&&this.bam&&(this.mx=e.clientX,this.my=e.clientY);return}this.mx=e.clientX,this.my=e.clientY,this.kieu==="cam"&&Math.hypot(e.movementX,e.movementY)>3&&this.doiKieu("chuot")});let i=e=>{if(e.pointerType==="touch"){this.can2?.id===e.pointerId&&(this.can2=null,this.veCan()),this.ngon?.id===e.pointerId&&(this.ngon=null,this.bam=!1);return}(e.type==="pointercancel"||e.button===0)&&(this.bam=!1),(e.type==="pointercancel"||e.button===2)&&(this.phai=!1)};addEventListener("pointerup",i),addEventListener("pointercancel",i)}doiKieu(B){this.kieu!==B&&(this.kieu=B,this.sk.push("kieu"))}an(B){this.anDi=!!B,document.getElementById("can2").classList.toggle("an",this.anDi),B&&(this.can2=null,this.veCan())}nhaHet(){this.ph={},this.bam=this.phai=!1,this.ngon=this.can2=null,this.veCan()}veCan(){let B=this.eCan||(this.eCan=document.getElementById("can2"));if(!B)return;let t=this.can2,i=B.firstElementChild;if(B.classList.toggle("cam",!!t),!t){B.style.transform=i.style.transform="";return}B.style.transform=`translate(${t.x0-B.offsetLeft-B.offsetWidth/2}px,${t.y0-B.offsetTop-B.offsetHeight/2}px)`,i.style.transform=`translate(${t.x*44}px,${t.y*44}px)`}doc(B,t){let i=this.ph,e=(i.KeyD||i.ArrowRight?1:0)-(i.KeyA||i.ArrowLeft?1:0),s=this.bam||!!i.Space,n=!!(i.KeyS||i.ArrowDown||i.ShiftLeft||i.ShiftRight||this.phai);if(this.can2){let o=this.can2,c=Math.abs(o.x);c>.12&&(e=Math.sign(o.x)*Math.min(1,.25+(c-.12)*1.25)),o.y>.75&&c<.6&&(n=!0)}this.kieu==="cham"&&this.bam&&t.r.tt==="nghi"&&t.giu&&Math.hypot(this.mx-this.nx,this.my-this.ny)>18&&(this.nx=this.mx,this.ny=this.my,this.lai=!0),this.lai&&(t.giu&&this.bam?s=!1:this.lai=!1);let r=B(this.mx,this.my),A=r[0]-t.x,a=r[1]-t.y,d=navigator.getGamepads?[...navigator.getGamepads()].find(o=>o&&o.connected&&o.mapping==="standard"):null;if(d){let o=d.axes,c=k=>d.buttons[k]?.pressed,p=Math.abs(o[0])>.25?o[0]:0,l=Math.hypot(o[2],o[3])>.35,I=Math.hypot(o[0],o[1])>.4;(p||l||c(0)||c(7)||c(5))&&this.kieu!=="cam"&&this.doiKieu("cam"),this.kieu==="cam"&&(c(14)&&(e=-1),c(15)&&(e=1),p&&(e=Math.sign(p)*Math.min(1,Math.abs(p)*1.2)),l?(this.rx=o[2],this.ry=-o[3]):I&&!this.camCan&&(this.rx=o[0],this.ry=-o[1]),A=this.rx,a=this.ry,s=c(0)||c(7)||c(5),n=c(1)||c(6)||c(4),this.camCan=s);let m=c(9);m&&!this._st&&this.sk.push("dung"),this._st=m;let u=c(0);u&&!this._ok&&this.sk.push("ok"),this._ok=u;for(let[k,Z]of[[12,"len"],[13,"xuong"]]){let R=c(k);R&&!this["_"+k]&&this.sk.push(Z),this["_"+k]=R}}return this.tat?{can:!1,ax:A,ay:a,x:0,tha:!1,cham:this.kieu==="cham"}:(Math.hypot(A,a)<.05&&(A=1,a=1),{can:s,ax:A,ay:a,x:e,tha:n,cham:this.kieu!=="chuot"})}};var ed=(U,B)=>{let t=B*Math.PI/180;return(68+U*Math.cos(t)).toFixed(1)+" "+(97+U*Math.sin(t)).toFixed(1)},nl=(U,B,t,i)=>`M${ed(U,t)}A${U} ${U} 0 0 ${i>t?1:0} ${ed(U,i)}L${ed(B,i)}A${B} ${B} 0 0 ${i>t?0:1} ${ed(B,t)}Z`,rl=(U,B)=>{let t="",i=[0,31,67,105,140],e=[30,26,29,25];for(let s=0;s<4;s++)t+=`<path class="r" d="${nl(54,e[s],180-U*(i[s]+1.8),180-U*(i[s+1]-1.8))}"/>`;return`<g class="${B}"><path class="l" d="${nl(75,48,180,180-U*143)}"/>${t}</g>`},al="M137 161L176 41L215 39L257 159L222 161L214 135L177 136L169 160ZM184 109L208 108L196 68ZM268 160L267 40L301 39L331 99L330 41L362 40L363 160L331 161L299 101L300 159ZM404 159L405 41L437 40L469 101L467 40L499 39L500 160L468 160L436 100L437 160ZM513 41L545 40L546 111Q546 130 558 130Q570 130 570 111L569 40L602 39L603 113Q603 163 557 163Q513 162 514 113ZM618 41L651 39L652 160L617 161Z",Al="M170 13L183 10Q196 27 210 9L223 12Q212 37 196 36Q180 36 170 13ZM206 3L222 -25L248 -23L222 5ZM553 28L571 -3L600 -2L571 30Z",dl=`<svg class="chu" viewBox="-10 -30 666 206" role="img" aria-label="Cắn Núi"><g class="bong" transform="translate(-3 6)"><path fill-rule="evenodd" d="${al}"/><path d="${Al}"/></g><g transform="translate(-8 0)"><path class="net" fill-rule="evenodd" d="${al}"/><path class="net" d="${Al}"/></g>${rl(1,"hd")}${rl(-1,"ht")}</svg>`;var ol=self.__B["ham-nhua-png.png"];var cl=self.__B["ham-tho-png.png"];var hl=self.__B["ham-ca-png.png"];var pl=self.__B["ham-ma-png.png"];var ll=self.__B["ham-cot-png.png"];var ml=self.__B["ham-vang-png.png"];var ul=self.__B["the-nui-1-jpg.jpg"];var kl=self.__B["the-nui-2-jpg.jpg"];var u$={nhua:ol,tho:cl,ca:hl,ma:pl,cot:ll,vang:ml},k$={1:ul,2:kl},uc=U=>U.toLocaleString("vi-VN")+" m",CU=U=>{let B=document.createElement("div");return B.innerHTML=U.trim(),B.firstChild},Ud=U=>{U=Math.floor(U);let B=Math.floor(U/3600),t=Math.floor(U/60)%60,i=U%60;return(B?B+":"+String(t).padStart(2,"0"):t)+":"+String(i).padStart(2,"0")},xl='<svg viewBox="0 0 24 28"><path d="M4 3c3-2 5 0 8 0s5-2 8 0c3 3 2 8 .5 12C19 19 19 26 16.500 26S14 18 12 18s-2 8-4.500 8S5 19 3.500 15C2 11 1 6 4 3z"/></svg>',sd=class{constructor(B,t){this.lam=t,this.g=B,B.innerHTML=`
<div class="lop mo" id="mo"><div class="treo"><i class="chi"></i><i class="chi"></i><div class="bien"><p class="hieu">Nha khoa cụ Móm</p><h1>${dl}</h1><div class="nut" id="mo-nut"></div></div><div class="ham" id="mo-ham"></div></div></div>
<div class="lop chon" id="chon"><div class="bien"><h2>Chọn bộ răng</h2><div class="hang" id="chon-ds"></div><p id="chon-ta"></p><div class="nut" id="chon-nut"></div></div></div>
<div class="lop hud" id="hud"><div id="cao"><b>0</b><i>m</i></div><div id="rang"></div><button id="b-dung" aria-label="Tạm dừng"><span></span><span></span></button><div id="can2"><i></i></div></div>
<div id="chang"><small></small><b></b></div><div id="nhac2"></div><div id="moc"><i></i>${xl}<b></b></div><div id="nui"></div><div id="nhac"></div>
<div class="lop dung" id="dung"><h2>Nghỉ tí</h2><div class="nut" id="dung-nut"></div></div>
<div class="lop ket" id="ket"><h2></h2><div id="ket-so"></div><div class="nut" id="ket-nut"></div></div>
<div class="lop hoi" id="hoi"><p></p><div class="nut" id="hoi-nut"></div></div>
<div class="lop bang" id="bang"><div class="bien"><h2>Bảng vàng leo núi</h2><div id="bang-tab"></div><ol id="bang-ds"></ol><p id="bang-duoi"></p><div class="nut" id="bang-nut"></div></div></div><button id="xep"><svg viewBox="0 0 24 24"><path d="M2 21v-8h6v8M9 21V4h6v17M16 21V10h6v11"/></svg>Xếp hạng</button><div id="den"><span></span></div><button id="b-kin" aria-label="Phủ kín màn hình"><svg viewBox="0 0 24 24"><path class="ra" d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/><path class="vao" d="M9 3v6H3M21 9h-6V3M15 21v-6h6M3 15h6v6"/></svg></button>`,B.querySelector("#b-kin").onclick=i=>{i.currentTarget.blur(),t("kin")},B.querySelector("#xep").onclick=i=>{i.currentTarget.blur(),t("bang")},this.q=i=>B.querySelector("#"+i),this.q("b-dung").onclick=()=>t("dung"),this.hang=[],this.tNhac=0}nut(B,t){let i=this.q(B);i.innerHTML="";for(let[e,s,n]of t){let r=CU(`<button class="${n||""}" id="b-${e}">${s}</button>`);r.onclick=A=>{A.stopPropagation(),this.lam(e)},r.onpointerenter=()=>this.lam("ro"),i.append(r)}}lop(B,t){if(this.q(B).classList.toggle("hien",t),t){let i=this.q(B).querySelector(".nut button");i&&this.camTay&&i.focus()}}mo(B,t){this.nut("mo-nut",t.leo?[["tiep","Leo tiếp","chinh"],["moi","Leo lại từ đầu"]]:[["choi","Leo thôi","chinh"]]),this.q("xep").classList.toggle("hien",this.bx.bat);let i=this.q("mo-nut"),e=!this.bx.coTen;i.classList.toggle("dien",e),e&&i.prepend(this.o("",t.leo?"tiep":"choi")),this.nui(B,t),this.q("mo").classList.remove("roi"),this.lop("mo",!0),this.lop("hud",!1)}vao(){this.lop("chon",!1);let B=this.q("mo");B.classList.contains("hien")&&(B.classList.add("roi"),this.lop("mo",!1),setTimeout(()=>B.classList.remove("roi"),1100))}nui(B,t){let i=this.q("mo-ham");i.innerHTML="";let e=CU('<div class="hang"></div>');for(let s of[1,2]){let n=ce(s),r=s===2?B.leo2:B.leo,A=Object.values((s===2?B.kyLuc2:B.kyLuc)||{}),a=s===2&&!t.mo2,d=a?"Leo tới 1.550 m là mở":r?.chuong>=0?"Đang ở "+uc(Math.round(n.chuong[r.chuong].y*10)):A.length?"Nhanh nhất "+Ud(Math.min(...A)):"Cao "+uc(n.dinh),o=CU(`<button class="the nui ${t.so===s?"chon":""} ${a?"khoa":""} ${s===2&&!a&&!B.tham2?"moi":""}" id="b-nui-${s}"><img src="${k$[s]}" alt="" draggable="false"><b>${n.ten}</b><em>${d}</em></button>`);o.onclick=c=>{c.stopPropagation(),a&&(o.classList.remove("lac"),o.offsetWidth,o.classList.add("lac")),this.lam("nui-"+s)},e.append(o)}i.append(e)}chon(B,t,i){let e=this.q("chon-ds");if(!e.childElementCount)for(let n in oe){let r=CU(`<button class="the" id="b-ham-${n}"><img src="${u$[n]}" alt="" draggable="false"><b>${oe[n].ten}</b></button>`);r.onclick=A=>{A.stopPropagation(),this.lam("ham-"+n)},e.append(r)}for(let n in oe)this.q("b-ham-"+n).classList.toggle("chon",n===B);let s=this.q("chon-ta");s.textContent=oe[B].ta,t[B]&&s.append(CU(`<em>Nhanh nhất ${Ud(t[B])}</em>`)),i&&this.nut("chon-nut",[["leo",i,"chinh"],["dongchon","Thôi"]])}o(B,t){let i=CU('<input id="o-ten" class="o-ten" maxlength="16" placeholder="Tên lên bảng vàng" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go">');i.value=B;for(let e of["keydown","keyup"])i.addEventListener(e,s=>{s.stopPropagation(),e==="keydown"&&s.key==="Enter"&&!s.isComposing&&(i.blur(),this.lam(t))});return i.oninput=()=>i.classList.remove("thieu"),i}layTen(){let B=this.g.querySelector("#o-ten");return B?this.bx.datTen(B.value)?(B.blur(),B.removeAttribute("id"),!0):(B.value="",B.placeholder="Điền tên đã nhé",B.classList.remove("thieu"),B.offsetWidth,B.classList.add("thieu"),B.focus(),!1):!0}bang(B){if(B){this.nut("bang-nut",[["dongbang","Đóng","chinh"],...this.bx.d.ten?[["doiten","Đổi tên"]]:[]]),this.q("bang-nut").classList.remove("dien");let t=this.q("bang-tab");t.innerHTML="";for(let i of[1,2]){let e=CU(`<button id="b-bang-${i}" class="${this.bx.xem===i?"chon":""}">${ce(i).ten}</button>`);e.onclick=s=>{s.stopPropagation(),this.lam("bang-"+i)},t.append(e)}this.veBang()}this.lop("bang",B),this.bangMo=B}doiTen(){this.nut("bang-nut",[["luuten","Lưu tên","chinh"],["bang","Thôi"]]);let B=this.q("bang-nut"),t=this.o(this.bx.d.ten,"luuten");B.classList.add("dien"),B.prepend(t),t.focus(),t.select()}veBang(){let B=this.bx.bang,t=this.q("bang-ds"),i=this.q("bang-duoi");if(t.innerHTML="",!B){i.textContent=this.bx.loi?"Chưa lấy được bảng, lát nữa mở lại nhé":"Đang chép sổ...";return}let e=n=>{let r=CU("<li><i></i><b></b><span></span></li>");r.classList.toggle("toi",n.toi),r.classList.toggle("dinh",!!n.gio),r.children[0].textContent=n.hang,r.children[1].textContent=n.ten,r.children[2].textContent=n.gio?"Lên đỉnh "+Ud(n.gio):n.cao.toLocaleString("vi-VN")+" m",t.append(r)};B.top.forEach(e),B.toi&&B.toi.hang>B.top.length&&e(B.toi),i.textContent=B.tong?B.tong+" người đã leo"+(B.dinh?", "+B.dinh+" người lên đỉnh":". Đỉnh cao "+uc(ce(this.bx.xem).dinh)):"Chưa ai leo. Mở hàng đi!";let s=t.querySelector(".toi");s&&(t.scrollTop=s.offsetTop-t.offsetTop-t.clientHeight/2)}dung(B){this.nut("dung-nut",[["tiep2","Leo tiếp","chinh"],["doirang","Đổi bộ răng"],...this.bx.bat?[["bang","Bảng xếp hạng"]]:[],["tieng","Tiếng: "+(B.tieng?"bật":"tắt")],["nhac","Nhạc: "+(B.nhac?"bật":"tắt")],["rung","Rung màn hình: "+(B.rung?"bật":"tắt")],...this.g.className==="cham"?[["di","Nút đi: "+(B.anDi?"ẩn":"hiện")]]:[],["ve","Về màn đầu"]])}hoi(B,t){this.q("hoi").querySelector("p").textContent=B,this.nut("hoi-nut",t),this.lop("hoi",!0)}ket(B,t,i){this.q("ket").querySelector("h2").textContent=t.xongChu,this.q("ket-so").innerHTML=`<div><b>${Ud(B.gio)}</b><span>${i?"nhanh nhất!":"giờ leo"}</span></div><div><b>${B.nga}</b><span>lần rơi</span></div><div><b>${B.chua.length}/6</b><span>thú hết đau răng</span></div>`,this.nut("ket-nut",[...t.so===1?[["sang","Sang "+ce(2).ten,"chinh"],["laiket","Leo bộ răng khác"]]:[["laiket","Leo bộ răng khác","chinh"],["ve","Về màn đầu"]],...this.bx.bat?[["bang","Bảng xếp hạng"]]:[]]),this.lop("ket",!0)}soCao(B){let t=Math.max(0,Math.round(B));t!==this._c&&(this._c=t,this.q("cao").firstChild.textContent=t)}soRang(B){if(B!==this._r){let t=this._r!==void 0&&B>this._r;this._r=B;let i=this.q("rang");i.innerHTML=xl.repeat(6),[...i.children].forEach((e,s)=>e.classList.toggle("co",s<B)),t&&i.children[B-1].classList.add("moi")}}moc(B,t,i,e,s,n){let r=this.q("moc");if(r.classList.toggle("hien",!!B),!B)return;(this._m!==B.id||!this._w)&&(this._m=B.id,r.lastChild.textContent="Răng "+B.ten.toLowerCase()+": chỉ dài thêm "+Math.round(Bt.themTam*10)+" m",this._w=r.offsetWidth/2);let A=this._w+18,a=17,d=t>30&&t<e-30&&i>40&&i<s-40,o=Math.min(e-A,Math.max(A,t)),c=d?Math.min(s-n,Math.max(76,i-12)):Math.min(s-n,Math.max(122,i));if(r.classList.toggle("ria",!d),r.style.transform=`translate(${o.toFixed(1)}px,${c.toFixed(1)}px) translate(-50%,-50%)`,!d){let p=Math.atan2(i-c,t-o),l=Math.cos(p),I=Math.sin(p),h=Math.min((this._w-1)/Math.max(.01,Math.abs(l)),a/Math.max(.01,Math.abs(I)));r.firstChild.style.transform=`translate(${(l*h).toFixed(1)}px,${(I*h).toFixed(1)}px) rotate(${p.toFixed(2)}rad)`}}chang(B,t){let i=this.q("chang");i.innerHTML=`<small>${B}</small><b>${t}</b>`,i.style.animationDelay=this.q("mo").classList.contains("roi")?".85s":"",i.classList.remove("chay"),i.offsetWidth,i.classList.add("chay")}chuong(B){let t=this.q("nhac2"),i=this.hc||=[];if(t.onanimationend=()=>{t.classList.remove("chay"),i.length&&this.chuong(i.shift())},t.classList.contains("chay")){i[Math.min(i.length,1)]=B;return}t.textContent=B,t.classList.remove("chay"),t.offsetWidth,t.classList.add("chay")}noi(B,t=3){this.hang.length<2&&this.hang.push([B,t])}nhac(B){if(B===this._n)return;this._n=B;let t=this.q("nhac");B&&(t.innerHTML=B),t.classList.toggle("hien",!!B)}mot(B){let t=this.q("nui");if(this.tNoi>0){this.tNoi-=B,this.tNoi<=.25&&t.classList.remove("hien");return}if(this.hang.length){let[i,e]=this.hang.shift();t.textContent=i,t.classList.add("hien"),this.tNoi=e+.25}}den(B,t,i=""){let e=this.q("den");e.firstChild.textContent=i,e.style.transitionDuration=(t??.35)+"s",e.style.opacity=B}};var Zl=self.__B["bang-mp3.mp3"];var Il=self.__B["bat-mp3.mp3"];var $l=self.__B["bop0-mp3.mp3"];var Rl=self.__B["bop1-mp3.mp3"];var Ml=self.__B["can0-mp3.mp3"];var gl=self.__B["can1-mp3.mp3"];var ql=self.__B["can2-mp3.mp3"];var fl=self.__B["chuong-mp3.mp3"];var Cl=self.__B["chuong2-mp3.mp3"];var Kl=self.__B["co0-mp3.mp3"];var Sl=self.__B["co1-mp3.mp3"];var bl=self.__B["co2-mp3.mp3"];var Nl=self.__B["co3-mp3.mp3"];var Jl=self.__B["co4-mp3.mp3"];var Gl=self.__B["cot-mp3.mp3"];var jl=self.__B["cu0-mp3.mp3"];var zl=self.__B["cu1-mp3.mp3"];var _l=self.__B["cu2-mp3.mp3"];var Xl=self.__B["dap0-mp3.mp3"];var Fl=self.__B["dap1-mp3.mp3"];var yl=self.__B["dap2-mp3.mp3"];var Ol=self.__B["dau0-mp3.mp3"];var Wl=self.__B["dau1-mp3.mp3"];var vl=self.__B["dau2-mp3.mp3"];var Hl=self.__B["dau3-mp3.mp3"];var El=self.__B["gio-mp3.mp3"];var Tl=self.__B["hatxi-mp3.mp3"];var Vl=self.__B["hoet-mp3.mp3"];var Ll=self.__B["keng0-mp3.mp3"];var Pl=self.__B["keng1-mp3.mp3"];var wl=self.__B["keng2-mp3.mp3"];var Ql=self.__B["lo0-mp3.mp3"];var Yl=self.__B["lo1-mp3.mp3"];var Dl=self.__B["luon-mp3.mp3"];var Bm=self.__B["men0-mp3.mp3"];var tm=self.__B["men1-mp3.mp3"];var im=self.__B["men2-mp3.mp3"];var em=self.__B["men3-mp3.mp3"];var Um=self.__B["men4-mp3.mp3"];var sm=self.__B["n1-mp3.mp3"];var nm=self.__B["n2-mp3.mp3"];var rm=self.__B["n3-mp3.mp3"];var am=self.__B["n4-mp3.mp3"];var Am=self.__B["n5-mp3.mp3"];var dm="@n6-mp3.mp3";var om="@n7-mp3.mp3";var cm=self.__B["nay0-mp3.mp3"];var hm=self.__B["nay1-mp3.mp3"];var pm=self.__B["ngay-mp3.mp3"];var lm=self.__B["nhay-mp3.mp3"];var mm=self.__B["nho-mp3.mp3"];var um=self.__B["nut-mp3.mp3"];var km=self.__B["o0-mp3.mp3"];var xm=self.__B["o1-mp3.mp3"];var Zm=self.__B["phao0-mp3.mp3"];var Im=self.__B["phao1-mp3.mp3"];var $m=self.__B["phong0-mp3.mp3"];var Rm=self.__B["phong1-mp3.mp3"];var Mm=self.__B["phong2-mp3.mp3"];var gm=self.__B["phut-mp3.mp3"];var qm=self.__B["rau-mp3.mp3"];var fm=self.__B["ren0-mp3.mp3"];var Cm=self.__B["ren1-mp3.mp3"];var Km=self.__B["ren2-mp3.mp3"];var Sm=self.__B["ren3-mp3.mp3"];var bm=self.__B["rung-mp3.mp3"];var Nm=self.__B["soi-mp3.mp3"];var Jm=self.__B["tho-mp3.mp3"];var Gm=self.__B["thu0-mp3.mp3"];var jm=self.__B["thu1-mp3.mp3"];var zm=self.__B["thu2-mp3.mp3"];var _m=self.__B["tiu-mp3.mp3"];var Xm=self.__B["tuot-mp3.mp3"];var Fm=self.__B["tuyet0-mp3.mp3"];var ym=self.__B["tuyet1-mp3.mp3"];var Om=self.__B["tuyet2-mp3.mp3"];var Wm=self.__B["tuyet3-mp3.mp3"];var vm=self.__B["tuyet4-mp3.mp3"];var Hm=self.__B["ua-mp3.mp3"];var Em=self.__B["va0-mp3.mp3"];var Tm=self.__B["va1-mp3.mp3"];var Vm=self.__B["va2-mp3.mp3"];var Lm=self.__B["vai-mp3.mp3"];var Pm=self.__B["vo-mp3.mp3"];var wm=self.__B["xeo-mp3.mp3"];var ur={bang:Zl,bat:Il,bop0:$l,bop1:Rl,can0:Ml,can1:gl,can2:ql,chuong:fl,chuong2:Cl,co0:Kl,co1:Sl,co2:bl,co3:Nl,co4:Jl,cot:Gl,cu0:jl,cu1:zl,cu2:_l,dap0:Xl,dap1:Fl,dap2:yl,dau0:Ol,dau1:Wl,dau2:vl,dau3:Hl,gio:El,hatxi:Tl,hoet:Vl,keng0:Ll,keng1:Pl,keng2:wl,lo0:Ql,lo1:Yl,luon:Dl,men0:Bm,men1:tm,men2:im,men3:em,men4:Um,n1:sm,n2:nm,n3:rm,n4:am,n5:Am,n6:dm,n7:om,nay0:cm,nay1:hm,ngay:pm,nhay:lm,nho:mm,nut:um,o0:km,o1:xm,phao0:Zm,phao1:Im,phong0:$m,phong1:Rm,phong2:Mm,phut:gm,rau:qm,ren0:fm,ren1:Cm,ren2:Km,ren3:Sm,rung:bm,soi:Nm,tho:Jm,thu0:Gm,thu1:jm,thu2:zm,tiu:_m,tuot:Xm,tuyet0:Fm,tuyet1:ym,tuyet2:Om,tuyet3:Wm,tuyet4:vm,ua:Hm,va0:Em,va1:Tm,va2:Vm,vai:Lm,vo:Pm,xeo:wm};var Qm=["gio","rung"],Ym=U=>/^n\d$/.test(U),{min:wR,max:QR,random:Dm,abs:YR}=Math,Bu=U=>{let B=atob(U.slice(U.indexOf(",")+1)),t=new Uint8Array(B.length);for(let i=0;i<B.length;i++)t[i]=B.charCodeAt(i);return t.buffer},nd=class{constructor(B){this.d=B,this.b={},this.nhom={},this.cu={},this.n={},this.bai=null;for(let t in ur){if(Ym(t))continue;let i=t.replace(/\d+$/,"");t!=="chuong2"&&(this.nhom[i]||=[]).push(t)}this.nhom.chuong2=["chuong2"],document.addEventListener("visibilitychange",()=>{this.c&&(document.hidden?this.c.suspend():this.c.resume())})}mo(){if(this.c){this.c.state==="suspended"&&!document.hidden&&this.c.resume();return}let B=this.c=new(window.AudioContext||window.webkitAudioContext);this.chinh=B.createDynamicsCompressor(),this.chinh.threshold.value=-12,this.chinh.ratio.value=4,this.chinh.connect(B.destination),this.hu=B.createGain(),this.hu.connect(this.chinh),this.am=B.createGain(),this.am.connect(this.chinh),this.loc=B.createBiquadFilter(),this.loc.type="lowpass",this.loc.frequency.value=18e3,this.loc.connect(this.am),this.dat();for(let t in ur)Ym(t)||B.decodeAudioData(Bu(ur[t])).then(i=>{let e=i.getChannelData(0),s=0;for(;!Qm.includes(t)&&s<e.length&&YR(e[s])<.004;)s++;if(this.b[t]=[i,s/i.sampleRate],Qm.includes(t)){let n=B.createBufferSource(),r=B.createGain();n.buffer=i,n.loop=!0,n.loopStart=.06,n.loopEnd=i.duration-.06,r.gain.value=0,n.connect(r),r.connect(this.hu),n.start(),this[t]=r,this[t+"S"]=n}}).catch(()=>{});this.muon&&this.nhac(this.muon,!0)}dat(){if(!this.c)return;let B=this.c.currentTime;this.hu.gain.setTargetAtTime(this.d.tieng?.9:0,B,.05),this.am.gain.setTargetAtTime(this.d.nhac?.42:0,B,.1)}phat(B,{to:t=1,cao:i=1,lech:e=.06,tre:s=0,x:n=0}={}){let r=this.nhom[B];if(!r)return;let A=r[Dm()*r.length|0];if(r.length>1&&A===this.cu[B]&&(A=r[(r.indexOf(A)+1)%r.length]),this.cu[B]=A,this.so&&this.so.push(["p",this.luc,A,t,i,n,s]),!this.c||!this.d.tieng)return;let a=this.b[A];if(!a)return;let d=this.c,o=d.createBufferSource(),c=d.createGain(),p=d.createStereoPanner?d.createStereoPanner():null;o.buffer=a[0],o.playbackRate.value=i*(1+(Dm()-.5)*2*e),c.gain.value=t,o.connect(c),p?(p.pan.value=QR(-.7,wR(.7,n)),c.connect(p),p.connect(this.hu)):c.connect(this.hu),o.start(d.currentTime+s,a[1]),this.dem=(this.dem||0)+1}nhac(B,t){if(this.muon===B&&!t||(this.muon=B,this.so&&this.so.push(["n",this.luc,B]),!this.c))return;let i=this.c,e=this.bai;if(e&&(e.g.gain.setTargetAtTime(0,i.currentTime,.9),setTimeout(()=>e.a.pause(),5e3),this.bai=null),!B)return;let s=this.n[B];if(!s){let n=new Audio(URL.createObjectURL(new Blob([Bu(Hi(ur["n"+B]))],{type:"audio/mpeg"})));n.loop=B!==5;let r=i.createGain();r.gain.value=0,i.createMediaElementSource(n).connect(r),r.connect(this.loc),s=this.n[B]={a:n,g:r}}s.a.currentTime=0,s.a.play().catch(()=>{}),s.g.gain.cancelScheduledValues(i.currentTime),s.g.gain.setTargetAtTime(1,i.currentTime+.3,1.2),this.bai=s}nen(B,t,i=1,e=0){if(this.so&&this.so.push(["g",this.luc,B,t,i]),!this.gio||!this.rung)return;let s=this.c.currentTime;this.gio.gain.setTargetAtTime(B,s,.12),this.gioS.playbackRate.setTargetAtTime(i,s,.15),this.rung.gain.setTargetAtTime(t,s,.8),this.loc.frequency.setTargetAtTime(e?700:18e3,s,.2)}};var{sin:ge,cos:kc,min:rd,max:ad,PI:tu,exp:_b}=Math,xc=U=>(U=rd(1,ad(0,U)),U*U*(3-2*U)),DR={1:{rang:[13,146,-46],lon:[1,.58,.9],bay:[20,66,34],nhin:161,mat:188,luot:166,cy:118,dem:"Khoan! Đếm đến ba đã...",bat:"Á!",loi1:"Ơ... hết đau rồi.",loi2:"Còn ba mươi mốt cái nữa, bác sĩ ơi."},2:{rang:[6,238,-78],lon:[.85,.85,.85],bay:[6,92,20],nhin:198,mat:200,luot:181,cy:176,dem:"Hắt... hắt...",bat:"HẮT XÌ!",loi1:"Mát quá... mát quá cháu ơi.",loi2:"Mai cháu sang, bà nấu cho nồi lẩu cay."}},B5=[[2.8,.35,.12],[.1,1.9,1.3],[2.6,1.4,.12],[2.2,.2,1.6],[.2,.8,2.8]],Ad=class{constructor(B){this.g=B,this.t=-1,this.lan={}}mot1(B){return this.lan[B]?!1:this.lan[B]=!0}bat(){this.t=0,this.lan={}}tat(){if(this.t<0)return;this.t=-1;let{c:B,cu:t,rang:i,vat:e}=this.g;B.nui.manh.forEach(s=>s.visible=!0),B.nui.cay.forEach(s=>s.visible=!0),e.n2g&&(e.n2g.visible=!0),B.an=!1,t.goc.visible=!0,i.m.visible=i.ham.visible=!0,e.daMo=e.moXong=!1,e.chuong.forEach(s=>s.q.parent.visible=!0),B.cam.fov=40,B.cam.updateProjectionMatrix()}anNui(){let{c:B,vat:t}=this.g;B.an=!0,B.nui.manh.forEach(i=>i.visible=!1),B.nui.cay.forEach(i=>i.visible=!1),t.n2g&&(t.n2g.visible=!1),t.chuong.forEach(i=>i.q.parent.visible=!1),[...t.thu,...t.chim].forEach(i=>{i.g.visible=!1,i.r&&(i.r.visible=!1)}),t.rau.forEach(i=>i.m.visible=!1)}phao(B,t,i,e=1){let{hat:s,tieng:n}=this.g,r=B5[Math.random()*5|0],A=58;for(let a=0;a<A;a++){let d=Math.random()*6.28,o=Math.acos(Math.random()*2-1),c=(.82+Math.random()*.3)*13*e;s.mot1(B,t,i,ge(o)*kc(d)*c,kc(o)*c,ge(o)*ge(d)*c,1.1+Math.random()*.8,(.3+Math.random()*.2)*e,r,1,{kieu:1,g:-5*e,can:1.9})}n.phat("phao",{to:.35+Math.random()*.25,x:ad(-.6,rd(.6,B/30))})}mot(B,t,i){let{c:e,cu:s,rang:n,vat:r,hat:A,tieng:a,gd:d}=this.g,o=r.dinh,c=this.t+=B,p=this.g.man,l=DR[p.so],I=p.so===2,[h,m]=p.dich;if(i.ketPhim=!0,i.an=!0,i.suong=.22,i.moXa=0,this.mot1("hud")&&d.lop("hud",!1),c<1.25){i.xa=.72,o.visible=!1,this.mot1("no")&&(a.phat("vo"),a.phat("nho"),A.lapLanh(h,m,.5,60),A.bui(h,m-.7,0,1,30,2,[1,.95,.85]),e.c.rung=1,a.nhac(0)),c>1&&this.mot1("toi")&&d.den(1,.18);return}this.mot1("rong")&&(this.anNui(),d.den(0,.3),s.goc.visible=!1,a.phat("ren",{cao:.8}),d.noi(l.dem,1.5),r.moXong=!0);let u={x:l.rang[0],y:l.rang[1],z:l.rang[2]};if(i.vui=0,i.cy=l.cy,c<6.2){let f=c-1.25,b=2.1;if(i.mat=f<.3?.35:f<b?.55:1,i.nhinToi=f<b?[u.x*.5,I?230:150]:[this.p?.x*.4||0,l.mat+((this.p?.y||l.mat)-l.mat)*.35],i.so=f>b,o.visible=!0,f<b){let v=xc(f/b),j=ge(f*(12+f*9))*.16*v;o.scale.set(...l.lon),o.position.set(u.x,u.y+v*3.5+Math.abs(j)*6,u.z),o.rotation.set(.12,-.25,-.1+j),(f*7|0)!==this.k7&&(this.k7=f*7|0,a.phat("tiu",{to:.5+v*.4,cao:.6+v*.5})),e.c.rung=ad(e.c.rung,v*.75),this.p=o.position.clone(),this.v=null}else{if(!this.v){this.v=new F(...l.bay),I&&(a.phat("hatxi",{to:1.3}),a.phat("o",{to:.8,cao:1.3})),a.phat("bat"),a.phat("vo",{cao:1.2}),a.phat("dau",{to:1.2}),a.nhac(5),d.noi(l.bat,1.1),e.c.rung=1.5;for(let v=0;v<(I?190:70);v++){let j=Math.random()*6.28,X=10+Math.random()*46;A.mot1(u.x,u.y+12,u.z+6,kc(j)*X,I?30+Math.random()*62:ge(j)*X+14,Math.random()*30,1+Math.random()*1.2,2+Math.random()*3.5,[4,3.3,1.9],1,{kieu:2,g:-20,can:1})}}this.v.y-=30*B,I&&Math.random()<B*5&&this.phao((Math.random()-.5)*130,250+Math.random()*40,-90-Math.random()*40,3.2),o.position.addScaledVector(this.v,B),o.rotation.z-=B*5,o.rotation.x+=B*2.4,this.p=o.position}let J=xc(f/4.9),S=ad(1,1.05/(e.w/e.h));i.dat={p:[ge(.3)*40-14+J*8,l.nhin-3+J*5,172*S-J*14-28],n:[2,l.nhin+(f>b?rd(8,(f-b)*6):0),-60]},c>5.95&&this.mot1("toi2")&&d.den(1,.2);return}let k=c-6.2;this.mot1("luot")&&(d.den(0,.45),s.goc.visible=!0,s.dat0(),s.xoay=1,t.huong=1),i.klz=-44;let Z=-13,R=l.luot+ge(k*1.5)*.35+(1-xc(k/1.6))*-7,M=0;t.x=Z,t.y=R,t.vx=t.vy=0,t.dat=.09,t.te=0,t.nx=0,t.ny=1,t.huong=1,t.gioX=-75-ge(k*7)*12,t.t=k,t.r={tt:"nghi",moc:[],x:Z,y:R,dx:1,dy:0,gio:0,han:1};let x=ge(k*1.5+.6)*.07;if(o.visible=!0,o.scale.setScalar(I?.12:.088),I?(o.rotation.set(.12,0,-tu/2+x,"ZXY"),o.position.set(Z-2.55,R-1.58-x*2.5,.1)):(o.rotation.set(.55,0,tu/2+x,"ZXY"),o.position.set(Z+2.5,R-1.14+x*2.5,.1)),i.mat=.98,i.vui=k>.9?1:0,i.nhinToi=[Z*.45,l.luot+34],i.nhin=[.9,.12],i.cy=l.cy+10,I&&Math.random()<B*2.6){let f=Math.random()<.45?-1:1;this.phao(Z+4+f*(17+Math.random()*13),R+7+Math.random()*13,-40,1.7)}Math.random()<B*34&&A.mot1(Z-(I?2.35:2.4)-Math.random()*(I?.6:1.5),R-(I?1.7:1.1)+(Math.random()-.5)*1.6,Math.random()*.8,-9-Math.random()*5,Math.random()-.5,0,1.1,I?.3+Math.random()*.5:.18+Math.random()*.25,I?[4,1.1,.15]:[3,2.4,1.3],1,{kieu:2,can:.3}),I&&Math.random()<B*40&&A.mot1(Z-2.6,R-1.7+(Math.random()-.5)*.9,Math.random()*.6,-7-Math.random()*4,Math.random()-.4,0,.55,.9,[2.4,.7,.1],.55,{no:1.2,can:.4}),k>1.1&&this.mot1("l1")&&(d.noi(l.loi1,2.4),a.phat("ua",{cao:.42,to:1.1})),k>4.2&&this.mot1("l2")&&(d.noi(l.loi2,3.6),a.phat("thu",{cao:.4})),k>8.2&&this.mot1("xong")&&this.g.xongKet();let $=e.w/e.h<1,q=k*.05,g=I&&!$?1.9:0;I&&$?i.dat={p:[Z+.6+ge(q)*.5,R+.6,25],n:[Z+2.2,R-2.6,-4]}:i.dat={p:[Z+($?2.5:4.3-g)+ge(q)*.8,R+1.6,$?21:10.5+rd(2.5,k*.3)],n:[Z+($?2.5:4.6-g),R+($?0:I?.9:1.7),-4]}}};var Uu="can-nui";var iu=()=>({v:1,nui:1,leo:null,leo2:null,ham:"nhua",xongLan:0,xongLan2:0,kyLuc:{},kyLuc2:{},thuDaChua:[],tieng:1,nhac:1,rung:1,biet:{},anDi:null,soChuong:10}),su={1:{leo:"leo",ky:"kyLuc",xong:"xongLan"},2:{leo:"leo2",ky:"kyLuc2",xong:"xongLan2"}},eu=(U,B)=>{U&&U[B]==="sat"&&(U[B]="ca")};function nu(U=10){try{let B=JSON.parse(localStorage.getItem(Uu));if(B&&B.v===1)return B.soChuong===11&&B.leo?.chuong>=9&&B.leo.chuong--,eu(B,"ham"),eu(B.leo,"ham"),B.kyLuc?.sat&&(B.kyLuc.ca??=B.kyLuc.sat,delete B.kyLuc.sat),{...iu(),...B,soChuong:U}}catch{}return iu()}function ae(U){try{localStorage.setItem(Uu,JSON.stringify(U))}catch{}}var Ui=2n**256n-2n**32n-977n,Ys=0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,i5=[0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,1n],ze=(U,B=Ui)=>(U%B+B)%B,e5=(U,B,t)=>{let i=1n;for(U=ze(U,t);B;B>>=1n)B&1n&&(i=i*U%t),U=U*U%t;return i},ru=([U,B,t])=>{if(!B||!t)return[0n,1n,0n];let i=4n*U*B*B%Ui,e=3n*U*U%Ui,s=ze(e*e-2n*i);return[s,ze(e*(i-s)-8n*B**4n),2n*B*t%Ui]},U5=(U,B)=>{if(!U[2])return B;if(!B[2])return U;let t=U[2]*U[2]%Ui,i=B[2]*B[2]%Ui,e=U[0]*i%Ui,s=B[0]*t%Ui,n=U[1]*i*B[2]%Ui,r=B[1]*t*U[2]%Ui;if(e===s)return n===r?ru(U):[0n,1n,0n];let A=ze(s-e),a=ze(r-n),d=A*A%Ui,o=A*d%Ui,c=e*d%Ui,p=ze(a*a-o-2n*c);return[p,ze(a*(c-p)-n*o),A*U[2]*B[2]%Ui]},Ic=async U=>{let B=[0n,1n,0n],t=i5,i=0;for(;U;U>>=1n)U&1n&&(B=U5(B,t)),t=ru(t),++i%8===0&&!globalThis.document?.hidden&&await new Promise(n=>setTimeout(n));let e=e5(B[2],Ui-2n,Ui),s=e*e%Ui;return[B[0]*s%Ui,B[1]*s*e%Ui]},Rc=U=>[...U].map(B=>B.toString(16).padStart(2,"0")).join(""),Ds=U=>U.toString(16).padStart(64,"0"),dd=U=>Uint8Array.from(U.match(/../g),B=>parseInt(B,16)),od=U=>BigInt("0x"+Rc(U)),$c=async(...U)=>{let B=new Uint8Array(U.reduce((i,e)=>i+e.length,0)),t=0;for(let i of U)B.set(i,t),t+=i.length;return new Uint8Array(await crypto.subtle.digest("SHA-256",B))},Zc=async(U,...B)=>{let t=await $c(new TextEncoder().encode(U));return $c(t,t,...B)},au=()=>{for(;;){let U=crypto.getRandomValues(new Uint8Array(32)),B=od(U);if(B>0n&&B<Ys)return Rc(U)}},cd=async U=>Ds((await Ic(BigInt("0x"+U)))[0]);async function s5(U,B,t=crypto.getRandomValues(new Uint8Array(32))){let i=BigInt("0x"+U),e=await Ic(i),s=e[1]&1n?Ys-i:i,n=dd(Ds(e[0])),r=dd(B),A=dd(Ds(s^od(await Zc("BIP0340/aux",t)))),a=ze(od(await Zc("BIP0340/nonce",A,n,r)),Ys),d=await Ic(a),o=d[1]&1n?Ys-a:a,c=dd(Ds(d[0])),p=ze(od(await Zc("BIP0340/challenge",c,n,r)),Ys);return Ds(d[0])+Ds(ze(o+p*s,Ys))}async function Au(U,B,t,i,e){let s={pubkey:e||await cd(U),created_at:i,kind:30078,tags:[["d",B],["t",B]],content:JSON.stringify(t)};return s.id=Rc(await $c(new TextEncoder().encode(JSON.stringify([0,s.pubkey,s.created_at,s.kind,s.tags,s.content])))),s.sig=await s5(U,s.id),s}var du=(U,B,t=9e3)=>new Promise(i=>{let e,s=r=>{clearTimeout(n);try{e.close()}catch{}i(r)},n=setTimeout(()=>s(!1),t);try{e=new WebSocket(U)}catch{return s(!1)}e.onopen=()=>e.send(JSON.stringify(["EVENT",B])),e.onerror=e.onclose=()=>s(!1),e.onmessage=r=>{try{let A=JSON.parse(r.data);A[0]==="OK"&&A[1]===B.id&&s(A[2]===!0||/duplicate|newer/i.test(A[3]||""))}catch{}}}),ou=(U,B,t=9e3)=>new Promise(i=>{let e=new Map,s,n=!1,r=0,A=0,a=0,d=()=>{clearTimeout(o);try{s.close()}catch{}i(n?[...e.values()]:null)},o=setTimeout(d,t);try{s=new WebSocket(U)}catch{return d()}let c=()=>{A=0;let p={kinds:[30078],"#t":[B],limit:500};r&&(p.until=r),s.send(JSON.stringify(["REQ","b"+a,p]))};s.onopen=c,s.onerror=s.onclose=d,s.onmessage=p=>{try{let l=JSON.parse(p.data);l[0]==="EVENT"&&l[2].kind===30078?(A++,e.set(l[2].id,l[2]),r=r?Math.min(r,l[2].created_at):l[2].created_at):l[0]==="EOSE"?(n=!0,s.send(JSON.stringify(["CLOSE","b"+a])),A>=100&&a<12?(a++,r--,c()):d()):l[0]==="CLOSED"&&d()}catch{}}});var n5={may:["wss://nos.lol","wss://relay.primal.net","wss://relay.snort.social","wss://nostr.mom","wss://offchain.pub"],nhan:"bang-f8d3ed4d66baa093"},Mc={1:2047,2:2223},pd={1:["cao","gio","gioDinh"],2:["cao2","gio2","gioDinh2"]},hd=(U,B)=>typeof U=="number"&&U>0?Math.min(Math.round(U),B):0,pu=U=>(typeof U=="string"?U.slice(0,200):"").replace(/[<>\p{C}]/gu,"").replace(/\s+/g," ").trim().replace(/^[=+@'-]+/,"").trim().slice(0,16).trim();function cu(U,B=new Map){for(let t of U)try{let i=JSON.parse(t.content);if(typeof t.pubkey!="string"||typeof t.created_at!="number")continue;let e=pu(i?.ten);if(!e)continue;let s=B.get(t.pubkey)||{k:t.pubkey,ten:e,cao:0,gio:0,cao2:0,gio2:0,luc:0,vao:0,nga:0};t.created_at>=s.luc&&(s.ten=e,s.luc=t.created_at);for(let n of[1,2]){let[r,A]=pd[n],a=hd(i[A],36e4),d=a>=90;d&&(s[A]=s[A]?Math.min(s[A],a):a),s[r]=Math.max(s[r],d?Mc[n]:hd(i[r],Mc[n]-1))}s.vao=Math.max(s.vao,hd(i.vao,99999)),s.nga=Math.max(s.nga,hd(i.nga,99999)),B.set(t.pubkey,s)}catch{}return B}function hu(U,B,t=[],i=1){let[e,s]=pd[i],n=[...U.values()].map(a=>({k:a.k,ten:a.ten,luc:a.luc,cao:a[e],gio:a[s]})).filter(a=>a.cao>0&&!t.some(d=>d===a.ten||d.length>=8&&a.k.startsWith(d))).sort((a,d)=>(a.gio||1e9)-(d.gio||1e9)||d.cao-a.cao||a.luc-d.luc),r=(a,d)=>({hang:d+1,ten:a.ten,cao:a.cao,gio:a.gio,toi:a.k===B}),A=n.findIndex(a=>a.k===B);return{ok:!0,top:n.slice(0,20).map(r),toi:A>=0?r(n[A],A):null,tong:n.length,dinh:n.filter(a=>a.gio).length}}var ld=class{constructor(B,t){this.d=B,this.ghi=t,this.noi="__NOI"in self?self.__NOI:/github\.io$|cannui/.test(location.hostname)?n5:"",this.bat=!!this.noi,this.M=new Map,this.an=[],this.bangs={},this.xem=1,this.loi=!1,this.tGui=0,this.khi=()=>{},this.bat&&(B.id||(B.id=[...crypto.getRandomValues(new Uint8Array(12))].map(i=>i.toString(16).padStart(2,"0")).join("")),B.cao||=0,B.caoGui??=-1,this.noi.may&&(B.rieng||=au(),/^http/.test(location.protocol)&&fetch("an.txt").then(i=>i.ok?i.text():"").then(i=>{this.an=i.split(`
`).map(e=>e.trim()).filter(Boolean)}).catch(()=>{})),t(B),this.lay(),addEventListener("online",()=>this.lay()))}get bang(){return this.bangs[this.xem]||null}get coTen(){return!this.bat||!!this.d.ten}datTen(B){return B=pu(B),B?(this.d.ten=B,this.ghi(this.d),!0):!1}nhan(B,t){if(!B||!B.ok)throw 0;this.bangs[1]=B,this.bangs[2]=t||this.bangs[2]||{ok:!0,top:[],toi:null,tong:0,dinh:0},this.loi=!1,this.khi()}get no(){let B=this.d;return B.cao>B.caoGui||(B.gioDinh||0)!==(B.gioGui||0)||(B.cao2||0)>(B.cao2Gui||0)||(B.gioDinh2||0)!==(B.gio2Gui||0)}async layChung(){let B=this.d.chung||=await cd(this.d.rieng),t=0,i=!1;if(await Promise.all(this.noi.may.map(async e=>{let s=await ou(e,this.noi.nhan);s&&(t++,i||=s.some(n=>n.pubkey===B),cu(s,this.M),this.veHai(B))})),!t)throw 0;this.d.ten&&(!i||this.no)&&this.gui()}async guiChung(B,t,i,e,s){let n=this.d,r=n.chung||=await cd(n.rieng);B.vao&&(n.vaoLan=(n.vaoLan||0)+1);let A=n.lucGui=Math.max(Math.floor(Date.now()/1e3),(n.lucGui||0)+1),a=await Au(n.rieng,this.noi.nhan,{ten:n.ten,cao:t,gio:i,...e?{cao2:e,gio2:s}:{},nga:n.leo?.nga||0,vao:n.vaoLan||0},A,r);if(!(await Promise.all(this.noi.may.map(o=>du(o,a)))).some(Boolean))throw 0;cu([a],this.M),this.veHai(r)}veHai(B){this.nhan(hu(this.M,B,this.an),hu(this.M,B,this.an,2))}async lay(){if(this.bat){if(this.noi.may){if(this.dangLay)return;this.dangLay=!0;try{await this.layChung()}catch{this.loi=!0,this.khi()}this.dangLay=!1;return}try{this.nhan(await(await fetch(this.noi+"?id="+this.d.id,{signal:AbortSignal.timeout(12e3)})).json()),this.no&&this.gui()}catch{this.loi=!0,this.khi()}}}async gui(B={}){if(!this.bat||!this.d.ten)return;if(this.dang){this.cho={...this.cho,...B};return}this.dang=!0;let t=this.d.cao,i=this.d.gioDinh||0,e=this.d.cao2||0,s=this.d.gioDinh2||0;this.tGui=performance.now();try{this.noi.may?await this.guiChung(B,t,i,e,s):this.nhan(await(await fetch(this.noi,{method:"POST",body:JSON.stringify({id:this.d.id,ten:this.d.ten,cao:t,gio:i,nga:this.d.leo?.nga||0,...B}),signal:AbortSignal.timeout(15e3),keepalive:!0})).json()),this.d.caoGui=t,this.d.gioGui=i,this.d.cao2Gui=e,this.d.gio2Gui=s,this.ghi(this.d)}catch{this.loi=!0,this.khi()}if(this.dang=!1,this.cho){let n=this.cho;this.cho=null,this.gui(n)}}leo(B,t=1){let[i,,e]=pd[t],s=this.d,n=s[i]||0;if(!this.bat||B<=n||(s[i]=Math.min(Mc[t]-1,Math.floor(B)),s[i]<=n)||(performance.now()-this.tGui>6e4&&s[i]-(s[i+"Gui"]||0)>=20&&this.gui(),s[e]))return null;let r=(this.bangs[t]?.top||[]).filter(A=>!A.toi&&!A.gio&&A.cao>n&&A.cao<=s[i]);return r.length?r[0].ten:null}luu(){this.bat&&this.no&&this.gui()}xong(B,t=1){if(!this.bat||B<90)return;let i=pd[t][2];this.d[i]=Math.min(this.d[i]||1e9,Math.round(B)),this.gui()}};var{hypot:_e,min:qi,max:Bn,abs:tn,sin:lu,random:Wi,PI:r5}=Math,mu={tho:{cao:1.4},ca:{cao:.72,them:"nho",to:.35,cao2:.8},ma:{cao:.9,them:"bop",to:.4,cao2:.6},cot:{cao:1.15,them:"lo",to:.35,cao2:1.5},vang:{cao:.95,them:"keng",to:.3,cao2:1.4}},a5=(U,B)=>U/B<1?[.35,-1.55,.62]:[-2.15*(U/B)/1.78,.55,.46];(async()=>{let U=performance.now(),B=nu(10),t=document.getElementById("c"),i=location.hash.includes("chup"),e=()=>!!(B.mo2||B.cao>=$d||B.leo?.chuong>=8||B.xongLan>0),s=ce(B.nui===2&&e()?2:1);if(s.so===2)try{await Rd()}catch{s=ce(1)}let n=Cr(s),r="tai",A="",a=!1,d=()=>su[s.so],o=await TA.tao(s,t),c=new OA(o.S),p=new PA(o.S,c),l=new td(c),I=new Bd(o.S),h=new nd(B),m=new id(t),u=new sd(document.getElementById("ui"),tB),k={c:o,cu:c,rang:p,phu:l,hat:I,tieng:h,gd:u,xongKet:Q},Z=k.vat=new pr(o.goc,s);k.man=I.man=s;let R=y=>{p.doi(y),l.doi(y)};R(B.ham),I.keu=(y,lB)=>h.phat(y,{to:.8,x:(lB-o.c.x)/14});let M=new Ad(k),x=new ld(B,ae);if(k.bx=u.bx=x,x.khi=()=>u.veBang(),x.bat&&!B.cao){B.cao=B.xongLan?2046:B.leo?.chuong>=0?Math.floor(s.chuong[B.leo.chuong].y*10):0;let y=Object.values(B.kyLuc);y.length&&(B.gioDinh=Math.round(qi(...y)))}let $=matchMedia("(pointer:coarse)").matches,q=$?[[1,4,2048,.85],[.85,4,1024,.7],[.72,4,1024,.5],[.6,2,1024,.35],[.48,0,1024,.35]]:[[1,4,2048,1],[.85,4,2048,1],[.74,2,1024,.8],[.62,0,1024,.6],[.5,0,1024,.35]],g=(()=>{try{let y=o.r.getContext(),lB=y.getExtension("WEBGL_debug_renderer_info");return lB?y.getParameter(lB.UNMASKED_RENDERER_WEBGL):""}catch{return""}})(),f=0,b=!1,J=$?1:/Mali|Adreno|PowerVR|SwiftShader|Basic Render|Intel(?!.*Arc)/i.test(g)?3:0,S=0,v=0,j=0,X=!1,W=()=>{let y=innerWidth,lB=innerHeight,gB=qi(devicePixelRatio||1,$?3:2,Math.sqrt(($?26e5:23e5)/(y*lB))),YB=q[J];o.hk.msaa!==YB[1]&&(o.hk.msaa=YB[1]),o.den.shadow.mapSize.x!==YB[2]&&o.datBong(YB[2]),o.net=YB[3],o.co(y,lB,gB*YB[0]),o.hk.net($)};W(),addEventListener("resize",W),addEventListener("orientationchange",()=>setTimeout(W,200));let z=y=>{if(X||y>250||document.hidden||(S++,S<=0)||(v+=y,S<(J?70:90)&&!($&&S>=25&&v/S>32)))return;let lB=v/S;if(S=v=0,lB<=20.5){j=0,f=lB<17.6?f+1:0,$&&J&&!b&&f>2&&(J--,f=0,W(),S=-15);return}b=!0,j||=lB,J<q.length-1?(J=qi(q.length-1,J+(lB>32?2:1)),W(),S=-15):(X=!0,lB>j*.9&&(J=1,W()))},O=new o.cam.position.constructor,H=(y,lB)=>{O.set(y/innerWidth*2-1,1-lB/innerHeight*2,.5).unproject(o.cam).sub(o.cam.position);let gB=-o.cam.position.z/O.z;return[o.cam.position.x+O.x*gB,o.cam.position.y+O.y*gB]};o.dongBo.push((y,lB,gB)=>{for(let YB=0;YB<6;YB++){let Jt=y.dau[YB],bB=ut.uDau.value[YB];Jt?bB.set(Jt.x,Jt.y,Jt.v,0):bB.z=0}gB.camX=o.c.x,gB.camY=gB.ketPhim?1e4:o.c.y,gB.cy=o.troi.u.cy.value,c.mot(y,lB,gB),l.mot(y,lB),p.mot(y,lB,gB),Z.mot(y,lB,gB,I),I.mot(y,lB,gB,o.cam,o.troi.t.chang)});let Y=Object.create(n),aB=Object.create(n.r),T=n.x,V=n.y,iB=0,dB=0,AB=0,kB=0,wB=1,cB={can:!1,ax:1,ay:.5,x:0,tha:!1},jB=0,XB=0,BB=-1,oB=-9,rB=-9,JB=0,CB=0,et=0,vB=3,ot=0,ht=0,xt=0,E=0,vt=!0,rt={},Ct=[],qB=(y,lB)=>Ct.push([y,lB]),yt=()=>{Y=Object.create(n),aB=Object.create(n.r),T=n.x,V=n.y,c.dat0(),I.rong?.()};function LB(y){M.tat(),A="";let lB=d().leo;(y||!B[lB])&&(B[lB]={chuong:-1,chua:[],nga:0,gio:0,ham:B.ham}),B.nui=s.so,s.so===2&&(B.tham2=1),ae(B);let gB=B[lB];s.ham=oe[gB.ham]?gB.ham:"nhua",n=Cr(s,gB),gB.chuong<0&&(n.x=s.dau[0],n.y=s.dau[1]),R(s.ham),yt(),u.vao(),u.lop("hud",!0),u._r=void 0,u.soRang(n.chua.length),r="choi",m.tat=!1,m.nhaHet(),n.giu=!0,BB=-1,oB=jB,gB.chuong>=0&&(o.c.x=n.x,o.c.y=n.y,u.den(1,0),qB(.06,()=>u.den(0,.6)))}function PB(){M.tat(),u.lop("dung",!1),u.lop("ket",!1),u.lop("hoi",!1),n=Cr(s),yt(),n.x=s.dau[0],n.y=s.dau[1],r="mo",m.tat=!0,o.c.x=n.x-3,o.c.y=n.y+2,A="",u.lop("chon",!1),u.mo(B,{so:s.so,leo:B[d().leo],mo2:e()}),u.hang=[],u.nhac(""),h.nhac(s.nhac[0]),u.den(0,.8),p.loai!==(B[d().leo]?.ham||B.ham)&&R(B[d().leo]?.ham||B.ham)}let N=y=>{A=y,y==="doi"&&(B.ham=B[d().leo].ham),p.loai!==B.ham&&R(B.ham),u.lop("hoi",!1),u.lop("mo",!1),u.chon(B.ham,B[d().ky],y==="doi"?"Leo tiếp":"Leo thôi"),u.camTay=m.kieu==="cam",u.lop("chon",!0)};async function C(y,lB){if(!a){if(y!==s.so){a=!0;let gB="Đang sang "+ce(y).ten;u.den(1,.25,gB),await new Promise(YB=>setTimeout(YB,330));try{y===2&&await Rd(bB=>a&&Z&&u.den(1,0,gB+" "+bB+"%")),await new Promise(bB=>setTimeout(bB,30));let YB=ce(y);M.tat(),Z=null,await o.doiNui(YB);let Jt=new pr(o.goc,YB);await o.nap(),s=k.man=I.man=YB,k.vat=Z=Jt,B.nui=y,ae(B)}catch(YB){if(console.warn(YB),a=!1,!Z)return location.reload();PB(),u.chuong("Mạng yếu, thử lại nhé");return}S=-30,a=!1}PB(),lB?.()}}function Q(){let y=s.ham,lB=d(),gB=B[lB.ky],YB=!gB[y]||n.gio<gB[y];YB&&!B[lB.leo]?.doi&&(gB[y]=n.gio),B[lB.xong]++,s.so===1&&(B.mo2=1),x.xong(n.gio,s.so),B[lB.leo]=null,ae(B),u.ket(n,s,YB)}let hB=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),nB=!1;function $B(y){let lB=document.documentElement;try{y&&!hB()?(lB.requestFullscreen||lB.webkitRequestFullscreen)?.call(lB,{navigationUI:"hide"})?.catch?.(()=>{}):!y&&hB()&&(nB=!0,(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch?.(()=>{}))}catch{}}let fB=()=>{let y=hB();document.getElementById("b-kin").classList.toggle("dang",y),!y&&!nB&&r==="choi"&&tB("dung"),nB=!1};document.fullscreenEnabled||document.webkitFullscreenEnabled?(document.addEventListener("fullscreenchange",fB),document.addEventListener("webkitfullscreenchange",fB)):document.getElementById("b-kin").remove();function tB(y){let lB=u.bangMo;if(y==="ro"){h.phat("nut",{to:.25,cao:1.5});return}if(h.mo(),h.phat("nut"),!a){if(y==="dung"&&u.bangMo)u.bang(!1);else if(y==="dung"&&A)tB("dongchon");else if(y==="bang-1"||y==="bang-2")x.xem=+y[5],u.bang(!0);else if(y==="bang")x.xem=s.so,x.lay(),u.bang(!0);else if(y==="dongbang")u.bang(!1);else if(y==="doiten")u.doiTen();else if(y==="luuten")u.layTen()&&(x.gui(),u.bang(!0));else if(y==="choi"||y==="tiep"){if(!u.layTen())return;y==="choi"&&((B.biet.hat||0)>1||s.so===2)?N("moi"):UB(!1)}else if(y==="leo"){if(A==="doi"){let gB=B[d().leo];gB.ham!==B.ham&&(gB.ham=B.ham,gB.doi=1)}UB(A!=="doi")}else if(y==="dongchon")PB();else if(y==="doirang")xB(),PB(),N("doi");else if(y==="laiket")PB(),N("moi");else if(y==="sang")C(2,()=>N("moi"));else if(y==="nui-1"||y==="nui-2"&&e())C(+y[4]);else if(y==="kin")B.kin=hB()?0:1,$B(B.kin),ae(B);else if(y==="moi")u.hoi("Bỏ lượt đang leo, leo lại từ chân núi?",[["thoi","Thôi","chinh"],["moi2","Leo lại"]]);else if(y==="moi2"){if(u.lop("hoi",!1),!u.layTen())return;N("moi")}else y==="thoi"&&u.lop("hoi",!1);y==="dung"&&lB||(y==="dung"&&r==="choi"?(r="dung",m.tat=!0,m.nhaHet(),xB(),x.luu(),u.dung(B),u.camTay=m.kieu==="cam",u.lop("dung",!0)):(y==="tiep2"||y==="dung")&&r==="dung"?(r="choi",m.tat=!1,n.giu=!0,u.lop("dung",!1)):y==="ve"?PB():y==="di"?(B.anDi=B.anDi?0:1,m.an(B.anDi),ae(B),u.dung(B)):["tieng","nhac","rung"].includes(y)?(B[y]=B[y]?0:1,h.dat(),ae(B),u.dung(B)):y.startsWith("ham-")&&(B.ham=y.slice(4),ae(B),u.chon(B.ham,B[d().ky]),p.loai!==B.ham&&(R(B.ham),h.phat("can",{cao:(mu[B.ham]?.cao||1)*1.05}),I.lapLanh(n.x+.5,n.y+.4,.6,22))))}}let UB=y=>{x.gui({vao:1}),B.kin!==0&&$B(!0),LB(y)},xB=()=>{let y=B[d().leo];y&&!n.xong&&r!=="mo"&&(Object.assign(y,{chuong:n.chuong,chua:[...n.chua],nga:n.nga,gio:n.gio}),ae(B))},_=y=>{B.biet[y]=(B.biet[y]||0)+1},eB=y=>(y-o.c.x)/14,D=y=>{B.rung&&(o.c.rung=Bn(o.c.rung,y))},RB=(y,lB)=>{if(m.kieu==="cham"&&B.rung&&navigator.vibrate)try{navigator.vibrate(lB)}catch{}},uB=(y,lB)=>y===jt?[[.16,.17,.22],2764088]:y===ni?[[.75,.9,1.05],11066608]:y===Bi?[[.95,.92,.85],15788244]:y===St?[[.4,.2,.08],4858896]:y===ji?[[.95,.4,.35],13650490]:s.so===2?lB<52?[[.95,.86,.7],14204821]:lB<106?[[.5,.38,.85],6965416]:lB<169?[[.62,.26,.14],8007704]:[[.6,.55,.56],8022632]:lB>98&&lB<152?[[.95,1,1.1],14674677]:[[.72,.56,.4],10118710];function MB(){for(let y of n.sk){let lB=uB(y.m??ZB,n.y);switch(y.k){case"phong":h.phat("phong",{to:.7}),c.nem=1;break;case"can":m.kieu==="cham"&&B.anDi===null&&++TB>=14&&(B.anDi=1,m.an(1),ae(B),st="Nút đi ẩn rồi, bật lại trong Tạm dừng",SB=4.5);{let gB=mu[s.ham];h.phat("can",{x:eB(y.x),to:.95,cao:gB?.cao||1}),gB?.them&&h.phat(gB.them,{to:gB.to,cao:gB.cao2||1})}y.m===jt&&(I.lua(y.x,y.y,y.nx,y.ny,10),D(.2)),y.vat==="bong"&&(_("bong"),h.phat("soi",{to:.6,cao:1.6})),y.vat==="rau"?h.phat("rau"):y.vat||(I.bui(y.x,y.y,y.nx,y.ny,7,.6,lB[0]),I.manh(y.x,y.y,y.nx,y.ny,5,.6,lB[1]),y.m===ni&&h.phat("bang",{to:.6})),kB=.035,rt.can1||_("can"),y.vat==="cuoi"&&(u.noi(s.loiNho,2.4),h.phat("ren",{cao:1.2}));break;case"keng":(KU[1]=(KU[1]||0)+1)<5&&(st=y.m===Bi?"Men răng trơn lắm, tìm chỗ sâu mà cắn":"Đá đen cứng quá, cắn không nổi",SB=1.8),h.phat("keng",{x:eB(y.x),to:.8}),I.lua(y.x,y.y,y.nx,y.ny),D(.18);break;case"hut":(KU[0]=(KU[0]||0)+1)<6&&(st="Xa quá, răng không tới",SB=1.6),h.phat("keng",{to:.2,cao:1.7});break;case"nay":{Z.n2?.nay(y.x,y.y,y.v),h.phat("nay",{to:.75,cao:.8+y.v/40}),I.lapLanh(y.x,y.y,.4,16,[.8,2.4,2.6]),_("nam"),y.v>16&&c.lonNhao(-(n.vx>=0?1:-1)*7),(rt.nam=(rt.nam||0)+1)===5&&u.noi("Đã bảo nhột mà!",1.8);break}case"nhay":h.phat("nhay",{to:.7}),I.bui(n.x,n.y-.5,0,-1,7,.7,[1,.96,.9]);break;case"bong":h.phat("xeo",{to:.9}),h.phat("cu",{to:1,cao:1.35}),h.phat("hoet",{to:.35,cao:1.3}),D(.6),RB(1,60),I.lua(y.x,y.y,0,1,26),c.lonNhao((n.vx>=0?-1:1)*12),_("lua"),Wi()<.4&&u.noi(Wi()<.5?"Nóng không cháu?":"Mông ai khét thế?",1.8);break;case"nha":h.phat("lo",{to:.16,cao:1.6}),n.dat<=0&&_e(n.vx,n.vy)>9&&(c.lonNhao(-(n.vx>=0?1:-1)*6.5),h.phat("vai",{to:.5}));break;case"hat":{h.phat("dau",{to:1}),h.phat("lo",{to:.55}),Wi()<.6&&h.phat("cu",{to:.55,tre:.12}),D(y.m===ji?1.05:.85),y.m===ji&&s.so===2&&_("not"),RB(1,40),kB=.075,I.bui(y.x,y.y,y.dx,y.dy,20,1.5,lB[0]),I.manh(y.x,y.y,y.dx,y.dy,14,1.2,lB[1]),c.lonNhao((y.dx>=0?-1:1)*9.5),_("hat"),rB=jB,(E<1||Wi()<.22&&u.hang.length===0)&&(u.noi(s.loiHat[E%s.loiHat.length],1.6),E++);break}case"tuot":h.phat("tuot"),I.bui(y.x,y.y,0,1,8,.7,[.8,.95,1.1]);break;case"va":y.v>6&&(h.phat("va",{to:qi(1,y.v/16),x:eB(y.x)}),I.bui(y.x,y.y,y.nx,y.ny,qi(16,y.v|0),qi(1.4,y.v/13),uB(ZB,n.y)[0]),y.v>11&&D(qi(.55,y.v/34)));break;case"dap":h.phat("dap"),h.phat("cu",{to:.8,cao:.9}),D(.8),RB(1,60),I.manh(n.x,n.y-.5,0,1,10,.8,uB(ZB,n.y)[1]),kB=.06;break;case"het":if(y.loai==="thu"){h.phat("bat"),h.phat("thu",{tre:.2}),I.lapLanh(y.x,y.y,.9,34),D(.5),kB=.09,_("nho");let gB=Z.thu.find(YB=>YB.v.id===y.id);gB&&(gB.vui=2.2),u.soRang(n.chua.length),u.chuong("Chỉ dài thêm "+Math.round(Bt.themTam*10)+" m!"),xB()}else y.loai==="rau"&&(h.phat("nho"),h.phat("dau",{to:.6,cao:1.3}));break;case"chuong":{let gB=Z.chuong[y.i];gB.v=9*(n.vx>=0?1:-1)+2,h.phat("chuong",{to:1,lech:0}),h.phat("chuong2",{to:.4,tre:.42,lech:0}),I.lapLanh(s.chuong[y.i].x,s.chuong[y.i].y+1.4,-.3,26),u.chuong(s.chuong[y.i].ten);{let YB=s.loi[y.i];YB&&qB(1.5,()=>r==="choi"&&M.t<0&&u.noi(YB,2.8))}xB(),x.luu();break}case"roi":h.phat("hoet",{to:.5,cao:.8}),u.den(1,0),qB(.13,()=>u.den(0,.45)),c.dat0(),o.c.x=n.x,o.c.y=n.y+1,T=n.x,V=n.y,xB();break}}n.sk.length=0}let FB=y=>`<kbd>${y}</kbd>`;function dt(){let y=null,lB=30,gB=null,YB=0;if(r==="choi"&&!n.xong&&jB-oB>3.4&&n.r.vat?.loai!=="thu"&&n.y<s.dungDich){let L=(s.chuong[n.chuong]?.y??-9)-11;for(let P of s.vat)if(P.loai==="thu"&&(P.id===s.thuDau||(B.biet.hat||0)>1)&&!n.chua.includes(P.id)&&P.y>L&&P.y>n.y-13&&P.y<n.y+17){let IB=_e(P.rx-n.x,P.ry-n.y);P===mB&&IB<32&&(gB=P,YB=IB),IB<lB&&(lB=IB,y=P)}}if(gB&&lB>YB*.6&&(y=gB),mB=y,!y)return u.moc(null);let Jt=innerWidth,bB=innerHeight,Vt=m.kieu==="cham",K=O.set(y.rx,y.ry+1.25,.8).project(o.cam),G=(K.x+1)/2*Jt,w=(1-K.y)/2*bB;u.moc(y,G,w,Jt,bB,!Vt||m.anDi?80:Jt<bB?250:G<240?172:80)}let mB=null,TB=0,st="",SB=0,gt=0,Tt=-9,Di=0,KU=[],Bs=null,UU=0;function kr(){if(SB>0&&r==="choi")return st;if(r!=="choi"||n.xong)return"";let y=B.biet,lB=n.r,gB=m.kieu,YB=lB.tt==="can"&&lB.cang&&n.dat<=0,Jt=gB==="cham"?"Giữ ngón tay":gB==="cam"?"Giữ "+FB("A"):FB("Giữ chuột");if(n.y>s.dungDich)return lB.tt==="can"||_e(s.dich[0]-n.x,s.dich[1]-n.y)>8.2+n.chua.length*Bt.themTam?"":Jt+" vào cục sâu đỏ trên đỉnh, đừng thả!";if((y.nho||0)<2){for(let bB of s.vat)if(bB.loai==="thu"&&!n.chua.includes(bB.id)&&_e(bB.rx-n.x,bB.ry-n.y)<7.5)return lB.vat===bB?"Giữ chặt!":Jt+" vào răng "+bB.ten.toLowerCase()+": chỉ dài thêm "+Math.round(Bt.themTam*10)+" m"}if(s.so===2){if(ts>0)return"Lửa đang dâng, leo lên cao!";if((y.phut||0)<1){for(let bB of s.phut)if(n.x>bB.x0-6&&n.x<bB.x1+6&&n.y>bB.y0-1&&n.y<bB.y0+6)return bB.kieu==="hoi"?"Chờ hơi nóng phụt, nó đẩy lên":"Vào chỗ sủi bọt, nước phụt đẩy lên"}if((y.bong||0)<1){for(let bB of s.vat)if(bB.loai==="bong"&&tn(n.x-bB.x)<8&&n.y>bB.y0-4&&n.y<bB.y1-4)return lB.tt==="can"&&lB.vat?"":"Cắn bong bóng, nó chở lên rồi vỡ"}if((y.not||0)<1){for(let bB of s.khoi)if(bB.m===ji&&_e(bB.hop[0]-n.x,bB.hop[1]-n.y)<7)return"Nốt đỏ sưng: cắn vào là văng thật xa"}if((y.nam||0)<2){for(let bB of s.nam)if(tn(n.x-bB.x)<7&&n.y>bB.y-1&&n.y<bB.y+6)return"Rơi xuống nấm, rơi mạnh thì nảy cao"}}if(m.anDi&&gB==="cham")return n.chuong<0&&(y.hat||0)<1?lB.tt==="can"?"Đừng thả, chờ núi giật mình!":Jt+" xuống đất":"";if(n.chuong<0){let bB=gB==="cham"?"Nút tròn: đi, và lái lúc đang bay":gB==="cam"?"Cần trái: đi, và lái lúc đang bay":FB("A")+" "+FB("D")+" đi, và lái lúc đang bay",Vt=jB-gt;if((y.hat||0)<1)return lB.tt==="can"?"Đừng thả, chờ núi giật mình!":Jt+" xuống đất";if((y.di||0)<1)return bB;if(s.so===1&&n.dat>0&&lB.tt!=="can"){if(n.y<6.5&&n.x<10.5&&Vt>5)return"Cắn đất, bay lên thì lái sang phải";if(n.y>6.5&&n.y<8&&Vt>5)return n.x<14.2?"Cắn bệ đất này, bay lên thì lái sang phải":"Lùi về bệ đất vàng rồi cắn xuống";if(n.x<0&&n.y>11&&Vt>3)return"Cắn đất, bay lên thì lái sang trái";if(n.y>11&&n.y<13&&Vt>6||n.y>15&&Vt>6)return"Bay sang trái, cắn mép đá bên kia"}}return jB-gt>28&&jB-gt<34&&n.dat>0?"Mũi tên chỉ hướng núi sẽ hất":s.so===1&&n.chuong<0&&n.x>4&&n.y<7.5&&n.y>3&&(y.hat||0)<3?lB.tt==="can"?"Đừng thả, chờ núi giật mình!":"Cắn xuống đất cho núi hất lên":YB&&(y.du||0)<2?gB==="cham"?"Gạt nút tròn để đu":gB==="cam"?"Gạt cần trái để đu":FB("A")+" "+FB("D")+" để đu":s.so===1&&YB&&n.y>48&&n.y<100&&(y.giu||0)<2?gB==="cham"?"Kéo nút tròn xuống: treo yên, không bị kéo lên":gB==="cam"?FB("B")+" treo yên, không bị kéo lên":FB("S")+" treo yên, không bị kéo lên":""}function en(y){jB+=y;for(let G of m.sk.splice(0))if(G==="dung")tB("dung");else if(G==="kieu")document.getElementById("ui").className=m.kieu;else if(G==="ok"&&r!=="choi")document.activeElement?.click?.();else if(G==="len"||G==="xuong"){let w=[...document.querySelectorAll(".lop.hien .nut button,.lop.hien .the")],L=w.indexOf(document.activeElement);w.length&&w[(L+(G==="len"?-1:1)+w.length)%w.length].focus()}if(r==="dung"||a)return;for(let G=Ct.length-1;G>=0;G--)(Ct[G][0]-=y)<=0&&Ct.splice(G,1)[0][1]();cB=m.doc(H,n);let lB=oe[s.ham];k.may&&(cB=k.may(n)||cB);let gB=1;if(M.t>=0&&M.t<1.25&&(gB=.3),n.xong&&M.t<0&&M.bat(),M.t<1.25)for(kB>0&&(kB-=y,gB=.04),AB+=qi(y,.1)*gB;AB>=Bt.dt;){AB-=Bt.dt,T=n.x,V=n.y,iB=n.r.x,dB=n.r.y;let G=n.nga;k.tung&&(cB=k.tung(n)||cB),r==="choi"?br(s,n,cB):(n.t+=Bt.dt,br(s,n,{can:!1,ax:1,ay:.4,x:0})),k.ghi&&k.ghi(n,cB),n.sk.length&&MB(),n.nga>G&&(T=n.x,V=n.y)}let YB=AB/Bt.dt;Y.x=T+(n.x-T)*YB,Y.y=V+(n.y-V)*YB,(n.r.tt==="bay"||n.r.tt==="ve"||n.r.tt==="can"&&n.r.vat)&&_e(n.r.x-iB,n.r.y-dB)<1.5?(aB.x=iB+(n.r.x-iB)*YB,aB.y=dB+(n.r.y-dB)*YB):(aB.x=n.r.x,aB.y=n.r.y),Y.r=aB;let bB={huongHat:Kr,caoPx:o.h*o.tl,net:o.net},Vt=_e(cB.ax,cB.ay)||1;bB.nhin=[cB.ax/Vt,cB.ay/Vt];let K=qi(1,Vt/6);if(bB.nhinMay=[bB.nhin[0]*K,bB.nhin[1]*K],r==="choi"&&!n.xong&&n.r.tt==="nghi"){let G=Sr(s,n,lB,cB.ax,cB.ay,cB.cham?Bt.hoTroCham:Bt.hoTro);if(G){if(G.duoc&&!G.vat){let w=s.dh.phap(G.x,G.y);G.huong=Kr(w[0],w[1])}bB.ngam=G}m.kieu==="cham"&&!m.ngon&&(bB.ngam=null)}if(r==="mo"){let G=o.w/o.h<1,w=x.coTen;if(bB.toi=G?[n.x+.4,n.y+(w?7.4:4.2)]:[n.x-6.4,n.y+(w?1.6:2.6)],bB.xa=G?1:.86,bB.nhin=[.75,.75],bB.lac=.1+lu(jB*.12)*.12,bB.an=!1,A){let[L,P,IB]=a5(o.w,o.h);bB.toi=[n.x+L,n.y+P],bB.xa=IB,bB.lac=.22+lu(jB*.5)*.1,bB.cao=.5,bB.nhanh=1.6,bB.moGan=.5,bB.nhin=[.8,.1]}}if(Z.n2&&(Z.n2.ho=o.nui.ho),s.so===2&&r==="choi"&&!n.xong&&(n.y>171&&n.y<182&&n.dat>0&&Bs!==n&&(Bs=n,UU=3.4,u.noi("Răng khôn to thế đấy cháu.",2.6)),(cB.can||cB.x)&&UU<1.8&&(UU=qi(UU,.25)),UU>0&&(UU-=y,bB.toi=[1,200],bB.nhanh=1.7,bB.xa=o.w/o.h<1?2:3.1,bB.moGan=.5)),n.r.tt==="can"&&n.r.vat&&n.r.vat.loai!=="rau"&&n.r.vat.loai!=="chim"&&n.r.vat.loai!=="bong"&&(bB.rung=qi(1,n.r.gio/n.r.han)),n.r.vat?.loai==="cuoi"&&(bB.xa=.85-.2*qi(1,n.r.gio/5),D(.2+.5*n.r.gio/5)),n.y>s.dich[1]-28.7&&!n.xong&&!bB.xa&&(bB.xa=1.12),n.r.tt==="can"&&!n.r.vat&&n.r.m!==ni&&(bB.xa=(bB.xa||1)-.05*qi(1,n.r.gio/n.r.han)),M.t>=0&&M.mot(y,Y,bB),Xe(y,cB),k.mu||o.mot(Y,y,bB),u.mot(y),r==="choi"){let G=Math.max(...s.chang.map((w,L)=>n.y>=w.y-1.5?L:0));if(G>BB?(n.dat>0||BB<0)&&(BB=G,M.t<0&&(oB=jB,u.chang("Chặng "+(G+1),s.chang[G].ten),h.nhac(s.nhac[G+1]))):G<BB-1&&(BB=G),u.soCao(n.y*10),!n.xong&&(n.dat>0||n.r.tt==="can")){let w=x.leo(n.y*10,s.so);if(w&&u.chuong("Vượt "+w+"!"),s.so===1&&!B.mo2&&n.y*10>=$d){let L=e();B.mo2=1,ae(B),(!L||!B.tham2)&&(u.chuong("Mở "+ce(2).ten+"!"),h.phat("chuong2",{to:.7}))}}if(n.chay>0&&Wi()<.8){let w=n.chay>.9;I.mot1(n.x+(Wi()-.5)*.3,n.y-.25,-.1,Wi()-.5,.6+Wi(),0,.9,w?.4:.7,w&&Wi()<.5?[4,1.3,.2]:[.1,.09,.1],w?.9:.45,{kieu:w&&Wi()<.5?2:0,no:.9,can:1})}n.gioY>20&&(Un+=y)>.35&&(Un=-1e9,_("phut")),XB+=y,XB>8&&(XB=0,xB()),n.r.tt==="can"&&n.r.cang&&n.dat<=0&&cB.x&&(ht+=y,ht>.9&&(ht=-1,_("du"))),n.r.tt==="can"&&cB.tha&&n.dat<=0&&(xt+=y,xt>.8&&(xt=-2,_("giu"))),(n.y>Tt+.6||n.y<Tt-14)&&(Tt=n.y,gt=jB),SB-=y,cB.x&&(B.biet.hat||0)>0&&(Di+=y,Di>.7&&(Di=-1e9,_("di"))),m.can2&&tn(m.can2.x)>.3&&(TB=-1e9),u.nhac(kr()),n.y<5&&(rt.mat=0),Z.daMo&&!rt.mat&&!n.xong&&n.r.vat?.loai!=="cuoi"&&(rt.mat=1,D(.5),h.phat("ren",{cao:.7,to:1.2}),u.noi(s.loiMat,2.8))}else u.nhac("");dt()}function Xe(y,lB){if(!h.c&&!h.so)return;let gB=n.r,YB=_e(n.vx,n.vy),Jt=n.y,bB=s.nhip(n.t),Vt=s.so===1?Bn(0,1-tn(Jt-126)/26):0,K=Vt*tn(bB);if(h.nen(qi(.75,.05+(n.dat>0?0:YB/30)+Jt/1500+K*.55),M.t>1?0:Bn(0,.42-Jt/220),.75+YB/45+K*.35,r==="dung"?1:0),Vt>.02&&M.t<0&&(bB>.04&&et<=.04&&h.phat("ngay",{to:Vt*1.1,lech:.02}),bB<-.03&&et>=-.03&&h.phat("tho",{to:Vt*.7})),et=bB,gB.tt==="can"&&gB.v>.5&&!lB.tha&&_e(n.vx,n.vy)>1.2&&(JB+=gB.v*y,JB>.46&&(JB=0,h.phat("cot",{to:.16,cao:1+qi(.5,gB.gio*.3)}))),gB.tt==="can"){let G=gB.gio/gB.han;G>.4&&(!gB.vat||gB.vat.loai==="thu"||gB.vat.loai==="cuoi")&&gB.m!==ni&&(ot-=y,ot<=0&&(ot=.11-G*.06,h.phat("cot",{to:.2+G*.3,cao:1.7+G*.6}))),gB.vat?.loai==="cuoi"&&Wi()<y*2.4&&h.phat("tiu",{to:.8,cao:.6+G*.6})}if(n.dat>0){let G=Math.floor(c.buocChan/r5);G!==CB&&(CB=G,tn(n.vx)>.5&&h.phat(s.so===2?Jt>104?"men":"co":Jt>150?"men":Jt>98?"tuyet":"co",{to:.5}))}n.luon&&r==="choi"?(sU-=y,sU<=0&&(sU=.34,h.phat("luon",{to:.35}))):sU=0,s.so===2&&M.t<0&&xr(y),r==="mo"&&(vB-=y,vB<=0&&(vB=9+Wi()*5,h.phat("ren",{to:.8}),D(.3),innerWidth>innerHeight&&!A&&u.noi(vt?s.loiCho[0]:s.loiCho[Wi()*s.loiCho.length|0],2.6),vt=!1))}let sU=0,Un=0,ts=0,Ae={};function xr(y){ts-=y,s.phut.forEach((lB,gB)=>{let YB=(lB.x0+lB.x1)/2,Jt=Bn(0,1-_e((n.x-YB)*.7,Bn(0,lB.y0-n.y,n.y-lB.y1))/13),bB=lB.suc(n.t)>0,Vt=lB.sap(n.t)>0;Jt>0&&(bB&&!Ae[gB]&&h.phat("phut",{to:Jt*.85,x:eB(YB),cao:lB.kieu==="hoi"?.8:1}),Vt&&!Ae["s"+gB]&&h.phat("soi",{to:Jt*.6,x:eB(YB)})),Ae[gB]=bB,Ae["s"+gB]=Vt});for(let lB of s.lua){let gB=lB.dang(n.t+.7)>0;gB&&!Ae.lua&&n.y>lB.y0-6&&n.y<lB.y0+24&&(h.phat("o",{to:1}),D(.55),(B.biet.lua||0)<2&&n.y<lB.y0+9&&(ts=2.6,_("lua")),Wi()<.35&&u.noi("Ợ...",1.3)),Ae.lua=gB}}document.getElementById("ui").className=m.kieu,addEventListener("pointerdown",()=>{h.mo(),h.nhac(h.muon||s.nhac[0])},!0),addEventListener("keydown",()=>h.mo(),!0),addEventListener("beforeunload",xB),document.addEventListener("visibilitychange",()=>{document.hidden&&r==="choi"&&!n.xong&&!i&&tB("dung")}),m.an(B.anDi),await o.nap(),PB();let is=0,nU=y=>{if(requestAnimationFrame(nU),k.tay)return;let lB=is?y-is:16.7;is=y,en(qi(.1,lB/1e3)),r!=="dung"&&z(lB)};requestAnimationFrame(nU),Object.defineProperties(k,Object.getOwnPropertyDescriptors({d:B,sangNui:C,get s(){return n},get tt(){return r},vao:()=>cB,get muc(){return J},set muc(y){J=y,X=!0,W()},khoa(){X=!0},khung:en,lam:tB,nhap:m,ket:M,S:Bt,buoc:br,ngam:Sr,dat(y,lB,gB={}){Object.assign(n,{x:y,y:lB,vx:0,vy:0},gB),n.r.tt="nghi",n.r.moc=[],T=y,V=lB,c.dat0(),o.c.x=y,o.c.y=lB;for(let YB=s.chuong.length-1;YB>=0;YB--)if(s.chuong[YB].y<=lB){n.chuong=Bn(n.chuong,YB);break}},t:performance.now()-U})),window.__g=k})();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
