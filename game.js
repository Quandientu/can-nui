(()=>{var tt={dt:.008333333333333333,g:21,bk:.5,tam:8.2,themTam:.6,bay:52,ve:60,thu:7.2,thuNhanh:26,Lmin:.8,di:4.4,diGia:34,du:9.5,trenKhong:7.5,vmax:25,dau:1.6,hat:15.2,hatDo:20,bang:.85,chun:62,chunCan:1.6,rau:3.2,nam:13.5,namMax:21,bong:19,nguDau:17,roiXa:12,hoTro:.16,hoTroCham:.3},ZB=0,jt=1,ni=2,Bi=3,Xi=4,Kt=5,an=6,zc=[!0,!1,!0,!1,!0,!0,!0],de={nhua:{ten:"Răng nhựa",ta:"Hàm cũ của cụ, cái gì cũng vừa phải"},tho:{ten:"Răng thỏ",ta:"Thả ra là bật nhảy. Chỉ hơi ngắn",nhay:9.5,tam:.88},ca:{ten:"Răng cá mập",ta:"Cắn được cả đá đen, kéo vèo vèo. Chỉ hơi ngắn",den:!0,keo:1.75,tam:.88},ma:{ten:"Răng ma cà rồng",ta:"Rơi thì lượn như dơi. Núi hất yếu hơn",luon:.36,hat:.96},cot:{ten:"Răng cót",ta:"Chỉ co giãn như dây chun, nảy tưng tưng",chun:!0,keo:.8},vang:{ten:"Răng vàng",ta:"Núi hất như pháo. Cụ nặng, đu chậm",hat:1.28,du:.6,g:1.12}};var qr=(e,B)=>{let t=e*374761393+B*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295};function _c(e,B){let t=Math.floor(e),i=Math.floor(B),U=e-t,s=B-i;return U=U*U*(3-2*U),s=s*s*(3-2*s),(qr(t,i)*(1-U)+qr(t+1,i)*U)*(1-s)+(qr(t,i+1)*(1-U)+qr(t+1,i+1)*U)*s}function _u(e,B,t){let i=1e9,U=!1;for(let s=0,n=e.length,r=n-1;s<n;r=s++){let A=e[s][0],a=e[s][1],d=e[r][0]-A,o=e[r][1]-a,c=B-A,p=t-a,l=(c*d+p*o)/(d*d+o*o);l=l<0?0:l>1?1:l;let x=c-d*l,h=p-o*l,m=x*x+h*h;m<i&&(i=m),a>t!=e[r][1]>t&&B<(e[r][0]-A)*(t-a)/(e[r][1]-a)+A&&(U=!U)}return i=Math.sqrt(i),U?-i:i}var fr=class{constructor(B){this.khoi=B,this.o=new Map,B.forEach((t,i)=>{let U=1e9,s=1e9,n=-1e9,r=-1e9;for(let[a,d]of t.p)U=Math.min(U,a),s=Math.min(s,d),n=Math.max(n,a),r=Math.max(r,d);t.hop=[U,s,n,r];let A=5+t.r;for(let a=Math.floor((s-A)/4);a<=Math.floor((r+A)/4);a++)for(let d=Math.floor((U-A)/4);d<=Math.floor((n+A)/4);d++){let o=d+a*4096;this.o.has(o)||this.o.set(o,[]),this.o.get(o).push(t)}}),this.m=0,this.k=null}d(B,t){let i=this.o.get(Math.floor(B/4)+Math.floor(t/4)*4096),U=5;if(!i)return U;let s=null;for(let n of i){let r=_u(n.p,B,t)-n.r;r<U&&(U=r,s=n)}if(!s)return U;if(this.m=s.m,this.k=s,U<1.2&&U>-1.2){let n=s.go??.22;U+=((_c(B*.55+31,t*.55+7)-.5)*1.5+(_c(B*1.7,t*1.7+50)-.5)*.6)*n}return U}phap(B,t){let U=this.d(B+.06,t)-this.d(B-.06,t),s=this.d(B,t+.06)-this.d(B,t-.06),n=Math.hypot(U,s)||1;return[U/n,s/n]}tia(B,t,i,U,s,n=0){let r=n;for(let A=0;A<160&&r<s;A++){let a=B+i*r,d=t+U*r,o=this.d(a,d);if(o<.02)return{x:a,y:d,t:r,m:this.m};r+=Math.max(o*.75,.025)}return null}};var{sin:Cr,cos:Xc,max:Fc,PI:$d,sqrt:Xu,abs:yu,floor:Fu}=Math,Sr=(e,B,t,i,U,s,n)=>{let r=U-e,A=s-B,a=r*t+A*i,d=r*r+A*A-a*a;return a<0||d>n*n?null:Fc(0,a-Xu(n*n-d))},yc={de:[.27,1.14],khi:[.15,.9],trau:[.24,.98],coc:[.25,1],"cu-meo":[.26,.99],tuyet:[.07,1.14],heo:[.31,1.07],"ha-ma":[.27,1.06],chui:[.28,1.1],nhim:[.23,1],"ky-nhong":[.2,1.1],rong:[.2,1]},Ou={de:"Dê",khi:"Khỉ",trau:"Trâu",coc:"Cóc","cu-meo":"Cú",tuyet:"Người tuyết",heo:"Heo","ha-ma":"Hà mã",chui:"Chuột chũi",nhim:"Nhím","ky-nhong":"Kỳ nhông",rong:"Rồng con"};function br(){let e=[],B=[],t=[],i=[],U=(h,m,u=.35,Z={})=>{e.push({m:h,p:m,r:u,...Z})},s=(h,m,u,Z,I=1.6,M=0,R)=>{let k=u-m,$=.35,q=m+$,g=u-$,f=Z-$;M<0?U(h,[[q-2,f],[g,f],[g-.2,f-I*.35],[g-k*.35,f-I*.8],[q-2,f-I*1.7]],$,R):M>0?U(h,[[g+2,f],[q,f],[q+.2,f-I*.35],[q+k*.35,f-I*.8],[g+2,f-I*1.7]],$,R):U(h,[[q,f],[g,f],[g-.15,f-I*.4],[g-k*.25,f-I],[q+k*.3,f-I*1.05],[q+.1,f-I*.45]],$,R)},n=(h,m,u,Z,I,M=.35,R)=>U(h,[[m+M,u+M],[Z-M,u+M],[Z-M,I-M],[m+M,I-M]],M,R),r=(h,m,u=.55)=>U(Xi,[[h-u*.7,m-u*.5],[h+u*.7,m-u*.5],[h+u*.5,m+u*.2],[h-u*.5,m+u*.2]],.42,{go:0}),A=(h,m,u,Z=0)=>t.push({x:h,y:m,ten:u,tren:Z}),a={go:.16};return{K:e,V:B,C:t,G:i,k:U,go:s,hop:n,not:r,chuong:A,D12:a,vach:h=>U(jt,h,.4,a),thu:(h,m,u,Z,I=1)=>B.push({loai:"thu",id:h,con:m,ten:Ou[m],x:u,y:Z,huong:I,rx:u+I*yc[m][0],ry:Z+yc[m][1],an:M=>M.chua.includes(h),cham(M,R,k,$,q){return Sr(R,k,$,q,this.rx,this.ry,.6)},vitri(){return[this.rx,this.ry]},han:()=>1.5,khongThu:!0,het(M){return M.chua.push(h),[I*9,10]}}),rau:(h,m,u)=>{let Z=B.length;B.push({loai:"rau",id:Z,x:h,y:m,h:u,chun:!0,an:I=>(I.dut?.[Z]||-9)>I.t-5,cham(I,M,R,k,$){if(yu(k)<.02)return null;let q=(h-M)/k;if(q<.3)return null;let g=R+$*q;return g<m-.4&&g>m-u-.25?q:null},vitri(I,M){return[h,M.yc]},can(I,M){M.yc=M.y},han:()=>3.2,het(I){return I.dut={...I.dut||{},[Z]:I.t},null}})},chim:(h,m,u,Z,I,M=0)=>B.push({loai:"chim",id:B.length,x0:h,y0:m,x1:u,y1:Z,chu:I,pha:M,o(R){let k=(R/I+M)*2*$d,$=(1-Xc(k))/2;return[h+(u-h)*$,m+(Z-m)*$+Cr(k*3)*.25,(u-h)*Cr(k)/2*2*$d/I,(Z-m)*Cr(k)/2*2*$d/I]},cham(R,k,$,q,g){let f=this.o(R.t);return Sr(k,$,q,g,f[0],f[1],.75)},vitri(R){return this.o(R.t)},han:()=>I*.62,het(){return null}}),bong:(h,m,u,Z=3.4,I=0)=>{let M=B.length,R=3.6,k=(u-m)/R;B.push({loai:"bong",id:M,x:h,y0:m,y1:u,chu:Z,pha:I,song:k,bk:.85,qua($,q){let g=$-(q+I)*Z;return g<0||g>k?null:g},o($,q){return[h+Cr(q*1.7+M)*.35,m+q*R,Xc(q*1.7+M)*.6,R]},moi($){let q=[],g=Fu($.t/Z-I);for(let f=g;f>=0&&f>g-8;f--){let K=this.qua($.t,f);if(K===null)break;$.vo?.[M]!==f&&q.push([f,K])}return q},cham($,q,g,f,K){let N=null;this._n=-1;for(let[b,O]of this.moi($)){let G=this.o($.t,O),j=Sr(q,g,f,K,G[0],G[1],.95);j!==null&&(N===null||j<N)&&(N=j,this._n=b)}return N},can($,q){let g=9,f=0;for(let[N,b]of this.moi($)){let O=this.o($.t,b),G=Math.hypot(O[0]-q.x,O[1]-q.y);G<g&&(g=G,f=N)}q.nb=f;let K=this.qua($.t,f)??0;q.han=Math.min(2.6,k-K)},vitri($,q){let g=this.qua($.t,q.nb);return this.o($.t,g??k)},han:()=>2.6,het($,q){return $.vo={...$.vo||{},[M]:q.nb},[$.vx*.7,Fc($.vy,0)*.4+11]},nha($,q){$.vo={...$.vo||{},[M]:q.nb}}})},cuoi:(h,m,u=.7)=>B.push({loai:"cuoi",id:"cuoi",x:h,y:m,an:Z=>Z.xong,cham(Z,I,M,R,k){return Sr(I,M,R,k,h,m,u)},vitri(){return[h,m]},khongThu:!0,han:()=>5,het(Z){return Z.xong=!0,[0,12]}}),DA:ZB}}var{sin:Oc,PI:Wc}=Math,{K:Wu,V:vu,C:Hu,G:Hc,k:ri,go:gt,hop:yi,not:An,chuong:Me,D12:dn,vach:ti,thu:ns,rau:oU,chim:Ec,cuoi:Eu}=br();ri(ZB,[[-60,-40],[3,-40],[3,-.4],[-9,-.4],[-14,.4],[-19,2.6],[-26,4],[-60,7]],.4);yi(ZB,2.6,-40,11,3.1,.4);yi(jt,10.5,-40,40,6.5,.4,dn);yi(ZB,11,5.4,13.9,6.9,.4);ti([[23,6],[60,6],[60,30],[21.6,30],[22.6,20],[24,14]]);gt(ZB,14.8,19.6,11.4,1.5,0);gt(ZB,1.2,8.8,15.6,1.9,0);ti([[-60,9.4],[-17,8.2],[-12.4,9.4],[-11.2,12],[-11.6,14],[-60,14]]);ti([[-60,5],[-26,4],[-25,10],[-60,10]]);yi(ZB,-34,13.4,-9.8,15.8,.4);Me(-13,15.8,"Mắt cá");gt(ZB,-8.8,-4,12.1,1.4,0);gt(ZB,-7,-3,20,1.5,0);yi(jt,1.4,21.8,8,23.8,.4,dn);gt(ZB,12.5,18,21.2,1.7,0);gt(ZB,9.6,13.8,32.8,1.7,0);ti([[-60,15],[-15,15],[-13,20],[-14.5,25],[-12,31],[-60,31]]);gt(ZB,-4.6,3.4,32,2,0);Me(-.6,32,"Đầu gối");ti([[-60,30],[-12.6,30],[-11,40],[-60,41]]);ti([[27.4,34],[60,34],[60,45],[16.8,45],[16.4,42.6],[19.4,39.4],[26.6,39]]);yi(ZB,19.6,29,60,34.4,.4);yi(ZB,15.4,44.4,60,46.2,.4);gt(ZB,7.2,10.6,37,1.3,0);gt(ZB,-6.6,-2.4,43,1.5,0);gt(ZB,4,7.6,49.6,1.3,0);Me(20,46.2,"Thắt lưng");ti([[-60,40],[-14,40],[-12,46],[-13,53],[-60,53]]);yi(jt,-2.6,55,9.8,57,.45,dn);ri(ZB,[[-60,52],[-13.4,52],[-8.8,54.4],[-9.6,57],[-60,57.6]],.4);ti([[24,46],[60,46],[60,63],[21.6,63],[20.4,58],[22.8,52]]);gt(ZB,-8.6,-5,50.2,1.3,0);An(-10.6,58);gt(ZB,-7.4,-4.4,61,1.2,0);gt(ZB,-5,1.6,65.4,1.8,0);Me(-1.8,65.4,"Cằm");yi(jt,3.6,72.6,24,74.8,.45,dn);ti([[21.8,62],[60,62],[60,84],[21,84],[20.2,78]]);gt(ZB,14.4,19,65,1.4,0);gt(ZB,-2.4,1.4,79,1.4,0);An(17.2,75.2);ti([[-60,58],[-22,58],[-21,62.4],[-15,63.6],[-13.4,68],[-14.6,76],[-60,77]]);gt(ZB,-9.6,-5.2,73.4,1.5,0);gt(ZB,9,15,86,1.8,0);Me(12.4,86,"Môi dưới");yi(jt,-5.8,91.4,5.6,93.6,.45,dn);ti([[20.4,84],[60,84],[60,98.6],[20,98.6],[18,94.6],[21,89]]);gt(ZB,-14.4,-9.4,90.2,1.6,0);ti([[-60,77],[-16,77],[-15.4,88],[-16.4,100],[-60,100]]);gt(ZB,-11.2,-6.2,97.3,1.3,0);gt(ZB,-2,2.2,84.4,1.3,0);gt(ZB,-4.4,4.8,102.2,2,0);Me(.4,102.2,"Ria mép");gt(ni,9.4,14,107,1.5,0);ti([[27.6,98],[60,98],[60,112],[19,112],[18.4,109],[20,106.6],[26.8,106.2]]);yi(ni,17.8,98.4,60,101.4,.4);gt(ZB,6.8,11.2,117.4,1.6,0);gt(ZB,1.4,5,109.4,1.3,0);ti([[-60,100],[-17.6,100],[-16,108],[-17,113],[-60,113]]);gt(ni,-6.4,-1.4,113.4,1.5,0);yi(ZB,-40,112.4,-13.4,115.2,.45);Me(-16.6,115.2,"Khoé môi");ti([[-10.8,119],[-7.6,118],[-6.8,125],[-7.4,133],[-10.6,133.6],[-11.8,126]]);ti([[-.6,121.4],[3.2,122.4],[4.2,127],[3,133.6],[-.8,133],[-1.6,126]]);gt(ZB,-.6,3.4,135.2,1.5,0);gt(ZB,6.6,11.4,136.4,1.6,0);ti([[20.6,112],[60,112],[60,136],[19.4,136],[18.6,130],[21.6,121]]);yi(ZB,17.2,135.4,60,137.6,.45);Me(20,137.6,"Hơi ngáy");ti([[-60,115],[-20,115],[-18,127],[-19.4,139],[-60,139]]);yi(ZB,-40,138.4,-17.4,140.4,.45);gt(ni,6.4,10.6,143.6,1.4,0);gt(ni,-7.6,-3.2,148.6,1.4,0);ti([[-60,140],[-24,140],[-23,145],[-18.4,146.4],[-17,149],[-18,152],[-60,152]]);gt(ZB,-20,-11.4,153.6,1.9,-1);An(-6,156,.6);An(-.6,157.4,.6);An(6.4,157.2,.6);ri(ZB,[[-6.8,152.4],[10,152.2],[11.8,154.2],[9.4,154.9],[6.4,154.3],[3,155],[-.4,154.4],[-3.8,154.9],[-7.4,153.9]],1.1,{loi:1,go:.1});ri(Bi,[[-3.4,157],[8.6,157],[10.6,165],[11.4,173],[11,178.4],[6.8,178.6],[6.2,173.6],[-.6,172.4],[-1.6,176],[-5,176.6],[-6.4,171],[-5.8,163]],.6,{go:.06,rang:1});ri(Kt,[[-6.6,164],[-5.4,163.6],[-5.2,165.8],[-6.4,166]],.45,{go:.3});ri(Kt,[[-6.6,174.6],[-5.6,174.4],[-5.2,176.2],[-6,176.4]],.45,{go:.3});gt(ZB,-22.6,-18.2,160.3,1.5,0);Me(-20.4,160.3,"Kẽ răng",1);gt(ZB,-16.4,-11.6,164.4,1.5,0);gt(ZB,-15.8,-11.2,175.4,1.5,0);Me(-13.4,175.4,"Nướu");ri(Kt,[[-.4,172.6],[6,173.8],[5.4,174.8],[2.6,174.2],[0,173.8]],.4,{go:.3});ri(Bi,[[-4.6,182.6],[-1.8,182.8],[-1.4,188],[-2.6,193],[-5.8,192],[-6.4,186]],.6,{go:.06,rang:1});ri(Bi,[[7.4,184.4],[11.2,184.2],[12,190],[10.6,195.6],[7.6,196.4],[6.6,190]],.6,{go:.06,rang:1});ri(Kt,[[-1.6,185.4],[-.9,185.4],[-.9,187.4],[-1.6,187.6]],.4,{go:.3});ri(Kt,[[6.4,189.6],[7,189.4],[7,192],[6.4,192]],.4,{go:.3});ri(Kt,[[-3.6,193],[-2.4,193],[-2.4,193.6],[-3.4,193.6]],.4,{go:.3});ri(Bi,[[.2,201.6],[4.6,201.6],[5.2,203.4],[2.4,204],[-.4,203.4]],.6,{go:.06,rang:1});ri(Kt,[[-1.1,202.3],[-.2,202.1],[.5,203.6],[-.4,203.6]],.45,{go:.3});ri(Kt,[[4.8,202.7],[5.4,202.9],[5.1,203.6],[4.4,203.6]],.45,{go:.3});ri(Kt,[[-6.7,187.6],[-6.1,187.4],[-6,189.6],[-6.5,189.6]],.4,{go:.3});ri(Kt,[[1.4,200.9],[3.4,200.9],[3.2,201.4],[1.6,201.4]],.4,{go:.3});gt(ZB,-13.4,-9.8,183,1.4,0);gt(Kt,-7.2,-4,198.8,1.3,0,{go:.3});ri(Kt,[[8,195.9],[10.2,195.5],[10,196.5],[8.4,196.8]],.4,{go:.3});var Tu=[{m:Bi,r:1.2,go:.2,p:[[-4.6,156],[9.6,156],[11.6,166],[12.6,180],[11.4,192],[8.4,200],[4.4,204.4],[0,204.2],[-3.6,199],[-6.2,190],[-6.8,176],[-6,165]]},{m:Kt,r:.8,go:1.6,p:[[-1.2,175.4],[6.6,176],[7.2,184],[6.4,192],[4.6,197.4],[.6,197.4],[-1.6,190],[-1.6,182]]}];ns("de","de",-6.7,0,1);ns("khi","khi",25.4,34.4,-1);ns("trau","trau",-18.4,57.6,1);ns("coc","coc",25,101.6,-1);ns("cu","cu-meo",-21,140.5,1);ns("tuyet","tuyet",25,137.6,-1);oU(7.8,55,4.8);oU(3.6,55,5.6);oU(-.8,55,5);oU(8.2,72.6,6.4);oU(12.4,72.6,5);oU(-4,91.4,5.2);oU(.4,91.4,6.4);oU(4.2,91.4,6);Ec(14,141.4,-4,151,9,.1);Ec(-10.8,182,-9.4,191,7,.4);var vc=6.4,Tc=e=>{let B=e%vc/vc;return B<.5?Oc(B/.5*Wc):B<.62?0:-.45*Oc((B-.62)/.38*Wc)};Hc.push({x0:-6.8,x1:-.9,y0:113.6,y1:137,luc(e){return e.x<this.x0||e.x>this.x1||e.y<this.y0||e.y>this.y1?null:[0,Tc(e.t)*44]}});Eu(2.4,204.7);var Vu=[[[6,3.6],[12.4,7.4],[17,11.9],[5,16.1],[-13,16.4]],[[-5,20.5],[-.6,32.5]],[[9,37.5],[17.5,46.7]],[[5.8,50.1],[-6.8,50.7],[-9.6,58],[-5.9,61.5],[-1.8,65.9]],[[-7.4,73.9],[-.5,79.5],[8,75.3],[16,75.8],[12.4,86.5]],[[4.2,88],[0,84.9],[-4,88.6],[-12,90.7],[-8.7,97.8],[.4,102.7]],[[3.2,109.9],[-4,113.9],[-15,115.7]],[[-4,113.9],[1.4,135.7],[9,136.9],[18.6,138.1]],[[8.5,144.1],[-5.4,149.1],[-13,154.1]],[[-20.4,160.7]],[[-14,164.9],[-13.4,175.9]],[[-11.6,183.5],[-3.4,193.9],[-5.6,199.3],[2.4,204.7]]],Lu=[{y:-99,ten:"Chân núi"},{y:48,ten:"Râu"},{y:104,ten:"Miệng ngáy"},{y:155,ten:"Chiếc răng"}],Vc={so:1,ten:"Núi Đau Răng",dinh:2047,khoi:Wu,vat:vu,chuong:Hu,gio:Hc,dau:[-2.5,1],day:-20,lung:Tu,moc:Vu,chang:Lu,nhip:Tc,dich:[2.4,204.7],dungDich:199,moMat:158,thuDau:"de",nhac:[1,1,2,3,4],xongChu:"Hết đau rồi",loi:["Có con gì cắn mắt cá tôi.","Bác sĩ à? Răng tôi ở trên cơ.","Leo nhẹ thôi, thắt lưng yếu lắm.","Đừng giật râu. Đau.","Má tôi sưng to không?","Trăm năm chưa đánh răng.","Khò... khò...","Khò... ư... đau...","Ơ, dậy rồi. Tới nơi rồi à?","Nhẹ tay nhé. Tôi sợ lắm."],loiHat:["Á! Ai cắn đấy?","Đau!","Lại nữa à!","Ui da!","Buồn. Buồn. Á!","Răng ai sắc thế!"],loiMat:"Ơ. Bác sĩ bé thế này á?",loiCho:["Ư... ư... đau quá...","Ư ư...","Ai cứu với...","Nhức quá..."],loiNho:"Khoan khoan khoan..."};var{sin:Kr,PI:gd,max:Qc}=Math,{K:Pu,V:wu,C:Qu,G:Yc,k:pi,go:Gt,hop:Fi,not:Md,chuong:qe,D12:Oe,vach:Hi,thu:rs,chim:Yu,bong:qd,cuoi:Du}=br(),Dc=[],as=(e,B,t=1.7,i=0)=>{Dc.push({x:e,y:B,r:t,mau:i}),pi(an,[[e-t*.72,B-.95],[e+t*.72,B-.95],[e+t*.5,B-.62],[e,B-.5],[e-t*.5,B-.62]],.5,{go:0,rieng:1})},Bh=[],fd=(e,B,t,i,U=4.2,s=1.9,n=46,r=0,A="nuoc")=>{let a={x0:e,x1:B,y0:t,y1:i,chu:U,lau:s,pha:r,kieu:A,suc(d){let o=(d/U+r)%1*U;return o<s?Kr(o/s*gd)**.6:0},sap(d){let o=(d/U+r)%1*U;return o>U-.8?1-(U-o)/.8:0},luc(d){if(d.x<e||d.x>B||d.y<t||d.y>i)return null;let o=this.suc(d.t);return o?[0,o*n]:null}};Bh.push(a),Yc.push(a)};pi(ZB,[[-60,-40],[13.6,-40],[13.6,-.4],[9,-.4],[8.4,-1.4],[4.8,-1.4],[4.2,-.4],[-11,-.4],[-15,.8],[-60,2.4]],.4);fd(4.6,8.6,-1.6,12.6,4.2,1.9,46);Hi([[15.4,-40],[60,-40],[60,30],[17,30],[15.8,18],[16.6,8]]);Gt(ZB,9.6,16.4,10.4,1.6,1);Fi(jt,-14,6.2,-5.4,8.2,.4,Oe);Gt(ZB,-1.6,3.4,14.6,1.7,0);Hi([[-60,1],[-18.6,1],[-16.4,9],[-17.4,16.5],[-60,16.5]]);Fi(ZB,-40,15.6,-8.4,18.2,.4);qe(-12,18.2,"Gót chân");qd(-4.6,17.4,33.5,3.3,0);qd(2.4,19.5,37,3.6,.5);Hi([[-60,18],[-18.4,18],[-16.8,26],[-18.8,36],[-17,46],[-17.6,53],[-60,53]]);Gt(ZB,6.8,11.8,26.6,1.6,0);Fi(jt,-12.6,27.8,-7.2,29.6,.4,Oe);Hi([[18,28],[60,28],[60,52],[17.2,52],[18.8,42]]);Gt(ZB,8.8,19,36.4,1.9,1);qe(13.4,36.4,"Bụng nước");Gt(ZB,-.4,5.6,38.4,1.7,0);fd(.4,4.6,38,52.5,4,1.8,46,.4);Fi(jt,7.4,46.4,14,48.4,.4,Oe);Gt(ZB,-11.6,-7,44.6,1.4,0);Fi(ZB,-40,52.2,-6.4,54.4,.45);qe(-10.4,54.4,"Cửa hang");Hi([[-60,54],[-17.6,54],[-16,62],[-17.8,72],[-60,72]]);as(-1.4,54,1.8,0);as(5,57.6,1.7,1);as(11.2,61,1.7,0);Hi([[20.4,50],[60,50],[60,81],[21.2,81],[19.6,70],[21.4,60]]);Fi(jt,-7.6,63.4,3.6,65.4,.45,Oe);Gt(ZB,14.4,21,66,1.7,1);Gt(ZB,4.4,8.8,70.4,1.5,0);Gt(ZB,-5.8,.8,74.2,1.9,0);qe(-2.6,74.2,"Tổ nấm");Hi([[-60,72],[-16.6,72],[-14.8,80],[-16,90],[-60,90]]);as(7.6,74.4,2.3,1);Gt(ZB,14,21,80.6,1.7,1);Hi([[20.6,80],[60,80],[60,106],[21.4,106],[19.4,97],[21,88]]);Fi(jt,-4.2,82.4,5.6,84.4,.45,Oe);Yu(13,86,-4.6,90.6,9,.1);as(-9.4,85.6,1.7,0);Gt(ZB,6.6,10.8,91,1.4,0);Fi(ZB,-40,91.6,-8.2,94,.45);qe(-12,94,"Ngã ba hang");as(-3.2,93.4,1.7,1);Gt(ZB,1.4,6.2,99,1.5,0);Gt(ZB,8.8,13.2,103.8,1.5,0);Hi([[-60,94],[-18,94],[-17,104],[-60,108]]);Fi(ZB,15.6,107.6,60,110.2,.45);qe(18.6,110.2,"Cuống họng");pi(jt,[[-60,104],[-16,104],[-12,106.2],[-7,106.9],[5.2,106.9],[7.2,107.8],[7.4,110],[6.7,110.2],[6.1,108.6],[-3,108.3],[-60,108.6]],.4,Oe);var Lc=9.5,Pc=e=>{let B=e%Lc/Lc;return B<.45?0:B<.62?Kr((B-.45)/.17*gd/2):B<.76?1:Qc(0,1-(B-.76)/.2)},Rd=-18,wc=6.6,B8=[{x0:Rd,x1:wc,y0:108.8,cao:6.6,muc:(e,B=-6)=>109.9+Pc(e)*6.6*Qc(0,Kr((B-Rd)/(wc-Rd)*gd))**.7+Kr(e*1.3)*.12,dang:Pc}];Gt(ZB,8,12.2,113.6,1.4,0);Gt(ZB,.4,5,118.2,1.5,0);Fi(jt,9.8,121,16,123,.45,Oe);Hi([[20.4,110],[60,110],[60,134],[19.6,134],[18.2,126],[20.6,117]]);Md(-2.8,121.4);Gt(ZB,-9.6,-5,121.6,1.5,0);Hi([[-60,108],[-18.4,108],[-16.6,116],[-18,125],[-60,125]]);Fi(ZB,-40,125.4,-11.8,128,.45);qe(-15,128,"Ợ nóng");Gt(ZB,-7.4,-3,132.8,1.4,0);fd(1.6,5.4,127,146,4.4,2,46,.2,"hoi");Fi(jt,-5,139.4,.8,141.4,.45,Oe);Hi([[-60,128],[-19,128],[-16.8,137],[-18.6,148],[-60,148]]);Gt(ZB,7.6,12.8,140.2,1.6,0);Hi([[19.8,134],[60,134],[60,158],[20.6,158],[18.4,148]]);Gt(ZB,.8,5.2,146.8,1.4,0);Md(-3.2,148);Fi(ZB,-40,148.4,-8.2,151,.45);qe(-12.6,151,"Lưỡi gà");qd(-3,150.5,164,3.4,.3);Gt(ZB,3.6,8.4,157,1.5,0);Fi(jt,-2.4,166,4.4,167.8,.45,Oe);Gt(ZB,11.4,17.4,162.4,1.7,0);Gt(ZB,6.4,10.4,168.6,1.4,0);Gt(ZB,-12.6,-2.6,172.6,2.2,0);qe(-8,172.6,"Miệng núi");Gt(ZB,1.2,5.6,178,1.5,0);Gt(ZB,9.6,14.4,182.8,1.6,0);pi(Bi,[[-9.6,186.6],[-4,185.2],[2,186.4],[9.8,187.4],[10.4,190.4],[6,193.2],[-2,194.6],[-8.6,194.2],[-10.6,190.6]],.7,{go:.06,rang:1});pi(Kt,[[-1,185],[1,185.4],[.8,186],[-.8,185.8]],.4,{go:.3});pi(Kt,[[10.4,188.2],[11,188.4],[11,190.2],[10.4,190.2]],.4,{go:.3});pi(Kt,[[2.4,194],[4.8,193.4],[4.6,194.2],[2.6,194.8]],.4,{go:.3});pi(Kt,[[-11.2,189.2],[-10.7,189],[-10.6,191.2],[-11.1,191.2]],.4,{go:.3});Gt(ZB,14.8,20,191.6,1.7,0);qe(17.4,191.6,"Lợi sưng");Gt(ZB,7.6,11.6,197,1.4,0);Md(-3.4,196.6,.6);pi(Bi,[[2.6,201.6],[5.4,201.4],[6.2,206],[5.2,211],[2.6,210.6],[1.6,206]],.6,{go:.06,rang:1});pi(Kt,[[1.2,203.4],[1.8,203.4],[1.7,205.6],[1.1,205.6]],.4,{go:.3});pi(Kt,[[6.2,206.4],[6.8,206.4],[6.6,208.8],[6.1,208.8]],.4,{go:.3});Gt(ZB,-8.6,-4,204,1.5,0);pi(Bi,[[-10.6,209.4],[-7.8,209.2],[-7,214],[-8.2,218],[-10.8,217.4],[-11.6,213]],.6,{go:.06,rang:1});pi(Kt,[[-7,211],[-6.4,211],[-6.4,213.2],[-7,213.4]],.4,{go:.3});Gt(Kt,5.4,8.8,214.6,1.3,0,{go:.3});pi(Bi,[[-3.4,219],[1.6,219],[2.4,220.8],[-.8,221.6],[-4,220.8]],.6,{go:.06,rang:1});pi(Kt,[[-4.7,219.8],[-3.9,219.6],[-3.4,221],[-4.2,221]],.45,{go:.3});pi(Kt,[[2,220],[2.7,220.2],[2.4,221],[1.6,221]],.45,{go:.3});pi(Kt,[[-2,218.3],[.2,218.3],[0,218.9],[-1.8,218.9]],.4,{go:.3});var t8=[{m:Bi,r:1.4,go:.2,p:[[-11.5,182.4],[-7,181.6],[-5,189],[-1.4,195],[3.4,195],[6.6,189.4],[8.2,183],[12.6,183.4],[14.6,191],[15,200],[16.6,208],[15.4,215],[10.6,219],[5.4,217.4],[0,220.6],[-5.4,217.6],[-10.4,219.2],[-15.4,215.4],[-16.8,207],[-14.8,198],[-13.6,190]]},{m:Kt,r:.8,go:.2,p:[[-8.6,197],[2,197.6],[6,203],[4.6,211],[-1,216.4],[-7.6,213],[-10,204]]}];rs("heo","heo",-1,0,-1);rs("ha-ma","ha-ma",10.4,26.6,-1);rs("chui","chui",17.6,66,-1);rs("nhim","nhim",17.6,80.6,-1);rs("ky-nhong","ky-nhong",11.4,140.2,-1);rs("rong","rong",13,182.8,-1);Du(-.8,222.3);var th={so:2,ten:"Núi Nóng",dinh:2223,khoi:Pu,vat:wu,chuong:Qu,gio:Yc,dau:[-5.6,1],day:-20,lung:t8,nam:Dc,phut:Bh,lua:B8,nhip:()=>0,dich:[-.8,222.3],dungDich:217,moMat:180,thuDau:"heo",nhac:[2,2,3,7,6],xongChu:"Mát rồi",chang:[{y:-99,ten:"Suối nóng"},{y:52,ten:"Hang nấm"},{y:106,ten:"Họng lửa"},{y:170,ten:"Răng khôn"}],loi:["Ai gãi chân bà đấy?","Nóng. Nóng hết cả người.","Bà nhiệt miệng cả tháng nay rồi.","Đừng nhảy trên nấm. Nhột.","Tại hôm nọ ăn cay quá.","Coi chừng. Bà sắp ợ.","Ợ... Xin lỗi cháu.","Đấy là lưỡi gà, đừng đu!","Răng khôn to thế đấy cháu.","Nhẹ thôi, sưng cả lợi rồi."],loiHat:["Ái! Con nào cắn bà?","Rát!","Lại cắn à!","Ui da nóng!","Hỗn!","Đau, bà phun bây giờ!"],loiMat:"Bác sĩ đây á? Bé như cái tăm.",loiCho:["Nóng quá... nóng quá...","Ư... nhiệt miệng...","Ai cho bà cốc nước..."],loiNho:"Từ từ, bà chưa sẵn sàng..."};var i8={1:Vc,2:th},Cd=1550,e8={};function oe(e=1){let B=i8[e];return{...B,dh:e8[e]||=new fr(B.khoi),ham:"nhua"}}var ih="@b2-nui-bin.bin";var eh="@b2-ba-bin.bin";var Uh="@b2-ba-jpg.jpg";var sh="@b2-heo-bin.bin";var nh="@b2-heo-jpg.jpg";var rh="@b2-ha-ma-bin.bin";var ah="@b2-ha-ma-jpg.jpg";var Ah="@b2-chui-bin.bin";var dh="@b2-chui-jpg.jpg";var oh="@b2-nhim-bin.bin";var ch="@b2-nhim-jpg.jpg";var hh="@b2-ky-nhong-bin.bin";var ph="@b2-ky-nhong-jpg.jpg";var lh="@b2-rong-bin.bin";var mh="@b2-rong-jpg.jpg";var uh="@b2-rangkhon-bin.bin";var kh="@b2-rangkhon-jpg.jpg";var xh="@b2-hobac-bin.bin";var Zh="@b2-hobac-jpg.jpg";var Ih="@b2-mienghoi-bin.bin";var $h="@b2-mienghoi-jpg.jpg";var Be=e=>typeof e=="string"&&e[0]==="@"?self.__B[e.slice(1)]:e,Sd=e=>self.__tai2?.(e),fe={nui:ih,ba:[eh,Uh],heo:[sh,nh],"ha-ma":[rh,ah],chui:[Ah,dh],nhim:[oh,ch],"ky-nhong":[hh,ph],rong:[lh,mh],rangkhon:[uh,kh],hobac:[xh,Zh],mienghoi:[Ih,$h]};var{hypot:bi,min:We,max:Ce,abs:bd,sign:As,sin:M8,cos:q8,atan2:f8,PI:Wg}=Math;function Jr(e,B={}){let t=de[B.ham||"nhua"],i={t:0,x:e.dau[0],y:e.dau[1],vx:0,vy:0,dat:0,nx:0,ny:1,huong:1,r:{tt:"nghi",x:0,y:0,dx:0,dy:0,di:0,nx:0,ny:1,m:0,L:0,v:0,gio:0,han:0,moc:[],ve:null,trat:0},dau:[],chuong:B.chuong??-1,chua:B.chua?[...B.chua]:[],nga:B.nga||0,gio:B.gio||0,caoNhat:B.caoNhat||0,te:0,giu:!1,sk:[],xong:!1,ket:0,lung:0};if(i.chuong>=0){let U=e.chuong[i.chuong];i.x=U.x,i.y=U.y+1}return i}var Rh=(e,B)=>(tt.tam+e.chua.length*tt.themTam)*(B.tam||1),Gr=(e,B)=>{let t=B>-.35?B+.4:B,i=bi(e,t)||1;return[e/i,t/i]};function jr(e,B,t,i,U,s=tt.hoTro){let n=e.dh,r=Rh(B,t),A=f8(U,i),a=null,d=o=>zc[o.m]||t.den&&o.m===jt;for(let o of[0,.2,-.2,.4,-.4,.6,-.6,.8,-.8,1,-1]){let c=A+o*s,p=q8(c),l=M8(c),x=n.tia(B.x,B.y,p,l,r),h=null,m=x?x.t:r;for(let u of e.vat){if(u.an&&u.an(B))continue;let Z=u.cham(B,B.x,B.y,p,l,m);Z!==null&&Z<m&&(m=Z,h=u)}if(h)return{x:B.x+p*m,y:B.y+l*m,dx:p,dy:l,t:m,vat:h,m:-1,duoc:!0};if(x){if(x.dx=p,x.dy=l,x.duoc=d(x),x.duoc)return x;a||(a=x)}}return a}function zr(e,B,t){let i=tt.dt,U=e.dh,s=de[e.ham||"nhua"],n=B.r;B.t+=i,B.xong||(B.gio+=i);let r=B.te>0;r&&(B.te-=i);for(let u of e.vat)u.chay&&u.chay(B,i);let A=t.can&&!B.giu;if(B.giu=t.can,A&&n.tt==="nghi"&&!B.xong){let u=jr(e,B,s,t.ax,t.ay,t.cham?tt.hoTroCham:tt.hoTro),Z=bi(t.ax,t.ay)||1;n.tt="bay",n.di=0,n.dich=u,n.dx=u?u.dx:t.ax/Z,n.dy=u?u.dy:t.ay/Z,n.x=B.x,n.y=B.y,B.sk.push({k:"phong"}),bd(n.dx)>.1&&(B.huong=As(n.dx))}if(n.tt==="bay"){n.di+=tt.bay*i;let u=n.dich,Z=u?u.t:Rh(B,s);if(!t.can)cU(B,"thoi");else if(n.di>=Z)if(!u)cU(B,"hut"),B.sk.push({k:"hut"});else if(u.duoc)S8(e,B,s,u);else{n.x=u.x,n.y=u.y;let I=U.phap(u.x,u.y);B.sk.push({k:"keng",x:u.x,y:u.y,nx:I[0],ny:I[1],m:u.m}),cU(B,"keng")}else n.x=B.x+n.dx*n.di,n.y=B.y+n.dy*n.di}else if(n.tt==="ve"){let u=B.x-n.x,Z=B.y-n.y,I=bi(u,Z),M=tt.ve*i;I<M+.3?n.tt="nghi":(n.x+=u/I*M,n.y+=Z/I*M)}else if(n.tt==="can")if(!t.can)B.sk.push({k:"nha",som:n.gio/n.han}),n.vat?.nha?.(B,n),s.nhay&&!n.vat&&n.gio>.1&&B.t-(B.tNhay??-9)>.45&&(B.tNhay=B.t,B.vy=Ce(B.vy,0)*.5+s.nhay,B.dat=0,B.sk.push({k:"nhay"})),cU(B);else{n.gio+=i;let u=n.vat;if(u){let Z=u.vitri(B,n);n.x=Z[0],n.y=Z[1],n.vx=Z[2]||0,n.vy=Z[3]||0}n.gio>=n.han&&b8(e,B,s)}let a=r?0:t.x||0;a&&n.tt!=="can"&&(B.huong=As(a));let d=n.tt==="can"&&n.cang;if(B.dat>0&&!(d&&B.vy>.5)){let u=a*tt.di,Z=B.ny,I=-B.nx,M=B.vx*Z+B.vy*I,R=Ce(-tt.diGia*i,We(tt.diGia*i,u-M))*(r?.35:1);B.vx+=Z*R,B.vy+=I*R}else if(d){let[u,Z]=Nr(B),I=u-B.x,M=Z-B.y,R=bi(I,M)||1,k=M/R,$=-I/R,q=a*tt.du*(s.du||1)*i;($*q<0||bd(k)>.25)&&(B.vx+=k*q,B.vy+=$*q)}else B.vx+=a*tt.trenKhong*i*(As(a)===As(B.vx)&&bd(B.vx)>7?.15:1);let o=s.luon&&B.vy<0&&n.tt!=="can"&&B.dat<=0&&!r&&!t.tha;B.luon=!!o,B.vy-=tt.g*(s.g||1)*(o?s.luon:1)*i,o&&B.vy<-7.5&&(B.vy+=(-7.5-B.vy)*We(1,i*5));let c=0,p=0;for(let u of e.gio){let Z=u.luc(B);Z&&(c+=Z[0],p+=Z[1])}B.gioX=c,B.gioY=p,B.vx+=c*i,B.vy+=p*i;let l=p?.75:.06;B.vx-=B.vx*l*i,B.vy-=B.vy*l*i,n.cang=!1,n.tt==="can"&&K8(e,B,i,t,s);let x=bi(B.vx,B.vy);x>tt.vmax&&(B.vx*=tt.vmax/x,B.vy*=tt.vmax/x),B.x+=B.vx*i,B.y+=B.vy*i,n.tt==="can"&&J8(B),B.dat=Ce(0,B.dat-i);for(let u=0;u<3;u++){let Z=U.d(B.x,B.y)-tt.bk;if(Z>=0)break;let[I,M]=U.phap(B.x,B.y);B.x-=I*Z,B.y-=M*Z;let R=B.vx*I+B.vy*M;if(R<0){R<-5&&B.sk.push({k:"va",v:-R,x:B.x-I*.5,y:B.y-M*.5,nx:I,ny:M}),M>.55&&R<-tt.nguDau&&B.te<=0&&U.m!==an&&(B.te=.9,B.sk.push({k:"dap",v:-R}));let k=M>.55?0:.12;B.vx-=I*R*(1+k),B.vy-=M*R*(1+k),U.m===Bi||U.m===ni||M<.55&&(B.vx*=.995,B.vy*=.995)}if(U.m===an&&M>.4&&R<-2.5){let k=We(tt.namMax,Ce(tt.nam,-R*.92));B.vx+=I*k,B.vy+=M*k-Ce(0,B.vy),B.dat=0,B.te=0,B.sk.push({k:"nay",v:k,x:B.x-I*.5,y:B.y-M*.5});break}M>.55&&(B.dat=.09,B.nx=I,B.ny=M)}for(let u of e.lua||[])B.x>u.x0&&B.x<u.x1&&B.y>u.y0-1.6&&B.y-tt.bk<u.muc(B.t,B.x)&&(B.y=Ce(B.y,u.muc(B.t,B.x)+tt.bk),B.vy=tt.bong,B.vx=B.vx*.4+(u.day||0)*((u.x0+u.x1)/2>B.x?1:-1),n.tt!=="nghi"&&(n.vat?.nha?.(B,n),cU(B)),B.giu=!0,B.te=.35,B.chay=1.6,B.sk.push({k:"bong",x:B.x,y:B.y-.5}));B.chay>0&&(B.chay-=i);for(let u of B.dau)n.tt==="can"&&n.cho===u||(u.v-=i*.3);B.dau=B.dau.filter(u=>u.v>0||u===n.cho),n.tt==="can"&&n.cho&&(n.cho.v=We(1,n.gio/n.han)),e.chuong.forEach((u,Z)=>{Z>B.chuong&&(bi(B.x-u.x,B.y-u.y-.8)<2.1||u.tren&&B.dat>0&&B.y>u.y+.3)&&(B.chuong=Z,B.sk.push({k:"chuong",i:Z}))}),B.y>B.caoNhat&&(B.caoNhat=B.y);let h=e.chuong[B.chuong],m=h?h.y:e.dau[1];(B.y<m-tt.roiXa||B.y<e.day)&&(B.nga++,B.sk.push({k:"roi",xa:m-B.y}),C8(e,B))}function C8(e,B){let t=e.chuong[B.chuong];B.x=t?t.x:e.dau[0],B.y=(t?t.y:e.dau[1])+1,B.vx=B.vy=0,B.r.tt="nghi",B.te=0,B.dau=[],B.giu=!0}function cU(e,B){e.r.tt="ve",e.r.vat=null,e.r.moc=[],e.r.cho=null,e.r.vi=B}function S8(e,B,t,i){let U=B.r;if(U.tt="can",U.gio=0,U.v=2,U.moc=[],U.vat=i.vat||null,U.m=i.m,U.cho=null,U.vx=U.vy=0,U.vat)U.x=i.x,U.y=i.y,U.nx=0,U.ny=1,U.han=U.vat.han(B,U,t),U.chun=!!U.vat.chun,U.vat.can?.(B,U);else{let s=e.dh.phap(i.x,i.y);if(U.x=i.x+s[0]*.05,U.y=i.y+s[1]*.05,U.nx=s[0],U.ny=s[1],U.chun=!!t.chun,U.han=i.m===Xi?.12:i.m===ni?tt.bang*(t.bang||1):tt.dau*(t.dau||1),i.m!==ni){let n=B.dau.find(r=>bi(r.x-U.x,r.y-U.y)<1.3);n?(U.gio=n.v*U.han*.8,n.x=U.x,n.y=U.y,n.nx=U.nx,n.ny=U.ny):(n={x:U.x,y:U.y,nx:U.nx,ny:U.ny,v:0},B.dau.push(n),B.dau.length>6&&B.dau.shift()),U.cho=n}}U.L=Ce(tt.Lmin,bi(B.x-U.x,B.y-U.y)),B.sk.push({k:"can",x:U.x,y:U.y,nx:U.nx,ny:U.ny,m:i.m,vat:U.vat?.loai})}function b8(e,B,t){let i=B.r,U=i.vat;if(U){let A=U.het(B,i);B.sk.push({k:"het",loai:U.loai,x:i.x,y:i.y,id:U.id}),A&&(B.vx=A[0],B.vy=A[1]),cU(B,"het");return}if(i.m===ni){B.sk.push({k:"tuot",x:i.x,y:i.y}),cU(B,"tuot");return}let[s,n]=Gr(i.nx,i.ny),r=(i.m===Xi?tt.hatDo:tt.hat)*(t.hat||1);B.vx=s*r,B.vy=n*r,B.dat=0,B.lung=B.t,B.sk.push({k:"hat",x:i.x,y:i.y,dx:s,dy:n,m:i.m}),i.cho&&(i.cho.v=1),cU(B,"hat")}var Nr=e=>{let B=e.r.moc;return B.length?[B[B.length-1].x,B[B.length-1].y]:[e.r.x,e.r.y]};function gh(e){let B=0,t=e.x,i=e.y;for(let U of e.moc)B+=bi(U.x-t,U.y-i),t=U.x,i=U.y;return B}function K8(e,B,t,i,U){let s=B.r,n=e.dh,r=i.tha;!r&&!(s.vat&&s.vat.khongThu)?(s.v=We(tt.thu*(U.keo||1),s.v+tt.thuNhanh*(U.keo||1)*t),s.L=Ce(tt.Lmin,s.L-s.v*t)):s.v=0;for(let l=0;l<2;l++){let[x,h]=Nr(B),m=B.x-x,u=B.y-h,Z=bi(m,u);if(Z<.5||s.moc.length>6)break;let I=-.03,M=null,R=Math.ceil(Z/.15);for(let g=2;g<R-2;g++){let f=x+m*g/R,K=h+u*g/R,N=n.d(f,K);N<I&&(I=N,M=[f,K])}if(!M)break;let[k,$]=M;for(let g=0;g<6;g++){let f=n.d(k,$)-.05;if(f>=-.005)break;let K=n.phap(k,$);k-=K[0]*f,$-=K[1]*f}if(bi(k-x,$-h)<.12||bi(k-B.x,$-B.y)<.12)break;let q=(k-x)*(B.y-$)-($-h)*(B.x-k);s.moc.push({x:k,y:$,ben:As(q)||1})}for(;s.moc.length;){let l=s.moc[s.moc.length-1],x=s.moc.length>1?s.moc[s.moc.length-2]:s,h=(l.x-x.x)*(B.y-l.y)-(l.y-x.y)*(B.x-l.x);if(As(h)!==l.ben&&!N8(n,x,B))s.moc.pop();else break}let[A,a]=Nr(B),d=A-B.x,o=a-B.y,c=bi(d,o)||1e-6,p=Ce(.15,s.L-gh(s));if(c>p-.02){s.cang=!0;let l=d/c,x=o/c,h=(B.vx-s.vx)*l+(B.vy-s.vy)*x;if(s.chun){let m=We(75,(c-p)*tt.chun)-h*tt.chunCan;m>0&&(B.vx+=l*m*t,B.vy+=x*m*t)}else{let m=We(tt.thu*(U.keo||1)+3,r?0:s.v)+We(6,(c-p)*6);if(h<m){let u=We(m-h,h<0?1e9:60*t);B.vx+=l*u,B.vy+=x*u}}}}function N8(e,B,t){let i=t.x-B.x,U=t.y-B.y,s=bi(i,U),n=Math.ceil(s/.15);for(let r=2;r<n-2;r++)if(e.d(B.x+i*r/n,B.y+U*r/n)<-.03)return!0;return!1}function J8(e){let B=e.r;if(B.chun)return;let[t,i]=Nr(e),U=t-e.x,s=i-e.y,n=bi(U,s),r=Ce(.15,B.L-gh(B));if(n>r+.6){let A=(n-r-.6)/n;e.x+=U*A,e.y+=s*A}}var Va="187";var h0=0,ko=1,p0=2;var TU=1,l0=2,Os=3,qU=0,Lt=1,ht=2,VU=0,Ws=1,xo=2,Zo=3,Io=4,La=5;var LU=100,m0=101,u0=102,k0=103,x0=104,Z0=200,Pa=201,I0=202,$0=203,$o=204,Dn=205,R0=206,g0=207,M0=208,q0=209,f0=210,C0=211,S0=212,b0=213,K0=214,ca=0,ha=1,pa=2,qs=3,la=4,ma=5,ua=6,ka=7,Ro=0,N0=1,J0=2,se=0,go=1,Mo=2,qo=3,fo=4,Co=5,So=6,bo=7,Uo="attached",G0="detached",Ko=300,PU=301,vs=302,wa=303,Qa=304,fs=1e3,be=1001,xa=1002,Ai=1003,j0=1004;var Br=1005;var li=1006,Ya=1007;var xe=1008;var Oi=1009,No=1010,Jo=1011,Hs=1012,Da=1013,wi=1014,Qi=1015,Ri=1016,BA=1017,tA=1018,wU=1020,Go=35902,jo=35899,zo=1021,_o=1022,ne=1023,Pe=1026,BU=1027,iA=1028,eA=1029,fU=1030,UA=1031;var sA=1033,tr=33776,ir=33777,er=33778,Ur=33779,nA=35840,rA=35841,aA=35842,AA=35843,dA=36196,oA=37492,cA=37496,hA=37488,pA=37489,sr=37490,lA=37491,mA=37808,uA=37809,kA=37810,xA=37811,ZA=37812,IA=37813,$A=37814,RA=37815,gA=37816,MA=37817,qA=37818,fA=37819,CA=37820,SA=37821,bA=36492,KA=36494,NA=36495,JA=36283,GA=36284,nr=36285,jA=36286;var $n=2300,Za=2301,Aa=2302,so=2303,no=2400,ro=2401,ao=2402;var z0=3200;var zA=0,_0=1,tU="",Ki="srgb",yU="srgb-linear",Rn="linear",Nt="srgb";var da=7680;var X0=519,y0=512,F0=513,O0=514,Xo=515,W0=516,v0=517,yo=518,Fo=519,Oo=35044;var Wo="300 es",ie=2e3,Cs=2001;function G8(e){for(let B=e.length-1;B>=0;--B)if(e[B]>=65535)return!0;return!1}function j8(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ss(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function H0(){let e=Ss("canvas");return e.style.display="block",e}var Mh={},bs=null;function vo(...e){let B="THREE."+e.shift();bs?bs("log",B,...e):console.log(B,...e)}function E0(e){let B=e[0];if(typeof B=="string"&&B.startsWith("TSL:")){let t=e[1];t&&t.isStackTrace?e[0]+=" "+t.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function YB(...e){e=E0(e);let B="THREE."+e.shift();if(bs)bs("warn",B,...e);else{let t=e[0];t&&t.isStackTrace?console.warn(t.getError(B)):console.warn(B,...e)}}function it(...e){e=E0(e);let B="THREE."+e.shift();if(bs)bs("error",B,...e);else{let t=e[0];t&&t.isStackTrace?console.error(t.getError(B)):console.error(B,...e)}}function xn(...e){let B=e.join(" ");B in Mh||(Mh[B]=!0,YB(...e))}function T0(e,B,t){return new Promise(function(i,U){function s(){switch(e.clientWaitSync(B,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:U();break;case e.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var V0={[ca]:ca,[pa]:ua,[la]:la,[qs]:ma,[ha]:ha,[ua]:pa,[ka]:ka,[ma]:qs},Ke=class{addEventListener(B,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[B]===void 0&&(i[B]=[]),i[B].indexOf(t)===-1&&i[B].push(t)}hasEventListener(B,t){let i=this._listeners;return i===void 0?!1:i[B]!==void 0&&i[B].indexOf(t)!==-1}removeEventListener(B,t){let i=this._listeners;if(i===void 0)return;let U=i[B];if(U!==void 0){let s=U.indexOf(t);s!==-1&&U.splice(s,1)}}dispatchEvent(B){let t=this._listeners;if(t===void 0)return;let i=t[B.type];if(i!==void 0){B.target=this;let U=i.slice(0);for(let s=0,n=U.length;s<n;s++)U[s].call(this,B);B.target=null}}},Ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kd=Math.PI/180,Ia=180/Math.PI;function iU(){let e=Math.random()*4294967295|0,B=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ii[e&255]+Ii[e>>8&255]+Ii[e>>16&255]+Ii[e>>24&255]+"-"+Ii[B&255]+Ii[B>>8&255]+"-"+Ii[B>>16&15|64]+Ii[B>>24&255]+"-"+Ii[t&63|128]+Ii[t>>8&255]+"-"+Ii[t>>16&255]+Ii[t>>24&255]+Ii[i&255]+Ii[i>>8&255]+Ii[i>>16&255]+Ii[i>>24&255]).toLowerCase()}function xt(e,B,t){return Math.max(B,Math.min(t,e))}function z8(e,B){return(e%B+B)%B}function Nd(e,B,t){return(1-t)*e+t*B}function L0(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Ho(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _8(e,B){if(B.constructor===Float32Array)return e;let t=Ho(B);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/t,-1)}function X8(e,B){if(B.constructor===Float32Array)return e;let t=Ho(B);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*t)}var pB=class{static{this.prototype.isVector2=!0}constructor(B=0,t=0){this.x=B,this.y=t}get width(){return this.x}set width(B){this.x=B}get height(){return this.y}set height(B){this.y=B}set(B,t){return this.x=B,this.y=t,this}setScalar(B){return this.x=B,this.y=B,this}setX(B){return this.x=B,this}setY(B){return this.y=B,this}setComponent(B,t){switch(B){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+B)}return this}getComponent(B){switch(B){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+B)}}clone(){return new this.constructor(this.x,this.y)}copy(B){return this.x=B.x,this.y=B.y,this}add(B){return this.x+=B.x,this.y+=B.y,this}addScalar(B){return this.x+=B,this.y+=B,this}addVectors(B,t){return this.x=B.x+t.x,this.y=B.y+t.y,this}addScaledVector(B,t){return this.x+=B.x*t,this.y+=B.y*t,this}sub(B){return this.x-=B.x,this.y-=B.y,this}subScalar(B){return this.x-=B,this.y-=B,this}subVectors(B,t){return this.x=B.x-t.x,this.y=B.y-t.y,this}multiply(B){return this.x*=B.x,this.y*=B.y,this}multiplyScalar(B){return this.x*=B,this.y*=B,this}divide(B){return this.x/=B.x,this.y/=B.y,this}divideScalar(B){return this.multiplyScalar(1/B)}applyMatrix3(B){let t=this.x,i=this.y,U=B.elements;return this.x=U[0]*t+U[3]*i+U[6],this.y=U[1]*t+U[4]*i+U[7],this}min(B){return this.x=Math.min(this.x,B.x),this.y=Math.min(this.y,B.y),this}max(B){return this.x=Math.max(this.x,B.x),this.y=Math.max(this.y,B.y),this}clamp(B,t){return this.x=xt(this.x,B.x,t.x),this.y=xt(this.y,B.y,t.y),this}clampScalar(B,t){return this.x=xt(this.x,B,t),this.y=xt(this.y,B,t),this}clampLength(B,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,B,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(B){return this.x*B.x+this.y*B.y}cross(B){return this.x*B.y-this.y*B.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(B){let t=Math.sqrt(this.lengthSq()*B.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(B)/t;return Math.acos(xt(i,-1,1))}distanceTo(B){return Math.sqrt(this.distanceToSquared(B))}distanceToSquared(B){let t=this.x-B.x,i=this.y-B.y;return t*t+i*i}manhattanDistanceTo(B){return Math.abs(this.x-B.x)+Math.abs(this.y-B.y)}setLength(B){return this.normalize().multiplyScalar(B)}lerp(B,t){return this.x+=(B.x-this.x)*t,this.y+=(B.y-this.y)*t,this}lerpVectors(B,t,i){return this.x=B.x+(t.x-B.x)*i,this.y=B.y+(t.y-B.y)*i,this}equals(B){return B.x===this.x&&B.y===this.y}fromArray(B,t=0){return this.x=B[t],this.y=B[t+1],this}toArray(B=[],t=0){return B[t]=this.x,B[t+1]=this.y,B}fromBufferAttribute(B,t){return this.x=B.getX(t),this.y=B.getY(t),this}rotateAround(B,t){let i=Math.cos(t),U=Math.sin(t),s=this.x-B.x,n=this.y-B.y;return this.x=s*i-n*U+B.x,this.y=s*U+n*i+B.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(B=0,t=0,i=0,U=1){this.isQuaternion=!0,this._x=B,this._y=t,this._z=i,this._w=U}static slerpFlat(B,t,i,U,s,n,r){let A=i[U+0],a=i[U+1],d=i[U+2],o=i[U+3],c=s[n+0],p=s[n+1],l=s[n+2],x=s[n+3];if(o!==x||A!==c||a!==p||d!==l){let h=A*c+a*p+d*l+o*x;h<0&&(c=-c,p=-p,l=-l,x=-x,h=-h);let m=1-r;if(h<.9995){let u=Math.acos(h),Z=Math.sin(u);m=Math.sin(m*u)/Z,r=Math.sin(r*u)/Z,A=A*m+c*r,a=a*m+p*r,d=d*m+l*r,o=o*m+x*r}else{A=A*m+c*r,a=a*m+p*r,d=d*m+l*r,o=o*m+x*r;let u=1/Math.sqrt(A*A+a*a+d*d+o*o);A*=u,a*=u,d*=u,o*=u}}B[t]=A,B[t+1]=a,B[t+2]=d,B[t+3]=o}static multiplyQuaternionsFlat(B,t,i,U,s,n){let r=i[U],A=i[U+1],a=i[U+2],d=i[U+3],o=s[n],c=s[n+1],p=s[n+2],l=s[n+3];return B[t]=r*l+d*o+A*p-a*c,B[t+1]=A*l+d*c+a*o-r*p,B[t+2]=a*l+d*p+r*c-A*o,B[t+3]=d*l-r*o-A*c-a*p,B}get x(){return this._x}set x(B){this._x=B,this._onChangeCallback()}get y(){return this._y}set y(B){this._y=B,this._onChangeCallback()}get z(){return this._z}set z(B){this._z=B,this._onChangeCallback()}get w(){return this._w}set w(B){this._w=B,this._onChangeCallback()}set(B,t,i,U){return this._x=B,this._y=t,this._z=i,this._w=U,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(B){return this._x=B.x,this._y=B.y,this._z=B.z,this._w=B.w,this._onChangeCallback(),this}setFromEuler(B,t=!0){let i=B._x,U=B._y,s=B._z,n=B._order,r=Math.cos,A=Math.sin,a=r(i/2),d=r(U/2),o=r(s/2),c=A(i/2),p=A(U/2),l=A(s/2);switch(n){case"XYZ":this._x=c*d*o+a*p*l,this._y=a*p*o-c*d*l,this._z=a*d*l+c*p*o,this._w=a*d*o-c*p*l;break;case"YXZ":this._x=c*d*o+a*p*l,this._y=a*p*o-c*d*l,this._z=a*d*l-c*p*o,this._w=a*d*o+c*p*l;break;case"ZXY":this._x=c*d*o-a*p*l,this._y=a*p*o+c*d*l,this._z=a*d*l+c*p*o,this._w=a*d*o-c*p*l;break;case"ZYX":this._x=c*d*o-a*p*l,this._y=a*p*o+c*d*l,this._z=a*d*l-c*p*o,this._w=a*d*o+c*p*l;break;case"YZX":this._x=c*d*o+a*p*l,this._y=a*p*o+c*d*l,this._z=a*d*l-c*p*o,this._w=a*d*o-c*p*l;break;case"XZY":this._x=c*d*o-a*p*l,this._y=a*p*o-c*d*l,this._z=a*d*l+c*p*o,this._w=a*d*o+c*p*l;break;default:YB("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(B,t){let i=t/2,U=Math.sin(i);return this._x=B.x*U,this._y=B.y*U,this._z=B.z*U,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(B){let t=B.elements,i=t[0],U=t[4],s=t[8],n=t[1],r=t[5],A=t[9],a=t[2],d=t[6],o=t[10],c=i+r+o;if(c>0){let p=.5/Math.sqrt(c+1);this._w=.25/p,this._x=(d-A)*p,this._y=(s-a)*p,this._z=(n-U)*p}else if(i>r&&i>o){let p=2*Math.sqrt(1+i-r-o);this._w=(d-A)/p,this._x=.25*p,this._y=(U+n)/p,this._z=(s+a)/p}else if(r>o){let p=2*Math.sqrt(1+r-i-o);this._w=(s-a)/p,this._x=(U+n)/p,this._y=.25*p,this._z=(A+d)/p}else{let p=2*Math.sqrt(1+o-i-r);this._w=(n-U)/p,this._x=(s+a)/p,this._y=(A+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(B,t){let i=B.dot(t)+1;return i<1e-8?(i=0,Math.abs(B.x)>Math.abs(B.z)?(this._x=-B.y,this._y=B.x,this._z=0,this._w=i):(this._x=0,this._y=-B.z,this._z=B.y,this._w=i)):(this._x=B.y*t.z-B.z*t.y,this._y=B.z*t.x-B.x*t.z,this._z=B.x*t.y-B.y*t.x,this._w=i),this.normalize()}angleTo(B){return 2*Math.acos(Math.abs(xt(this.dot(B),-1,1)))}rotateTowards(B,t){let i=this.angleTo(B);if(i===0)return this;let U=Math.min(1,t/i);return this.slerp(B,U),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(B){return this._x*B._x+this._y*B._y+this._z*B._z+this._w*B._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let B=this.length();return B===0?(this._x=0,this._y=0,this._z=0,this._w=1):(B=1/B,this._x=this._x*B,this._y=this._y*B,this._z=this._z*B,this._w=this._w*B),this._onChangeCallback(),this}multiply(B){return this.multiplyQuaternions(this,B)}premultiply(B){return this.multiplyQuaternions(B,this)}multiplyQuaternions(B,t){let i=B._x,U=B._y,s=B._z,n=B._w,r=t._x,A=t._y,a=t._z,d=t._w;return this._x=i*d+n*r+U*a-s*A,this._y=U*d+n*A+s*r-i*a,this._z=s*d+n*a+i*A-U*r,this._w=n*d-i*r-U*A-s*a,this._onChangeCallback(),this}slerp(B,t){let i=B._x,U=B._y,s=B._z,n=B._w,r=this.dot(B);r<0&&(i=-i,U=-U,s=-s,n=-n,r=-r);let A=1-t;if(r<.9995){let a=Math.acos(r),d=Math.sin(a);A=Math.sin(A*a)/d,t=Math.sin(t*a)/d,this._x=this._x*A+i*t,this._y=this._y*A+U*t,this._z=this._z*A+s*t,this._w=this._w*A+n*t,this._onChangeCallback()}else this._x=this._x*A+i*t,this._y=this._y*A+U*t,this._z=this._z*A+s*t,this._w=this._w*A+n*t,this.normalize();return this}slerpQuaternions(B,t,i){return this.copy(B).slerp(t,i)}random(){let B=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),U=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(U*Math.sin(B),U*Math.cos(B),s*Math.sin(t),s*Math.cos(t))}equals(B){return B._x===this._x&&B._y===this._y&&B._z===this._z&&B._w===this._w}fromArray(B,t=0){return this._x=B[t],this._y=B[t+1],this._z=B[t+2],this._w=B[t+3],this._onChangeCallback(),this}toArray(B=[],t=0){return B[t]=this._x,B[t+1]=this._y,B[t+2]=this._z,B[t+3]=this._w,B}fromBufferAttribute(B,t){return this._x=B.getX(t),this._y=B.getY(t),this._z=B.getZ(t),this._w=B.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(B){return this._onChangeCallback=B,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(B=0,t=0,i=0){this.x=B,this.y=t,this.z=i}set(B,t,i){return i===void 0&&(i=this.z),this.x=B,this.y=t,this.z=i,this}setScalar(B){return this.x=B,this.y=B,this.z=B,this}setX(B){return this.x=B,this}setY(B){return this.y=B,this}setZ(B){return this.z=B,this}setComponent(B,t){switch(B){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+B)}return this}getComponent(B){switch(B){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+B)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(B){return this.x=B.x,this.y=B.y,this.z=B.z,this}add(B){return this.x+=B.x,this.y+=B.y,this.z+=B.z,this}addScalar(B){return this.x+=B,this.y+=B,this.z+=B,this}addVectors(B,t){return this.x=B.x+t.x,this.y=B.y+t.y,this.z=B.z+t.z,this}addScaledVector(B,t){return this.x+=B.x*t,this.y+=B.y*t,this.z+=B.z*t,this}sub(B){return this.x-=B.x,this.y-=B.y,this.z-=B.z,this}subScalar(B){return this.x-=B,this.y-=B,this.z-=B,this}subVectors(B,t){return this.x=B.x-t.x,this.y=B.y-t.y,this.z=B.z-t.z,this}multiply(B){return this.x*=B.x,this.y*=B.y,this.z*=B.z,this}multiplyScalar(B){return this.x*=B,this.y*=B,this.z*=B,this}multiplyVectors(B,t){return this.x=B.x*t.x,this.y=B.y*t.y,this.z=B.z*t.z,this}applyEuler(B){return this.applyQuaternion(qh.setFromEuler(B))}applyAxisAngle(B,t){return this.applyQuaternion(qh.setFromAxisAngle(B,t))}applyMatrix3(B){let t=this.x,i=this.y,U=this.z,s=B.elements;return this.x=s[0]*t+s[3]*i+s[6]*U,this.y=s[1]*t+s[4]*i+s[7]*U,this.z=s[2]*t+s[5]*i+s[8]*U,this}applyNormalMatrix(B){return this.applyMatrix3(B).normalize()}applyMatrix4(B){let t=this.x,i=this.y,U=this.z,s=B.elements,n=1/(s[3]*t+s[7]*i+s[11]*U+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*U+s[12])*n,this.y=(s[1]*t+s[5]*i+s[9]*U+s[13])*n,this.z=(s[2]*t+s[6]*i+s[10]*U+s[14])*n,this}applyQuaternion(B){let t=this.x,i=this.y,U=this.z,s=B.x,n=B.y,r=B.z,A=B.w,a=2*(n*U-r*i),d=2*(r*t-s*U),o=2*(s*i-n*t);return this.x=t+A*a+n*o-r*d,this.y=i+A*d+r*a-s*o,this.z=U+A*o+s*d-n*a,this}project(B){return this.applyMatrix4(B.matrixWorldInverse).applyMatrix4(B.projectionMatrix)}unproject(B){return this.applyMatrix4(B.projectionMatrixInverse).applyMatrix4(B.matrixWorld)}transformDirection(B){let t=this.x,i=this.y,U=this.z,s=B.elements;return this.x=s[0]*t+s[4]*i+s[8]*U,this.y=s[1]*t+s[5]*i+s[9]*U,this.z=s[2]*t+s[6]*i+s[10]*U,this.normalize()}divide(B){return this.x/=B.x,this.y/=B.y,this.z/=B.z,this}divideScalar(B){return this.multiplyScalar(1/B)}min(B){return this.x=Math.min(this.x,B.x),this.y=Math.min(this.y,B.y),this.z=Math.min(this.z,B.z),this}max(B){return this.x=Math.max(this.x,B.x),this.y=Math.max(this.y,B.y),this.z=Math.max(this.z,B.z),this}clamp(B,t){return this.x=xt(this.x,B.x,t.x),this.y=xt(this.y,B.y,t.y),this.z=xt(this.z,B.z,t.z),this}clampScalar(B,t){return this.x=xt(this.x,B,t),this.y=xt(this.y,B,t),this.z=xt(this.z,B,t),this}clampLength(B,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,B,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(B){return this.x*B.x+this.y*B.y+this.z*B.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(B){return this.normalize().multiplyScalar(B)}lerp(B,t){return this.x+=(B.x-this.x)*t,this.y+=(B.y-this.y)*t,this.z+=(B.z-this.z)*t,this}lerpVectors(B,t,i){return this.x=B.x+(t.x-B.x)*i,this.y=B.y+(t.y-B.y)*i,this.z=B.z+(t.z-B.z)*i,this}cross(B){return this.crossVectors(this,B)}crossVectors(B,t){let i=B.x,U=B.y,s=B.z,n=t.x,r=t.y,A=t.z;return this.x=U*A-s*r,this.y=s*n-i*A,this.z=i*r-U*n,this}projectOnVector(B){let t=B.lengthSq();if(t===0)return this.set(0,0,0);let i=B.dot(this)/t;return this.copy(B).multiplyScalar(i)}projectOnPlane(B){return Jd.copy(this).projectOnVector(B),this.sub(Jd)}reflect(B){return this.sub(Jd.copy(B).multiplyScalar(2*this.dot(B)))}angleTo(B){let t=Math.sqrt(this.lengthSq()*B.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(B)/t;return Math.acos(xt(i,-1,1))}distanceTo(B){return Math.sqrt(this.distanceToSquared(B))}distanceToSquared(B){let t=this.x-B.x,i=this.y-B.y,U=this.z-B.z;return t*t+i*i+U*U}manhattanDistanceTo(B){return Math.abs(this.x-B.x)+Math.abs(this.y-B.y)+Math.abs(this.z-B.z)}setFromSpherical(B){return this.setFromSphericalCoords(B.radius,B.phi,B.theta)}setFromSphericalCoords(B,t,i){let U=Math.sin(t)*B;return this.x=U*Math.sin(i),this.y=Math.cos(t)*B,this.z=U*Math.cos(i),this}setFromCylindrical(B){return this.setFromCylindricalCoords(B.radius,B.theta,B.y)}setFromCylindricalCoords(B,t,i){return this.x=B*Math.sin(t),this.y=i,this.z=B*Math.cos(t),this}setFromMatrixPosition(B){let t=B.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(B){let t=this.setFromMatrixColumn(B,0).length(),i=this.setFromMatrixColumn(B,1).length(),U=this.setFromMatrixColumn(B,2).length();return this.x=t,this.y=i,this.z=U,this}setFromMatrixColumn(B,t){return this.fromArray(B.elements,t*4)}setFromMatrix3Column(B,t){return this.fromArray(B.elements,t*3)}setFromEuler(B){return this.x=B._x,this.y=B._y,this.z=B._z,this}setFromColor(B){return this.x=B.r,this.y=B.g,this.z=B.b,this}equals(B){return B.x===this.x&&B.y===this.y&&B.z===this.z}fromArray(B,t=0){return this.x=B[t],this.y=B[t+1],this.z=B[t+2],this}toArray(B=[],t=0){return B[t]=this.x,B[t+1]=this.y,B[t+2]=this.z,B}fromBufferAttribute(B,t){return this.x=B.getX(t),this.y=B.getY(t),this.z=B.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let B=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(B),this.y=t,this.z=i*Math.sin(B),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jd=new F,qh=new Qt,rt=class{static{this.prototype.isMatrix3=!0}constructor(B,t,i,U,s,n,r,A,a){this.elements=[1,0,0,0,1,0,0,0,1],B!==void 0&&this.set(B,t,i,U,s,n,r,A,a)}set(B,t,i,U,s,n,r,A,a){let d=this.elements;return d[0]=B,d[1]=U,d[2]=r,d[3]=t,d[4]=s,d[5]=A,d[6]=i,d[7]=n,d[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(B){let t=this.elements,i=B.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(B,t,i){return B.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(B){let t=B.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(B){return this.multiplyMatrices(this,B)}premultiply(B){return this.multiplyMatrices(B,this)}multiplyMatrices(B,t){let i=B.elements,U=t.elements,s=this.elements,n=i[0],r=i[3],A=i[6],a=i[1],d=i[4],o=i[7],c=i[2],p=i[5],l=i[8],x=U[0],h=U[3],m=U[6],u=U[1],Z=U[4],I=U[7],M=U[2],R=U[5],k=U[8];return s[0]=n*x+r*u+A*M,s[3]=n*h+r*Z+A*R,s[6]=n*m+r*I+A*k,s[1]=a*x+d*u+o*M,s[4]=a*h+d*Z+o*R,s[7]=a*m+d*I+o*k,s[2]=c*x+p*u+l*M,s[5]=c*h+p*Z+l*R,s[8]=c*m+p*I+l*k,this}multiplyScalar(B){let t=this.elements;return t[0]*=B,t[3]*=B,t[6]*=B,t[1]*=B,t[4]*=B,t[7]*=B,t[2]*=B,t[5]*=B,t[8]*=B,this}determinant(){let B=this.elements,t=B[0],i=B[1],U=B[2],s=B[3],n=B[4],r=B[5],A=B[6],a=B[7],d=B[8];return t*n*d-t*r*a-i*s*d+i*r*A+U*s*a-U*n*A}invert(){let B=this.elements,t=B[0],i=B[1],U=B[2],s=B[3],n=B[4],r=B[5],A=B[6],a=B[7],d=B[8],o=d*n-r*a,c=r*A-d*s,p=a*s-n*A,l=t*o+i*c+U*p;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/l;return B[0]=o*x,B[1]=(U*a-d*i)*x,B[2]=(r*i-U*n)*x,B[3]=c*x,B[4]=(d*t-U*A)*x,B[5]=(U*s-r*t)*x,B[6]=p*x,B[7]=(i*A-a*t)*x,B[8]=(n*t-i*s)*x,this}transpose(){let B,t=this.elements;return B=t[1],t[1]=t[3],t[3]=B,B=t[2],t[2]=t[6],t[6]=B,B=t[5],t[5]=t[7],t[7]=B,this}getNormalMatrix(B){return this.setFromMatrix4(B).invert().transpose()}transposeIntoArray(B){let t=this.elements;return B[0]=t[0],B[1]=t[3],B[2]=t[6],B[3]=t[1],B[4]=t[4],B[5]=t[7],B[6]=t[2],B[7]=t[5],B[8]=t[8],this}setUvTransform(B,t,i,U,s,n,r){let A=Math.cos(s),a=Math.sin(s);return this.set(i*A,i*a,-i*(A*n+a*r)+n+B,-U*a,U*A,-U*(-a*n+A*r)+r+t,0,0,1),this}scale(B,t){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gd.makeScale(B,t)),this}rotate(B){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gd.makeRotation(-B)),this}translate(B,t){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gd.makeTranslation(B,t)),this}makeTranslation(B,t){return B.isVector2?this.set(1,0,B.x,0,1,B.y,0,0,1):this.set(1,0,B,0,1,t,0,0,1),this}makeRotation(B){let t=Math.cos(B),i=Math.sin(B);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(B,t){return this.set(B,0,0,0,t,0,0,0,1),this}equals(B){let t=this.elements,i=B.elements;for(let U=0;U<9;U++)if(t[U]!==i[U])return!1;return!0}fromArray(B,t=0){for(let i=0;i<9;i++)this.elements[i]=B[i+t];return this}toArray(B=[],t=0){let i=this.elements;return B[t]=i[0],B[t+1]=i[1],B[t+2]=i[2],B[t+3]=i[3],B[t+4]=i[4],B[t+5]=i[5],B[t+6]=i[6],B[t+7]=i[7],B[t+8]=i[8],B}clone(){return new this.constructor().fromArray(this.elements)}},Gd=new rt,fh=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y8(){let e={enabled:!0,workingColorSpace:yU,spaces:{},convert:function(U,s,n){return this.enabled===!1||s===n||!s||!n||(this.spaces[s].transfer===Nt&&(U.r=Le(U.r),U.g=Le(U.g),U.b=Le(U.b)),this.spaces[s].primaries!==this.spaces[n].primaries&&(U.applyMatrix3(this.spaces[s].toXYZ),U.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Nt&&(U.r=Ms(U.r),U.g=Ms(U.g),U.b=Ms(U.b))),U},workingToColorSpace:function(U,s){return this.convert(U,this.workingColorSpace,s)},colorSpaceToWorking:function(U,s){return this.convert(U,s,this.workingColorSpace)},getPrimaries:function(U){return this.spaces[U].primaries},getTransfer:function(U){return U===tU?Rn:this.spaces[U].transfer},getToneMappingMode:function(U){return this.spaces[U].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(U,s=this.workingColorSpace){return U.fromArray(this.spaces[s].luminanceCoefficients)},define:function(U){Object.assign(this.spaces,U)},_getMatrix:function(U,s,n){return U.copy(this.spaces[n].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(U){return this.spaces[U].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(U=this.workingColorSpace){return this.spaces[U].workingColorSpaceConfig.unpackColorSpace}},B=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[yU]:{primaries:B,whitePoint:i,transfer:Rn,toXYZ:fh,fromXYZ:Ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ki},outputColorSpaceConfig:{drawingBufferColorSpace:Ki}},[Ki]:{primaries:B,whitePoint:i,transfer:Nt,toXYZ:fh,fromXYZ:Ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ki}}}),e}var Rt=y8();function Le(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ms(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ds,$a=class{static getDataURL(B,t="image/png"){if(/^data:/i.test(B.src)||typeof HTMLCanvasElement>"u")return B.src;let i;if(B instanceof HTMLCanvasElement)i=B;else{ds===void 0&&(ds=Ss("canvas")),ds.width=B.width,ds.height=B.height;let U=ds.getContext("2d");B instanceof ImageData?U.putImageData(B,0,0):U.drawImage(B,0,0,B.width,B.height),i=ds}return i.toDataURL(t)}static sRGBToLinear(B){if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap){let t=Ss("canvas");t.width=B.width,t.height=B.height;let i=t.getContext("2d");i.drawImage(B,0,0,B.width,B.height);let U=i.getImageData(0,0,B.width,B.height),s=U.data;for(let n=0;n<s.length;n++)s[n]=Le(s[n]/255)*255;return i.putImageData(U,0,0),t}else if(B.data){let t=B.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Le(t[i]/255)*255):t[i]=Le(t[i]);return{data:t,width:B.width,height:B.height}}else return YB("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),B}},F8=0,Ks=class{constructor(B=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:F8++}),this.uuid=iU(),this.data=B,this.dataReady=!0,this.version=0}getSize(B){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?B.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?B.set(t.displayWidth,t.displayHeight,0):t!==null?B.set(t.width||0,t.height||0,t.depth||0):B.set(0,0,0),B}set needsUpdate(B){B===!0&&this.version++}toJSON(B){let t=B===void 0||typeof B=="string";if(!t&&B.images[this.uuid]!==void 0)return B.images[this.uuid];let i={uuid:this.uuid,url:""},U=this.data;if(U!==null){let s;if(Array.isArray(U)){s=[];for(let n=0,r=U.length;n<r;n++)U[n].isDataTexture?s.push(jd(U[n].image)):s.push(jd(U[n]))}else s=jd(U);i.url=s}return t||(B.images[this.uuid]=i),i}};function jd(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?$a.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(YB("Texture: Unable to serialize Texture."),{})}var O8=0,zd=new F,Ji=class e extends Ke{constructor(B=e.DEFAULT_IMAGE,t=e.DEFAULT_MAPPING,i=be,U=be,s=li,n=xe,r=ne,A=Oi,a=e.DEFAULT_ANISOTROPY,d=tU){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O8++}),this.uuid=iU(),this.name="",this.source=new Ks(B),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=U,this.magFilter=s,this.minFilter=n,this.anisotropy=a,this.format=r,this.internalFormat=null,this.type=A,this.offset=new pB(0,0),this.repeat=new pB(1,1),this.center=new pB(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(B&&B.depth&&B.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zd).x}get height(){return this.source.getSize(zd).y}get depth(){return this.source.getSize(zd).z}get image(){return this.source.data}set image(B){this.source.data=B}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(B,t){this.updateRanges.push({start:B,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(B){return this.name=B.name,this.source=B.source,this.mipmaps=B.mipmaps.slice(0),this.mapping=B.mapping,this.channel=B.channel,this.wrapS=B.wrapS,this.wrapT=B.wrapT,this.magFilter=B.magFilter,this.minFilter=B.minFilter,this.anisotropy=B.anisotropy,this.format=B.format,this.internalFormat=B.internalFormat,this.type=B.type,this.normalized=B.normalized,this.offset.copy(B.offset),this.repeat.copy(B.repeat),this.center.copy(B.center),this.rotation=B.rotation,this.matrixAutoUpdate=B.matrixAutoUpdate,this.matrix.copy(B.matrix),this.generateMipmaps=B.generateMipmaps,this.mipmapsAutoUpdate=B.mipmapsAutoUpdate,this.premultiplyAlpha=B.premultiplyAlpha,this.flipY=B.flipY,this.unpackAlignment=B.unpackAlignment,this.colorSpace=B.colorSpace,this.renderTarget=B.renderTarget,this.isRenderTargetTexture=B.isRenderTargetTexture,this.isPMREMTexture=B.isPMREMTexture,this.isArrayTexture=B.isArrayTexture,this.userData=JSON.parse(JSON.stringify(B.userData)),this.needsUpdate=!0,this}setValues(B){for(let t in B){let i=B[t];if(i===void 0){YB(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let U=this[t];if(U===void 0){YB(`Texture.setValues(): property '${t}' does not exist.`);continue}U&&i&&U.isVector2&&i.isVector2||U&&i&&U.isVector3&&i.isVector3||U&&i&&U.isMatrix3&&i.isMatrix3?U.copy(i):this[t]=i}}toJSON(B){let t=B===void 0||typeof B=="string";if(!t&&B.textures[this.uuid]!==void 0)return B.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(B).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(B.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(B){if(this.mapping!==Ko)return B;if(B.applyMatrix3(this.matrix),B.x<0||B.x>1)switch(this.wrapS){case fs:B.x=B.x-Math.floor(B.x);break;case be:B.x=B.x<0?0:1;break;case xa:Math.abs(Math.floor(B.x)%2)===1?B.x=Math.ceil(B.x)-B.x:B.x=B.x-Math.floor(B.x);break}if(B.y<0||B.y>1)switch(this.wrapT){case fs:B.y=B.y-Math.floor(B.y);break;case be:B.y=B.y<0?0:1;break;case xa:Math.abs(Math.floor(B.y)%2)===1?B.y=Math.ceil(B.y)-B.y:B.y=B.y-Math.floor(B.y);break}return this.flipY&&(B.y=1-B.y),B}set needsUpdate(B){B===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(B){B===!0&&this.pmremVersion++}};Ji.DEFAULT_IMAGE=null;Ji.DEFAULT_MAPPING=Ko;Ji.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(B=0,t=0,i=0,U=1){this.x=B,this.y=t,this.z=i,this.w=U}get width(){return this.z}set width(B){this.z=B}get height(){return this.w}set height(B){this.w=B}set(B,t,i,U){return this.x=B,this.y=t,this.z=i,this.w=U,this}setScalar(B){return this.x=B,this.y=B,this.z=B,this.w=B,this}setX(B){return this.x=B,this}setY(B){return this.y=B,this}setZ(B){return this.z=B,this}setW(B){return this.w=B,this}setComponent(B,t){switch(B){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+B)}return this}getComponent(B){switch(B){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+B)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(B){return this.x=B.x,this.y=B.y,this.z=B.z,this.w=B.w!==void 0?B.w:1,this}add(B){return this.x+=B.x,this.y+=B.y,this.z+=B.z,this.w+=B.w,this}addScalar(B){return this.x+=B,this.y+=B,this.z+=B,this.w+=B,this}addVectors(B,t){return this.x=B.x+t.x,this.y=B.y+t.y,this.z=B.z+t.z,this.w=B.w+t.w,this}addScaledVector(B,t){return this.x+=B.x*t,this.y+=B.y*t,this.z+=B.z*t,this.w+=B.w*t,this}sub(B){return this.x-=B.x,this.y-=B.y,this.z-=B.z,this.w-=B.w,this}subScalar(B){return this.x-=B,this.y-=B,this.z-=B,this.w-=B,this}subVectors(B,t){return this.x=B.x-t.x,this.y=B.y-t.y,this.z=B.z-t.z,this.w=B.w-t.w,this}multiply(B){return this.x*=B.x,this.y*=B.y,this.z*=B.z,this.w*=B.w,this}multiplyScalar(B){return this.x*=B,this.y*=B,this.z*=B,this.w*=B,this}applyMatrix4(B){let t=this.x,i=this.y,U=this.z,s=this.w,n=B.elements;return this.x=n[0]*t+n[4]*i+n[8]*U+n[12]*s,this.y=n[1]*t+n[5]*i+n[9]*U+n[13]*s,this.z=n[2]*t+n[6]*i+n[10]*U+n[14]*s,this.w=n[3]*t+n[7]*i+n[11]*U+n[15]*s,this}divide(B){return this.x/=B.x,this.y/=B.y,this.z/=B.z,this.w/=B.w,this}divideScalar(B){return this.multiplyScalar(1/B)}setAxisAngleFromQuaternion(B){this.w=2*Math.acos(B.w);let t=Math.sqrt(1-B.w*B.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=B.x/t,this.y=B.y/t,this.z=B.z/t),this}setAxisAngleFromRotationMatrix(B){let t,i,U,s,A=B.elements,a=A[0],d=A[4],o=A[8],c=A[1],p=A[5],l=A[9],x=A[2],h=A[6],m=A[10];if(Math.abs(d-c)<.01&&Math.abs(o-x)<.01&&Math.abs(l-h)<.01){if(Math.abs(d+c)<.1&&Math.abs(o+x)<.1&&Math.abs(l+h)<.1&&Math.abs(a+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let Z=(a+1)/2,I=(p+1)/2,M=(m+1)/2,R=(d+c)/4,k=(o+x)/4,$=(l+h)/4;return Z>I&&Z>M?Z<.01?(i=0,U=.707106781,s=.707106781):(i=Math.sqrt(Z),U=R/i,s=k/i):I>M?I<.01?(i=.707106781,U=0,s=.707106781):(U=Math.sqrt(I),i=R/U,s=$/U):M<.01?(i=.707106781,U=.707106781,s=0):(s=Math.sqrt(M),i=k/s,U=$/s),this.set(i,U,s,t),this}let u=Math.sqrt((h-l)*(h-l)+(o-x)*(o-x)+(c-d)*(c-d));return Math.abs(u)<.001&&(u=1),this.x=(h-l)/u,this.y=(o-x)/u,this.z=(c-d)/u,this.w=Math.acos((a+p+m-1)/2),this}setFromMatrixPosition(B){let t=B.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(B){return this.x=Math.min(this.x,B.x),this.y=Math.min(this.y,B.y),this.z=Math.min(this.z,B.z),this.w=Math.min(this.w,B.w),this}max(B){return this.x=Math.max(this.x,B.x),this.y=Math.max(this.y,B.y),this.z=Math.max(this.z,B.z),this.w=Math.max(this.w,B.w),this}clamp(B,t){return this.x=xt(this.x,B.x,t.x),this.y=xt(this.y,B.y,t.y),this.z=xt(this.z,B.z,t.z),this.w=xt(this.w,B.w,t.w),this}clampScalar(B,t){return this.x=xt(this.x,B,t),this.y=xt(this.y,B,t),this.z=xt(this.z,B,t),this.w=xt(this.w,B,t),this}clampLength(B,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,B,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(B){return this.x*B.x+this.y*B.y+this.z*B.z+this.w*B.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(B){return this.normalize().multiplyScalar(B)}lerp(B,t){return this.x+=(B.x-this.x)*t,this.y+=(B.y-this.y)*t,this.z+=(B.z-this.z)*t,this.w+=(B.w-this.w)*t,this}lerpVectors(B,t,i){return this.x=B.x+(t.x-B.x)*i,this.y=B.y+(t.y-B.y)*i,this.z=B.z+(t.z-B.z)*i,this.w=B.w+(t.w-B.w)*i,this}equals(B){return B.x===this.x&&B.y===this.y&&B.z===this.z&&B.w===this.w}fromArray(B,t=0){return this.x=B[t],this.y=B[t+1],this.z=B[t+2],this.w=B[t+3],this}toArray(B=[],t=0){return B[t]=this.x,B[t+1]=this.y,B[t+2]=this.z,B[t+3]=this.w,B}fromBufferAttribute(B,t){return this.x=B.getX(t),this.y=B.getY(t),this.z=B.getZ(t),this.w=B.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ra=class extends Ke{constructor(B=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=B,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,B,t),this.scissorTest=!1,this.viewport=new ft(0,0,B,t),this.textures=[];let U=i.count;for(let s=0;s<U;s++)this.textures[s]=new Ji({width:B,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(B={}){let t={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};B.mapping!==void 0&&(t.mapping=B.mapping),B.wrapS!==void 0&&(t.wrapS=B.wrapS),B.wrapT!==void 0&&(t.wrapT=B.wrapT),B.wrapR!==void 0&&(t.wrapR=B.wrapR),B.magFilter!==void 0&&(t.magFilter=B.magFilter),B.minFilter!==void 0&&(t.minFilter=B.minFilter),B.format!==void 0&&(t.format=B.format),B.type!==void 0&&(t.type=B.type),B.anisotropy!==void 0&&(t.anisotropy=B.anisotropy),B.colorSpace!==void 0&&(t.colorSpace=B.colorSpace),B.flipY!==void 0&&(t.flipY=B.flipY),B.generateMipmaps!==void 0&&(t.generateMipmaps=B.generateMipmaps),B.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=B.mipmapsAutoUpdate),B.internalFormat!==void 0&&(t.internalFormat=B.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(B){this.textures[0]=B}set depthTexture(B){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),B!==null&&B.renderTarget===null&&(B.renderTarget=this),this._depthTexture=B}get depthTexture(){return this._depthTexture}setSize(B,t,i=1){if(this.width!==B||this.height!==t||this.depth!==i){this.width=B,this.height=t,this.depth=i;for(let U=0,s=this.textures.length;U<s;U++)this.textures[U].image.width=B,this.textures[U].image.height=t,this.textures[U].image.depth=i,this.textures[U].isData3DTexture!==!0&&(this.textures[U].isArrayTexture=this.textures[U].image.depth>1);this.dispose()}this.viewport.set(0,0,B,t),this.scissor.set(0,0,B,t)}clone(){return new this.constructor().copy(this)}copy(B){this.width=B.width,this.height=B.height,this.depth=B.depth,this.scissor.copy(B.scissor),this.scissorTest=B.scissorTest,this.viewport.copy(B.viewport),this.textures.length=0;for(let t=0,i=B.textures.length;t<i;t++){this.textures[t]=B.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let U=Object.assign({},B.textures[t].image);this.textures[t].source=new Ks(U)}if(this.depthBuffer=B.depthBuffer,this.stencilBuffer=B.stencilBuffer,this.resolveColorBuffer=B.resolveColorBuffer,this.resolveDepthBuffer=B.resolveDepthBuffer,this.resolveStencilBuffer=B.resolveStencilBuffer,this.storeMultisampledColorBuffer=B.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=B.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=B.storeMultisampledStencilBuffer,B.depthTexture!==null)if(B.depthTexture.renderTarget===B){let t=B.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=B.depthTexture;else this.depthTexture=null;return this.samples=B.samples,this.multiview=B.multiview,this.useArrayDepthTexture=B.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends Ra{constructor(B=1,t=1,i={}){super(B,t,i),this.isWebGLRenderTarget=!0}},gn=class extends Ji{constructor(B=null,t=1,i=1,U=1){super(null),this.isDataArrayTexture=!0,this.image={data:B,width:t,height:i,depth:U},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=be,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(B){return super.copy(B),this.wrapR=B.wrapR,this}addLayerUpdate(B){this.layerUpdates.add(B)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends Ji{constructor(B=null,t=1,i=1,U=1){super(null),this.isData3DTexture=!0,this.image={data:B,width:t,height:i,depth:U},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=be,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(B){return super.copy(B),this.wrapR=B.wrapR,this}};var Ut=class e{static{this.prototype.isMatrix4=!0}constructor(B,t,i,U,s,n,r,A,a,d,o,c,p,l,x,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],B!==void 0&&this.set(B,t,i,U,s,n,r,A,a,d,o,c,p,l,x,h)}set(B,t,i,U,s,n,r,A,a,d,o,c,p,l,x,h){let m=this.elements;return m[0]=B,m[4]=t,m[8]=i,m[12]=U,m[1]=s,m[5]=n,m[9]=r,m[13]=A,m[2]=a,m[6]=d,m[10]=o,m[14]=c,m[3]=p,m[7]=l,m[11]=x,m[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(B){let t=this.elements,i=B.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(B){let t=this.elements,i=B.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(B){let t=B.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(B,t,i){return this.determinantAffine()===0?(B.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(B.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(B,t,i){return this.set(B.x,t.x,i.x,0,B.y,t.y,i.y,0,B.z,t.z,i.z,0,0,0,0,1),this}extractRotation(B){if(B.determinantAffine()===0)return this.identity();let t=this.elements,i=B.elements,U=1/os.setFromMatrixColumn(B,0).length(),s=1/os.setFromMatrixColumn(B,1).length(),n=1/os.setFromMatrixColumn(B,2).length();return t[0]=i[0]*U,t[1]=i[1]*U,t[2]=i[2]*U,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*n,t[9]=i[9]*n,t[10]=i[10]*n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(B){let t=this.elements,i=B.x,U=B.y,s=B.z,n=Math.cos(i),r=Math.sin(i),A=Math.cos(U),a=Math.sin(U),d=Math.cos(s),o=Math.sin(s);if(B.order==="XYZ"){let c=n*d,p=n*o,l=r*d,x=r*o;t[0]=A*d,t[4]=-A*o,t[8]=a,t[1]=p+l*a,t[5]=c-x*a,t[9]=-r*A,t[2]=x-c*a,t[6]=l+p*a,t[10]=n*A}else if(B.order==="YXZ"){let c=A*d,p=A*o,l=a*d,x=a*o;t[0]=c+x*r,t[4]=l*r-p,t[8]=n*a,t[1]=n*o,t[5]=n*d,t[9]=-r,t[2]=p*r-l,t[6]=x+c*r,t[10]=n*A}else if(B.order==="ZXY"){let c=A*d,p=A*o,l=a*d,x=a*o;t[0]=c-x*r,t[4]=-n*o,t[8]=l+p*r,t[1]=p+l*r,t[5]=n*d,t[9]=x-c*r,t[2]=-n*a,t[6]=r,t[10]=n*A}else if(B.order==="ZYX"){let c=n*d,p=n*o,l=r*d,x=r*o;t[0]=A*d,t[4]=l*a-p,t[8]=c*a+x,t[1]=A*o,t[5]=x*a+c,t[9]=p*a-l,t[2]=-a,t[6]=r*A,t[10]=n*A}else if(B.order==="YZX"){let c=n*A,p=n*a,l=r*A,x=r*a;t[0]=A*d,t[4]=x-c*o,t[8]=l*o+p,t[1]=o,t[5]=n*d,t[9]=-r*d,t[2]=-a*d,t[6]=p*o+l,t[10]=c-x*o}else if(B.order==="XZY"){let c=n*A,p=n*a,l=r*A,x=r*a;t[0]=A*d,t[4]=-o,t[8]=a*d,t[1]=c*o+x,t[5]=n*d,t[9]=p*o-l,t[2]=l*o-p,t[6]=r*d,t[10]=x*o+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(B){return this.compose(W8,B,v8)}lookAt(B,t,i){let U=this.elements;return Ei.subVectors(B,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),hU.crossVectors(i,Ei),hU.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),hU.crossVectors(i,Ei)),hU.normalize(),_r.crossVectors(Ei,hU),U[0]=hU.x,U[4]=_r.x,U[8]=Ei.x,U[1]=hU.y,U[5]=_r.y,U[9]=Ei.y,U[2]=hU.z,U[6]=_r.z,U[10]=Ei.z,this}multiply(B){return this.multiplyMatrices(this,B)}premultiply(B){return this.multiplyMatrices(B,this)}multiplyMatrices(B,t){let i=B.elements,U=t.elements,s=this.elements,n=i[0],r=i[4],A=i[8],a=i[12],d=i[1],o=i[5],c=i[9],p=i[13],l=i[2],x=i[6],h=i[10],m=i[14],u=i[3],Z=i[7],I=i[11],M=i[15],R=U[0],k=U[4],$=U[8],q=U[12],g=U[1],f=U[5],K=U[9],N=U[13],b=U[2],O=U[6],G=U[10],j=U[14],v=U[3],z=U[7],y=U[11],H=U[15];return s[0]=n*R+r*g+A*b+a*v,s[4]=n*k+r*f+A*O+a*z,s[8]=n*$+r*K+A*G+a*y,s[12]=n*q+r*N+A*j+a*H,s[1]=d*R+o*g+c*b+p*v,s[5]=d*k+o*f+c*O+p*z,s[9]=d*$+o*K+c*G+p*y,s[13]=d*q+o*N+c*j+p*H,s[2]=l*R+x*g+h*b+m*v,s[6]=l*k+x*f+h*O+m*z,s[10]=l*$+x*K+h*G+m*y,s[14]=l*q+x*N+h*j+m*H,s[3]=u*R+Z*g+I*b+M*v,s[7]=u*k+Z*f+I*O+M*z,s[11]=u*$+Z*K+I*G+M*y,s[15]=u*q+Z*N+I*j+M*H,this}multiplyScalar(B){let t=this.elements;return t[0]*=B,t[4]*=B,t[8]*=B,t[12]*=B,t[1]*=B,t[5]*=B,t[9]*=B,t[13]*=B,t[2]*=B,t[6]*=B,t[10]*=B,t[14]*=B,t[3]*=B,t[7]*=B,t[11]*=B,t[15]*=B,this}determinant(){let B=this.elements,t=B[0],i=B[4],U=B[8],s=B[12],n=B[1],r=B[5],A=B[9],a=B[13],d=B[2],o=B[6],c=B[10],p=B[14],l=B[3],x=B[7],h=B[11],m=B[15],u=A*p-a*c,Z=r*p-a*o,I=r*c-A*o,M=n*p-a*d,R=n*c-A*d,k=n*o-r*d;return t*(x*u-h*Z+m*I)-i*(l*u-h*M+m*R)+U*(l*Z-x*M+m*k)-s*(l*I-x*R+h*k)}determinantAffine(){let B=this.elements,t=B[0],i=B[4],U=B[8],s=B[1],n=B[5],r=B[9],A=B[2],a=B[6],d=B[10];return t*(n*d-r*a)-i*(s*d-r*A)+U*(s*a-n*A)}transpose(){let B=this.elements,t;return t=B[1],B[1]=B[4],B[4]=t,t=B[2],B[2]=B[8],B[8]=t,t=B[6],B[6]=B[9],B[9]=t,t=B[3],B[3]=B[12],B[12]=t,t=B[7],B[7]=B[13],B[13]=t,t=B[11],B[11]=B[14],B[14]=t,this}setPosition(B,t,i){let U=this.elements;return B.isVector3?(U[12]=B.x,U[13]=B.y,U[14]=B.z):(U[12]=B,U[13]=t,U[14]=i),this}invert(){let B=this.elements,t=B[0],i=B[1],U=B[2],s=B[3],n=B[4],r=B[5],A=B[6],a=B[7],d=B[8],o=B[9],c=B[10],p=B[11],l=B[12],x=B[13],h=B[14],m=B[15],u=t*r-i*n,Z=t*A-U*n,I=t*a-s*n,M=i*A-U*r,R=i*a-s*r,k=U*a-s*A,$=d*x-o*l,q=d*h-c*l,g=d*m-p*l,f=o*h-c*x,K=o*m-p*x,N=c*m-p*h,b=u*N-Z*K+I*f+M*g-R*q+k*$;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/b;return B[0]=(r*N-A*K+a*f)*O,B[1]=(U*K-i*N-s*f)*O,B[2]=(x*k-h*R+m*M)*O,B[3]=(c*R-o*k-p*M)*O,B[4]=(A*g-n*N-a*q)*O,B[5]=(t*N-U*g+s*q)*O,B[6]=(h*I-l*k-m*Z)*O,B[7]=(d*k-c*I+p*Z)*O,B[8]=(n*K-r*g+a*$)*O,B[9]=(i*g-t*K-s*$)*O,B[10]=(l*R-x*I+m*u)*O,B[11]=(o*I-d*R-p*u)*O,B[12]=(r*q-n*f-A*$)*O,B[13]=(t*f-i*q+U*$)*O,B[14]=(x*Z-l*M-h*u)*O,B[15]=(d*M-o*Z+c*u)*O,this}scale(B){let t=this.elements,i=B.x,U=B.y,s=B.z;return t[0]*=i,t[4]*=U,t[8]*=s,t[1]*=i,t[5]*=U,t[9]*=s,t[2]*=i,t[6]*=U,t[10]*=s,t[3]*=i,t[7]*=U,t[11]*=s,this}getMaxScaleOnAxis(){let B=this.elements,t=B[0]*B[0]+B[1]*B[1]+B[2]*B[2],i=B[4]*B[4]+B[5]*B[5]+B[6]*B[6],U=B[8]*B[8]+B[9]*B[9]+B[10]*B[10];return Math.sqrt(Math.max(t,i,U))}makeTranslation(B,t,i){return B.isVector3?this.set(1,0,0,B.x,0,1,0,B.y,0,0,1,B.z,0,0,0,1):this.set(1,0,0,B,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(B){let t=Math.cos(B),i=Math.sin(B);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(B){let t=Math.cos(B),i=Math.sin(B);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(B){let t=Math.cos(B),i=Math.sin(B);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(B,t){let i=Math.cos(t),U=Math.sin(t),s=1-i,n=B.x,r=B.y,A=B.z,a=s*n,d=s*r;return this.set(a*n+i,a*r-U*A,a*A+U*r,0,a*r+U*A,d*r+i,d*A-U*n,0,a*A-U*r,d*A+U*n,s*A*A+i,0,0,0,0,1),this}makeScale(B,t,i){return this.set(B,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(B,t,i,U,s,n){return this.set(1,i,s,0,B,1,n,0,t,U,1,0,0,0,0,1),this}compose(B,t,i){let U=this.elements,s=t._x,n=t._y,r=t._z,A=t._w,a=s+s,d=n+n,o=r+r,c=s*a,p=s*d,l=s*o,x=n*d,h=n*o,m=r*o,u=A*a,Z=A*d,I=A*o,M=i.x,R=i.y,k=i.z;return U[0]=(1-(x+m))*M,U[1]=(p+I)*M,U[2]=(l-Z)*M,U[3]=0,U[4]=(p-I)*R,U[5]=(1-(c+m))*R,U[6]=(h+u)*R,U[7]=0,U[8]=(l+Z)*k,U[9]=(h-u)*k,U[10]=(1-(c+x))*k,U[11]=0,U[12]=B.x,U[13]=B.y,U[14]=B.z,U[15]=1,this}decompose(B,t,i){let U=this.elements;B.x=U[12],B.y=U[13],B.z=U[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let n=os.set(U[0],U[1],U[2]).length(),r=os.set(U[4],U[5],U[6]).length(),A=os.set(U[8],U[9],U[10]).length();s<0&&(n=-n),ce.copy(this);let a=1/n,d=1/r,o=1/A;return ce.elements[0]*=a,ce.elements[1]*=a,ce.elements[2]*=a,ce.elements[4]*=d,ce.elements[5]*=d,ce.elements[6]*=d,ce.elements[8]*=o,ce.elements[9]*=o,ce.elements[10]*=o,t.setFromRotationMatrix(ce),i.x=n,i.y=r,i.z=A,this}makePerspective(B,t,i,U,s,n,r=ie,A=!1){let a=this.elements,d=2*s/(t-B),o=2*s/(i-U),c=(t+B)/(t-B),p=(i+U)/(i-U),l,x;if(A)l=s/(n-s),x=n*s/(n-s);else if(r===ie)l=-(n+s)/(n-s),x=-2*n*s/(n-s);else if(r===Cs)l=-n/(n-s),x=-n*s/(n-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return a[0]=d,a[4]=0,a[8]=c,a[12]=0,a[1]=0,a[5]=o,a[9]=p,a[13]=0,a[2]=0,a[6]=0,a[10]=l,a[14]=x,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(B,t,i,U,s,n,r=ie,A=!1){let a=this.elements,d=2/(t-B),o=2/(i-U),c=-(t+B)/(t-B),p=-(i+U)/(i-U),l,x;if(A)l=1/(n-s),x=n/(n-s);else if(r===ie)l=-2/(n-s),x=-(n+s)/(n-s);else if(r===Cs)l=-1/(n-s),x=-s/(n-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return a[0]=d,a[4]=0,a[8]=0,a[12]=c,a[1]=0,a[5]=o,a[9]=0,a[13]=p,a[2]=0,a[6]=0,a[10]=l,a[14]=x,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(B){let t=this.elements,i=B.elements;for(let U=0;U<16;U++)if(t[U]!==i[U])return!1;return!0}fromArray(B,t=0){for(let i=0;i<16;i++)this.elements[i]=B[i+t];return this}toArray(B=[],t=0){let i=this.elements;return B[t]=i[0],B[t+1]=i[1],B[t+2]=i[2],B[t+3]=i[3],B[t+4]=i[4],B[t+5]=i[5],B[t+6]=i[6],B[t+7]=i[7],B[t+8]=i[8],B[t+9]=i[9],B[t+10]=i[10],B[t+11]=i[11],B[t+12]=i[12],B[t+13]=i[13],B[t+14]=i[14],B[t+15]=i[15],B}},os=new F,ce=new Ut,W8=new F(0,0,0),v8=new F(1,1,1),hU=new F,_r=new F,Ei=new F,Sh=new Ut,bh=new Qt,mi=class e{constructor(B=0,t=0,i=0,U=e.DEFAULT_ORDER){this.isEuler=!0,this._x=B,this._y=t,this._z=i,this._order=U}get x(){return this._x}set x(B){this._x=B,this._onChangeCallback()}get y(){return this._y}set y(B){this._y=B,this._onChangeCallback()}get z(){return this._z}set z(B){this._z=B,this._onChangeCallback()}get order(){return this._order}set order(B){this._order=B,this._onChangeCallback()}set(B,t,i,U=this._order){return this._x=B,this._y=t,this._z=i,this._order=U,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(B){return this._x=B._x,this._y=B._y,this._z=B._z,this._order=B._order,this._onChangeCallback(),this}setFromRotationMatrix(B,t=this._order,i=!0){let U=B.elements,s=U[0],n=U[4],r=U[8],A=U[1],a=U[5],d=U[9],o=U[2],c=U[6],p=U[10];switch(t){case"XYZ":this._y=Math.asin(xt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(c,a),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(A,a)):(this._y=Math.atan2(-o,s),this._z=0);break;case"ZXY":this._x=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-o,p),this._z=Math.atan2(-n,a)):(this._y=0,this._z=Math.atan2(A,s));break;case"ZYX":this._y=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(A,s)):(this._x=0,this._z=Math.atan2(-n,a));break;case"YZX":this._z=Math.asin(xt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-d,a),this._y=Math.atan2(-o,s)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-xt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(c,a),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:YB("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(B,t,i){return Sh.makeRotationFromQuaternion(B),this.setFromRotationMatrix(Sh,t,i)}setFromVector3(B,t=this._order){return this.set(B.x,B.y,B.z,t)}reorder(B){return bh.setFromEuler(this),this.setFromQuaternion(bh,B)}equals(B){return B._x===this._x&&B._y===this._y&&B._z===this._z&&B._order===this._order}fromArray(B){return this._x=B[0],this._y=B[1],this._z=B[2],B[3]!==void 0&&(this._order=B[3]),this._onChangeCallback(),this}toArray(B=[],t=0){return B[t]=this._x,B[t+1]=this._y,B[t+2]=this._z,B[t+3]=this._order,B}_onChange(B){return this._onChangeCallback=B,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(B){this.mask=(1<<B|0)>>>0}enable(B){this.mask|=1<<B|0}enableAll(){this.mask=-1}toggle(B){this.mask^=1<<B|0}disable(B){this.mask&=~(1<<B|0)}disableAll(){this.mask=0}test(B){return(this.mask&B.mask)!==0}isEnabled(B){return(this.mask&(1<<B|0))!==0}},H8=0,Kh=new F,cs=new Qt,ve=new Ut,Xr=new F,on=new F,E8=new F,T8=new Qt,Nh=new F(1,0,0),Jh=new F(0,1,0),Gh=new F(0,0,1),jh={type:"added"},V8={type:"removed"},hs={type:"childadded",child:null},_d={type:"childremoved",child:null},Dt=class e extends Ke{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H8++}),this.uuid=iU(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let B=new F,t=new mi,i=new Qt,U=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function n(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:B},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:U},modelViewMatrix:{value:new Ut},normalMatrix:{value:new rt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(B){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(B),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(B){return this.quaternion.premultiply(B),this}setRotationFromAxisAngle(B,t){this.quaternion.setFromAxisAngle(B,t)}setRotationFromEuler(B){this.quaternion.setFromEuler(B,!0)}setRotationFromMatrix(B){this.quaternion.setFromRotationMatrix(B)}setRotationFromQuaternion(B){this.quaternion.copy(B)}rotateOnAxis(B,t){return cs.setFromAxisAngle(B,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(B,t){return cs.setFromAxisAngle(B,t),this.quaternion.premultiply(cs),this}rotateX(B){return this.rotateOnAxis(Nh,B)}rotateY(B){return this.rotateOnAxis(Jh,B)}rotateZ(B){return this.rotateOnAxis(Gh,B)}translateOnAxis(B,t){return Kh.copy(B).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(t)),this}translateX(B){return this.translateOnAxis(Nh,B)}translateY(B){return this.translateOnAxis(Jh,B)}translateZ(B){return this.translateOnAxis(Gh,B)}localToWorld(B){return this.updateWorldMatrix(!0,!1),B.applyMatrix4(this.matrixWorld)}worldToLocal(B){return this.updateWorldMatrix(!0,!1),B.applyMatrix4(ve.copy(this.matrixWorld).invert())}lookAt(B,t,i){B.isVector3?Xr.copy(B):Xr.set(B,t,i);let U=this.parent;this.updateWorldMatrix(!0,!1),on.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ve.lookAt(on,Xr,this.up):ve.lookAt(Xr,on,this.up),this.quaternion.setFromRotationMatrix(ve),U&&(ve.extractRotation(U.matrixWorld),cs.setFromRotationMatrix(ve),this.quaternion.premultiply(cs.invert()))}add(B){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return B===this?(it("Object3D.add: object can't be added as a child of itself.",B),this):(B&&B.isObject3D?(B.removeFromParent(),B.parent=this,this.children.push(B),B.dispatchEvent(jh),hs.child=B,this.dispatchEvent(hs),hs.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",B),this)}remove(B){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(B);return t!==-1&&(B.parent=null,this.children.splice(t,1),B.dispatchEvent(V8),_d.child=B,this.dispatchEvent(_d),_d.child=null),this}removeFromParent(){let B=this.parent;return B!==null&&B.remove(this),this}clear(){return this.remove(...this.children)}attach(B){return this.updateWorldMatrix(!0,!1),ve.copy(this.matrixWorld).invert(),B.parent!==null&&(B.parent.updateWorldMatrix(!0,!1),ve.multiply(B.parent.matrixWorld)),B.applyMatrix4(ve),B.removeFromParent(),B.parent=this,this.children.push(B),B.updateWorldMatrix(!1,!0),B.dispatchEvent(jh),hs.child=B,this.dispatchEvent(hs),hs.child=null,this}getObjectById(B){return this.getObjectByProperty("id",B)}getObjectByName(B){return this.getObjectByProperty("name",B)}getObjectByProperty(B,t){if(this[B]===t)return this;for(let i=0,U=this.children.length;i<U;i++){let n=this.children[i].getObjectByProperty(B,t);if(n!==void 0)return n}}getObjectsByProperty(B,t,i=[]){this[B]===t&&i.push(this);let U=this.children;for(let s=0,n=U.length;s<n;s++)U[s].getObjectsByProperty(B,t,i);return i}getWorldPosition(B){return this.updateWorldMatrix(!0,!1),B.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(B){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(on,B,E8),B}getWorldScale(B){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(on,T8,B),B}getWorldDirection(B){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return B.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(B){B(this);let t=this.children;for(let i=0,U=t.length;i<U;i++)t[i].traverse(B)}traverseVisible(B){if(this.visible===!1)return;B(this);let t=this.children;for(let i=0,U=t.length;i<U;i++)t[i].traverseVisible(B)}traverseAncestors(B){let t=this.parent;t!==null&&(B(t),t.traverseAncestors(B))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let B=this.pivot;if(B!==null){let t=B.x,i=B.y,U=B.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*U,s[13]+=i-s[1]*t-s[5]*i-s[9]*U,s[14]+=U-s[2]*t-s[6]*i-s[10]*U}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(B){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||B)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,B=!0);let t=this.children;for(let i=0,U=t.length;i<U;i++)t[i].updateMatrixWorld(B)}updateWorldMatrix(B,t,i=!1){let U=this.parent;if(B===!0&&U!==null&&U.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let n=0,r=s.length;n<r;n++)s[n].updateWorldMatrix(!1,!0,i)}}toJSON(B){let t=B===void 0||typeof B=="string",i={};t&&(B={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let U={};U.uuid=this.uuid,U.type=this.type,U.name=this.name,U.castShadow=this.castShadow,U.receiveShadow=this.receiveShadow,U.visible=this.visible,U.frustumCulled=this.frustumCulled,U.renderOrder=this.renderOrder,U.static=this.static,U.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(U.userData=this.userData),U.layers=this.layers.mask,U.matrix=this.matrix.toArray(),U.up=this.up.toArray(),this.pivot!==null&&(U.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(U.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(U.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(U.type="InstancedMesh",U.count=this.count,U.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(U.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(U.type="BatchedMesh",U.perObjectFrustumCulled=this.perObjectFrustumCulled,U.sortObjects=this.sortObjects,U.drawRanges=this._drawRanges,U.reservedRanges=this._reservedRanges,U.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),U.instanceInfo=this._instanceInfo.map(r=>({...r})),U.availableInstanceIds=this._availableInstanceIds.slice(),U.availableGeometryIds=this._availableGeometryIds.slice(),U.nextIndexStart=this._nextIndexStart,U.nextVertexStart=this._nextVertexStart,U.geometryCount=this._geometryCount,U.maxInstanceCount=this._maxInstanceCount,U.maxVertexCount=this._maxVertexCount,U.maxIndexCount=this._maxIndexCount,U.geometryInitialized=this._geometryInitialized,U.matricesTexture=this._matricesTexture.toJSON(B),U.indirectTexture=this._indirectTexture.toJSON(B),this._colorsTexture!==null&&(U.colorsTexture=this._colorsTexture.toJSON(B)),this.boundingSphere!==null&&(U.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(U.boundingBox=this.boundingBox.toJSON()));function s(r,A){return r[A.uuid]===void 0&&(r[A.uuid]=A.toJSON(B)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?U.background=this.background.toJSON():this.background.isTexture&&(U.background=this.background.toJSON(B).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(U.environment=this.environment.toJSON(B).uuid);else if(this.isMesh||this.isLine||this.isPoints){U.geometry=s(B.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let A=r.shapes;if(Array.isArray(A))for(let a=0,d=A.length;a<d;a++){let o=A[a];s(B.shapes,o)}else s(B.shapes,A)}}if(this.isSkinnedMesh&&(U.bindMode=this.bindMode,U.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(B.skeletons,this.skeleton),U.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let A=0,a=this.material.length;A<a;A++)r.push(s(B.materials,this.material[A]));U.material=r}else U.material=s(B.materials,this.material);if(this.children.length>0){U.children=[];for(let r=0;r<this.children.length;r++)U.children.push(this.children[r].toJSON(B).object)}if(this.animations.length>0){U.animations=[];for(let r=0;r<this.animations.length;r++){let A=this.animations[r];U.animations.push(s(B.animations,A))}}if(t){let r=n(B.geometries),A=n(B.materials),a=n(B.textures),d=n(B.images),o=n(B.shapes),c=n(B.skeletons),p=n(B.animations),l=n(B.nodes);r.length>0&&(i.geometries=r),A.length>0&&(i.materials=A),a.length>0&&(i.textures=a),d.length>0&&(i.images=d),o.length>0&&(i.shapes=o),c.length>0&&(i.skeletons=c),p.length>0&&(i.animations=p),l.length>0&&(i.nodes=l)}return i.object=U,i;function n(r){let A=[];for(let a in r){let d=r[a];delete d.metadata,A.push(d)}return A}}clone(B){return new this.constructor().copy(this,B)}copy(B,t=!0){if(this.name=B.name,this.up.copy(B.up),this.position.copy(B.position),this.rotation.order=B.rotation.order,this.quaternion.copy(B.quaternion),this.scale.copy(B.scale),this.pivot=B.pivot!==null?B.pivot.clone():null,this.matrix.copy(B.matrix),this.matrixWorld.copy(B.matrixWorld),this.matrixAutoUpdate=B.matrixAutoUpdate,this.matrixWorldAutoUpdate=B.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=B.matrixWorldNeedsUpdate,this.layers.mask=B.layers.mask,this.visible=B.visible,this.castShadow=B.castShadow,this.receiveShadow=B.receiveShadow,this.frustumCulled=B.frustumCulled,this.renderOrder=B.renderOrder,this.static=B.static,this.animations=B.animations.slice(),this.userData=JSON.parse(JSON.stringify(B.userData)),t===!0)for(let i=0;i<B.children.length;i++){let U=B.children[i];this.add(U.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Dt.DEFAULT_UP=new F(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ut=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},L8={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(B){return this._targetRay!==null&&this._targetRay.dispatchEvent(B),this._grip!==null&&this._grip.dispatchEvent(B),this._hand!==null&&this._hand.dispatchEvent(B),this}connect(B){if(B&&B.hand){let t=this._hand;if(t)for(let i of B.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:B}),this}disconnect(B){return this.dispatchEvent({type:"disconnected",data:B}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(B,t,i){let U=null,s=null,n=null,r=this._targetRay,A=this._grip,a=this._hand;if(B&&t.session.visibilityState!=="visible-blurred"){if(a&&B.hand){n=!0;for(let x of B.hand.values()){let h=t.getJointPose(x,i),m=this._getHandJoint(a,x);h!==null&&(m.matrix.fromArray(h.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=h.radius),m.visible=h!==null}let d=a.joints["index-finger-tip"],o=a.joints["thumb-tip"],c=d.position.distanceTo(o.position),p=.02,l=.005;a.inputState.pinching&&c>p+l?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:B.handedness,target:this})):!a.inputState.pinching&&c<=p-l&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:B.handedness,target:this}))}else A!==null&&B.gripSpace&&(s=t.getPose(B.gripSpace,i),s!==null&&(A.matrix.fromArray(s.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,s.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(s.linearVelocity)):A.hasLinearVelocity=!1,s.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(s.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:B,target:this})));r!==null&&(U=t.getPose(B.targetRaySpace,i),U===null&&s!==null&&(U=s),U!==null&&(r.matrix.fromArray(U.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,U.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(U.linearVelocity)):r.hasLinearVelocity=!1,U.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(U.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(L8)))}return r!==null&&(r.visible=U!==null),A!==null&&(A.visible=s!==null),a!==null&&(a.visible=n!==null),this}_getHandJoint(B,t){if(B.joints[t.jointName]===void 0){let i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,B.joints[t.jointName]=i,B.add(i)}return B.joints[t.jointName]}},P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pU={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Xd(e,B,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?e+(B-e)*6*t:t<1/2?B:t<2/3?e+(B-e)*6*(2/3-t):e}var LB=class{constructor(B,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(B,t,i)}set(B,t,i){if(t===void 0&&i===void 0){let U=B;U&&U.isColor?this.copy(U):typeof U=="number"?this.setHex(U):typeof U=="string"&&this.setStyle(U)}else this.setRGB(B,t,i);return this}setScalar(B){return this.r=B,this.g=B,this.b=B,this}setHex(B,t=Ki){return B=Math.floor(B),this.r=(B>>16&255)/255,this.g=(B>>8&255)/255,this.b=(B&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(B,t,i,U=Rt.workingColorSpace){return this.r=B,this.g=t,this.b=i,Rt.colorSpaceToWorking(this,U),this}setHSL(B,t,i,U=Rt.workingColorSpace){if(B=z8(B,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,n=2*i-s;this.r=Xd(n,s,B+1/3),this.g=Xd(n,s,B),this.b=Xd(n,s,B-1/3)}return Rt.colorSpaceToWorking(this,U),this}setStyle(B,t=Ki){function i(s){s!==void 0&&parseFloat(s)<1&&YB("Color: Alpha component of "+B+" will be ignored.")}let U;if(U=/^(\w+)\(([^\)]*)\)/.exec(B)){let s,n=U[1],r=U[2];switch(n){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:YB("Color: Unknown color model "+B)}}else if(U=/^\#([A-Fa-f\d]+)$/.exec(B)){let s=U[1],n=s.length;if(n===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(s,16),t);YB("Color: Invalid hex color "+B)}else if(B&&B.length>0)return this.setColorName(B,t);return this}setColorName(B,t=Ki){let i=P0[B.toLowerCase()];return i!==void 0?this.setHex(i,t):YB("Color: Unknown color "+B),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(B){return this.r=B.r,this.g=B.g,this.b=B.b,this}copySRGBToLinear(B){return this.r=Le(B.r),this.g=Le(B.g),this.b=Le(B.b),this}copyLinearToSRGB(B){return this.r=Ms(B.r),this.g=Ms(B.g),this.b=Ms(B.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(B=Ki){return Rt.workingToColorSpace($i.copy(this),B),Math.round(xt($i.r*255,0,255))*65536+Math.round(xt($i.g*255,0,255))*256+Math.round(xt($i.b*255,0,255))}getHexString(B=Ki){return("000000"+this.getHex(B).toString(16)).slice(-6)}getHSL(B,t=Rt.workingColorSpace){Rt.workingToColorSpace($i.copy(this),t);let i=$i.r,U=$i.g,s=$i.b,n=Math.max(i,U,s),r=Math.min(i,U,s),A,a,d=(r+n)/2;if(r===n)A=0,a=0;else{let o=n-r;switch(a=d<=.5?o/(n+r):o/(2-n-r),n){case i:A=(U-s)/o+(U<s?6:0);break;case U:A=(s-i)/o+2;break;case s:A=(i-U)/o+4;break}A/=6}return B.h=A,B.s=a,B.l=d,B}getRGB(B,t=Rt.workingColorSpace){return Rt.workingToColorSpace($i.copy(this),t),B.r=$i.r,B.g=$i.g,B.b=$i.b,B}getStyle(B=Ki){Rt.workingToColorSpace($i.copy(this),B);let t=$i.r,i=$i.g,U=$i.b;return B!==Ki?`color(${B} ${t.toFixed(3)} ${i.toFixed(3)} ${U.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(U*255)})`}offsetHSL(B,t,i){return this.getHSL(pU),this.setHSL(pU.h+B,pU.s+t,pU.l+i)}add(B){return this.r+=B.r,this.g+=B.g,this.b+=B.b,this}addColors(B,t){return this.r=B.r+t.r,this.g=B.g+t.g,this.b=B.b+t.b,this}addScalar(B){return this.r+=B,this.g+=B,this.b+=B,this}sub(B){return this.r=Math.max(0,this.r-B.r),this.g=Math.max(0,this.g-B.g),this.b=Math.max(0,this.b-B.b),this}multiply(B){return this.r*=B.r,this.g*=B.g,this.b*=B.b,this}multiplyScalar(B){return this.r*=B,this.g*=B,this.b*=B,this}lerp(B,t){return this.r+=(B.r-this.r)*t,this.g+=(B.g-this.g)*t,this.b+=(B.b-this.b)*t,this}lerpColors(B,t,i){return this.r=B.r+(t.r-B.r)*i,this.g=B.g+(t.g-B.g)*i,this.b=B.b+(t.b-B.b)*i,this}lerpHSL(B,t){this.getHSL(pU),B.getHSL(yr);let i=Nd(pU.h,yr.h,t),U=Nd(pU.s,yr.s,t),s=Nd(pU.l,yr.l,t);return this.setHSL(i,U,s),this}setFromVector3(B){return this.r=B.x,this.g=B.y,this.b=B.z,this}applyMatrix3(B){let t=this.r,i=this.g,U=this.b,s=B.elements;return this.r=s[0]*t+s[3]*i+s[6]*U,this.g=s[1]*t+s[4]*i+s[7]*U,this.b=s[2]*t+s[5]*i+s[8]*U,this}equals(B){return B.r===this.r&&B.g===this.g&&B.b===this.b}fromArray(B,t=0){return this.r=B[t],this.g=B[t+1],this.b=B[t+2],this}toArray(B=[],t=0){return B[t]=this.r,B[t+1]=this.g,B[t+2]=this.b,B}fromBufferAttribute(B,t){return this.r=B.getX(t),this.g=B.getY(t),this.b=B.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$i=new LB;LB.NAMES=P0;var xU=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(B,t){return super.copy(B,t),this.background=B.background!==null?B.background.clone():null,this.environment=B.environment!==null?B.environment.clone():null,this.fog=B.fog!==null?B.fog.clone():null,this.backgroundBlurriness=B.backgroundBlurriness,this.backgroundIntensity=B.backgroundIntensity,this.backgroundRotation.copy(B.backgroundRotation),this.environmentIntensity=B.environmentIntensity,this.environmentRotation.copy(B.environmentRotation),this.overrideMaterial=B.overrideMaterial!==null?B.overrideMaterial.clone():null,this.matrixAutoUpdate=B.matrixAutoUpdate,this}toJSON(B){let t=super.toJSON(B);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},he=new F,He=new F,yd=new F,Ee=new F,ps=new F,ls=new F,zh=new F,Fd=new F,Od=new F,Wd=new F,vd=new ft,Hd=new ft,Ed=new ft,kU=class e{constructor(B=new F,t=new F,i=new F){this.a=B,this.b=t,this.c=i}static getNormal(B,t,i,U){U.subVectors(i,t),he.subVectors(B,t),U.cross(he);let s=U.lengthSq();return s>0?U.multiplyScalar(1/Math.sqrt(s)):U.set(0,0,0)}static getBarycoord(B,t,i,U,s){he.subVectors(U,t),He.subVectors(i,t),yd.subVectors(B,t);let n=he.dot(he),r=he.dot(He),A=he.dot(yd),a=He.dot(He),d=He.dot(yd),o=n*a-r*r;if(o===0)return s.set(0,0,0),null;let c=1/o,p=(a*A-r*d)*c,l=(n*d-r*A)*c;return s.set(1-p-l,l,p)}static containsPoint(B,t,i,U){return this.getBarycoord(B,t,i,U,Ee)===null?!1:Ee.x>=0&&Ee.y>=0&&Ee.x+Ee.y<=1}static getInterpolation(B,t,i,U,s,n,r,A){return this.getBarycoord(B,t,i,U,Ee)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(s,Ee.x),A.addScaledVector(n,Ee.y),A.addScaledVector(r,Ee.z),A)}static getInterpolatedAttribute(B,t,i,U,s,n){return vd.setScalar(0),Hd.setScalar(0),Ed.setScalar(0),vd.fromBufferAttribute(B,t),Hd.fromBufferAttribute(B,i),Ed.fromBufferAttribute(B,U),n.setScalar(0),n.addScaledVector(vd,s.x),n.addScaledVector(Hd,s.y),n.addScaledVector(Ed,s.z),n}static isFrontFacing(B,t,i,U){return he.subVectors(i,t),He.subVectors(B,t),he.cross(He).dot(U)<0}set(B,t,i){return this.a.copy(B),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(B,t,i,U){return this.a.copy(B[t]),this.b.copy(B[i]),this.c.copy(B[U]),this}setFromAttributeAndIndices(B,t,i,U){return this.a.fromBufferAttribute(B,t),this.b.fromBufferAttribute(B,i),this.c.fromBufferAttribute(B,U),this}clone(){return new this.constructor().copy(this)}copy(B){return this.a.copy(B.a),this.b.copy(B.b),this.c.copy(B.c),this}getArea(){return he.subVectors(this.c,this.b),He.subVectors(this.a,this.b),he.cross(He).length()*.5}getMidpoint(B){return B.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(B){return e.getNormal(this.a,this.b,this.c,B)}getPlane(B){return B.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(B,t){return e.getBarycoord(B,this.a,this.b,this.c,t)}getInterpolation(B,t,i,U,s){return e.getInterpolation(B,this.a,this.b,this.c,t,i,U,s)}containsPoint(B){return e.containsPoint(B,this.a,this.b,this.c)}isFrontFacing(B){return e.isFrontFacing(this.a,this.b,this.c,B)}intersectsBox(B){return B.intersectsTriangle(this)}closestPointToPoint(B,t){let i=this.a,U=this.b,s=this.c,n,r;ps.subVectors(U,i),ls.subVectors(s,i),Fd.subVectors(B,i);let A=ps.dot(Fd),a=ls.dot(Fd);if(A<=0&&a<=0)return t.copy(i);Od.subVectors(B,U);let d=ps.dot(Od),o=ls.dot(Od);if(d>=0&&o<=d)return t.copy(U);let c=A*o-d*a;if(c<=0&&A>=0&&d<=0&&A-d>0)return n=A/(A-d),t.copy(i).addScaledVector(ps,n);Wd.subVectors(B,s);let p=ps.dot(Wd),l=ls.dot(Wd);if(l>=0&&p<=l)return t.copy(s);let x=p*a-A*l;if(x<=0&&a>=0&&l<=0)return r=a/(a-l),t.copy(i).addScaledVector(ls,r);let h=d*l-p*o;if(h<=0&&o-d>=0&&p-l>=0)return zh.subVectors(s,U),r=(o-d)/(o-d+(p-l)),t.copy(U).addScaledVector(zh,r);let m=1/(h+x+c);return n=x*m,r=c*m,t.copy(i).addScaledVector(ps,n).addScaledVector(ls,r)}equals(B){return B.a.equals(this.a)&&B.b.equals(this.b)&&B.c.equals(this.c)}},Vi=class{constructor(B=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=B,this.max=t}set(B,t){return this.min.copy(B),this.max.copy(t),this}setFromArray(B){this.makeEmpty();for(let t=0,i=B.length;t<i;t+=3)this.expandByPoint(pe.fromArray(B,t));return this}setFromBufferAttribute(B){this.makeEmpty();for(let t=0,i=B.count;t<i;t++)this.expandByPoint(pe.fromBufferAttribute(B,t));return this}setFromPoints(B){this.makeEmpty();for(let t=0,i=B.length;t<i;t++)this.expandByPoint(B[t]);return this}setFromCenterAndSize(B,t){let i=pe.copy(t).multiplyScalar(.5);return this.min.copy(B).sub(i),this.max.copy(B).add(i),this}setFromObject(B,t=!1){return this.makeEmpty(),this.expandByObject(B,t)}clone(){return new this.constructor().copy(this)}copy(B){return this.min.copy(B.min),this.max.copy(B.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(B){return this.isEmpty()?B.set(0,0,0):B.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(B){return this.isEmpty()?B.set(0,0,0):B.subVectors(this.max,this.min)}expandByPoint(B){return this.min.min(B),this.max.max(B),this}expandByVector(B){return this.min.sub(B),this.max.add(B),this}expandByScalar(B){return this.min.addScalar(-B),this.max.addScalar(B),this}expandByObject(B,t=!1){B.updateWorldMatrix(!1,!1);let i=B.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&B.isInstancedMesh!==!0&&B.isBatchedMesh!==!0)for(let n=0,r=s.count;n<r;n++)B.isMesh===!0?B.getVertexPosition(n,pe):pe.fromBufferAttribute(s,n),pe.applyMatrix4(B.matrixWorld),this.expandByPoint(pe);else B.boundingBox!==void 0?(B.boundingBox===null&&B.computeBoundingBox(),Fr.copy(B.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fr.copy(i.boundingBox)),Fr.applyMatrix4(B.matrixWorld),this.union(Fr)}let U=B.children;for(let s=0,n=U.length;s<n;s++)this.expandByObject(U[s],t);return this}containsPoint(B){return B.x>=this.min.x&&B.x<=this.max.x&&B.y>=this.min.y&&B.y<=this.max.y&&B.z>=this.min.z&&B.z<=this.max.z}containsBox(B){return this.min.x<=B.min.x&&B.max.x<=this.max.x&&this.min.y<=B.min.y&&B.max.y<=this.max.y&&this.min.z<=B.min.z&&B.max.z<=this.max.z}getParameter(B,t){return t.set((B.x-this.min.x)/(this.max.x-this.min.x),(B.y-this.min.y)/(this.max.y-this.min.y),(B.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(B){return B.max.x>=this.min.x&&B.min.x<=this.max.x&&B.max.y>=this.min.y&&B.min.y<=this.max.y&&B.max.z>=this.min.z&&B.min.z<=this.max.z}intersectsSphere(B){return this.clampPoint(B.center,pe),pe.distanceToSquared(B.center)<=B.radius*B.radius}intersectsPlane(B){let t,i;return B.normal.x>0?(t=B.normal.x*this.min.x,i=B.normal.x*this.max.x):(t=B.normal.x*this.max.x,i=B.normal.x*this.min.x),B.normal.y>0?(t+=B.normal.y*this.min.y,i+=B.normal.y*this.max.y):(t+=B.normal.y*this.max.y,i+=B.normal.y*this.min.y),B.normal.z>0?(t+=B.normal.z*this.min.z,i+=B.normal.z*this.max.z):(t+=B.normal.z*this.max.z,i+=B.normal.z*this.min.z),t<=-B.constant&&i>=-B.constant}intersectsTriangle(B){if(this.isEmpty())return!1;this.getCenter(cn),Or.subVectors(this.max,cn),ms.subVectors(B.a,cn),us.subVectors(B.b,cn),ks.subVectors(B.c,cn),lU.subVectors(us,ms),mU.subVectors(ks,us),GU.subVectors(ms,ks);let t=[0,-lU.z,lU.y,0,-mU.z,mU.y,0,-GU.z,GU.y,lU.z,0,-lU.x,mU.z,0,-mU.x,GU.z,0,-GU.x,-lU.y,lU.x,0,-mU.y,mU.x,0,-GU.y,GU.x,0];return!Td(t,ms,us,ks,Or)||(t=[1,0,0,0,1,0,0,0,1],!Td(t,ms,us,ks,Or))?!1:(Wr.crossVectors(lU,mU),t=[Wr.x,Wr.y,Wr.z],Td(t,ms,us,ks,Or))}clampPoint(B,t){return t.copy(B).clamp(this.min,this.max)}distanceToPoint(B){return this.clampPoint(B,pe).distanceTo(B)}getBoundingSphere(B){return this.isEmpty()?B.makeEmpty():(this.getCenter(B.center),B.radius=this.getSize(pe).length()*.5),B}intersect(B){return this.min.max(B.min),this.max.min(B.max),this.isEmpty()&&this.makeEmpty(),this}union(B){return this.min.min(B.min),this.max.max(B.max),this}applyMatrix4(B){return this.isEmpty()?this:(Te[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(B),Te[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(B),Te[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(B),Te[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(B),Te[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(B),Te[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(B),Te[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(B),Te[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(B),this.setFromPoints(Te),this)}translate(B){return this.min.add(B),this.max.add(B),this}equals(B){return B.min.equals(this.min)&&B.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(B){return this.min.fromArray(B.min),this.max.fromArray(B.max),this}},Te=[new F,new F,new F,new F,new F,new F,new F,new F],pe=new F,Fr=new Vi,ms=new F,us=new F,ks=new F,lU=new F,mU=new F,GU=new F,cn=new F,Or=new F,Wr=new F,jU=new F;function Td(e,B,t,i,U){for(let s=0,n=e.length-3;s<=n;s+=3){jU.fromArray(e,s);let r=U.x*Math.abs(jU.x)+U.y*Math.abs(jU.y)+U.z*Math.abs(jU.z),A=B.dot(jU),a=t.dot(jU),d=i.dot(jU);if(Math.max(-Math.max(A,a,d),Math.min(A,a,d))>r)return!1}return!0}var wt=new F,vr=new pB,P8=0,nt=class extends Ke{constructor(B,t,i=!1){if(super(),Array.isArray(B))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P8++}),this.name="",this.array=B,this.itemSize=t,this.count=B!==void 0?B.length/t:0,this.normalized=i,this.usage=Oo,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=B!==void 0?Ho(B):void 0}onUploadCallback(){}set needsUpdate(B){B===!0&&this.version++}setUsage(B){return this.usage=B,this}addUpdateRange(B,t){this.updateRanges.push({start:B,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(B){return this.name=B.name,this.array=new B.array.constructor(B.array),this.itemSize=B.itemSize,this.count=B.count,this.normalized=B.normalized,this.usage=B.usage,this.gpuType=B.gpuType,this._normalizationScale=B._normalizationScale,this}copyAt(B,t,i){B*=this.itemSize,i*=t.itemSize;for(let U=0,s=this.itemSize;U<s;U++)this.array[B+U]=t.array[i+U];return this}copyArray(B){return this.array.set(B),this}applyMatrix3(B){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(B),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(B),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(B){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(B),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(B){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(B),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(B){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(B),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(B,t=0){return this.array.set(B,t),this}getComponent(B,t){let i=this.array[B*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(B,t,i){return this.normalized&&(i=this._normalize(i)),this.array[B*this.itemSize+t]=i,this}getX(B){let t=this.array[B*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(B,t){return this.normalized&&(t=this._normalize(t)),this.array[B*this.itemSize]=t,this}getY(B){let t=this.array[B*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(B,t){return this.normalized&&(t=this._normalize(t)),this.array[B*this.itemSize+1]=t,this}getZ(B){let t=this.array[B*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(B,t){return this.normalized&&(t=this._normalize(t)),this.array[B*this.itemSize+2]=t,this}getW(B){let t=this.array[B*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(B,t){return this.normalized&&(t=this._normalize(t)),this.array[B*this.itemSize+3]=t,this}setXY(B,t,i){return B*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[B+0]=t,this.array[B+1]=i,this}setXYZ(B,t,i,U){return B*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),U=this._normalize(U)),this.array[B+0]=t,this.array[B+1]=i,this.array[B+2]=U,this}setXYZW(B,t,i,U,s){return B*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),U=this._normalize(U),s=this._normalize(s)),this.array[B+0]=t,this.array[B+1]=i,this.array[B+2]=U,this.array[B+3]=s,this}onUpload(B){return this.onUploadCallback=B,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let B={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return B.name=this.name,B.usage=this.usage,B.gpuType=this.gpuType,B}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(B){let t=this._normalizationScale;return t!==void 0?Math.max(B/t,-1):_8(B,this.array)}_normalize(B){let t=this._normalizationScale;return t!==void 0?Math.round(B*t):X8(B,this.array)}};var Mn=class extends nt{constructor(B,t,i){super(new Uint16Array(B),t,i)}};var qn=class extends nt{constructor(B,t,i){super(new Uint32Array(B),t,i)}};var FB=class extends nt{constructor(B,t,i){super(new Float32Array(B),t,i)}},w8=new Vi,hn=new F,Vd=new F,me=class{constructor(B=new F,t=-1){this.isSphere=!0,this.center=B,this.radius=t}set(B,t){return this.center.copy(B),this.radius=t,this}setFromPoints(B,t){let i=this.center;t!==void 0?i.copy(t):w8.setFromPoints(B).getCenter(i);let U=0;for(let s=0,n=B.length;s<n;s++)U=Math.max(U,i.distanceToSquared(B[s]));return this.radius=Math.sqrt(U),this}copy(B){return this.center.copy(B.center),this.radius=B.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(B){return B.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(B){return B.distanceTo(this.center)-this.radius}intersectsSphere(B){let t=this.radius+B.radius;return B.center.distanceToSquared(this.center)<=t*t}intersectsBox(B){return B.intersectsSphere(this)}intersectsPlane(B){return Math.abs(B.distanceToPoint(this.center))<=this.radius}clampPoint(B,t){let i=this.center.distanceToSquared(B);return t.copy(B),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(B){return this.isEmpty()?(B.makeEmpty(),B):(B.set(this.center,this.center),B.expandByScalar(this.radius),B)}applyMatrix4(B){return this.center.applyMatrix4(B),this.radius=this.radius*B.getMaxScaleOnAxis(),this}translate(B){return this.center.add(B),this}expandByPoint(B){if(this.isEmpty())return this.center.copy(B),this.radius=0,this;hn.subVectors(B,this.center);let t=hn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),U=(i-this.radius)*.5;this.center.addScaledVector(hn,U/i),this.radius+=U}return this}union(B){return B.isEmpty()?this:this.isEmpty()?(this.copy(B),this):(this.center.equals(B.center)===!0?this.radius=Math.max(this.radius,B.radius):(Vd.subVectors(B.center,this.center).setLength(B.radius),this.expandByPoint(hn.copy(B.center).add(Vd)),this.expandByPoint(hn.copy(B.center).sub(Vd))),this)}equals(B){return B.center.equals(this.center)&&B.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(B){return this.radius=B.radius,this.center.fromArray(B.center),this}},Q8=0,te=new Ut,Ld=new Dt,xs=new F,Ti=new Vi,pn=new Vi,ai=new F,dt=class e extends Ke{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q8++}),this.uuid=iU(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(B){return Array.isArray(B)?this.index=new(G8(B)?qn:Mn)(B,1):this.index=B,this}setIndirect(B,t=0){return this.indirect=B,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(B){return this.attributes[B]}setAttribute(B,t){return this.attributes[B]=t,this}deleteAttribute(B){return delete this.attributes[B],this}hasAttribute(B){return this.attributes[B]!==void 0}addGroup(B,t,i=0){this.groups.push({start:B,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(B,t){this.drawRange.start=B,this.drawRange.count=t}applyMatrix4(B){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(B),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new rt().getNormalMatrix(B);i.applyNormalMatrix(s),i.needsUpdate=!0}let U=this.attributes.tangent;return U!==void 0&&(U.transformDirection(B),U.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(B){return te.makeRotationFromQuaternion(B),this.applyMatrix4(te),this}rotateX(B){return te.makeRotationX(B),this.applyMatrix4(te),this}rotateY(B){return te.makeRotationY(B),this.applyMatrix4(te),this}rotateZ(B){return te.makeRotationZ(B),this.applyMatrix4(te),this}translate(B,t,i){return te.makeTranslation(B,t,i),this.applyMatrix4(te),this}scale(B,t,i){return te.makeScale(B,t,i),this.applyMatrix4(te),this}lookAt(B){return Ld.lookAt(B),Ld.updateMatrix(),this.applyMatrix4(Ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(B){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let U=0,s=B.length;U<s;U++){let n=B[U];i.push(n.x,n.y,n.z||0)}this.setAttribute("position",new FB(i,3))}else{let i=Math.min(B.length,t.count);for(let U=0;U<i;U++){let s=B[U];t.setXYZ(U,s.x,s.y,s.z||0)}B.length>t.count&&YB("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let B=this.attributes.position,t=this.morphAttributes.position;if(B&&B.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(B!==void 0){if(this.boundingBox.setFromBufferAttribute(B),t)for(let i=0,U=t.length;i<U;i++){let s=t[i];Ti.setFromBufferAttribute(s),this.morphTargetsRelative?(ai.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(ai),ai.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(ai)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new me);let B=this.attributes.position,t=this.morphAttributes.position;if(B&&B.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(B){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(B),t)for(let s=0,n=t.length;s<n;s++){let r=t[s];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ai.addVectors(Ti.min,pn.min),Ti.expandByPoint(ai),ai.addVectors(Ti.max,pn.max),Ti.expandByPoint(ai)):(Ti.expandByPoint(pn.min),Ti.expandByPoint(pn.max))}Ti.getCenter(i);let U=0;for(let s=0,n=B.count;s<n;s++)ai.fromBufferAttribute(B,s),U=Math.max(U,i.distanceToSquared(ai));if(t)for(let s=0,n=t.length;s<n;s++){let r=t[s],A=this.morphTargetsRelative;for(let a=0,d=r.count;a<d;a++)ai.fromBufferAttribute(r,a),A&&(xs.fromBufferAttribute(B,a),ai.add(xs)),U=Math.max(U,i.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(U),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let B=this.index,t=this.attributes;if(B===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,U=t.normal,s=t.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==i.count)&&(n=new nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",n));let r=[],A=[],a=new Uint8Array(i.count);for(let q=0;q<i.count;q++)r[q]=new F,A[q]=new F;let d=new F,o=new F,c=new F,p=new pB,l=new pB,x=new pB,h=new F,m=new F;function u(q,g,f){a[q]=a[g]=a[f]=1,d.fromBufferAttribute(i,q),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,f),p.fromBufferAttribute(s,q),l.fromBufferAttribute(s,g),x.fromBufferAttribute(s,f),o.sub(d),c.sub(d),l.sub(p),x.sub(p);let K=1/(l.x*x.y-x.x*l.y);isFinite(K)&&(h.copy(o).multiplyScalar(x.y).addScaledVector(c,-l.y).multiplyScalar(K),m.copy(c).multiplyScalar(l.x).addScaledVector(o,-x.x).multiplyScalar(K),r[q].add(h),r[g].add(h),r[f].add(h),A[q].add(m),A[g].add(m),A[f].add(m))}let Z=this.groups;Z.length===0&&(Z=[{start:0,count:B.count}]);for(let q=0,g=Z.length;q<g;++q){let f=Z[q],K=f.start,N=f.count;for(let b=K,O=K+N;b<O;b+=3)u(B.getX(b+0),B.getX(b+1),B.getX(b+2))}let I=new F,M=new F,R=new F,k=new F;function $(q){R.fromBufferAttribute(U,q),k.copy(R);let g=r[q];I.copy(g),I.sub(R.multiplyScalar(R.dot(g))).normalize(),M.crossVectors(k,g);let K=M.dot(A[q])<0?-1:1;n.setXYZW(q,I.x,I.y,I.z,K)}for(let q=0,g=i.count;q<g;++q)a[q]&&$(q);this._transformed=!0}computeVertexNormals(){let B=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let c=0,p=i.count;c<p;c++)i.setXYZ(c,0,0,0);let U=new F,s=new F,n=new F,r=new F,A=new F,a=new F,d=new F,o=new F;if(B)for(let c=0,p=B.count;c<p;c+=3){let l=B.getX(c+0),x=B.getX(c+1),h=B.getX(c+2);U.fromBufferAttribute(t,l),s.fromBufferAttribute(t,x),n.fromBufferAttribute(t,h),d.subVectors(n,s),o.subVectors(U,s),d.cross(o),r.fromBufferAttribute(i,l),A.fromBufferAttribute(i,x),a.fromBufferAttribute(i,h),r.add(d),A.add(d),a.add(d),i.setXYZ(l,r.x,r.y,r.z),i.setXYZ(x,A.x,A.y,A.z),i.setXYZ(h,a.x,a.y,a.z)}else for(let c=0,p=t.count;c<p;c+=3)U.fromBufferAttribute(t,c+0),s.fromBufferAttribute(t,c+1),n.fromBufferAttribute(t,c+2),d.subVectors(n,s),o.subVectors(U,s),d.cross(o),i.setXYZ(c+0,d.x,d.y,d.z),i.setXYZ(c+1,d.x,d.y,d.z),i.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let B=this.attributes.normal;for(let t=0,i=B.count;t<i;t++)ai.fromBufferAttribute(B,t),ai.normalize(),B.setXYZ(t,ai.x,ai.y,ai.z)}toNonIndexed(){function B(r,A){let a=r.array,d=r.itemSize,o=r.normalized,c=new a.constructor(A.length*d),p=0,l=0;for(let x=0,h=A.length;x<h;x++){r.isInterleavedBufferAttribute?p=A[x]*r.data.stride+r.offset:p=A[x]*d;for(let m=0;m<d;m++)c[l++]=a[p++]}return new nt(c,d,o)}if(this.index===null)return YB("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new e,i=this.index.array,U=this.attributes;for(let r in U){let A=U[r],a=B(A,i);t.setAttribute(r,a)}let s=this.morphAttributes;for(let r in s){let A=[],a=s[r];for(let d=0,o=a.length;d<o;d++){let c=a[d],p=B(c,i);A.push(p)}t.morphAttributes[r]=A}t.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let r=0,A=n.length;r<A;r++){let a=n[r];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let B={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(B.uuid=this.uuid,B.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,B.name=this.name,Object.keys(this.userData).length>0&&(B.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let a in A)A[a]!==void 0&&(B[a]=A[a]);return B}B.data={attributes:{}};let t=this.index;t!==null&&(B.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let A in i){let a=i[A];B.data.attributes[A]=a.toJSON(B.data)}let U={},s=!1;for(let A in this.morphAttributes){let a=this.morphAttributes[A],d=[];for(let o=0,c=a.length;o<c;o++){let p=a[o];d.push(p.toJSON(B.data))}d.length>0&&(U[A]=d,s=!0)}s&&(B.data.morphAttributes=U,B.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(B.data.groups=JSON.parse(JSON.stringify(n)));let r=this.boundingSphere;return r!==null&&(B.data.boundingSphere=r.toJSON()),B}clone(){return new this.constructor().copy(this)}copy(B){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=B.name;let i=B.index;i!==null&&this.setIndex(i.clone());let U=B.attributes;for(let a in U){let d=U[a];this.setAttribute(a,d.clone(t))}let s=B.morphAttributes;for(let a in s){let d=[],o=s[a];for(let c=0,p=o.length;c<p;c++)d.push(o[c].clone(t));this.morphAttributes[a]=d}this.morphTargetsRelative=B.morphTargetsRelative;let n=B.groups;for(let a=0,d=n.length;a<d;a++){let o=n[a];this.addGroup(o.start,o.count,o.materialIndex)}let r=B.boundingBox;r!==null&&(this.boundingBox=r.clone());let A=B.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=B.drawRange.start,this.drawRange.count=B.drawRange.count,this.userData=B.userData,this._transformed=B._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},FU=class{constructor(B,t){this.isInterleavedBuffer=!0,this.array=B,this.stride=t,this.count=B!==void 0?B.length/t:0,this.usage=Oo,this.updateRanges=[],this.version=0,this.uuid=iU()}onUploadCallback(){}set needsUpdate(B){B===!0&&this.version++}setUsage(B){return this.usage=B,this}addUpdateRange(B,t){this.updateRanges.push({start:B,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(B){return this.array=new B.array.constructor(B.array),this.count=B.count,this.stride=B.stride,this.usage=B.usage,this}copyAt(B,t,i){B*=this.stride,i*=t.stride;for(let U=0,s=this.stride;U<s;U++)this.array[B+U]=t.array[i+U];return this}set(B,t=0){return this.array.set(B,t),this}clone(B){B.arrayBuffers===void 0&&(B.arrayBuffers={});let t=_h(this.array);B.arrayBuffers[t]===void 0&&(B.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(B.arrayBuffers[t]),U=new this.constructor(i,this.stride);return U.setUsage(this.usage),U}onUpload(B){return this.onUploadCallback=B,this}toJSON(B){B.arrayBuffers===void 0&&(B.arrayBuffers={});let t=_h(this.array);B.arrayBuffers[t]===void 0&&(B.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function _h(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=iU()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var Pd=new F,Y8=new F,D8=new rt,le=class{constructor(B=new F(1,0,0),t=0){this.isPlane=!0,this.normal=B,this.constant=t}set(B,t){return this.normal.copy(B),this.constant=t,this}setComponents(B,t,i,U){return this.normal.set(B,t,i),this.constant=U,this}setFromNormalAndCoplanarPoint(B,t){return this.normal.copy(B),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(B,t,i){let U=Pd.subVectors(i,t).cross(Y8.subVectors(B,t)).normalize();return this.setFromNormalAndCoplanarPoint(U,B),this}copy(B){return this.normal.copy(B.normal),this.constant=B.constant,this}normalize(){let B=1/this.normal.length();return this.normal.multiplyScalar(B),this.constant*=B,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(B){return this.normal.dot(B)+this.constant}distanceToSphere(B){return this.distanceToPoint(B.center)-B.radius}projectPoint(B,t){return t.copy(B).addScaledVector(this.normal,-this.distanceToPoint(B))}intersectLine(B,t,i=!0){let U=B.delta(Pd),s=this.normal.dot(U);if(s===0)return this.distanceToPoint(B.start)===0?t.copy(B.start):null;let n=-(B.start.dot(this.normal)+this.constant)/s;return i===!0&&(n<0||n>1)?null:t.copy(B.start).addScaledVector(U,n)}intersectsLine(B){let t=this.distanceToPoint(B.start),i=this.distanceToPoint(B.end);return t<0&&i>0||i<0&&t>0}intersectsBox(B){return B.intersectsPlane(this)}intersectsSphere(B){return B.intersectsPlane(this)}coplanarPoint(B){return B.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(B,t){let i=t||D8.getNormalMatrix(B),U=this.coplanarPoint(Pd).applyMatrix4(B),s=this.normal.applyMatrix3(i).normalize();return this.constant=-U.dot(s),this}translate(B){return this.constant-=B.dot(this.normal),this}equals(B){return B.normal.equals(this.normal)&&B.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(B){return this.normal.fromArray(B.normal),this.constant=B.constant,this}},Bk=0,we=class extends Ke{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bk++}),this.uuid=iU(),this.name="",this.type="Material",this.blending=Ws,this.side=qU,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Dn,this.blendEquation=LU,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new LB(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=X0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(B){this._alphaTest>0!=B>0&&this.version++,this._alphaTest=B}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(B){if(B!==void 0)for(let t in B){let i=B[t];if(i===void 0){YB(`Material: parameter '${t}' has value of undefined.`);continue}let U=this[t];if(U===void 0){YB(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}U&&U.isColor?U.set(i):U&&U.isVector2&&i&&i.isVector2||U&&U.isEuler&&i&&i.isEuler||U&&U.isVector3&&i&&i.isVector3?U.copy(i):this[t]=i}}toJSON(B){let t=B===void 0||typeof B=="string";t&&(B={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(B).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(B).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(B).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(B).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(B).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(B).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(B).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(B).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(B).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(B).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(B).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(B).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(B).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(B).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(B).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(B).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(B).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(B).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(B).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(B).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(B).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(B).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(B).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(B).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(B).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(B).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(B).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function U(s){let n=[];for(let r in s){let A=s[r];delete A.metadata,n.push(A)}return n}if(t){let s=U(B.textures),n=U(B.images);s.length>0&&(i.textures=s),n.length>0&&(i.images=n)}return i}fromJSON(B,t){if(B.uuid!==void 0&&(this.uuid=B.uuid),B.name!==void 0&&(this.name=B.name),B.color!==void 0&&this.color!==void 0&&this.color.setHex(B.color),B.roughness!==void 0&&(this.roughness=B.roughness),B.metalness!==void 0&&(this.metalness=B.metalness),B.sheen!==void 0&&(this.sheen=B.sheen),B.sheenColor!==void 0&&(this.sheenColor=new LB().setHex(B.sheenColor)),B.sheenRoughness!==void 0&&(this.sheenRoughness=B.sheenRoughness),B.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(B.emissive),B.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(B.specular),B.specularIntensity!==void 0&&(this.specularIntensity=B.specularIntensity),B.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(B.specularColor),B.shininess!==void 0&&(this.shininess=B.shininess),B.clearcoat!==void 0&&(this.clearcoat=B.clearcoat),B.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=B.clearcoatRoughness),B.diffuseRoughness!==void 0&&(this.diffuseRoughness=B.diffuseRoughness),B.dispersion!==void 0&&(this.dispersion=B.dispersion),B.retroreflectivity!==void 0&&(this.retroreflectivity=B.retroreflectivity),B.iridescence!==void 0&&(this.iridescence=B.iridescence),B.iridescenceIOR!==void 0&&(this.iridescenceIOR=B.iridescenceIOR),B.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=B.iridescenceThicknessMinimum),B.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=B.iridescenceThicknessMaximum),B.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=B.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=B.iridescenceThicknessRange[1]),B.transmission!==void 0&&(this.transmission=B.transmission),B.thickness!==void 0&&(this.thickness=B.thickness),B.attenuationDistance!==void 0&&(this.attenuationDistance=B.attenuationDistance),B.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(B.attenuationColor),B.anisotropy!==void 0&&(this.anisotropy=B.anisotropy),B.anisotropyRotation!==void 0&&(this.anisotropyRotation=B.anisotropyRotation),B.fog!==void 0&&(this.fog=B.fog),B.flatShading!==void 0&&(this.flatShading=B.flatShading),B.blending!==void 0&&(this.blending=B.blending),B.combine!==void 0&&(this.combine=B.combine),B.side!==void 0&&(this.side=B.side),B.shadowSide!==void 0&&(this.shadowSide=B.shadowSide),B.opacity!==void 0&&(this.opacity=B.opacity),B.transparent!==void 0&&(this.transparent=B.transparent),B.alphaTest!==void 0&&(this.alphaTest=B.alphaTest),B.alphaHash!==void 0&&(this.alphaHash=B.alphaHash),B.depthFunc!==void 0&&(this.depthFunc=B.depthFunc),B.depthTest!==void 0&&(this.depthTest=B.depthTest),B.depthWrite!==void 0&&(this.depthWrite=B.depthWrite),B.colorWrite!==void 0&&(this.colorWrite=B.colorWrite),B.clippingPlanes!==void 0&&(this.clippingPlanes=B.clippingPlanes.map(i=>new le().fromJSON(i))),B.clipIntersection!==void 0&&(this.clipIntersection=B.clipIntersection),B.clipShadows!==void 0&&(this.clipShadows=B.clipShadows),B.depthPacking!==void 0&&(this.depthPacking=B.depthPacking),B.blendSrc!==void 0&&(this.blendSrc=B.blendSrc),B.blendDst!==void 0&&(this.blendDst=B.blendDst),B.blendEquation!==void 0&&(this.blendEquation=B.blendEquation),B.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=B.blendSrcAlpha),B.blendDstAlpha!==void 0&&(this.blendDstAlpha=B.blendDstAlpha),B.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=B.blendEquationAlpha),B.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(B.blendColor),B.blendAlpha!==void 0&&(this.blendAlpha=B.blendAlpha),B.stencilWriteMask!==void 0&&(this.stencilWriteMask=B.stencilWriteMask),B.stencilFunc!==void 0&&(this.stencilFunc=B.stencilFunc),B.stencilRef!==void 0&&(this.stencilRef=B.stencilRef),B.stencilFuncMask!==void 0&&(this.stencilFuncMask=B.stencilFuncMask),B.stencilFail!==void 0&&(this.stencilFail=B.stencilFail),B.stencilZFail!==void 0&&(this.stencilZFail=B.stencilZFail),B.stencilZPass!==void 0&&(this.stencilZPass=B.stencilZPass),B.stencilWrite!==void 0&&(this.stencilWrite=B.stencilWrite),B.wireframe!==void 0&&(this.wireframe=B.wireframe),B.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=B.wireframeLinewidth),B.wireframeLinecap!==void 0&&(this.wireframeLinecap=B.wireframeLinecap),B.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=B.wireframeLinejoin),B.rotation!==void 0&&(this.rotation=B.rotation),B.linewidth!==void 0&&(this.linewidth=B.linewidth),B.linecap!==void 0&&(this.linecap=B.linecap),B.linejoin!==void 0&&(this.linejoin=B.linejoin),B.dashSize!==void 0&&(this.dashSize=B.dashSize),B.gapSize!==void 0&&(this.gapSize=B.gapSize),B.scale!==void 0&&(this.scale=B.scale),B.polygonOffset!==void 0&&(this.polygonOffset=B.polygonOffset),B.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=B.polygonOffsetFactor),B.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=B.polygonOffsetUnits),B.dithering!==void 0&&(this.dithering=B.dithering),B.alphaToCoverage!==void 0&&(this.alphaToCoverage=B.alphaToCoverage),B.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=B.premultipliedAlpha),B.forceSinglePass!==void 0&&(this.forceSinglePass=B.forceSinglePass),B.allowOverride!==void 0&&(this.allowOverride=B.allowOverride),B.visible!==void 0&&(this.visible=B.visible),B.toneMapped!==void 0&&(this.toneMapped=B.toneMapped),B.userData!==void 0&&(this.userData=B.userData),B.vertexColors!==void 0&&(typeof B.vertexColors=="number"?this.vertexColors=B.vertexColors>0:this.vertexColors=B.vertexColors),B.size!==void 0&&(this.size=B.size),B.sizeAttenuation!==void 0&&(this.sizeAttenuation=B.sizeAttenuation),B.map!==void 0&&(this.map=t[B.map]||null),B.matcap!==void 0&&(this.matcap=t[B.matcap]||null),B.alphaMap!==void 0&&(this.alphaMap=t[B.alphaMap]||null),B.bumpMap!==void 0&&(this.bumpMap=t[B.bumpMap]||null),B.bumpScale!==void 0&&(this.bumpScale=B.bumpScale),B.normalMap!==void 0&&(this.normalMap=t[B.normalMap]||null),B.normalMapType!==void 0&&(this.normalMapType=B.normalMapType),B.normalScale!==void 0){let i=B.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pB().fromArray(i)}return B.displacementMap!==void 0&&(this.displacementMap=t[B.displacementMap]||null),B.displacementScale!==void 0&&(this.displacementScale=B.displacementScale),B.displacementBias!==void 0&&(this.displacementBias=B.displacementBias),B.roughnessMap!==void 0&&(this.roughnessMap=t[B.roughnessMap]||null),B.metalnessMap!==void 0&&(this.metalnessMap=t[B.metalnessMap]||null),B.emissiveMap!==void 0&&(this.emissiveMap=t[B.emissiveMap]||null),B.emissiveIntensity!==void 0&&(this.emissiveIntensity=B.emissiveIntensity),B.specularMap!==void 0&&(this.specularMap=t[B.specularMap]||null),B.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[B.specularIntensityMap]||null),B.specularColorMap!==void 0&&(this.specularColorMap=t[B.specularColorMap]||null),B.envMap!==void 0&&(this.envMap=t[B.envMap]||null),B.envMapRotation!==void 0&&this.envMapRotation.fromArray(B.envMapRotation),B.envMapIntensity!==void 0&&(this.envMapIntensity=B.envMapIntensity),B.reflectivity!==void 0&&(this.reflectivity=B.reflectivity),B.refractionRatio!==void 0&&(this.refractionRatio=B.refractionRatio),B.lightMap!==void 0&&(this.lightMap=t[B.lightMap]||null),B.lightMapIntensity!==void 0&&(this.lightMapIntensity=B.lightMapIntensity),B.aoMap!==void 0&&(this.aoMap=t[B.aoMap]||null),B.aoMapIntensity!==void 0&&(this.aoMapIntensity=B.aoMapIntensity),B.gradientMap!==void 0&&(this.gradientMap=t[B.gradientMap]||null),B.clearcoatMap!==void 0&&(this.clearcoatMap=t[B.clearcoatMap]||null),B.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[B.clearcoatRoughnessMap]||null),B.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[B.clearcoatNormalMap]||null),B.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pB().fromArray(B.clearcoatNormalScale)),B.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[B.diffuseRoughnessMap]||null),B.iridescenceMap!==void 0&&(this.iridescenceMap=t[B.iridescenceMap]||null),B.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[B.iridescenceThicknessMap]||null),B.transmissionMap!==void 0&&(this.transmissionMap=t[B.transmissionMap]||null),B.thicknessMap!==void 0&&(this.thicknessMap=t[B.thicknessMap]||null),B.anisotropyMap!==void 0&&(this.anisotropyMap=t[B.anisotropyMap]||null),B.sheenColorMap!==void 0&&(this.sheenColorMap=t[B.sheenColorMap]||null),B.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[B.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(B){this.name=B.name,this.blending=B.blending,this.side=B.side,this.vertexColors=B.vertexColors,this.opacity=B.opacity,this.transparent=B.transparent,this.blendSrc=B.blendSrc,this.blendDst=B.blendDst,this.blendEquation=B.blendEquation,this.blendSrcAlpha=B.blendSrcAlpha,this.blendDstAlpha=B.blendDstAlpha,this.blendEquationAlpha=B.blendEquationAlpha,this.blendColor.copy(B.blendColor),this.blendAlpha=B.blendAlpha,this.depthFunc=B.depthFunc,this.depthTest=B.depthTest,this.depthWrite=B.depthWrite,this.stencilWriteMask=B.stencilWriteMask,this.stencilFunc=B.stencilFunc,this.stencilRef=B.stencilRef,this.stencilFuncMask=B.stencilFuncMask,this.stencilFail=B.stencilFail,this.stencilZFail=B.stencilZFail,this.stencilZPass=B.stencilZPass,this.stencilWrite=B.stencilWrite;let t=B.clippingPlanes,i=null;if(t!==null){let U=t.length;i=new Array(U);for(let s=0;s!==U;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=B.clipIntersection,this.clipShadows=B.clipShadows,this.shadowSide=B.shadowSide,this.colorWrite=B.colorWrite,this.precision=B.precision,this.polygonOffset=B.polygonOffset,this.polygonOffsetFactor=B.polygonOffsetFactor,this.polygonOffsetUnits=B.polygonOffsetUnits,this.dithering=B.dithering,this.alphaTest=B.alphaTest,this.alphaHash=B.alphaHash,this.alphaToCoverage=B.alphaToCoverage,this.premultipliedAlpha=B.premultipliedAlpha,this.forceSinglePass=B.forceSinglePass,this.allowOverride=B.allowOverride,this.visible=B.visible,this.toneMapped=B.toneMapped,this.userData=JSON.parse(JSON.stringify(B.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(B){B===!0&&this.version++}};var Ve=new F,wd=new F,Hr=new F,Er=new F,OU=class{constructor(B=new F,t=new F(0,0,-1)){this.origin=B,this.direction=t}set(B,t){return this.origin.copy(B),this.direction.copy(t),this}copy(B){return this.origin.copy(B.origin),this.direction.copy(B.direction),this}at(B,t){return t.copy(this.origin).addScaledVector(this.direction,B)}lookAt(B){return this.direction.copy(B).sub(this.origin).normalize(),this}recast(B){return this.origin.copy(this.at(B,Ve)),this}closestPointToPoint(B,t){t.subVectors(B,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(B){return Math.sqrt(this.distanceSqToPoint(B))}distanceSqToPoint(B){let t=Ve.subVectors(B,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(B):(Ve.copy(this.origin).addScaledVector(this.direction,t),Ve.distanceToSquared(B))}distanceSqToSegment(B,t,i,U){wd.copy(B).add(t).multiplyScalar(.5),Hr.copy(t).sub(B).normalize(),Er.copy(this.origin).sub(wd);let s=B.distanceTo(t)*.5,n=-this.direction.dot(Hr),r=Er.dot(this.direction),A=-Er.dot(Hr),a=Er.lengthSq(),d=Math.abs(1-n*n),o,c,p,l;if(d>0)if(o=n*A-r,c=n*r-A,l=s*d,o>=0)if(c>=-l)if(c<=l){let x=1/d;o*=x,c*=x,p=o*(o+n*c+2*r)+c*(n*o+c+2*A)+a}else c=s,o=Math.max(0,-(n*c+r)),p=-o*o+c*(c+2*A)+a;else c=-s,o=Math.max(0,-(n*c+r)),p=-o*o+c*(c+2*A)+a;else c<=-l?(o=Math.max(0,-(-n*s+r)),c=o>0?-s:Math.min(Math.max(-s,-A),s),p=-o*o+c*(c+2*A)+a):c<=l?(o=0,c=Math.min(Math.max(-s,-A),s),p=c*(c+2*A)+a):(o=Math.max(0,-(n*s+r)),c=o>0?s:Math.min(Math.max(-s,-A),s),p=-o*o+c*(c+2*A)+a);else c=n>0?-s:s,o=Math.max(0,-(n*c+r)),p=-o*o+c*(c+2*A)+a;return i&&i.copy(this.origin).addScaledVector(this.direction,o),U&&U.copy(wd).addScaledVector(Hr,c),p}intersectSphere(B,t){if(B.radius<0)return null;Ve.subVectors(B.center,this.origin);let i=Ve.dot(this.direction),U=Ve.dot(Ve)-i*i,s=B.radius*B.radius;if(U>s)return null;let n=Math.sqrt(s-U),r=i-n,A=i+n;return A<0?null:r<0?this.at(A,t):this.at(r,t)}intersectsSphere(B){return B.radius<0?!1:this.distanceSqToPoint(B.center)<=B.radius*B.radius}distanceToPlane(B){let t=B.normal.dot(this.direction);if(t===0)return B.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(B.normal)+B.constant)/t;return i>=0?i:null}intersectPlane(B,t){let i=this.distanceToPlane(B);return i===null?null:this.at(i,t)}intersectsPlane(B){let t=B.distanceToPoint(this.origin);return t===0||B.normal.dot(this.direction)*t<0}intersectBox(B,t){let i,U,s,n,r,A,a=1/this.direction.x,d=1/this.direction.y,o=1/this.direction.z,c=this.origin;return a>=0?(i=(B.min.x-c.x)*a,U=(B.max.x-c.x)*a):(i=(B.max.x-c.x)*a,U=(B.min.x-c.x)*a),d>=0?(s=(B.min.y-c.y)*d,n=(B.max.y-c.y)*d):(s=(B.max.y-c.y)*d,n=(B.min.y-c.y)*d),i>n||s>U||((s>i||isNaN(i))&&(i=s),(n<U||isNaN(U))&&(U=n),o>=0?(r=(B.min.z-c.z)*o,A=(B.max.z-c.z)*o):(r=(B.max.z-c.z)*o,A=(B.min.z-c.z)*o),i>A||r>U)||((r>i||i!==i)&&(i=r),(A<U||U!==U)&&(U=A),U<0)?null:this.at(i>=0?i:U,t)}intersectsBox(B){return this.intersectBox(B,Ve)!==null}intersectTriangle(B,t,i,U,s){let n=this.origin,r=this.direction,A=r.x,a=r.y,d=r.z,o=B.x-n.x,c=B.y-n.y,p=B.z-n.z,l=t.x-n.x,x=t.y-n.y,h=t.z-n.z,m=i.x-n.x,u=i.y-n.y,Z=i.z-n.z,I=Math.abs(A),M=Math.abs(a),R=Math.abs(d),k,$,q,g,f,K,N,b,O,G,j,v;if(I>=M&&I>=R?(q=A,K=o,O=l,v=m,A>=0?(k=a,$=d,g=c,f=p,N=x,b=h,G=u,j=Z):(k=d,$=a,g=p,f=c,N=h,b=x,G=Z,j=u)):M>=R?(q=a,K=c,O=x,v=u,a>=0?(k=d,$=A,g=p,f=o,N=h,b=l,G=Z,j=m):(k=A,$=d,g=o,f=p,N=l,b=h,G=m,j=Z)):(q=d,K=p,O=h,v=Z,d>=0?(k=A,$=a,g=o,f=c,N=l,b=x,G=m,j=u):(k=a,$=A,g=c,f=o,N=x,b=l,G=u,j=m)),q===0)return null;let z=k/q,y=$/q,H=1/q,Y=g-z*K,nB=f-y*K,T=N-z*O,V=b-y*O,iB=G-z*v,dB=j-y*v,rB=iB*V-dB*T,lB=Y*dB-nB*iB,EB=T*nB-V*Y;if(U){if(rB<0||lB<0||EB<0)return null}else if((rB<0||lB<0||EB<0)&&(rB>0||lB>0||EB>0))return null;let oB=rB+lB+EB;if(oB===0)return null;let JB=H*(rB*K+lB*O+EB*v);return(oB>0?JB<0:JB>0)?null:this.at(JB/oB,s)}applyMatrix4(B){return this.origin.applyMatrix4(B),this.direction.transformDirection(B),this}equals(B){return B.origin.equals(this.origin)&&B.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class extends we{constructor(B){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new LB(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(B)}copy(B){return super.copy(B),this.color.copy(B.color),this.map=B.map,this.lightMap=B.lightMap,this.lightMapIntensity=B.lightMapIntensity,this.aoMap=B.aoMap,this.aoMapIntensity=B.aoMapIntensity,this.specularMap=B.specularMap,this.alphaMap=B.alphaMap,this.envMap=B.envMap,this.envMapRotation.copy(B.envMapRotation),this.combine=B.combine,this.reflectivity=B.reflectivity,this.refractionRatio=B.refractionRatio,this.wireframe=B.wireframe,this.wireframeLinewidth=B.wireframeLinewidth,this.wireframeLinecap=B.wireframeLinecap,this.wireframeLinejoin=B.wireframeLinejoin,this.fog=B.fog,this}},Xh=new Ut,zU=new OU,Tr=new me,yh=new F,Vr=new F,Lr=new F,Pr=new F,Qd=new F,wr=new F,Fh=new F,Qr=new F,CB=class extends Dt{constructor(B=new dt,t=new ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=B,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(B,t){return super.copy(B,t),B.morphTargetInfluences!==void 0?this.morphTargetInfluences=B.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,B.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},B.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(B.material)?B.material.slice():B.material,this.geometry=B.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let U=t[i[0]];if(U!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=U.length;s<n;s++){let r=U[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(B,t){let i=this.geometry,U=i.attributes.position,s=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(U,B);let r=this.morphTargetInfluences;if(s&&r){wr.set(0,0,0);for(let A=0,a=s.length;A<a;A++){let d=r[A],o=s[A];d!==0&&(Qd.fromBufferAttribute(o,B),n?wr.addScaledVector(Qd,d):wr.addScaledVector(Qd.sub(t),d))}t.add(wr)}return t}intersectsFrustum(B){return B.intersectsObject(this)}raycast(B,t){let i=this.geometry,U=this.material,s=this.matrixWorld;U!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tr.copy(i.boundingSphere),Tr.applyMatrix4(s),zU.copy(B.ray).recast(B.near),!(Tr.containsPoint(zU.origin)===!1&&(zU.intersectSphere(Tr,yh)===null||zU.origin.distanceToSquared(yh)>(B.far-B.near)**2))&&(Xh.copy(s).invert(),zU.copy(B.ray).applyMatrix4(Xh),!(i.boundingBox!==null&&zU.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(B,t,zU)))}_computeIntersections(B,t,i){let U,s=this.geometry,n=this.material,r=s.index,A=s.attributes.position,a=s.attributes.uv,d=s.attributes.uv1,o=s.attributes.normal,c=s.groups,p=s.drawRange;if(r!==null)if(Array.isArray(n))for(let l=0,x=c.length;l<x;l++){let h=c[l],m=n[h.materialIndex],u=Math.max(h.start,p.start),Z=Math.min(r.count,Math.min(h.start+h.count,p.start+p.count));for(let I=u,M=Z;I<M;I+=3){let R=r.getX(I),k=r.getX(I+1),$=r.getX(I+2);U=Yr(this,m,B,i,a,d,o,R,k,$),U&&(U.faceIndex=Math.floor(I/3),U.face.materialIndex=h.materialIndex,t.push(U))}}else{let l=Math.max(0,p.start),x=Math.min(r.count,p.start+p.count);for(let h=l,m=x;h<m;h+=3){let u=r.getX(h),Z=r.getX(h+1),I=r.getX(h+2);U=Yr(this,n,B,i,a,d,o,u,Z,I),U&&(U.faceIndex=Math.floor(h/3),t.push(U))}}else if(A!==void 0)if(Array.isArray(n))for(let l=0,x=c.length;l<x;l++){let h=c[l],m=n[h.materialIndex],u=Math.max(h.start,p.start),Z=Math.min(A.count,Math.min(h.start+h.count,p.start+p.count));for(let I=u,M=Z;I<M;I+=3){let R=I,k=I+1,$=I+2;U=Yr(this,m,B,i,a,d,o,R,k,$),U&&(U.faceIndex=Math.floor(I/3),U.face.materialIndex=h.materialIndex,t.push(U))}}else{let l=Math.max(0,p.start),x=Math.min(A.count,p.start+p.count);for(let h=l,m=x;h<m;h+=3){let u=h,Z=h+1,I=h+2;U=Yr(this,n,B,i,a,d,o,u,Z,I),U&&(U.faceIndex=Math.floor(h/3),t.push(U))}}}};function tk(e,B,t,i,U,s,n,r){let A;if(B.side===Lt?A=i.intersectTriangle(n,s,U,!0,r):A=i.intersectTriangle(U,s,n,B.side===qU,r),A===null)return null;Qr.copy(r),Qr.applyMatrix4(e.matrixWorld);let a=t.ray.origin.distanceTo(Qr);return a<t.near||a>t.far?null:{distance:a,point:Qr.clone(),object:e}}function Yr(e,B,t,i,U,s,n,r,A,a){e.getVertexPosition(r,Vr),e.getVertexPosition(A,Lr),e.getVertexPosition(a,Pr);let d=tk(e,B,t,i,Vr,Lr,Pr,Fh);if(d){let o=new F;kU.getBarycoord(Fh,Vr,Lr,Pr,o),U&&(d.uv=kU.getInterpolatedAttribute(U,r,A,a,o,new pB)),s&&(d.uv1=kU.getInterpolatedAttribute(s,r,A,a,o,new pB)),n&&(d.normal=kU.getInterpolatedAttribute(n,r,A,a,o,new F),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let c={a:r,b:A,c:a,normal:new F,materialIndex:0};kU.getNormal(Vr,Lr,Pr,c.normal),d.face=c,d.barycoord=o}return d}var ln=new ft,Oh=new ft,Wh=new ft,ik=new ft,vh=new Ut,Dr=new F,Yd=new me,Hh=new Ut,Dd=new OU,fn=class extends CB{constructor(B,t){super(B,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uo,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let B=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vi),this.boundingBox.makeEmpty();let t=B.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Dr),this.boundingBox.expandByPoint(Dr)}computeBoundingSphere(){let B=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new me),this.boundingSphere.makeEmpty();let t=B.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Dr),this.boundingSphere.expandByPoint(Dr)}copy(B,t){return super.copy(B,t),this.bindMode=B.bindMode,this.bindMatrix.copy(B.bindMatrix),this.bindMatrixInverse.copy(B.bindMatrixInverse),this.skeleton=B.skeleton,this.boundingBox=B.boundingBox!==null?B.boundingBox.clone():null,this.boundingSphere=B.boundingSphere!==null?B.boundingSphere.clone():null,this}raycast(B,t){let i=this.material,U=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yd.copy(this.boundingSphere),Yd.applyMatrix4(U),B.ray.intersectsSphere(Yd)!==!1&&(Hh.copy(U).invert(),Dd.copy(B.ray).applyMatrix4(Hh),!(this.boundingBox!==null&&Dd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(B,t,Dd)))}getVertexPosition(B,t){return super.getVertexPosition(B,t),this.applyBoneTransform(B,t),t}bind(B,t){this.skeleton=B,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let B=new ft,t=this.geometry.attributes.skinWeight;for(let i=0,U=t.count;i<U;i++){B.fromBufferAttribute(t,i);let s=1/B.manhattanLength();s!==1/0?B.multiplyScalar(s):B.set(1,0,0,0),t.setXYZW(i,B.x,B.y,B.z,B.w)}}updateMatrixWorld(B){super.updateMatrixWorld(B),this.bindMode===Uo?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===G0?this.bindMatrixInverse.copy(this.bindMatrix).invert():YB("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(B,t){let i=this.skeleton,U=this.geometry;Oh.fromBufferAttribute(U.attributes.skinIndex,B),Wh.fromBufferAttribute(U.attributes.skinWeight,B),t.isVector4?(ln.copy(t),t.set(0,0,0,0)):(ln.set(t.x,t.y,t.z,1),t.set(0,0,0)),ln.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let n=Wh.getComponent(s);if(n!==0){let r=Oh.getComponent(s);vh.multiplyMatrices(i.bones[r].matrixWorld,i.boneInverses[r]),t.addScaledVector(ik.copy(ln).applyMatrix4(vh),n)}}return t.isVector4&&(t.w=ln.w),t.applyMatrix4(this.bindMatrixInverse)}},Gs=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ZU=class extends Ji{constructor(B=null,t=1,i=1,U,s,n,r,A,a=Ai,d=Ai,o,c){super(null,n,r,A,a,d,U,s,o,c),this.isDataTexture=!0,this.image={data:B,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Eh=new Ut,ek=new Ut,Cn=class e{constructor(B=[],t=[]){this.uuid=iU(),this.bones=B.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let B=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(B.length*16),t.length===0)this.calculateInverses();else if(B.length!==t.length){YB("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,U=this.bones.length;i<U;i++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let B=0,t=this.bones.length;B<t;B++){let i=new Ut;this.bones[B]&&i.copy(this.bones[B].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let B=0,t=this.bones.length;B<t;B++){let i=this.bones[B];i&&i.matrixWorld.copy(this.boneInverses[B]).invert()}for(let B=0,t=this.bones.length;B<t;B++){let i=this.bones[B];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let B=this.bones,t=this.boneInverses,i=this.boneMatrices,U=this.boneTexture;for(let s=0,n=B.length;s<n;s++){let r=B[s]?B[s].matrixWorld:ek;Eh.multiplyMatrices(r,t[s]),Eh.toArray(i,s*16)}U!==null&&(U.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let B=Math.sqrt(this.bones.length*4);B=Math.ceil(B/4)*4,B=Math.max(B,4);let t=new Float32Array(B*B*4);t.set(this.boneMatrices);let i=new ZU(t,B,B,ne,Qi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(B){for(let t=0,i=this.bones.length;t<i;t++){let U=this.bones[t];if(U.name===B)return U}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(B,t){this.uuid=B.uuid;for(let i=0,U=B.bones.length;i<U;i++){let s=B.bones[i],n=t[s];n===void 0&&(YB("Skeleton: No bone found with UUID:",s),n=new Gs),this.bones.push(n),this.boneInverses.push(new Ut().fromArray(B.boneInverses[i]))}return this.init(),this}toJSON(){let B={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};B.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let U=0,s=t.length;U<s;U++){let n=t[U];B.bones.push(n.uuid);let r=i[U];B.boneInverses.push(r.toArray())}return B}},Sn=class extends nt{constructor(B,t,i,U=1){super(B,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=U}copy(B){return super.copy(B),this.meshPerAttribute=B.meshPerAttribute,this}toJSON(){let B=super.toJSON();return B.meshPerAttribute=this.meshPerAttribute,B.isInstancedBufferAttribute=!0,B}},Zs=new Ut,Th=new Ut,Ba=[],Vh=new Vi,Uk=new Ut,mn=new CB,un=new me,Li=class extends CB{constructor(B,t,i){super(B,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let U=0;U<i;U++)this.setMatrixAt(U,Uk)}computeBoundingBox(){let B=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),B.boundingBox===null&&B.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),Vh.copy(B.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Vh)}computeBoundingSphere(){let B=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new me),B.boundingSphere===null&&B.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),un.copy(B.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(un)}copy(B,t){return super.copy(B,t),this.instanceMatrix.copy(B.instanceMatrix),this.morphTexture=B.morphTexture!==null?B.morphTexture.clone():null,this.instanceColor=B.instanceColor!==null?B.instanceColor.clone():null,this.count=B.count,this.boundingBox=B.boundingBox!==null?B.boundingBox.clone():null,this.boundingSphere=B.boundingSphere!==null?B.boundingSphere.clone():null,this}getColorAt(B,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,B*3)}getMatrixAt(B,t){return t.fromArray(this.instanceMatrix.array,B*16)}getMorphAt(B,t){let i=t.morphTargetInfluences,U=this.morphTexture.source.data.data,s=i.length+1,n=B*s+1;for(let r=0;r<i.length;r++)i[r]=U[n+r]}raycast(B,t){let i=this.matrixWorld,U=this.count;if(mn.geometry=this.geometry,mn.material=this.material,mn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),un.copy(this.boundingSphere),un.applyMatrix4(i),B.ray.intersectsSphere(un)!==!1))for(let s=0;s<U;s++){this.getMatrixAt(s,Zs),Th.multiplyMatrices(i,Zs),mn.matrixWorld=Th,mn.raycast(B,Ba);for(let n=0,r=Ba.length;n<r;n++){let A=Ba[n];A.instanceId=s,A.object=this,t.push(A)}Ba.length=0}}setColorAt(B,t){return this.instanceColor===null&&(this.instanceColor=new Sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,B*3),this}setMatrixAt(B,t){return t.toArray(this.instanceMatrix.array,B*16),this}setMorphAt(B,t){let i=t.morphTargetInfluences,U=i.length+1;this.morphTexture===null&&(this.morphTexture=new ZU(new Float32Array(U*this.count),U,this.count,iA,Qi));let s=this.morphTexture.source.data.data,n=0;for(let a=0;a<i.length;a++)n+=i[a];let r=this.geometry.morphTargetsRelative?1:1-n,A=U*B;return s[A]=r,s.set(i,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_U=new me,sk=new pB(.5,.5),ta=new F,IU=class{constructor(B=new le,t=new le,i=new le,U=new le,s=new le,n=new le){this.planes=[B,t,i,U,s,n]}set(B,t,i,U,s,n){let r=this.planes;return r[0].copy(B),r[1].copy(t),r[2].copy(i),r[3].copy(U),r[4].copy(s),r[5].copy(n),this}copy(B){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(B.planes[i]);return this}setFromProjectionMatrix(B,t=ie,i=!1){let U=this.planes,s=B.elements,n=s[0],r=s[1],A=s[2],a=s[3],d=s[4],o=s[5],c=s[6],p=s[7],l=s[8],x=s[9],h=s[10],m=s[11],u=s[12],Z=s[13],I=s[14],M=s[15];if(U[0].setComponents(a-n,p-d,m-l,M-u).normalize(),U[1].setComponents(a+n,p+d,m+l,M+u).normalize(),U[2].setComponents(a+r,p+o,m+x,M+Z).normalize(),U[3].setComponents(a-r,p-o,m-x,M-Z).normalize(),i)U[4].setComponents(A,c,h,I).normalize(),U[5].setComponents(a-A,p-c,m-h,M-I).normalize();else if(U[4].setComponents(a-A,p-c,m-h,M-I).normalize(),t===ie)U[5].setComponents(a+A,p+c,m+h,M+I).normalize();else if(t===Cs)U[5].setComponents(A,c,h,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(B){if(B.boundingSphere!==void 0)B.boundingSphere===null&&B.computeBoundingSphere(),_U.copy(B.boundingSphere).applyMatrix4(B.matrixWorld);else{let t=B.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_U.copy(t.boundingSphere).applyMatrix4(B.matrixWorld)}return this.intersectsSphere(_U)}intersectsSprite(B){_U.center.set(0,0,0);let t=sk.distanceTo(B.center);return _U.radius=.7071067811865476+t,_U.applyMatrix4(B.matrixWorld),this.intersectsSphere(_U)}intersectsSphere(B){let t=this.planes,i=B.center,U=-B.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<U)return!1;return!0}intersectsBox(B){let t=this.planes;for(let i=0;i<6;i++){let U=t[i];if(ta.x=U.normal.x>0?B.max.x:B.min.x,ta.y=U.normal.y>0?B.max.y:B.min.y,ta.z=U.normal.z>0?B.max.z:B.min.z,U.distanceToPoint(ta)<0)return!1}return!0}containsPoint(B){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(B)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lh=new Ut,Ma=class e{constructor(){this.coordinateSystem=ie,this._frustums=[],this._count=0}setFromArrayCamera(B){let t=B.cameras,i=this._frustums;for(let U=0;U<t.length;U++){let s=t[U];Lh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[U]===void 0&&(i[U]=new IU),i[U].setFromProjectionMatrix(Lh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(B){return this._frustums[B]}intersectsObject(B){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(B))return!0;return!1}intersectsSprite(B){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(B))return!0;return!1}intersectsSphere(B){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(B))return!0;return!1}intersectsBox(B){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(B))return!0;return!1}containsPoint(B){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(B))return!0;return!1}copy(B){this.coordinateSystem=B.coordinateSystem;let t=this._frustums,i=B._frustums;for(let U=0;U<B._count;U++)t[U]===void 0&&(t[U]=new IU),t[U].copy(i[U]);return this._count=B._count,this}clone(){return new e().copy(this)}};var qa=class extends we{constructor(B){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new LB(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(B)}copy(B){return super.copy(B),this.color.copy(B.color),this.map=B.map,this.alphaMap=B.alphaMap,this.size=B.size,this.sizeAttenuation=B.sizeAttenuation,this.fog=B.fog,this}},Ph=new Ut,Ao=new OU,ia=new me,ea=new F,bn=class extends Dt{constructor(B=new dt,t=new qa){super(),this.isPoints=!0,this.type="Points",this.geometry=B,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(B,t){return super.copy(B,t),B.morphTargetInfluences!==void 0?this.morphTargetInfluences=B.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,B.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},B.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(B.material)?B.material.slice():B.material,this.geometry=B.geometry,this}intersectsFrustum(B){return B.intersectsObject(this)}raycast(B,t){let i=this.geometry,U=this.matrixWorld,s=B.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(U),ia.radius+=s,B.ray.intersectsSphere(ia)===!1)return;Ph.copy(U).invert(),Ao.copy(B.ray).applyMatrix4(Ph);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),A=r*r,a=i.index,o=i.attributes.position;if(a!==null){let c=Math.max(0,n.start),p=Math.min(a.count,n.start+n.count);for(let l=c,x=p;l<x;l++){let h=a.getX(l);ea.fromBufferAttribute(o,h),wh(ea,h,A,U,B,t,this)}}else{let c=Math.max(0,n.start),p=Math.min(o.count,n.start+n.count);for(let l=c,x=p;l<x;l++)ea.fromBufferAttribute(o,l),wh(ea,l,A,U,B,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let U=t[i[0]];if(U!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=U.length;s<n;s++){let r=U[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}};function wh(e,B,t,i,U,s,n){let r=Ao.distanceSqToPoint(e);if(r<t){let A=new F;Ao.closestPointToPoint(e,A),A.applyMatrix4(i);let a=U.ray.origin.distanceTo(A);if(a<U.near||a>U.far)return;s.push({distance:a,distanceToRay:Math.sqrt(r),point:A,index:B,face:null,faceIndex:null,barycoord:null,object:n})}}var Kn=class extends Ji{constructor(B=[],t=PU,i,U,s,n,r,A,a,d){super(B,t,i,U,s,n,r,A,a,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(B){this.image=B}};var ue=class extends Ji{constructor(B,t,i=wi,U,s,n,r=Ai,A=Ai,a,d=Pe,o=1){if(d!==Pe&&d!==BU)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:B,height:t,depth:o};super(c,U,s,n,r,A,d,i,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(B){return super.copy(B),this.source=new Ks(Object.assign({},B.image)),this.compareFunction=B.compareFunction,this}toJSON(B){let t=super.toJSON(B);return t.compareFunction=this.compareFunction,t}},Nn=class extends ue{constructor(B,t=wi,i=PU,U,s,n=Ai,r=Ai,A,a=Pe){let d={width:B,height:B,depth:1},o=[d,d,d,d,d,d];super(B,B,t,i,U,s,n,r,A,a),this.image=o,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(B){this.image=B}},Jn=class extends Ji{constructor(B=null){super(),this.sourceTexture=B,this.isExternalTexture=!0}copy(B){return super.copy(B),this.sourceTexture=B.sourceTexture,this}},Ne=class e extends dt{constructor(B=1,t=1,i=1,U=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:B,height:t,depth:i,widthSegments:U,heightSegments:s,depthSegments:n};let r=this;U=Math.floor(U),s=Math.floor(s),n=Math.floor(n);let A=[],a=[],d=[],o=[],c=0,p=0;l("z","y","x",-1,-1,i,t,B,n,s,0),l("z","y","x",1,-1,i,t,-B,n,s,1),l("x","z","y",1,1,B,i,t,U,n,2),l("x","z","y",1,-1,B,i,-t,U,n,3),l("x","y","z",1,-1,B,t,i,U,s,4),l("x","y","z",-1,-1,B,t,-i,U,s,5),this.setIndex(A),this.setAttribute("position",new FB(a,3)),this.setAttribute("normal",new FB(d,3)),this.setAttribute("uv",new FB(o,2));function l(x,h,m,u,Z,I,M,R,k,$,q){let g=I/k,f=M/$,K=I/2,N=M/2,b=R/2,O=k+1,G=$+1,j=0,v=0,z=new F;for(let y=0;y<G;y++){let H=y*f-N;for(let Y=0;Y<O;Y++){let nB=Y*g-K;z[x]=nB*u,z[h]=H*Z,z[m]=b,a.push(z.x,z.y,z.z),z[x]=0,z[h]=0,z[m]=R>0?1:-1,d.push(z.x,z.y,z.z),o.push(Y/k),o.push(1-y/$),j+=1}}for(let y=0;y<$;y++)for(let H=0;H<k;H++){let Y=c+H+O*y,nB=c+H+O*(y+1),T=c+(H+1)+O*(y+1),V=c+(H+1)+O*y;A.push(Y,nB,V),A.push(nB,T,V),v+=6}r.addGroup(p,v,q),p+=v,c+=j}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.width,B.height,B.depth,B.widthSegments,B.heightSegments,B.depthSegments)}},Gn=class e extends dt{constructor(B=1,t=1,i=4,U=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:B,height:t,capSegments:i,radialSegments:U,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),U=Math.max(3,Math.floor(U)),s=Math.max(1,Math.floor(s));let n=[],r=[],A=[],a=[],d=t/2,o=Math.PI/2*B,c=t,p=2*o+c,l=i*2+s,x=U+1,h=new F,m=new F;for(let u=0;u<=l;u++){let Z=0,I=0,M=0,R=0;if(u<=i){let q=u/i,g=q*Math.PI/2;I=-d-B*Math.cos(g),M=B*Math.sin(g),R=-B*Math.cos(g),Z=q*o}else if(u<=i+s){let q=(u-i)/s;I=-d+q*t,M=B,R=0,Z=o+q*c}else{let q=(u-i-s)/i,g=q*Math.PI/2;I=d+B*Math.sin(g),M=B*Math.cos(g),R=B*Math.sin(g),Z=o+c+q*o}let k=Math.max(0,Math.min(1,Z/p)),$=0;u===0?$=.5/U:u===l&&($=-.5/U);for(let q=0;q<=U;q++){let g=q/U,f=g*Math.PI*2,K=Math.sin(f),N=Math.cos(f);m.x=-M*N,m.y=I,m.z=M*K,r.push(m.x,m.y,m.z),h.set(-M*N,R,M*K),h.normalize(),A.push(h.x,h.y,h.z),a.push(g+$,k)}if(u>0){let q=(u-1)*x;for(let g=0;g<U;g++){let f=q+g,K=q+g+1,N=u*x+g,b=u*x+g+1;n.push(f,K,N),n.push(K,b,N)}}}this.setIndex(n),this.setAttribute("position",new FB(r,3)),this.setAttribute("normal",new FB(A,3)),this.setAttribute("uv",new FB(a,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.radius,B.height,B.capSegments,B.radialSegments,B.heightSegments)}},Qe=class e extends dt{constructor(B=1,t=32,i=0,U=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:B,segments:t,thetaStart:i,thetaLength:U},t=Math.max(3,t);let s=[],n=[],r=[],A=[],a=new F,d=new pB;n.push(0,0,0),r.push(0,0,1),A.push(.5,.5);for(let o=0,c=3;o<=t;o++,c+=3){let p=i+o/t*U;a.x=B*Math.cos(p),a.y=B*Math.sin(p),n.push(a.x,a.y,a.z),r.push(0,0,1),d.x=(n[c]/B+1)/2,d.y=(n[c+1]/B+1)/2,A.push(d.x,d.y)}for(let o=1;o<=t;o++)s.push(o,o+1,0);this.setIndex(s),this.setAttribute("position",new FB(n,3)),this.setAttribute("normal",new FB(r,3)),this.setAttribute("uv",new FB(A,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.radius,B.segments,B.thetaStart,B.thetaLength)}},ke=class e extends dt{constructor(B=1,t=1,i=1,U=32,s=1,n=!1,r=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:B,radiusBottom:t,height:i,radialSegments:U,heightSegments:s,openEnded:n,thetaStart:r,thetaLength:A};let a=this;U=Math.floor(U),s=Math.floor(s);let d=[],o=[],c=[],p=[],l=0,x=[],h=i/2,m=0;u(),n===!1&&(B>0&&Z(!0),t>0&&Z(!1)),this.setIndex(d),this.setAttribute("position",new FB(o,3)),this.setAttribute("normal",new FB(c,3)),this.setAttribute("uv",new FB(p,2));function u(){let I=new F,M=new F,R=0,k=(t-B)/i;for(let $=0;$<=s;$++){let q=[],g=$/s,f=g*(t-B)+B;for(let K=0;K<=U;K++){let N=K/U,b=N*A+r,O=Math.sin(b),G=Math.cos(b);M.x=f*O,M.y=-g*i+h,M.z=f*G,o.push(M.x,M.y,M.z),I.set(O,k,G).normalize(),c.push(I.x,I.y,I.z),p.push(N,1-g),q.push(l++)}x.push(q)}for(let $=0;$<U;$++)for(let q=0;q<s;q++){let g=x[q][$],f=x[q+1][$],K=x[q+1][$+1],N=x[q][$+1];(B>0||q!==0)&&(d.push(g,f,N),R+=3),(t>0||q!==s-1)&&(d.push(f,K,N),R+=3)}a.addGroup(m,R,0),m+=R}function Z(I){let M=l,R=new pB,k=new F,$=0,q=I===!0?B:t,g=I===!0?1:-1;for(let K=1;K<=U;K++)o.push(0,h*g,0),c.push(0,g,0),p.push(.5,.5),l++;let f=l;for(let K=0;K<=U;K++){let b=K/U*A+r,O=Math.cos(b),G=Math.sin(b);k.x=q*G,k.y=h*g,k.z=q*O,o.push(k.x,k.y,k.z),c.push(0,g,0),R.x=O*.5+.5,R.y=G*.5*g+.5,p.push(R.x,R.y),l++}for(let K=0;K<U;K++){let N=M+K,b=f+K;I===!0?d.push(b,b+1,N):d.push(b+1,b,N),$+=3}a.addGroup(m,$,I===!0?1:2),m+=$}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.radiusTop,B.radiusBottom,B.height,B.radialSegments,B.heightSegments,B.openEnded,B.thetaStart,B.thetaLength)}},js=class e extends ke{constructor(B=1,t=1,i=32,U=1,s=!1,n=0,r=Math.PI*2){super(0,B,t,i,U,s,n,r),this.type="ConeGeometry",this.parameters={radius:B,height:t,radialSegments:i,heightSegments:U,openEnded:s,thetaStart:n,thetaLength:r}}static fromJSON(B){return new e(B.radius,B.height,B.radialSegments,B.heightSegments,B.openEnded,B.thetaStart,B.thetaLength)}},jn=class e extends dt{constructor(B=[],t=[],i=1,U=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:B,indices:t,radius:i,detail:U};let s=[],n=[];r(U),a(i),d(),this.setAttribute("position",new FB(s,3)),this.setAttribute("normal",new FB(s.slice(),3)),this.setAttribute("uv",new FB(n,2)),U===0?this.computeVertexNormals():this.normalizeNormals();function r(u){let Z=new F,I=new F,M=new F;for(let R=0;R<t.length;R+=3)p(t[R+0],Z),p(t[R+1],I),p(t[R+2],M),A(Z,I,M,u)}function A(u,Z,I,M){let R=M+1,k=[];for(let $=0;$<=R;$++){k[$]=[];let q=u.clone().lerp(I,$/R),g=Z.clone().lerp(I,$/R),f=R-$;for(let K=0;K<=f;K++)K===0&&$===R?k[$][K]=q:k[$][K]=q.clone().lerp(g,K/f)}for(let $=0;$<R;$++)for(let q=0;q<2*(R-$)-1;q++){let g=Math.floor(q/2);q%2===0?(c(k[$][g+1]),c(k[$+1][g]),c(k[$][g])):(c(k[$][g+1]),c(k[$+1][g+1]),c(k[$+1][g]))}}function a(u){let Z=new F;for(let I=0;I<s.length;I+=3)Z.x=s[I+0],Z.y=s[I+1],Z.z=s[I+2],Z.normalize().multiplyScalar(u),s[I+0]=Z.x,s[I+1]=Z.y,s[I+2]=Z.z}function d(){let u=new F;for(let Z=0;Z<s.length;Z+=3){u.x=s[Z+0],u.y=s[Z+1],u.z=s[Z+2];let I=h(u)/2/Math.PI+.5,M=m(u)/Math.PI+.5;n.push(I,1-M)}l(),o()}function o(){for(let u=0;u<n.length;u+=6){let Z=n[u+0],I=n[u+2],M=n[u+4],R=Math.max(Z,I,M),k=Math.min(Z,I,M);R>.9&&k<.1&&(Z<.2&&(n[u+0]+=1),I<.2&&(n[u+2]+=1),M<.2&&(n[u+4]+=1))}}function c(u){s.push(u.x,u.y,u.z)}function p(u,Z){let I=u*3;Z.x=B[I+0],Z.y=B[I+1],Z.z=B[I+2]}function l(){let u=new F,Z=new F,I=new F,M=new F,R=new pB,k=new pB,$=new pB;for(let q=0,g=0;q<s.length;q+=9,g+=6){u.set(s[q+0],s[q+1],s[q+2]),Z.set(s[q+3],s[q+4],s[q+5]),I.set(s[q+6],s[q+7],s[q+8]),R.set(n[g+0],n[g+1]),k.set(n[g+2],n[g+3]),$.set(n[g+4],n[g+5]),M.copy(u).add(Z).add(I).divideScalar(3);let f=h(M);x(R,g+0,u,f),x(k,g+2,Z,f),x($,g+4,I,f)}}function x(u,Z,I,M){M<0&&u.x===1&&(n[Z]=u.x-1),I.x===0&&I.z===0&&(n[Z]=M/2/Math.PI+.5)}function h(u){return Math.atan2(u.z,-u.x)}function m(u){return Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.vertices,B.indices,B.radius,B.detail)}};var Gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){YB("Curve: .getPoint() not implemented.")}getPointAt(B,t){let i=this.getUtoTmapping(B);return this.getPoint(i,t)}getPoints(B=5){let t=[];for(let i=0;i<=B;i++)t.push(this.getPoint(i/B));return t}getSpacedPoints(B=5){let t=[];for(let i=0;i<=B;i++)t.push(this.getPointAt(i/B));return t}getLength(){let B=this.getLengths();return B[B.length-1]}getLengths(B=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===B+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,U=this.getPoint(0),s=0;t.push(0);for(let n=1;n<=B;n++)i=this.getPoint(n/B),s+=i.distanceTo(U),t.push(s),U=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(B,t=null){let i=this.getLengths(),U=0,s=i.length,n;t?n=t:n=B*i[s-1];let r=0,A=s-1,a;for(;r<=A;)if(U=Math.floor(r+(A-r)/2),a=i[U]-n,a<0)r=U+1;else if(a>0)A=U-1;else{A=U;break}if(U=A,i[U]===n)return U/(s-1);let d=i[U],c=i[U+1]-d,p=(n-d)/c;return(U+p)/(s-1)}getTangent(B,t){let U=B-1e-4,s=B+1e-4;U<0&&(U=0),s>1&&(s=1);let n=this.getPoint(U),r=this.getPoint(s),A=t||(n.isVector2?new pB:new F);return A.copy(r).sub(n).normalize(),A}getTangentAt(B,t){let i=this.getUtoTmapping(B);return this.getTangent(i,t)}computeFrenetFrames(B,t=!1){let i=new F,U=[],s=[],n=[],r=new F,A=new Ut;for(let p=0;p<=B;p++){let l=p/B;U[p]=this.getTangentAt(l,new F)}s[0]=new F,n[0]=new F;let a=Number.MAX_VALUE,d=Math.abs(U[0].x),o=Math.abs(U[0].y),c=Math.abs(U[0].z);d<=a&&(a=d,i.set(1,0,0)),o<=a&&(a=o,i.set(0,1,0)),c<=a&&i.set(0,0,1),r.crossVectors(U[0],i).normalize(),s[0].crossVectors(U[0],r),n[0].crossVectors(U[0],s[0]);for(let p=1;p<=B;p++){if(s[p]=s[p-1].clone(),n[p]=n[p-1].clone(),r.crossVectors(U[p-1],U[p]),r.length()>Number.EPSILON){r.normalize();let l=Math.acos(xt(U[p-1].dot(U[p]),-1,1));s[p].applyMatrix4(A.makeRotationAxis(r,l))}n[p].crossVectors(U[p],s[p])}if(t===!0){let p=Math.acos(xt(s[0].dot(s[B]),-1,1));p/=B,U[0].dot(r.crossVectors(s[0],s[B]))>0&&(p=-p);for(let l=1;l<=B;l++)s[l].applyMatrix4(A.makeRotationAxis(U[l],p*l)),n[l].crossVectors(U[l],s[l])}return{tangents:U,normals:s,binormals:n}}clone(){return new this.constructor().copy(this)}copy(B){return this.arcLengthDivisions=B.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let B={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return B.arcLengthDivisions=this.arcLengthDivisions,B.type=this.type,B}fromJSON(B){return this.arcLengthDivisions=B.arcLengthDivisions,this.cacheArcLengths=null,this}},zs=class extends Gi{constructor(B=0,t=0,i=1,U=1,s=0,n=Math.PI*2,r=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=B,this.aY=t,this.xRadius=i,this.yRadius=U,this.aStartAngle=s,this.aEndAngle=n,this.aClockwise=r,this.aRotation=A}getPoint(B,t=new pB){let i=t,U=Math.PI*2,s=this.aEndAngle-this.aStartAngle,n=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=U;for(;s>U;)s-=U;s<Number.EPSILON&&(n?s=0:s=U),this.aClockwise===!0&&!n&&(s===U?s=-U:s=s-U);let r=this.aStartAngle+B*s,A=this.aX+this.xRadius*Math.cos(r),a=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){let d=Math.cos(this.aRotation),o=Math.sin(this.aRotation),c=A-this.aX,p=a-this.aY;A=c*d-p*o+this.aX,a=c*o+p*d+this.aY}return i.set(A,a)}copy(B){return super.copy(B),this.aX=B.aX,this.aY=B.aY,this.xRadius=B.xRadius,this.yRadius=B.yRadius,this.aStartAngle=B.aStartAngle,this.aEndAngle=B.aEndAngle,this.aClockwise=B.aClockwise,this.aRotation=B.aRotation,this}toJSON(){let B=super.toJSON();return B.aX=this.aX,B.aY=this.aY,B.xRadius=this.xRadius,B.yRadius=this.yRadius,B.aStartAngle=this.aStartAngle,B.aEndAngle=this.aEndAngle,B.aClockwise=this.aClockwise,B.aRotation=this.aRotation,B}fromJSON(B){return super.fromJSON(B),this.aX=B.aX,this.aY=B.aY,this.xRadius=B.xRadius,this.yRadius=B.yRadius,this.aStartAngle=B.aStartAngle,this.aEndAngle=B.aEndAngle,this.aClockwise=B.aClockwise,this.aRotation=B.aRotation,this}},fa=class extends zs{constructor(B,t,i,U,s,n){super(B,t,i,i,U,s,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Eo(){let e=0,B=0,t=0,i=0;function U(s,n,r,A){e=s,B=r,t=-3*s+3*n-2*r-A,i=2*s-2*n+r+A}return{initCatmullRom:function(s,n,r,A,a){U(n,r,a*(r-s),a*(A-n))},initNonuniformCatmullRom:function(s,n,r,A,a,d,o){let c=(n-s)/a-(r-s)/(a+d)+(r-n)/d,p=(r-n)/d-(A-n)/(d+o)+(A-r)/o;c*=d,p*=d,U(n,r,c,p)},calc:function(s){let n=s*s,r=n*s;return e+B*s+t*n+i*r}}}var Qh=new F,Yh=new F,Bo=new Eo,to=new Eo,io=new Eo,_s=class extends Gi{constructor(B=[],t=!1,i="centripetal",U=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=B,this.closed=t,this.curveType=i,this.tension=U}getPoint(B,t=new F){let i=t,U=this.points,s=U.length,n=(s-(this.closed?0:1))*B,r=Math.floor(n),A=n-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:A===0&&r===s-1&&(r=s-2,A=1);let a,d;this.closed||r>0?a=U[(r-1)%s]:(Yh.subVectors(U[0],U[1]).add(U[0]),a=Yh);let o=U[r%s],c=U[(r+1)%s];if(this.closed||r+2<s?d=U[(r+2)%s]:(Qh.subVectors(U[s-1],U[s-2]).add(U[s-1]),d=Qh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,l=Math.pow(a.distanceToSquared(o),p),x=Math.pow(o.distanceToSquared(c),p),h=Math.pow(c.distanceToSquared(d),p);x<1e-4&&(x=1),l<1e-4&&(l=x),h<1e-4&&(h=x),Bo.initNonuniformCatmullRom(a.x,o.x,c.x,d.x,l,x,h),to.initNonuniformCatmullRom(a.y,o.y,c.y,d.y,l,x,h),io.initNonuniformCatmullRom(a.z,o.z,c.z,d.z,l,x,h)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(a.x,o.x,c.x,d.x,this.tension),to.initCatmullRom(a.y,o.y,c.y,d.y,this.tension),io.initCatmullRom(a.z,o.z,c.z,d.z,this.tension));return i.set(Bo.calc(A),to.calc(A),io.calc(A)),i}copy(B){super.copy(B),this.points=[];for(let t=0,i=B.points.length;t<i;t++){let U=B.points[t];this.points.push(U.clone())}return this.closed=B.closed,this.curveType=B.curveType,this.tension=B.tension,this}toJSON(){let B=super.toJSON();B.points=[];for(let t=0,i=this.points.length;t<i;t++){let U=this.points[t];B.points.push(U.toArray())}return B.closed=this.closed,B.curveType=this.curveType,B.tension=this.tension,B}fromJSON(B){super.fromJSON(B),this.points=[];for(let t=0,i=B.points.length;t<i;t++){let U=B.points[t];this.points.push(new F().fromArray(U))}return this.closed=B.closed,this.curveType=B.curveType,this.tension=B.tension,this}};function Dh(e,B,t,i,U){let s=(i-B)*.5,n=(U-t)*.5,r=e*e,A=e*r;return(2*t-2*i+s+n)*A+(-3*t+3*i-2*s-n)*r+s*e+t}function nk(e,B){let t=1-e;return t*t*B}function rk(e,B){return 2*(1-e)*e*B}function ak(e,B){return e*e*B}function Zn(e,B,t,i){return nk(e,B)+rk(e,t)+ak(e,i)}function Ak(e,B){let t=1-e;return t*t*t*B}function dk(e,B){let t=1-e;return 3*t*t*e*B}function ok(e,B){return 3*(1-e)*e*e*B}function ck(e,B){return e*e*e*B}function In(e,B,t,i,U){return Ak(e,B)+dk(e,t)+ok(e,i)+ck(e,U)}var zn=class extends Gi{constructor(B=new pB,t=new pB,i=new pB,U=new pB){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=B,this.v1=t,this.v2=i,this.v3=U}getPoint(B,t=new pB){let i=t,U=this.v0,s=this.v1,n=this.v2,r=this.v3;return i.set(In(B,U.x,s.x,n.x,r.x),In(B,U.y,s.y,n.y,r.y)),i}copy(B){return super.copy(B),this.v0.copy(B.v0),this.v1.copy(B.v1),this.v2.copy(B.v2),this.v3.copy(B.v3),this}toJSON(){let B=super.toJSON();return B.v0=this.v0.toArray(),B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B.v3=this.v3.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v0.fromArray(B.v0),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this.v3.fromArray(B.v3),this}},Ca=class extends Gi{constructor(B=new F,t=new F,i=new F,U=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=B,this.v1=t,this.v2=i,this.v3=U}getPoint(B,t=new F){let i=t,U=this.v0,s=this.v1,n=this.v2,r=this.v3;return i.set(In(B,U.x,s.x,n.x,r.x),In(B,U.y,s.y,n.y,r.y),In(B,U.z,s.z,n.z,r.z)),i}copy(B){return super.copy(B),this.v0.copy(B.v0),this.v1.copy(B.v1),this.v2.copy(B.v2),this.v3.copy(B.v3),this}toJSON(){let B=super.toJSON();return B.v0=this.v0.toArray(),B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B.v3=this.v3.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v0.fromArray(B.v0),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this.v3.fromArray(B.v3),this}},_n=class extends Gi{constructor(B=new pB,t=new pB){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=B,this.v2=t}getPoint(B,t=new pB){let i=t;return B===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(B).add(this.v1)),i}getPointAt(B,t){return this.getPoint(B,t)}getTangent(B,t=new pB){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(B,t){return this.getTangent(B,t)}copy(B){return super.copy(B),this.v1.copy(B.v1),this.v2.copy(B.v2),this}toJSON(){let B=super.toJSON();return B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this}},Sa=class extends Gi{constructor(B=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=B,this.v2=t}getPoint(B,t=new F){let i=t;return B===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(B).add(this.v1)),i}getPointAt(B,t){return this.getPoint(B,t)}getTangent(B,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(B,t){return this.getTangent(B,t)}copy(B){return super.copy(B),this.v1.copy(B.v1),this.v2.copy(B.v2),this}toJSON(){let B=super.toJSON();return B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this}},Xn=class extends Gi{constructor(B=new pB,t=new pB,i=new pB){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=B,this.v1=t,this.v2=i}getPoint(B,t=new pB){let i=t,U=this.v0,s=this.v1,n=this.v2;return i.set(Zn(B,U.x,s.x,n.x),Zn(B,U.y,s.y,n.y)),i}copy(B){return super.copy(B),this.v0.copy(B.v0),this.v1.copy(B.v1),this.v2.copy(B.v2),this}toJSON(){let B=super.toJSON();return B.v0=this.v0.toArray(),B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v0.fromArray(B.v0),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this}},yn=class extends Gi{constructor(B=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=B,this.v1=t,this.v2=i}getPoint(B,t=new F){let i=t,U=this.v0,s=this.v1,n=this.v2;return i.set(Zn(B,U.x,s.x,n.x),Zn(B,U.y,s.y,n.y),Zn(B,U.z,s.z,n.z)),i}copy(B){return super.copy(B),this.v0.copy(B.v0),this.v1.copy(B.v1),this.v2.copy(B.v2),this}toJSON(){let B=super.toJSON();return B.v0=this.v0.toArray(),B.v1=this.v1.toArray(),B.v2=this.v2.toArray(),B}fromJSON(B){return super.fromJSON(B),this.v0.fromArray(B.v0),this.v1.fromArray(B.v1),this.v2.fromArray(B.v2),this}},Fn=class extends Gi{constructor(B=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=B}getPoint(B,t=new pB){let i=t,U=this.points,s=(U.length-1)*B,n=Math.floor(s),r=s-n,A=U[n===0?n:n-1],a=U[n],d=U[n>U.length-2?U.length-1:n+1],o=U[n>U.length-3?U.length-1:n+2];return i.set(Dh(r,A.x,a.x,d.x,o.x),Dh(r,A.y,a.y,d.y,o.y)),i}copy(B){super.copy(B),this.points=[];for(let t=0,i=B.points.length;t<i;t++){let U=B.points[t];this.points.push(U.clone())}return this}toJSON(){let B=super.toJSON();B.points=[];for(let t=0,i=this.points.length;t<i;t++){let U=this.points[t];B.points.push(U.toArray())}return B}fromJSON(B){super.fromJSON(B),this.points=[];for(let t=0,i=B.points.length;t<i;t++){let U=B.points[t];this.points.push(new pB().fromArray(U))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:fa,CatmullRomCurve3:_s,CubicBezierCurve:zn,CubicBezierCurve3:Ca,EllipseCurve:zs,LineCurve:_n,LineCurve3:Sa,QuadraticBezierCurve:Xn,QuadraticBezierCurve3:yn,SplineCurve:Fn}),Ka=class extends Gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(B){this.curves.push(B)}closePath(){let B=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!B.equals(t)){let i=B.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[i](t,B))}return this}getPoint(B,t){let i=B*this.getLength(),U=this.getCurveLengths(),s=0;for(;s<U.length;){if(U[s]>=i){let n=U[s]-i,r=this.curves[s],A=r.getLength(),a=A===0?0:1-n/A;return r.getPointAt(a,t)}s++}return null}getLength(){let B=this.getCurveLengths();return B[B.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let B=[],t=0;for(let i=0,U=this.curves.length;i<U;i++)t+=this.curves[i].getLength(),B.push(t);return this.cacheLengths=B,B}getSpacedPoints(B=40){let t=[];for(let i=0;i<=B;i++)t.push(this.getPoint(i/B));return this.autoClose&&t.push(t[0]),t}getPoints(B=12){let t=[],i;for(let U=0,s=this.curves;U<s.length;U++){let n=s[U],r=n.isEllipseCurve?B*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?B*n.points.length:B,A=n.getPoints(r);for(let a=0;a<A.length;a++){let d=A[a];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(B){super.copy(B),this.curves=[];for(let t=0,i=B.curves.length;t<i;t++){let U=B.curves[t];this.curves.push(U.clone())}return this.autoClose=B.autoClose,this.cacheLengths=null,this}toJSON(){let B=super.toJSON();B.autoClose=this.autoClose,B.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let U=this.curves[t];B.curves.push(U.toJSON())}return B}fromJSON(B){super.fromJSON(B),this.autoClose=B.autoClose,this.curves=[];for(let t=0,i=B.curves.length;t<i;t++){let U=B.curves[t];this.curves.push(new ba[U.type]().fromJSON(U))}return this.cacheLengths=null,this}},On=class extends Ka{constructor(B){super(),this.type="Path",this.currentPoint=new pB,B&&this.setFromPoints(B)}setFromPoints(B){this.moveTo(B[0].x,B[0].y);for(let t=1,i=B.length;t<i;t++)this.lineTo(B[t].x,B[t].y);return this}moveTo(B,t){return this.currentPoint.set(B,t),this}lineTo(B,t){let i=new _n(this.currentPoint.clone(),new pB(B,t));return this.curves.push(i),this.currentPoint.set(B,t),this}quadraticCurveTo(B,t,i,U){let s=new Xn(this.currentPoint.clone(),new pB(B,t),new pB(i,U));return this.curves.push(s),this.currentPoint.set(i,U),this}bezierCurveTo(B,t,i,U,s,n){let r=new zn(this.currentPoint.clone(),new pB(B,t),new pB(i,U),new pB(s,n));return this.curves.push(r),this.currentPoint.set(s,n),this}splineThru(B){let t=[this.currentPoint.clone()].concat(B),i=new Fn(t);return this.curves.push(i),this.currentPoint.copy(B[B.length-1]),this}arc(B,t,i,U,s,n){let r=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(B+r,t+A,i,U,s,n),this}absarc(B,t,i,U,s,n){return this.absellipse(B,t,i,i,U,s,n),this}ellipse(B,t,i,U,s,n,r,A){let a=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(B+a,t+d,i,U,s,n,r,A),this}absellipse(B,t,i,U,s,n,r,A){let a=new zs(B,t,i,U,s,n,r,A);if(this.curves.length>0){let o=a.getPoint(0);o.equals(this.currentPoint)||this.lineTo(o.x,o.y)}this.curves.push(a);let d=a.getPoint(1);return this.currentPoint.copy(d),this}copy(B){return super.copy(B),this.currentPoint.copy(B.currentPoint),this}toJSON(){let B=super.toJSON();return B.currentPoint=this.currentPoint.toArray(),B}fromJSON(B){return super.fromJSON(B),this.currentPoint.fromArray(B.currentPoint),this}},$U=class extends On{constructor(B){super(B),this.uuid=iU(),this.type="Shape",this.holes=[]}getPointsHoles(B){let t=[];for(let i=0,U=this.holes.length;i<U;i++)t[i]=this.holes[i].getPoints(B);return t}extractPoints(B){return{shape:this.getPoints(B),holes:this.getPointsHoles(B)}}copy(B){super.copy(B),this.holes=[];for(let t=0,i=B.holes.length;t<i;t++){let U=B.holes[t];this.holes.push(U.clone())}return this}toJSON(){let B=super.toJSON();B.uuid=this.uuid,B.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let U=this.holes[t];B.holes.push(U.toJSON())}return B}fromJSON(B){super.fromJSON(B),this.uuid=B.uuid,this.holes=[];for(let t=0,i=B.holes.length;t<i;t++){let U=B.holes[t];this.holes.push(new On().fromJSON(U))}return this}};function hk(e,B,t=2){let i=B&&B.length,U=i?B[0]*t:e.length,s=w0(e,0,U,t,!0),n=[];if(!s||s.next===s.prev)return n;let r,A,a;if(i&&(s=kk(e,B,s,t)),e.length>80*t){r=e[0],A=e[1];let d=r,o=A;for(let c=t;c<U;c+=t){let p=e[c],l=e[c+1];p<r&&(r=p),l<A&&(A=l),p>d&&(d=p),l>o&&(o=l)}a=Math.max(d-r,o-A),a=a!==0?32767/a:0}return Wn(s,n,t,r,A,a,0),n}function w0(e,B,t,i,U){let s;if(U===Sk(e,B,t,i)>0)for(let n=B;n<t;n+=i)s=B0(n/i|0,e[n],e[n+1],s);else for(let n=t-i;n>=B;n-=i)s=B0(n/i|0,e[n],e[n+1],s);return s&&Xs(s,s.next)&&(Hn(s),s=s.next),s}function WU(e,B){if(!e)return e;B||(B=e);let t=e,i;do if(i=!1,!t.steiner&&(Xs(t,t.next)||Et(t.prev,t,t.next)===0)){if(Hn(t),t=B=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==B);return B}function Wn(e,B,t,i,U,s,n){if(!e)return;!n&&s&&Rk(e,i,U,s);let r=e;for(;e.prev!==e.next;){let A=e.prev,a=e.next;if(s?lk(e,i,U,s):pk(e)){B.push(A.i,e.i,a.i),Hn(e),e=a.next,r=a.next;continue}if(e=a,e===r){n?n===1?(e=mk(WU(e),B),Wn(e,B,t,i,U,s,2)):n===2&&uk(e,B,t,i,U,s):Wn(WU(e),B,t,i,U,s,1);break}}}function pk(e){let B=e.prev,t=e,i=e.next;if(Et(B,t,i)>=0)return!1;let U=B.x,s=t.x,n=i.x,r=B.y,A=t.y,a=i.y,d=Math.min(U,s,n),o=Math.min(r,A,a),c=Math.max(U,s,n),p=Math.max(r,A,a),l=i.next;for(;l!==B;){if(l.x>=d&&l.x<=c&&l.y>=o&&l.y<=p&&kn(U,r,s,A,n,a,l.x,l.y)&&Et(l.prev,l,l.next)>=0)return!1;l=l.next}return!0}function lk(e,B,t,i){let U=e.prev,s=e,n=e.next;if(Et(U,s,n)>=0)return!1;let r=U.x,A=s.x,a=n.x,d=U.y,o=s.y,c=n.y,p=Math.min(r,A,a),l=Math.min(d,o,c),x=Math.max(r,A,a),h=Math.max(d,o,c),m=oo(p,l,B,t,i),u=oo(x,h,B,t,i),Z=e.prevZ,I=e.nextZ;for(;Z&&Z.z>=m&&I&&I.z<=u;){if(Z.x>=p&&Z.x<=x&&Z.y>=l&&Z.y<=h&&Z!==U&&Z!==n&&kn(r,d,A,o,a,c,Z.x,Z.y)&&Et(Z.prev,Z,Z.next)>=0||(Z=Z.prevZ,I.x>=p&&I.x<=x&&I.y>=l&&I.y<=h&&I!==U&&I!==n&&kn(r,d,A,o,a,c,I.x,I.y)&&Et(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;Z&&Z.z>=m;){if(Z.x>=p&&Z.x<=x&&Z.y>=l&&Z.y<=h&&Z!==U&&Z!==n&&kn(r,d,A,o,a,c,Z.x,Z.y)&&Et(Z.prev,Z,Z.next)>=0)return!1;Z=Z.prevZ}for(;I&&I.z<=u;){if(I.x>=p&&I.x<=x&&I.y>=l&&I.y<=h&&I!==U&&I!==n&&kn(r,d,A,o,a,c,I.x,I.y)&&Et(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function mk(e,B){let t=e;do{let i=t.prev,U=t.next.next;!Xs(i,U)&&Y0(i,t,t.next,U)&&vn(i,U)&&vn(U,i)&&(B.push(i.i,t.i,U.i),Hn(t),Hn(t.next),t=e=U),t=t.next}while(t!==e);return WU(t)}function uk(e,B,t,i,U,s){let n=e;do{let r=n.next.next;for(;r!==n.prev;){if(n.i!==r.i&&qk(n,r)){let A=D0(n,r);n=WU(n,n.next),A=WU(A,A.next),Wn(n,B,t,i,U,s,0),Wn(A,B,t,i,U,s,0);return}r=r.next}n=n.next}while(n!==e)}function kk(e,B,t,i){let U=[];for(let s=0,n=B.length;s<n;s++){let r=B[s]*i,A=s<n-1?B[s+1]*i:e.length,a=w0(e,r,A,i,!1);a===a.next&&(a.steiner=!0),U.push(Mk(a))}U.sort(xk);for(let s=0;s<U.length;s++)t=Zk(U[s],t);return t}function xk(e,B){let t=e.x-B.x;if(t===0&&(t=e.y-B.y,t===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),U=(B.next.y-B.y)/(B.next.x-B.x);t=i-U}return t}function Zk(e,B){let t=Ik(e,B);if(!t)return B;let i=D0(t,e);return WU(i,i.next),WU(t,t.next)}function Ik(e,B){let t=B,i=e.x,U=e.y,s=-1/0,n;if(Xs(e,t))return t;do{if(Xs(e,t.next))return t.next;if(U<=t.y&&U>=t.next.y&&t.next.y!==t.y){let o=t.x+(U-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(o<=i&&o>s&&(s=o,n=t.x<t.next.x?t:t.next,o===i))return n}t=t.next}while(t!==B);if(!n)return null;let r=n,A=n.x,a=n.y,d=1/0;t=n;do{if(i>=t.x&&t.x>=A&&i!==t.x&&Q0(U<a?i:s,U,A,a,U<a?s:i,U,t.x,t.y)){let o=Math.abs(U-t.y)/(i-t.x);vn(t,e)&&(o<d||o===d&&(t.x>n.x||t.x===n.x&&$k(n,t)))&&(n=t,d=o)}t=t.next}while(t!==r);return n}function $k(e,B){return Et(e.prev,e,B.prev)<0&&Et(B.next,e,e.next)<0}function Rk(e,B,t,i){let U=e;do U.z===0&&(U.z=oo(U.x,U.y,B,t,i)),U.prevZ=U.prev,U.nextZ=U.next,U=U.next;while(U!==e);U.prevZ.nextZ=null,U.prevZ=null,gk(U)}function gk(e){let B,t=1;do{let i=e,U;e=null;let s=null;for(B=0;i;){B++;let n=i,r=0;for(let a=0;a<t&&(r++,n=n.nextZ,!!n);a++);let A=t;for(;r>0||A>0&&n;)r!==0&&(A===0||!n||i.z<=n.z)?(U=i,i=i.nextZ,r--):(U=n,n=n.nextZ,A--),s?s.nextZ=U:e=U,U.prevZ=s,s=U;i=n}s.nextZ=null,t*=2}while(B>1);return e}function oo(e,B,t,i,U){return e=(e-t)*U|0,B=(B-i)*U|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,B=(B|B<<8)&16711935,B=(B|B<<4)&252645135,B=(B|B<<2)&858993459,B=(B|B<<1)&1431655765,e|B<<1}function Mk(e){let B=e,t=e;do(B.x<t.x||B.x===t.x&&B.y<t.y)&&(t=B),B=B.next;while(B!==e);return t}function Q0(e,B,t,i,U,s,n,r){return(U-n)*(B-r)>=(e-n)*(s-r)&&(e-n)*(i-r)>=(t-n)*(B-r)&&(t-n)*(s-r)>=(U-n)*(i-r)}function kn(e,B,t,i,U,s,n,r){return!(e===n&&B===r)&&Q0(e,B,t,i,U,s,n,r)}function qk(e,B){return e.next.i!==B.i&&e.prev.i!==B.i&&!fk(e,B)&&(vn(e,B)&&vn(B,e)&&Ck(e,B)&&(Et(e.prev,e,B.prev)||Et(e,B.prev,B))||Xs(e,B)&&Et(e.prev,e,e.next)>0&&Et(B.prev,B,B.next)>0)}function Et(e,B,t){return(B.y-e.y)*(t.x-B.x)-(B.x-e.x)*(t.y-B.y)}function Xs(e,B){return e.x===B.x&&e.y===B.y}function Y0(e,B,t,i){let U=sa(Et(e,B,t)),s=sa(Et(e,B,i)),n=sa(Et(t,i,e)),r=sa(Et(t,i,B));return!!(U!==s&&n!==r||U===0&&Ua(e,t,B)||s===0&&Ua(e,i,B)||n===0&&Ua(t,e,i)||r===0&&Ua(t,B,i))}function Ua(e,B,t){return B.x<=Math.max(e.x,t.x)&&B.x>=Math.min(e.x,t.x)&&B.y<=Math.max(e.y,t.y)&&B.y>=Math.min(e.y,t.y)}function sa(e){return e>0?1:e<0?-1:0}function fk(e,B){let t=e;do{if(t.i!==e.i&&t.next.i!==e.i&&t.i!==B.i&&t.next.i!==B.i&&Y0(t,t.next,e,B))return!0;t=t.next}while(t!==e);return!1}function vn(e,B){return Et(e.prev,e,e.next)<0?Et(e,B,e.next)>=0&&Et(e,e.prev,B)>=0:Et(e,B,e.prev)<0||Et(e,e.next,B)<0}function Ck(e,B){let t=e,i=!1,U=(e.x+B.x)/2,s=(e.y+B.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&U<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==e);return i}function D0(e,B){let t=co(e.i,e.x,e.y),i=co(B.i,B.x,B.y),U=e.next,s=B.prev;return e.next=B,B.prev=e,t.next=U,U.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function B0(e,B,t,i){let U=co(e,B,t);return i?(U.next=i.next,U.prev=i,i.next.prev=U,i.next=U):(U.prev=U,U.next=U),U}function Hn(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function co(e,B,t){return{i:e,x:B,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sk(e,B,t,i){let U=0;for(let s=B,n=t-i;s<t;s+=i)U+=(e[n]-e[s])*(e[s+1]+e[n+1]),n=s;return U}var ho=class{static triangulate(B,t,i=2){return hk(B,t,i)}},XU=class e{static area(B){let t=B.length,i=0;for(let U=t-1,s=0;s<t;U=s++)i+=B[U].x*B[s].y-B[s].x*B[U].y;return i*.5}static isClockWise(B){return e.area(B)<0}static triangulateShape(B,t){let i=[],U=[],s=[];t0(B),i0(i,B);let n=B.length;t.forEach(t0);for(let A=0;A<t.length;A++)U.push(n),n+=t[A].length,i0(i,t[A]);let r=ho.triangulate(i,U);for(let A=0;A<r.length;A+=3)s.push(r.slice(A,A+3));return s}};function t0(e){let B=e.length;B>2&&e[B-1].equals(e[0])&&e.pop()}function i0(e,B){for(let t=0;t<B.length;t++)e.push(B[t].x),e.push(B[t].y)}var vU=class e extends dt{constructor(B=new $U([new pB(.5,.5),new pB(-.5,.5),new pB(-.5,-.5),new pB(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:B,options:t},B=Array.isArray(B)?B:[B];let i=this,U=[],s=[];for(let r=0,A=B.length;r<A;r++){let a=B[r];n(a)}this.setAttribute("position",new FB(U,3)),this.setAttribute("uv",new FB(s,2)),this.computeVertexNormals();function n(r){let A=[],a=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,o=t.depth!==void 0?t.depth:1,c=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,l=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,u=t.UVGenerator!==void 0?t.UVGenerator:bk,Z,I=!1,M,R,k,$;if(m){Z=m.getSpacedPoints(d),I=!0,c=!1;let BB=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(d,BB),R=new F,k=new F,$=new F}c||(h=0,p=0,l=0,x=0);let q=r.extractPoints(a),g=q.shape,f=q.holes;if(!XU.isClockWise(g)){g=g.reverse();for(let BB=0,cB=f.length;BB<cB;BB++){let AB=f[BB];XU.isClockWise(AB)&&(f[BB]=AB.reverse())}}function N(BB){let AB=10000000000000001e-36,GB=BB[0];for(let SB=1;SB<=BB.length;SB++){let et=SB%BB.length,HB=BB[et],ct=HB.x-GB.x,mt=HB.y-GB.y,Zt=ct*ct+mt*mt,E=Math.max(Math.abs(HB.x),Math.abs(HB.y),Math.abs(GB.x),Math.abs(GB.y)),vt=AB*E*E;if(Zt<=vt){BB.splice(et,1),SB--;continue}GB=HB}}N(g),f.forEach(N);let b=f.length,O=g;for(let BB=0;BB<b;BB++){let cB=f[BB];g=g.concat(cB)}function G(BB,cB,AB){return cB||it("ExtrudeGeometry: vec does not exist"),BB.clone().addScaledVector(cB,AB)}let j=g.length;function v(BB,cB,AB){let GB,SB,et,HB=BB.x-cB.x,ct=BB.y-cB.y,mt=AB.x-BB.x,Zt=AB.y-BB.y,E=HB*HB+ct*ct,vt=HB*Zt-ct*mt;if(Math.abs(vt)>Number.EPSILON){let at=Math.sqrt(E),Ct=Math.sqrt(mt*mt+Zt*Zt),qB=cB.x-ct/at,Ft=cB.y+HB/at,PB=AB.x-Zt/Ct,wB=AB.y+mt/Ct,J=((PB-qB)*Zt-(wB-Ft)*mt)/(HB*Zt-ct*mt);GB=qB+HB*J-BB.x,SB=Ft+ct*J-BB.y;let C=GB*GB+SB*SB;if(C<=2)return new pB(GB,SB);et=Math.sqrt(C/2)}else{let at=!1;HB>Number.EPSILON?mt>Number.EPSILON&&(at=!0):HB<-Number.EPSILON?mt<-Number.EPSILON&&(at=!0):Math.sign(ct)===Math.sign(Zt)&&(at=!0),at?(GB=-ct,SB=HB,et=Math.sqrt(E)):(GB=HB,SB=ct,et=Math.sqrt(E/2))}return new pB(GB/et,SB/et)}let z=[];for(let BB=0,cB=O.length,AB=cB-1,GB=BB+1;BB<cB;BB++,AB++,GB++)AB===cB&&(AB=0),GB===cB&&(GB=0),z[BB]=v(O[BB],O[AB],O[GB]);let y=[],H,Y=z.concat();for(let BB=0,cB=b;BB<cB;BB++){let AB=f[BB];H=[];for(let GB=0,SB=AB.length,et=SB-1,HB=GB+1;GB<SB;GB++,et++,HB++)et===SB&&(et=0),HB===SB&&(HB=0),H[GB]=v(AB[GB],AB[et],AB[HB]);y.push(H),Y=Y.concat(H)}let nB;if(h===0)nB=XU.triangulateShape(O,f);else{let BB=[],cB=[];for(let AB=0;AB<h;AB++){let GB=AB/h,SB=p*Math.cos(GB*Math.PI/2),et=l*Math.sin(GB*Math.PI/2)+x;for(let HB=0,ct=O.length;HB<ct;HB++){let mt=G(O[HB],z[HB],et);lB(mt.x,mt.y,-SB),GB===0&&BB.push(mt)}for(let HB=0,ct=b;HB<ct;HB++){let mt=f[HB];H=y[HB];let Zt=[];for(let E=0,vt=mt.length;E<vt;E++){let at=G(mt[E],H[E],et);lB(at.x,at.y,-SB),GB===0&&Zt.push(at)}GB===0&&cB.push(Zt)}}nB=XU.triangulateShape(BB,cB)}let T=nB.length,V=l+x;for(let BB=0;BB<j;BB++){let cB=c?G(g[BB],Y[BB],V):g[BB];I?(k.copy(M.normals[0]).multiplyScalar(cB.x),R.copy(M.binormals[0]).multiplyScalar(cB.y),$.copy(Z[0]).add(k).add(R),lB($.x,$.y,$.z)):lB(cB.x,cB.y,0)}for(let BB=1;BB<=d;BB++)for(let cB=0;cB<j;cB++){let AB=c?G(g[cB],Y[cB],V):g[cB];I?(k.copy(M.normals[BB]).multiplyScalar(AB.x),R.copy(M.binormals[BB]).multiplyScalar(AB.y),$.copy(Z[BB]).add(k).add(R),lB($.x,$.y,$.z)):lB(AB.x,AB.y,o/d*BB)}for(let BB=h-1;BB>=0;BB--){let cB=BB/h,AB=p*Math.cos(cB*Math.PI/2),GB=l*Math.sin(cB*Math.PI/2)+x;for(let SB=0,et=O.length;SB<et;SB++){let HB=G(O[SB],z[SB],GB);lB(HB.x,HB.y,o+AB)}for(let SB=0,et=f.length;SB<et;SB++){let HB=f[SB];H=y[SB];for(let ct=0,mt=HB.length;ct<mt;ct++){let Zt=G(HB[ct],H[ct],GB);I?lB(Zt.x,Zt.y+Z[d-1].y,Z[d-1].x+AB):lB(Zt.x,Zt.y,o+AB)}}}iB(),dB();function iB(){let BB=U.length/3;if(c){let cB=0,AB=j*cB;for(let GB=0;GB<T;GB++){let SB=nB[GB];EB(SB[2]+AB,SB[1]+AB,SB[0]+AB)}cB=d+h*2,AB=j*cB;for(let GB=0;GB<T;GB++){let SB=nB[GB];EB(SB[0]+AB,SB[1]+AB,SB[2]+AB)}}else{for(let cB=0;cB<T;cB++){let AB=nB[cB];EB(AB[2],AB[1],AB[0])}for(let cB=0;cB<T;cB++){let AB=nB[cB];EB(AB[0]+j*d,AB[1]+j*d,AB[2]+j*d)}}i.addGroup(BB,U.length/3-BB,0)}function dB(){let BB=U.length/3,cB=0;rB(O,cB),cB+=O.length;for(let AB=0,GB=f.length;AB<GB;AB++){let SB=f[AB];rB(SB,cB),cB+=SB.length}i.addGroup(BB,U.length/3-BB,1)}function rB(BB,cB){let AB=BB.length;for(;--AB>=0;){let GB=AB,SB=AB-1;SB<0&&(SB=BB.length-1);for(let et=0,HB=d+h*2;et<HB;et++){let ct=j*et,mt=j*(et+1),Zt=cB+GB+ct,E=cB+SB+ct,vt=cB+SB+mt,at=cB+GB+mt;oB(Zt,E,vt,at)}}}function lB(BB,cB,AB){A.push(BB),A.push(cB),A.push(AB)}function EB(BB,cB,AB){JB(BB),JB(cB),JB(AB);let GB=U.length/3,SB=u.generateTopUV(i,U,GB-3,GB-2,GB-1);XB(SB[0]),XB(SB[1]),XB(SB[2])}function oB(BB,cB,AB,GB){JB(BB),JB(cB),JB(GB),JB(cB),JB(AB),JB(GB);let SB=U.length/3,et=u.generateSideWallUV(i,U,SB-6,SB-3,SB-2,SB-1);XB(et[0]),XB(et[1]),XB(et[3]),XB(et[1]),XB(et[2]),XB(et[3])}function JB(BB){U.push(A[BB*3+0]),U.push(A[BB*3+1]),U.push(A[BB*3+2])}function XB(BB){s.push(BB.x),s.push(BB.y)}}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}toJSON(){let B=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Kk(t,i,B)}static fromJSON(B,t){let i=[];for(let s=0,n=B.shapes.length;s<n;s++){let r=t[B.shapes[s]];i.push(r)}let U=B.options.extrudePath;return U!==void 0&&(B.options.extrudePath=new ba[U.type]().fromJSON(U)),new e(i,B.options)}},bk={generateTopUV:function(e,B,t,i,U){let s=B[t*3],n=B[t*3+1],r=B[i*3],A=B[i*3+1],a=B[U*3],d=B[U*3+1];return[new pB(s,n),new pB(r,A),new pB(a,d)]},generateSideWallUV:function(e,B,t,i,U,s){let n=B[t*3],r=B[t*3+1],A=B[t*3+2],a=B[i*3],d=B[i*3+1],o=B[i*3+2],c=B[U*3],p=B[U*3+1],l=B[U*3+2],x=B[s*3],h=B[s*3+1],m=B[s*3+2];return Math.abs(r-d)<Math.abs(n-a)?[new pB(n,1-A),new pB(a,1-o),new pB(c,1-l),new pB(x,1-m)]:[new pB(r,1-A),new pB(d,1-o),new pB(p,1-l),new pB(h,1-m)]}};function Kk(e,B,t){if(t.shapes=[],Array.isArray(e))for(let i=0,U=e.length;i<U;i++){let s=e[i];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t.options=Object.assign({},B),B.extrudePath!==void 0&&(t.options.extrudePath=B.extrudePath.toJSON()),t}var Ye=class e extends jn{constructor(B=1,t=0){let i=(1+Math.sqrt(5))/2,U=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(U,s,B,t),this.type="IcosahedronGeometry",this.parameters={radius:B,detail:t}}static fromJSON(B){return new e(B.radius,B.detail)}},De=class e extends dt{constructor(B=[new pB(0,-.5),new pB(.5,0),new pB(0,.5)],t=12,i=0,U=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:B,segments:t,phiStart:i,phiLength:U},t=Math.floor(t),U=xt(U,0,Math.PI*2);let s=[],n=[],r=[],A=[],a=[],d=1/t,o=new F,c=new pB,p=new F,l=new F,x=new F,h=0,m=0;for(let u=0;u<=B.length-1;u++)switch(u){case 0:h=B[u+1].x-B[u].x,m=B[u+1].y-B[u].y,p.x=m*1,p.y=-h,p.z=m*0,x.copy(p),p.normalize(),A.push(p.x,p.y,p.z);break;case B.length-1:x.normalize(),A.push(x.x,x.y,x.z);break;default:h=B[u+1].x-B[u].x,m=B[u+1].y-B[u].y,p.x=m*1,p.y=-h,p.z=m*0,l.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),A.push(p.x,p.y,p.z),x.copy(l)}for(let u=0;u<=t;u++){let Z=i+u*d*U,I=Math.sin(Z),M=Math.cos(Z);for(let R=0;R<=B.length-1;R++){o.x=B[R].x*I,o.y=B[R].y,o.z=B[R].x*M,n.push(o.x,o.y,o.z),c.x=u/t,c.y=R/(B.length-1),r.push(c.x,c.y);let k=A[3*R+0]*I,$=A[3*R+1],q=A[3*R+0]*M;a.push(k,$,q)}}for(let u=0;u<t;u++)for(let Z=0;Z<B.length-1;Z++){let I=Z+u*B.length,M=I,R=I+B.length,k=I+B.length+1,$=I+1;s.push(M,R,$),s.push(k,$,R)}this.setIndex(s),this.setAttribute("position",new FB(n,3)),this.setAttribute("uv",new FB(r,2)),this.setAttribute("normal",new FB(a,3))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.points,B.segments,B.phiStart,B.phiLength)}},En=class e extends jn{constructor(B=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],U=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,U,B,t),this.type="OctahedronGeometry",this.parameters={radius:B,detail:t}}static fromJSON(B){return new e(B.radius,B.detail)}},ui=class e extends dt{constructor(B=1,t=1,i=1,U=1){super(),this.type="PlaneGeometry",this.parameters={width:B,height:t,widthSegments:i,heightSegments:U};let s=B/2,n=t/2,r=Math.floor(i),A=Math.floor(U),a=r+1,d=A+1,o=B/r,c=t/A,p=[],l=[],x=[],h=[];for(let m=0;m<d;m++){let u=m*c-n;for(let Z=0;Z<a;Z++){let I=Z*o-s;l.push(I,-u,0),x.push(0,0,1),h.push(Z/r),h.push(1-m/A)}}for(let m=0;m<A;m++)for(let u=0;u<r;u++){let Z=u+a*m,I=u+a*(m+1),M=u+1+a*(m+1),R=u+1+a*m;p.push(Z,I,R),p.push(I,M,R)}this.setIndex(p),this.setAttribute("position",new FB(l,3)),this.setAttribute("normal",new FB(x,3)),this.setAttribute("uv",new FB(h,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.width,B.height,B.widthSegments,B.heightSegments)}};var zt=class e extends dt{constructor(B=1,t=32,i=16,U=0,s=Math.PI*2,n=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:B,widthSegments:t,heightSegments:i,phiStart:U,phiLength:s,thetaStart:n,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let A=Math.min(n+r,Math.PI),a=0,d=[],o=new F,c=new F,p=[],l=[],x=[],h=[];for(let m=0;m<=i;m++){let u=[],Z=m/i,I=n+Z*r,M=B*Math.cos(I),R=Math.sqrt(B*B-M*M),k=0;m===0&&n===0?k=.5/t:m===i&&A===Math.PI&&(k=-.5/t);for(let $=0;$<=t;$++){let q=$/t,g=U+q*s;o.x=-R*Math.cos(g),o.y=M,o.z=R*Math.sin(g),l.push(o.x,o.y,o.z),c.copy(o).normalize(),x.push(c.x,c.y,c.z),h.push(q+k,1-Z),u.push(a++)}d.push(u)}for(let m=0;m<i;m++)for(let u=0;u<t;u++){let Z=d[m][u+1],I=d[m][u],M=d[m+1][u],R=d[m+1][u+1];(m!==0||n>0)&&p.push(Z,I,R),(m!==i-1||A<Math.PI)&&p.push(I,M,R)}this.setIndex(p),this.setAttribute("position",new FB(l,3)),this.setAttribute("normal",new FB(x,3)),this.setAttribute("uv",new FB(h,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.radius,B.widthSegments,B.heightSegments,B.phiStart,B.phiLength,B.thetaStart,B.thetaLength)}};var Ue=class e extends dt{constructor(B=1,t=.4,i=12,U=48,s=Math.PI*2,n=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:B,tube:t,radialSegments:i,tubularSegments:U,arc:s,thetaStart:n,thetaLength:r},i=Math.floor(i),U=Math.floor(U);let A=[],a=[],d=[],o=[],c=new F,p=new F,l=new F;for(let x=0;x<=i;x++){let h=n+x/i*r;for(let m=0;m<=U;m++){let u=m/U*s;p.x=(B+t*Math.cos(h))*Math.cos(u),p.y=(B+t*Math.cos(h))*Math.sin(u),p.z=t*Math.sin(h),a.push(p.x,p.y,p.z),c.x=B*Math.cos(u),c.y=B*Math.sin(u),l.subVectors(p,c).normalize(),d.push(l.x,l.y,l.z),o.push(m/U),o.push(x/i)}}for(let x=1;x<=i;x++)for(let h=1;h<=U;h++){let m=(U+1)*x+h-1,u=(U+1)*(x-1)+h-1,Z=(U+1)*(x-1)+h,I=(U+1)*x+h;A.push(m,u,I),A.push(u,Z,I)}this.setIndex(A),this.setAttribute("position",new FB(a,3)),this.setAttribute("normal",new FB(d,3)),this.setAttribute("uv",new FB(o,2))}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}static fromJSON(B){return new e(B.radius,B.tube,B.radialSegments,B.tubularSegments,B.arc,B.thetaStart,B.thetaLength)}};var HU=class e extends dt{constructor(B=new yn(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,U=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:B,tubularSegments:t,radius:i,radialSegments:U,closed:s};let n=B.computeFrenetFrames(t,s);this.tangents=n.tangents,this.normals=n.normals,this.binormals=n.binormals;let r=new F,A=new F,a=new pB,d=new F,o=[],c=[],p=[],l=[];x(),this.setIndex(l),this.setAttribute("position",new FB(o,3)),this.setAttribute("normal",new FB(c,3)),this.setAttribute("uv",new FB(p,2));function x(){for(let Z=0;Z<t;Z++)h(Z);h(s===!1?t:0),u(),m()}function h(Z){d=B.getPointAt(Z/t,d);let I=n.normals[Z],M=n.binormals[Z];for(let R=0;R<=U;R++){let k=R/U*Math.PI*2,$=Math.sin(k),q=-Math.cos(k);A.x=q*I.x+$*M.x,A.y=q*I.y+$*M.y,A.z=q*I.z+$*M.z,A.normalize(),c.push(A.x,A.y,A.z),r.x=d.x+i*A.x,r.y=d.y+i*A.y,r.z=d.z+i*A.z,o.push(r.x,r.y,r.z)}}function m(){for(let Z=1;Z<=t;Z++)for(let I=1;I<=U;I++){let M=(U+1)*(Z-1)+(I-1),R=(U+1)*Z+(I-1),k=(U+1)*Z+I,$=(U+1)*(Z-1)+I;l.push(M,R,$),l.push(R,k,$)}}function u(){for(let Z=0;Z<=t;Z++)for(let I=0;I<=U;I++)a.x=Z/t,a.y=I/U,p.push(a.x,a.y)}}copy(B){return super.copy(B),this.parameters=Object.assign({},B.parameters),this}toJSON(){let B=super.toJSON();return B.path=this.parameters.path.toJSON(),B}static fromJSON(B){return new e(new ba[B.path.type]().fromJSON(B.path),B.tubularSegments,B.radius,B.radialSegments,B.closed)}};function QU(e){let B={};for(let t in e){B[t]={};for(let i in e[t]){let U=e[t][i];if(e0(U))U.isRenderTargetTexture?(YB("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),B[t][i]=null):B[t][i]=U.clone();else if(Array.isArray(U))if(e0(U[0])){let s=[];for(let n=0,r=U.length;n<r;n++)s[n]=U[n].clone();B[t][i]=s}else B[t][i]=U.slice();else B[t][i]=U}}return B}function gi(e){let B={};for(let t=0;t<e.length;t++){let i=QU(e[t]);for(let U in i)B[U]=i[U]}return B}function e0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Nk(e){let B=[];for(let t=0;t<e.length;t++)B.push(e[t].clone());return B}function To(e){let B=e.getRenderTarget();return B===null?e.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Rt.workingColorSpace}var Bp={clone:QU,merge:gi},Jk=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gk=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends we{constructor(B){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jk,this.fragmentShader=Gk,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,B!==void 0&&this.setValues(B)}copy(B){return super.copy(B),this.fragmentShader=B.fragmentShader,this.vertexShader=B.vertexShader,this.uniforms=QU(B.uniforms),this.uniformsGroups=Nk(B.uniformsGroups),this.defines=Object.assign({},B.defines),this.wireframe=B.wireframe,this.wireframeLinewidth=B.wireframeLinewidth,this.fog=B.fog,this.lights=B.lights,this.clipping=B.clipping,this.extensions=Object.assign({},B.extensions),this.glslVersion=B.glslVersion,this.defaultAttributeValues=Object.assign({},B.defaultAttributeValues),this.index0AttributeName=B.index0AttributeName,this.uniformsNeedUpdate=B.uniformsNeedUpdate,this}toJSON(B){let t=super.toJSON(B);t.glslVersion=this.glslVersion,t.uniforms={};for(let U in this.uniforms){let n=this.uniforms[U].value;n&&n.isTexture?t.uniforms[U]={type:"t",value:n.toJSON(B).uuid}:n&&n.isColor?t.uniforms[U]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[U]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[U]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[U]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[U]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[U]={type:"m4",value:n.toArray()}:t.uniforms[U]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let U in this.extensions)this.extensions[U]===!0&&(i[U]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(B,t){if(super.fromJSON(B,t),B.uniforms!==void 0)for(let i in B.uniforms){let U=B.uniforms[i];switch(this.uniforms[i]={},U.type){case"t":this.uniforms[i].value=t[U.value]||null;break;case"c":this.uniforms[i].value=new LB().setHex(U.value);break;case"v2":this.uniforms[i].value=new pB().fromArray(U.value);break;case"v3":this.uniforms[i].value=new F().fromArray(U.value);break;case"v4":this.uniforms[i].value=new ft().fromArray(U.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(U.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(U.value);break;default:this.uniforms[i].value=U.value}}if(B.defines!==void 0&&(this.defines=B.defines),B.vertexShader!==void 0&&(this.vertexShader=B.vertexShader),B.fragmentShader!==void 0&&(this.fragmentShader=B.fragmentShader),B.glslVersion!==void 0&&(this.glslVersion=B.glslVersion),B.extensions!==void 0)for(let i in B.extensions)this.extensions[i]=B.extensions[i];return B.lights!==void 0&&(this.lights=B.lights),B.clipping!==void 0&&(this.clipping=B.clipping),this}},Na=class extends St{constructor(B){super(B),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},QB=class extends we{constructor(B){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new LB(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new LB(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zA,this.normalScale=new pB(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(B)}copy(B){return super.copy(B),this.defines={STANDARD:""},this.color.copy(B.color),this.roughness=B.roughness,this.metalness=B.metalness,this.map=B.map,this.lightMap=B.lightMap,this.lightMapIntensity=B.lightMapIntensity,this.aoMap=B.aoMap,this.aoMapIntensity=B.aoMapIntensity,this.emissive.copy(B.emissive),this.emissiveMap=B.emissiveMap,this.emissiveIntensity=B.emissiveIntensity,this.bumpMap=B.bumpMap,this.bumpScale=B.bumpScale,this.normalMap=B.normalMap,this.normalMapType=B.normalMapType,this.normalScale.copy(B.normalScale),this.displacementMap=B.displacementMap,this.displacementScale=B.displacementScale,this.displacementBias=B.displacementBias,this.roughnessMap=B.roughnessMap,this.metalnessMap=B.metalnessMap,this.alphaMap=B.alphaMap,this.envMap=B.envMap,this.envMapRotation.copy(B.envMapRotation),this.envMapIntensity=B.envMapIntensity,this.wireframe=B.wireframe,this.wireframeLinewidth=B.wireframeLinewidth,this.wireframeLinecap=B.wireframeLinecap,this.wireframeLinejoin=B.wireframeLinejoin,this.flatShading=B.flatShading,this.fog=B.fog,this}};var Ja=class extends we{constructor(B){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(B)}copy(B){return super.copy(B),this.depthPacking=B.depthPacking,this.map=B.map,this.alphaMap=B.alphaMap,this.displacementMap=B.displacementMap,this.displacementScale=B.displacementScale,this.displacementBias=B.displacementBias,this.wireframe=B.wireframe,this.wireframeLinewidth=B.wireframeLinewidth,this}},Ga=class extends we{constructor(B){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(B)}copy(B){return super.copy(B),this.map=B.map,this.alphaMap=B.alphaMap,this.displacementMap=B.displacementMap,this.displacementScale=B.displacementScale,this.displacementBias=B.displacementBias,this}};function Is(e,B){return!e||e.constructor===B?e:typeof B.BYTES_PER_ELEMENT=="number"?new B(e):Array.prototype.slice.call(e)}function na(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var RU=class{constructor(B,t,i,U){this.parameterPositions=B,this._cachedIndex=0,this.resultBuffer=U!==void 0?U:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(B){let t=this.parameterPositions,i=this._cachedIndex,U=t[i],s=t[i-1];i:{B:{let n;t:{e:if(!(B<U)){for(let r=i+2;;){if(U===void 0){if(B<s)break e;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===r)break;if(s=U,U=t[++i],B<U)break B}n=t.length;break t}if(!(B>=s)){let r=t[1];B<r&&(i=2,s=r);for(let A=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===A)break;if(U=s,s=t[--i-1],B>=s)break B}n=i,i=0;break t}break i}for(;i<n;){let r=i+n>>>1;B<t[r]?n=r:i=r+1}if(U=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(U===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,U)}return this.interpolate_(i,s,B,U)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(B){let t=this.resultBuffer,i=this.sampleValues,U=this.valueSize,s=B*U;for(let n=0;n!==U;++n)t[n]=i[s+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends RU{constructor(B,t,i,U){super(B,t,i,U),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:no,endingEnd:no}}intervalChanged_(B,t,i){let U=this.parameterPositions,s=B-2,n=B+1,r=U[s],A=U[n];if(r===void 0)switch(this.getSettings_().endingStart){case ro:s=B,r=2*t-i;break;case ao:s=U.length-2,r=t+U[s]-U[s+1];break;default:s=B,r=i}if(A===void 0)switch(this.getSettings_().endingEnd){case ro:n=B,A=2*i-t;break;case ao:n=1,A=i+U[1]-U[0];break;default:n=B-1,A=t}let a=(i-t)*.5,d=this.valueSize;this._weightPrev=a/(t-r),this._weightNext=a/(A-i),this._offsetPrev=s*d,this._offsetNext=n*d}interpolate_(B,t,i,U){let s=this.resultBuffer,n=this.sampleValues,r=this.valueSize,A=B*r,a=A-r,d=this._offsetPrev,o=this._offsetNext,c=this._weightPrev,p=this._weightNext,l=(i-t)/(U-t),x=l*l,h=x*l,m=-c*h+2*c*x-c*l,u=(1+c)*h+(-1.5-2*c)*x+(-.5+c)*l+1,Z=(-1-p)*h+(1.5+p)*x+.5*l,I=p*h-p*x;for(let M=0;M!==r;++M)s[M]=m*n[d+M]+u*n[a+M]+Z*n[A+M]+I*n[o+M];return s}},za=class extends RU{constructor(B,t,i,U){super(B,t,i,U)}interpolate_(B,t,i,U){let s=this.resultBuffer,n=this.sampleValues,r=this.valueSize,A=B*r,a=A-r,d=(i-t)/(U-t),o=1-d;for(let c=0;c!==r;++c)s[c]=n[a+c]*o+n[A+c]*d;return s}},_a=class extends RU{constructor(B,t,i,U){super(B,t,i,U)}interpolate_(B){return this.copySampleValue_(B-1)}},Xa=class extends RU{interpolate_(B,t,i,U){let s=this.resultBuffer,n=this.sampleValues,r=this.valueSize,A=B*r,a=A-r,d=this.inTangents,o=this.outTangents;if(!d||!o){let l=(i-t)/(U-t),x=1-l;for(let h=0;h!==r;++h)s[h]=n[a+h]*x+n[A+h]*l;return s}let c=r*2,p=B-1;for(let l=0;l!==r;++l){let x=n[a+l],h=n[A+l],m=p*c+l*2,u=o[m],Z=o[m+1],I=B*c+l*2,M=d[I],R=d[I+1],k=zk(i,t,u,M,U);s[l]=tp(k,x,Z,R,h)}return s}};function tp(e,B,t,i,U){let s=1-e;return s*s*s*B+3*s*s*e*t+3*s*e*e*i+e*e*e*U}function jk(e,B,t,i,U){let s=1-e;return 3*s*s*(t-B)+6*s*e*(i-t)+3*e*e*(U-i)}function zk(e,B,t,i,U){let s=(e-B)/(U-B);for(let n=0;n<8;n++){let r=tp(s,B,t,i,U)-e;if(Math.abs(r)<1e-10)break;let A=jk(s,B,t,i,U);if(Math.abs(A)<1e-10)break;s=Math.max(0,Math.min(1,s-r/A))}return s}var Pi=class{constructor(B,t,i,U){if(B===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+B);this.name=B,this.times=Is(t,this.TimeBufferType),this.values=Is(i,this.ValueBufferType),this.setInterpolation(U||this.DefaultInterpolation)}static toJSON(B){let t=B.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(B);else{i={name:B.name,times:Is(B.times,Array),values:Is(B.values,Array)};let U=B.getInterpolation();U!==B.DefaultInterpolation&&(i.interpolation=U),na(B.settings)&&(i.settings={inTangents:Is(B.settings.inTangents,Array),outTangents:Is(B.settings.outTangents,Array)})}return i.type=B.ValueTypeName,i}InterpolantFactoryMethodDiscrete(B){return new _a(this.times,this.values,this.getValueSize(),B)}InterpolantFactoryMethodLinear(B){return new za(this.times,this.values,this.getValueSize(),B)}InterpolantFactoryMethodSmooth(B){return new ja(this.times,this.values,this.getValueSize(),B)}InterpolantFactoryMethodBezier(B){let t=new Xa(this.times,this.values,this.getValueSize(),B);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(B){let t;switch(B){case $n:t=this.InterpolantFactoryMethodDiscrete;break;case Za:t=this.InterpolantFactoryMethodLinear;break;case Aa:t=this.InterpolantFactoryMethodSmooth;break;case so:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(B!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return YB("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $n;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Aa;case this.InterpolantFactoryMethodBezier:return so}}getValueSize(){return this.values.length/this.times.length}shift(B){if(B!==0){let t=this.times;for(let i=0,U=t.length;i!==U;++i)t[i]+=B;na(this.settings)&&(U0(this.settings.inTangents,B),U0(this.settings.outTangents,B))}return this}scale(B){if(B!==1){let t=this.times;for(let i=0,U=t.length;i!==U;++i)t[i]*=B;na(this.settings)&&(s0(this.settings.inTangents,B),s0(this.settings.outTangents,B))}return this}trim(B,t){let i=this.times,U=i.length,s=0,n=U-1;for(;s!==U&&i[s]<B;)++s;for(;n!==-1&&i[n]>t;)--n;if(++n,s!==0||n!==U){s>=n&&(n=Math.max(n,1),s=n-1);let r=this.getValueSize();this.times=i.slice(s,n),this.values=this.values.slice(s*r,n*r)}return this}validate(){let B=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),B=!1);let i=this.times,U=this.values,s=i.length;s===0&&(it("KeyframeTrack: Track is empty.",this),B=!1);let n=null;for(let r=0;r!==s;r++){let A=i[r];if(typeof A=="number"&&isNaN(A)){it("KeyframeTrack: Time is not a valid number.",this,r,A),B=!1;break}if(n!==null&&n>A){it("KeyframeTrack: Out of order keys.",this,r,A,n),B=!1;break}n=A}if(U!==void 0&&j8(U))for(let r=0,A=U.length;r!==A;++r){let a=U[r];if(isNaN(a)){it("KeyframeTrack: Value is not a valid number.",this,r,a),B=!1;break}}return B}optimize(){let B=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),U=this.getInterpolation()===Aa,s=B.length-1,n=1;for(let r=1;r<s;++r){let A=!1,a=B[r],d=B[r+1];if(a!==d&&(r!==1||a!==B[0]))if(U)A=!0;else{let o=r*i,c=o-i,p=o+i;for(let l=0;l!==i;++l){let x=t[o+l];if(x!==t[c+l]||x!==t[p+l]){A=!0;break}}}if(A){if(r!==n){B[n]=B[r];let o=r*i,c=n*i;for(let p=0;p!==i;++p)t[c+p]=t[o+p]}++n}}if(s>0){B[n]=B[s];for(let r=s*i,A=n*i,a=0;a!==i;++a)t[A+a]=t[r+a];++n}return n!==B.length?(this.times=B.slice(0,n),this.values=t.slice(0,n*i)):(this.times=B,this.values=t),this}clone(){let B=this.times.slice(),t=this.values.slice(),i=this.constructor,U=new i(this.name,B,t);return U.createInterpolant=this.createInterpolant,na(this.settings)&&(U.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),U}};function U0(e,B){for(let t=0,i=e.length;t!==i;t+=2)e[t]+=B}function s0(e,B){for(let t=0,i=e.length;t!==i;t+=2)e[t]*=B}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Za;var gU=class extends Pi{constructor(B,t,i){super(B,t,i)}};gU.prototype.ValueTypeName="bool";gU.prototype.ValueBufferType=Array;gU.prototype.DefaultInterpolation=$n;gU.prototype.InterpolantFactoryMethodLinear=void 0;gU.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Pi{constructor(B,t,i,U){super(B,t,i,U)}};ya.prototype.ValueTypeName="color";var Fa=class extends Pi{constructor(B,t,i,U){super(B,t,i,U)}};Fa.prototype.ValueTypeName="number";var Oa=class extends RU{constructor(B,t,i,U){super(B,t,i,U)}interpolate_(B,t,i,U){let s=this.resultBuffer,n=this.sampleValues,r=this.valueSize,A=(i-t)/(U-t),a=B*r;for(let d=a+r;a!==d;a+=4)Qt.slerpFlat(s,0,n,a-r,n,a,A);return s}},Tn=class extends Pi{constructor(B,t,i,U){super(B,t,i,U)}InterpolantFactoryMethodLinear(B){return new Oa(this.times,this.values,this.getValueSize(),B)}};Tn.prototype.ValueTypeName="quaternion";Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var MU=class extends Pi{constructor(B,t,i){super(B,t,i)}};MU.prototype.ValueTypeName="string";MU.prototype.ValueBufferType=Array;MU.prototype.DefaultInterpolation=$n;MU.prototype.InterpolantFactoryMethodLinear=void 0;MU.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Pi{constructor(B,t,i,U){super(B,t,i,U)}};Wa.prototype.ValueTypeName="vector";var oa={enabled:!1,files:{},add:function(e,B){this.enabled!==!1&&(n0(e)||(this.files[e]=B))},get:function(e){if(this.enabled!==!1&&!n0(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function n0(e){try{let B=e.slice(e.indexOf(":")+1);return new URL(B).protocol==="blob:"}catch{return!1}}var va=class{constructor(B,t,i){let U=this,s=!1,n=0,r=0,A,a=[];this.onStart=void 0,this.onLoad=B,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){r++,s===!1&&U.onStart!==void 0&&U.onStart(d,n,r),s=!0},this.itemEnd=function(d){n++,U.onProgress!==void 0&&U.onProgress(d,n,r),n===r&&(s=!1,U.onLoad!==void 0&&U.onLoad())},this.itemError=function(d){U.onError!==void 0&&U.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),A?A(d):d},this.setURLModifier=function(d){return A=d,this},this.addHandler=function(d,o){return a.push(d,o),this},this.removeHandler=function(d){let o=a.indexOf(d);return o!==-1&&a.splice(o,2),this},this.getHandler=function(d){for(let o=0,c=a.length;o<c;o+=2){let p=a[o],l=a[o+1];if(p.global&&(p.lastIndex=0),p.test(d))return l}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ip=new va,ys=class{constructor(B){this.manager=B!==void 0?B:ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(B,t){let i=this;return new Promise(function(U,s){i.load(B,U,t,s)})}parse(){}setCrossOrigin(B){return this.crossOrigin=B,this}setWithCredentials(B){return this.withCredentials=B,this}setPath(B){return this.path=B,this}setResourcePath(B){return this.resourcePath=B,this}setRequestHeader(B){return this.requestHeader=B,this}setPriority(B){return this.priority=B,this}setCache(B){return this.cache=B,this}abort(){return this}};ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s=new WeakMap,Ha=class extends ys{constructor(B){super(B)}load(B,t,i,U){this.path!==void 0&&(B=this.path+B),B=this.manager.resolveURL(B);let s=this,n=oa.get(`image:${B}`);if(n!==void 0){if(n.complete===!0)s.manager.itemStart(B),setTimeout(function(){t&&t(n),s.manager.itemEnd(B)},0);else{let o=$s.get(n);o===void 0&&(o=[],$s.set(n,o)),o.push({onLoad:t,onError:U})}return n}let r=Ss("img");function A(){d(),t&&t(this);let o=$s.get(this)||[];for(let c=0;c<o.length;c++){let p=o[c];p.onLoad&&p.onLoad(this)}$s.delete(this),s.manager.itemEnd(B)}function a(o){d(),U&&U(o),oa.remove(`image:${B}`);let c=$s.get(this)||[];for(let p=0;p<c.length;p++){let l=c[p];l.onError&&l.onError(o)}$s.delete(this),s.manager.itemError(B),s.manager.itemEnd(B)}function d(){r.removeEventListener("load",A,!1),r.removeEventListener("error",a,!1)}return r.addEventListener("load",A,!1),r.addEventListener("error",a,!1),B.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),oa.add(`image:${B}`,r),s.manager.itemStart(B),r.fetchPriority=this.priority,r.src=B,r}};var Vn=class extends ys{constructor(B){super(B)}load(B,t,i,U){let s=new Ji,n=new Ha(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(B,function(r){s.image=r,s.needsUpdate=!0,t!==void 0&&t(s)},i,U),s}},Ln=class extends Dt{static registerNode(B){this.prototype._lightNode=B}constructor(B,t=1){super(),this.isLight=!0,this.type="Light",this.color=new LB(B),this.intensity=t}copy(B,t){return super.copy(B,t),this.color.copy(B.color),this.intensity=B.intensity,this}toJSON(B){let t=super.toJSON(B);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pn=class extends Ln{constructor(B,t,i){super(B,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new LB(t)}copy(B,t){return super.copy(B,t),this.groundColor.copy(B.groundColor),this}toJSON(B){let t=super.toJSON(B);return t.object.groundColor=this.groundColor.getHex(),t}},eo=new Ut,r0=new F,a0=new F,Ea=class{constructor(B){this.camera=B,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pB(512,512),this.mapType=Oi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new IU,this._frameExtents=new pB(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(B){let t=this.camera;r0.setFromMatrixPosition(B.matrixWorld),t.position.copy(r0),a0.setFromMatrixPosition(B.target.matrixWorld),t.lookAt(a0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(B,t,i,U){eo.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),i.setFromProjectionMatrix(eo,B.coordinateSystem,B.reversedDepth);let s=this._frameExtents,n=U?U.z/s.x:1,r=U?U.w/s.y:1,A=U?U.x/s.x:0,a=U?U.y/s.y:0;B.coordinateSystem===Cs||B.reversedDepth?t.set(.5*n,0,0,.5*n+A,0,.5*r,0,.5*r+a,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+A,0,.5*r,0,.5*r+a,0,0,.5,.5,0,0,0,1),t.multiply(eo)}getViewport(B){return this._viewports[B]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(B){return this.camera=B.camera.clone(),this.intensity=B.intensity,this.bias=B.bias,this.radius=B.radius,this.autoUpdate=B.autoUpdate,this.needsUpdate=B.needsUpdate,this.normalBias=B.normalBias,this.blurSamples=B.blurSamples,this.mapSize.copy(B.mapSize),this.mapType=B.mapType,this.biasNode=B.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let B={};return B.intensity=this.intensity,B.bias=this.bias,B.normalBias=this.normalBias,B.radius=this.radius,B.blurSamples=this.blurSamples,B.mapSize=this.mapSize.toArray(),B.mapType=this.mapType,B.camera=this.camera.toJSON(!1).object,delete B.camera.matrix,B}},ra=new F,aa=new Qt,Se=new F,wn=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=ie,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(B,t){return super.copy(B,t),this.matrixWorldInverse.copy(B.matrixWorldInverse),this.projectionMatrix.copy(B.projectionMatrix),this.projectionMatrixInverse.copy(B.projectionMatrixInverse),this.coordinateSystem=B.coordinateSystem,this}getWorldDirection(B){return super.getWorldDirection(B).negate()}updateMatrixWorld(B){super.updateMatrixWorld(B),this.matrixWorld.decompose(ra,aa,Se),Se.x===1&&Se.y===1&&Se.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,Se.set(1,1,1)).invert()}updateWorldMatrix(B,t,i=!1){super.updateWorldMatrix(B,t,i),this.matrixWorld.decompose(ra,aa,Se),Se.x===1&&Se.y===1&&Se.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,Se.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},uU=new F,A0=new pB,d0=new pB,Ni=class extends wn{constructor(B=50,t=1,i=.1,U=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=B,this.zoom=1,this.near=i,this.far=U,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(B,t){return super.copy(B,t),this.fov=B.fov,this.zoom=B.zoom,this.near=B.near,this.far=B.far,this.focus=B.focus,this.aspect=B.aspect,this.view=B.view===null?null:Object.assign({},B.view),this.filmGauge=B.filmGauge,this.filmOffset=B.filmOffset,this}setFocalLength(B){let t=.5*this.getFilmHeight()/B;this.fov=Ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let B=Math.tan(Kd*.5*this.fov);return .5*this.getFilmHeight()/B}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(Kd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(B,t,i){uU.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(uU.x,uU.y).multiplyScalar(-B/uU.z),uU.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(uU.x,uU.y).multiplyScalar(-B/uU.z)}getViewSize(B,t){return this.getViewBounds(B,A0,d0),t.subVectors(d0,A0)}setViewOffset(B,t,i,U,s,n){this.aspect=B/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=B,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=U,this.view.width=s,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let B=this.near,t=B*Math.tan(Kd*.5*this.fov)/this.zoom,i=2*t,U=this.aspect*i,s=-.5*U,n=this.view;if(this.view!==null&&this.view.enabled){let A=n.fullWidth,a=n.fullHeight;s+=n.offsetX*U/A,t-=n.offsetY*i/a,U*=n.width/A,i*=n.height/a}let r=this.filmOffset;r!==0&&(s+=B*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+U,t,t-i,B,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(B){let t=super.toJSON(B);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var EU=class extends wn{constructor(B=-1,t=1,i=1,U=-1,s=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=B,this.right=t,this.top=i,this.bottom=U,this.near=s,this.far=n,this.updateProjectionMatrix()}copy(B,t){return super.copy(B,t),this.left=B.left,this.right=B.right,this.top=B.top,this.bottom=B.bottom,this.near=B.near,this.far=B.far,this.zoom=B.zoom,this.view=B.view===null?null:Object.assign({},B.view),this}setViewOffset(B,t,i,U,s,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=B,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=U,this.view.width=s,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let B=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,U=(this.top+this.bottom)/2,s=i-B,n=i+B,r=U+t,A=U-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=a*this.view.offsetX,n=s+a*this.view.width,r-=d*this.view.offsetY,A=r-d*this.view.height}this.projectionMatrix.makeOrthographic(s,n,r,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(B){let t=super.toJSON(B);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},po=class extends Ea{constructor(){super(new EU(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qn=class extends Ln{constructor(B,t){super(B,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new po}dispose(){super.dispose(),this.shadow.dispose()}copy(B){return super.copy(B),this.target=B.target.clone(),this.shadow=B.shadow.clone(),this}toJSON(B){let t=super.toJSON(B);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rs=-90,gs=1,Fs=class extends Dt{constructor(B,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let U=new Ni(Rs,gs,B,t);U.layers=this.layers,this.add(U);let s=new Ni(Rs,gs,B,t);s.layers=this.layers,this.add(s);let n=new Ni(Rs,gs,B,t);n.layers=this.layers,this.add(n);let r=new Ni(Rs,gs,B,t);r.layers=this.layers,this.add(r);let A=new Ni(Rs,gs,B,t);A.layers=this.layers,this.add(A);let a=new Ni(Rs,gs,B,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let B=this.coordinateSystem,t=this.children.concat(),[i,U,s,n,r,A]=t;for(let a of t)this.remove(a);if(B===ie)i.up.set(0,1,0),i.lookAt(1,0,0),U.up.set(0,1,0),U.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(B===Cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),U.up.set(0,-1,0),U.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+B);for(let a of t)this.add(a),a.updateMatrixWorld()}update(B,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:U}=this;this.coordinateSystem!==B.coordinateSystem&&(this.coordinateSystem=B.coordinateSystem,this.updateCoordinateSystem());let[s,n,r,A,a,d]=this.children,o=B.getRenderTarget(),c=B.getActiveCubeFace(),p=B.getActiveMipmapLevel(),l=B.xr.enabled;B.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;B.isWebGLRenderer===!0?h=B.state.buffers.depth.getReversed():h=B.reversedDepthBuffer,B.setRenderTarget(i,0,U),h&&B.autoClear===!1&&B.clearDepth(),B.render(t,s),B.setRenderTarget(i,1,U),h&&B.autoClear===!1&&B.clearDepth(),B.render(t,n),B.setRenderTarget(i,2,U),h&&B.autoClear===!1&&B.clearDepth(),B.render(t,r),B.setRenderTarget(i,3,U),h&&B.autoClear===!1&&B.clearDepth(),B.render(t,A),B.setRenderTarget(i,4,U),h&&B.autoClear===!1&&B.clearDepth(),B.render(t,a),i.texture.mipmapsAutoUpdate=x,B.setRenderTarget(i,5,U),h&&B.autoClear===!1&&B.clearDepth(),B.render(t,d),B.setRenderTarget(o,c,p),B.xr.enabled=l,i.texture.needsPMREMUpdate=!0}},Ta=class extends Ni{constructor(B=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=B,this.perCameraFrustumCulled=!1}};var Vo="\\[\\]\\.:\\/",_k=new RegExp("["+Vo+"]","g"),Lo="[^"+Vo+"]",Xk="[^"+Vo.replace("\\.","")+"]",yk=/((?:WC+[\/:])*)/.source.replace("WC",Lo),Fk=/(WCOD+)?/.source.replace("WCOD",Xk),Ok=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lo),Wk=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lo),vk=new RegExp("^"+yk+Fk+Ok+Wk+"$"),Hk=["material","materials","bones","map"],lo=class{constructor(B,t,i){let U=i||Ot.parseTrackName(t);this._targetGroup=B,this._bindings=B.subscribe_(t,U)}getValue(B,t){this.bind();let i=this._targetGroup.nCachedObjects_,U=this._bindings[i];U!==void 0&&U.getValue(B,t)}setValue(B,t){let i=this._bindings;for(let U=this._targetGroup.nCachedObjects_,s=i.length;U!==s;++U)i[U].setValue(B,t)}bind(){let B=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=B.length;t!==i;++t)B[t].bind()}unbind(){let B=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=B.length;t!==i;++t)B[t].unbind()}},Ot=class e{constructor(B,t,i){this.path=t,this.parsedPath=i||e.parseTrackName(t),this.node=e.findNode(B,this.parsedPath.nodeName),this.rootNode=B,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(B,t,i){return B&&B.isAnimationObjectGroup?new e.Composite(B,t,i):new e(B,t,i)}static sanitizeNodeName(B){return B.replace(/\s/g,"_").replace(_k,"")}static parseTrackName(B){let t=vk.exec(B);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+B);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},U=i.nodeName&&i.nodeName.lastIndexOf(".");if(U!==void 0&&U!==-1){let s=i.nodeName.substring(U+1);Hk.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,U),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+B);return i}static findNode(B,t){if(t===void 0||t===""||t==="."||t===-1||t===B.name||t===B.uuid)return B;if(B.skeleton){let i=B.skeleton.getBoneByName(t);if(i!==void 0)return i}if(B.children){let i=function(s){for(let n=0;n<s.length;n++){let r=s[n];if(r.name===t||r.uuid===t)return r;let A=i(r.children);if(A)return A}return null},U=i(B.children);if(U)return U}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(B,t){B[t]=this.targetObject[this.propertyName]}_getValue_array(B,t){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)B[t++]=i[U]}_getValue_arrayElement(B,t){B[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(B,t){this.resolvedProperty.toArray(B,t)}_setValue_direct(B,t){this.targetObject[this.propertyName]=B[t]}_setValue_direct_setNeedsUpdate(B,t){this.targetObject[this.propertyName]=B[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(B,t){this.targetObject[this.propertyName]=B[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(B,t){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)i[U]=B[t++]}_setValue_array_setNeedsUpdate(B,t){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)i[U]=B[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(B,t){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)i[U]=B[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(B,t){this.resolvedProperty[this.propertyIndex]=B[t]}_setValue_arrayElement_setNeedsUpdate(B,t){this.resolvedProperty[this.propertyIndex]=B[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(B,t){this.resolvedProperty[this.propertyIndex]=B[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(B,t){this.resolvedProperty.fromArray(B,t)}_setValue_fromArray_setNeedsUpdate(B,t){this.resolvedProperty.fromArray(B,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(B,t){this.resolvedProperty.fromArray(B,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(B,t){this.bind(),this.getValue(B,t)}_setValue_unbound(B,t){this.bind(),this.setValue(B,t)}bind(){let B=this.node,t=this.parsedPath,i=t.objectName,U=t.propertyName,s=t.propertyIndex;if(B||(B=e.findNode(this.rootNode,t.nodeName),this.node=B),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!B){YB("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let a=t.objectIndex;switch(i){case"materials":if(!B.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!B.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}B=B.material.materials;break;case"bones":if(!B.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}B=B.skeleton.bones;for(let d=0;d<B.length;d++)if(B[d].name===a){a=d;break}break;case"map":if("map"in B){B=B.map;break}if(!B.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!B.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}B=B.material.map;break;default:if(B[i]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}B=B[i]}if(a!==void 0){if(B[a]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,B);return}B=B[a]}}let n=B[U];if(n===void 0){let a=t.nodeName;it("PropertyBinding: Trying to update property for track: "+a+"."+U+" but it wasn't found.",B);return}let r=this.Versioning.None;this.targetObject=B,B.isMaterial===!0?r=this.Versioning.NeedsUpdate:B.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(s!==void 0){if(U==="morphTargetInfluences"){if(!B.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!B.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}B.morphTargetDictionary[s]!==void 0&&(s=B.morphTargetDictionary[s])}A=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(A=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=U;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=lo;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hg=new Float32Array(1);var o0=new Ut,Yn=class{constructor(B,t,i=0,U=1/0){this.ray=new OU(B,t),this.near=i,this.far=U,this.camera=null,this.layers=new Ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(B,t){this.ray.set(B,t)}setFromCamera(B,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(B.x,B.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(B.x,B.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(B){return o0.identity().extractRotation(B.matrixWorld),this.ray.origin.setFromMatrixPosition(B.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(o0),this}intersectObject(B,t=!0,i=[]){return mo(B,this,i,t),i.sort(c0),i}intersectObjects(B,t=!0,i=[]){for(let U=0,s=B.length;U<s;U++)mo(B[U],this,i,t);return i.sort(c0),i}};function c0(e,B){return e.distance-B.distance}function mo(e,B,t,i){let U=!0;if(e.layers.test(B.layers)&&e.raycast(B,t)===!1&&(U=!1),U===!0&&i===!0){let s=e.children;for(let n=0,r=s.length;n<r;n++)mo(s[n],B,t,!0)}}var uo=class{static{this.prototype.isMatrix2=!0}constructor(B,t,i,U){this.elements=[1,0,0,1],B!==void 0&&this.set(B,t,i,U)}identity(){return this.set(1,0,0,1),this}fromArray(B,t=0){for(let i=0;i<4;i++)this.elements[i]=B[i+t];return this}set(B,t,i,U){let s=this.elements;return s[0]=B,s[2]=t,s[1]=i,s[3]=U,this}};function Po(e,B,t,i){let U=Ek(i);switch(t){case zo:return e*B;case iA:return e*B/U.components*U.byteLength;case eA:return e*B/U.components*U.byteLength;case fU:return e*B*2/U.components*U.byteLength;case UA:return e*B*2/U.components*U.byteLength;case _o:return e*B*3/U.components*U.byteLength;case ne:return e*B*4/U.components*U.byteLength;case sA:return e*B*4/U.components*U.byteLength;case tr:case ir:return Math.floor((e+3)/4)*Math.floor((B+3)/4)*8;case er:case Ur:return Math.floor((e+3)/4)*Math.floor((B+3)/4)*16;case rA:case AA:return Math.max(e,16)*Math.max(B,8)/4;case nA:case aA:return Math.max(e,8)*Math.max(B,8)/2;case dA:case oA:case hA:case pA:return Math.floor((e+3)/4)*Math.floor((B+3)/4)*8;case cA:case sr:case lA:return Math.floor((e+3)/4)*Math.floor((B+3)/4)*16;case mA:return Math.floor((e+3)/4)*Math.floor((B+3)/4)*16;case uA:return Math.floor((e+4)/5)*Math.floor((B+3)/4)*16;case kA:return Math.floor((e+4)/5)*Math.floor((B+4)/5)*16;case xA:return Math.floor((e+5)/6)*Math.floor((B+4)/5)*16;case ZA:return Math.floor((e+5)/6)*Math.floor((B+5)/6)*16;case IA:return Math.floor((e+7)/8)*Math.floor((B+4)/5)*16;case $A:return Math.floor((e+7)/8)*Math.floor((B+5)/6)*16;case RA:return Math.floor((e+7)/8)*Math.floor((B+7)/8)*16;case gA:return Math.floor((e+9)/10)*Math.floor((B+4)/5)*16;case MA:return Math.floor((e+9)/10)*Math.floor((B+5)/6)*16;case qA:return Math.floor((e+9)/10)*Math.floor((B+7)/8)*16;case fA:return Math.floor((e+9)/10)*Math.floor((B+9)/10)*16;case CA:return Math.floor((e+11)/12)*Math.floor((B+9)/10)*16;case SA:return Math.floor((e+11)/12)*Math.floor((B+11)/12)*16;case bA:case KA:case NA:return Math.ceil(e/4)*Math.ceil(B/4)*16;case JA:case GA:return Math.ceil(e/4)*Math.ceil(B/4)*8;case nr:case jA:return Math.ceil(e/4)*Math.ceil(B/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ek(e){switch(e){case Oi:case No:return{byteLength:1,components:1};case Hs:case Jo:case Ri:return{byteLength:2,components:1};case BA:case tA:return{byteLength:2,components:4};case wi:case Da:case Qi:return{byteLength:4,components:1};case Go:case jo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Va}}));typeof window<"u"&&(window.__THREE__?YB("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Va);function gp(){let e=null,B=!1,t=null,i=null;function U(s,n){i=e.requestAnimationFrame(U),t(s,n)}return{start:function(){B!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(U),B=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),B=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function Tk(e){let B=new WeakMap;function t(r,A){let a=r.array,d=r.usage,o=a.byteLength,c=e.createBuffer();e.bindBuffer(A,c),e.bufferData(A,a,d),r.onUploadCallback();let p;if(a instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)p=e.HALF_FLOAT;else if(a instanceof Uint16Array)r.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(a instanceof Int16Array)p=e.SHORT;else if(a instanceof Uint32Array)p=e.UNSIGNED_INT;else if(a instanceof Int32Array)p=e.INT;else if(a instanceof Int8Array)p=e.BYTE;else if(a instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:c,type:p,bytesPerElement:a.BYTES_PER_ELEMENT,version:r.version,size:o}}function i(r,A,a){let d=A.array,o=A.updateRanges;if(e.bindBuffer(a,r),o.length===0)e.bufferSubData(a,0,d);else{o.sort((p,l)=>p.start-l.start);let c=0;for(let p=1;p<o.length;p++){let l=o[c],x=o[p];x.start<=l.start+l.count+1?l.count=Math.max(l.count,x.start+x.count-l.start):(++c,o[c]=x)}o.length=c+1;for(let p=0,l=o.length;p<l;p++){let x=o[p];e.bufferSubData(a,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}A.clearUpdateRanges()}A.onUploadCallback()}function U(r){return r.isInterleavedBufferAttribute&&(r=r.data),B.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);let A=B.get(r);A&&(e.deleteBuffer(A.buffer),B.delete(r))}function n(r,A){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let d=B.get(r);(!d||d.version<r.version)&&B.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=B.get(r);if(a===void 0)B.set(r,t(r,A));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(a.buffer,r,A),a.version=r.version}}return{get:U,remove:s,update:n}}var Vk=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lk=`#ifdef USE_ALPHAHASH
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
#endif`,Pk=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wk=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qk=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yk=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dk=`#ifdef USE_AOMAP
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
#endif`,Bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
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
#endif`,ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nx=`#ifdef USE_IRIDESCENCE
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
#endif`,rx=`#ifdef USE_BUMPMAP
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mx=`#define PI 3.141592653589793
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
} // validated`,ux=`vec3 transformedNormal = objectNormal;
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
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$x="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jx=`#ifdef USE_GRADIENTMAP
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
}`,Gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xx=`#ifdef USE_ENVMAP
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
#endif`,yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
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
#endif`,Hx=`uniform sampler2D dfgLUT;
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
}`,Ex=`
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B4=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t4=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i4=`#if defined( USE_POINTS_UV )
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
#endif`,e4=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U4=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s4=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n4=`#if defined( USE_MORPHCOLORS )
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
#endif`,r4=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a4=`#ifdef USE_MORPHTARGETS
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
#endif`,A4=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d4=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o4=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p4=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l4=`#ifdef USE_NORMALMAP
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
#endif`,m4=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u4=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k4=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x4=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I4=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K4=`float getShadowMask() {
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
}`,N4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J4=`#ifdef USE_SKINNING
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
#endif`,G4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j4=`#ifdef USE_SKINNING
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
#endif`,z4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F4=`#ifdef USE_TRANSMISSION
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
#endif`,O4=`#ifdef USE_TRANSMISSION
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
#endif`,W4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V4=`uniform sampler2D t2D;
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
}`,L4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P4=`uniform float backgroundBlurriness;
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
}`,w4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y4=`#include <common>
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
}`,D4=`#if DEPTH_PACKING == 3200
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
}`,BZ=`#define DISTANCE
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
}`,tZ=`#define DISTANCE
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
}`,iZ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eZ=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UZ=`uniform float scale;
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
}`,sZ=`uniform vec3 diffuse;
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
}`,nZ=`#include <common>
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
}`,rZ=`uniform vec3 diffuse;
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
}`,aZ=`#define LAMBERT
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
}`,AZ=`#define LAMBERT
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
}`,dZ=`#define MATCAP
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
}`,oZ=`#define MATCAP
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
}`,cZ=`#define NORMAL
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
}`,hZ=`#define NORMAL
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
}`,pZ=`#define PHONG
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
}`,lZ=`#define PHONG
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
}`,mZ=`#define STANDARD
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
}`,uZ=`#define STANDARD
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
}`,kZ=`#define TOON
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
}`,xZ=`#define TOON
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
}`,ZZ=`uniform float size;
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
}`,IZ=`uniform vec3 diffuse;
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
}`,$Z=`#include <common>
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
}`,RZ=`uniform vec3 color;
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
}`,gZ=`uniform float rotation;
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
}`,MZ=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Vk,alphahash_pars_fragment:Lk,alphamap_fragment:Pk,alphamap_pars_fragment:wk,alphatest_fragment:Qk,alphatest_pars_fragment:Yk,aomap_fragment:Dk,aomap_pars_fragment:Bx,batching_pars_vertex:tx,batching_vertex:ix,begin_vertex:ex,beginnormal_vertex:Ux,bsdfs:sx,iridescence_fragment:nx,bumpmap_pars_fragment:rx,clipping_planes_fragment:ax,clipping_planes_pars_fragment:Ax,clipping_planes_pars_vertex:dx,clipping_planes_vertex:ox,color_fragment:cx,color_pars_fragment:hx,color_pars_vertex:px,color_vertex:lx,common:mx,defaultnormal_vertex:ux,displacementmap_pars_vertex:kx,displacementmap_vertex:xx,emissivemap_fragment:Zx,emissivemap_pars_fragment:Ix,colorspace_fragment:$x,colorspace_pars_fragment:Rx,envmap_fragment:gx,envmap_common_pars_fragment:Mx,envmap_pars_fragment:qx,envmap_pars_vertex:fx,envmap_physical_pars_fragment:Xx,envmap_vertex:Cx,fog_vertex:Sx,fog_pars_vertex:bx,fog_fragment:Kx,fog_pars_fragment:Nx,gradientmap_pars_fragment:Jx,lightmap_pars_fragment:Gx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:zx,lights_pars_begin:_x,lights_toon_fragment:yx,lights_toon_pars_fragment:Fx,lights_phong_fragment:Ox,lights_phong_pars_fragment:Wx,lights_physical_fragment:vx,lights_physical_pars_fragment:Hx,lights_fragment_begin:Ex,lights_fragment_maps:Tx,lights_fragment_end:Vx,lightprobes_pars_fragment:Lx,logdepthbuf_fragment:Px,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:Yx,map_fragment:Dx,map_pars_fragment:B4,map_particle_fragment:t4,map_particle_pars_fragment:i4,metalnessmap_fragment:e4,metalnessmap_pars_fragment:U4,morphinstance_vertex:s4,morphcolor_vertex:n4,morphnormal_vertex:r4,morphtarget_pars_vertex:a4,morphtarget_vertex:A4,normal_fragment_begin:d4,normal_fragment_maps:o4,normal_pars_fragment:c4,normal_pars_vertex:h4,normal_vertex:p4,normalmap_pars_fragment:l4,clearcoat_normal_fragment_begin:m4,clearcoat_normal_fragment_maps:u4,clearcoat_pars_fragment:k4,iridescence_pars_fragment:x4,opaque_fragment:Z4,packing:I4,premultiplied_alpha_fragment:$4,project_vertex:R4,dithering_fragment:g4,dithering_pars_fragment:M4,roughnessmap_fragment:q4,roughnessmap_pars_fragment:f4,shadowmap_pars_fragment:C4,shadowmap_pars_vertex:S4,shadowmap_vertex:b4,shadowmask_pars_fragment:K4,skinbase_vertex:N4,skinning_pars_vertex:J4,skinning_vertex:G4,skinnormal_vertex:j4,specularmap_fragment:z4,specularmap_pars_fragment:_4,tonemapping_fragment:X4,tonemapping_pars_fragment:y4,transmission_fragment:F4,transmission_pars_fragment:O4,uv_pars_fragment:W4,uv_pars_vertex:v4,uv_vertex:H4,worldpos_vertex:E4,background_vert:T4,background_frag:V4,backgroundCube_vert:L4,backgroundCube_frag:P4,cube_vert:w4,cube_frag:Q4,depth_vert:Y4,depth_frag:D4,distance_vert:BZ,distance_frag:tZ,equirect_vert:iZ,equirect_frag:eZ,linedashed_vert:UZ,linedashed_frag:sZ,meshbasic_vert:nZ,meshbasic_frag:rZ,meshlambert_vert:aZ,meshlambert_frag:AZ,meshmatcap_vert:dZ,meshmatcap_frag:oZ,meshnormal_vert:cZ,meshnormal_frag:hZ,meshphong_vert:pZ,meshphong_frag:lZ,meshphysical_vert:mZ,meshphysical_frag:uZ,meshtoon_vert:kZ,meshtoon_frag:xZ,points_vert:ZZ,points_frag:IZ,shadow_vert:$Z,shadow_frag:RZ,sprite_vert:gZ,sprite_frag:MZ},jB={common:{diffuse:{value:new LB(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new pB(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new LB(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new LB(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new LB(16777215)},opacity:{value:1},center:{value:new pB(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ge={basic:{uniforms:gi([jB.common,jB.specularmap,jB.envmap,jB.aomap,jB.lightmap,jB.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:gi([jB.common,jB.specularmap,jB.envmap,jB.aomap,jB.lightmap,jB.emissivemap,jB.bumpmap,jB.normalmap,jB.displacementmap,jB.fog,jB.lights,{emissive:{value:new LB(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:gi([jB.common,jB.specularmap,jB.envmap,jB.aomap,jB.lightmap,jB.emissivemap,jB.bumpmap,jB.normalmap,jB.displacementmap,jB.fog,jB.lights,{emissive:{value:new LB(0)},specular:{value:new LB(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:gi([jB.common,jB.envmap,jB.aomap,jB.lightmap,jB.emissivemap,jB.bumpmap,jB.normalmap,jB.displacementmap,jB.roughnessmap,jB.metalnessmap,jB.fog,jB.lights,{emissive:{value:new LB(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:gi([jB.common,jB.aomap,jB.lightmap,jB.emissivemap,jB.bumpmap,jB.normalmap,jB.displacementmap,jB.gradientmap,jB.fog,jB.lights,{emissive:{value:new LB(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:gi([jB.common,jB.bumpmap,jB.normalmap,jB.displacementmap,jB.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:gi([jB.points,jB.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:gi([jB.common,jB.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:gi([jB.common,jB.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:gi([jB.common,jB.bumpmap,jB.normalmap,jB.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:gi([jB.sprite,jB.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:gi([jB.common,jB.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:gi([jB.lights,jB.fog,{color:{value:new LB(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Ge.physical={uniforms:gi([Ge.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new pB(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new LB(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new pB},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new LB(0)},specularColor:{value:new LB(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new pB},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var _A={r:0,b:0,g:0},qZ=new Ut,Mp=new rt;Mp.set(-1,0,0,0,1,0,0,0,1);function fZ(e,B,t,i,U,s){let n=new LB(0),r=U===!0?0:1,A,a,d=null,o=0,c=null;function p(u){let Z=u.isScene===!0?u.background:null;if(Z&&Z.isTexture){let I=u.backgroundBlurriness>0;Z=B.get(Z,I)}return Z}function l(u){let Z=!1,I=p(u);I===null?h(n,r):I&&I.isColor&&(h(I,1),Z=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||Z)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(u,Z){let I=p(Z);I&&I.isCubeTexture?(a===void 0&&(a=new CB(new Ne(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:QU(Ge.backgroundCube.uniforms),vertexShader:Ge.backgroundCube.vertexShader,fragmentShader:Ge.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(M,R,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(a)),a.material.uniforms.envMap.value=I,a.material.uniforms.backgroundBlurriness.value=Z.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=Z.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(qZ.makeRotationFromEuler(Z.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(Mp),a.material.toneMapped=Rt.getTransfer(I.colorSpace)!==Nt,(d!==I||o!==I.version||c!==e.toneMapping)&&(a.material.needsUpdate=!0,d=I,o=I.version,c=e.toneMapping),a.layers.enableAll(),u.unshift(a,a.geometry,a.material,0,0,null)):I&&I.isTexture&&(A===void 0&&(A=new CB(new ui(2,2),new St({name:"BackgroundMaterial",uniforms:QU(Ge.background.uniforms),vertexShader:Ge.background.vertexShader,fragmentShader:Ge.background.fragmentShader,side:qU,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(A)),A.material.uniforms.t2D.value=I,A.material.uniforms.backgroundIntensity.value=Z.backgroundIntensity,A.material.toneMapped=Rt.getTransfer(I.colorSpace)!==Nt,I.matrixAutoUpdate===!0&&I.updateMatrix(),A.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||o!==I.version||c!==e.toneMapping)&&(A.material.needsUpdate=!0,d=I,o=I.version,c=e.toneMapping),A.layers.enableAll(),u.unshift(A,A.geometry,A.material,0,0,null))}function h(u,Z){u.getRGB(_A,To(e)),t.buffers.color.setClear(_A.r,_A.g,_A.b,Z,s)}function m(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0)}return{getClearColor:function(){return n},setClearColor:function(u,Z=1){n.set(u),r=Z,h(n,r)},getClearAlpha:function(){return r},setClearAlpha:function(u){r=u,h(n,r)},render:l,addToRenderList:x,dispose:m}}function CZ(e,B){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},U=c(null),s=U,n=!1;function r(f,K,N,b,O){let G=!1,j=o(f,b,N,K);s!==j&&(s=j,a(s.object)),G=p(f,b,N,O),G&&l(f,b,N,O),O!==null&&B.update(O,e.ELEMENT_ARRAY_BUFFER),(G||n)&&(n=!1,I(f,K,N,b),O!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,B.get(O).buffer))}function A(){return e.createVertexArray()}function a(f){return e.bindVertexArray(f)}function d(f){return e.deleteVertexArray(f)}function o(f,K,N,b){let O=b.wireframe===!0,G=i[K.id];G===void 0&&(G={},i[K.id]=G);let j=f.isInstancedMesh===!0?f.id:0,v=G[j];v===void 0&&(v={},G[j]=v);let z=v[N.id];z===void 0&&(z={},v[N.id]=z);let y=z[O];return y===void 0&&(y=c(A()),z[O]=y),y}function c(f){let K=[],N=[],b=[];for(let O=0;O<t;O++)K[O]=0,N[O]=0,b[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:N,attributeDivisors:b,object:f,attributes:{},index:null}}function p(f,K,N,b){let O=s.attributes,G=K.attributes,j=0,v=N.getAttributes();for(let z in v)if(v[z].location>=0){let H=O[z],Y=G[z];if(Y===void 0&&(z==="instanceMatrix"&&f.instanceMatrix&&(Y=f.instanceMatrix),z==="instanceColor"&&f.instanceColor&&(Y=f.instanceColor)),H===void 0||H.attribute!==Y||Y&&H.data!==Y.data)return!0;j++}return s.attributesNum!==j||s.index!==b}function l(f,K,N,b){let O={},G=K.attributes,j=0,v=N.getAttributes();for(let z in v)if(v[z].location>=0){let H=G[z];H===void 0&&(z==="instanceMatrix"&&f.instanceMatrix&&(H=f.instanceMatrix),z==="instanceColor"&&f.instanceColor&&(H=f.instanceColor));let Y={};Y.attribute=H,H&&H.data&&(Y.data=H.data),O[z]=Y,j++}s.attributes=O,s.attributesNum=j,s.index=b}function x(){let f=s.newAttributes;for(let K=0,N=f.length;K<N;K++)f[K]=0}function h(f){m(f,0)}function m(f,K){let N=s.newAttributes,b=s.enabledAttributes,O=s.attributeDivisors;N[f]=1,b[f]===0&&(e.enableVertexAttribArray(f),b[f]=1),O[f]!==K&&(e.vertexAttribDivisor(f,K),O[f]=K)}function u(){let f=s.newAttributes,K=s.enabledAttributes;for(let N=0,b=K.length;N<b;N++)K[N]!==f[N]&&(e.disableVertexAttribArray(N),K[N]=0)}function Z(f,K,N,b,O,G,j){j===!0?e.vertexAttribIPointer(f,K,N,O,G):e.vertexAttribPointer(f,K,N,b,O,G)}function I(f,K,N,b){x();let O=b.attributes,G=N.getAttributes(),j=K.defaultAttributeValues;for(let v in G){let z=G[v];if(z.location>=0){let y=O[v];if(y===void 0&&(v==="instanceMatrix"&&f.instanceMatrix&&(y=f.instanceMatrix),v==="instanceColor"&&f.instanceColor&&(y=f.instanceColor)),y!==void 0){let H=y.normalized,Y=y.itemSize,nB=B.get(y);if(nB===void 0)continue;let T=nB.buffer,V=nB.type,iB=nB.bytesPerElement,dB=V===e.INT||V===e.UNSIGNED_INT||y.gpuType===Da;if(y.isInterleavedBufferAttribute){let rB=y.data,lB=rB.isInterleavedBuffer===!0?rB.stride:rB.itemSize,EB=y.offset;if(rB.isInstancedInterleavedBuffer||rB.isInstancedBufferAttribute){for(let oB=0;oB<z.locationSize;oB++)m(z.location+oB,rB.meshPerAttribute);f.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=rB.meshPerAttribute*rB.count)}else for(let oB=0;oB<z.locationSize;oB++)h(z.location+oB);e.bindBuffer(e.ARRAY_BUFFER,T);for(let oB=0;oB<z.locationSize;oB++)Z(z.location+oB,Y/z.locationSize,V,H,lB*iB,(EB+Y/z.locationSize*oB)*iB,dB)}else{if(y.isInstancedBufferAttribute){for(let rB=0;rB<z.locationSize;rB++)m(z.location+rB,y.meshPerAttribute);f.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=y.meshPerAttribute*y.count)}else for(let rB=0;rB<z.locationSize;rB++)h(z.location+rB);e.bindBuffer(e.ARRAY_BUFFER,T);for(let rB=0;rB<z.locationSize;rB++)Z(z.location+rB,Y/z.locationSize,V,H,Y*iB,Y/z.locationSize*rB*iB,dB)}}else if(j!==void 0){let H=j[v];if(H!==void 0)switch(H.length){case 2:e.vertexAttrib2fv(z.location,H);break;case 3:e.vertexAttrib3fv(z.location,H);break;case 4:e.vertexAttrib4fv(z.location,H);break;default:e.vertexAttrib1fv(z.location,H)}}}}u()}function M(){q();for(let f in i){let K=i[f];for(let N in K){let b=K[N];for(let O in b){let G=b[O];for(let j in G)d(G[j].object),delete G[j];delete b[O]}}delete i[f]}}function R(f){if(i[f.id]===void 0)return;let K=i[f.id];for(let N in K){let b=K[N];for(let O in b){let G=b[O];for(let j in G)d(G[j].object),delete G[j];delete b[O]}}delete i[f.id]}function k(f){for(let K in i){let N=i[K];for(let b in N){let O=N[b];if(O[f.id]===void 0)continue;let G=O[f.id];for(let j in G)d(G[j].object),delete G[j];delete O[f.id]}}}function $(f){for(let K in i){let N=i[K],b=f.isInstancedMesh===!0?f.id:0,O=N[b];if(O!==void 0){for(let G in O){let j=O[G];for(let v in j)d(j[v].object),delete j[v];delete O[G]}delete N[b],Object.keys(N).length===0&&delete i[K]}}}function q(){g(),n=!0,s!==U&&(s=U,a(s.object))}function g(){U.geometry=null,U.program=null,U.wireframe=!1}return{setup:r,reset:q,resetDefaultState:g,dispose:M,releaseStatesOfGeometry:R,releaseStatesOfObject:$,releaseStatesOfProgram:k,initAttributes:x,enableAttribute:h,disableUnusedAttributes:u}}function SZ(e,B,t){let i;function U(A){i=A}function s(A,a){e.drawArrays(i,A,a),t.update(a,i,1)}function n(A,a,d){d!==0&&(e.drawArraysInstanced(i,A,a,d),t.update(a,i,d))}function r(A,a,d){if(d===0)return;B.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,A,0,a,0,d);let c=0;for(let p=0;p<d;p++)c+=a[p];t.update(c,i,1)}this.setMode=U,this.render=s,this.renderInstances=n,this.renderMultiDraw=r}function bZ(e,B,t,i){let U;function s(){if(U!==void 0)return U;if(B.has("EXT_texture_filter_anisotropic")===!0){let k=B.get("EXT_texture_filter_anisotropic");U=e.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else U=0;return U}function n(k){return!(k!==ne&&i.convert(k)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(k){let $=k===Ri&&(B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float"));return!(k!==Oi&&k!==Qi&&!$&&i.convert(k)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function A(k){if(k==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",d=A(a);d!==a&&(YB("WebGLRenderer:",a,"not supported, using",d,"instead."),a=d);let o=t.reversedDepthBuffer===!0&&B.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&o===!1;t.reversedDepthBuffer===!0&&o===!1&&YB("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&o===!0&&YB("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),l=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),h=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),u=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),Z=e.getParameter(e.MAX_VARYING_VECTORS),I=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=e.getParameter(e.MAX_SAMPLES),R=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:A,textureFormatReadable:n,textureTypeReadable:r,precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:o,maxTextures:p,maxVertexTextures:l,maxTextureSize:x,maxCubemapSize:h,maxAttributes:m,maxVertexUniforms:u,maxVaryings:Z,maxFragmentUniforms:I,maxSamples:M,samples:R}}function KZ(e){let B=this,t=null,i=0,U=!1,s=!1,n=new le,r=new rt,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(o,c){let p=o.length!==0||c||i!==0||U;return U=c,i=o.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(o,c){t=d(o,c,0)},this.setState=function(o,c,p){let l=o.clippingPlanes,x=o.clipIntersection,h=o.clipShadows,m=e.get(o);if(!U||l===null||l.length===0||s&&!h)s?d(null):a();else{let u=s?0:i,Z=u*4,I=m.clippingState||null;A.value=I,I=d(l,c,Z,p);for(let M=0;M!==Z;++M)I[M]=t[M];m.clippingState=I,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=u}};function a(){A.value!==t&&(A.value=t,A.needsUpdate=i>0),B.numPlanes=i,B.numIntersection=0}function d(o,c,p,l){let x=o!==null?o.length:0,h=null;if(x!==0){if(h=A.value,l!==!0||h===null){let m=p+x*4,u=c.matrixWorldInverse;r.getNormalMatrix(u),(h===null||h.length<m)&&(h=new Float32Array(m));for(let Z=0,I=p;Z!==x;++Z,I+=4)n.copy(o[Z]).applyMatrix4(u,r),n.normal.toArray(h,I),h[I+3]=n.constant}A.value=h,A.needsUpdate=!0}return B.numPlanes=x,B.numIntersection=0,h}}var Ar=class extends Yt{constructor(B=1,t={}){super(B,B,t),this.isWebGLCubeRenderTarget=!0;let i={width:B,height:B,depth:1},U=[i,i,i,i,i,i];this.texture=new Kn(U),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(B,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},U=new Ne(5,5,5),s=new St({name:"CubemapFromEquirect",uniforms:QU(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Lt,blending:VU});s.uniforms.tEquirect.value=t;let n=new CB(U,s),r=t.minFilter;return t.minFilter===xe&&(t.minFilter=li),new Fs(1,10,this).update(B,n),t.minFilter=r,n.geometry.dispose(),n.material.dispose(),this}clear(B,t=!0,i=!0,U=!0){let s=B.getRenderTarget();for(let n=0;n<6;n++)B.setRenderTarget(this,n),B.clear(t,i,U);B.setRenderTarget(s)}},ep=256,NZ=3,JZ=20,qp=256,fp=16,GZ=3,jZ=new F,zZ=new LB,Ts=class e{constructor(B){this._renderer=B,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new CB(new Ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(B,t=0,i=.1,U=100,s={}){let{size:n=256,position:r=jZ}=s,A=this._renderer;this._setSize(n);let a=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let o=A.autoClear,c=A.autoClearColor,p=A.autoClearDepth,l=A.autoClearStencil,x=B.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,x===null&&(B.background=A.getClearColor(zZ));let h=new Fs(i,U,d);return h.position.copy(r),h.update(A,B),A.autoClear=o,A.autoClearColor=c,A.autoClearDepth=p,A.autoClearStencil=l,B.background=x,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(a,t)),this._applyPMREM(a),a}fromEquirectangular(B,t=null){return this._fromTexture(B,t)}fromCubemap(B,t=null){return this._fromTexture(B,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(B,t){return t>0?1-Math.sqrt(1-B/t):0}_setSize(B){this._cubeSize=Math.max(ep,L0(B))}_fromTexture(B,t){B.mapping===PU||B.mapping===vs?this._setSize(B.image.length===0?ep:B.image[0].width||B.image[0].image.width):this._setSize(B.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(B),this._applyPMREM(i),i}_allocateTarget(){let B=this._cubeSize,t=Up(B,!1,!1),i=Math.log2(B)-NZ;for(let U=0;U<=i;U++)t.texture.mipmaps.push({width:B>>U,height:B>>U});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(B=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||B&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Up(t,!0,B)),this._sourceTarget}_compileMaterial(B){this._boxMesh.material=B,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(B,t,i){let U=this._boxMesh,s=this._cubeCamera;U.material=i,s.renderTarget=B,s.activeMipmapLevel=t;let n=B.width>>t;B.viewport.set(0,0,n,n),s.update(this._renderer,U),B.viewport.set(0,0,B.width,B.height)}_textureToCubemap(B){let t;B.mapping===PU||B.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=B.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sp()),t=this._equirectMaterial),t.uniforms.envMap.value=B,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(B){this._ggxMaterial===null&&(this._ggxMaterial=_Z(),this._integrationMaterial=XZ());let t=this._cubeSize,i=B.texture.mipmaps.length-1,U=this._ggxMaterial.uniforms;U.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/fp);for(let n=0;n<=i;n++){let r=e.lodToRoughness(n,i);if(n>i-GZ)s.roughness.value=r,this._renderCube(B,n,this._integrationMaterial);else{let A=r>0?Math.log2(t)+.5*Math.log2(6/(qp*Math.pow(r,4)))+.5:0;U.roughness.value=r,U.lodBias.value=A,this._renderCube(B,n,this._ggxMaterial)}}}_blur(B,t){this._blurMaterial===null&&(this._blurMaterial=yZ());let i=this._blurMaterial,U=i.uniforms,s=this._sourceTarget;U.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,U.envMap.value=s.texture,this._renderCube(B,0,i),U.envMap.value=B.texture,this._renderCube(s,0,i)}};function Up(e,B,t){return new Ar(e,{minFilter:xe,generateMipmaps:B,type:Ri,colorSpace:yU,depthBuffer:t})}function dr(e,B,t){return new St({name:e,uniforms:B,vertexShader:kt.cube_vert,fragmentShader:t,side:Lt,blending:VU,depthTest:!1,depthWrite:!1})}function _Z(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qp}u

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
	`)}function XZ(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function yZ(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${JZ}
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
	`)}function sp(){return dr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(){return dr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function FZ(e){let B=new WeakMap,t=new WeakMap,i=null;function U(c,p=!1){return c==null?null:p?n(c):s(c)}function s(c){if(c&&c.isTexture){let p=c.mapping;if(p===wa||p===Qa)if(B.has(c)){let l=B.get(c).texture;return r(l,c.mapping)}else{let l=c.image;if(l&&l.height>0){let x=new Ar(l.height);return x.fromEquirectangularTexture(e,c),B.set(c,x),c.addEventListener("dispose",a),r(x.texture,c.mapping)}else return null}}return c}function n(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let p=c.mapping,l=p===wa||p===Qa,x=p===PU||p===vs;if(l||x){let h=t.get(c),m=h!==void 0?h.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return i===null&&(i=new Ts(e)),h=l?i.fromEquirectangular(c,h):i.fromCubemap(c,h),h.texture.pmremVersion=c.pmremVersion,t.set(c,h),h.texture;if(h!==void 0)return h.texture;{let u=c.image;return l&&u&&u.height>0||x&&u&&A(u)?(i===null&&(i=new Ts(e)),h=l?i.fromEquirectangular(c):i.fromCubemap(c),h.texture.pmremVersion=c.pmremVersion,t.set(c,h),c.addEventListener("dispose",d),h.texture):null}}}return c}function r(c,p){return p===wa?c.mapping=PU:p===Qa&&(c.mapping=vs),c}function A(c){let p=0,l=6;for(let x=0;x<l;x++)c[x]!==void 0&&p++;return p===l}function a(c){let p=c.target;p.removeEventListener("dispose",a);let l=B.get(p);l!==void 0&&(B.delete(p),l.dispose())}function d(c){let p=c.target;p.removeEventListener("dispose",d);let l=t.get(p);l!==void 0&&(t.delete(p),l.dispose())}function o(){B=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:U,dispose:o}}function OZ(e){let B={};function t(i){if(B[i]!==void 0)return B[i];let U=e.getExtension(i);return B[i]=U,U}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let U=t(i);return U===null&&xn("WebGLRenderer: "+i+" extension not supported."),U}}}function WZ(e,B,t,i){let U={},s=new WeakMap,n=new FinalizationRegistry(l=>delete U[l]);function r(l){A(l.target)}function A(l){l.index!==null&&B.remove(l.index);for(let h in l.attributes)B.remove(l.attributes[h]);l.removeEventListener("dispose",r),delete U[l.id],n.unregister(l);let x=s.get(l);x&&(B.remove(x),s.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function a(l,x){return U[x.id]!==void 0||(x.addEventListener("dispose",r),U[x.id]=new WeakRef(x),n.register(x,x.id,x),t.memory.geometries++),x}function d(l){let x=l.attributes;for(let h in x)B.update(x[h],e.ARRAY_BUFFER)}function o(l){let x=l.index,h=l.attributes.position,m=0;if(h===void 0)return;let u=x!==null?x.array.length:h.array.length/3-1,Z=h.count>=65535?qn:Mn,I=new Z(Math.ceil(u/3)*6,1),M=I.array;if(x!==null){let k=x.array;m=x.version;for(let $=0,q=0;$<u;$+=3){let g=k[$+0],f=k[$+1],K=k[$+2];M[q++]=g,M[q++]=f,M[q++]=f,M[q++]=K,M[q++]=K,M[q++]=g}}else{m=h.version;for(let k=0,$=0;k<u;k+=3){let q=k+0,g=k+1,f=k+2;M[$++]=q,M[$++]=g,M[$++]=g,M[$++]=f,M[$++]=f,M[$++]=q}}I.version=m;let R=s.get(l);R&&B.remove(R),s.set(l,I)}function c(l){let x=s.get(l);if(x){let h=l.index;h!==null&&x.version<h.version&&o(l)}else o(l);return s.get(l)}function p(){for(let l in U){let x=U[l].deref();x!==void 0&&A(x)}}return{get:a,update:d,getWireframeAttribute:c,dispose:p}}function vZ(e,B,t){let i;function U(o){i=o}let s,n;function r(o){s=o.type,n=o.bytesPerElement}function A(o,c){e.drawElements(i,c,s,o*n),t.update(c,i,1)}function a(o,c,p){p!==0&&(e.drawElementsInstanced(i,c,s,o*n,p),t.update(c,i,p))}function d(o,c,p){if(p===0)return;B.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,o,0,p);let x=0;for(let h=0;h<p;h++)x+=c[h];t.update(x,i,1)}this.setMode=U,this.setIndex=r,this.render=A,this.renderInstances=a,this.renderMultiDraw=d}function HZ(e){let B={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,n,r){switch(t.calls++,n){case e.TRIANGLES:t.triangles+=r*(s/3);break;case e.LINES:t.lines+=r*(s/2);break;case e.LINE_STRIP:t.lines+=r*(s-1);break;case e.LINE_LOOP:t.lines+=r*s;break;case e.POINTS:t.points+=r*s;break;default:it("WebGLInfo: Unknown draw mode:",n);break}}function U(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:B,render:t,programs:null,autoReset:!0,reset:U,update:i}}function EZ(e,B,t){let i=new WeakMap,U=new ft;function s(n,r,A){let a=n.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,o=d!==void 0?d.length:0,c=i.get(r);if(c===void 0||c.count!==o){let q=function(){k.dispose(),i.delete(r),r.removeEventListener("dispose",q)};c!==void 0&&c.texture.dispose();let p=r.morphAttributes.position!==void 0,l=r.morphAttributes.normal!==void 0,x=r.morphAttributes.color!==void 0,h=r.morphAttributes.position||[],m=r.morphAttributes.normal||[],u=r.morphAttributes.color||[],Z=0;p===!0&&(Z=1),l===!0&&(Z=2),x===!0&&(Z=3);let I=r.attributes.position.count*Z,M=1;I>B.maxTextureSize&&(M=Math.ceil(I/B.maxTextureSize),I=B.maxTextureSize);let R=new Float32Array(I*M*4*o),k=new gn(R,I,M,o);k.type=Qi,k.needsUpdate=!0;let $=Z*4;for(let g=0;g<o;g++){let f=h[g],K=m[g],N=u[g],b=I*M*4*g;for(let O=0;O<f.count;O++){let G=O*$;p===!0&&(U.fromBufferAttribute(f,O),R[b+G+0]=U.x,R[b+G+1]=U.y,R[b+G+2]=U.z,R[b+G+3]=0),l===!0&&(U.fromBufferAttribute(K,O),R[b+G+4]=U.x,R[b+G+5]=U.y,R[b+G+6]=U.z,R[b+G+7]=0),x===!0&&(U.fromBufferAttribute(N,O),R[b+G+8]=U.x,R[b+G+9]=U.y,R[b+G+10]=U.z,R[b+G+11]=N.itemSize===4?U.w:1)}}c={count:o,texture:k,size:new pB(I,M)},i.set(r,c),r.addEventListener("dispose",q)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)A.getUniforms().setValue(e,"morphTexture",n.morphTexture,t);else{let p=0;for(let x=0;x<a.length;x++)p+=a[x];let l=r.morphTargetsRelative?1:1-p;A.getUniforms().setValue(e,"morphTargetBaseInfluence",l),A.getUniforms().setValue(e,"morphTargetInfluences",a)}A.getUniforms().setValue(e,"morphTargetsTexture",c.texture,t),A.getUniforms().setValue(e,"morphTargetsTextureSize",c.size)}return{update:s}}function TZ(e,B,t,i,U){let s=new WeakMap;function n(a){let d=U.render.frame,o=a.geometry,c=B.get(a,o);if(s.get(c)!==d&&(B.update(c),s.set(c,d)),a.isInstancedMesh&&(a.hasEventListener("dispose",A)===!1&&a.addEventListener("dispose",A),s.get(a)!==d&&(t.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,e.ARRAY_BUFFER),s.set(a,d))),a.isSkinnedMesh){let p=a.skeleton;s.get(p)!==d&&(p.update(),s.set(p,d))}return c}function r(){s=new WeakMap}function A(a){let d=a.target;d.removeEventListener("dispose",A),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:n,dispose:r}}var VZ={[go]:"LINEAR_TONE_MAPPING",[Mo]:"REINHARD_TONE_MAPPING",[qo]:"CINEON_TONE_MAPPING",[fo]:"ACES_FILMIC_TONE_MAPPING",[So]:"AGX_TONE_MAPPING",[bo]:"NEUTRAL_TONE_MAPPING",[Co]:"CUSTOM_TONE_MAPPING"};function LZ(e,B,t,i,U,s){let n=new Yt(B,t,{type:e,depthBuffer:U,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),r=null,A=null,a=null,d=new dt;d.setAttribute("position",new FB([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new FB([0,2,0,0,2,0],2));let o=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new CB(d,o),p=new EU(-1,1,1,-1,0,1),l=null,x=null,h=!1,m,u=null,Z=[],I=!1;this.setSize=function(M,R){n.setSize(M,R),r!==null&&r.setSize(M,R),A!==null&&A.setSize(M,R);for(let k=0;k<Z.length;k++){let $=Z[k];$.setSize&&$.setSize(M,R)}},this.setEffects=function(M){Z=M,I=Z.length>0&&Z[0].isRenderPass===!0;let R=n.width,k=n.height;Z.length>0&&r===null&&(r=new Yt(R,k,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),A=new Yt(R,k,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));let $=U===!0&&Z.some(q=>q.needsDepthTexture===!0);$!==(n.depthTexture!==null)&&($===!0&&a===null&&(a=new ue(R,k),s===!0&&(a.format=BU,a.type=wU)),n.dispose(),n.depthTexture=$?a:null,n.resolveDepthBuffer=$,n.storeMultisampledDepthBuffer=$);for(let q=0;q<Z.length;q++){let g=Z[q];g.setSize&&g.setSize(R,k),$&&g.needsDepthTexture===!0&&g.setDepthTexture&&g.setDepthTexture(a)}},this.begin=function(M,R){if(h||M.toneMapping===se&&Z.length===0)return!1;if(u=R,R!==null){let k=R.width,$=R.height;(n.width!==k||n.height!==$)&&this.setSize(k,$)}return I===!1&&M.setRenderTarget(n),m=M.toneMapping,M.toneMapping=se,!0},this.hasRenderPass=function(){return I},this.end=function(M,R){M.toneMapping=m,h=!0;let k=n,$=r;for(let q=0;q<Z.length;q++){let g=Z[q];g.enabled!==!1&&(g.render(M,$,k,R),g.needsSwap!==!1&&(k=$,$=$===r?A:r))}if(l!==M.outputColorSpace||x!==M.toneMapping){l=M.outputColorSpace,x=M.toneMapping,o.defines={},Rt.getTransfer(l)===Nt&&(o.defines.SRGB_TRANSFER="");let q=VZ[x];q&&(o.defines[q]=""),o.needsUpdate=!0}o.uniforms.tDiffuse.value=k.texture,M.setRenderTarget(u),M.render(c,p),u=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){n.dispose(),r!==null&&r.dispose(),A!==null&&A.dispose(),d.dispose(),o.dispose()}}var Cp=new Ji,Sp=new ue(1,1),bp=new Nn(1),Kp=new gn,Np=new ga,Jp=new Kn,rp=[],ap=[],Ap=new Float32Array(16),dp=new Float32Array(9),op=new Float32Array(4);function Vs(e,B,t){let i=e[0];if(i<=0||i>0)return e;let U=B*t,s=rp[U];if(s===void 0&&(s=new Float32Array(U),rp[U]=s),B!==0){i.toArray(s,0);for(let n=1,r=0;n!==B;++n)r+=t,e[n].toArray(s,r)}return s}function ii(e,B){if(e.length!==B.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==B[t])return!1;return!0}function ei(e,B){for(let t=0,i=B.length;t<i;t++)e[t]=B[t]}function FA(e,B){let t=ap[B];t===void 0&&(t=new Int32Array(B),ap[B]=t);for(let i=0;i!==B;++i)t[i]=e.allocateTextureUnit();return t}function PZ(e,B){let t=this.cache;t[0]!==B&&(e.uniform1f(this.addr,B),t[0]=B)}function wZ(e,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y)&&(e.uniform2f(this.addr,B.x,B.y),t[0]=B.x,t[1]=B.y);else{if(ii(t,B))return;e.uniform2fv(this.addr,B),ei(t,B)}}function QZ(e,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y||t[2]!==B.z)&&(e.uniform3f(this.addr,B.x,B.y,B.z),t[0]=B.x,t[1]=B.y,t[2]=B.z);else if(B.r!==void 0)(t[0]!==B.r||t[1]!==B.g||t[2]!==B.b)&&(e.uniform3f(this.addr,B.r,B.g,B.b),t[0]=B.r,t[1]=B.g,t[2]=B.b);else{if(ii(t,B))return;e.uniform3fv(this.addr,B),ei(t,B)}}function YZ(e,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y||t[2]!==B.z||t[3]!==B.w)&&(e.uniform4f(this.addr,B.x,B.y,B.z,B.w),t[0]=B.x,t[1]=B.y,t[2]=B.z,t[3]=B.w);else{if(ii(t,B))return;e.uniform4fv(this.addr,B),ei(t,B)}}function DZ(e,B){let t=this.cache,i=B.elements;if(i===void 0){if(ii(t,B))return;e.uniformMatrix2fv(this.addr,!1,B),ei(t,B)}else{if(ii(t,i))return;op.set(i),e.uniformMatrix2fv(this.addr,!1,op),ei(t,i)}}function BI(e,B){let t=this.cache,i=B.elements;if(i===void 0){if(ii(t,B))return;e.uniformMatrix3fv(this.addr,!1,B),ei(t,B)}else{if(ii(t,i))return;dp.set(i),e.uniformMatrix3fv(this.addr,!1,dp),ei(t,i)}}function tI(e,B){let t=this.cache,i=B.elements;if(i===void 0){if(ii(t,B))return;e.uniformMatrix4fv(this.addr,!1,B),ei(t,B)}else{if(ii(t,i))return;Ap.set(i),e.uniformMatrix4fv(this.addr,!1,Ap),ei(t,i)}}function iI(e,B){let t=this.cache;t[0]!==B&&(e.uniform1i(this.addr,B),t[0]=B)}function eI(e,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y)&&(e.uniform2i(this.addr,B.x,B.y),t[0]=B.x,t[1]=B.y);else{if(ii(t,B))return;e.uniform2iv(this.addr,B),ei(t,B)}}function UI(e,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y||t[2]!==B.z)&&(e.uniform3i(this.addr,B.x,B.y,B.z),t[0]=B.x,t[1]=B.y,t[2]=B.z);else{if(ii(t,B))return;e.uniform3iv(this.addr,B),ei(t,B)}}function sI(e,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y||t[2]!==B.z||t[3]!==B.w)&&(e.uniform4i(this.addr,B.x,B.y,B.z,B.w),t[0]=B.x,t[1]=B.y,t[2]=B.z,t[3]=B.w);else{if(ii(t,B))return;e.uniform4iv(this.addr,B),ei(t,B)}}function nI(e,B){let t=this.cache;t[0]!==B&&(e.uniform1ui(this.addr,B),t[0]=B)}function rI(e,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y)&&(e.uniform2ui(this.addr,B.x,B.y),t[0]=B.x,t[1]=B.y);else{if(ii(t,B))return;e.uniform2uiv(this.addr,B),ei(t,B)}}function aI(e,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y||t[2]!==B.z)&&(e.uniform3ui(this.addr,B.x,B.y,B.z),t[0]=B.x,t[1]=B.y,t[2]=B.z);else{if(ii(t,B))return;e.uniform3uiv(this.addr,B),ei(t,B)}}function AI(e,B){let t=this.cache;if(B.x!==void 0)(t[0]!==B.x||t[1]!==B.y||t[2]!==B.z||t[3]!==B.w)&&(e.uniform4ui(this.addr,B.x,B.y,B.z,B.w),t[0]=B.x,t[1]=B.y,t[2]=B.z,t[3]=B.w);else{if(ii(t,B))return;e.uniform4uiv(this.addr,B),ei(t,B)}}function OA(e){return e.version===0&&(e.compareFunction=Fo,e.needsUpdate=!0),e}function dI(e,B,t){let i=this.cache,U=t.allocateTextureUnit();i[0]!==U&&(e.uniform1i(this.addr,U),i[0]=U);let s;this.type===e.SAMPLER_2D_SHADOW?s=OA(Sp):s=Cp,t.setTexture2D(B||s,U)}function oI(e,B,t){let i=this.cache,U=t.allocateTextureUnit();i[0]!==U&&(e.uniform1i(this.addr,U),i[0]=U),t.setTexture3D(B||Np,U)}function cI(e,B,t){let i=this.cache,U=t.allocateTextureUnit();i[0]!==U&&(e.uniform1i(this.addr,U),i[0]=U);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=OA(bp):s=Jp,t.setTextureCube(B||s,U)}function hI(e,B,t){let i=this.cache,U=t.allocateTextureUnit();i[0]!==U&&(e.uniform1i(this.addr,U),i[0]=U),t.setTexture2DArray(B||Kp,U)}function pI(e){switch(e){case 5126:return PZ;case 35664:return wZ;case 35665:return QZ;case 35666:return YZ;case 35674:return DZ;case 35675:return BI;case 35676:return tI;case 5124:case 35670:return iI;case 35667:case 35671:return eI;case 35668:case 35672:return UI;case 35669:case 35673:return sI;case 5125:return nI;case 36294:return rI;case 36295:return aI;case 36296:return AI;case 35678:case 36198:case 36298:case 36306:case 35682:return dI;case 35679:case 36299:case 36307:return oI;case 35680:case 36300:case 36308:case 36293:return cI;case 36289:case 36303:case 36311:case 36292:return hI}}function lI(e,B){e.uniform1fv(this.addr,B)}function mI(e,B){let t=Vs(B,this.size,2);e.uniform2fv(this.addr,t)}function uI(e,B){let t=Vs(B,this.size,3);e.uniform3fv(this.addr,t)}function kI(e,B){let t=Vs(B,this.size,4);e.uniform4fv(this.addr,t)}function xI(e,B){let t=Vs(B,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function ZI(e,B){let t=Vs(B,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function II(e,B){let t=Vs(B,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function $I(e,B){e.uniform1iv(this.addr,B)}function RI(e,B){e.uniform2iv(this.addr,B)}function gI(e,B){e.uniform3iv(this.addr,B)}function MI(e,B){e.uniform4iv(this.addr,B)}function qI(e,B){e.uniform1uiv(this.addr,B)}function fI(e,B){e.uniform2uiv(this.addr,B)}function CI(e,B){e.uniform3uiv(this.addr,B)}function SI(e,B){e.uniform4uiv(this.addr,B)}function bI(e,B,t){let i=this.cache,U=B.length,s=FA(t,U);ii(i,s)||(e.uniform1iv(this.addr,s),ei(i,s));let n;this.type===e.SAMPLER_2D_SHADOW?n=OA(Sp):n=Cp;for(let r=0;r!==U;++r)t.setTexture2D(B[r]||n,s[r])}function KI(e,B,t){let i=this.cache,U=B.length,s=FA(t,U);ii(i,s)||(e.uniform1iv(this.addr,s),ei(i,s));for(let n=0;n!==U;++n)t.setTexture3D(B[n]||Np,s[n])}function NI(e,B,t){let i=this.cache,U=B.length,s=FA(t,U);ii(i,s)||(e.uniform1iv(this.addr,s),ei(i,s));let n;this.type===e.SAMPLER_CUBE_SHADOW?n=OA(bp):n=Jp;for(let r=0;r!==U;++r)t.setTextureCube(B[r]||n,s[r])}function JI(e,B,t){let i=this.cache,U=B.length,s=FA(t,U);ii(i,s)||(e.uniform1iv(this.addr,s),ei(i,s));for(let n=0;n!==U;++n)t.setTexture2DArray(B[n]||Kp,s[n])}function GI(e){switch(e){case 5126:return lI;case 35664:return mI;case 35665:return uI;case 35666:return kI;case 35674:return xI;case 35675:return ZI;case 35676:return II;case 5124:case 35670:return $I;case 35667:case 35671:return RI;case 35668:case 35672:return gI;case 35669:case 35673:return MI;case 5125:return qI;case 36294:return fI;case 36295:return CI;case 36296:return SI;case 35678:case 36198:case 36298:case 36306:case 35682:return bI;case 35679:case 36299:case 36307:return KI;case 35680:case 36300:case 36308:case 36293:return NI;case 36289:case 36303:case 36311:case 36292:return JI}}var Yo=class{constructor(B,t,i){this.id=B,this.addr=i,this.cache=[],this.type=t.type,this.setValue=pI(t.type)}},Do=class{constructor(B,t,i){this.id=B,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=GI(t.type)}},Bc=class{constructor(B){this.id=B,this.seq=[],this.map={}}setValue(B,t,i){let U=this.seq;for(let s=0,n=U.length;s!==n;++s){let r=U[s];r.setValue(B,t[r.id],i)}}},wo=/(\w+)(\])?(\[|\.)?/g;function cp(e,B){e.seq.push(B),e.map[B.id]=B}function jI(e,B,t){let i=e.name,U=i.length;for(wo.lastIndex=0;;){let s=wo.exec(i),n=wo.lastIndex,r=s[1],A=s[2]==="]",a=s[3];if(A&&(r=r|0),a===void 0||a==="["&&n+2===U){cp(t,a===void 0?new Yo(r,e,B):new Do(r,e,B));break}else{let o=t.map[r];o===void 0&&(o=new Bc(r),cp(t,o)),t=o}}}var Es=class{constructor(B,t){this.seq=[],this.map={};let i=B.getProgramParameter(t,B.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=B.getActiveUniform(t,n),A=B.getUniformLocation(t,r.name);jI(r,A,this)}let U=[],s=[];for(let n of this.seq)n.type===B.SAMPLER_2D_SHADOW||n.type===B.SAMPLER_CUBE_SHADOW||n.type===B.SAMPLER_2D_ARRAY_SHADOW?U.push(n):s.push(n);U.length>0&&(this.seq=U.concat(s))}setValue(B,t,i,U){let s=this.map[t];s!==void 0&&s.setValue(B,i,U)}setOptional(B,t,i){let U=t[i];U!==void 0&&this.setValue(B,i,U)}static upload(B,t,i,U){for(let s=0,n=t.length;s!==n;++s){let r=t[s],A=i[r.id];A.needsUpdate!==!1&&r.setValue(B,A.value,U)}}static seqWithValue(B,t){let i=[];for(let U=0,s=B.length;U!==s;++U){let n=B[U];n.id in t&&i.push(n)}return i}};function hp(e,B,t){let i=e.createShader(B);return e.shaderSource(i,t),e.compileShader(i),i}var zI=37297,_I=0;function XI(e,B){let t=e.split(`
`),i=[],U=Math.max(B-6,0),s=Math.min(B+6,t.length);for(let n=U;n<s;n++){let r=n+1;i.push(`${r===B?">":" "} ${r}: ${t[n]}`)}return i.join(`
`)}var pp=new rt;function yI(e){Rt._getMatrix(pp,Rt.workingColorSpace,e);let B=`mat3( ${pp.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(e)){case Rn:return[B,"LinearTransferOETF"];case Nt:return[B,"sRGBTransferOETF"];default:return YB("WebGLProgram: Unsupported color space: ",e),[B,"LinearTransferOETF"]}}function lp(e,B,t){let i=e.getShaderParameter(B,e.COMPILE_STATUS),s=(e.getShaderInfoLog(B)||"").trim();if(i&&s==="")return"";let n=/ERROR: 0:(\d+)/.exec(s);if(n){let r=parseInt(n[1]);return t.toUpperCase()+`

`+s+`

`+XI(e.getShaderSource(B),r)}else return s}function FI(e,B){let t=yI(B);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var OI={[go]:"Linear",[Mo]:"Reinhard",[qo]:"Cineon",[fo]:"ACESFilmic",[So]:"AgX",[bo]:"Neutral",[Co]:"Custom"};function WI(e,B){let t=OI[B];return t===void 0?(YB("WebGLProgram: Unsupported toneMapping:",B),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var XA=new F;function vI(){Rt.getLuminanceCoefficients(XA);let e=XA.x.toFixed(4),B=XA.y.toFixed(4),t=XA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${B}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HI(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function EI(e){let B=[];for(let t in e){let i=e[t];i!==!1&&B.push("#define "+t+" "+i)}return B.join(`
`)}function TI(e,B){let t={},i=e.getProgramParameter(B,e.ACTIVE_ATTRIBUTES);for(let U=0;U<i;U++){let s=e.getActiveAttrib(B,U),n=s.name,r=1;s.type===e.FLOAT_MAT2&&(r=2),s.type===e.FLOAT_MAT3&&(r=3),s.type===e.FLOAT_MAT4&&(r=4),t[n]={type:s.type,location:e.getAttribLocation(B,n),locationSize:r}}return t}function ar(e){return e!==""}function mp(e,B){let t=B.numSpotLightShadows+B.numSpotLightMaps-B.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,B.numSunLights).replace(/NUM_DIR_LIGHTS/g,B.numDirLights).replace(/NUM_SPOT_LIGHTS/g,B.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,B.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,B.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,B.numPointLights).replace(/NUM_HEMI_LIGHTS/g,B.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,B.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,B.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,B.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,B.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,B.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,B.numLightProbeGrids)}function up(e,B){return e.replace(/NUM_CLIPPING_PLANES/g,B.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,B.numClippingPlanes-B.numClipIntersection)}var VI=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(e){return e.replace(VI,LI)}function LI(e,B){let t=kt[B];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+B+">");return tc(t)}var PI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(e){return e.replace(PI,wI)}function wI(e,B,t,i){let U="";for(let s=parseInt(B);s<parseInt(t);s++)U+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return U}function xp(e){let B=`precision ${e.precision} float;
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
#define LOW_PRECISION`),B}var QI={[TU]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function YI(e){return QI[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var DI={[vs]:"ENVMAP_MODE_REFRACTION"};function B1(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":DI[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t1={[Ro]:"ENVMAP_BLENDING_MULTIPLY",[N0]:"ENVMAP_BLENDING_MIX",[J0]:"ENVMAP_BLENDING_ADD"};function i1(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":t1[e.combine]||"ENVMAP_BLENDING_NONE"}function e1(e,B,t,i){let U=e.getContext(),s=t.defines,n=t.vertexShader,r=t.fragmentShader,A=YI(t),a=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=B1(t),o=i1(t),c=HI(t),p=EI(s),l=U.createProgram(),x,h,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ar).join(`
`),x.length>0&&(x+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ar).join(`
`),h.length>0&&(h+=`
`)):(x=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),h=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+d:"",t.envMap?"#define "+o:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==se?"#define TONE_MAPPING":"",t.toneMapping!==se?kt.tonemapping_pars_fragment:"",t.toneMapping!==se?WI("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,FI("linearToOutputTexel",t.outputColorSpace),vI(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),n=tc(n),n=mp(n,t),n=up(n,t),r=tc(r),r=mp(r,t),r=up(r,t),n=kp(n),r=kp(r),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,h=["#define varying in",t.glslVersion===Wo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let u=m+x+n,Z=m+h+r,I=hp(U,U.VERTEX_SHADER,u),M=hp(U,U.FRAGMENT_SHADER,Z);U.attachShader(l,I),U.attachShader(l,M),t.index0AttributeName!==void 0?U.bindAttribLocation(l,0,t.index0AttributeName):t.hasPositionAttribute===!0&&U.bindAttribLocation(l,0,"position"),U.linkProgram(l);function R(g){if(e.debug.checkShaderErrors){let f=U.getProgramInfoLog(l)||"",K=U.getShaderInfoLog(I)||"",N=U.getShaderInfoLog(M)||"",b=f.trim(),O=K.trim(),G=N.trim(),j=!0,v=!0;if(U.getProgramParameter(l,U.LINK_STATUS)===!1)if(j=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(U,l,I,M);else{let z=lp(U,I,"vertex"),y=lp(U,M,"fragment");it("WebGLProgram: Shader Error "+U.getError()+" - VALIDATE_STATUS "+U.getProgramParameter(l,U.VALIDATE_STATUS)+`

Material Name: `+g.name+`
Material Type: `+g.type+`

Program Info Log: `+b+`
`+z+`
`+y)}else b!==""?YB("WebGLProgram: Program Info Log:",b):(O===""||G==="")&&(v=!1);v&&(g.diagnostics={runnable:j,programLog:b,vertexShader:{log:O,prefix:x},fragmentShader:{log:G,prefix:h}})}U.deleteShader(I),U.deleteShader(M),k=new Es(U,l),$=TI(U,l)}let k;this.getUniforms=function(){return k===void 0&&R(this),k};let $;this.getAttributes=function(){return $===void 0&&R(this),$};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=U.getProgramParameter(l,zI)),q},this.destroy=function(){i.releaseStatesOfProgram(this),U.deleteProgram(l),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_I++,this.cacheKey=B,this.usedTimes=1,this.program=l,this.vertexShader=I,this.fragmentShader=M,this}var U1=0,ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(B,t,i){let U=this._getShaderCacheForMaterial(B);return U.has(t)===!1&&(U.add(t),t.usedTimes++),U.has(i)===!1&&(U.add(i),i.usedTimes++),this}remove(B){let t=this.materialCache.get(B);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(B),this}getVertexShaderStage(B){return this._getShaderStage(B.vertexShader)}getFragmentShaderStage(B){return this._getShaderStage(B.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(B){let t=this.materialCache,i=t.get(B);return i===void 0&&(i=new Set,t.set(B,i)),i}_getShaderStage(B){let t=this.shaderCache,i=t.get(B);return i===void 0&&(i=new ec(B),t.set(B,i)),i}},ec=class{constructor(B){this.id=U1++,this.code=B,this.usedTimes=0}};function s1(e){return e===fU||e===sr||e===nr}function n1(e,B,t,i,U,s){let n=new Ns,r=new ic,A=new Set,a=[],d=new Map,o=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(k){return A.add(k),k===0?"uv":`uv${k}`}function l(k,$,q,g,f,K){let N=g.fog,b=f.geometry,O=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?g.environment:null,G=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,j=B.get(k.envMap||O,G),v=c[k.type],z=i.precision;k.precision!==null&&(z=i.getMaxPrecision(k.precision),z!==k.precision&&YB("WebGLProgram.getParameters:",k.precision,"not supported, using",z,"instead."));let y=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,H=y!==void 0?y.length:0,Y=0;b.morphAttributes.position!==void 0&&(Y=1),b.morphAttributes.normal!==void 0&&(Y=2),b.morphAttributes.color!==void 0&&(Y=3);let nB,T,V,iB;if(v){let KB=Ge[v];nB=KB.vertexShader,T=KB.fragmentShader}else{nB=k.vertexShader,T=k.fragmentShader;let KB=r.getVertexShaderStage(k),Mt=r.getFragmentShaderStage(k);r.update(k,KB,Mt),V=KB.id,iB=Mt.id}let dB=e.getRenderTarget(),rB=e.state.buffers.depth.getReversed(),lB=f.isInstancedMesh===!0,EB=f.isBatchedMesh===!0,oB=!!k.map,JB=!!k.matcap,XB=!!j,BB=XB&&j.isPMREMTexture===!0,cB=!!k.aoMap,AB=!!k.lightMap,GB=!!k.bumpMap&&k.wireframe===!1,SB=!!k.normalMap,et=!!k.displacementMap,HB=!!k.emissiveMap,ct=!!k.metalnessMap,mt=!!k.roughnessMap,Zt=k.anisotropy>0,E=k.clearcoat>0,vt=k.diffuseRoughness>0,at=k.dispersion>0,Ct=k.retroreflectivity>0,qB=k.iridescence>0,Ft=k.sheen>0,PB=k.transmission>0,wB=Zt&&!!k.anisotropyMap,J=E&&!!k.clearcoatMap,C=E&&!!k.clearcoatNormalMap,Q=E&&!!k.clearcoatRoughnessMap,hB=vt&&!!k.diffuseRoughnessMap,aB=qB&&!!k.iridescenceMap,$B=qB&&!!k.iridescenceThicknessMap,fB=Ft&&!!k.sheenColorMap,tB=Ft&&!!k.sheenRoughnessMap,UB=!!k.specularMap,xB=!!k.specularColorMap,X=!!k.specularIntensityMap,eB=PB&&!!k.transmissionMap,D=PB&&!!k.thicknessMap,RB=!!k.gradientMap,kB=!!k.alphaMap,gB=k.alphaTest>0,yB=!!k.alphaHash,ot=!!k.extensions,uB=se;k.toneMapped&&(dB===null||dB.isXRRenderTarget===!0)&&(uB=e.toneMapping);let VB=BB?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,st={shaderID:v,shaderType:k.type,shaderName:k.name,vertexShader:nB,fragmentShader:T,defines:k.defines,customVertexShaderID:V,customFragmentShaderID:iB,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:z,batching:EB,batchingColor:EB&&f._colorsTexture!==null,instancing:lB,instancingColor:lB&&f.instanceColor!==null,instancingMorph:lB&&f.morphTexture!==null,outputColorSpace:dB===null?e.outputColorSpace:dB.isXRRenderTarget===!0?dB.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!k.alphaToCoverage,map:oB,matcap:JB,envMap:XB,envMapMode:XB&&j.mapping,envMapPMREM:BB,envMapMaxLod:BB?VB.length-1:null,envMapSize:BB?VB[0].width:null,aoMap:cB,lightMap:AB,bumpMap:GB,normalMap:SB,displacementMap:et,emissiveMap:HB,normalMapObjectSpace:SB&&k.normalMapType===_0,normalMapTangentSpace:SB&&k.normalMapType===zA,packedNormalMap:SB&&k.normalMapType===zA&&s1(k.normalMap.format),metalnessMap:ct,roughnessMap:mt,anisotropy:Zt,anisotropyMap:wB,clearcoat:E,clearcoatMap:J,clearcoatNormalMap:C,clearcoatRoughnessMap:Q,diffuseRoughness:vt,diffuseRoughnessMap:hB,dispersion:at,retroreflection:Ct,iridescence:qB,iridescenceMap:aB,iridescenceThicknessMap:$B,sheen:Ft,sheenColorMap:fB,sheenRoughnessMap:tB,specularMap:UB,specularColorMap:xB,specularIntensityMap:X,transmission:PB,transmissionMap:eB,thicknessMap:D,gradientMap:RB,opaque:k.transparent===!1&&k.blending===Ws&&k.alphaToCoverage===!1,alphaMap:kB,alphaTest:gB,alphaHash:yB,combine:k.combine,mapUv:oB&&p(k.map.channel),aoMapUv:cB&&p(k.aoMap.channel),lightMapUv:AB&&p(k.lightMap.channel),bumpMapUv:GB&&p(k.bumpMap.channel),normalMapUv:SB&&p(k.normalMap.channel),displacementMapUv:et&&p(k.displacementMap.channel),emissiveMapUv:HB&&p(k.emissiveMap.channel),metalnessMapUv:ct&&p(k.metalnessMap.channel),roughnessMapUv:mt&&p(k.roughnessMap.channel),anisotropyMapUv:wB&&p(k.anisotropyMap.channel),clearcoatMapUv:J&&p(k.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(k.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(k.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:hB&&p(k.diffuseRoughnessMap.channel),iridescenceMapUv:aB&&p(k.iridescenceMap.channel),iridescenceThicknessMapUv:$B&&p(k.iridescenceThicknessMap.channel),sheenColorMapUv:fB&&p(k.sheenColorMap.channel),sheenRoughnessMapUv:tB&&p(k.sheenRoughnessMap.channel),specularMapUv:UB&&p(k.specularMap.channel),specularColorMapUv:xB&&p(k.specularColorMap.channel),specularIntensityMapUv:X&&p(k.specularIntensityMap.channel),transmissionMapUv:eB&&p(k.transmissionMap.channel),thicknessMapUv:D&&p(k.thicknessMap.channel),alphaMapUv:kB&&p(k.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(SB||Zt),vertexNormals:!!b.attributes.normal,vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:f.isPoints===!0&&!!b.attributes.uv&&(oB||kB),fog:!!N,useFog:k.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:k.wireframe===!1&&(k.flatShading===!0||b.attributes.normal===void 0&&SB===!1&&(k.isMeshLambertMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isMeshPhysicalMaterial)),sizeAttenuation:k.sizeAttenuation===!0,logarithmicDepthBuffer:o,reversedDepthBuffer:rB,skinning:f.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Y,numSunLights:$.sun.length,numDirLights:$.directional.length,numPointLights:$.point.length,numSpotLights:$.spot.length,numSpotLightMaps:$.spotLightMap.length,numRectAreaLights:$.rectArea.length,numHemiLights:$.hemi.length,numSunLightShadows:$.sunShadowMap.length,numDirLightShadows:$.directionalShadowMap.length,numPointLightShadows:$.pointShadowMap.length,numSpotLightShadows:$.spotShadowMap.length,numSpotLightShadowsWithMaps:$.numSpotLightShadowsWithMaps,numLightProbes:$.numLightProbes,numLightProbeGrids:K.filter(KB=>KB.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:k.dithering,shadowMapEnabled:e.shadowMap.enabled&&q.length>0,shadowMapType:e.shadowMap.type,toneMapping:uB,decodeVideoTexture:oB&&k.map.isVideoTexture===!0&&Rt.getTransfer(k.map.colorSpace)===Nt,decodeVideoTextureEmissive:HB&&k.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(k.emissiveMap.colorSpace)===Nt,premultipliedAlpha:k.premultipliedAlpha,doubleSided:k.side===ht,flipSided:k.side===Lt,useDepthPacking:k.depthPacking>=0,depthPacking:k.depthPacking||0,index0AttributeName:k.index0AttributeName,extensionClipCullDistance:ot&&k.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&k.extensions.multiDraw===!0||EB)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:k.customProgramCacheKey()};return st.vertexUv1s=A.has(1),st.vertexUv2s=A.has(2),st.vertexUv3s=A.has(3),A.clear(),st}function x(k){let $=[];if(k.shaderID?$.push(k.shaderID):($.push(k.customVertexShaderID),$.push(k.customFragmentShaderID)),k.defines!==void 0)for(let q in k.defines)$.push(q),$.push(k.defines[q]);return k.isRawShaderMaterial===!1&&(h($,k),m($,k),$.push(e.outputColorSpace)),$.push(k.customProgramCacheKey),$.join()}function h(k,$){k.push($.precision),k.push($.outputColorSpace),k.push($.envMapMode),k.push($.envMapPMREM),k.push($.envMapMaxLod),k.push($.envMapSize),k.push($.mapUv),k.push($.alphaMapUv),k.push($.lightMapUv),k.push($.aoMapUv),k.push($.bumpMapUv),k.push($.normalMapUv),k.push($.displacementMapUv),k.push($.emissiveMapUv),k.push($.metalnessMapUv),k.push($.roughnessMapUv),k.push($.anisotropyMapUv),k.push($.clearcoatMapUv),k.push($.clearcoatNormalMapUv),k.push($.clearcoatRoughnessMapUv),k.push($.diffuseRoughnessMapUv),k.push($.iridescenceMapUv),k.push($.iridescenceThicknessMapUv),k.push($.sheenColorMapUv),k.push($.sheenRoughnessMapUv),k.push($.specularMapUv),k.push($.specularColorMapUv),k.push($.specularIntensityMapUv),k.push($.transmissionMapUv),k.push($.thicknessMapUv),k.push($.combine),k.push($.fogExp2),k.push($.sizeAttenuation),k.push($.morphTargetsCount),k.push($.numSunLights),k.push($.numDirLights),k.push($.numPointLights),k.push($.numSpotLights),k.push($.numSpotLightMaps),k.push($.numHemiLights),k.push($.numRectAreaLights),k.push($.numSunLightShadows),k.push($.numDirLightShadows),k.push($.numPointLightShadows),k.push($.numSpotLightShadows),k.push($.numSpotLightShadowsWithMaps),k.push($.numLightProbes),k.push($.numLightProbeGrids),k.push($.shadowMapType),k.push($.toneMapping),k.push($.numClippingPlanes),k.push($.numClipIntersection),k.push($.depthPacking)}function m(k,$){n.disableAll(),$.instancing&&n.enable(0),$.instancingColor&&n.enable(1),$.instancingMorph&&n.enable(2),$.matcap&&n.enable(3),$.envMap&&n.enable(4),$.normalMapObjectSpace&&n.enable(5),$.normalMapTangentSpace&&n.enable(6),$.clearcoat&&n.enable(7),$.iridescence&&n.enable(8),$.alphaTest&&n.enable(9),$.vertexColors&&n.enable(10),$.vertexAlphas&&n.enable(11),$.vertexUv1s&&n.enable(12),$.vertexUv2s&&n.enable(13),$.vertexUv3s&&n.enable(14),$.vertexTangents&&n.enable(15),$.anisotropy&&n.enable(16),$.alphaHash&&n.enable(17),$.batching&&n.enable(18),$.dispersion&&n.enable(19),$.retroreflection&&n.enable(24),$.diffuseRoughness&&n.enable(25),$.batchingColor&&n.enable(20),$.gradientMap&&n.enable(21),$.packedNormalMap&&n.enable(22),$.vertexNormals&&n.enable(23),k.push(n.mask),n.disableAll(),$.fog&&n.enable(0),$.useFog&&n.enable(1),$.flatShading&&n.enable(2),$.logarithmicDepthBuffer&&n.enable(3),$.reversedDepthBuffer&&n.enable(4),$.skinning&&n.enable(5),$.morphTargets&&n.enable(6),$.morphNormals&&n.enable(7),$.morphColors&&n.enable(8),$.premultipliedAlpha&&n.enable(9),$.shadowMapEnabled&&n.enable(10),$.doubleSided&&n.enable(11),$.flipSided&&n.enable(12),$.useDepthPacking&&n.enable(13),$.dithering&&n.enable(14),$.transmission&&n.enable(15),$.sheen&&n.enable(16),$.opaque&&n.enable(17),$.pointsUvs&&n.enable(18),$.decodeVideoTexture&&n.enable(19),$.decodeVideoTextureEmissive&&n.enable(20),$.alphaToCoverage&&n.enable(21),$.numLightProbeGrids>0&&n.enable(22),$.hasPositionAttribute&&n.enable(23),k.push(n.mask)}function u(k){let $=c[k.type],q;if($){let g=Ge[$];q=Bp.clone(g.uniforms)}else q=k.uniforms;return q}function Z(k,$){let q=d.get($);return q!==void 0?++q.usedTimes:(q=new e1(e,$,k,U),a.push(q),d.set($,q)),q}function I(k){if(--k.usedTimes===0){let $=a.indexOf(k);a[$]=a[a.length-1],a.pop(),d.delete(k.cacheKey),k.destroy()}}function M(k){r.remove(k)}function R(){r.dispose()}return{getParameters:l,getProgramCacheKey:x,getUniforms:u,acquireProgram:Z,releaseProgram:I,releaseShaderCache:M,programs:a,dispose:R}}function r1(){let e=new WeakMap;function B(n){return e.has(n)}function t(n){let r=e.get(n);return r===void 0&&(r={},e.set(n,r)),r}function i(n){e.delete(n)}function U(n,r,A){e.get(n)[r]=A}function s(){e=new WeakMap}return{has:B,get:t,remove:i,update:U,dispose:s}}function a1(e,B){return e.groupOrder!==B.groupOrder?e.groupOrder-B.groupOrder:e.renderOrder!==B.renderOrder?e.renderOrder-B.renderOrder:e.material.id!==B.material.id?e.material.id-B.material.id:e.materialVariant!==B.materialVariant?e.materialVariant-B.materialVariant:e.z!==B.z?e.z-B.z:e.id-B.id}function Zp(e,B){return e.groupOrder!==B.groupOrder?e.groupOrder-B.groupOrder:e.renderOrder!==B.renderOrder?e.renderOrder-B.renderOrder:e.z!==B.z?B.z-e.z:e.id-B.id}function Ip(){let e=[],B=0,t=[],i=[],U=[];function s(){B=0,t.length=0,i.length=0,U.length=0}function n(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function r(c,p,l,x,h,m){let u=e[B];return u===void 0?(u={id:c.id,object:c,geometry:p,material:l,materialVariant:n(c),groupOrder:x,renderOrder:c.renderOrder,z:h,group:m},e[B]=u):(u.id=c.id,u.object=c,u.geometry=p,u.material=l,u.materialVariant=n(c),u.groupOrder=x,u.renderOrder=c.renderOrder,u.z=h,u.group=m),B++,u}function A(c,p,l,x,h,m,u){u.reversedDepth===!0&&(h=-h);let Z=r(c,p,l,x,h,m);l.transmission>0?i.push(Z):l.transparent===!0?U.push(Z):t.push(Z)}function a(c,p,l,x,h,m){let u=r(c,p,l,x,h,m);l.transmission>0?i.unshift(u):l.transparent===!0?U.unshift(u):t.unshift(u)}function d(c,p){t.length>1&&t.sort(c||a1),i.length>1&&i.sort(p||Zp),U.length>1&&U.sort(p||Zp)}function o(){for(let c=B,p=e.length;c<p;c++){let l=e[c];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:U,init:s,push:A,unshift:a,finish:o,sort:d}}function A1(){let e=new WeakMap;function B(i,U){let s=e.get(i),n;return s===void 0?(n=new Ip,e.set(i,[n])):U>=s.length?(n=new Ip,s.push(n)):n=s[U],n}function t(){e=new WeakMap}return{get:B,dispose:t}}function d1(){let e={};return{get:function(B){if(e[B.id]!==void 0)return e[B.id];let t;switch(B.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new LB};break;case"SpotLight":t={position:new F,direction:new F,color:new LB,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new LB,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new LB,groundColor:new LB};break;case"RectAreaLight":t={color:new LB,position:new F,halfWidth:new F,halfHeight:new F};break}return e[B.id]=t,t}}}function o1(){let e={};return{get:function(B){if(e[B.id]!==void 0)return e[B.id];let t;switch(B.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pB};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pB};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pB,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[B.id]=t,t}}}var c1=0;function h1(e,B){return(B.castShadow?2:0)-(e.castShadow?2:0)+(B.map?1:0)-(e.map?1:0)}function p1(e){let B=new d1,t=o1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)i.probe.push(new F);let U=new F,s=new Ut,n=new Ut;function r(a){let d=0,o=0,c=0;for(let K=0;K<9;K++)i.probe[K].set(0,0,0);let p=0,l=0,x=0,h=0,m=0,u=0,Z=0,I=0,M=0,R=0,k=0,$=0,q=0,g=0;a.sort(h1);for(let K=0,N=a.length;K<N;K++){let b=a[K],O=b.color,G=b.intensity,j=b.distance,v=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===fU?v=b.shadow.map.texture:v=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)d+=O.r*G,o+=O.g*G,c+=O.b*G;else if(b.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(b.sh.coefficients[z],G);g++}else if(b.isSunLight){let z=B.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let y=b.shadow,H=t.get(b);H.shadowIntensity=y.intensity,H.shadowBias=y.bias,H.shadowNormalBias=y.normalBias,H.shadowRadius=y.radius,H.shadowMapSize.copy(y.mapSize).multiply(y.getFrameExtents()),i.sunShadow[l]=H,i.sunShadowMap[l]=v;let Y=y.getViewportCount();for(let nB=0;nB<Y;nB++)i.sunShadowMatrix[x+nB]=y.getMatrix(nB),i.sunShadowCascade[x+nB]=y._cascadeData[nB];x+=Y,l++}i.sun[p]=z,p++}else if(b.isDirectionalLight){let z=B.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let y=b.shadow,H=t.get(b);H.shadowIntensity=y.intensity,H.shadowBias=y.bias,H.shadowNormalBias=y.normalBias,H.shadowRadius=y.radius,H.shadowMapSize=y.mapSize,i.directionalShadow[h]=H,i.directionalShadowMap[h]=v,i.directionalShadowMatrix[h]=b.shadow.matrix,M++}i.directional[h]=z,h++}else if(b.isSpotLight){let z=B.get(b);z.position.setFromMatrixPosition(b.matrixWorld),z.color.copy(O).multiplyScalar(G),z.distance=j,z.coneCos=Math.cos(b.angle),z.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),z.decay=b.decay,i.spot[u]=z;let y=b.shadow;if(b.map&&(i.spotLightMap[$]=b.map,$++,y.updateMatrices(b),b.castShadow&&q++),i.spotLightMatrix[u]=y.matrix,b.castShadow){let H=t.get(b);H.shadowIntensity=y.intensity,H.shadowBias=y.bias,H.shadowNormalBias=y.normalBias,H.shadowRadius=y.radius,H.shadowMapSize=y.mapSize,i.spotShadow[u]=H,i.spotShadowMap[u]=v,k++}u++}else if(b.isRectAreaLight){let z=B.get(b);z.color.copy(O).multiplyScalar(G),z.halfWidth.set(b.width*.5,0,0),z.halfHeight.set(0,b.height*.5,0),i.rectArea[Z]=z,Z++}else if(b.isPointLight){let z=B.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),z.distance=b.distance,z.decay=b.decay,b.castShadow){let y=b.shadow,H=t.get(b);H.shadowIntensity=y.intensity,H.shadowBias=y.bias,H.shadowNormalBias=y.normalBias,H.shadowRadius=y.radius,H.shadowMapSize=y.mapSize,H.shadowCameraNear=y.camera.near,H.shadowCameraFar=y.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=v,i.pointShadowMatrix[m]=b.shadow.matrix,R++}i.point[m]=z,m++}else if(b.isHemisphereLight){let z=B.get(b);z.skyColor.copy(b.color).multiplyScalar(G),z.groundColor.copy(b.groundColor).multiplyScalar(G),i.hemi[I]=z,I++}}Z>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=jB.LTC_FLOAT_1,i.rectAreaLTC2=jB.LTC_FLOAT_2):(i.rectAreaLTC1=jB.LTC_HALF_1,i.rectAreaLTC2=jB.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=o,i.ambient[2]=c;let f=i.hash;(f.sunLength!==p||f.directionalLength!==h||f.pointLength!==m||f.spotLength!==u||f.rectAreaLength!==Z||f.hemiLength!==I||f.numSunShadows!==l||f.numDirectionalShadows!==M||f.numPointShadows!==R||f.numSpotShadows!==k||f.numSpotMaps!==$||f.numLightProbes!==g)&&(i.sun.length=p,i.directional.length=h,i.spot.length=u,i.rectArea.length=Z,i.point.length=m,i.hemi.length=I,i.sunShadow.length=l,i.sunShadowMap.length=l,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=k,i.spotShadowMap.length=k,i.spotLightMatrix.length=k+$-q,i.spotLightMap.length=$,i.numSpotLightShadowsWithMaps=q,i.numLightProbes=g,f.sunLength=p,f.directionalLength=h,f.pointLength=m,f.spotLength=u,f.rectAreaLength=Z,f.hemiLength=I,f.numSunShadows=l,f.numDirectionalShadows=M,f.numPointShadows=R,f.numSpotShadows=k,f.numSpotMaps=$,f.numLightProbes=g,i.version=c1++)}function A(a,d){let o=0,c=0,p=0,l=0,x=0,h=0,m=d.matrixWorldInverse;for(let u=0,Z=a.length;u<Z;u++){let I=a[u];if(I.isSunLight){let M=i.sun[o];M.direction.setFromMatrixPosition(I.matrixWorld),M.direction.transformDirection(m),o++}else if(I.isDirectionalLight){let M=i.directional[c];M.direction.setFromMatrixPosition(I.matrixWorld),U.setFromMatrixPosition(I.target.matrixWorld),M.direction.sub(U),M.direction.transformDirection(m),c++}else if(I.isSpotLight){let M=i.spot[l];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(I.matrixWorld),U.setFromMatrixPosition(I.target.matrixWorld),M.direction.sub(U),M.direction.transformDirection(m),l++}else if(I.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(m),n.identity(),s.copy(I.matrixWorld),s.premultiply(m),n.extractRotation(s),M.halfWidth.set(I.width*.5,0,0),M.halfHeight.set(0,I.height*.5,0),M.halfWidth.applyMatrix4(n),M.halfHeight.applyMatrix4(n),x++}else if(I.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(m),p++}else if(I.isHemisphereLight){let M=i.hemi[h];M.direction.setFromMatrixPosition(I.matrixWorld),M.direction.transformDirection(m),h++}}}return{setup:r,setupView:A,state:i}}function $p(e){let B=new p1(e),t=[],i=[],U=[];function s(o){d.camera=o,t.length=0,i.length=0,U.length=0}function n(o){o.isLightProbeGrid?U.push(o):t.push(o)}function r(o){i.push(o)}function A(){B.setup(t),U.sort((o,c)=>o.priority-c.priority||o.id-c.id)}function a(o){B.setupView(t,o)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:U,camera:null,lights:B,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:A,setupLightsView:a,pushLight:n,pushShadow:r}}function l1(e){let B=new WeakMap;function t(U,s=0){let n=B.get(U),r;return n===void 0?(r=new $p(e),B.set(U,[r])):s>=n.length?(r=new $p(e),n.push(r)):r=n[s],r}function i(){B=new WeakMap}return{get:t,dispose:i}}var m1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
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
}`,k1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],x1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Rp=new Ut,rr=new F,Qo=new F;function Z1(e,B,t){let i=new IU,U=new pB,s=new pB,n=new ft,r=new Ja,A=new Ga,a={},d=t.maxTextureSize,o={[qU]:Lt,[Lt]:qU,[ht]:ht},c=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pB},radius:{value:4}},vertexShader:m1,fragmentShader:u1}),p=c.clone();p.defines.HORIZONTAL_PASS=1;let l=new dt;l.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new CB(l,c),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=TU;let m=this.type;this.render=function(R,k,$){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||R.length===0)return;this.type===l0&&(YB("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=TU);let q=e.getRenderTarget(),g=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),K=e.state;K.setBlending(VU),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let N=m!==this.type;N&&k.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(O=>O.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,O=R.length;b<O;b++){let G=R[b],j=G.shadow;if(j===void 0){YB("WebGLShadowMap:",G,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;U.copy(j.mapSize);let v=j.getFrameExtents();U.multiply(v),s.copy(j.mapSize),(U.x>d||U.y>d)&&(U.x>d&&(s.x=Math.floor(d/v.x),U.x=s.x*v.x,j.mapSize.x=s.x),U.y>d&&(s.y=Math.floor(d/v.y),U.y=s.y*v.y,j.mapSize.y=s.y));let z=e.state.buffers.depth.getReversed();if(j.camera._reversedDepth=z,j.map===null||N===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Os){if(G.isPointLight){YB("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Yt(U.x,U.y,{format:fU,type:Ri,minFilter:li,magFilter:li,generateMipmaps:!1}),j.map.texture.name=G.name+".shadowMap",j.map.depthTexture=new ue(U.x,U.y,Qi),j.map.depthTexture.name=G.name+".shadowMapDepth",j.map.depthTexture.format=Pe,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ai,j.map.depthTexture.magFilter=Ai}else G.isPointLight?(j.map=new Ar(U.x),j.map.depthTexture=new Nn(U.x,wi)):(j.map=new Yt(U.x,U.y),j.map.depthTexture=new ue(U.x,U.y,wi)),j.map.depthTexture.name=G.name+".shadowMap",j.map.depthTexture.format=Pe,this.type===TU?(j.map.depthTexture.compareFunction=z?yo:Xo,j.map.depthTexture.minFilter=li,j.map.depthTexture.magFilter=li):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ai,j.map.depthTexture.magFilter=Ai);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==U.x||j.map.height!==U.y)&&j.map.setSize(U.x,U.y);let y=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();G.isPointLight!==!0&&j.updateMatrices(G,$);let H=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:$.layers;for(let Y=0;Y<y;Y++){let nB=j.getCamera(Y);if(G.isPointLight){let T=j.camera,V=j.matrix,iB=G.distance||T.far;iB!==T.far&&(T.far=iB,T.updateProjectionMatrix()),rr.setFromMatrixPosition(G.matrixWorld),T.position.copy(rr),Qo.copy(T.position),Qo.add(k1[Y]),T.up.copy(x1[Y]),T.lookAt(Qo),T.updateMatrixWorld(),V.makeTranslation(-rr.x,-rr.y,-rr.z),Rp.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Rp,T.coordinateSystem,T.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)e.setRenderTarget(j.map,Y),e.clear();else{Y===0&&(e.setRenderTarget(j.map),e.clear());let T=j.getViewport(Y);n.set(s.x*T.x,s.y*T.y,s.x*T.z,s.y*T.w),K.viewport(n)}i=j.getFrustum(Y),I(k,$,nB,G,H,this.type)}j.isPointLightShadow!==!0&&this.type===Os&&u(j,$),j.needsUpdate=!1}m=this.type,h.needsUpdate=!1,e.setRenderTarget(q,g,f)};function u(R,k){let $=B.update(x);c.defines.VSM_SAMPLES!==R.blurSamples&&(c.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new Yt(U.x,U.y,{format:fU,type:Ri}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),c.uniforms.shadow_pass.value=R.map.depthTexture,c.uniforms.resolution.value.set(R.map.width,R.map.height),c.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(k,null,$,c,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(k,null,$,p,x,null)}function Z(R,k,$,q){let g=null,f=$.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(f!==void 0)g=f;else if(g=$.isPointLight===!0?A:r,e.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let K=g.uuid,N=k.uuid,b=a[K];b===void 0&&(b={},a[K]=b);let O=b[N];O===void 0&&(O=g.clone(),b[N]=O,k.addEventListener("dispose",M)),g=O}if(g.visible=k.visible,g.wireframe=k.wireframe,q===Os?g.side=k.shadowSide!==null?k.shadowSide:k.side:g.side=k.shadowSide!==null?k.shadowSide:o[k.side],g.alphaMap=k.alphaMap,g.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,g.map=k.map,g.clipShadows=k.clipShadows,g.clippingPlanes=k.clippingPlanes,g.clipIntersection=k.clipIntersection,g.displacementMap=k.displacementMap,g.displacementScale=k.displacementScale,g.displacementBias=k.displacementBias,g.wireframeLinewidth=k.wireframeLinewidth,g.linewidth=k.linewidth,$.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let K=e.properties.get(g);K.light=$}return g}function I(R,k,$,q,g,f){if(R.visible===!1)return;if(R.layers.test(g)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&f===Os)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld);let b=B.update(R),O=R.material;if(Array.isArray(O)){let G=b.groups;for(let j=0,v=G.length;j<v;j++){let z=G[j],y=O[z.materialIndex];if(y&&y.visible){let H=Z(R,y,q,f);R.onBeforeShadow(e,R,k,$,b,H,z),e.renderBufferDirect($,null,b,H,R,z),R.onAfterShadow(e,R,k,$,b,H,z)}}}else if(O.visible){let G=Z(R,O,q,f);R.onBeforeShadow(e,R,k,$,b,G,null),e.renderBufferDirect($,null,b,G,R,null),R.onAfterShadow(e,R,k,$,b,G,null)}}let N=R.children;for(let b=0,O=N.length;b<O;b++)I(N[b],k,$,q,g,f)}function M(R){R.target.removeEventListener("dispose",M);for(let $ in a){let q=a[$],g=R.target.uuid;g in q&&(q[g].dispose(),delete q[g])}}}function I1(e,B){function t(){let X=!1,eB=new ft,D=null,RB=new ft(0,0,0,0);return{setMask:function(kB){D!==kB&&!X&&(e.colorMask(kB,kB,kB,kB),D=kB)},setLocked:function(kB){X=kB},setClear:function(kB,gB,yB,ot,uB){uB===!0&&(kB*=ot,gB*=ot,yB*=ot),eB.set(kB,gB,yB,ot),RB.equals(eB)===!1&&(e.clearColor(kB,gB,yB,ot),RB.copy(eB))},reset:function(){X=!1,D=null,RB.set(-1,0,0,0)}}}function i(){let X=!1,eB=!1,D=null,RB=null,kB=null;return{setReversed:function(gB){if(eB!==gB){let yB=B.get("EXT_clip_control");gB?yB.clipControlEXT(yB.LOWER_LEFT_EXT,yB.ZERO_TO_ONE_EXT):yB.clipControlEXT(yB.LOWER_LEFT_EXT,yB.NEGATIVE_ONE_TO_ONE_EXT),eB=gB;let ot=kB;kB=null,this.setClear(ot)}},getReversed:function(){return eB},setTest:function(gB){gB?rB(e.DEPTH_TEST):lB(e.DEPTH_TEST)},setMask:function(gB){D!==gB&&!X&&(e.depthMask(gB),D=gB)},setFunc:function(gB){if(eB&&(gB=V0[gB]),RB!==gB){switch(gB){case ca:e.depthFunc(e.NEVER);break;case ha:e.depthFunc(e.ALWAYS);break;case pa:e.depthFunc(e.LESS);break;case qs:e.depthFunc(e.LEQUAL);break;case la:e.depthFunc(e.EQUAL);break;case ma:e.depthFunc(e.GEQUAL);break;case ua:e.depthFunc(e.GREATER);break;case ka:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}RB=gB}},setLocked:function(gB){X=gB},setClear:function(gB){kB!==gB&&(kB=gB,eB&&(gB=1-gB),e.clearDepth(gB))},reset:function(){X=!1,D=null,RB=null,kB=null,eB=!1}}}function U(){let X=!1,eB=null,D=null,RB=null,kB=null,gB=null,yB=null,ot=null,uB=null;return{setTest:function(VB){X||(VB?rB(e.STENCIL_TEST):lB(e.STENCIL_TEST))},setMask:function(VB){eB!==VB&&!X&&(e.stencilMask(VB),eB=VB)},setFunc:function(VB,st,KB){(D!==VB||RB!==st||kB!==KB)&&(e.stencilFunc(VB,st,KB),D=VB,RB=st,kB=KB)},setOp:function(VB,st,KB){(gB!==VB||yB!==st||ot!==KB)&&(e.stencilOp(VB,st,KB),gB=VB,yB=st,ot=KB)},setLocked:function(VB){X=VB},setClear:function(VB){uB!==VB&&(e.clearStencil(VB),uB=VB)},reset:function(){X=!1,eB=null,D=null,RB=null,kB=null,gB=null,yB=null,ot=null,uB=null}}}let s=new t,n=new i,r=new U,A={},a=new WeakMap,d={},o={},c={},p=new WeakMap,l=[],x=null,h=!1,m=null,u=null,Z=null,I=null,M=null,R=null,k=null,$=new LB(0,0,0),q=0,g=!1,f=null,K=null,N=null,b=null,O=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,v=0,z=e.getParameter(e.VERSION);z.indexOf("WebGL")!==-1?(v=parseFloat(/^WebGL (\d)/.exec(z)[1]),j=v>=1):z.indexOf("OpenGL ES")!==-1&&(v=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),j=v>=2);let y=null,H={},Y=e.getParameter(e.SCISSOR_BOX),nB=e.getParameter(e.VIEWPORT),T=new ft().fromArray(Y),V=new ft().fromArray(nB);function iB(X,eB,D,RB){let kB=new Uint8Array(4),gB=e.createTexture();e.bindTexture(X,gB),e.texParameteri(X,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(X,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let yB=0;yB<D;yB++)X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?e.texImage3D(eB,0,e.RGBA,1,1,RB,0,e.RGBA,e.UNSIGNED_BYTE,kB):e.texImage2D(eB+yB,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,kB);return gB}let dB={};dB[e.TEXTURE_2D]=iB(e.TEXTURE_2D,e.TEXTURE_2D,1),dB[e.TEXTURE_CUBE_MAP]=iB(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),dB[e.TEXTURE_2D_ARRAY]=iB(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),dB[e.TEXTURE_3D]=iB(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),n.setClear(1),r.setClear(0),rB(e.DEPTH_TEST),n.setFunc(qs),GB(!1),SB(ko),rB(e.CULL_FACE),cB(VU);function rB(X){d[X]!==!0&&(e.enable(X),d[X]=!0)}function lB(X){d[X]!==!1&&(e.disable(X),d[X]=!1)}function EB(X,eB){return c[X]!==eB?(e.bindFramebuffer(X,eB),c[X]=eB,X===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=eB),X===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=eB),!0):!1}function oB(X,eB){let D=l,RB=!1;if(X){D=p.get(eB),D===void 0&&(D=[],p.set(eB,D));let kB=X.textures;if(D.length!==kB.length||D[0]!==e.COLOR_ATTACHMENT0){for(let gB=0,yB=kB.length;gB<yB;gB++)D[gB]=e.COLOR_ATTACHMENT0+gB;D.length=kB.length,RB=!0}}else D[0]!==e.BACK&&(D[0]=e.BACK,RB=!0);RB&&e.drawBuffers(D)}function JB(X){return x!==X?(e.useProgram(X),x=X,!0):!1}let XB={[LU]:e.FUNC_ADD,[m0]:e.FUNC_SUBTRACT,[u0]:e.FUNC_REVERSE_SUBTRACT};XB[k0]=e.MIN,XB[x0]=e.MAX;let BB={[Z0]:e.ZERO,[Pa]:e.ONE,[I0]:e.SRC_COLOR,[$o]:e.SRC_ALPHA,[f0]:e.SRC_ALPHA_SATURATE,[M0]:e.DST_COLOR,[R0]:e.DST_ALPHA,[$0]:e.ONE_MINUS_SRC_COLOR,[Dn]:e.ONE_MINUS_SRC_ALPHA,[q0]:e.ONE_MINUS_DST_COLOR,[g0]:e.ONE_MINUS_DST_ALPHA,[C0]:e.CONSTANT_COLOR,[S0]:e.ONE_MINUS_CONSTANT_COLOR,[b0]:e.CONSTANT_ALPHA,[K0]:e.ONE_MINUS_CONSTANT_ALPHA};function cB(X,eB,D,RB,kB,gB,yB,ot,uB,VB){if(X===VU){h===!0&&(lB(e.BLEND),h=!1);return}if(h===!1&&(rB(e.BLEND),h=!0),X!==La){if(X!==m||VB!==g){if((u!==LU||M!==LU)&&(e.blendEquation(e.FUNC_ADD),u=LU,M=LU),VB)switch(X){case Ws:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case xo:e.blendFunc(e.ONE,e.ONE);break;case Zo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Io:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:it("WebGLState: Invalid blending: ",X);break}else switch(X){case Ws:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case xo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Zo:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Io:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",X);break}Z=null,I=null,R=null,k=null,$.set(0,0,0),q=0,m=X,g=VB}return}kB=kB||eB,gB=gB||D,yB=yB||RB,(eB!==u||kB!==M)&&(e.blendEquationSeparate(XB[eB],XB[kB]),u=eB,M=kB),(D!==Z||RB!==I||gB!==R||yB!==k)&&(e.blendFuncSeparate(BB[D],BB[RB],BB[gB],BB[yB]),Z=D,I=RB,R=gB,k=yB),(ot.equals($)===!1||uB!==q)&&(e.blendColor(ot.r,ot.g,ot.b,uB),$.copy(ot),q=uB),m=X,g=!1}function AB(X,eB){X.side===ht?lB(e.CULL_FACE):rB(e.CULL_FACE);let D=X.side===Lt;eB&&(D=!D),GB(D),X.blending===Ws&&X.transparent===!1?cB(VU):cB(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),n.setFunc(X.depthFunc),n.setTest(X.depthTest),n.setMask(X.depthWrite),s.setMask(X.colorWrite);let RB=X.stencilWrite;r.setTest(RB),RB&&(r.setMask(X.stencilWriteMask),r.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),r.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),HB(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?rB(e.SAMPLE_ALPHA_TO_COVERAGE):lB(e.SAMPLE_ALPHA_TO_COVERAGE)}function GB(X){f!==X&&(X?e.frontFace(e.CW):e.frontFace(e.CCW),f=X)}function SB(X){X!==h0?(rB(e.CULL_FACE),X!==K&&(X===ko?e.cullFace(e.BACK):X===p0?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):lB(e.CULL_FACE),K=X}function et(X){X!==N&&(j&&e.lineWidth(X),N=X)}function HB(X,eB,D){X?(rB(e.POLYGON_OFFSET_FILL),(b!==eB||O!==D)&&(b=eB,O=D,n.getReversed()&&(eB=-eB,D=-D),e.polygonOffset(eB,D))):lB(e.POLYGON_OFFSET_FILL)}function ct(X){X?rB(e.SCISSOR_TEST):lB(e.SCISSOR_TEST)}function mt(X){X===void 0&&(X=e.TEXTURE0+G-1),y!==X&&(e.activeTexture(X),y=X)}function Zt(X,eB,D){D===void 0&&(y===null?D=e.TEXTURE0+G-1:D=y);let RB=H[D];RB===void 0&&(RB={type:void 0,texture:void 0},H[D]=RB),(RB.type!==X||RB.texture!==eB)&&(y!==D&&(e.activeTexture(D),y=D),e.bindTexture(X,eB||dB[X]),RB.type=X,RB.texture=eB)}function E(){let X=H[y];X!==void 0&&X.type!==void 0&&(e.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function vt(){try{e.compressedTexImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function at(){try{e.compressedTexImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function Ct(){try{e.texSubImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function qB(){try{e.texSubImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function Ft(){try{e.compressedTexSubImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function PB(){try{e.compressedTexSubImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function wB(){try{e.texStorage2D(...arguments)}catch(X){it("WebGLState:",X)}}function J(){try{e.texStorage3D(...arguments)}catch(X){it("WebGLState:",X)}}function C(){try{e.texImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function Q(){try{e.texImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function hB(X){return o[X]!==void 0?o[X]:e.getParameter(X)}function aB(X,eB){o[X]!==eB&&(e.pixelStorei(X,eB),o[X]=eB)}function $B(X){T.equals(X)===!1&&(e.scissor(X.x,X.y,X.z,X.w),T.copy(X))}function fB(X){V.equals(X)===!1&&(e.viewport(X.x,X.y,X.z,X.w),V.copy(X))}function tB(X,eB){let D=a.get(eB);D===void 0&&(D=new WeakMap,a.set(eB,D));let RB=D.get(X);RB===void 0&&(RB=e.getUniformBlockIndex(eB,X.name),e.uniformBlockBinding(eB,RB,RB),D.set(X,RB))}function UB(X,eB,D){let kB=a.get(eB).get(X);A[kB]!==D&&(e.bindBufferBase(e.UNIFORM_BUFFER,kB,D),A[kB]=D)}function xB(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),n.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},o={},y=null,H={},c={},A={},p=new WeakMap,l=[],x=null,h=!1,m=null,u=null,Z=null,I=null,M=null,R=null,k=null,$=new LB(0,0,0),q=0,g=!1,f=null,K=null,N=null,b=null,O=null,T.set(0,0,e.canvas.width,e.canvas.height),V.set(0,0,e.canvas.width,e.canvas.height),s.reset(),n.reset(),r.reset()}return{buffers:{color:s,depth:n,stencil:r},enable:rB,disable:lB,bindFramebuffer:EB,drawBuffers:oB,useProgram:JB,setBlending:cB,setMaterial:AB,setFlipSided:GB,setCullFace:SB,setLineWidth:et,setPolygonOffset:HB,setScissorTest:ct,activeTexture:mt,bindTexture:Zt,unbindTexture:E,compressedTexImage2D:vt,compressedTexImage3D:at,texImage2D:C,texImage3D:Q,pixelStorei:aB,getParameter:hB,updateUBOMapping:tB,uniformBlockBinding:UB,texStorage2D:wB,texStorage3D:J,texSubImage2D:Ct,texSubImage3D:qB,compressedTexSubImage2D:Ft,compressedTexSubImage3D:PB,scissor:$B,viewport:fB,reset:xB}}function $1(e,B,t,i,U,s,n){let r=B.has("WEBGL_multisampled_render_to_texture")?B.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new pB,d=new WeakMap,o=new Set,c,p=new WeakMap,l=new Set,x=new FinalizationRegistry(J=>l.delete(J)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(J,C){return h?new OffscreenCanvas(J,C):Ss("canvas")}function u(J,C,Q){let hB=1,aB=wB(J);if((aB.width>Q||aB.height>Q)&&(hB=Q/Math.max(aB.width,aB.height)),hB<1)if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap||typeof VideoFrame<"u"&&J instanceof VideoFrame){let $B=Math.floor(hB*aB.width),fB=Math.floor(hB*aB.height);c===void 0&&(c=m($B,fB));let tB=C?m($B,fB):c;return tB.width=$B,tB.height=fB,tB.getContext("2d").drawImage(J,0,0,$B,fB),YB("WebGLRenderer: Texture has been resized from ("+aB.width+"x"+aB.height+") to ("+$B+"x"+fB+")."),tB}else return"data"in J&&YB("WebGLRenderer: Image in DataTexture is too big ("+aB.width+"x"+aB.height+")."),J;return J}function Z(J){return J.generateMipmaps}function I(J){e.generateMipmap(J)}function M(J){return J.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:J.isWebGL3DRenderTarget?e.TEXTURE_3D:J.isWebGLArrayRenderTarget||J.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function R(J,C,Q,hB,aB,$B=!1){if(J!==null){if(e[J]!==void 0)return e[J];YB("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+J+"'")}let fB;hB&&(fB=B.get("EXT_texture_norm16"),fB||YB("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tB=C;if(C===e.RED&&(Q===e.FLOAT&&(tB=e.R32F),Q===e.HALF_FLOAT&&(tB=e.R16F),Q===e.UNSIGNED_BYTE&&(tB=e.R8),Q===e.UNSIGNED_SHORT&&fB&&(tB=fB.R16_EXT),Q===e.SHORT&&fB&&(tB=fB.R16_SNORM_EXT)),C===e.RED_INTEGER&&(Q===e.UNSIGNED_BYTE&&(tB=e.R8UI),Q===e.UNSIGNED_SHORT&&(tB=e.R16UI),Q===e.UNSIGNED_INT&&(tB=e.R32UI),Q===e.BYTE&&(tB=e.R8I),Q===e.SHORT&&(tB=e.R16I),Q===e.INT&&(tB=e.R32I)),C===e.RG&&(Q===e.FLOAT&&(tB=e.RG32F),Q===e.HALF_FLOAT&&(tB=e.RG16F),Q===e.UNSIGNED_BYTE&&(tB=e.RG8),Q===e.UNSIGNED_SHORT&&fB&&(tB=fB.RG16_EXT),Q===e.SHORT&&fB&&(tB=fB.RG16_SNORM_EXT)),C===e.RG_INTEGER&&(Q===e.UNSIGNED_BYTE&&(tB=e.RG8UI),Q===e.UNSIGNED_SHORT&&(tB=e.RG16UI),Q===e.UNSIGNED_INT&&(tB=e.RG32UI),Q===e.BYTE&&(tB=e.RG8I),Q===e.SHORT&&(tB=e.RG16I),Q===e.INT&&(tB=e.RG32I)),C===e.RGB_INTEGER&&(Q===e.UNSIGNED_BYTE&&(tB=e.RGB8UI),Q===e.UNSIGNED_SHORT&&(tB=e.RGB16UI),Q===e.UNSIGNED_INT&&(tB=e.RGB32UI),Q===e.BYTE&&(tB=e.RGB8I),Q===e.SHORT&&(tB=e.RGB16I),Q===e.INT&&(tB=e.RGB32I)),C===e.RGBA_INTEGER&&(Q===e.UNSIGNED_BYTE&&(tB=e.RGBA8UI),Q===e.UNSIGNED_SHORT&&(tB=e.RGBA16UI),Q===e.UNSIGNED_INT&&(tB=e.RGBA32UI),Q===e.BYTE&&(tB=e.RGBA8I),Q===e.SHORT&&(tB=e.RGBA16I),Q===e.INT&&(tB=e.RGBA32I)),C===e.RGB&&(Q===e.UNSIGNED_SHORT&&fB&&(tB=fB.RGB16_EXT),Q===e.SHORT&&fB&&(tB=fB.RGB16_SNORM_EXT),Q===e.UNSIGNED_INT_5_9_9_9_REV&&(tB=e.RGB9_E5),Q===e.UNSIGNED_INT_10F_11F_11F_REV&&(tB=e.R11F_G11F_B10F)),C===e.RGBA){let UB=$B?Rn:Rt.getTransfer(aB);Q===e.FLOAT&&(tB=e.RGBA32F),Q===e.HALF_FLOAT&&(tB=e.RGBA16F),Q===e.UNSIGNED_BYTE&&(tB=UB===Nt?e.SRGB8_ALPHA8:e.RGBA8),Q===e.UNSIGNED_SHORT&&fB&&(tB=fB.RGBA16_EXT),Q===e.SHORT&&fB&&(tB=fB.RGBA16_SNORM_EXT),Q===e.UNSIGNED_SHORT_4_4_4_4&&(tB=e.RGBA4),Q===e.UNSIGNED_SHORT_5_5_5_1&&(tB=e.RGB5_A1)}return(tB===e.R16F||tB===e.R32F||tB===e.RG16F||tB===e.RG32F||tB===e.RGBA16F||tB===e.RGBA32F)&&B.get("EXT_color_buffer_float"),tB}function k(J,C){let Q;return J?C===null||C===wi||C===wU?Q=e.DEPTH24_STENCIL8:C===Qi?Q=e.DEPTH32F_STENCIL8:C===Hs&&(Q=e.DEPTH24_STENCIL8,YB("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===wi||C===wU?Q=e.DEPTH_COMPONENT24:C===Qi?Q=e.DEPTH_COMPONENT32F:C===Hs&&(Q=e.DEPTH_COMPONENT16),Q}function $(J,C){return Z(J)===!0||J.isFramebufferTexture&&J.minFilter!==Ai&&J.minFilter!==li?Math.log2(Math.max(C.width,C.height))+1:J.mipmaps.length>0?J.mipmaps.length:J.isCompressedTexture&&Array.isArray(J.image)?C.mipmaps.length:1}function q(J){let C=new WeakRef(J);i.get(J).__ref=C,l.add(C),x.register(J,C,C)}function g(J){let C=i.get(J).__ref;C!==void 0&&(l.delete(C),x.unregister(C))}function f(J){N(J.target)}function K(J){b(J.target)}function N(J){J.removeEventListener("dispose",f),g(J),G(J),J.isVideoTexture&&d.delete(J),J.isHTMLTexture&&o.delete(J)}function b(J){J.removeEventListener("dispose",K),g(J),v(J)}function O(){for(let J of l){let C=J.deref();C!==void 0&&(C.isRenderTarget===!0?b(C):N(C))}l.clear(),o.clear()}function G(J){let C=i.get(J);if(C.__webglInit===void 0)return;let Q=J.source,hB=p.get(Q);if(hB){let aB=hB[C.__cacheKey];aB.usedTimes--,aB.usedTimes===0&&j(J),Object.keys(hB).length===0&&p.delete(Q)}i.remove(J)}function j(J){let C=i.get(J);e.deleteTexture(C.__webglTexture);let Q=J.source,hB=p.get(Q);delete hB[C.__cacheKey],n.memory.textures--}function v(J){let C=i.get(J);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Q=J.depthTexture;if(Q&&Q.renderTarget===J&&N(Q),J.isWebGLCubeRenderTarget)for(let aB=0;aB<6;aB++){if(Array.isArray(C.__webglFramebuffer[aB]))for(let $B=0;$B<C.__webglFramebuffer[aB].length;$B++)e.deleteFramebuffer(C.__webglFramebuffer[aB][$B]);else e.deleteFramebuffer(C.__webglFramebuffer[aB]);C.__webglDepthbuffer&&e.deleteRenderbuffer(C.__webglDepthbuffer[aB])}else{if(Array.isArray(C.__webglFramebuffer))for(let aB=0;aB<C.__webglFramebuffer.length;aB++)e.deleteFramebuffer(C.__webglFramebuffer[aB]);else e.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&e.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&e.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let aB=0;aB<C.__webglColorRenderbuffer.length;aB++)C.__webglColorRenderbuffer[aB]&&e.deleteRenderbuffer(C.__webglColorRenderbuffer[aB]);C.__webglDepthRenderbuffer&&e.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let hB=J.textures;for(let aB=0,$B=hB.length;aB<$B;aB++){let fB=i.get(hB[aB]);fB.__webglTexture&&(e.deleteTexture(fB.__webglTexture),n.memory.textures--),i.remove(hB[aB])}i.remove(J)}let z=0;function y(){z=0}function H(){return z}function Y(J){z=J}function nB(){let J=z;return J>=U.maxTextures&&YB("WebGLTextures: Trying to use "+(J+1)+" texture units while this GPU supports only "+U.maxTextures),z+=1,J}function T(J){let C=[];return C.push(J.wrapS),C.push(J.wrapT),C.push(J.wrapR||0),C.push(J.magFilter),C.push(J.minFilter),C.push(J.anisotropy),C.push(J.internalFormat),C.push(J.format),C.push(J.type),C.push(J.generateMipmaps),C.push(J.mipmapsAutoUpdate),C.push(J.premultiplyAlpha),C.push(J.flipY),C.push(J.unpackAlignment),C.push(J.colorSpace),C.join()}function V(J,C){let Q=i.get(J);if(J.isVideoTexture&&Ft(J),J.isRenderTargetTexture===!1&&J.isExternalTexture!==!0&&J.version>0&&Q.__version!==J.version){let hB=J.image;if(hB===null)YB("WebGLRenderer: Texture marked for update but no image data found.");else if(hB.complete===!1)YB("WebGLRenderer: Texture marked for update but image is incomplete");else{AB(Q,J,C);return}}else J.isExternalTexture&&(Q.__webglTexture=J.sourceTexture?J.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,Q.__webglTexture,e.TEXTURE0+C)}function iB(J,C){let Q=i.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&Q.__version!==J.version){AB(Q,J,C);return}else J.isExternalTexture&&(Q.__webglTexture=J.sourceTexture?J.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,Q.__webglTexture,e.TEXTURE0+C)}function dB(J,C){let Q=i.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&Q.__version!==J.version){AB(Q,J,C);return}t.bindTexture(e.TEXTURE_3D,Q.__webglTexture,e.TEXTURE0+C)}function rB(J,C){let Q=i.get(J);if(J.version>0&&Q.__version!==J.version){GB(Q,J,C);return}t.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture,e.TEXTURE0+C)}let lB={[fs]:e.REPEAT,[be]:e.CLAMP_TO_EDGE,[xa]:e.MIRRORED_REPEAT},EB={[Ai]:e.NEAREST,[j0]:e.NEAREST_MIPMAP_NEAREST,[Br]:e.NEAREST_MIPMAP_LINEAR,[li]:e.LINEAR,[Ya]:e.LINEAR_MIPMAP_NEAREST,[xe]:e.LINEAR_MIPMAP_LINEAR},oB={[y0]:e.NEVER,[Fo]:e.ALWAYS,[F0]:e.LESS,[Xo]:e.LEQUAL,[O0]:e.EQUAL,[yo]:e.GEQUAL,[W0]:e.GREATER,[v0]:e.NOTEQUAL};function JB(J,C){if(C.type===Qi&&B.has("OES_texture_float_linear")===!1&&(C.magFilter===li||C.magFilter===Ya||C.magFilter===Br||C.magFilter===xe||C.minFilter===li||C.minFilter===Ya||C.minFilter===Br||C.minFilter===xe)&&YB("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(J,e.TEXTURE_WRAP_S,lB[C.wrapS]),e.texParameteri(J,e.TEXTURE_WRAP_T,lB[C.wrapT]),(J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY)&&e.texParameteri(J,e.TEXTURE_WRAP_R,lB[C.wrapR]),e.texParameteri(J,e.TEXTURE_MAG_FILTER,EB[C.magFilter]),e.texParameteri(J,e.TEXTURE_MIN_FILTER,EB[C.minFilter]),C.compareFunction&&(e.texParameteri(J,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(J,e.TEXTURE_COMPARE_FUNC,oB[C.compareFunction])),B.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ai||C.minFilter!==Br&&C.minFilter!==xe||C.type===Qi&&B.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Q=B.get("EXT_texture_filter_anisotropic");e.texParameterf(J,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,U.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function XB(J,C){let Q=!1;J.__webglInit===void 0&&(J.__webglInit=!0,C.addEventListener("dispose",f),q(C));let hB=C.source,aB=p.get(hB);aB===void 0&&(aB={},p.set(hB,aB));let $B=T(C);if($B!==J.__cacheKey){aB[$B]===void 0&&(aB[$B]={texture:e.createTexture(),usedTimes:0},n.memory.textures++,Q=!0),aB[$B].usedTimes++;let fB=aB[J.__cacheKey];fB!==void 0&&(aB[J.__cacheKey].usedTimes--,fB.usedTimes===0&&j(C)),J.__cacheKey=$B,J.__webglTexture=aB[$B].texture}return Q}function BB(J,C,Q){return Math.floor(Math.floor(J/Q)/C)}function cB(J,C,Q,hB){let $B=J.updateRanges;if($B.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,C.width,C.height,Q,hB,C.data);else{$B.sort((X,eB)=>X.start-eB.start);let fB=0;for(let X=1;X<$B.length;X++){let eB=$B[fB],D=$B[X],RB=eB.start+eB.count,kB=BB(D.start,C.width,4),gB=BB(eB.start,C.width,4);D.start<=RB+1&&kB===gB&&BB(D.start+D.count-1,C.width,4)===kB?eB.count=Math.max(eB.count,D.start+D.count-eB.start):(++fB,$B[fB]=D)}$B.length=fB+1;let tB=t.getParameter(e.UNPACK_ROW_LENGTH),UB=t.getParameter(e.UNPACK_SKIP_PIXELS),xB=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,C.width);for(let X=0,eB=$B.length;X<eB;X++){let D=$B[X],RB=Math.floor(D.start/4),kB=Math.ceil(D.count/4),gB=RB%C.width,yB=Math.floor(RB/C.width),ot=kB,uB=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,gB),t.pixelStorei(e.UNPACK_SKIP_ROWS,yB),t.texSubImage2D(e.TEXTURE_2D,0,gB,yB,ot,uB,Q,hB,C.data)}J.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,tB),t.pixelStorei(e.UNPACK_SKIP_PIXELS,UB),t.pixelStorei(e.UNPACK_SKIP_ROWS,xB)}}function AB(J,C,Q){let hB=e.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(hB=e.TEXTURE_2D_ARRAY),C.isData3DTexture&&(hB=e.TEXTURE_3D);let aB=XB(J,C),$B=C.source;t.bindTexture(hB,J.__webglTexture,e.TEXTURE0+Q);let fB=i.get($B);if($B.version!==fB.__version||aB===!0){if(t.activeTexture(e.TEXTURE0+Q),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let uB=Rt.getPrimaries(Rt.workingColorSpace),VB=C.colorSpace===tU?null:Rt.getPrimaries(C.colorSpace),st=C.colorSpace===tU||uB===VB?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(e.UNPACK_ALIGNMENT,C.unpackAlignment);let UB=u(C.image,!1,U.maxTextureSize);UB=PB(C,UB);let xB=s.convert(C.format,C.colorSpace),X=s.convert(C.type),eB=R(C.internalFormat,xB,X,C.normalized,C.colorSpace,C.isVideoTexture);JB(hB,C);let D,RB=C.mipmaps,kB=C.isVideoTexture!==!0,gB=fB.__version===void 0||aB===!0,yB=$B.dataReady,ot=$(C,UB);if(C.isDepthTexture)eB=k(C.format===BU,C.type),gB&&(kB?t.texStorage2D(e.TEXTURE_2D,1,eB,UB.width,UB.height):t.texImage2D(e.TEXTURE_2D,0,eB,UB.width,UB.height,0,xB,X,null));else if(C.isDataTexture)if(RB.length>0){kB&&gB&&t.texStorage2D(e.TEXTURE_2D,ot,eB,RB[0].width,RB[0].height);for(let uB=0,VB=RB.length;uB<VB;uB++)D=RB[uB],kB?yB&&t.texSubImage2D(e.TEXTURE_2D,uB,0,0,D.width,D.height,xB,X,D.data):t.texImage2D(e.TEXTURE_2D,uB,eB,D.width,D.height,0,xB,X,D.data);C.generateMipmaps=!1}else kB?(gB&&t.texStorage2D(e.TEXTURE_2D,ot,eB,UB.width,UB.height),yB&&cB(C,UB,xB,X)):t.texImage2D(e.TEXTURE_2D,0,eB,UB.width,UB.height,0,xB,X,UB.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){kB&&gB&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ot,eB,RB[0].width,RB[0].height,UB.depth);for(let uB=0,VB=RB.length;uB<VB;uB++)if(D=RB[uB],C.format!==ne)if(xB!==null)if(kB){if(yB)if(C.layerUpdates.size>0){let st=Po(D.width,D.height,C.format,C.type);for(let KB of C.layerUpdates){let Mt=D.data.subarray(KB*st/D.data.BYTES_PER_ELEMENT,(KB+1)*st/D.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,uB,0,0,KB,D.width,D.height,1,xB,Mt)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,uB,0,0,0,D.width,D.height,UB.depth,xB,D.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,uB,eB,D.width,D.height,UB.depth,0,D.data,0,0);else YB("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kB?yB&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,uB,0,0,0,D.width,D.height,UB.depth,xB,X,D.data):t.texImage3D(e.TEXTURE_2D_ARRAY,uB,eB,D.width,D.height,UB.depth,0,xB,X,D.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{kB&&gB&&t.texStorage2D(e.TEXTURE_2D,ot,eB,RB[0].width,RB[0].height);for(let uB=0,VB=RB.length;uB<VB;uB++)D=RB[uB],C.format!==ne?xB!==null?kB?yB&&t.compressedTexSubImage2D(e.TEXTURE_2D,uB,0,0,D.width,D.height,xB,D.data):t.compressedTexImage2D(e.TEXTURE_2D,uB,eB,D.width,D.height,0,D.data):YB("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kB?yB&&t.texSubImage2D(e.TEXTURE_2D,uB,0,0,D.width,D.height,xB,X,D.data):t.texImage2D(e.TEXTURE_2D,uB,eB,D.width,D.height,0,xB,X,D.data)}else if(C.isDataArrayTexture)if(kB){if(gB&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ot,eB,UB.width,UB.height,UB.depth),yB)if(C.layerUpdates.size>0){let uB=Po(UB.width,UB.height,C.format,C.type);for(let VB of C.layerUpdates){let st=UB.data.subarray(VB*uB/UB.data.BYTES_PER_ELEMENT,(VB+1)*uB/UB.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,VB,UB.width,UB.height,1,xB,X,st)}C.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,UB.width,UB.height,UB.depth,xB,X,UB.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,eB,UB.width,UB.height,UB.depth,0,xB,X,UB.data);else if(C.isData3DTexture)kB?(gB&&t.texStorage3D(e.TEXTURE_3D,ot,eB,UB.width,UB.height,UB.depth),yB&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,UB.width,UB.height,UB.depth,xB,X,UB.data)):t.texImage3D(e.TEXTURE_3D,0,eB,UB.width,UB.height,UB.depth,0,xB,X,UB.data);else if(C.isFramebufferTexture){if(gB)if(kB)t.texStorage2D(e.TEXTURE_2D,ot,eB,UB.width,UB.height);else{let uB=UB.width,VB=UB.height;for(let st=0;st<ot;st++)t.texImage2D(e.TEXTURE_2D,st,eB,uB,VB,0,xB,X,null),uB>>=1,VB>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in e){let uB=e.canvas;if(uB.hasAttribute("layoutsubtree")||uB.setAttribute("layoutsubtree","true"),UB.parentNode!==uB){uB.appendChild(UB),o.add(C),uB.onpaint=VB=>{let st=VB.changedElements;for(let KB of o)st.includes(KB.image)&&(KB.needsUpdate=!0)},uB.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,UB);else{let st=e.RGBA,KB=e.RGBA,Mt=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,st,KB,Mt,UB)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(RB.length>0){if(kB&&gB){let uB=wB(RB[0]);t.texStorage2D(e.TEXTURE_2D,ot,eB,uB.width,uB.height)}for(let uB=0,VB=RB.length;uB<VB;uB++)D=RB[uB],kB?yB&&t.texSubImage2D(e.TEXTURE_2D,uB,0,0,xB,X,D):t.texImage2D(e.TEXTURE_2D,uB,eB,xB,X,D);C.generateMipmaps=!1}else if(kB){if(gB){let uB=wB(UB);t.texStorage2D(e.TEXTURE_2D,ot,eB,uB.width,uB.height)}yB&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,xB,X,UB)}else t.texImage2D(e.TEXTURE_2D,0,eB,xB,X,UB);Z(C)&&C.mipmapsAutoUpdate===!0&&I(hB),fB.__version=$B.version,C.onUpdate&&C.onUpdate(C)}J.__version=C.version}function GB(J,C,Q){if(C.image.length!==6)return;let hB=XB(J,C),aB=C.source;t.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture,e.TEXTURE0+Q);let $B=i.get(aB);if(aB.version!==$B.__version||hB===!0){t.activeTexture(e.TEXTURE0+Q);let fB=Rt.getPrimaries(Rt.workingColorSpace),tB=C.colorSpace===tU?null:Rt.getPrimaries(C.colorSpace),UB=C.colorSpace===tU||fB===tB?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,UB);let xB=C.isCompressedTexture||C.image[0].isCompressedTexture,X=C.image[0]&&C.image[0].isDataTexture,eB=[];for(let KB=0;KB<6;KB++)!xB&&!X?eB[KB]=u(C.image[KB],!0,U.maxCubemapSize):eB[KB]=X?C.image[KB].image:C.image[KB],eB[KB]=PB(C,eB[KB]);let D=eB[0],RB=s.convert(C.format,C.colorSpace),kB=s.convert(C.type),gB=R(C.internalFormat,RB,kB,C.normalized,C.colorSpace),yB=C.isVideoTexture!==!0,ot=$B.__version===void 0||hB===!0,uB=aB.dataReady,VB=$(C,D);JB(e.TEXTURE_CUBE_MAP,C);let st;if(C.isDepthTexture){if(gB=k(C.format===BU,C.type),ot)if(yB)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,gB,D.width,D.height);else for(let KB=0;KB<6;KB++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+KB,0,gB,D.width,D.height,0,RB,kB,null)}else if(xB){yB&&ot&&t.texStorage2D(e.TEXTURE_CUBE_MAP,VB,gB,D.width,D.height);for(let KB=0;KB<6;KB++){st=eB[KB].mipmaps;for(let Mt=0;Mt<st.length;Mt++){let Tt=st[Mt];C.format!==ne?RB!==null?yB?uB&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+KB,Mt,0,0,Tt.width,Tt.height,RB,Tt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+KB,Mt,gB,Tt.width,Tt.height,0,Tt.data):YB("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yB?uB&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+KB,Mt,0,0,Tt.width,Tt.height,RB,kB,Tt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+KB,Mt,gB,Tt.width,Tt.height,0,RB,kB,Tt.data)}}}else{if(st=C.mipmaps,yB&&ot){st.length>0&&VB++;let KB=wB(eB[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,VB,gB,KB.width,KB.height)}for(let KB=0;KB<6;KB++)if(X){yB?uB&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+KB,0,0,0,eB[KB].width,eB[KB].height,RB,kB,eB[KB].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+KB,0,gB,eB[KB].width,eB[KB].height,0,RB,kB,eB[KB].data);for(let Mt=0;Mt<st.length;Mt++){let Di=st[Mt].image[KB].image;yB?uB&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+KB,Mt+1,0,0,Di.width,Di.height,RB,kB,Di.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+KB,Mt+1,gB,Di.width,Di.height,0,RB,kB,Di.data)}}else{yB?uB&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+KB,0,0,0,RB,kB,eB[KB]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+KB,0,gB,RB,kB,eB[KB]);for(let Mt=0;Mt<st.length;Mt++){let Tt=st[Mt];yB?uB&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+KB,Mt+1,0,0,RB,kB,Tt.image[KB]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+KB,Mt+1,gB,RB,kB,Tt.image[KB])}}}Z(C)&&C.mipmapsAutoUpdate===!0&&I(e.TEXTURE_CUBE_MAP),$B.__version=aB.version,C.onUpdate&&C.onUpdate(C)}J.__version=C.version}function SB(J,C,Q,hB,aB,$B){let fB=s.convert(Q.format,Q.colorSpace),tB=s.convert(Q.type),UB=R(Q.internalFormat,fB,tB,Q.normalized,Q.colorSpace),xB=i.get(C),X=i.get(Q);if(X.__renderTarget=C,!xB.__hasExternalTextures){let eB=Math.max(1,C.width>>$B),D=Math.max(1,C.height>>$B);aB===e.TEXTURE_3D||aB===e.TEXTURE_2D_ARRAY?t.texImage3D(aB,$B,UB,eB,D,C.depth,0,fB,tB,null):t.texImage2D(aB,$B,UB,eB,D,0,fB,tB,null)}t.bindFramebuffer(e.FRAMEBUFFER,J),qB(C)?r.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,hB,aB,X.__webglTexture,0,Ct(C)):(aB===e.TEXTURE_2D||aB>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&aB<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,hB,aB,X.__webglTexture,$B),t.bindFramebuffer(e.FRAMEBUFFER,null)}function et(J,C,Q){if(e.bindRenderbuffer(e.RENDERBUFFER,J),C.depthBuffer){let hB=C.depthTexture,aB=hB&&hB.isDepthTexture?hB.type:null,$B=k(C.stencilBuffer,aB),fB=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;qB(C)?r.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ct(C),$B,C.width,C.height):Q?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ct(C),$B,C.width,C.height):e.renderbufferStorage(e.RENDERBUFFER,$B,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,fB,e.RENDERBUFFER,J)}else{let hB=C.textures;for(let aB=0;aB<hB.length;aB++){let $B=hB[aB],fB=s.convert($B.format,$B.colorSpace),tB=s.convert($B.type),UB=R($B.internalFormat,fB,tB,$B.normalized,$B.colorSpace);qB(C)?r.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ct(C),UB,C.width,C.height):Q?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ct(C),UB,C.width,C.height):e.renderbufferStorage(e.RENDERBUFFER,UB,C.width,C.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function HB(J,C,Q){let hB=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,J),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let aB=i.get(C.depthTexture);aB.__renderTarget=C;let $B=hB?C.depthTexture.image[0]:C.depthTexture.image;(!aB.__webglTexture||$B.width!==C.width||$B.height!==C.height)&&($B.width=C.width,$B.height=C.height,C.depthTexture.needsUpdate=!0),hB?rB(C.depthTexture,0):V(C.depthTexture,0);let fB=aB.__webglTexture,tB=Ct(C),UB=hB?e.TEXTURE_CUBE_MAP_POSITIVE_X+Q:e.TEXTURE_2D,xB=C.depthTexture.format===BU?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(C.depthTexture.format===Pe)qB(C)?r.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xB,UB,fB,0,tB):e.framebufferTexture2D(e.FRAMEBUFFER,xB,UB,fB,0);else if(C.depthTexture.format===BU)qB(C)?r.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xB,UB,fB,0,tB):e.framebufferTexture2D(e.FRAMEBUFFER,xB,UB,fB,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(J){let C=i.get(J),Q=J.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==J.depthTexture){let hB=J.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),hB){let aB=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,hB.removeEventListener("dispose",aB)};hB.addEventListener("dispose",aB),C.__depthDisposeCallback=aB}C.__boundDepthTexture=hB}if(J.depthTexture&&!C.__autoAllocateDepthBuffer)if(Q)for(let hB=0;hB<6;hB++)HB(C.__webglFramebuffer[hB],J,hB);else J.texture.mipmaps.length>0?HB(C.__webglFramebuffer[0],J,0):HB(C.__webglFramebuffer,J,0);else if(Q){C.__webglDepthbuffer=[];for(let hB=0;hB<6;hB++)if(t.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer[hB]),C.__webglDepthbuffer[hB]===void 0)C.__webglDepthbuffer[hB]=e.createRenderbuffer(),et(C.__webglDepthbuffer[hB],J,!1);else{let aB=J.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$B=C.__webglDepthbuffer[hB];e.bindRenderbuffer(e.RENDERBUFFER,$B),e.framebufferRenderbuffer(e.FRAMEBUFFER,aB,e.RENDERBUFFER,$B)}}else if(J.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=e.createRenderbuffer(),et(C.__webglDepthbuffer,J,!1);else{let aB=J.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$B=C.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$B),e.framebufferRenderbuffer(e.FRAMEBUFFER,aB,e.RENDERBUFFER,$B)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function mt(J,C,Q){let hB=i.get(J);C!==void 0&&SB(hB.__webglFramebuffer,J,J.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Q!==void 0&&ct(J)}function Zt(J){let C=J.texture,Q=i.get(J),hB=i.get(C);J.addEventListener("dispose",K),q(J);let aB=J.textures,$B=J.isWebGLCubeRenderTarget===!0,fB=aB.length>1;if(fB||(hB.__webglTexture===void 0&&(hB.__webglTexture=e.createTexture()),hB.__version=C.version,n.memory.textures++),$B){Q.__webglFramebuffer=[];for(let tB=0;tB<6;tB++)if(C.mipmaps.length>0){Q.__webglFramebuffer[tB]=[];for(let UB=0;UB<C.mipmaps.length;UB++)Q.__webglFramebuffer[tB][UB]=e.createFramebuffer()}else Q.__webglFramebuffer[tB]=e.createFramebuffer()}else{if(C.mipmaps.length>0){Q.__webglFramebuffer=[];for(let tB=0;tB<C.mipmaps.length;tB++)Q.__webglFramebuffer[tB]=e.createFramebuffer()}else Q.__webglFramebuffer=e.createFramebuffer();if(fB)for(let tB=0,UB=aB.length;tB<UB;tB++){let xB=i.get(aB[tB]);xB.__webglTexture===void 0&&(xB.__webglTexture=e.createTexture(),n.memory.textures++)}if(J.samples>0&&qB(J)===!1){Q.__webglMultisampledFramebuffer=e.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let tB=0;tB<aB.length;tB++){let UB=aB[tB];Q.__webglColorRenderbuffer[tB]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Q.__webglColorRenderbuffer[tB]);let xB=s.convert(UB.format,UB.colorSpace),X=s.convert(UB.type),eB=R(UB.internalFormat,xB,X,UB.normalized,UB.colorSpace,J.isXRRenderTarget===!0),D=Ct(J);e.renderbufferStorageMultisample(e.RENDERBUFFER,D,eB,J.width,J.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+tB,e.RENDERBUFFER,Q.__webglColorRenderbuffer[tB])}e.bindRenderbuffer(e.RENDERBUFFER,null),J.depthBuffer&&(Q.__webglDepthRenderbuffer=e.createRenderbuffer(),et(Q.__webglDepthRenderbuffer,J,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if($B){t.bindTexture(e.TEXTURE_CUBE_MAP,hB.__webglTexture),JB(e.TEXTURE_CUBE_MAP,C);for(let tB=0;tB<6;tB++)if(C.mipmaps.length>0)for(let UB=0;UB<C.mipmaps.length;UB++)SB(Q.__webglFramebuffer[tB][UB],J,C,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+tB,UB);else SB(Q.__webglFramebuffer[tB],J,C,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+tB,0);Z(C)?I(e.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(fB){for(let tB=0,UB=aB.length;tB<UB;tB++){let xB=aB[tB],X=i.get(xB),eB=e.TEXTURE_2D;(J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(eB=J.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(eB,X.__webglTexture),JB(eB,xB),SB(Q.__webglFramebuffer,J,xB,e.COLOR_ATTACHMENT0+tB,eB,0),Z(xB)&&I(eB)}t.unbindTexture()}else{let tB=e.TEXTURE_2D;if((J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(tB=J.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(tB,hB.__webglTexture),JB(tB,C),C.mipmaps.length>0)for(let UB=0;UB<C.mipmaps.length;UB++)SB(Q.__webglFramebuffer[UB],J,C,e.COLOR_ATTACHMENT0,tB,UB);else SB(Q.__webglFramebuffer,J,C,e.COLOR_ATTACHMENT0,tB,0);Z(C)?I(tB):C.mipmaps.length>0&&e.texParameteri(tB,e.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}J.depthBuffer&&ct(J)}function E(J){let C=J.textures;for(let Q=0,hB=C.length;Q<hB;Q++){let aB=C[Q];if(Z(aB)&&aB.mipmapsAutoUpdate===!0){let $B=M(J),fB=i.get(aB).__webglTexture;t.bindTexture($B,fB),I($B),t.unbindTexture()}}}let vt=[];function at(J){if(J.samples>0){if(qB(J)===!1){let C=J.textures,Q=J.width,hB=J.height,aB=e.COLOR_BUFFER_BIT,$B=J.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fB=i.get(J),tB=C.length>1;if(tB)for(let xB=0;xB<C.length;xB++)t.bindFramebuffer(e.FRAMEBUFFER,fB.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xB,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,fB.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xB,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,fB.__webglMultisampledFramebuffer),J.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,fB.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,fB.__webglFramebuffer);for(let xB=0;xB<C.length;xB++){if(J.resolveDepthBuffer&&(J.depthBuffer&&(aB|=e.DEPTH_BUFFER_BIT),J.stencilBuffer&&J.resolveStencilBuffer&&(aB|=e.STENCIL_BUFFER_BIT)),tB){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,fB.__webglColorRenderbuffer[xB]);let X=i.get(C[xB]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,X,0)}e.blitFramebuffer(0,0,Q,hB,0,0,Q,hB,aB,e.NEAREST),A===!0&&(vt.length=0,vt.push(e.COLOR_ATTACHMENT0+xB),J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&vt.push($B),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),tB)for(let xB=0;xB<C.length;xB++){t.bindFramebuffer(e.FRAMEBUFFER,fB.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xB,e.RENDERBUFFER,fB.__webglColorRenderbuffer[xB]);let X=i.get(C[xB]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,fB.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xB,e.TEXTURE_2D,X,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,fB.__webglMultisampledFramebuffer)}else if(J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&A){let C=J.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[C])}}}function Ct(J){return Math.min(U.maxSamples,J.samples)}function qB(J){let C=i.get(J);return J.samples>0&&B.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ft(J){let C=n.render.frame;d.get(J)!==C&&(d.set(J,C),J.update())}function PB(J,C){let Q=J.colorSpace,hB=J.format,aB=J.type;return J.isCompressedTexture===!0||J.isVideoTexture===!0||Q!==yU&&Q!==tU&&(Rt.getTransfer(Q)===Nt?(hB!==ne||aB!==Oi)&&YB("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",Q)),C}function wB(J){return typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement?(a.width=J.naturalWidth||J.width,a.height=J.naturalHeight||J.height):typeof VideoFrame<"u"&&J instanceof VideoFrame?(a.width=J.displayWidth,a.height=J.displayHeight):(a.width=J.width,a.height=J.height),a}this.allocateTextureUnit=nB,this.resetTextureUnits=y,this.getTextureUnits=H,this.setTextureUnits=Y,this.setTexture2D=V,this.setTexture2DArray=iB,this.setTexture3D=dB,this.setTextureCube=rB,this.rebindTextures=mt,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=SB,this.useMultisampledRTT=qB,this.dispose=O}function R1(e,B){function t(i,U=tU){let s,n=Rt.getTransfer(U);if(i===Oi)return e.UNSIGNED_BYTE;if(i===BA)return e.UNSIGNED_SHORT_4_4_4_4;if(i===tA)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Go)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===jo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===No)return e.BYTE;if(i===Jo)return e.SHORT;if(i===Hs)return e.UNSIGNED_SHORT;if(i===Da)return e.INT;if(i===wi)return e.UNSIGNED_INT;if(i===Qi)return e.FLOAT;if(i===Ri)return e.HALF_FLOAT;if(i===zo)return e.ALPHA;if(i===_o)return e.RGB;if(i===ne)return e.RGBA;if(i===Pe)return e.DEPTH_COMPONENT;if(i===BU)return e.DEPTH_STENCIL;if(i===iA)return e.RED;if(i===eA)return e.RED_INTEGER;if(i===fU)return e.RG;if(i===UA)return e.RG_INTEGER;if(i===sA)return e.RGBA_INTEGER;if(i===tr||i===ir||i===er||i===Ur)if(n===Nt)if(s=B.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===tr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===er)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=B.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===tr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ir)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===er)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ur)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nA||i===rA||i===aA||i===AA)if(s=B.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===nA)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rA)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===aA)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===AA)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dA||i===oA||i===cA||i===hA||i===pA||i===sr||i===lA)if(s=B.get("WEBGL_compressed_texture_etc"),s!==null){if(i===dA||i===oA)return n===Nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===cA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===hA)return s.COMPRESSED_R11_EAC;if(i===pA)return s.COMPRESSED_SIGNED_R11_EAC;if(i===sr)return s.COMPRESSED_RG11_EAC;if(i===lA)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mA||i===uA||i===kA||i===xA||i===ZA||i===IA||i===$A||i===RA||i===gA||i===MA||i===qA||i===fA||i===CA||i===SA)if(s=B.get("WEBGL_compressed_texture_astc"),s!==null){if(i===mA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ZA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===IA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$A)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===RA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===MA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===CA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===SA)return n===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bA||i===KA||i===NA)if(s=B.get("EXT_texture_compression_bptc"),s!==null){if(i===bA)return n===Nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===KA)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===NA)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===JA||i===GA||i===nr||i===jA)if(s=B.get("EXT_texture_compression_rgtc"),s!==null){if(i===JA)return s.COMPRESSED_RED_RGTC1_EXT;if(i===GA)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jA)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wU?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}var g1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M1=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(B,t){if(this.texture===null){let i=new Jn(B.texture);(B.depthNear!==t.depthNear||B.depthFar!==t.depthFar)&&(this.depthNear=B.depthNear,this.depthFar=B.depthFar),this.texture=i}}getMesh(B){if(this.texture!==null&&this.mesh===null){let t=B.cameras[0].viewport,i=new St({vertexShader:g1,fragmentShader:M1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new CB(new ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sc=class extends Ke{constructor(B,t){super();let i=this,U=null,s=1,n=null,r="local-floor",A=1,a=null,d=null,o=null,c=null,p=null,l=null,x=typeof XRWebGLBinding<"u",h=new Uc,m={},u=t.getContextAttributes(),Z=null,I=null,M=[],R=[],k=new pB,$=null,q=null,g=new Ni;g.viewport=new ft;let f=new Ni;f.viewport=new ft;let K=[g,f],N=new Ta,b=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let V=M[T];return V===void 0&&(V=new Js,M[T]=V),V.getTargetRaySpace()},this.getControllerGrip=function(T){let V=M[T];return V===void 0&&(V=new Js,M[T]=V),V.getGripSpace()},this.getHand=function(T){let V=M[T];return V===void 0&&(V=new Js,M[T]=V),V.getHandSpace()};function G(T){let V=R.indexOf(T.inputSource);if(V===-1)return;let iB=M[V];iB!==void 0&&(iB.update(T.inputSource,T.frame,a||n),iB.dispatchEvent({type:T.type,data:T.inputSource}))}function j(){U.removeEventListener("select",G),U.removeEventListener("selectstart",G),U.removeEventListener("selectend",G),U.removeEventListener("squeeze",G),U.removeEventListener("squeezestart",G),U.removeEventListener("squeezeend",G),U.removeEventListener("end",j),U.removeEventListener("inputsourceschange",v);for(let T=0;T<M.length;T++){let V=R[T];V!==null&&(R[T]=null,M[T].disconnect(V))}b=null,O=null,h.reset();for(let T in m)delete m[T];if(B.setRenderTarget(Z),p=null,c=null,o=null,U=null,I=null,nB.stop(),i.isPresenting=!1,B.setPixelRatio($),B.setSize(k.width,k.height,!1),q!==null){let T=q.camera;T.fov=q.fov,T.zoom=q.zoom,T.updateProjectionMatrix(),q=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){s=T,i.isPresenting===!0&&YB("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){r=T,i.isPresenting===!0&&YB("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||n},this.setReferenceSpace=function(T){a=T},this.getBaseLayer=function(){return c!==null?c:p},this.getBinding=function(){return o===null&&x&&(o=new XRWebGLBinding(U,t)),o},this.getFrame=function(){return l},this.getSession=function(){return U},this.setSession=async function(T){if(U=T,U!==null){if(Z=B.getRenderTarget(),U.addEventListener("select",G),U.addEventListener("selectstart",G),U.addEventListener("selectend",G),U.addEventListener("squeeze",G),U.addEventListener("squeezestart",G),U.addEventListener("squeezeend",G),U.addEventListener("end",j),U.addEventListener("inputsourceschange",v),u.xrCompatible!==!0&&await t.makeXRCompatible(),$=B.getPixelRatio(),B.getSize(k),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let iB=null,dB=null,rB=null;u.depth&&(rB=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,iB=u.stencil?BU:Pe,dB=u.stencil?wU:wi);let lB={colorFormat:t.RGBA8,depthFormat:rB,scaleFactor:s};o=this.getBinding(),c=o.createProjectionLayer(lB),U.updateRenderState({layers:[c]}),B.setPixelRatio(1),B.setSize(c.textureWidth,c.textureHeight,!1),I=new Yt(c.textureWidth,c.textureHeight,{format:ne,type:Oi,depthTexture:new ue(c.textureWidth,c.textureHeight,dB,void 0,void 0,void 0,void 0,void 0,void 0,iB),stencilBuffer:u.stencil,colorSpace:B.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let iB={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(U,t,iB),U.updateRenderState({baseLayer:p}),B.setPixelRatio(1),B.setSize(p.framebufferWidth,p.framebufferHeight,!1),I=new Yt(p.framebufferWidth,p.framebufferHeight,{format:ne,type:Oi,colorSpace:B.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(A),a=null,n=await U.requestReferenceSpace(r),nB.setContext(U),nB.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(U!==null)return U.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function v(T){for(let V=0;V<T.removed.length;V++){let iB=T.removed[V],dB=R.indexOf(iB);dB>=0&&(R[dB]=null,M[dB].disconnect(iB))}for(let V=0;V<T.added.length;V++){let iB=T.added[V],dB=R.indexOf(iB);if(dB===-1){for(let lB=0;lB<M.length;lB++)if(lB>=R.length){R.push(iB),dB=lB;break}else if(R[lB]===null){R[lB]=iB,dB=lB;break}if(dB===-1)break}let rB=M[dB];rB&&rB.connect(iB)}}function z(T,V){V===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(V.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(U===null)return;let V=T.near,iB=T.far;h.texture!==null&&(h.depthNear>0&&(V=h.depthNear),h.depthFar>0&&(iB=h.depthFar)),N.near=f.near=g.near=V,N.far=f.far=g.far=iB,(b!==N.near||O!==N.far)&&(U.updateRenderState({depthNear:N.near,depthFar:N.far}),b=N.near,O=N.far),N.layers.mask=T.layers.mask|6,g.layers.mask=N.layers.mask&-5,f.layers.mask=N.layers.mask&-3;let dB=T.parent,rB=N.cameras;z(N,dB);for(let lB=0;lB<rB.length;lB++)z(rB[lB],dB);N.projectionMatrix.copy(g.projectionMatrix),N.projectionMatrixInverse.copy(g.projectionMatrixInverse),q===null&&T.isPerspectiveCamera&&(q={camera:T,fov:T.fov,zoom:T.zoom}),y(T,N,dB)};function y(T,V,iB){iB===null?T.matrix.copy(V.matrixWorld):(T.matrix.copy(iB.matrixWorld),T.matrix.invert(),T.matrix.multiply(V.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(V.projectionMatrix),T.projectionMatrixInverse.copy(V.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=Ia*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(c===null&&p===null))return A},this.setFoveation=function(T){A=T,c!==null&&(c.fixedFoveation=T),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=T)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(N)},this.getCameraTexture=function(T){return m[T]};let H=null;function Y(T,V){if(d=V.getViewerPose(a||n),l=V,d!==null){let iB=d.views;p!==null&&(B.setRenderTargetFramebuffer(I,p.framebuffer),B.setRenderTarget(I));let dB=!1;iB.length!==N.cameras.length&&(N.cameras.length=0,dB=!0);for(let oB=0;oB<iB.length;oB++){let JB=iB[oB],XB=null;if(p!==null)XB=p.getViewport(JB);else{let cB=o.getViewSubImage(c,JB);XB=cB.viewport,oB===0&&(B.setRenderTargetTextures(I,cB.colorTexture,cB.depthStencilTexture),B.setRenderTarget(I))}let BB=K[oB];BB===void 0&&(BB=new Ni,BB.layers.enable(oB),BB.viewport=new ft,K[oB]=BB),BB.matrix.fromArray(JB.transform.matrix),BB.matrix.decompose(BB.position,BB.quaternion,BB.scale),BB.projectionMatrix.fromArray(JB.projectionMatrix),BB.projectionMatrixInverse.copy(BB.projectionMatrix).invert(),BB.viewport.set(XB.x,XB.y,XB.width,XB.height),oB===0&&(N.matrix.copy(BB.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),dB===!0&&N.cameras.push(BB)}let rB=U.enabledFeatures;if(rB&&rB.includes("depth-sensing")&&U.depthUsage=="gpu-optimized"&&x){o=i.getBinding();let oB=o.getDepthInformation(iB[0]);oB&&oB.isValid&&oB.texture&&h.init(oB,U.renderState)}if(rB&&rB.includes("camera-access")&&x){B.state.unbindTexture(),o=i.getBinding();for(let oB=0;oB<iB.length;oB++){let JB=iB[oB].camera;if(JB){let XB=m[JB];XB||(XB=new Jn,m[JB]=XB);let BB=o.getCameraImage(JB);XB.sourceTexture=BB}}}}for(let iB=0;iB<M.length;iB++){let dB=R[iB],rB=M[iB];dB!==null&&rB!==void 0&&rB.update(dB,V,a||n)}H&&H(T,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),l=null}let nB=new gp;nB.setAnimationLoop(Y),this.setAnimationLoop=function(T){H=T},this.dispose=function(){}}},q1=new Ut,Gp=new rt;Gp.set(-1,0,0,0,1,0,0,0,1);function f1(e,B){function t(h,m){h.matrixAutoUpdate===!0&&h.updateMatrix(),m.value.copy(h.matrix)}function i(h,m){m.color.getRGB(h.fogColor.value,To(e)),m.isFog?(h.fogNear.value=m.near,h.fogFar.value=m.far):m.isFogExp2&&(h.fogDensity.value=m.density)}function U(h,m,u,Z,I){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(h,m):m.isMeshLambertMaterial?(s(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(h,m),o(h,m)):m.isMeshPhongMaterial?(s(h,m),d(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(h,m),c(h,m),m.isMeshPhysicalMaterial&&p(h,m,I)):m.isMeshMatcapMaterial?(s(h,m),l(h,m)):m.isMeshDepthMaterial?s(h,m):m.isMeshDistanceMaterial?(s(h,m),x(h,m)):m.isMeshNormalMaterial?s(h,m):m.isLineBasicMaterial?(n(h,m),m.isLineDashedMaterial&&r(h,m)):m.isPointsMaterial?A(h,m,u,Z):m.isSpriteMaterial?a(h,m):m.isShadowMaterial?(h.color.value.copy(m.color),h.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(h,m){h.opacity.value=m.opacity,m.color&&h.diffuse.value.copy(m.color),m.emissive&&h.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.bumpMap&&(h.bumpMap.value=m.bumpMap,t(m.bumpMap,h.bumpMapTransform),h.bumpScale.value=m.bumpScale,m.side===Lt&&(h.bumpScale.value*=-1)),m.normalMap&&(h.normalMap.value=m.normalMap,t(m.normalMap,h.normalMapTransform),h.normalScale.value.copy(m.normalScale),m.side===Lt&&h.normalScale.value.negate()),m.displacementMap&&(h.displacementMap.value=m.displacementMap,t(m.displacementMap,h.displacementMapTransform),h.displacementScale.value=m.displacementScale,h.displacementBias.value=m.displacementBias),m.emissiveMap&&(h.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,h.emissiveMapTransform)),m.specularMap&&(h.specularMap.value=m.specularMap,t(m.specularMap,h.specularMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);let u=B.get(m),Z=u.envMap,I=u.envMapRotation;Z&&(h.envMap.value=Z,h.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(I)).transpose(),Z.isCubeTexture&&Z.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Gp),h.reflectivity.value=m.reflectivity,h.ior.value=m.ior,h.refractionRatio.value=m.refractionRatio),m.lightMap&&(h.lightMap.value=m.lightMap,h.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,h.lightMapTransform)),m.aoMap&&(h.aoMap.value=m.aoMap,h.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,h.aoMapTransform))}function n(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform))}function r(h,m){h.dashSize.value=m.dashSize,h.totalSize.value=m.dashSize+m.gapSize,h.scale.value=m.scale}function A(h,m,u,Z){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.size.value=m.size*u,h.scale.value=Z*.5,m.map&&(h.map.value=m.map,t(m.map,h.uvTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function a(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.rotation.value=m.rotation,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function d(h,m){h.specular.value.copy(m.specular),h.shininess.value=Math.max(m.shininess,1e-4)}function o(h,m){m.gradientMap&&(h.gradientMap.value=m.gradientMap)}function c(h,m){h.metalness.value=m.metalness,m.metalnessMap&&(h.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,h.metalnessMapTransform)),h.roughness.value=m.roughness,m.roughnessMap&&(h.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,h.roughnessMapTransform)),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)}function p(h,m,u){h.ior.value=m.ior,m.diffuseRoughness>0&&(h.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),m.sheen>0&&(h.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),h.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(h.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,h.sheenColorMapTransform)),m.sheenRoughnessMap&&(h.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,h.sheenRoughnessMapTransform))),m.clearcoat>0&&(h.clearcoat.value=m.clearcoat,h.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(h.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,h.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(h.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Lt&&h.clearcoatNormalScale.value.negate())),m.dispersion>0&&(h.dispersion.value=m.dispersion),m.retroreflectivity>0&&(h.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(h.iridescence.value=m.iridescence,h.iridescenceIOR.value=m.iridescenceIOR,h.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(h.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,h.iridescenceMapTransform)),m.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),m.transmission>0&&(h.transmission.value=m.transmission,h.transmissionSamplerMap.value=u.texture,h.transmissionSamplerSize.value.set(u.width,u.height),m.transmissionMap&&(h.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,h.transmissionMapTransform)),h.thickness.value=m.thickness,m.thicknessMap&&(h.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=m.attenuationDistance,h.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(h.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(h.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=m.specularIntensity,h.specularColor.value.copy(m.specularColor),m.specularColorMap&&(h.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,h.specularColorMapTransform)),m.specularIntensityMap&&(h.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,h.specularIntensityMapTransform))}function l(h,m){m.matcap&&(h.matcap.value=m.matcap)}function x(h,m){let u=B.get(m).light;h.referencePosition.value.setFromMatrixPosition(u.matrixWorld),h.nearDistance.value=u.shadow.camera.near,h.farDistance.value=u.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:U}}function C1(e,B,t,i){let U={},s={};function n(u,Z){let I=Z.program;i.uniformBlockBinding(u,I,U[u.id])}function r(u,Z){let I=U[u.id];I===void 0&&(l(u),I=A(u),U[u.id]=I,u.addEventListener("dispose",h));let M=Z.program;i.updateUBOMapping(u,M);let R=B.render.frame;s[u.id]!==R&&(a(u),s[u.id]=R)}function A(u){let Z=e.createBuffer(),I=u.__size,M=u.usage;return e.bindBuffer(e.UNIFORM_BUFFER,Z),e.bufferData(e.UNIFORM_BUFFER,I,M),e.bindBuffer(e.UNIFORM_BUFFER,null),Z}function a(u){let Z=U[u.id],I=u.uniforms,M=u.__cache;e.bindBuffer(e.UNIFORM_BUFFER,Z);for(let R=0,k=I.length;R<k;R++){let $=I[R];if(Array.isArray($))for(let q=0,g=$.length;q<g;q++)d($[q],R,q,M);else d($,R,0,M)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(u,Z,I,M){if(c(u,Z,I,M)===!0){let R=u.__offset,k=u.value;if(Array.isArray(k)){let $=0;for(let q=0;q<k.length;q++){let g=k[q],f=x(g,!0);o(g,u.__data,$),$+=f.storage/Float32Array.BYTES_PER_ELEMENT}}else o(k,u.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,R,u.__data)}}function o(u,Z,I){typeof u=="number"||typeof u=="boolean"?Z[I]=u:u.isMatrix3?(Z[I]=u.elements[0],Z[I+1]=u.elements[1],Z[I+2]=u.elements[2],Z[I+3]=0,Z[I+4]=u.elements[3],Z[I+5]=u.elements[4],Z[I+6]=u.elements[5],Z[I+7]=0,Z[I+8]=u.elements[6],Z[I+9]=u.elements[7],Z[I+10]=u.elements[8],Z[I+11]=0):ArrayBuffer.isView(u)?Z.set(u.subarray(0,Z.length-I),I):u.toArray(Z,I)}function c(u,Z,I,M){let R=u.value,k=Z+"_"+I;if(Array.isArray(R)){M[k]===void 0&&(M[k]=[]);let $=M[k],q=!1;for(let g=0;g<R.length;g++)p(R[g],$,g)===!0&&(q=!0);return q}return p(R,M,k)}function p(u,Z,I){if(Z[I]===void 0)return typeof u=="number"||typeof u=="boolean"?Z[I]=u:ArrayBuffer.isView(u)?Z[I]=u.slice():Z[I]=u.clone(),!0;{let M=Z[I];if(typeof u=="number"||typeof u=="boolean"){if(M!==u)return Z[I]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(M.equals(u)===!1)return M.copy(u),!0}}return!1}function l(u){let Z=u.uniforms,I=0,M=16;for(let k=0,$=Z.length;k<$;k++){let q=Array.isArray(Z[k])?Z[k]:[Z[k]];for(let g=0,f=q.length;g<f;g++){let K=q[g],N=Array.isArray(K.value)?K.value:[K.value],b=Array.isArray(Z[k])||Array.isArray(K.value),O=I;for(let j=0,v=N.length;j<v;j++){let z=N[j],y=x(z,b),H=I%M,Y=H%y.boundary,nB=H+Y;I+=Y,nB!==0&&M-nB<y.storage&&(I+=M-nB),j===0&&(O=I),I+=y.storage}let G=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new G((I-O)/Float32Array.BYTES_PER_ELEMENT),K.__offset=O}}let R=I%M;return R>0&&(I+=M-R),u.__size=I,u.__cache={},this}function x(u,Z){let I={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(I.boundary=4,I.storage=4):u.isVector2?(I.boundary=8,I.storage=8):u.isVector3||u.isColor?(I.boundary=16,I.storage=12):u.isVector4?(I.boundary=16,I.storage=16):u.isMatrix3?(I.boundary=16,I.storage=48):u.isMatrix4?(I.boundary=16,I.storage=64):u.isTexture?YB("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(I.boundary=16,I.storage=u.byteLength):YB("WebGLRenderer: Unsupported uniform value type.",u),Z===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function h(u){let Z=u.target;Z.removeEventListener("dispose",h),e.deleteBuffer(U[Z.id]),delete U[Z.id],delete s[Z.id]}function m(){for(let u in U)e.deleteBuffer(U[u]);U={},s={}}return{bind:n,update:r,dispose:m}}var S1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Je=null;function b1(){return Je===null&&(Je=new ZU(S1,16,16,fU,Ri),Je.name="DFG_LUT",Je.minFilter=li,Je.magFilter=li,Je.wrapS=be,Je.wrapT=be,Je.generateMipmaps=!1,Je.needsUpdate=!0),Je}var yA=class{constructor(B={}){let{canvas:t=H0(),context:i=null,depth:U=!0,stencil:s=!1,alpha:n=!1,antialias:r=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:a=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:o=!1,reversedDepthBuffer:c=!1,outputBufferType:p=Oi}=B;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=n;let x=p,h=new Set([sA,UA,eA]),m=new Set([Oi,wi,Hs,wU,BA,tA]),u=new Uint32Array(4),Z=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},M=null,R=null,k=[],$=[],q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=se,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,f=!1,K=null,N=null,b=null,O=null;this._outputColorSpace=Ki;let G=0,j=0,v=null,z=-1,y=null,H=new ft,Y=new ft,nB=null,T=new LB(0),V=0,iB=t.width,dB=t.height,rB=1,lB=null,EB=null,oB=new ft(0,0,iB,dB),JB=new ft(0,0,iB,dB),XB=!1,BB=new IU,cB=new Ma,AB=!1,GB=!1,SB=new Ut,et=new F,HB=new ft,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Zt(){return v===null?rB:1}let E=i;function vt(S,_){return t.getContext(S,_)}let at,Ct,qB,Ft,PB,wB,J,C,Q,hB,aB,$B,fB,tB,UB,xB,X,eB,D,RB,kB,gB,yB;try{let S={alpha:!0,depth:U,stencil:s,antialias:r,premultipliedAlpha:A,preserveDrawingBuffer:a,powerPreference:d,failIfMajorPerformanceCaveat:o};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Va}`),t.addEventListener("webglcontextlost",VB,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",KB,!1),E===null){let _="webgl2";if(E=vt(_,S),E===null)throw vt(_)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(S){throw t.removeEventListener("webglcontextlost",VB,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",KB,!1),it("WebGLRenderer: "+S.message),S}function ot(){at=new OZ(E),at.init(),kB=new R1(E,at),Ct=new bZ(E,at,B,kB),qB=new I1(E,at),Ct.reversedDepthBuffer&&c&&qB.buffers.depth.setReversed(!0),N=E.createFramebuffer(),b=E.createFramebuffer(),O=E.createFramebuffer(),Ft=new HZ(E),PB=new r1,wB=new $1(E,at,qB,PB,Ct,kB,Ft),J=new FZ(g),C=new Tk(E),gB=new CZ(E,C),Q=new WZ(E,C,Ft,gB),hB=new TZ(E,Q,C,gB,Ft),eB=new EZ(E,Ct,wB),UB=new KZ(PB),aB=new n1(g,J,at,Ct,gB,UB),$B=new f1(g,PB),fB=new A1,tB=new l1(at),X=new fZ(g,J,qB,hB,l,A),xB=new Z1(g,hB,Ct),yB=new C1(E,Ft,Ct,qB),D=new SZ(E,at,Ft),RB=new vZ(E,at,Ft),Ft.programs=aB.programs,g.capabilities=Ct,g.extensions=at,g.properties=PB,g.renderLists=fB,g.shadowMap=xB,g.state=qB,g.info=Ft}x!==Oi&&(q=new LZ(x,t.width,t.height,r,U,s));let uB=new sc(g,E);this.xr=uB,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let S=at.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=at.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return rB},this.setPixelRatio=function(S){S!==void 0&&(rB=S,this.setSize(iB,dB,!1))},this.getSize=function(S){return S.set(iB,dB)},this.setSize=function(S,_,w=!0){if(uB.isPresenting){YB("WebGLRenderer: Can't change size while VR device is presenting.");return}iB=S,dB=_,t.width=Math.floor(S*rB),t.height=Math.floor(_*rB),w===!0&&(t.style.width=S+"px",t.style.height=_+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,S,_)},this.getDrawingBufferSize=function(S){return S.set(iB*rB,dB*rB).floor()},this.setDrawingBufferSize=function(S,_,w){iB=S,dB=_,rB=w,t.width=Math.floor(S*w),t.height=Math.floor(_*w),this.setViewport(0,0,S,_)},this.setEffects=function(S){if(x===Oi){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let _=0;_<S.length;_++)if(S[_].isOutputPass===!0){YB("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(H)},this.getViewport=function(S){return S.copy(oB)},this.setViewport=function(S,_,w,L){S.isVector4?oB.set(S.x,S.y,S.z,S.w):oB.set(S,_,w,L),qB.viewport(H.copy(oB).multiplyScalar(Zt()).round())},this.getScissor=function(S){return S.copy(JB)},this.setScissor=function(S,_,w,L){S.isVector4?JB.set(S.x,S.y,S.z,S.w):JB.set(S,_,w,L),qB.scissor(Y.copy(JB).multiplyScalar(Zt()).round())},this.getScissorTest=function(){return XB},this.setScissorTest=function(S){qB.setScissorTest(XB=S)},this.setOpaqueSort=function(S){lB=S},this.setTransparentSort=function(S){EB=S},this.getClearColor=function(S){return S.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(S=!0,_=!0,w=!0){let L=0;if(S){let P=!1;if(v!==null){let IB=v.texture.format;P=h.has(IB)}if(P){let IB=v.texture.type,OB=m.has(IB),bB=X.getClearColor(),zB=X.getClearAlpha(),TB=bB.r,At=bB.g,It=bB.b;OB?(u[0]=TB,u[1]=At,u[2]=It,u[3]=zB,E.clearBufferuiv(E.COLOR,0,u)):(Z[0]=TB,Z[1]=At,Z[2]=It,Z[3]=zB,E.clearBufferiv(E.COLOR,0,Z))}else L|=E.COLOR_BUFFER_BIT}_&&(L|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),w&&(L|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&E.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),K=S},this.dispose=function(){t.removeEventListener("webglcontextlost",VB,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",KB,!1),X.dispose(),fB.dispose(),tB.dispose(),wB.dispose(),PB.dispose(),J.dispose(),hB.dispose(),Q.dispose(),gB.dispose(),yB.dispose(),aB.dispose(),uB.dispose(),uB.removeEventListener("sessionstart",Rr),uB.removeEventListener("sessionend",nn),ye.stop()};function VB(S){S.preventDefault(),vo("WebGLRenderer: Context Lost."),f=!0}function st(){vo("WebGLRenderer: Context Restored."),f=!1;let S=Ft.autoReset,_=xB.enabled,w=xB.autoUpdate,L=xB.needsUpdate,P=xB.type;ot(),Ft.autoReset=S,xB.enabled=_,xB.autoUpdate=w,xB.needsUpdate=L,xB.type=P}function KB(S){it("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Mt(S){let _=S.target;_.removeEventListener("dispose",Mt),Tt(_)}function Tt(S){Di(S),PB.remove(S)}function Di(S){let _=PB.get(S).programs;_!==void 0&&(_.forEach(function(w){aB.releaseProgram(w)}),S.isShaderMaterial&&aB.releaseShaderCache(S))}this.renderBufferDirect=function(S,_,w,L,P,IB){_===null&&(_=ct);let OB=P.isMesh&&P.matrixWorld.determinantAffine()<0,bB=DB(S,_,w,L,P);qB.setMaterial(L,OB);let zB=w.index,TB=1;if(L.wireframe===!0){if(zB=Q.getWireframeAttribute(w),zB===void 0)return;TB=2}let At=w.drawRange,It=w.attributes.position,WB=At.start*TB,$t=(At.start+At.count)*TB;IB!==null&&(WB=Math.max(WB,IB.start*TB),$t=Math.min($t,(IB.start+IB.count)*TB)),zB!==null?(WB=Math.max(WB,0),$t=Math.min($t,zB.count)):It!=null&&(WB=Math.max(WB,0),$t=Math.min($t,It.count));let Pt=$t-WB;if(Pt<0||Pt===1/0)return;gB.setup(P,L,bB,w,zB);let yt,_t=D;if(zB!==null&&(yt=C.get(zB),_t=RB,_t.setIndex(yt)),P.isMesh)L.wireframe===!0?(qB.setLineWidth(L.wireframeLinewidth*Zt()),_t.setMode(E.LINES)):_t.setMode(E.TRIANGLES);else if(P.isLine){let xi=L.linewidth;xi===void 0&&(xi=1),qB.setLineWidth(xi*Zt()),P.isLineSegments?_t.setMode(E.LINES):P.isLineLoop?_t.setMode(E.LINE_LOOP):_t.setMode(E.LINE_STRIP)}else P.isPoints?_t.setMode(E.POINTS):P.isSprite&&_t.setMode(E.TRIANGLES);if(P.isBatchedMesh)if(at.get("WEBGL_multi_draw"))_t.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let xi=P._multiDrawStarts,vB=P._multiDrawCounts,Si=P._multiDrawCount,bt=zB?C.get(zB).bytesPerElement:1,NU=PB.get(L).currentProgram.getUniforms();for(let Zi=0;Zi<Si;Zi++)NU.setValue(E,"_gl_DrawID",Zi),_t.render(xi[Zi]/bt,vB[Zi])}else if(P.isInstancedMesh)_t.renderInstances(WB,Pt,P.count);else if(w.isInstancedBufferGeometry){let xi=w._maxInstanceCount!==void 0?w._maxInstanceCount:1/0,vB=Math.min(w.instanceCount,xi);_t.renderInstances(WB,Pt,vB)}else _t.render(WB,Pt)};function KU(S,_,w,L){K!==null&&S.isNodeMaterial&&K.setObject(L,S),AB===!0&&UB.setState(S,w,!1),S.transparent===!0&&S.side===ht&&S.forceSinglePass===!1?(S.side=Lt,S.needsUpdate=!0,AU(S,_,L),S.side=qU,S.needsUpdate=!0,AU(S,_,L),S.side=ht):AU(S,_,L)}this.compile=function(S,_,w=null){w===null&&(w=S),K!==null&&K.renderStart(S,_,w),R=tB.get(w),R.init(_),$.push(R),w.traverseVisible(function(P){P.isLight&&P.layers.test(_.layers)&&(R.pushLight(P),P.castShadow&&R.pushShadow(P))}),S!==w&&S.traverseVisible(function(P){P.isLight&&P.layers.test(_.layers)&&(R.pushLight(P),P.castShadow&&R.pushShadow(P))}),R.setupLights(),K!==null&&K.updateLights(R.state.lightsArray),GB=this.localClippingEnabled,AB=UB.init(this.clippingPlanes,GB),AB===!0&&UB.setGlobalState(this.clippingPlanes,_),K!==null&&xB.render(R.state.shadowsArray,w,_);let L=new Set;return S.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let IB=P.material;if(IB)if(Array.isArray(IB))for(let OB=0;OB<IB.length;OB++){let bB=IB[OB];KU(bB,w,_,P),L.add(bB)}else KU(IB,w,_,P),L.add(IB)}),R=$.pop(),K!==null&&K.renderEnd(),L},this.compileAsync=function(S,_,w=null){let L=this.compile(S,_,w);return new Promise(P=>{function IB(){if(L.forEach(function(OB){let zB=PB.get(OB).currentProgram;(zB===void 0||zB.isReady())&&L.delete(OB)}),L.size===0){P(S);return}setTimeout(IB,10)}at.get("KHR_parallel_shader_compile")!==null?IB():setTimeout(IB,10)})};let es=null;function rU(S){es&&es(S)}function Rr(){ye.stop()}function nn(){ye.start()}let ye=new gp;ye.setAnimationLoop(rU),typeof self<"u"&&ye.setContext(self),this.setAnimationLoop=function(S){es=S,uB.setAnimationLoop(S),S===null?ye.stop():ye.start()},uB.addEventListener("sessionstart",Rr),uB.addEventListener("sessionend",nn),this.render=function(S,_){if(_!==void 0&&_.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;K!==null&&K.renderStart(S,_);let w=uB.enabled===!0&&uB.isPresenting===!0,L=q!==null&&(v===null||w)&&q.begin(g,v);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),uB.enabled===!0&&uB.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(uB.cameraAutoUpdate===!0&&uB.updateCamera(_),_=uB.getCamera()),S.isScene===!0&&S.onBeforeRender(g,S,_,v),R=tB.get(S,$.length),R.init(_),R.state.textureUnits=wB.getTextureUnits(),$.push(R),SB.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),_.isArrayCamera?cB.setFromArrayCamera(_):BB.setFromProjectionMatrix(SB,ie,_.reversedDepth),GB=this.localClippingEnabled,AB=UB.init(this.clippingPlanes,GB),M=fB.get(S,k.length),M.init(),k.push(M),this.info.render.frame++,uB.enabled===!0&&uB.isPresenting===!0){let OB=g.xr.getDepthSensingMesh();OB!==null&&aU(OB,_,-1/0,g.sortObjects)}aU(S,_,0,g.sortObjects),M.finish(),K!==null&&K.updateLights(R.state.lightsArray),g.sortObjects===!0&&M.sort(lB,EB),mt=uB.enabled===!1||uB.isPresenting===!1||uB.hasDepthSensing()===!1,mt&&X.addToRenderList(M,S),this.info.autoReset===!0&&this.info.reset(),AB===!0&&UB.beginShadows();let P=R.state.shadowsArray;if(xB.render(P,S,_),AB===!0&&UB.endShadows(),(L&&q.hasRenderPass())===!1){let OB=M.opaque,bB=M.transmissive;if(R.setupLights(),_.isArrayCamera){let zB=_.cameras;if(bB.length>0)for(let TB=0,At=zB.length;TB<At;TB++){let It=zB[TB];Us(OB,bB,S,It)}mt&&X.render(S);for(let TB=0,At=zB.length;TB<At;TB++){let It=zB[TB];rn(M,S,It,It.viewport)}}else bB.length>0&&Us(OB,bB,S,_),mt&&X.render(S),rn(M,S,_)}v!==null&&j===0&&(wB.updateMultisampleRenderTarget(v),wB.updateRenderTargetMipmap(v)),L&&q.end(g),S.isScene===!0&&S.onAfterRender(g,S,_),gB.resetDefaultState(),z=-1,y=null,$.pop(),$.length>0?(R=$[$.length-1],wB.setTextureUnits(R.state.textureUnits),AB===!0&&UB.setGlobalState(g.clippingPlanes,R.state.camera)):R=null,k.pop(),k.length>0?M=k[k.length-1]:M=null,K!==null&&K.renderEnd()};function aU(S,_,w,L){if(S.visible===!1)return;if(S.layers.test(_.layers)){if(S.isGroup)w=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(_);else if(S.isLight)R.pushLight(S),S.castShadow&&R.pushShadow(S);else if(S.isSprite){let OB=_.isArrayCamera?cB:BB;if(!S.frustumCulled||S.intersectsFrustum(OB)){L&&HB.setFromMatrixPosition(S.matrixWorld).applyMatrix4(SB);let bB=hB.update(S),zB=S.material;zB.visible&&M.push(S,bB,zB,w,HB.z,null,_)}}else if(S.isMesh||S.isLine||S.isPoints){let OB=_.isArrayCamera?cB:BB;if(!S.frustumCulled||S.intersectsFrustum(OB)){let bB=hB.update(S),zB=S.material;if(L&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),HB.copy(S.boundingSphere.center)):(bB.boundingSphere===null&&bB.computeBoundingSphere(),HB.copy(bB.boundingSphere.center)),HB.applyMatrix4(S.matrixWorld).applyMatrix4(SB)),Array.isArray(zB)){let TB=bB.groups;for(let At=0,It=TB.length;At<It;At++){let WB=TB[At],$t=zB[WB.materialIndex];$t&&$t.visible&&M.push(S,bB,$t,w,HB.z,WB,_)}}else zB.visible&&M.push(S,bB,zB,w,HB.z,null,_)}}}let IB=S.children;for(let OB=0,bB=IB.length;OB<bB;OB++)aU(IB[OB],_,w,L)}function rn(S,_,w,L){let{opaque:P,transmissive:IB,transparent:OB}=S;R.setupLightsView(w),AB===!0&&UB.setGlobalState(g.clippingPlanes,w),L&&qB.viewport(H.copy(L)),P.length>0&&ae(P,_,w),IB.length>0&&ae(IB,_,w),OB.length>0&&ae(OB,_,w),qB.buffers.depth.setTest(!0),qB.buffers.depth.setMask(!0),qB.buffers.color.setMask(!0),qB.setPolygonOffset(!1)}function Us(S,_,w,L){if((w.isScene===!0?w.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[L.id]===void 0){let WB=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[L.id]=new Yt(1,1,{generateMipmaps:!0,type:WB?Ri:Oi,minFilter:xe,samples:Math.max(4,Ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let IB=R.state.transmissionRenderTarget[L.id],OB=L.viewport||H;IB.setSize(OB.z*g.transmissionResolutionScale,OB.w*g.transmissionResolutionScale);let bB=g.getRenderTarget(),zB=g.getActiveCubeFace(),TB=g.getActiveMipmapLevel();g.setRenderTarget(IB),g.getClearColor(T),V=g.getClearAlpha(),V<1&&g.setClearColor(16777215,.5),g.clear(),mt&&X.render(w);let At=g.toneMapping;g.toneMapping=se;let It=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),R.setupLightsView(L),AB===!0&&UB.setGlobalState(g.clippingPlanes,L),ae(S,w,L),wB.updateMultisampleRenderTarget(IB),wB.updateRenderTargetMipmap(IB),at.has("WEBGL_multisampled_render_to_texture")===!1){let WB=!1;for(let $t=0,Pt=_.length;$t<Pt;$t++){let yt=_[$t],{object:_t,geometry:xi,material:vB,group:Si}=yt;if(vB.side===ht&&_t.layers.test(L.layers)){let bt=vB.side;vB.side=Lt,vB.needsUpdate=!0,gr(_t,w,L,xi,vB,Si),vB.side=bt,vB.needsUpdate=!0,WB=!0}}WB===!0&&(wB.updateMultisampleRenderTarget(IB),wB.updateRenderTargetMipmap(IB))}g.setRenderTarget(bB,zB,TB),g.setClearColor(T,V),It!==void 0&&(L.viewport=It),g.toneMapping=At}function ae(S,_,w){let L=_.isScene===!0?_.overrideMaterial:null;for(let P=0,IB=S.length;P<IB;P++){let OB=S[P],{object:bB,geometry:zB,group:TB}=OB,At=OB.material;At.allowOverride===!0&&L!==null&&(At=L),bB.layers.test(w.layers)&&gr(bB,_,w,zB,At,TB)}}function gr(S,_,w,L,P,IB){K!==null&&P.isNodeMaterial&&K.setObject(S,P),S.onBeforeRender(g,_,w,L,P,IB),S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),P.onBeforeRender(g,_,w,L,S,IB),P.transparent===!0&&P.side===ht&&P.forceSinglePass===!1?(P.side=Lt,P.needsUpdate=!0,g.renderBufferDirect(w,_,L,P,S,IB),P.side=qU,P.needsUpdate=!0,g.renderBufferDirect(w,_,L,P,S,IB),P.side=ht):g.renderBufferDirect(w,_,L,P,S,IB),S.onAfterRender(g,_,w,L,P,IB)}function ss(S){let _=0;for(let w of S)w.texture!==null&&_++;return _}function AU(S,_,w){_.isScene!==!0&&(_=ct);let L=PB.get(S),P=R.state.lights,IB=R.state.shadowsArray,OB=P.state.version,bB=aB.getParameters(S,P.state,IB,_,w,R.state.lightProbeGridArray),zB=aB.getProgramCacheKey(bB),TB=L.programs;L.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?_.environment:null,L.fog=_.fog;let At=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;L.envMap=J.get(S.envMap||L.environment,At),L.envMapRotation=L.environment!==null&&S.envMap===null?_.environmentRotation:S.envMapRotation,TB===void 0&&(S.addEventListener("dispose",Mt),TB=new Map,L.programs=TB,L.programVariants=new Map);let It=TB.get(zB);if(It!==void 0){if(L.currentProgram===It&&L.lightsStateVersion===OB)return MB(S,bB),It}else bB.uniforms=aB.getUniforms(S),K!==null&&S.isNodeMaterial&&K.build(S,w,bB),S.onBeforeCompile(bB,g),It=aB.acquireProgram(bB,zB),TB.set(zB,It),L.uniforms=bB.uniforms;let WB=L.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(WB.clippingPlanes=UB.uniform),MB(S,bB),L.needsLights=NB(S),L.lightsStateVersion=OB,L.needsLights&&(WB.ambientLightColor.value=P.state.ambient,WB.lightProbe.value=P.state.probe,WB.sunLights.value=P.state.sun,WB.sunLightShadows.value=P.state.sunShadow,WB.directionalLights.value=P.state.directional,WB.directionalLightShadows.value=P.state.directionalShadow,WB.spotLights.value=P.state.spot,WB.spotLightShadows.value=P.state.spotShadow,WB.rectAreaLights.value=P.state.rectArea,WB.ltc_1.value=P.state.rectAreaLTC1,WB.ltc_2.value=P.state.rectAreaLTC2,WB.pointLights.value=P.state.point,WB.pointLightShadows.value=P.state.pointShadow,WB.hemisphereLights.value=P.state.hemi,WB.sunShadowMatrix.value=P.state.sunShadowMatrix,WB.sunShadowCascade.value=P.state.sunShadowCascade,WB.directionalShadowMatrix.value=P.state.directionalShadowMatrix,WB.spotLightMatrix.value=P.state.spotLightMatrix,WB.spotLightMap.value=P.state.spotLightMap,WB.pointShadowMatrix.value=P.state.pointShadowMatrix),L.numLightProbeGrids=ss(R.state.lightProbeGridArray),L.currentProgram=It,L.uniformsList=null,It}function W(S,_,w,L,P){let IB=PB.get(S),OB=IB.currentProgram.id+","+L+","+P,bB=IB.programVariants.get(OB);return bB===void 0?(bB=AU(S,_,w),IB.programVariants.set(OB,bB)):(IB.currentProgram=bB,IB.uniformsList=null,IB.outputColorSpace=L,IB.toneMapping=P),bB}function mB(S){if(S.uniformsList===null){let _=S.currentProgram.getUniforms();S.uniformsList=Es.seqWithValue(_.seq,S.uniforms)}return S.uniformsList}function MB(S,_){let w=PB.get(S);w.outputColorSpace=_.outputColorSpace,w.batching=_.batching,w.batchingColor=_.batchingColor,w.instancing=_.instancing,w.instancingColor=_.instancingColor,w.instancingMorph=_.instancingMorph,w.skinning=_.skinning,w.morphTargets=_.morphTargets,w.morphNormals=_.morphNormals,w.morphColors=_.morphColors,w.morphTargetsCount=_.morphTargetsCount,w.numClippingPlanes=_.numClippingPlanes,w.numIntersection=_.numClipIntersection,w.vertexAlphas=_.vertexAlphas,w.vertexTangents=_.vertexTangents,w.toneMapping=_.toneMapping}function DB(S,_,w,L,P){_.isScene!==!0&&(_=ct),wB.resetTextureUnits();let IB=_.fog,OB=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?_.environment:null,bB=v===null?g.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:Rt.workingColorSpace,zB=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,TB=J.get(L.envMap||OB,zB),At=L.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,It=!!w.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),WB=!!w.morphAttributes.position,$t=!!w.morphAttributes.normal,Pt=!!w.morphAttributes.color,yt=se;L.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(yt=g.toneMapping);let _t=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,xi=_t!==void 0?_t.length:0,vB=PB.get(L),Si=R.state.lights;if(AB===!0&&(GB===!0||S!==y)){let Ht=S===y&&L.id===z;UB.setState(L,S,Ht)}let bt=!1,NU=!1;L.version===vB.__version?vB.needsLights&&vB.lightsStateVersion!==Si.state.version||P.isBatchedMesh&&vB.batching===!1||!P.isBatchedMesh&&vB.batching===!0||P.isBatchedMesh&&vB.batchingColor===!0&&P._colorsTexture===null||P.isBatchedMesh&&vB.batchingColor===!1&&P._colorsTexture!==null||P.isInstancedMesh&&vB.instancing===!1||!P.isInstancedMesh&&vB.instancing===!0||P.isSkinnedMesh&&vB.skinning===!1||!P.isSkinnedMesh&&vB.skinning===!0||P.isInstancedMesh&&vB.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&vB.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&vB.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&vB.instancingMorph===!1&&P.morphTexture!==null||vB.envMap!==TB||L.fog===!0&&vB.fog!==IB||vB.numClippingPlanes!==void 0&&(vB.numClippingPlanes!==UB.numPlanes||vB.numIntersection!==UB.numIntersection)||vB.vertexAlphas!==At||vB.vertexTangents!==It||vB.morphTargets!==WB||vB.morphNormals!==$t||vB.morphColors!==Pt||vB.morphTargetsCount!==xi||vB.numLightProbeGrids!==ss(R.state.lightProbeGridArray)?bt=!0:(vB.outputColorSpace!==bB||vB.toneMapping!==yt)&&(NU=!0):(bt=!0,vB.__version=L.version);let Zi=vB.currentProgram;(bt===!0||NU===!0)&&(Zi=NU===!0?W(L,_,P,bB,yt):AU(L,_,P),K&&L.isNodeMaterial&&K.onUpdateProgram(L,Zi,vB));let Mr=!1,dU=!1,JU=!1,qt=Zi.getUniforms(),hi=vB.uniforms;if(qB.useProgram(Zi.program)&&(Mr=!0,dU=!0,JU=!0),L.id!==z&&(z=L.id,dU=!0),Mr||y!==S){qB.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),qt.setValue(E,"projectionMatrix",S.projectionMatrix),qt.setValue(E,"viewMatrix",S.matrixWorldInverse);let si=qt.map.cameraPosition;si!==void 0&&si.setValue(E,et.setFromMatrixPosition(S.matrixWorld)),Ct.logarithmicDepthBuffer&&qt.setValue(E,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&qt.setValue(E,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,dU=!0,JU=!0)}if(vB.needsLights&&(Si.state.sunShadowMap.length>0&&qt.setValue(E,"sunShadowMap",Si.state.sunShadowMap,wB),Si.state.directionalShadowMap.length>0&&qt.setValue(E,"directionalShadowMap",Si.state.directionalShadowMap,wB),Si.state.spotShadowMap.length>0&&qt.setValue(E,"spotShadowMap",Si.state.spotShadowMap,wB),Si.state.pointShadowMap.length>0&&qt.setValue(E,"pointShadowMap",Si.state.pointShadowMap,wB)),P.isSkinnedMesh){qt.setOptional(E,P,"bindMatrix"),qt.setOptional(E,P,"bindMatrixInverse");let Ht=P.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),qt.setValue(E,"boneTexture",Ht.boneTexture,wB))}P.isBatchedMesh&&(qt.setOptional(E,P,"batchingTexture"),qt.setValue(E,"batchingTexture",P._matricesTexture,wB),qt.setOptional(E,P,"batchingIdTexture"),qt.setValue(E,"batchingIdTexture",P._indirectTexture,wB),qt.setOptional(E,P,"batchingColorTexture"),P._colorsTexture!==null&&qt.setValue(E,"batchingColorTexture",P._colorsTexture,wB));let Ae=w.morphAttributes;if((Ae.position!==void 0||Ae.normal!==void 0||Ae.color!==void 0)&&eB.update(P,w,Zi),(dU||vB.receiveShadow!==P.receiveShadow)&&(vB.receiveShadow=P.receiveShadow,qt.setValue(E,"receiveShadow",P.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&_.environment!==null&&(hi.envMapIntensity.value=_.environmentIntensity),hi.dfgLUT!==void 0&&(hi.dfgLUT.value=b1()),dU){if(qt.setValue(E,"toneMappingExposure",g.toneMappingExposure),vB.needsLights&&Jt(hi,JU),IB&&L.fog===!0&&$B.refreshFogUniforms(hi,IB),$B.refreshMaterialUniforms(hi,L,rB,dB,R.state.transmissionRenderTarget[S.id]),vB.needsLights&&vB.numLightProbeGrids>0){let Ht=I,si=0;for(let Fe of R.state.lightProbeGridArray)Fe.texture!==null&&(Ht.textures[si]=Fe.texture,Ht.min[si]=Fe.boundingBox.min,Ht.max[si]=Fe.boundingBox.max,Ht.resolution[si]=Fe.resolution,si++);for(let Fe in Ht)Ht[Fe].length=si;hi.probesSH.value=Ht.textures,hi.probesMin.value=Ht.min,hi.probesMax.value=Ht.max,hi.probesResolution.value=Ht.resolution}Es.upload(E,mB(vB),hi,wB)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(Es.upload(E,mB(vB),hi,wB),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&qt.setValue(E,"center",P.center),qt.setValue(E,"modelViewMatrix",P.modelViewMatrix),qt.setValue(E,"normalMatrix",P.normalMatrix),qt.setValue(E,"modelMatrix",P.matrixWorld),L.uniformsGroups!==void 0){let Ht=L.uniformsGroups;for(let si=0,Fe=Ht.length;si<Fe;si++){let jc=Ht[si];yB.update(jc,Zi),yB.bind(jc,Zi)}}return Zi}function Jt(S,_){S.ambientLightColor.needsUpdate=_,S.lightProbe.needsUpdate=_,S.sunLights.needsUpdate=_,S.sunLightShadows.needsUpdate=_,S.directionalLights.needsUpdate=_,S.directionalLightShadows.needsUpdate=_,S.pointLights.needsUpdate=_,S.pointLightShadows.needsUpdate=_,S.spotLights.needsUpdate=_,S.spotLightShadows.needsUpdate=_,S.rectAreaLights.needsUpdate=_,S.hemisphereLights.needsUpdate=_}function NB(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(S,_,w){let L=PB.get(S);L.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),PB.get(S.texture).__webglTexture=_,PB.get(S.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:w,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,_){let w=PB.get(S);w.__webglFramebuffer=_,w.__useDefaultFramebuffer=_===void 0},this.setRenderTarget=function(S,_=0,w=0){v=S,G=_,j=w;let L=null,P=!1,IB=!1;if(S){let bB=PB.get(S);if(bB.__useDefaultFramebuffer!==void 0){qB.bindFramebuffer(E.FRAMEBUFFER,bB.__webglFramebuffer),H.copy(S.viewport),Y.copy(S.scissor),nB=S.scissorTest,qB.viewport(H),qB.scissor(Y),qB.setScissorTest(nB),z=-1;return}else if(bB.__webglFramebuffer===void 0)wB.setupRenderTarget(S);else if(bB.__hasExternalTextures)wB.rebindTextures(S,PB.get(S.texture).__webglTexture,PB.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let At=S.depthTexture;if(bB.__boundDepthTexture!==At){if(At!==null&&PB.has(At)&&(S.width!==At.image.width||S.height!==At.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");wB.setupDepthRenderbuffer(S)}}let zB=S.texture;(zB.isData3DTexture||zB.isDataArrayTexture||zB.isCompressedArrayTexture)&&(IB=!0);let TB=PB.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(TB[_])?L=TB[_][w]:L=TB[_],P=!0):S.samples>0&&wB.useMultisampledRTT(S)===!1?L=PB.get(S).__webglMultisampledFramebuffer:Array.isArray(TB)?L=TB[w]:L=TB,H.copy(S.viewport),Y.copy(S.scissor),nB=S.scissorTest}else H.copy(oB).multiplyScalar(rB).floor(),Y.copy(JB).multiplyScalar(rB).floor(),nB=XB;if(w!==0&&(L=N),qB.bindFramebuffer(E.FRAMEBUFFER,L)&&qB.drawBuffers(S,L),qB.viewport(H),qB.scissor(Y),qB.setScissorTest(nB),P){let bB=PB.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+_,bB.__webglTexture,w)}else if(IB){let bB=_;for(let zB=0;zB<S.textures.length;zB++){let TB=PB.get(S.textures[zB]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+zB,TB.__webglTexture,w,bB)}}else if(S!==null&&w!==0){let bB=PB.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,bB.__webglTexture,w)}z=-1};function Vt(S){let _=PB.get(S);return(_.__readFormat!==S.format||_.__readType!==S.type)&&(_.__readFormat=S.format,_.__readType=S.type,_.__formatReadable=Ct.textureFormatReadable(S.format),_.__typeReadable=Ct.textureTypeReadable(S.type)),_}this.readRenderTargetPixels=function(S,_,w,L,P,IB,OB,bB=0){if(!(S&&S.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zB=PB.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&OB!==void 0&&(zB=zB[OB],Array.isArray(zB)&&(zB=zB[0])),zB){qB.bindFramebuffer(E.FRAMEBUFFER,zB);try{let TB=S.textures[bB],At=TB.format,It=TB.type;S.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+bB);let WB=Vt(TB);if(WB.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(WB.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=S.width-L&&w>=0&&w<=S.height-P&&E.readPixels(_,w,L,P,kB.convert(At),kB.convert(It),IB)}finally{let TB=v!==null?PB.get(v).__webglFramebuffer:null;qB.bindFramebuffer(E.FRAMEBUFFER,TB)}}},this.readRenderTargetPixelsAsync=async function(S,_,w,L,P,IB,OB,bB=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zB=PB.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&OB!==void 0&&(zB=zB[OB],Array.isArray(zB)&&(zB=zB[0])),zB)if(_>=0&&_<=S.width-L&&w>=0&&w<=S.height-P){qB.bindFramebuffer(E.FRAMEBUFFER,zB);let TB=S.textures[bB],At=TB.format,It=TB.type;S.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+bB);let WB=Vt(TB);if(WB.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(WB.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,$t),E.bufferData(E.PIXEL_PACK_BUFFER,IB.byteLength,E.STREAM_READ),E.readPixels(_,w,L,P,kB.convert(At),kB.convert(It),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null);let Pt=v!==null?PB.get(v).__webglFramebuffer:null;qB.bindFramebuffer(E.FRAMEBUFFER,Pt);let yt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await T0(E,yt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,$t),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,IB),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer($t),E.deleteSync(yt),IB}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,_=null,w=0){let L=Math.pow(2,-w),P=Math.floor(S.image.width*L),IB=Math.floor(S.image.height*L),OB=_!==null?_.x:0,bB=_!==null?_.y:0;wB.setTexture2D(S,0),E.copyTexSubImage2D(E.TEXTURE_2D,w,0,0,OB,bB,P,IB),qB.unbindTexture()},this.copyTextureToTexture=function(S,_,w=null,L=null,P=0,IB=0){let OB,bB,zB,TB,At,It,WB,$t,Pt,yt=S.isCompressedTexture?S.mipmaps[IB]:S.image;if(w!==null)OB=w.max.x-w.min.x,bB=w.max.y-w.min.y,zB=w.isBox3?w.max.z-w.min.z:1,TB=w.min.x,At=w.min.y,It=w.isBox3?w.min.z:0;else{let qt=Math.pow(2,-P);OB=Math.floor(yt.width*qt),bB=Math.floor(yt.height*qt),S.isDataArrayTexture?zB=yt.depth:S.isData3DTexture?zB=Math.floor(yt.depth*qt):zB=1,TB=0,At=0,It=0}L!==null?(WB=L.x,$t=L.y,Pt=L.z):(WB=0,$t=0,Pt=0);let _t=kB.convert(_.format),xi=kB.convert(_.type),vB;_.isData3DTexture?(wB.setTexture3D(_,0),vB=E.TEXTURE_3D):_.isDataArrayTexture||_.isCompressedArrayTexture?(wB.setTexture2DArray(_,0),vB=E.TEXTURE_2D_ARRAY):(wB.setTexture2D(_,0),vB=E.TEXTURE_2D),qB.activeTexture(E.TEXTURE0),qB.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,_.flipY),qB.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),qB.pixelStorei(E.UNPACK_ALIGNMENT,_.unpackAlignment);let Si=qB.getParameter(E.UNPACK_ROW_LENGTH),bt=qB.getParameter(E.UNPACK_IMAGE_HEIGHT),NU=qB.getParameter(E.UNPACK_SKIP_PIXELS),Zi=qB.getParameter(E.UNPACK_SKIP_ROWS),Mr=qB.getParameter(E.UNPACK_SKIP_IMAGES);qB.pixelStorei(E.UNPACK_ROW_LENGTH,yt.width),qB.pixelStorei(E.UNPACK_IMAGE_HEIGHT,yt.height),qB.pixelStorei(E.UNPACK_SKIP_PIXELS,TB),qB.pixelStorei(E.UNPACK_SKIP_ROWS,At),qB.pixelStorei(E.UNPACK_SKIP_IMAGES,It);let dU=S.isDataArrayTexture||S.isData3DTexture,JU=_.isDataArrayTexture||_.isData3DTexture;if(S.isDepthTexture){let qt=PB.get(S),hi=PB.get(_),Ae=PB.get(qt.__renderTarget),Ht=PB.get(hi.__renderTarget);qB.bindFramebuffer(E.READ_FRAMEBUFFER,Ae.__webglFramebuffer),qB.bindFramebuffer(E.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let si=0;si<zB;si++)dU&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,PB.get(S).__webglTexture,P,It+si),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,PB.get(_).__webglTexture,IB,Pt+si)),E.blitFramebuffer(TB,At,TB+OB,At+bB,WB,$t,WB+OB,$t+bB,E.DEPTH_BUFFER_BIT,E.NEAREST);qB.bindFramebuffer(E.READ_FRAMEBUFFER,null),qB.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(P!==0||S.isRenderTargetTexture||PB.has(S)){let qt=PB.get(S),hi=PB.get(_);qB.bindFramebuffer(E.READ_FRAMEBUFFER,b),qB.bindFramebuffer(E.DRAW_FRAMEBUFFER,O);for(let Ae=0;Ae<zB;Ae++)dU?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,qt.__webglTexture,P,It+Ae):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,qt.__webglTexture,P),JU?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,hi.__webglTexture,IB,Pt+Ae):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,hi.__webglTexture,IB),P!==0?E.blitFramebuffer(TB,At,TB+OB,At+bB,WB,$t,WB+OB,$t+bB,E.COLOR_BUFFER_BIT,E.NEAREST):JU?E.copyTexSubImage3D(vB,IB,WB,$t,Pt+Ae,TB,At,OB,bB):E.copyTexSubImage2D(vB,IB,WB,$t,TB,At,OB,bB);qB.bindFramebuffer(E.READ_FRAMEBUFFER,null),qB.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else JU?S.isDataTexture||S.isData3DTexture?E.texSubImage3D(vB,IB,WB,$t,Pt,OB,bB,zB,_t,xi,yt.data):_.isCompressedArrayTexture?E.compressedTexSubImage3D(vB,IB,WB,$t,Pt,OB,bB,zB,_t,yt.data):E.texSubImage3D(vB,IB,WB,$t,Pt,OB,bB,zB,_t,xi,yt):S.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,IB,WB,$t,OB,bB,_t,xi,yt.data):S.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,IB,WB,$t,yt.width,yt.height,_t,yt.data):E.texSubImage2D(E.TEXTURE_2D,IB,WB,$t,OB,bB,_t,xi,yt);qB.pixelStorei(E.UNPACK_ROW_LENGTH,Si),qB.pixelStorei(E.UNPACK_IMAGE_HEIGHT,bt),qB.pixelStorei(E.UNPACK_SKIP_PIXELS,NU),qB.pixelStorei(E.UNPACK_SKIP_ROWS,Zi),qB.pixelStorei(E.UNPACK_SKIP_IMAGES,Mr),IB===0&&_.generateMipmaps===!0&&_.mipmapsAutoUpdate===!0&&E.generateMipmap(vB),qB.unbindTexture()},this.initRenderTarget=function(S){PB.get(S).__webglFramebuffer===void 0&&wB.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?wB.setTextureCube(S,0):S.isData3DTexture?wB.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?wB.setTexture2DArray(S,0):wB.setTexture2D(S,0),qB.unbindTexture()},this.resetState=function(){G=0,j=0,v=null,qB.reset(),gB.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ie}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(B){this._outputColorSpace=B;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(B),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var pt={uT:{value:0},uSuong:{value:new LB},uSuongN:{value:new LB},uMat:{value:.01},uNangTroi:{value:new F(-.5,.1,-1).normalize()},uCam:{value:new F},uNguoi:{value:new F},uDau:{value:Array.from({length:6},()=>new ft(0,0,0,0))},uGio:{value:.4},uRim:{value:new LB},uTuyet:{value:0},uRung:{value:0}},zi=`
uniform vec3 uSuong,uSuongN,uNangTroi,uCam; uniform float uMat;
vec3 suong(vec3 c, vec3 w){ vec3 v=w-uCam; float d=length(v); v/=d; float x=max(d-15.,0.); float f=1.-exp(-pow(x*uMat,1.25)); f=max(f, smoothstep(-2.3,-5.4,w.z)*.46*smoothstep(200.,30.,d)); f=max(f, smoothstep(9.,26.,uCam.y-w.y)*.85*smoothstep(140.,40.,d));
 float s=pow(max(dot(v,uNangTroi),0.),5.); return mix(c, mix(uSuong,uSuongN,s*.85), clamp(f,0.,1.)); }`;function Bt(e,B={}){return e.onBeforeCompile=t=>{Object.assign(t.uniforms,pt,B.u||{}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTG; uniform float uT,uGio; ${B.vDau||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${B.vThan||""}`).replace("#include <project_vertex>",`vec4 tgw=vec4(transformed,1.);
#ifdef USE_INSTANCING
 tgw=instanceMatrix*tgw;
#endif
 tgw=modelMatrix*tgw; ${B.vTG||""} vTG=tgw.xyz; vec4 mvPosition=viewMatrix*tgw; gl_Position=projectionMatrix*mvPosition;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTG; uniform float uT; uniform vec3 uRim; ${zi} ${B.fDau||""}`).replace("#include <map_fragment>",`#include <map_fragment>
${B.fMau||""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${B.fNham||""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${B.fPhap||""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${B.fSang||""}`).replace("#include <opaque_fragment>",`{ vec3 nW=inverseTransformDirection(normal,viewMatrix); float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.); outgoingLight+=uRim*rm*(.35+.65*saturate(nW.y+.3))*${(B.rim??.6).toFixed(2)}; } ${B.fCuoi||""}
#include <opaque_fragment>
 gl_FragColor.rgb=${B.kS===void 0?"suong(gl_FragColor.rgb,vTG)":`mix(gl_FragColor.rgb,suong(gl_FragColor.rgb,vTG),${B.kS.toFixed(2)})`};`)},e.customProgramCacheKey=()=>B.ten||"chung",e}var K1="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",WA=(e,B)=>new St({vertexShader:K1,fragmentShader:e,uniforms:B,depthTest:!1,depthWrite:!1,toneMapped:!1}),vA=class{constructor(B){this.r=B,this.canh=new xU,this.cam=new EU(-1,1,1,-1,0,1),this.o=new CB(new ui(2,2)),this.o.frustumCulled=!1,this.canh.add(this.o),this.msaa=4,this.muc=[],this.xuong=WA("varying vec2 v; uniform sampler2D a; uniform vec2 p; uniform float dau; void main(){ vec3 c=texture2D(a,v).rgb*4.; c+=(texture2D(a,v+p*vec2(1,1)).rgb+texture2D(a,v+p*vec2(-1,1)).rgb+texture2D(a,v+p*vec2(1,-1)).rgb+texture2D(a,v+p*vec2(-1,-1)).rgb); c/=8.; if(dau>.5) c=min(c,vec3(14.)); gl_FragColor=vec4(c,1.); }",{a:{value:null},p:{value:new pB},dau:{value:0}}),this.len=WA("varying vec2 v; uniform sampler2D a,b; uniform vec2 p; uniform float k; void main(){ vec3 c=vec3(0.); for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){ float w=(i==0?2.:1.)*(j==0?2.:1.); c+=texture2D(a,v+p*vec2(i,j)).rgb*w; } gl_FragColor=vec4(mix(texture2D(b,v).rgb,c/16.,k),1.); }",{a:{value:null},b:{value:null},p:{value:new pB},k:{value:.6}}),this.tia=WA("varying vec2 v; uniform sampler2D a,z; uniform vec2 m; uniform float k; void main(){ vec2 d=(m-v)/28.; vec2 p=v; float w=1.; vec3 c=vec3(0.); float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5); p+=d*j; for(int i=0;i<28;i++){ if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.) c+=min(texture2D(a,p).rgb,vec3(3.))*step(.9999,texture2D(z,p).r)*w; w*=.955; p+=d; } gl_FragColor=vec4(c/28.*k,1.); }",{a:{value:null},z:{value:null},m:{value:new pB},k:{value:0}}),this.cuoi=WA(`varying vec2 v; uniform sampler2D a,b,mo,tia,z; uniform float sac,moXa,moGan,t,gan,xa,phoi,toi,rung,lech; uniform vec3 nang,ha,tia2; uniform vec2 kt;
 float sau(float d){ return gan*xa/(xa-d*(xa-gan)); }
 vec3 aces(vec3 x){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(B*x,0.,1.); }
 void main(){ vec2 q=v-.5; float r2=dot(q,q); vec2 ca=q*r2*lech; vec3 g0=texture2D(a,v).rgb, c=vec3(texture2D(a,v+ca).r,g0.g,texture2D(a,v-ca).b);
 if(sac>0.){ vec3 n1=texture2D(a,v+vec2(kt.x,0.)).rgb,n2=texture2D(a,v-vec2(kt.x,0.)).rgb,n3=texture2D(a,v+vec2(0.,kt.y)).rgb,n4=texture2D(a,v-vec2(0.,kt.y)).rgb; vec3 lo=min(g0,min(min(n1,n2),min(n3,n4))),hi=max(g0,max(max(n1,n2),max(n3,n4))); c=clamp(c+(g0*4.-n1-n2-n3-n4)*sac,lo*.86,hi*1.1); }
 float d=sau(texture2D(z,v).r); float m=smoothstep(34.,120.,d)*.8*moXa; m=max(m,smoothstep(10.5*moGan,7.*moGan,d)*.9); c=mix(c,texture2D(mo,v).rgb,m);
 c+=texture2D(b,v).rgb*.075; vec3 g=texture2D(tia,v).rgb; c+=g*tia2; c*=phoi; c=aces(c*1.16); c=mix(c,c*c*(3.-2.*c),.32);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.14); c=mix(c,c*nang,smoothstep(.25,.95,l)); c+=ha*(1.-smoothstep(0.,.45,l))*.5; c*=1.-r2*.75*smoothstep(.0,.5,r2+.12); c*=1.-toi;
 c=pow(clamp(c,0.,1.),vec3(1./2.2)); c+=(fract(sin(dot(gl_FragCoord.xy+fract(t)*91.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; gl_FragColor=vec4(c,1.); }`,{a:{value:null},b:{value:null},mo:{value:null},tia:{value:null},z:{value:null},t:{value:0},gan:{value:1},xa:{value:1},phoi:{value:1},toi:{value:0},rung:{value:0},lech:{value:.006},moXa:{value:1},moGan:{value:1},nang:{value:new LB(1,1,1)},ha:{value:new LB(0,0,0)},tia2:{value:new LB(1,1,1)},kt:{value:new pB},sac:{value:0}})}co(B,t){this.chinh?.dispose(),this.muc.forEach(n=>n.forEach(r=>r.dispose())),this.tt?.dispose();let i={type:Ri,depthBuffer:!1};this.chinh=new Yt(B,t,{type:Ri,samples:this.msaa,depthTexture:new ue(B,t,wi)}),this.muc=[];let U=B,s=t;for(let n=0;n<6;n++)U=Math.max(2,U>>1),s=Math.max(2,s>>1),this.muc.push([new Yt(U,s,i),new Yt(U,s,i)]);this.tt=new Yt(Math.max(2,B>>2),Math.max(2,t>>2),i)}net(B){let t=this.cuoi.uniforms;t.kt.value.set(1/this.chinh.width,1/this.chinh.height),t.sac.value=B?.2:.12,t.lech.value=B?.002:.006}qua(B,t){this.o.material=B,this.r.setRenderTarget(t),this.r.render(this.canh,this.cam)}ve(B,t,i){let U=this.r,s=this.muc;U.setRenderTarget(this.chinh),U.render(B,t);let n=this.chinh.texture,r=this.xuong.uniforms,A=this.len.uniforms;s.forEach(([c],p)=>{r.a.value=n,r.p.value.set(1/c.width,1/c.height).multiplyScalar(.5),r.dau.value=p===0?1:0,this.qua(this.xuong,c),n=c.texture});let a=s[5][0].texture;for(let c=4;c>=0;c--)A.a.value=a,A.b.value=s[c][0].texture,A.p.value.set(1/s[c+1][0].width,1/s[c+1][0].height),A.k.value=.68,this.qua(this.len,s[c][1]),a=s[c][1].texture;let d=this.tia.uniforms;d.a.value=s[1][0].texture,d.z.value=this.chinh.depthTexture,d.m.value.copy(i.vt),d.k.value=i.k,this.qua(this.tia,this.tt);let o=this.cuoi.uniforms;o.a.value=this.chinh.texture,o.b.value=a,o.mo.value=s[1][0].texture,o.tia.value=this.tt.texture,o.z.value=this.chinh.depthTexture,o.gan.value=t.near,o.xa.value=t.far,o.t.value=pt.uT.value,this.qua(this.cuoi,null)}};function jp(e=256){let B=(r,A)=>{let a=Array.from({length:r*r},(d,o)=>{let c=Math.sin(o*127.1+A*311.7)*43758.5453;return c-Math.floor(c)});return(d,o)=>{d*=r,o*=r;let c=Math.floor(d),p=Math.floor(o),l=d-c,x=o-p;l=l*l*(3-2*l),x=x*x*(3-2*x);let h=(m,u)=>a[(c+m)%r+(p+u)%r*r];return(h(0,0)*(1-l)+h(1,0)*l)*(1-x)+(h(0,1)*(1-l)+h(1,1)*l)*x}},t=[4,8,16,32,64].map((r,A)=>[B(r,A+1),.5**A]),i=B(128,9),U=new Float32Array(e*e),s=new Uint8Array(e*e*4);for(let r=0;r<e;r++)for(let A=0;A<e;A++){let a=0,d=0;for(let[o,c]of t)a+=o(A/e,r/e)*c,d+=c;U[A+r*e]=a/d}for(let r=0;r<e;r++)for(let A=0;A<e;A++){let a=(A+r*e)*4,d=U[(A+1)%e+r*e]-U[(A+e-1)%e+r*e],o=U[A+(r+1)%e*e]-U[A+(r+e-1)%e*e];s[a]=128+d*900,s[a+1]=128+o*900,s[a+2]=Math.max(0,Math.min(255,(U[A+r*e]-.2)/.6*255)),s[a+3]=i(A/e,r/e)*255}let n=new ZU(s,e,e);return n.wrapS=n.wrapT=fs,n.magFilter=li,n.minFilter=xe,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}var sB=e=>new LB(e),Mi=(e,B,t)=>new F(e,B,t).normalize(),N1=[{tren:sB("#3f86c9"),giua:sB("#a9cfe0"),duoi:sB("#ffe2ad"),mt:sB("#fff0c4"),tia:.62,dMT:Mi(-.62,.17,-1),suong:sB("#c3d5de"),suongN:sB("#ffdca0"),mat:.0105,den:sB("#ffe0b0"),kDen:4.4,dDen:Mi(-.6,.66,.42),hT:sB("#9fc6f0"),hD:sB("#a5794e"),kH:.95,sao:0,may:sB("#fff4e2"),mayT:sB("#9fb6d4"),rim:sB("#ffd9a0"),phoi:.98,nang:sB("#fff6e6"),ha:sB("#0b1420"),xa:sB("#7f9fc0")},{tren:sB("#4a3c86"),giua:sB("#c8688f"),duoi:sB("#ffae62"),mt:sB("#ffcf87"),tia:.8,dMT:Mi(.5,.075,-1),suong:sB("#b0789d"),suongN:sB("#ffa964"),mat:.013,den:sB("#ffb070"),kDen:4.3,dDen:Mi(.66,.52,.42),hT:sB("#a57fd0"),hD:sB("#8a4a50"),kH:.95,sao:.12,may:sB("#ffc7a6"),mayT:sB("#7b5f9f"),rim:sB("#ff9f6e"),phoi:.98,nang:sB("#ffeedd"),ha:sB("#170c22"),xa:sB("#7c5a92")},{tren:sB("#071736"),giua:sB("#1c4676"),duoi:sB("#5f9cc0"),mt:sB("#dcecff"),tia:.3,dMT:Mi(-.36,.34,-1),suong:sB("#2f6088"),suongN:sB("#8fc0dd"),mat:.013,den:sB("#bcd8ff"),kDen:3.4,dDen:Mi(-.55,.7,.42),hT:sB("#5f95d2"),hD:sB("#2c3f66"),kH:1.15,sao:1,may:sB("#93b9d8"),mayT:sB("#1d3a63"),rim:sB("#9fd4ff"),phoi:1.12,nang:sB("#eaf4ff"),ha:sB("#06101f"),xa:sB("#234a72")},{tren:sB("#4c7fd0"),giua:sB("#f0b3c0"),duoi:sB("#ffe9b8"),mt:sB("#fff3cf"),tia:.75,dMT:Mi(.42,.13,-1),suong:sB("#e6c3c9"),suongN:sB("#ffe3ad"),mat:.0095,den:sB("#ffe2b8"),kDen:3.7,dDen:Mi(.72,.6,.3),hT:sB("#a9bff5"),hD:sB("#c08a86"),kH:.8,sao:.06,may:sB("#fff1e6"),mayT:sB("#c79bb8"),rim:sB("#ffdcb4"),phoi:.94,nang:sB("#fff7ea"),ha:sB("#140f20"),xa:sB("#a98fb8")}],J1=[{tren:sB("#4fb9cf"),giua:sB("#b4ecdf"),duoi:sB("#ffe3c4"),mt:sB("#ffe6b8"),tia:.2,dMT:Mi(-.5,.2,-1),suong:sB("#8fdcd8"),suongN:sB("#ffd9ae"),mat:.0042,den:sB("#ffeccb"),kDen:4.7,dDen:Mi(-.5,.72,.44),hT:sB("#a9dff0"),hD:sB("#7fb39f"),kH:1.05,sao:0,may:sB("#ffffff"),mayT:sB("#a4d3d8"),rim:sB("#ffe2bd"),phoi:1,nang:sB("#fffaf0"),ha:sB("#08201f"),xa:sB("#7fb8b8")},{tren:sB("#5a3fb0"),giua:sB("#9a7bea"),duoi:sB("#c9b2ff"),mt:sB("#d9c8ff"),tia:1.15,dMT:Mi(.3,.42,-1),suong:sB("#3a2a78"),suongN:sB("#8f78e6"),mat:.017,den:sB("#c9b6ff"),kDen:2.7,dDen:Mi(.4,.8,.42),hT:sB("#7a66d8"),hD:sB("#1f6f86"),kH:1.2,sao:0,may:sB("#c7b3ff"),mayT:sB("#5a49a8"),rim:sB("#9fe8ff"),phoi:1.12,nang:sB("#f0eaff"),ha:sB("#0a0820"),xa:sB("#5c4aa8")},{tren:sB("#3a0d0a"),giua:sB("#a3301a"),duoi:sB("#ff9a3c"),mt:sB("#ffb054"),tia:1,dMT:Mi(-.25,.2,-1),suong:sB("#3a1520"),suongN:sB("#d2552a"),mat:.015,den:sB("#ffdcb8"),kDen:3.4,dDen:Mi(-.5,.74,.44),hT:sB("#8f6a88"),hD:sB("#e8602a"),kH:.95,sao:0,may:sB("#ffb35a"),mayT:sB("#b32c10"),rim:sB("#ff8a3c"),phoi:1.06,nang:sB("#fff0dc"),ha:sB("#1c0606"),xa:sB("#7a2416")},{tren:sB("#050b1e"),giua:sB("#141a3c"),duoi:sB("#6e3222"),mt:sB("#7f8fbd"),tia:.18,dMT:Mi(.4,.36,-1),suong:sB("#1c2040"),suongN:sB("#5a3436"),mat:.0098,den:sB("#cfdcff"),kDen:3.1,dDen:Mi(.6,.7,.42),hT:sB("#5fb8a8"),hD:sB("#c2582c"),kH:.95,sao:1,may:sB("#2c2a40"),mayT:sB("#9a3a16"),rim:sB("#b6ffd9"),phoi:1.1,nang:sB("#f2f4ff"),ha:sB("#070818"),xa:sB("#1b1c38")}],G1={1:[N1,[[40,20],[94,18],[146,18]]],2:[J1,[[44,12],[101,10],[162,14]]]};function j1(e,B,t=1){let[i,U]=G1[t],s=0,n=0;U.forEach(([a,d],o)=>{e>=a+d?s=o+1:e>=a&&(s=o,n=(e-a)/d)}),n=n*n*(3-2*n);let r=i[s],A=i[Math.min(3,s+1)];for(let a in r){let d=r[a];typeof d=="number"?B[a]=d+(A[a]-d)*n:(B[a]||(B[a]=d.clone()),B[a].copy(d).lerp(A[a],n),d.isVector3&&B[a].normalize())}return B.chang=s+n,B}var nc="float bm(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(bm(i),bm(i+vec2(1,0)),f.x),mix(bm(i+vec2(0,1)),bm(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ float a=0.,w=.5; for(int i=0;i<5;i++){ a+=nh(p)*w; p=p*2.03+17.1; w*=.5; } return a; }",or=class{constructor(B,t=1){this.so=t,this.t={};let i=this.u={tren:{value:sB("#000")},giua:{value:sB("#000")},duoi:{value:sB("#000")},mt:{value:sB("#000")},may:{value:sB("#000")},mayT:{value:sB("#000")},xa:{value:sB("#000")},sao:{value:0},xanh:{value:t===2?1:0},dMT:{value:new F},cy:{value:0},...pt};this.vom=new CB(new zt(900,48,32),new St({side:Lt,depthWrite:!1,toneMapped:!1,uniforms:i,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`varying vec3 d; uniform vec3 tren,giua,duoi,mt,may,mayT,dMT; uniform vec3 uSuong; uniform float sao,uT,xanh; ${nc}
 void main(){ vec3 n=normalize(d); float h=n.y; vec3 k=mix(duoi,giua,smoothstep(-.02,.2,h)); k=mix(k,tren,smoothstep(.14,.75,h)); k=mix(k,mix(uSuong,may,.35),smoothstep(0.,-.12,h)); float s=max(dot(n,dMT),0.); k+=mt*(pow(s,9.)*.28+pow(s,60.)*.42); float dia=smoothstep(.99905,.99935,s); k=mix(k,mt*7.,dia);
 if(sao>.01){ vec2 q=vec2(atan(n.x,-n.z),n.y)*62.; vec2 i=floor(q); float r=bm(i); vec2 f=fract(q)-.5-(vec2(bm(i+3.),bm(i+7.))-.5)*.7; float st=smoothstep(.09,.0,length(f))*step(.86,r)*(.5+.5*sin(uT*2.+r*90.)); k+=vec3(.9,.95,1.)*st*sao*smoothstep(.02,.35,h)*(.6+r*2.); vec2 g=vec2(n.x*2.2-n.y*1.3,n.y*2.+n.x); float nn=fb(g*3.); k+=vec3(.25,.36,.62)*sao*exp(-pow((g.y-.9-nn*.4)*2.6,2.))*nn*.55;
  float a=exp(-pow((h-.36-.09*sin(n.x*5.+uT*.12))*7.,2.)); float b=.5+.5*sin(n.x*42.+fb(vec2(n.x*7.,uT*.14))*9.); if(xanh<.5) k+=mix(vec3(.12,.9,.62),vec3(.35,.4,1.),smoothstep(.3,.5,h))*a*(.35+.65*b)*sao*.34*step(.5,sao); else for(int i=0;i<3;i++){ float fi=float(i), ch=.13+fi*.10+.05*sin(n.x*(4.+fi)+uT*.10+fi*2.)+.02*sin(n.x*13.-uT*.2); float t=(h-ch)/(.20+fi*.05); float man=smoothstep(-.05,.02,t)*exp(-max(t,0.)*3.2); float soc=.45+.55*fb(vec2(n.x*34.+fi*7.+sin(h*9.)*.6,uT*.22+fi)); float dam=smoothstep(.30,.62,fb(vec2(n.x*2.6+fi*5.,uT*.05))); k+=mix(mix(vec3(.10,1.,.45),vec3(.10,.85,.75),fi*.5),vec3(.75,.22,.85),smoothstep(.15,.85,t))*man*soc*dam*sao*1.05; } }
 float hh=max(h,.012); vec2 p=n.xz/(hh+.16)*1.15; p.x+=uT*.006; float f=fb(p*1.5+vec2(0.,uT*.002)); float m=smoothstep(.47,.74,f)*smoothstep(.015,.14,h); float f2=fb(p*1.5+dMT.xz*.18+vec2(0.,uT*.002)); float ls=clamp(.55+(f-f2)*3.2,0.,1.); vec3 mc=mix(mayT,may,ls)+mt*pow(s,14.)*.7; k=mix(k,mc,m*.86); gl_FragColor=vec4(k,1.); }`})),this.vom.renderOrder=-10,this.vom.frustumCulled=!1,B.add(this.vom);let U=new ui(1,1,200,110);U.rotateX(-Math.PI/2),U.translate(0,0,-.5),this.bien=new CB(U,new St({toneMapped:!1,uniforms:i,transparent:!0,vertexShader:`varying vec3 w; varying float cao; varying vec3 nn; uniform float uT,cy; ${nc} float ca(vec2 p){ p+=vec2(uT*.35,0.); float a=nh(p*.028)*.55+nh(p*.066+9.)*.28+nh(p*.15+4.)*.13+nh(p*.36)*.05; a=pow(a,1.5); return a*24.; }
 void main(){ vec2 p=vec2(position.x*(260.+(-position.z)*1500.), position.z*position.z*-760.-26.); vec2 q=p+vec2(cameraPosition.x*.6,0.); float h=ca(q), e=1.6+(-p.y)*.012; cao=h/16.; nn=normalize(vec3(h-ca(q+vec2(e,0.)),e*1.0,h-ca(q+vec2(0.,e)))); w=vec3(p.x+cameraPosition.x,cy+h,p.y+max(0.,cameraPosition.z-20.)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`varying vec3 w; varying float cao; varying vec3 nn; uniform vec3 may,mayT,mt,dMT; ${zi} void main(){ vec3 n=normalize(nn); vec3 l=normalize(dMT+vec3(0.,.25,0.)); float a=dot(n,l)*.5+.5; float s=pow(max(dot(normalize(w-uCam),dMT),0.),8.); vec3 k=mix(mayT,may,smoothstep(.3,.95,a)*.75+cao*.4)+mt*s*(.25+cao*.7); float d=length(w-uCam); float f=1.-exp(-pow(d*.0028,1.5)); k=mix(k,mix(uSuong,uSuongN,.35+s*.6),f*.92); gl_FragColor=vec4(k,smoothstep(43.,65.,uCam.z-w.z)); }`})),this.bien.frustumCulled=!1,this.bien.renderOrder=-4,B.add(this.bien),this.nui=[],[[-190,38,.55,3],[-330,66,.72,11],[-560,105,.86,23]].forEach(([s,n,r,A],a)=>{let c=[],p=[],l=[];for(let m=0;m<=220;m++){let u=(m/220-.5)*1500,Z=0,I=1,M=.007+a*.001;for(let R=0;R<5;R++){let k=u*M+A*(R+1)*3.1,$=Math.floor(k),q=k-$,g=N=>{let b=Math.sin(N*91.7+R*13.1+A)*43758.5;return b-Math.floor(b)},f=q*q*(3-2*q),K=g($)*(1-f)+g($+1)*f;Z+=I*(1-Math.abs(K*2-1)),I*=.5,M*=2.05}Z=Math.max(4,(Z-.55)*n),c.push(u,Z,0,u,-500,0),l.push(Z/n,0),m<220&&p.push(m*2,m*2+1,m*2+2,m*2+2,m*2+1,m*2+3)}let x=new dt;x.setAttribute("position",new FB(c,3)),x.setAttribute("h",new FB(l,1)),x.setIndex(p);let h=new CB(x,new St({toneMapped:!1,uniforms:{...i,mo:{value:r},cao:{value:n}},vertexShader:"varying vec3 w; attribute float h; varying float hh; void main(){ hh=h; w=position; vec4 q=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 w; varying float hh; uniform vec3 xa,duoi,giua,may; uniform float mo,cao; ${nc} void main(){ float r=fb(vec2(w.x*.035+w.y*.03,w.y*.05)); float r2=fb(vec2(w.x*.035+w.y*.03+.25,w.y*.05+.1)); float s=clamp(.5+(r-r2)*3.,0.,1.); vec3 k=xa*(.62+.5*s); float t=smoothstep(cao*.52,cao*.72,w.y+(r-.5)*cao*.5); k=mix(k,mix(xa*1.15,may,.35+.6*s),t*.9); k=mix(k,mix(giua,duoi,.55),mo*.72+(1.-smoothstep(-20.,cao*.45,w.y))*.28); gl_FragColor=vec4(k,1.); }`}));h.position.set(0,0,s),h.frustumCulled=!1,h.renderOrder=-6-a,B.add(h),this.nui.push([h,s])})}mot(B,t,i){let U=j1(t,this.t,this.so),s=this.u;for(let r of["tren","giua","duoi","mt","may","mayT","xa"])s[r].value.copy(U[r]);s.sao.value=U.sao,s.dMT.value.copy(U.dMT),pt.uNangTroi.value.copy(U.dMT),pt.uSuong.value.copy(U.suong),pt.uSuongN.value.copy(U.suongN),pt.uMat.value=U.mat,pt.uRim.value.copy(U.rim);let n=B.position.y-17-Math.min(26,t*.17);s.cy.value=n;for(let[r,A]of this.nui)r.position.y=n+8+A/-560*6-t*.12,r.position.x=B.position.x*.9;return U}};var zp=self.__B["cu-bin.bin"];var qi={V:12931,F:37839,ten:["hong","lung1","lung2","co","dau","tay1T","tay2T","banT","duiT","cangT","chanT","tay1P","tay2P","banP","duiP","cangP","chanP","ta0","ta1","ta2","ta3"],cha:[-1,0,1,2,3,2,5,6,0,8,9,2,11,12,0,14,15,0,0,0,0],J:[[.0058,.8942,-.0545],[.0058,1.1281,-.0237],[.0058,1.3251,.0021],[.0058,1.5098,.0264],[.0058,1.5552,.06],[.1852,1.3954,-.0572],[.3772,1.1346,-.1036],[.5519,.8708,.0115],[.0986,.8342,-.0466],[.1238,.5033,.0095],[.1395,.1678,-.0699],[-.1705,1.3954,-.0758],[-.372,1.1346,-.1762],[-.5577,.8876,-.1051],[-.0871,.8342,-.0624],[-.1186,.5033,-.0154],[-.139,.1678,-.0932],[.13,.8942,.09],[-.13,.8942,.09],[.13,.8942,-.1],[-.13,.8942,-.1]],D:[[.0058,1.1281,-.0237],[.0058,1.3251,.0021],[.0058,1.5098,.0264],[.0058,1.5552,.06],[.0058,1.9063,.1263],[.3772,1.1346,-.1036],[.5519,.8708,.0115],[.7282,.7442,.0886],[.1238,.5033,.0095],[.1395,.1678,-.0699],[.2324,.03,.1301],[-.372,1.1346,-.1762],[-.5577,.8876,-.1051],[-.7135,.729,-.0747],[-.1186,.5033,-.0154],[-.139,.1678,-.0932],[-.2319,.03,.1068],[.13,.3942,.09],[-.13,.3942,.09],[.13,.3942,-.1],[-.13,.3942,-.1]]};var _p=self.__B["cu-jpg.jpg"];var Xp=self.__B["dau-bin.bin"];var yp=self.__B["dau-jpg.jpg"];var{sin:di,cos:CU,min:HA,max:eU,abs:EA,PI:Ze,exp:Fp,atan2:Op,hypot:rc,acos:ef,sign:Uf}=Math,UU=(e=0,B=0,t=0)=>new F(e,B,t),Wp=()=>new Qt,je=(e,B,t)=>e<B?B:e>t?t:e;function ze(e){let B=new DataView(e.buffer,e.byteOffset,e.byteLength),t=B.getUint32(0,!0),i=B.getUint32(4,!0),U=new Float32Array(e.slice(8,8+t*32).buffer),s=new Uint32Array(e.slice(8+t*32,8+t*32+i*4).buffer),n=new dt;return n.setAttribute("position",new nt(U.subarray(0,t*3),3)),n.setAttribute("normal",new nt(U.subarray(t*3,t*6),3)),n.setAttribute("uv",new nt(U.subarray(t*6),2)),n.setIndex(new nt(s,1)),n}function Ie(e){let B=new Vn().load(e);return B.colorSpace=Ki,B.flipY=!1,B.anisotropy=8,B}var cr=class{constructor(B=200,t=.6){this.p=UU(),this.v=UU(),this.k=B,this.d=t,this.moi=!0}mot(B,t,i=this.k,U=this.d){if(this.moi)return this.p.copy(B),this.moi=!1,this.p;let s=eU(1,Math.ceil(t*120)),n=t/s,r=2*U*Math.sqrt(i);for(let A=0;A<s;A++)this.v.x+=((B.x-this.p.x)*i-this.v.x*r)*n,this.v.y+=((B.y-this.p.y)*i-this.v.y*r)*n,this.v.z+=((B.z-this.p.z)*i-this.v.z*r)*n,this.p.addScaledVector(this.v,n);return this.p}},TA=class{constructor(B){let t=zp,i=qi.V,U=qi.F,s=new Float32Array(t.slice(0,i*32).buffer),n=new dt;n.setAttribute("position",new nt(s.subarray(0,i*3),3)),n.setAttribute("normal",new nt(s.subarray(i*3,i*6),3)),n.setAttribute("uv",new nt(s.subarray(i*6),2));let r=i*32;n.setAttribute("skinIndex",new nt(new Uint8Array(t.slice(r,r+=i*4)),4)),n.setAttribute("skinWeight",new nt(new Uint8Array(t.slice(r,r+=i*4)),4,!0)),n.setIndex(new nt(new Uint16Array(t.slice(r,r+U*2).buffer),1)),this.vl=Bt(new QB({map:Ie(_p),roughness:.78}),{ten:"cu",rim:1.1,fMau:"diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.92))*1.08;"}),this.goc=new ut,B.add(this.goc),this.J=qi.J.map(o=>UU(...o)),this.D=qi.D.map(o=>UU(...o)),this.i=Object.fromEntries(qi.ten.map((o,c)=>[o,c])),this.x=qi.ten.map(()=>new Gs),qi.cha.forEach((o,c)=>{o<0?this.x[c].position.copy(this.J[c]):(this.x[c].position.copy(this.J[c]).sub(this.J[o]),this.x[o].add(this.x[c]))}),this.wq=this.x.map(Wp);let A=this.luoi=new fn(n,this.vl);A.add(this.x[0]),A.bind(new Cn(this.x)),A.castShadow=A.receiveShadow=!0,A.frustumCulled=!1,this.goc.add(A);let a=ze(Xp),d=this.dau=new CB(a,Bt(new QB({map:Ie(yp),roughness:.62}),{ten:"dau",rim:.9,u:{gap:this.gap={value:0}},vDau:"varying vec3 vH; uniform float gap;",vThan:"vH=position; { float ca=smoothstep(.19,.05,position.y)*(1.-smoothstep(.02,.08,position.z)), a=gap*ca, cg=cos(a), sg=sin(a); vec2 q=transformed.yz-vec2(.185,-.05); transformed.yz=vec2(q.x*cg+q.y*sg,-q.x*sg+q.y*cg)+vec2(.185,-.05); }",fDau:"varying vec3 vH;",fMau:"float da=smoothstep(1.35,1.9,diffuseColor.r/max(diffuseColor.b,.001)); vec3 mau=vec3(.60,.32,.19)*(.8+.6*smoothstep(.0,.5,dot(diffuseColor.rgb,vec3(.5,.35,.15)))); diffuseColor.rgb=mix(diffuseColor.rgb,mau,da*.85*smoothstep(.10,-.06,vH.z)); diffuseColor.rgb*=1.12; vec2 mt=vec2(abs(vH.x-.001)-.078,vH.y-.287); float mr=length(mt); if(vH.z>.03){ diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.075,.02),smoothstep(.0205,.0185,mr)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.008),smoothstep(.0115,.0095,mr)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.4),smoothstep(.0055,.0040,length(vec2(vH.x-(vH.x>0.?.078:-.078)+.007,mt.y-.007)))); }"}));d.castShadow=d.receiveShadow=!0,this.x[this.i.dau].add(d),this.ganDau(d),this.xoay=1,this.ng=0,this.treo=0,this.lon=0,this.lonV=0,this.buocChan=0,this.lx={};for(let o of"TP")this.lx["tay"+o]=new cr,this.lx["chan"+o]=new cr;this.ta=[0,1,2,3].map(()=>new cr(90,.35)),this.nem=0,this.nhin=UU(1,0,0),this.tayThe=UU(),this.hon=0,this.nhun=0,this.nhunV=0,this._=Array.from({length:14},()=>UU()),this._q=Array.from({length:6},Wp),this.dt0=0}ganDau(B){let t=this.hopDau=new Vi().setFromBufferAttribute(B.geometry.attributes.position),i=.52/(t.max.y-t.min.y);B.scale.setScalar(i),B.position.set(0,-.175,.055);let U=Bt(new QB({color:14673646,metalness:1,roughness:.16}),{ten:"guong",rim:1}),s=Bt(new QB({color:2827040,roughness:.8}),{ten:"day",rim:.6}),n=new CB(new Ue(1,.055,8,48),s);n.rotation.x=Ze/2-.1,n.scale.set(.142,.178,.2),n.position.set(0,.425,-.03);let r=new ut,A=[[.012,-.002],[.03,.002],[.05,.012],[.066,.026],[.07,.025],[.068,.018],[.05,.002],[.012,-.01]].map(o=>new pB(...o)),a=new CB(new De(A,36),U),d=new CB(new Qe(.013,16),new ee({color:1182730}));a.rotation.x=Ze/2,d.position.z=.001,r.add(a,d),r.position.set(0,.455,.15),r.rotation.x=-.35;for(let o of[n,a])o.castShadow=!0;B.add(n,r)}dat(B,t,i){let U=this.wq[B],s=this._[12].copy(this.D[B]).sub(this.J[B]).normalize();U.setFromUnitVectors(s,this._[13].copy(t).normalize()),i&&U.multiply(i)}vt(B){let t=qi.cha[B];return t<0?this.g0:(this._w[B]||(this._w[B]=UU())).copy(this.J[B]).sub(this.J[t]).applyQuaternion(this.wq[t]).add(this.vtS[t])}chi(B,t,i,U){let s=this.vtS[B],n=this.J[t].distanceTo(this.J[B]),r=this.D[t].distanceTo(this.J[t]),A=this._[0].copy(i).sub(s),a=je(A.length(),.08,n+r-.004);A.normalize();let d=je((n*n+a*a-r*r)/(2*n*a),-1,1),o=Math.sqrt(1-d*d)*n,c=this._[1].copy(U).addScaledVector(A,-U.dot(A));c.lengthSq()<1e-5&&c.set(0,0,1),c.normalize();let p=this._[2].copy(s).addScaledVector(A,d*n).addScaledVector(c,o);this.dat(B,this._[3].copy(p).sub(s)),this.vtS[t].copy(this.J[t]).sub(this.J[B]).applyQuaternion(this.wq[B]).add(s),this.dat(t,this._[3].copy(s).addScaledVector(A,a).sub(this.vtS[t]))}mot(B,t,i){if(t<=0)return;let U=pt.uT.value,s=B.r,n=s.tt==="can"&&s.cang&&B.dat<=0,r=B.dat>0,A=V=>1-Fp(-t*V),a=B.te>0,d=this.lx,o=this.i;this.xoay+=(B.huong-this.xoay)*A(11),this.treo+=((n?1:0)-this.treo)*A(n?14:9),this.nem=eU(0,this.nem-t*3.2);let c=0,p=s.moc,l=p.length?p[p.length-1].x:s.x,x=p.length?p[p.length-1].y:s.y;n?(c=-Op(l-B.x,x-B.y),c=je(c,-2.5,2.5)*.88):r?c=-B.vx*.03:c=-je(B.vx*.03,-.4,.4),a&&(c=B.huong*-1.35*HA(1,B.te*4,(.95-B.te)*12));let h=c-this.ng;for(;h>Ze;)h-=2*Ze;for(;h<-Ze;)h+=2*Ze;if(this.ng+=h*A(a?20:11),r||n){let V=Math.round(this.lon/(2*Ze))*2*Ze;this.lon+=(V-this.lon)*A(16),this.lonV=0}else this.lon+=this.lonV*t,this.lonV*=Fp(-t*.5);r&&!this.datCu&&(this.nhunV-=HA(7,eU(0,-(this.vyCu||0))*.42)),this.datCu=r,this.vyCu=B.vy;let m=eU(1,Math.ceil(t*120));for(let V=0;V<m;V++)this.nhunV+=(-this.nhun*260-this.nhunV*17)*t/m,this.nhun+=this.nhunV*t/m;this.nhun=je(this.nhun,-.32,.12);let u=this.goc,Z=.5+this.treo*.55,I=this._q[0].setFromAxisAngle(this._[4].set(0,1,0),this.xoay*1.08*(1-this.treo*.25)),M=this._q[1].setFromAxisAngle(this._[4].set(0,0,1),this.ng+this.lon);if(u.quaternion.copy(M).multiply(I),u.position.set(B.x,B.y,.12).sub(this._[4].set(0,Z,0).applyQuaternion(u.quaternion)),this.lon%(2*Ze)!==0&&!n){let V=this._[4].set(0,.95-Z,0);u.position.add(V).sub(V.applyQuaternion(u.quaternion))}u.updateMatrixWorld();let R=(this._m=this._m||new Ut).copy(u.matrixWorld).invert(),k=(V,iB)=>V.copy(iB).applyMatrix4(R);this.vtS=this.vtS||this.x.map(()=>UU()),this._w=this._w||[];let $=B.vx*B.ny-B.vy*B.nx,q=r?EA($):0;this.buocChan+=(r?$*B.huong:0)*t*3.9;let g=this.buocChan,f=HA(1,q/2.4),K=di(U*2.1)*.012,N=this.vtS;N[0].copy(this.J[0]),N[0].y+=this.nhun*.8+EA(CU(g))*.045*f-.035*f-(r?.03:0),N[0].x+=di(g)*.015*f;let b=this._e=this._e||new mi,O=this.nem,G=r?.1+f*.12-this.nhun*1.4:n?-.12:.05;this.wq[0].setFromEuler(b.set(G*.4,di(g)*.12*f,0));for(let[V,iB]of[["lung1",1],["lung2",1.7]]){let dB=o[V];N[dB].copy(this.J[dB]).sub(this.J[qi.cha[dB]]).applyQuaternion(this.wq[qi.cha[dB]]).add(N[qi.cha[dB]]),N[dB].y+=K*iB,this.wq[dB].setFromEuler(b.set(G*(.5+iB*.35),-di(g)*.13*f*iB-O*.4*iB,n?di(U*2.3)*.05:0))}let j=V=>N[V].copy(this.J[V]).sub(this.J[qi.cha[V]]).applyQuaternion(this.wq[qi.cha[V]]).add(N[qi.cha[V]]);j(o.co);let v=this._[5].set(i.nhin?.[0]??B.huong,i.nhin?.[1]??0,.35);n&&v.set(l-B.x,x-B.y,1.5),a&&v.set(di(U*9),.6,1),this.nhin.lerp(v.normalize(),A(9));let z=this._[6].copy(this.nhin).applyQuaternion(this._q[2].copy(u.quaternion).invert()),y=je(Op(z.x,eU(.15,z.z)),-1,1),H=je(-Math.asin(je(z.y,-1,1)),-.75,.55);this.wq[o.co].setFromEuler(b.set(G*.5+H*.3,y*.35,0)),j(o.dau);let Y=i.rung?di(U*60)*.06*i.rung:0;this.gap.value=H*.85*1.1,this.wq[o.dau].setFromEuler(b.set(H*.85+Y,y*.85,di(g)*.05*f+di(U*1.3)*.02+Y));let nB=this._[7],T=this._[8];for(let V of"TP"){let iB=V==="T"?1:-1,dB=o["dui"+V],rB=o["cang"+V],lB=o["chan"+V];j(dB);let EB=g+(V==="T"?0:Ze),oB=nB,JB=900,XB=1;if(r&&!a){let AB=.13+.03*f;oB.set(iB*AB,.17+eU(0,di(EB+.6))*.2*f,0+CU(EB)*.36*f+(f<.2?V==="T"?.05:-.05:0)),oB.applyMatrix4(u.matrixWorld)}else if(n||a)oB.set(N[dB].x*1.25,N[dB].y-.66,-.06).applyMatrix4(u.matrixWorld),oB.x+=-B.vx*.045+di(U*5.2+iB*1.4)*.09,oB.y+=HA(.3,EA(B.vx)*.02)+eU(0,B.vy)*-.012,oB.z+=iB*.06,JB=120,XB=.28;else{let AB=U*(B.vy>2?15:11)+iB*1.57;oB.set(N[dB].x*1.3,N[dB].y-.5+CU(AB)*.13,.05+di(AB)*.42).applyMatrix4(u.matrixWorld),oB.x-=B.vx*.012,oB.y-=B.vy*.012,JB=260,XB=.6}let BB=d["chan"+V].mot(oB,t,JB,XB);k(this._[9],BB),T.set(iB*.18,0,1),this.chi(dB,rB,this._[9],T),N[lB].copy(this.J[lB]).sub(this.J[rB]).applyQuaternion(this.wq[rB]).add(N[rB]);let cB=this._[10];if(r&&!a){let AB=eU(0,di(EB+.6))*f;cB.set(this.D[lB].x-this.J[lB].x,-.13-AB*.12,.26)}else cB.set(.02*iB,-.2,.2).applyQuaternion(this.wq[rB]).add(this._[11].set(0,.02,.05));this.dat(lB,cB)}for(let V of"TP"){let iB=V==="T"?1:-1,dB=o["tay1"+V],rB=o["tay2"+V],lB=o["ban"+V];j(dB);let EB=nB,oB=260,JB=.7;T.set(iB*.7,-.5,-.6);let XB=B.huong>0==(V==="P");if(n){let AB=rc(l-B.x,x-B.y)||1,GB=V==="P"?.98:.84;EB.set(B.x+(l-B.x)/AB*GB,B.y+(x-B.y)/AB*GB,.12+(V==="P"?.05:-.03)),oB=1400,JB=1,T.set(iB*1,.1,-.2)}else if(a)EB.set(iB*.62,1.5,.2).applyMatrix4(u.matrixWorld);else if((O>0||s.tt==="bay"||s.tt==="can")&&!XB){if(EB.set(B.x+(s.x-B.x)*.02+s.dx*.68,B.y+.82+s.dy*.6,.3),s.tt==="can"){let AB=rc(l-B.x,x-B.y-.8)||1;EB.set(B.x+(l-B.x)/AB*.62,B.y+.8+(x-B.y-.8)/AB*.6,.3)}oB=1100}else if(r){if(!XB)EB.set(iB*.22,1.06+di(U*2.1)*.012+EA(CU(g))*.03*f,.42).applyMatrix4(u.matrixWorld);else{let AB=g+(V==="T"?Ze:0);EB.set(iB*(.3+.04*f),.86+eU(0,CU(AB))*.12*f,CU(AB)*.34*f+.05).applyMatrix4(u.matrixWorld)}oB=300}else{let AB=U*(B.vy>2?14:17)*-iB+iB;EB.set(iB*.46+CU(AB)*.12,1.42+di(AB)*.42,.18+CU(AB)*.36).applyMatrix4(u.matrixWorld),EB.y-=B.vy*.014,oB=330,JB=.55}let BB=d["tay"+V].mot(EB,t,oB,JB);this.chi(dB,rB,k(this._[9],BB),T),N[lB].copy(this.J[lB]).sub(this.J[rB]).applyQuaternion(this.wq[rB]).add(N[rB]);let cB=this._[10];n?cB.set(l-B.x,x-B.y,0).applyQuaternion(this._q[2]):cB.copy(N[lB]).sub(N[rB]),this.dat(lB,cB),XB||this.tayThe.copy(N[lB]).addScaledVector(cB.normalize(),.12).applyMatrix4(u.matrixWorld)}for(let V=0;V<4;V++){let iB=o["ta"+V];j(iB);let dB=this._[9].copy(N[iB]).applyMatrix4(u.matrixWorld),rB=nB,lB=V%2?-1:1,EB=V<2?1:-1,oB=r?.1+f*.1*(V%2?di(g):-di(g))*EB:.24;rB.set(lB*oB*.7,0,EB*oB).applyQuaternion(u.quaternion).add(dB);let JB=je(-B.vy*.05,-.35,1.1);if(rB.x-=je(B.vx*.055,-.6,.6)-(B.gioX||0)*.005+di(U*9+V)*.012*(1+rc(B.vx,B.vy)*.14),rB.y-=.5*(1-JB*.75),JB>.3){let BB=(JB-.3)*.5;rB.x+=lB*BB*.6,rB.z+=EB*BB*.4}this.ta[V].mot(rB,t,r?150:100,.34);let XB=this._[10].copy(this.ta[V].p).sub(dB).applyQuaternion(this._q[2]);XB.x+=lB*.03,EB>0&&XB.z<.02&&(XB.z=.02),EB<0&&XB.z>-.02&&(XB.z=-.02),this.dat(iB,XB)}for(let V=0;V<this.x.length;V++){let iB=qi.cha[V];iB<0?(this.x[V].quaternion.copy(this.wq[V]),this.x[V].position.copy(N[V])):this.x[V].quaternion.copy(this._q[3].copy(this.wq[iB]).invert()).multiply(this.wq[V])}}lonNhao(B){this.lonV=B}dat0(){for(let B in this.lx)this.lx[B].moi=!0;this.ta.forEach(B=>B.moi=!0),this.lon=0,this.lonV=0}tay2(B){return B.copy(this.lx.tayT.p).add(this.lx.tayP.p).multiplyScalar(.5)}};var{sin:YU,cos:vp,PI:Hp,hypot:Ep,max:O1,min:W1}=Math,VA=[[6.6,-.5,-.65,2.75,2.35,1.3],[7.4,.35,-3.4,4.4,1.6,1.4],[6.3,-1.8,2.75,3.7,1.5,1.7],[1.6,-2.55,3,2.9,1.45,1.7],[11.1,-2.7,2.9,2.8,1.4,1.7],[5.4,-3.35,4.35,3.5,1.5,1.8],[-2.6,-3.5,3.3,2.6,1.4,1.8],[10.2,-4.2,4.3,3,1.5,1.9],[.6,-4.5,4.7,3.3,1.5,2],[5.6,-5.3,5.6,3.6,1.5,2.2]],Tp=[[.1,0,.1,1.45,.72,.62],[-1.25,.2,-.35,.95,.6,.6],[1.3,.3,-.5,.95,.55,.65],[-.15,.46,-.85,1.15,.52,.7],[-1.35,.66,-1.2,.75,.42,.8],[.95,.76,-1.35,.85,.42,.9]],ac=(e,B)=>1+.06*YU(e*3+B)+.055*YU(e*7+B*2.3)+.03*YU(e*13+B*4.1),Vp=(e,B,t,i=0)=>t.some(([U,,s,n,r],A)=>{let a=(e-U)/(n+i),d=(B-s)/(r+i);return Ep(a,d)<ac(Math.atan2(d,a),A*1.7)});function Ac(e,B=1,t=144){let i=[],U=[],s=[],n=[],r=[],A=[],a=[[-1.1,-1],[-.62,-.8],[-.27,-.56],[-.04,-.33],[.1,-.15],[.17,0],[.09,.08],[-.05,.08],[-.14,0],[-.2,-.14]];e.forEach(([c,p,l,x,h,m],u)=>{let Z=u*1.7,I=i.length/3,M=a.length;a.forEach(([$,q],g)=>{for(let f=0;f<=t;f++){let K=f/t*2*Hp,N=ac(K,Z),b=O1(0,-q),O=Math.abs(YU(K*11+Z*3+YU(K*5)*.8)),G=($+(g<7?.26*O*(.12+W1(.55,b)):0))*B,j=q<-.14?q*m*(.72+.28*O):q*B;i.push(c+vp(K)*(x*N+G),p+j+.03*B,l+YU(K)*(h*N+G)),U.push(K*(x+h)*.5/B+u*3,q<-.14?q:0,g>6?1:0)}});for(let $=0;$<M-1;$++)for(let q=0;q<t;q++){let g=I+$*(t+1)+q,f=g+t+1;s.push(g,f,g+1,g+1,f,f+1)}let R=n.length/3,k=7;for(let $=0;$<=k;$++)for(let q=0;q<=t;q++){let g=q/t*2*Hp,f=ac(g,Z),K=1-(1-$/k)**1.5;n.push(c+vp(g)*(x*f-.1*B)*K,p,l+YU(g)*(h*f-.1*B)*K),r.push(K)}for(let $=0;$<k;$++)for(let q=0;q<t;q++){let g=R+$*(t+1)+q,f=g+t+1;A.push(g,g+1,f,g+1,f+1,f)}});let d=new dt,o=new dt;d.setAttribute("position",new FB(i,3)),d.setAttribute("aB",new FB(U,3)),d.setIndex(s),d.computeVertexNormals();{let c=d.attributes.normal,p=t+1;for(let l=0;l<c.count;l+=p){let x=l,h=l+t,m=c.getX(x)+c.getX(h),u=c.getY(x)+c.getY(h),Z=c.getZ(x)+c.getZ(h),I=Ep(m,u,Z)||1;c.setXYZ(x,m/I,u/I,Z/I),c.setXYZ(h,m/I,u/I,Z/I)}}return o.setAttribute("position",new FB(n,3)),o.setAttribute("aE",new FB(r,1)),o.setAttribute("normal",new FB(n.map((c,p)=>p%3===1?1:0),3)),o.setIndex(A),[d,o]}function Lp(e){let B={van:{value:e}},t=Bt(new QB({roughness:.62,side:ht}),{ten:"hoda",rim:.5,u:B,vDau:"attribute vec3 aB; varying vec3 vB; varying float vNy;",vThan:"vB=aB; vNy=normal.y;",fDau:"varying vec3 vB; varying float vNy; uniform sampler2D van; float g_u;",fMau:`vec4 q1=texture2D(van,vec2(vB.x*.21,vTG.y*.13)),q2=texture2D(van,vTG.xz*.23+vTG.y*.1); float sau=-vB.y; vec3 kem=mix(vec3(.72,.54,.34),vec3(.94,.83,.64),smoothstep(.2,.7,q1.b)); kem=mix(kem,vec3(.78,.40,.17),smoothstep(.12,.7,sau+(q1.b-.5)*.8)*.85); kem=mix(kem,vec3(.40,.60,.50),smoothstep(.55,.95,sau+(q2.b-.5)*.8)*.6); kem=mix(kem,vec3(1.,.96,.86),smoothstep(.09,.0,sau)*.6); kem=mix(kem,vec3(.86,.56,.28),smoothstep(.52,.75,q2.b)*smoothstep(.0,.25,sau)*.5);
 float tr=texture2D(van,vec2(vB.x*.34,vTG.y*.045+uT*.16)).b*.6+texture2D(van,vec2(vB.x*.9,vTG.y*.10+uT*.31)).b*.4; float mang=smoothstep(.50,.72,texture2D(van,vec2(vB.x*.06,.37)).b); g_u=mang*(1.-vB.z)*smoothstep(1.,.7,sau); kem=mix(kem,vec3(.52,.80,.76),g_u*.35); kem=mix(kem,vec3(.96,1.02,1.01),g_u*smoothstep(.50,.68,tr)*.85); kem*=mix(1.,.5,smoothstep(.35,1.,sau)); kem*=(.70+.44*q2.b)*mix(vec3(.96,.86,.70),vec3(.86,.60,.36),smoothstep(.10,.55,sau)); if(vB.z>.5) kem=mix(kem,vec3(.55,.86,.82),smoothstep(.05,-.1,0.)); diffuseColor.rgb=kem;`,fNham:"roughnessFactor=mix(roughnessFactor,.12,g_u);",fPhap:"normal=normalize(normal+vec3(q1.rg-.5,0.)*.5);",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.09,.07);"}),i=Bt(new QB({roughness:.07,side:ht}),{ten:"honuoc",rim:.35,u:B,vDau:"attribute float aE; varying float vE;",vThan:"vE=aE;",fDau:"varying float vE; uniform sampler2D van;",fMau:"vec4 s1=texture2D(van,vTG.xz*.17+uT*vec2(.021,.013)),s2=texture2D(van,vTG.xz*.41-uT*vec2(.017,.031)); float e=vE+(s1.b-.5)*.22; vec3 nc=mix(vec3(.012,.36,.45),vec3(.05,.62,.66),smoothstep(.15,.62,e)); nc=mix(nc,vec3(.42,.90,.84),smoothstep(.55,.93,e)); nc=mix(nc,vec3(.93,1.,.96),smoothstep(.93,1.02,e)); float ca=1.-abs(s1.b+s2.b-1.)*7.; nc+=vec3(.30,.42,.36)*smoothstep(.35,1.,ca)*smoothstep(.1,.7,vE); diffuseColor.rgb=nc;",fPhap:"normal=normalize(normal+(viewMatrix*vec4((s1.r-.5)+(s2.r-.5)*.7,0.,(s1.g-.5)+(s2.g-.5)*.7,0.)).xyz*.42);",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.20,.20);"});return{da:t,nuoc:i}}var PA=e=>()=>(e=e*16807%2147483647)/2147483647,{sin:oi,cos:Wi,PI:Pp,max:pf,min:lf,hypot:dc,floor:LA,abs:v1}=Math,wA={value:-99},oc=["#25d8e8","#ff4fc3"];function Qp(e,B){let t=Array.from({length:8},(i,U)=>{let s=B.nam[U];return new ft(s?.x??0,s?.y??-999,s?.mau??0,s?.r??0)});e.ten="da2",e.u={...e.u,uLua:wA,uNam:{value:t},uNm:{value:oc.map(i=>new LB(i))}},e.fDau+=" uniform float uLua; uniform vec4 uNam[8]; uniform vec3 uNm[2]; float g_z2,g_z3,g_z4,g_nut,g_mem;",e.fMau=`vec3 n0=normalize(vNg); g_a=ba(van,vTG,n0,.075); g_b=ba(van,vTG+3.,n0,.31); g_c=ba(van,mat3(.80,.60,0.,-.60,.80,0.,.28,.0,.96)*(vTG+vec3(g_b.b,g_b.r,g_b.g)*.55),n0,.83); g_n=vec3(g_b.rg-.5,0.)*1.1+vec3(g_a.rg-.5,0.)*.8; float y=vTG.y; g_vl=smoothstep(.34,.66,vVl+(vec4(g_b.b,g_b.r,g_b.g,g_b.b)-.5)*.55); g_n+=vec3(g_c.rg-.5,0.)*1.15*(1.-max(max(g_vl.y*.7,g_vl.z),max(vDo,vLoi)));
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
 float gl=exp(-max(0.,vTG.y-uLua)*.19)*smoothstep(13.,3.,vTG.x)*step(uLua-3.,vTG.y)*step(90.,vTG.y); totalEmissiveRadiance+=vec3(1.,.27,.05)*(diffuseColor.rgb*1.5+.012)*gl*(1.15-.75*nn2.y)*(.9+.1*sin(uT*5.+vTG.x));`.replace("nn2.y","normalize(vNg).y")}var hr=(e,B,t,i="color",U=3)=>{let s=new dt;return s.setAttribute("position",new FB(e,3)),B&&s.setAttribute("normal",new FB(B,3)),t&&s.setAttribute(i,new FB(t,U)),B||s.computeVertexNormals(),s};function H1(e,B,t,i){let U=[],s=[],n=[];for(let r=0;r<B;r++){let A=e()*6.28,a=e()*.17,d=Wi(A)*a,o=oi(A)*a,c=e()*6.28,p=t*(.55+e()*.6),l=.35+e()*.5,x=Wi(c),h=oi(c),m=i*(.7+e()*.5),u=d,Z=0,I=o,M=m;for(let R=1;R<=3;R++){let k=R/3,$=d+x*l*p*k*k*.7,q=o+h*l*p*k*k*.7,g=p*k*(1-l*.22*k),f=m*(1-k*k);U.push(u-h*M,Z,I+x*M,u+h*M,Z,I-x*M,$-h*f,g,q+x*f,$-h*f,g,q+x*f,u+h*M,Z,I-x*M,$+h*f,g,q-x*f);let K=(R-1)/3;n.push(K,K,k,k,K,k);for(let N=0;N<6;N++)s.push(x*.35,1,h*.35+.35);u=$,Z=g,I=q,M=f}}return hr(U,s,n,"aT",1)}function E1(e){let B=PA(e),t=[],i=[],U=[],s=(d,o,c)=>{d.forEach((p,l)=>{t.push(...p),U.push(...o[l]||o[0]),i.push(...c[l]||c[0])})},n=[],r=(B()-.5)*1.3,A=(d,o,c,p)=>{for(let x=0;x<6;x++){let h=x/6*2*Pp,m=(x+1)/6*2*Pp,u=[.17,.085,.07],Z=(g,f,K)=>[g[0]+Wi(K)*f,g[1],g[2]+oi(K)*f],I=Z(d,c,h),M=Z(d,c,m),R=Z(o,p,h),k=Z(o,p,m),$=[Wi(h),.2,oi(h)],q=[Wi(m),.2,oi(m)];s([I,R,M],[u],[$,$,q]),s([M,R,k],[u],[q,$,q])}},a=[0,-.3,0];for(let d=1;d<=4;d++){let o=[oi(d*.8)*r*.35,d*.42,(B()-.5)*.2];A(a,o,.17-d*.022,.15-d*.022),a=o}for(let d=0;d<5;d++){let o=d/5*6.28+B(),c=.7+B()*.7,p=[a[0]+Wi(o)*c,a[1]+.45+B()*.7,a[2]+oi(o)*c*.7];A(a,p,.075,.03),n.push([...p,.62+B()*.3])}n.push([a[0],a[1]+1.15,a[2],.85]);for(let[d,o,c,p]of n){let l=new Ye(1,3),x=l.attributes.position;for(let h=0;h<x.count;h+=3){let m=[],u=[],Z=[];for(let I=0;I<3;I++){let M=x.getX(h+I),R=x.getY(h+I),k=x.getZ(h+I),$=p*(1+.2*oi(M*7+d*5)*oi(R*8+o)+.12*oi(k*13+M*9));m.push([d+M*$,o+R*$*.78,c+k*$]);let q=.5+.5*R+(B()-.5)*.35;u.push([.62+.38*q,.2+.42*q,.36+.36*q]),Z.push([M,R+.35,k])}s(m,u,Z)}for(let h=0;h<74;h++){let m=B()*6.28,u=B()*2-1,Z=Math.sqrt(1-u*u),I=p*(1.02+B()*.16),M=[d+Wi(m)*Z*I,o+u*I*.8,c+oi(m)*Z*I],R=.042+B()*.04,k=B()*6.28,$=[Wi(k)*R,oi(k)*R,(B()-.5)*R],q=[-oi(k)*R,Wi(k)*R,(B()-.5)*R],g=B()<.3?[1,.86,.9]:[1,.52+B()*.2,.7],f=[Wi(m)*Z,u+.3,oi(m)*Z+.3];s([[M[0]-$[0],M[1]-$[1],M[2]-$[2]],[M[0]+q[0],M[1]+q[1],M[2]+q[2]],[M[0]+$[0],M[1]+$[1],M[2]+$[2]]],[g],[f]),s([[M[0]-$[0],M[1]-$[1],M[2]-$[2]],[M[0]+$[0],M[1]+$[1],M[2]+$[2]],[M[0]-q[0],M[1]-q[1],M[2]-q[2]]],[g],[f])}}return hr(t,i,U)}function T1(e){let B=PA(e),t=[],i=[],U=[];for(let s=0;s<5;s++){let n=(B()-.5)*.9,r=(B()-.5)*.7,A=.25+B()*.6,a=.12+B()*.17,d=(B()-.5)*.3,o=10,c=[[.035,0,0],[.03,A*.6,.15],[.03,A,.5],[a,A-.02,1],[a*.98,A+a*.18,.55],[a*.7,A+a*.55,.4],[a*.3,A+a*.74,.35],[0,A+a*.78,.35]];for(let p=0;p<c.length-1;p++)for(let l=0;l<o;l++){let x=l/o*6.283,h=(l+1)/o*6.283,[m,u,Z]=c[p],[I,M,R]=c[p+1],k=(q,g,f)=>[n+d*g+Wi(f)*q,g,r+oi(f)*q],$=p>3?.4+(p-3)*.25:p===2?-1:.1;for(let[q,g,f]of[[k(m,u,x),Z,x],[k(I,M,x),R,x],[k(m,u,h),Z,h],[k(m,u,h),Z,h],[k(I,M,x),R,x],[k(I,M,h),R,h]])t.push(...q),U.push(g),i.push(Wi(f),$,oi(f))}}return hr(t,i,U,"aS",1)}function wp(e){let B=PA(e),t=[],i=[];for(let U=0;U<6;U++){let s=(B()-.5)*.5,n=(B()-.5)*.4,r=.4+B()*1.1,A=.06+B()*.09,a=(B()-.5)*.9,d=(B()-.5)*.7,o=6,c=(p,l,x)=>[s+a*l+Wi(x)*p,l-.08,n+d*l+oi(x)*p];for(let p=0;p<o;p++){let l=p/o*6.283,x=(p+1)/o*6.283,h=[c(A*.8,0,l),c(A,r*.7,l),c(A*.8,0,x),c(A,r*.7,x)],m=c(0,r,0);for(let[u,Z]of[[h[0],0],[h[1],.7],[h[2],0],[h[2],0],[h[1],.7],[h[3],.7],[h[1],.7],[m,1],[h[3],.7]])t.push(...u),i.push(Z)}}return hr(t,null,i,"aS",1)}function V1(e){let B=[],t=[],i=[];for(let U=0;U<7;U++){let s=(e()-.5)*.5,n=(e()-.5)*.4,r=.7+e()*1.3,A=.022+e()*.022,a=e()*6.28,d=s,o=n;for(let c=0;c<4;c++){let p=c/4,l=(c+1)/4,x=s+oi(a+l*3)*.06,h=n+Wi(a+l*3)*.05,m=A*(1-p*.5)+0,u=A*(1-l*.82);B.push(d-m,-r*p,o,d+m,-r*p,o,x-u,-r*l,h,x-u,-r*l,h,d+m,-r*p,o,x+u,-r*l,h),i.push(p,p,l,l,p,l);for(let Z=0;Z<6;Z++)t.push(.2,.25,1);d=x,o=h}}return hr(B,t,i,"aT",1)}function Yp(e,B,t){let i=PA(77),U=e.man.dh,s=new Ut,n=new Qt,r=new mi,A=new F,a=new F,d=(v,z,y,H,Y={})=>{if(!y.length)return null;let nB=new Li(v,z,y.length);return y.forEach((T,V)=>{H(T,V),nB.setMatrixAt(V,s.compose(a,n,A))}),nB.receiveShadow=!0,nB.castShadow=!!Y.bong,nB.computeBoundingSphere(),nB.userData.tong=y.length,e.canh.add(nB),nB},o=H1(i,9,.5,.024),c=Bt(new QB({side:ht,roughness:.75}),{ten:"co-2",rim:.5,vDau:"attribute float aT; varying float vCao; varying vec3 vGoc; uniform vec3 uNguoi;",vTG:"vCao=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGoc=g0; float gi=sin(uT*1.7+g0.x*.5+g0.z*.4)*.5+sin(uT*3.9+g0.x*1.3)*.25; tgw.x+=(gi*.16*uGio+.05)*aT*aT; vec3 dn=g0-uNguoi; float dd=length(dn); if(dd<1.1) tgw.xyz+=normalize(dn+vec3(.001))*vec3(1.,.0,1.)*(1.1-dd)*.45*aT-vec3(0.,(1.1-dd)*.22*aT,0.);",fDau:"varying float vCao; varying vec3 vGoc; uniform sampler2D van;",u:{van:{value:t}},fMau:"float q=texture2D(van,vGoc.xz*.09+vGoc.y*.03).b; float hg=smoothstep(49.,54.,vGoc.y); vec3 k1=mix(vec3(.10,.26,.12),vec3(.01,.12,.17),hg), k2=mix(mix(vec3(.42,.72,.34),vec3(.80,.86,.42),q),mix(vec3(.05,.55,.60),vec3(.30,.90,.80),q),hg); diffuseColor.rgb=mix(k1,k2,vCao);",fSang:"totalEmissiveRadiance+=vec3(.05,.55,.62)*smoothstep(49.,54.,vGoc.y)*vCao*vCao*.5;",fCuoi:"outgoingLight*=mix(.55,1.,vCao);"}),p=new Map,l=[],x=[],h=[],m=[];for(let[v,z,y,H]of B){if(z>168||H<.25)continue;let Y=i();if(z<5&&Vp(v,y,VA.slice(0,2),.3))continue;let nB=z<50?1:z<106?2:3;if(nB===1&&Y<.006&&y<-2&&y>-8.5&&l.push([v,z,y]),nB===2&&(Y<.012&&(y<-1.4||y>.55)?x.push([v,z,y]):Y<.02&&y<-1.6&&h.push([v,z,y])),nB===3&&Y<.014&&y<-1.5&&m.push([v,z,y]),nB===3||y<-7.5||i()>(y>-2?.5:.3)*(nB===2?.7:1))continue;let T=LA(z/12);p.has(T)||p.set(T,[]),p.get(T).push([v,z,y])}for(let[v,z]of p)e.dai.push([d(o,c,z,([y,H,Y])=>{a.set(y+(i()-.5)*.25,H-.05,Y+(i()-.5)*.25),n.setFromEuler(r.set(0,i()*6.28,0));let nB=(.5+i()*.75)*(Y>.3?.62:1);A.set(nB,nB*(.8+i()*.5),nB)}),v*12]);e.dai2=[];let u=(v,z,y)=>{v&&(v.frustumCulled=!1,e.le.push(v),e.dai2.push([v,z,y]))},Z=(v,z)=>{let y=[];for(let H of v)y.every(Y=>dc(Y[0]-H[0],Y[1]-H[1],Y[2]-H[2])>z)&&y.push(H);return y};e.ho=[];let I=new Map,M=(v,z,y)=>LA(v)+LA(z/1.5)*1e3+LA(y)*1e6;for(let[v,z,y]of B)if(z<50){let H=M(v,z,y);I.set(H,(I.get(H)||0)+1)}let R=(v,z,y)=>{let H=0;for(let Y=-1;Y<2;Y++)for(let nB=-1;nB<2;nB++){let T=0;for(let V=-1;V<2;V++)T+=I.get(M(v+Y*1.1,z+V*1.5,y+nB))||0;T>2&&H++}return H},k=B.filter(([v,z,y,H])=>z>.4&&z<49&&y<-2.2&&y>-5.6&&H>.4&&v1(v)<19&&U.d(v,z+2)>.7).map(v=>[...v,R(...v)]).filter(v=>v[4]>=7).sort((v,z)=>z[4]-v[4]);for(let[v,z,y]of k)!(z<3&&v>2&&v<13&&y>-5.2)&&e.ho.every(H=>dc(H[0]-v,H[1]-z)>7)&&e.ho.push([v,z,y]);{let[v,z]=Ac(VA),[y,H]=Ac(Tp,.36,96),Y=Lp(t),nB=new ut,T=new CB(v,Y.da),V=new CB(z,Y.nuoc);T.castShadow=T.receiveShadow=V.receiveShadow=!0,nB.add(T,V),nB.userData.tong=1,e.canh.add(nB),u(nB,-20,14);let iB=[];e.ho.forEach(([rB,lB,EB],oB)=>{let JB=1.2+i()*.75;iB.push([rB,lB,EB,JB,(oB%2?1:-1)*JB*(.85+i()*.4),(i()-.5)*1.1])});let dB=([rB,lB,EB,oB,JB,XB])=>{a.set(rB,lB+.12*oB,EB+.5),n.setFromEuler(r.set(.15,XB,0)),A.set(JB,oB,oB)};u(d(y,Y.da,iB,dB,{bong:!0}),0,54),u(d(H,Y.nuoc,iB,dB),0,54),e.hoi=[...VA.map(([rB,lB,EB])=>[rB,lB,EB]),...e.ho]}let $=Bt(new QB({vertexColors:!0,side:ht,roughness:.85}),{ten:"hoa",rim:.55,vTG:"vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float gi=sin(uT*1.1+g0.x*.3)*.6+sin(uT*2.7+g0.x+position.y*2.)*.3; tgw.x+=gi*.03*uGio*position.y*position.y;",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(.26,.15,.18)*step(.4,diffuseColor.r);"}),q=Z(l,2.6).filter(([v,z,y])=>U.d(v,z+2.6)>.7&&e.ho.every(H=>dc(H[0]-v,H[1]-z,H[2]-y)>2.6));[5,11,23].forEach((v,z)=>u(d(E1(v),$,q.filter((y,H)=>H%3===z),([y,H,Y])=>{a.set(y,H-.1,Y),n.setFromEuler(r.set((i()-.5)*.1,i()*6.28,(i()-.5)*.12));let nB=.62+i()*.55;A.set(nB,nB,nB)},{bong:!0}),0,56));{let[v,z]=fe.rangkhon.map(Be),y=new ut,H=Bt(new QB({map:Ie(z),roughness:.3}),{ten:"rangto",rim:.9,u:{van:{value:t}},vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR; uniform sampler2D van; float g_h;",fMau:"vec4 vb=texture2D(van,vTG.xy*.05),vc=texture2D(van,vTG.xy*.17+.3); g_h=length((vTG.xy-vec2(-.6,205.5))/vec2(6.6,8.2))+(vb.b-.5)*.34+(vc.b-.5)*.12; if(vR.z>0.&&g_h<1.) discard; float soc=texture2D(van,vec2(vTG.x*.09,vTG.y*.006)).b; vec3 me=mix(vec3(.80,.75,.64),vec3(.95,.93,.87),smoothstep(.25,.75,soc)); me=mix(me,vec3(.86,.66,.36),smoothstep(.6,.9,vb.g)*.35); me=mix(me,vec3(.84,.63,.36),smoothstep(.95,.3,vR.y)*.6); me*=.86+.28*vc.b; if(vR.z>0.) me=mix(me,mix(vec3(.10,.04,.02),vec3(.52,.27,.08),vc.b),smoothstep(1.24,1.02,g_h)); diffuseColor.rgb=me;",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.07;"}),Y=new CB(ze(v),H);Y.scale.setScalar(21),Y.position.set(0,178.5,-13),Y.receiveShadow=!0;let nB=new CB(new zt(1,48,32),Bt(new QB({side:Lt,roughness:.42}),{ten:"hoctrong",rim:.25,u:{van:{value:t}},fDau:"uniform sampler2D van;",fMau:"vec4 vb=texture2D(van,vTG.xy*.045),vc=texture2D(van,vTG.xy*.15); diffuseColor.rgb=mix(vec3(.09,.035,.02),vec3(.46,.22,.08),vb.b*.6+vc.b*.4)*smoothstep(-18.,-9.,vTG.z);",fPhap:"normal=normalize(normal+vec3(vc.rg-.5,0.)*1.1);",fSang:"totalEmissiveRadiance+=vec3(.5,.13,.02)*smoothstep(.72,.95,vc.a)*.6;"}));nB.scale.set(9,10.4,7),nB.position.set(-.6,205.2,-9.5),y.add(Y,nB),y.userData.tong=1,e.canh.add(y),u(y,172,226)}let g=(v,z,y,H)=>Bt(new QB({roughness:.35,side:ht}),{ten:v,rim:.9,vDau:"attribute float aS; varying float vS; varying float vR;",vTG:"vS=aS; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vR=fract(sin(dot(g0.xy,vec2(12.9,78.2)))*437.5);",fDau:"varying float vS; varying float vR;",fMau:`vec3 ms=mix(vec3(${z}),vec3(${y}),step(.5,vR)); diffuseColor.rgb=mix(vec3(.10,.07,.20),ms,vS);`,fSang:`totalEmissiveRadiance+=ms*vS*vS*${H}*(.8+.2*sin(uT*1.7+vR*30.));`}),f=g("namnho",".08,.80,.90","1.,.22,.70","1.05"),K=g("tinhthe",".25,.80,1.",".72,.35,1.",".75"),N=g("than","1.,.26,.03","1.,.42,.06","1.5"),b=([v,z,y])=>{a.set(v,z-.05,y),n.setFromEuler(r.set(0,i()*6.28,(i()-.5)*.2));let H=(.55+i()*.8)*(y>0?.5:1);A.set(H,H,H)},O=Z(x,.9);[3,9].forEach((v,z)=>u(d(T1(v),f,O.filter((y,H)=>H%2===z),b),48,110)),u(d(wp(7),K,Z(h,1.2),b),48,110),u(d(wp(15),N,Z(m,1.4),b),104,172);let G=[];for(let v of e.man.khoi){if(v.m!==ZB&&v.m!==jt)continue;let[z,y,H,Y]=v.hop;if(y<12||y>104||H-z>30)continue;let nB=y>48?4:2.5;for(let T=z;T<H;T+=1/nB){let V=T+i()*.3,iB=y-1.5,dB=0;for(;U.d(V,iB)>.03&&dB++<60&&iB<Y;)iB+=.08;iB<Y&&U.d(V,iB+.5)<0&&G.push([V,iB+.12,(i()-.75)*2.4])}}let j=Bt(new QB({side:ht,roughness:.9}),{ten:"reu-2",rim:.5,vDau:"attribute float aT; varying float vC; varying float vGy;",vTG:"vC=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGy=g0.y; tgw.x+=(sin(uT*1.3+g0.x)*.5+sin(uT*2.9+g0.x*2.)*.25)*.13*uGio*aT*aT;",fDau:"varying float vC; varying float vGy;",fMau:"float hg=smoothstep(50.,54.,vGy); diffuseColor.rgb=mix(mix(vec3(.10,.24,.10),vec3(.42,.66,.32),vC),mix(vec3(.05,.05,.14),vec3(.10,.50,.55),vC),hg);",fSang:"totalEmissiveRadiance+=mix(vec3(.1,.9,1.),vec3(1.,.35,.85),step(.6,fract(vGy*.37)))*smoothstep(.55,1.,vC)*smoothstep(50.,54.,vGy)*1.3;"});u(d(V1(i),j,G,([v,z,y])=>{a.set(v,z,y),n.setFromEuler(r.set(0,i()*6.28,0));let H=.5+i()*.9;A.set(H,H,H)}),8,108),e.dem={co:B.length,cay:q.length,nam:O.length,day:G.length}}var Dp=e=>()=>(e=e*16807%2147483647)/2147483647;async function Bl(e){return new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}function L1(e,B){let t={ten:"da",rim:.75,u:{van:{value:e}},vDau:"attribute vec2 aDa; attribute vec4 aVl; attribute vec2 aVk; varying float vAo,vDo,vLoi,vPhong; varying vec4 vVl; varying vec3 vNg; uniform vec4 uDau[6]; uniform float uRung;",vThan:`vAo=aDa.x; vVl=aVl; vDo=aVk.x; vLoi=aVk.y; vNg=normal;
 vPhong=0.; vec3 pw=(modelMatrix*vec4(position,1.)).xyz; for(int i=0;i<6;i++){ vec4 d=uDau[i]; if(d.z<=0.) continue; float r=length(vec3(pw.xy-d.xy,pw.z*.7)); float k=exp(-r*r*1.1)*d.z; vPhong=max(vPhong,k); } float mach=vDo*(.5+.5*sin(uT*3.2)); transformed+=normal*(vPhong*(.2+.07*sin(uT*46.)*smoothstep(.45,1.,vPhong))+mach*.06);`,fDau:`varying float vAo,vDo,vLoi,vPhong; varying vec4 vVl; varying vec3 vNg; uniform sampler2D van; uniform float uTuyet; vec4 g_a,g_b,g_c,g_vl; vec3 g_n; float g_tuyet,g_co;
 vec4 ba(sampler2D t, vec3 p, vec3 n, float s){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; return texture2D(t,p.zy*s)*w.x+texture2D(t,p.xz*s)*w.y+texture2D(t,p.xy*s)*w.z; }`,fMau:`vec3 n0=normalize(vNg); g_a=ba(van,vTG,n0,.075); g_b=ba(van,vTG+3.,n0,.31); g_c=ba(van,mat3(.80,.60,0.,-.60,.80,0.,.28,.0,.96)*(vTG+vec3(g_b.b,g_b.r,g_b.g)*.55),n0,.83); g_n=vec3(g_b.rg-.5,0.)*1.1+vec3(g_a.rg-.5,0.)*.8; float y=vTG.y; g_vl=smoothstep(.34,.66,vVl+(vec4(g_b.b,g_b.r,g_b.g,g_b.b)-.5)*.55); g_n+=vec3(g_c.rg-.5,0.)*1.15*(1.-max(max(g_vl.y*.7,g_vl.z),max(vDo,vLoi)));
 float lop=texture2D(van,vec2(vTG.x*.006+vTG.z*.01,y*.055+g_a.b*.09)).b; vec3 d1=vec3(.62,.37,.19),d2=vec3(.47,.26,.135),d3=vec3(.78,.53,.31); vec3 da=mix(d2,d1,smoothstep(.3,.62,lop)); da=mix(da,d3,smoothstep(.62,.86,lop)*.8); da*=.72+.55*g_a.b; da*=.88+.24*g_b.b; da*=.93+.14*g_c.b; da*=.9+.2*g_c.a; da*=1.+clamp((g_c.g-g_c.r)*.55,-.16,.16); float toa=smoothstep(35.,75.,y); da=mix(da,da*vec3(.95,.76,.78),toa); da=mix(da,mix(vec3(dot(da,vec3(.33))),da,.5)*vec3(.78,.9,1.12),smoothstep(94.,116.,y)*(1.-smoothstep(150.,170.,y)*.6));
 vec3 den=mix(vec3(.045,.05,.068),vec3(.105,.115,.15),g_a.b)*(.75+.5*g_b.b); den=mix(den,vec3(.15,.13,.24),.22*smoothstep(.5,.9,lop)); vec3 bang=mix(vec3(.36,.66,.83),vec3(.75,.92,.98),smoothstep(.25,.8,g_a.b*.6+g_b.b*.4));
 float vach=texture2D(van,vec2(vTG.x*.32+vTG.z*.2,y*.012)).b; vec3 men=mix(vec3(.84,.80,.71),vec3(.91,.89,.84),smoothstep(.3,.7,vach)); men=mix(men,vec3(.86,.68,.36),smoothstep(.66,.95,g_a.b)*.3); men=mix(men,vec3(.8,.62,.35),(1.-smoothstep(156.,164.,y))*.5); vec3 sau=mix(vec3(.10,.045,.022),vec3(.34,.17,.06),smoothstep(.3,.75,g_b.b*.35+g_a.b*.25+texture2D(van,vTG.xy*.021+.3).b*.4));
 vec3 kc=da; kc=mix(kc,den,g_vl.x); kc=mix(kc,bang,g_vl.y); kc=mix(kc,men,g_vl.z); kc=mix(kc,sau,g_vl.w); vec3 thit=mix(vec3(.62,.12,.11),vec3(.86,.29,.25),g_a.b); kc=mix(kc,thit,max(vDo,vLoi));
 float mem=1.-max(max(g_vl.x,g_vl.y),max(max(g_vl.z,g_vl.w),max(vDo,vLoi))); g_co=smoothstep(.52,.8,n0.y+(g_b.b-.5)*.5)*mem*(1.-smoothstep(92.,106.,y)); vec3 co=mix(vec3(.13,.24,.045),vec3(.36,.47,.10),g_b.b); co=mix(co,co*vec3(1.05,.82,.6),toa*.7); kc=mix(kc,co,g_co); float reu=smoothstep(.55,.8,g_a.b)*smoothstep(-.2,.6,n0.y)*mem*(1.-smoothstep(90.,110.,y)); kc=mix(kc,vec3(.23,.29,.09),reu*.55);
 g_tuyet=smoothstep(.36,.62,n0.y+(g_b.b-.5)*.45)*(1.-max(g_vl.z,max(g_vl.w,max(vDo,vLoi))))*smoothstep(98.,110.,y)*(1.-smoothstep(150.,158.,y))*smoothstep(.3,.6,vAo); kc=mix(kc,vec3(.86,.93,1.),g_tuyet);
 kc*=1.-.4*smoothstep(-1.5,-3.1,vTG.z)*smoothstep(.15,.7,n0.z)*(1.-max(g_vl.z,g_vl.w)); float ps=smoothstep(.02,.75,vPhong+(g_b.b-.5)*.25*step(.02,vPhong)); kc=mix(kc,mix(vec3(.75,.16,.12),vec3(.95,.09,.07),ps),ps*.9); float kh=mix(.42,1.,smoothstep(.2,.95,vAo)); kc*=mix(vec3(kh)*mix(vec3(1.05,.8,.72),vec3(1.),kh),vec3(1.),.12); diffuseColor.rgb=kc;`,fNham:"roughnessFactor=mix(.92,.34+g_b.b*.3,g_vl.x); roughnessFactor=mix(roughnessFactor,.14+g_b.b*.2,g_vl.y); roughnessFactor=mix(roughnessFactor,.2+g_a.b*.22,g_vl.z); roughnessFactor=mix(roughnessFactor,.32,g_vl.w); roughnessFactor=mix(roughnessFactor,.3,max(vDo,vLoi)); roughnessFactor=mix(roughnessFactor,.75,g_tuyet); roughnessFactor=mix(roughnessFactor,.45,smoothstep(.1,.8,vPhong));",fPhap:"float pm=mix(1.,.35,max(g_vl.z,g_tuyet)); normal=normalize(normal+(viewMatrix*vec4(g_n.x,g_n.y,g_n.x*.6,0.)).xyz*pm);",fSang:"totalEmissiveRadiance+=vec3(1.,.12,.05)*pow(max(vPhong,0.),1.6)*(.75+.35*sin(uT*30.))*1.25; totalEmissiveRadiance+=vec3(.8,.1,.06)*vDo*(.12+.14*(.5+.5*sin(uT*3.2))); totalEmissiveRadiance+=g_vl.y*vec3(.05,.2,.32)*.55*(1.-g_tuyet); totalEmissiveRadiance+=g_vl.z*vec3(.05,.035,.03); totalEmissiveRadiance+=g_vl.w*vec3(.35,.13,.02)*smoothstep(.7,.95,g_b.b)*.5;",fCuoi:"outgoingLight*=mix(.5,1.,smoothstep(.0,.75,vAo));"};return B?.so===2&&Qp(t,B),Bt(new QB({roughness:.92,metalness:0}),t)}var QA=class{constructor(B,t,i,U){this.canh=B,this.man=U;let s=new DataView(t),n=8,r=s.getUint32(0,!0),A=s.getFloat32(4,!0);this.vl=L1(i,U),this.manh=[],this.dai=[],this.thong=[],this.le=[];let a=[];for(let d=0;d<r;d++){let o=s.getFloat32(n,!0),c=s.getFloat32(n+4,!0),p=s.getFloat32(n+8,!0),l=s.getUint32(n+12,!0),x=s.getUint32(n+16,!0);n+=20;let h=new FU(new Uint16Array(t,n,l*6),6),m=new FU(new Int8Array(t,n,l*12),12),u=new FU(new Uint8Array(t,n,l*12),12),Z=new Float32Array(l*3),I=new Int8Array(l*4),M=new Float32Array(l*2),R=new Float32Array(l);for(let g=0;g<l;g++){Z[g*3]=(h.array[g*6]/800-2)*A,Z[g*3+1]=(h.array[g*6+1]/800-2)*A,Z[g*3+2]=(h.array[g*6+2]/800-2)*A,I[g*4]=m.array[g*12+8],I[g*4+1]=m.array[g*12+9],I[g*4+2]=m.array[g*12+10],M[g*2]=u.array[g*12+6]/255,M[g*2+1]=u.array[g*12+7],R[g]=u.array[g*12+11];let f=I[g*4+1]/127,K=M[g*2+1];f>.8&&K===ZB&&R[g]===0&&a.push([Z[g*3]+o,Z[g*3+1]+c,Z[g*3+2]+p,M[g*2]])}n+=l*12;let k=new Uint16Array(t.slice(n,n+x*2));n+=x*2,n+=(4-x*2%4)%4;let $=new dt;$.setAttribute("position",new nt(Z,3)),$.setAttribute("normal",new nt(I,4,!0)),$.setAttribute("aDa",new nt(M,2));{let g=new Float32Array(l*6),f=new Uint16Array(l);for(let G=0;G<l;G++){let j=M[G*2+1],v=j===jt?0:j===ni?1:j===Bi?2:j===Kt?3:j===Xi?4:-1;v>=0&&(g[G*6+v]=1),R[G]===1&&(g[G*6+5]=1)}for(let G=0;G<x;G+=3)f[k[G]]+=2,f[k[G+1]]+=2,f[k[G+2]]+=2;for(let G=0;G<2;G++){let j=new Float32Array(l*6);for(let v=0;v<x;v+=3){let z=k[v]*6,y=k[v+1]*6,H=k[v+2]*6;for(let Y=0;Y<6;Y++){let nB=g[z+Y],T=g[y+Y],V=g[H+Y];j[z+Y]+=T+V,j[y+Y]+=nB+V,j[H+Y]+=nB+T}}for(let v=0;v<l;v++)for(let z=0;z<6;z++)j[v*6+z]=g[v*6+z]*.35+(f[v]?j[v*6+z]/f[v]:g[v*6+z])*.65;g=j}let K=new Float32Array(l*4),N=new Float32Array(l*4);for(let G=0;G<l;G++)N[G*4]=I[G*4]/127,N[G*4+1]=I[G*4+1]/127,N[G*4+2]=I[G*4+2]/127,N[G*4+3]=M[G*2];for(let G=0;G<x;G+=3){let j=k[G]*4,v=k[G+1]*4,z=k[G+2]*4;for(let y=0;y<4;y++)K[j+y]+=N[v+y]+N[z+y],K[v+y]+=N[j+y]+N[z+y],K[z+y]+=N[j+y]+N[v+y]}for(let G=0;G<l;G++){let j=G*4,v=Math.hypot(K[j],K[j+1],K[j+2])||1,z=(N[j]*K[j]+N[j+1]*K[j+1]+N[j+2]*K[j+2])/v,y=f[G]?K[j+3]/f[G]:N[j+3];if(z<.45)for(let H=0;H<3;H++)I[j+H]=K[j+H]/v*127;Math.abs(y-N[j+3])>.22&&(M[G*2]=y)}let b=new Uint8Array(l*4),O=new Uint8Array(l*2);for(let G=0;G<l;G++){for(let j=0;j<4;j++)b[G*4+j]=g[G*6+j]*255;O[G*2]=g[G*6+4]*255,O[G*2+1]=g[G*6+5]*255}$.setAttribute("aVl",new nt(b,4,!0)),$.setAttribute("aVk",new nt(O,2,!0))}$.setIndex(new nt(k,1)),$.computeBoundingSphere(),$.computeBoundingBox();let q=new CB($,this.vl);q.position.set(o,c,p),q.castShadow=q.receiveShadow=!0,q.matrixAutoUpdate=!1,q.updateMatrix(),B.add(q),this.manh.push(q)}U.so===2?Yp(this,a,i):this.trong(a,i)}trong(B,t){let i=Dp(77),U=this.man.dh,n=((R,k,$)=>{let q=[],g=[],f=[];for(let N=0;N<R;N++){let b=i()*6.28,O=i()*.17,G=Math.cos(b)*O,j=Math.sin(b)*O,v=i()*6.28,z=k*(.55+i()*.6),y=.35+i()*.5,H=Math.cos(v),Y=Math.sin(v),nB=$*(.7+i()*.5),T=G,V=0,iB=j,dB=nB;for(let rB=1;rB<=3;rB++){let lB=rB/3,EB=G+H*y*z*lB*lB*.7,oB=j+Y*y*z*lB*lB*.7,JB=z*lB*(1-y*.22*lB),XB=nB*(1-lB*lB);q.push(T-Y*dB,V,iB+H*dB,T+Y*dB,V,iB-H*dB,EB-Y*XB,JB,oB+H*XB,EB-Y*XB,JB,oB+H*XB,T+Y*dB,V,iB-H*dB,EB+Y*XB,JB,oB-H*XB);let BB=(rB-1)/3;f.push(BB,BB,lB,lB,BB,lB);for(let cB=0;cB<6;cB++)g.push(H*.35,1,Y*.35+.35);T=EB,V=JB,iB=oB,dB=XB}}let K=new dt;return K.setAttribute("position",new FB(q,3)),K.setAttribute("normal",new FB(g,3)),K.setAttribute("aT",new FB(f,1)),K})(9,.5,.022),r=Bt(new QB({side:ht,roughness:.75}),{ten:"co",rim:.5,vDau:"attribute float aT; varying float vCao; varying vec3 vGoc; uniform vec3 uNguoi;",vTG:"vCao=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGoc=g0; float gi=sin(uT*1.7+g0.x*.5+g0.z*.4)*.5+sin(uT*3.9+g0.x*1.3)*.25; tgw.x+=(gi*.16*uGio+.05)*aT*aT; vec3 dn=g0-uNguoi; float dd=length(dn); if(dd<1.1) tgw.xyz+=normalize(dn+vec3(.001))*vec3(1.,.0,1.)*(1.1-dd)*.45*aT-vec3(0.,(1.1-dd)*.22*aT,0.);",fDau:"varying float vCao; varying vec3 vGoc; uniform sampler2D van;",u:{van:{value:t}},fMau:"float q=texture2D(van,vGoc.xz*.09+vGoc.y*.03).b; vec3 k1=mix(vec3(.06,.13,.02),vec3(.12,.17,.03),q), k2=mix(vec3(.30,.47,.09),vec3(.58,.60,.16),q); vec3 kk=mix(k1,k2,vCao); kk=mix(kk,kk*vec3(1.12,.78,.55),smoothstep(35.,75.,vGoc.y)*.75); kk=mix(kk,vec3(.72,.83,.9)*(.45+.55*vCao),smoothstep(96.,106.,vGoc.y)); diffuseColor.rgb=kk;",fCuoi:"outgoingLight*=mix(.55,1.,vCao);"}),A=new Ut,a=new Qt,d=new mi,o=new F,c=new F,p=new Map;this.dai=[];let l=[];for(let[R,k,$,q]of B){if(k>104||q<.25)continue;let g=i();if((g<.0045&&$<-1.8&&$>-8.5&&k<100||g<.002&&$<-2.2&&k>=100)&&l.push([R,k,$]),$<-7.5||i()>($>-2?.5:.3))continue;let f=Math.floor(k/12);p.has(f)||p.set(f,[]),p.get(f).push([R,k,$])}for(let[R,k]of p){let $=new Li(n,r,k.length);k.forEach(([q,g,f],K)=>{c.set(q+(i()-.5)*.25,g-.05,f+(i()-.5)*.25),a.setFromEuler(d.set(0,i()*6.28,0));let N=(.5+i()*.75)*(f>.3?.62:1);o.set(N,N*(.8+i()*.5),N),$.setMatrixAt(K,A.compose(c,a,o))}),$.receiveShadow=!0,$.computeBoundingSphere(),$.userData.tong=k.length,this.canh.add($),this.dai.push([$,R*12])}let x=R=>{let k=Dp(R),$=[],q=[],g=[],f=(G,j,v,z,y,H,Y,nB,T)=>{$.push(...G,...j,...v),g.push(...z,...y,...H);for(let V=0;V<3;V++)q.push(Y,nB,T)},K=[.16,.085,.045],N=(k()-.5)*.3;for(let G=0;G<7;G++){let j=G/7*6.283,v=(G+1)/7*6.283,z=.09;f([Math.cos(j)*z,-.3,Math.sin(j)*z],[N,3.6,0],[Math.cos(v)*z,-.3,Math.sin(v)*z],K,K,K,Math.cos(j+.4),.2,Math.sin(j+.4))}let b=8;for(let G=0;G<b;G++){let j=G/(b-1),v=.75+j*2.75,z=(1.25*(1-j)+.16)*(.9+k()*.25),y=11-Math.floor(j*4),H=N*v/3.6;for(let Y=0;Y<y;Y++){let nB=(Y+k()*.5)/y*6.283+G,T=z*(.8+k()*.35),V=.34*(1-j*.5)+.05,iB=Math.cos(nB),dB=Math.sin(nB),rB=[H,v+.16,0],lB=[H+iB*T*.55-dB*V,v-T*.1-.03,dB*T*.55+iB*V],EB=[H+iB*T*.55+dB*V,v-T*.1-.03,dB*T*.55-iB*V],oB=[H+iB*T,v-T*.34-.1,dB*T],JB=[H+iB*T*.6,v-T*.02+.05,dB*T*.6],XB=[.05,.12,.06],BB=[.09,.2,.08],cB=[.2,.34,.11],AB=[iB*.6,.75,dB*.6];f(rB,lB,JB,XB,BB,BB,AB[0]-dB*.35,AB[1],AB[2]+iB*.35),f(rB,JB,EB,XB,BB,BB,AB[0]+dB*.35,AB[1],AB[2]-iB*.35),f(lB,oB,JB,BB,cB,BB,AB[0]-dB*.35,AB[1],AB[2]+iB*.35),f(JB,oB,EB,BB,cB,BB,AB[0]+dB*.35,AB[1],AB[2]-iB*.35)}}let O=new dt;return O.setAttribute("position",new FB($,3)),O.setAttribute("normal",new FB(q,3)),O.setAttribute("color",new FB(g,3)),O},h=Bt(new QB({vertexColors:!0,side:ht,roughness:.85}),{ten:"thong",rim:.45,vDau:"varying float vNy; varying float vGy;",vTG:"vNy=normal.y; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGy=g0.y; float gi=sin(uT*1.1+g0.x*.3)*.6+sin(uT*2.7+g0.x+position.y)*.3; tgw.x+=gi*.022*uGio*position.y*position.y;",fDau:"varying float vNy; varying float vGy;",fMau:"diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.5,.85,.6),smoothstep(35.,75.,vGy)*.6); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.92,1.),smoothstep(96.,108.,vGy)*smoothstep(.55,.8,vNy)*step(.1,diffuseColor.g)*.85);"}),m=[];for(let R of l)m.every(k=>Math.hypot(k[0]-R[0],k[1]-R[1],k[2]-R[2])>1.7)&&U.d(R[0],R[1]+2.6)>.6&&m.push(R);this.thong=[],[3,8,19].forEach((R,k)=>{let $=m.filter((g,f)=>f%3===k),q=new Li(x(R),h,$.length);$.forEach(([g,f,K],N)=>{c.set(g,f-.1,K),a.setFromEuler(d.set((i()-.5)*.12,i()*6.28,(i()-.5)*.14));let b=.55+i()*.85;o.set(b*(.9+i()*.3),b*(.9+i()*.4),b),q.setMatrixAt(N,A.compose(c,a,o))}),q.castShadow=q.receiveShadow=!0,q.frustumCulled=!1,this.canh.add(q),this.thong.push(q)});let u=()=>{let R=[],k=[],$=[];for(let g=0;g<7;g++){let f=(i()-.5)*.5,K=(i()-.5)*.4,N=.7+i()*1.3,b=.03+i()*.03,O=i()*6.28,G=f,j=K;for(let v=0;v<4;v++){let z=v/4,y=(v+1)/4,H=f+Math.sin(O+y*3)*.06,Y=K+Math.cos(O+y*3)*.05,nB=b*(1-z*.7),T=b*(1-y*.85);R.push(G-nB,-N*z,j,G+nB,-N*z,j,H-T,-N*y,Y,H-T,-N*y,Y,G+nB,-N*z,j,H+T,-N*y,Y),$.push(z*N,z*N,y*N,y*N,z*N,y*N);for(let V=0;V<6;V++)k.push(.2,.25,1);G=H,j=Y}}let q=new dt;return q.setAttribute("position",new FB(R,3)),q.setAttribute("normal",new FB(k,3)),q.setAttribute("aT",new FB($,1)),q},Z=[];for(let R of this.man.khoi){if(R.m!==ZB&&R.m!==jt||R.loi)continue;let[k,$,q,g]=R.hop;if($<12||$>100||q-k>30)continue;let f=$>40?5:2;for(let K=k;K<q;K+=1/f){let N=K+i()*.3,b=$-1.5,O=0;for(;U.d(N,b)>.03&&O++<60&&b<g;)b+=.08;b<g&&U.d(N,b+.5)<0&&Z.push([N,b+.12,(i()-.75)*2.4])}}let I=Bt(new QB({side:ht,roughness:.9}),{ten:"reu",rim:.5,vDau:"attribute float aT; varying float vC; varying float vGy;",vTG:"vC=aT; vec3 g0=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vGy=g0.y; tgw.x+=(sin(uT*1.3+g0.x)*.5+sin(uT*2.9+g0.x*2.)*.25)*.09*uGio*aT*aT;",fDau:"varying float vC; varying float vGy;",fMau:"diffuseColor.rgb=mix(vec3(.10,.15,.03),vec3(.36,.42,.12),clamp(vC*.7,0.,1.)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.2,.85,.6),smoothstep(35.,75.,vGy)*.6);"}),M=this.reu=new Li(u(),I,Z.length);Z.forEach(([R,k,$],q)=>{c.set(R,k,$),a.setFromEuler(d.set(0,i()*6.28,0));let g=.5+i()*.9;o.set(g,g,g),M.setMatrixAt(q,A.compose(c,a,o))}),M.frustumCulled=!1,M.receiveShadow=!0,this.canh.add(M),this.dem={co:B.length,thong:m.length,reu:Z.length}}get cay(){return[...this.dai.map(B=>B[0]),...this.thong,...this.le,...this.reu?[this.reu]:[]]}mot(B,t){for(let[i,U,s]of this.dai2||[])i.visible=B>U-13&&B<s+13;for(let[i,U]of this.dai)i.visible=Math.abs(U+6-B)<24,i.count=Math.floor(i.userData.tong*t);for(let i of this.manh)i.visible=Math.abs(i.position.y+8-B)<34}};var tl=self.__B["nui-bin.bin"];var{sin:Ls,cos:il,min:cc,max:DU,hypot:w1,exp:Q1,PI:hc}=Math,YA=class e{static async tao(B,t){let i=new e;return await i.dung(B,t),i}async dung(B,t){this.man=B;let i=this.r=new yA({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});i.shadowMap.enabled=!0,i.shadowMap.type=TU,i.toneMapping=se,i.outputColorSpace=yU,i.info.autoReset=!1;let U=this.S=new xU;this.cam=new Ni(40,1,.5,2400),this.van=jp(256),this.troi=new or(U),this.den=new Qn(16777215,3),this.den.castShadow=!0,this.datBong(2048),U.add(this.den,this.den.target),this.vom=new Pn(16777215,8947848,1),U.add(this.vom),await this.dungNui(B),this.hk=new vA(i),this.vt={vt:new pB,k:0},this.c={x:B.dau[0],y:B.dau[1],z:19,lx:0,ly:0,rung:0,nx:0,ny:0,lac:0,xa:1},this.dongBo=[],this.net=1,this.muc=1,this.lamMoiTruong()}async dungNui(B){this.man=B,this.troi.so=B.so,this.goc=new ut,this.S.add(this.goc),this.nui=new QA(this.goc,await Bl(B.so===2?Be(fe.nui):tl),this.van,B)}async doiNui(B){this.goc.traverse(t=>{t.geometry?.dispose(),t.dispose?.();for(let i of t.material?[].concat(t.material):[])i.map?.dispose(),i.dispose()}),this.S.remove(this.goc),this.mt.forEach(t=>t.dispose()),await this.dungNui(B),this.lamMoiTruong(),Object.assign(this.c,{x:B.dau[0],y:B.dau[1],xa:1,rung:0})}async nap(){let B=performance.now(),t=this.r,i=new Yt(64,64,{type:Ri}),U=[];this.S.environment=this.mt[0],this.S.traverse(s=>{(s.isMesh||s.isPoints||s.isSprite||s.isLine)&&U.push(s)});try{t.setRenderTarget(i);let s=t.compileAsync(this.S,this.cam);t.setRenderTarget(null),await Promise.race([s,new Promise(n=>setTimeout(n,6e3))])}catch(s){console.warn(s)}this.tNap0=performance.now()-B|0;for(let s=0;s<U.length;s+=14){let n=new Set(U.slice(s,s+14)),r=[];this.S.traverse(A=>{A.isLight||(r.push([A,A.visible,A.frustumCulled]),A.visible=!U.includes(A)||n.has(A),A.frustumCulled=!1)});try{t.setRenderTarget(i),t.render(this.S,this.cam)}finally{for(let[A,a,d]of r)A.visible=a,A.frustumCulled=d;t.setRenderTarget(null)}await new Promise(A=>setTimeout(A,0))}i.dispose(),this.tNap=[performance.now()-B|0,U.length]}datBong(B){let t=this.den.shadow;t.mapSize.set(B,B),t.map?.dispose(),t.map=null;let i=t.camera;i.left=-24,i.right=24,i.top=20,i.bottom=-20,i.near=1,i.far=120,t.bias=-6e-4,t.normalBias=.06,t.radius=3,i.updateProjectionMatrix()}lamMoiTruong(){let B=new Ts(this.r);this.mt=[20,75,130,195].map(t=>{let i=new xU,U=new or(i,this.troi.so);U.bien.visible=!1,U.nui.forEach(n=>n[0].visible=!1),U.mot({position:new F(0,t,0)},t,0);let s=new CB(new zt(500,24,12,0,6.3,hc/2,hc/2),new ee({color:U.t.suong.clone().lerp(U.t.hD,.4),side:Lt}));return s.position.y=-4,i.add(s),B.fromScene(i,.02,.5,1200).texture}),B.dispose()}co(B,t,i){this.w=B,this.h=t,this.r.setPixelRatio(1);let U=DU(2,Math.round(B*i)),s=DU(2,Math.round(t*i));this.r.setSize(U,s,!1),this.hk.co(U,s),this.cam.aspect=B/t,this.cam.updateProjectionMatrix(),this.tl=i}khoangCach(){let B=this.w/this.h;return(B>1.2?13.6:DU(13.6,11.5/B))/2/Math.tan(this.cam.fov*hc/360)}may(B,t,i){let U=this.c,s=x=>1-Q1(-t*x),n=B.x+DU(-2.6,cc(2.6,B.vx*.16))+(i.nhinMay?.[0]||0)*1.5,r=B.y+1.1+DU(-3.4,cc(1.6,B.vy*.11))+(i.nhinMay?.[1]||0)*1.5;i.toi&&(n=i.toi[0],r=i.toi[1]);let A=i.nhanh||1;U.x+=(n-U.x)*s(4.2*A),U.y+=(r-U.y)*s((B.vy<-12?7:4.2)*A);let a=i.xa||1;U.xa+=(a-U.xa)*s(1.8),U.rung=DU(0,U.rung-t*2.4);let d=this.khoangCach()*U.xa,o=U.rung*U.rung*.5,c=pt.uT.value;U.lac+=((i.lac??Ls(B.y*.05)*.16)-U.lac)*s(.8);let p=(Ls(c*47)+Ls(c*31.3))*o*.4,l=(il(c*53)+Ls(c*37.1))*o*.4;if(this.cam.position.set(U.x+Ls(U.lac)*d+p,U.y+(i.cao??1.7)+l,il(U.lac)*d),this.cam.lookAt(U.x+p*.6,U.y+l*.6,0),this.cam.rotateZ(Ls(c*.23)*.004+p*.012),i.dat){let[x,h,m]=i.dat.p,[u,Z,I]=i.dat.n,M=this.khoangCach()*.05;this.cam.position.set(x+p*M,h+l*M,m),this.cam.lookAt(u+p*M,Z+l*M,I),U.x=x,U.y=h}this.cam.updateMatrixWorld(),pt.uCam.value.copy(this.cam.position)}mot(B,t,i={}){pt.uT.value+=t,this.may(B,t,i);let U=this.c.y,s=this.troi.mot(this.cam,U,t);pt.uMat.value*=i.suong??1,this.hk.cuoi.uniforms.moXa.value=i.moXa??1,this.hk.cuoi.uniforms.moGan.value=i.moGan??1,pt.uNguoi.value.set(B.x,B.y-.4,0),this.den.color.copy(s.den),this.den.intensity=s.kDen,this.den.target.position.set(this.c.x,this.c.y,-2),this.den.position.copy(this.den.target.position).addScaledVector(s.dDen,60),this.vom.color.copy(s.hT),this.vom.groundColor.copy(s.hD),this.vom.intensity=s.kH;let n=cc(3,Math.round(s.chang));this.S.environment=this.mt[n],this.S.environmentIntensity=.55;let r=this.hk.cuoi.uniforms;r.phoi.value=s.phoi,r.nang.value.copy(s.nang),r.ha.value.copy(s.ha),r.toi.value=i.den||0,r.tia2.value.copy(s.mt);let A=this._v=this._v||new F;A.copy(s.dMT).multiplyScalar(800).add(this.cam.position).project(this.cam),this.vt.vt.set(A.x*.5+.5,A.y*.5+.5),this.vt.k=A.z<1?s.tia*DU(0,1.5-w1(A.x,A.y)*.55):0,this.an||this.nui.mot(U,this.net);for(let a of this.dongBo)a(B,t,i);this.r.info.reset(),this.hk.ve(this.S,this.cam,this.vt)}};var{sin:Xt,cos:_i,min:Ps,max:pr,abs:SU,PI:Wt,exp:el,hypot:pc,atan2:DA}=Math;function Y1(e){let B=0,t=0;for(let a of e)B+=a.attributes.position.count,t+=a.index.count;let i=new Float32Array(B*3),U=new Float32Array(B*3),s=new Uint32Array(t),n=0,r=0;for(let a of e){i.set(a.attributes.position.array,n*3),U.set(a.attributes.normal.array,n*3);for(let d=0;d<a.index.count;d++)s[r+d]=a.index.array[d]+n;n+=a.attributes.position.count,r+=a.index.count}let A=new dt;return A.setAttribute("position",new nt(i,3)),A.setAttribute("normal",new nt(U,3)),A.setIndex(new nt(s,1)),A}function id(e,B,t,i=.5,U=0){let s=new Ne(2,2,2,8,8,8),n=s.attributes.position;for(let r=0;r<n.count;r++){let A=n.getX(r),a=n.getY(r),d=n.getZ(r),o=4.2,c=(SU(A)**o+SU(a)**o+SU(d)**o)**(1/o),p=pr(SU(A),SU(a),SU(d));A*=p/c,a*=p/c,d*=p/c;let l=(a+1)/2,x=.82+.18*Xt(Ps(1,l*1.15)*Wt*.62)-U*l*l;n.setXYZ(r,A*e*.5*x,l*B,d*t*.5*(x-l*l*.18))}return s.computeVertexNormals(),new dt().copy(s)}var D1=()=>Bt(new QB({color:16774882,roughness:.16,envMapIntensity:1.5}),{ten:"menrang",rim:1.1,fSang:"totalEmissiveRadiance+=vec3(.16,.14,.11);"}),B$=(e=16740230)=>Bt(new QB({color:e,roughness:.24,envMapIntensity:1.3}),{ten:"loi",rim:1.2,fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.13;"}),lc={nhua:{l:16740230,r:16774882,n:10,chi:["#9edbd1","#fffffa",0,.021]},tho:{l:16754884,r:16777215,n:8,chi:["#ff9a3d","#ffe0b0",0,.027]},ca:{l:5997736,r:15924223,n:9,chi:["#5d7388","#d8ecff",0,.03]},ma:{l:7212070,r:16182746,n:10,chi:["#7d0a20","#ff5a5a",0,.024]},cot:{l:14692392,r:16777215,n:8,chi:["#8b98a8","#ffffff",1,.1]},vang:{l:8068920,r:16762429,n:10,chi:["#a8690c","#ffe487",2,.055]}},$e=(e,B,t={},i={})=>Bt(new QB({color:B,roughness:.5,...t}),{ten:e,rim:1,...i}),fi=(e,B,t=0,i=0,U=0,s)=>{let n=new CB(e,B);return n.position.set(t,i,U),s&&n.rotation.set(...s),n.castShadow=!0,n},Ul=(e,B,t,i=0)=>{let U=new js(.5,1,4,3).rotateY(Wt/4),s=U.attributes.position;for(let n=0;n<s.count;n++){let r=s.getY(n)+.5;s.setXYZ(n,s.getX(n)*e*1.42*(1+.25*Xt(r*Wt)),r*B,s.getZ(n)*t*1.42-i*r*r)}return U.computeVertexNormals(),U},t$=(e,B)=>{let t=new js(.5,1,14,6),i=t.attributes.position;for(let U=0;U<i.count;U++){let s=i.getY(U)+.5;i.setXYZ(U,i.getX(U)*e*(1+.5*Xt(s*Wt*.9)),s*B,i.getZ(U)*e-.05*s*s)}return t.computeVertexNormals(),t},mc=(e,B=.02)=>{let t=new $U;t.moveTo(...e[0]);for(let i=1;i<e.length;i++)e[i].length===4?t.quadraticCurveTo(...e[i]):t.lineTo(...e[i]);return new vU(t,{depth:B,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10}).translate(0,0,-B/2)},ws=()=>mc([[0,0],[.12,.3,.42,.34],[.5,.2,.62,.02],[.48,.08,.42,-.06],[.34,.04,.24,-.12],[.16,-.02,.02,-.12],[0,0]],.012),uc=e=>{let B=new ut,t=fi(new ke(.022,.022,.2,10).rotateZ(Wt/2),e,-.1,0,0),i=new Ue(.075,.024,8,20);return B.add(t,fi(i,e,-.2,.085,0,[0,Wt/2,0]),fi(i,e,-.2,-.085,0,[0,Wt/2,0])),B},kc=(e,B,t=.15)=>{let i=new ut,U=7,s=[],n=[];for(let A=0;A<=U*2;A++){let a=A/(U*2)*2*Wt,d=A%2?.15:.075,o=A%2?1.16:1.04;s.push(_i(a)*t,0,Xt(a)*t,_i(a)*t*o,d,Xt(a)*t*o),A<U*2&&n.push(A*2,A*2+1,A*2+2,A*2+2,A*2+1,A*2+3)}let r=new dt;r.setAttribute("position",new FB(s,3)),r.setIndex(n),r.computeVertexNormals(),e.side=ht,i.add(fi(r,e),fi(new Ue(t,.016,8,28).rotateX(Wt/2),e));for(let A=0;A<U;A++){let a=(A*2+1)/(U*2)*2*Wt;i.add(fi(new zt(.02,10,8),A%2?B:e,_i(a)*t*1.16,.165,Xt(a)*t*1.16))}return i},xc=()=>$e("vang2",16762429,{metalness:1,roughness:.2},{fSang:"totalEmissiveRadiance+=vec3(.16,.09,.01);"}),Bd=(e=16723797)=>$e("ngoc",e,{roughness:.08,envMapIntensity:2},{fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.45;"});function i$(e="nhua"){let B=new ut,t=lc[e]||lc.nhua,i=B$(t.l),U=D1(),s=t.n;U.color.set(t.r),e==="vang"&&(U.metalness=1,U.roughness=.2),e==="ma"&&(U.roughness=.1);let n=o=>{let c=new ut,p=[],l=.235,x=.3,h=K=>{let N=(K-.5)*Wt*1.04;return[_i(N)*x*1.05,Xt(N)*l,N]},m=(K,N,b=0)=>{let[O,G,j]=h(N);K.rotateY(-j+Wt/2),K.translate(O*(1-b),.035,G*(1-b)),p.push(K)};for(let K=0;K<s;K++){let N=(K+.5)/s,b=1-SU(N-.5)*2;if(e==="ca"){m(Ul(.098,.2+.06*b,.05,.04),N+(o?0:.5/s)),K<s-1&&m(Ul(.08,.14,.04,.02),N+(o?.5:0)/s+.02,.24);continue}if(e==="ma"&&b>.4&&b<.62){m(t$(.085,o?.36:.22),N);continue}let O=e==="cot",G=O?.115:.082+.035*b,j=O?.15:(o?.135:.11)+.03*b+(e==="tho"?o&&b>.7?.2:-.03:0)-(e==="ma"?.03:0);m(id(e==="tho"&&o&&b>.7?.14:G,j,.075,.5,O?0:b>.45&&b<.68?.3:.05),e==="tho"&&b>.7?.5+(N>.5?.072:-.072):N)}let u=new CB(Y1(p),U),Z=34,I=12,M=[],R=[],k=[];for(let K=0;K<=Z;K++){let N=-.03+1.06*K/Z,[b,O,G]=h(N),j=_i(G)*1,v=Xt(G)*1,z=1-pr(0,SU(N-.5)*2-.92)*6;for(let y=0;y<=I;y++){let H=y/I*2*Wt,Y=1+(e==="cot"?0:.12)*_i(N*s*2*Wt),nB=.066*z*(Xt(H)>0?Y:1),T=.06*z*(Xt(H)>0?Y:1);M.push(b+j*_i(H)*nB,Xt(H)*T,O+v*_i(H)*nB),R.push(j*_i(H),Xt(H),v*_i(H))}}for(let K=0;K<Z;K++)for(let N=0;N<I;N++){let b=K*(I+1)+N,O=b+I+1;k.push(b,b+1,O,O,b+1,O+1)}let $=new dt;$.setAttribute("position",new FB(M,3)),$.setAttribute("normal",new FB(R,3)),$.setIndex(k),$.computeVertexNormals();let q=new CB($,i);i.side=ht;let g=new CB(new zt(.2,20,10,0,6.3,0,1.2),i);g.scale.set(1.25,.28,.95),g.position.set(.07,-.045,0),c.add(u,q,g),c.children.forEach(K=>K.castShadow=!0);let f=new ut;return c.position.set(.05,0,0),o&&(c.scale.y=-1),f.add(c),f};B.tren=n(!0),B.duoi=n(!1),B.tren.position.y=.17,B.duoi.position.y=-.17;let r=$e("kl",13621472,{metalness:1,roughness:.25}),A=new CB(new Ue(.06,.018,10,20),r);A.position.x=-.1,B.add(B.tren,B.duoi,A);let a=B.tren,d=B.duoi;if(B.dong=()=>{},e==="tho"){let o=$e("tai",16777215,{roughness:.8}),c=$e("tai",16752059,{roughness:.8}),p=[-1,1].map(l=>{let x=new ut,h=fi(new zt(1,16,12),o,0,.17,0),m=fi(new zt(1,16,12),c,.02,.17,0);return h.scale.set(.032,.19,.062),m.scale.set(.024,.14,.038),x.add(h,m),x.position.set(.02,.05,l*.1),a.add(x),x});B.dong=(l,x)=>p.forEach((h,m)=>h.rotation.set((m?1:-1)*.22,0,.35+Ps(1.1,x*.05)+Xt(l*7+m*1.7)*.09))}if(e==="ca"){let o=$e("vay",5997736,{roughness:.35});a.add(fi(mc([[.16,0],[.08,.2,-.12,.3],[-.06,.12,-.1,0]],.03),o,.04,.03,0));for(let c of[-1,1])a.add(fi(new zt(.045,14,10),$e("mat",16777215,{roughness:.1}),.2,.09,c*.16),fi(new zt(.026,12,8),$e("mat",658708,{roughness:.05}),.228,.1,c*.182)),d.add(fi(mc([[0,0],[-.05,.1,-.2,.16],[-.12,.05,-.1,0]],.02),o,.02,-.02,c*.24,[c*1.9,0,0]))}if(e==="ma"){let o=$e("doi",2756656,{roughness:.6,side:ht}),c=[-1,1].map(p=>{let l=new ut,x=fi(ws(),o);return x.rotation.set(0,p>0?-Wt/2:Wt/2,0),l.add(x),l.position.set(.02,.05,p*.16),a.add(l),l});B.dong=(p,l,x)=>c.forEach((h,m)=>h.rotation.x=(m?-1:1)*(.35+Xt(p*(x?7:15))*(x?.35:.5)))}if(e==="cot"){let o=$e("chan",16758062,{roughness:.35}),c=uc($e("kl2",15249482,{metalness:1,roughness:.25}));c.position.set(-.12,0,0),B.add(c);for(let x of[-1,1]){let h=fi(new zt(1,16,10),o,.1,-.1,x*.13);h.scale.set(.12,.05,.075),d.add(h)}let p=new HU(new class extends Gi{getPoint(x,h=new F){let m=x*Wt*10;return h.set(_i(m)*.05+.02,(x-.5)*.3,Xt(m)*.05)}},70,.011,6),l=fi(p,r);B.add(l),B.dong=(x,h,m,u)=>{c.rotation.x=-x*(u?9:2.5),l.scale.y=B.tren.position.y/.15}}if(e==="vang"){let o=xc(),c=kc(o,Bd(),.13);c.position.set(.05,.045,0),a.add(c);let p=fi(new En(.036,0),Bd(10479871),.375,-.1,0);a.add(p),B.dong=l=>p.rotation.x=l*1.5}return B.mo=o=>{B.tren.rotation.z=o*.55,B.duoi.rotation.z=-o*.55;let c=.13+o*.05;B.tren.position.y=c,B.duoi.position.y=-c},B.mo(.4),B}var td=class{constructor(B,t){this.canh=B,this.cu=t,this.doi("nhua");let i=this.n=60,U=this.g=new dt;this.P=new Float32Array((i+1)*6),this.Uv=new Float32Array((i+1)*4),U.setAttribute("position",new nt(this.P,3)),U.setAttribute("uv",new nt(this.Uv,2));let s=[];for(let n=0;n<i;n++)s.push(n*2,n*2+1,n*2+2,n*2+2,n*2+1,n*2+3);U.setIndex(s),this.m=new CB(U,new St({side:ht,toneMapped:!1,uniforms:this.uc={cang:{value:0},m1:{value:new LB},m2:{value:new LB},kieu:{value:0},dai:{value:1}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform float cang,kieu,dai; uniform vec3 m1,m2; void main(){ float x=abs(v.x-.5)*2.; float t=.5+.5*sin(v.y*46.+v.x*5.); vec3 c=mix(m1,m2,t*.6+.4*(1.-x)); float k=1.05+cang*.55; if(kieu>1.5){ float u=fract(v.y*6.5),i=mod(floor(v.y*6.5),2.); vec2 q=vec2((v.x-.5)*2.,(u-.5)*2.3); if(i<.5){ float d=abs(length(q*vec2(1.15,.8))-.78); if(d>.25) discard; c=mix(m2,m1,d*3.4); } else { if(abs(q.x)>.24||abs(q.y)>1.1) discard; c=mix(m2,m1,abs(q.x)*2.6); } x=0.; } else if(kieu>.5){ float a=v.y/dai*150.; float d=abs((v.x-.5)*2.-sin(a)*.8); float w=.26+.34*abs(cos(a)); if(d>w) discard; c=mix(m2,m1,.25+.5*(.5-.5*cos(a))+d*.4); x=0.; } gl_FragColor=vec4(c*k*(1.-x*x*.35),1.); }"})),this.datChi(),this.m.frustumCulled=!1,B.add(this.m),this.goc=0,this.mo=.4,this.day=0,this.diem=[],this.tuT=new F,this.nay=0}doi(B){this.ham&&(this.canh.remove(this.ham),this.ham.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()})),this.ham=i$(B),this.canh.add(this.ham),this.loai=B,this.datChi()}datChi(){let B=lc[this.loai].chi;this.rong=B[3],this.uc&&(this.uc.m1.value.set(B[0]),this.uc.m2.value.set(B[1]),this.uc.kieu.value=B[2])}mot(B,t,i){let U=B.r,s=this.ham,n=pt.uT.value,r=q=>1-el(-t*q),A,a,d=.25,o,c,p=this.cu.tayThe,x=U.tt==="can"&&U.cang&&B.dat<=0?this.cu.tay2(this.tuT):this.tuT.copy(p);if(U.tt==="nghi")A=p.x+B.huong*.12,a=p.y+.06,d=p.z+.1,o=B.huong>0?.15:Wt-.15,c=Xt(n*.7)+Xt(n*1.9)>.6?.35+.35*Xt(n*34):.22,s.scale.setScalar(1),i.an&&(s.visible=!1);else{if(s.visible=!0,A=U.x,a=U.y,U.tt==="can"){let q=Ps(1,U.gio/U.han);o=U.vat?DA(U.y-B.y,U.x-B.x):DA(-U.ny,-U.nx),c=U.gio<.05?1-U.gio*20:.12+.05*Xt(n*20);let g=U.vat&&U.vat.loai!=="thu"?0:pr(0,q-.35)*.09;A+=(U.nx||0)*.03+Xt(n*71)*g,a+=(U.ny||0)*.03+_i(n*83)*g}else o=U.tt==="bay"?DA(U.dy,U.dx):DA(U.y-B.y,U.x-B.x)+Xt(n*30)*.5,c=U.tt==="bay"?1.5:.5+.4*Xt(n*40);d=U.vat?U.vat.zRang??.5:.3}let h=o-this.goc;for(;h>Wt;)h-=2*Wt;for(;h<-Wt;)h+=2*Wt;this.goc+=h*r(U.tt==="nghi"?14:60),this.mo+=(c-this.mo)*r(70),s.position.set(A-(U.tt==="can"?_i(this.goc)*.2:0),a-(U.tt==="can"?Xt(this.goc)*.2:0),d),s.rotation.set(0,0,this.goc),s.rotateX(_i(this.goc)<0?Wt+.25:.25),s.rotateY(-.25),s.mo(this.mo),s.dong(n,pc(B.vx,B.vy),B.luon,U.tt==="can"),this.vtHam=s.position;let m=this.diem;m.length=0,m.push(x.x,x.y,x.z);for(let q=U.moc.length-1;q>=0;q--)m.push(U.moc[q].x,U.moc[q].y,.35);m.push(s.position.x-_i(this.goc)*.12,s.position.y-Xt(this.goc)*.12,d);let u=this.n,Z=U.tt==="nghi";if(this.m.visible=!Z,Z){this.nay=0;return}let I=0,M=[];for(let q=3;q<m.length;q+=3){let g=pc(m[q]-m[q-3],m[q+1]-m[q-2],m[q+2]-m[q-1]);M.push(g),I+=g}this.uc.dai.value=pr(1.2,I);let R=U.tt==="can"?U.cang?0:Ps(1.4,pr(0,U.L-I)*.5+.05):U.tt==="ve"?.5:.12;this.day+=(R-this.day)*r(18),U.tt==="can"&&U.gio<t*1.5&&(this.nay=.16),this.nay*=el(-t*6),this.m.material.uniforms.cang.value=U.cang?Ps(1,U.gio/U.han)*.6+.3:0;let k=0,$=0;for(let q=0;q<=u;q++){let g=q/u*I;for(;k<M.length-1&&g>$+M[k];)$+=M[k],k++;let f=M[k]>1e-5?Ps(1,(g-$)/M[k]):0,K=k*3,N=m[K+3]-m[K],b=m[K+4]-m[K+1],O=pc(N,b)||1,G=Xt(f*Wt),j=this.nay*G*Xt(n*90+f*9)+(U.tt==="ve"?Xt(f*14+n*30)*.12*G:0),v=m[K]+N*f-b/O*j,z=m[K+1]+b*f+N/O*j-G*this.day,y=m[K+2]+(m[K+5]-m[K+2])*f,H=this.rong,Y=q*6;this.P[Y]=v-b/O*H,this.P[Y+1]=z+N/O*H,this.P[Y+2]=y,this.P[Y+3]=v+b/O*H,this.P[Y+4]=z-N/O*H,this.P[Y+5]=y,this.Uv.set([0,g,1,g],q*4)}this.g.attributes.position.needsUpdate=!0,this.g.attributes.uv.needsUpdate=!0}};var{exp:lr,hypot:Zc,max:sl,min:nl,sqrt:e$,abs:Qs}=Math,ki=(e,B,t)=>(t=nl(1,sl(0,(t-e)/(B-e))),t*t*(3-2*t));function rl(e,B){let t=e.attributes.position.array,i=e.index.array,U=t.length/3,s=new Int32Array(U),n=new Map,r=[];for(let R=0;R<U;R++){let k=Math.round(t[R*3]*200)+"_"+Math.round(t[R*3+1]*200)+"_"+Math.round(t[R*3+2]*200),$=n.get(k);$===void 0&&(n.set(k,$=r.length/3),r.push(t[R*3],t[R*3+1],t[R*3+2])),s[R]=$}let A=r.length/3,a=new Float32Array(r),d=new Uint32Array(i.length);for(let R=0;R<i.length;R++)d[R]=s[i[R]];let o=R=>{let k=new Float32Array(A*3);for(let $=0;$<d.length;$+=3){let q=d[$]*3,g=d[$+1]*3,f=d[$+2]*3,K=R[g]-R[q],N=R[g+1]-R[q+1],b=R[g+2]-R[q+2],O=R[f]-R[q],G=R[f+1]-R[q+1],j=R[f+2]-R[q+2],v=N*j-b*G,z=b*O-K*j,y=K*G-N*O;for(let H of[q,g,f])k[H]+=v,k[H+1]+=z,k[H+2]+=y}for(let $=0;$<A;$++){let q=Zc(k[$*3],k[$*3+1],k[$*3+2])||1;k[$*3]/=q,k[$*3+1]/=q,k[$*3+2]/=q}return k},c=(R,k,$)=>{let q=new Float32Array(A),g=new Float32Array(A*3),f=new Float32Array(A);for(let K=0;K<A;K++)q[K]=$(a[K*3],a[K*3+1],a[K*3+2]);for(let K=0;K<k;K++){g.fill(0),f.fill(0);for(let N=0;N<d.length;N+=3)for(let b=0;b<3;b++){let O=d[N+b],G=d[N+(b+1)%3];for(let j=0;j<3;j++)g[O*3+j]+=R[G*3+j],g[G*3+j]+=R[O*3+j];f[O]++,f[G]++}for(let N=0;N<A;N++)if(q[N]>0&&f[N])for(let b=0;b<3;b++)R[N*3+b]+=(g[N*3+b]/f[N]-R[N*3+b])*q[N]}},p=(R,k)=>{for(let $=0;$<A;$++){let q=R[$*3],g=R[$*3+1],f=R[$*3+2];if(!(f<20))for(let[K,N,b,O]of B){let G=Zc(q-K,g-N),j=O+k;if(G>=j+5)continue;let v=G<j?b+e$(j*j-G*G):b,z=G<j*.92?1:1-ki(j*.92,j+5,G);v>f&&(R[$*3+2]=f+(v-f)*z)}}},l=R=>ki(10,24,R),x=a.slice();p(a,.75),c(a,3,(R,k,$)=>{let q=0;for(let[g,f,,K]of B)q=sl(q,1-ki(K*.9,K*1.5,Zc(R-g,k-f)));return q*.5*l($)}),p(a,.45);let h=a.slice();c(h,70,(R,k,$)=>.6*l($)*ki(94,101,k-0)*(1-ki(114,121,k))*(1-ki(38,48,Qs(R)))),c(h,60,(R,k,$)=>.6*l($)*(1-ki(9,16,Qs(R)))*ki(86,95,k)*(1-ki(112,120,k))),c(h,110,(R,k,$)=>.6*l($)*ki(36,43,k)*(1-ki(64,69,k))*(1-ki(30,40,Qs(R))));for(let R=0;R<A;R++){let k=h[R*3],$=h[R*3+1],q=h[R*3+2],g=Qs(k),f=Math.sign(k),K=l(q);if(!K)continue;let N=lr(-((($-104)/9)**2))*(1-ki(36,48,g))*K,b=N*(3.2+4.6*lr(-(((g-21)/11)**2))-3.5*ki(28,42,g)),O=0,G=N*1.2,j=lr(-((($-97)/8)**2)-((g-10)/7)**2)*K;b+=j*4.5,G+=j*4.2;let v=lr(-((($-53)/13)**2))*K*(1-ki(30,50,g));b+=v*(nl(g*g*.03,14)-3.5),O+=f*v*3.2*ki(6,24,g);let z=lr(-((($-71)/10)**2)-((g-28)/10)**2)*K;O+=f*z*1.6,b+=z*3.4,G+=z*5,h[R*3]=k+O,h[R*3+1]=$+b,h[R*3+2]=q+G}c(h,3,(R,k,$)=>.4*l($)*(k<125?1:0)*(1-ki(40,50,Qs(R)))),p(h,.5);let m=o(a),u=o(h),Z=new Float32Array(U*3),I=new Float32Array(U*3),M=e.attributes.normal.array;for(let R=0;R<U;R++){let k=s[R]*3,$=Qs(a[k+2]-x[k+2])>.02;for(let q=0;q<3;q++)t[R*3+q]=a[k+q],Z[R*3+q]=h[k+q],I[R*3+q]=u[k+q],$&&(M[R*3+q]=m[k+q])}return e.setAttribute("aC",new nt(Z,3)),e.setAttribute("aCn",new nt(I,3)),e}var{sin:Bs,cos:U$,PI:Ic,min:s$}=Math,n$=[{x:-21,a:108.7,b:126,r:4.2,z:1.9,kieu:1,da:[]},{x:3.5,a:109.6,b:125.6,r:1.9,z:-1.5,kieu:2,da:[]},{x:-10.5,a:109.6,b:148.6,r:3.6,z:-2.4,kieu:3,da:[]},{x:21.5,a:109.4,b:158.6,r:6.4,z:1.9,kieu:4,da:[]},{x:-10.8,a:151,b:171.4,r:4.4,z:-2.4,kieu:5,da:[]}],r$=e=>`varying vec2 v; varying vec3 w; varying float cg; uniform float uT,H,hat,R; uniform int kieu; uniform vec3 da[5]; uniform float x0; ${zi} ${e}
 vec3 nong(float t){ vec3 c=mix(vec3(.035,.010,.009),vec3(.36,.035,.008),smoothstep(0.,.28,t)); c=mix(c,vec3(1.9,.36,.03),smoothstep(.25,.58,t)); c=mix(c,vec3(3.1,1.15,.16),smoothstep(.55,.82,t)); return mix(c,vec3(3.6,2.3,.75),smoothstep(.84,1.,t)); }
 vec2 o2(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.,k=0.; for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){ vec2 g=vec2(x,y); float h=bm(i+g); vec2 c=g+.5+.38*sin(vec2(h,fract(h*7.3))*6.28+uT*.12)-f; float d=dot(c,c); if(d<a){ b=a; a=d; k=h; } else if(d<b) b=d; } return vec2(sqrt(b)-sqrt(a),k); }
 void main(){ float X=(v.x-.5)*R, Y=(1.-v.y)*H, t=0., al=1.; vec3 c;
 if(kieu==1){ float ro=R*.36*(.84+.12*sin(w.y*.55+1.)+.08*sin(w.y*1.3))+smoothstep(3.5,0.,w.y-109.8)*.55; float k=abs(X)/ro; float n=fb(vec2(X*1.3,w.y*.22+uT*.75)); float soi=nh(vec2(X*4.2+n*1.6,w.y*.26+uT*1.25))*.6+nh(vec2(X*9.,w.y*.5+uT*2.1))*.4; float d=abs(X)+(n-.5)*.5; t=.43+.85*(soi-.38)+.16*(1.-k); float vet=fb(vec2(X*2.6+n*1.4+3.,w.y*.10+uT*.42)), manh=nh(vec2(X*6.5+n*2.,w.y*.20+uT*.9)); float vay=smoothstep(.50,.66,vet+(manh-.5)*.22)*smoothstep(1.,5.,Y)*smoothstep(.3,3.,w.y-109.8); t=mix(t,.26+.16*soi,vay*.85); t-=.06*smoothstep(2.6,0.,Y)+.07*smoothstep(2.,0.,w.y-109.8)-.22*smoothstep(.72,1.,k); al=smoothstep(ro,ro-.16,d)*smoothstep(109.25,109.75,w.y+(n-.5)*.5-abs(X)*.06); c=nong(clamp(t,.1,1.)); c+=vec3(.045,.028,.024)*vay*(1.+cg); }
 else if(kieu==2){ al=0.; t=0.; for(int i=0;i<4;i++){ float f=float(i),h=bm(vec2(f,hat)); float x=(f-1.5)*.38+(h-.5)*.16+sin(w.y*.8+uT*1.1+f*2.)*.035; float v2=3.2+h*2.4, ch=.30+.10*h; float q=fract(w.y*ch+uT*v2*ch+h*5.); float giot=sqrt(max(0.,1.-pow((q-.17)/.17,2.)))*step(q,.17)+pow(max(0.,1.-(q-.17)/.55),2.6)*step(.17,q); float day=.028+.022*sin(w.y*2.+uT*5.+f); float ro=mix(day,.16+.05*h,giot); float ngan=smoothstep(2.,9.,Y+f*1.2); ro=mix(max(ro,.15+.05*sin(w.y*1.7+uT*4.+f*2.)),ro*mix(1.,step(.04,giot),ngan*step(.5,fract(h*9.+floor(w.y*ch+uT*v2*ch+h*5.)*.37))),smoothstep(2.2,6.5,Y+f*.7)); float d=abs(X-x); float a1=smoothstep(ro,ro*.62,d)*step(.012,ro); al=max(al,a1); t=max(t,a1*(1.02-.42*smoothstep(0.,ro,d)-.16*smoothstep(4.,15.,Y))); } c=nong(t); al=max(al,smoothstep(.45,.0,Y)*smoothstep(.85,.6,abs(X))); if(Y<.45) c=max(c,nong(.9)*smoothstep(.5,.1,Y)); }
 else if(kieu==3){ float lac=sin(w.y*.17)*.34+sin(w.y*.41+1.)*.12, xa=max(0.,sin(w.y*.23+.6)+.45*sin(w.y*.51)+.15), m1=lac-.22-.10*xa, m2=lac+.10+.80*min(xa,1.), r1=.60+.12*sin(w.y*.37)+.05*sin(w.y*1.1), r2=.27+.08*sin(w.y*.63+2.); float lay=(fb(vec2(X*1.1,w.y*.30+uT*.8))-.5)*.42; float d1=abs(X-m1+lay)/r1,d2=abs(X-m2+lay)/r2; float truoc=1.; float g1=smoothstep(1.06,.80,d1),g2=smoothstep(1.06,.80,d2); float dg=mix(g2>.5?d2:d1,g1>.5?d1:d2,truoc); float n=fb(vec2(X*2.+(dg==d1?0.:9.),w.y*.24+uT*1.2)),n2=fb(vec2(X*4.5+n,w.y*.55+uT*2.2)); t=.40+1.05*(n-.40)+.60*(n2-.44)+.14*(1.-min(dg,1.))-.40*smoothstep(.55,1.,dg); al=max(g1,g2); c=nong(clamp(t,.14,1.)); }
 else if(kieu==4){ float g=0.,vo=0.,k0=0.,bs=0.; for(int i=0;i<4;i++){ float f=float(i), x, day; if(i==0){ x=sin(w.y*.21)*.55+sin(w.y*.53+1.)*.16; day=.78+.16*sin(w.y*.37); } else { x=sin(w.y*.21)*.55+(f==2.?-1.:1.)*(.55+1.15*pow(abs(sin(w.y*(.085+.02*f)+f*1.7)),1.3))+sin(w.y*.8+f)*.10; day=.20+.09*sin(w.y*.5+f*2.); } float d=abs(X-x+(nh(vec2(w.y*1.1+uT*.5,f))-.5)*.20)/day; float s1=smoothstep(1.05,.55,d); if(s1>g){ g=s1; k0=d; bs=f; } vo=max(vo,smoothstep(day*1.+1.1,day*.9,abs(X-x)+(nh(vec2(X*3.,w.y*1.6))-.5)*.9)); } float n=fb(vec2(X*1.7,w.y*.24+uT*.8+bs)); float soi=nh(vec2(X*5.+n*2.,w.y*.34+uT*1.5))*.6+nh(vec2(X*11.,w.y*.7+uT*2.6))*.4; float song=.5+.5*sin(w.y*1.1+uT*3.2+n*5.); t=.50+.60*(soi-.32)+.20*song*(1.-min(k0,1.))-.12*min(1.,k0); float ng=fb(vec2(X*2.4,w.y*1.1)); vec3 da2=vec3(.030,.022,.022)*(.5+ng)+vec3(.55,.07,.01)*smoothstep(1.,.2,1.-vo)*.35*(1.-g); c=mix(da2,nong(clamp(t,.2,1.)),g); al=max(vo*.92,g); }
 else { float ry=Y/H, song=sin(X*2.1+sin(w.y*.35+uT*.7)*.9+uT*.5); float nep=.5+.5*song; float n=fb(vec2(X*1.7+song*.3,w.y*.42+uT*1.5)); float n2=nh(vec2(X*5.5,w.y*.8+uT*3.1)); float ro=R*.44*(1.-.24*ry)+(fb(vec2(w.y*.5+uT*.9,4.))-.5)*.5; float soi5=smoothstep(.30,.06,min(abs(X-.62+sin(w.y*.6+uT)*.10),min(abs(X+.55+sin(w.y*.5+uT*1.2)*.12),abs(X+1.35)+.10))-.10*n2); float rach=max(smoothstep(ry*.80-.28,ry*.80-.08,n*.75+n2*.35+.02),soi5); t=.30+.40*nep*n*1.5+.20*n2+.46*smoothstep(1.4,0.,Y)-.16*ry; t+=.24*(1.-smoothstep(0.,.14,n*.75+n2*.35+.02-(ry*.80-.20))); al=smoothstep(ro,ro-.35,abs(X))*rach*(.66+.34*nep); c=nong(clamp(t,.18,1.)); }
 al*=smoothstep(0.,.12,Y)*smoothstep(0.,.35,H-Y); if(al<.004) discard; c*=.84+.16*cg; gl_FragColor=vec4(suong(c,w),al); }`;function al(e,B,t){let i=[],U=r$(t),s=new Ye(1,4);{let d=s.attributes.position;for(let o=0;o<d.count;o++){let c=d.getX(o),p=d.getY(o),l=d.getZ(o),x=1+.12*Bs(c*2.6+l*2)+.08*Bs(p*3.6-c*2)+.03*Bs(l*8+p*7);d.setXYZ(o,c*x,p*x,l*x)}s.computeVertexNormals()}let n=Bt(new QB({roughness:.82}),{ten:"dathac",rim:.8,fDau:`float g_t; ${t}`,fMau:"float n1=fb(vTG.xy*1.1+vTG.z*vec2(.5,-.4)),n2=nh(vTG.xy*5.+vTG.z*3.); g_t=smoothstep(.055,.0,abs(n1-.48)+.06*n2); diffuseColor.rgb=mix(vec3(.075,.048,.046),vec3(.26,.16,.135),n1*.7+n2*.3);",fSang:"totalEmissiveRadiance+=vec3(3.,.6,.06)*g_t*.12+vec3(.42,.07,.01)*smoothstep(.2,-.8,normal.y)*.35;"}),r=[];for(let d of n$){let o=new ui(1,1,14,60),c=o.attributes.position;for(let x=0;x<c.count;x++){let h=c.getY(x)+.5,m=1-h,u=c.getX(x);c.setXYZ(x,u*d.r,h*(d.b-d.a),.5*Bs(s$(1,m*8)*Ic/2)+U$(u*Ic)*(d.kieu===1?.7:d.kieu===4?.08:.35))}let p=new CB(o,new St({transparent:!0,depthWrite:!1,side:ht,toneMapped:!1,uniforms:{...pt,kieu:{value:d.kieu},H:{value:d.b-d.a},R:{value:d.r},x0:{value:d.x},hat:{value:d.x*.37},da:{value:Array.from({length:5},(x,h)=>new F(...d.da[h]||[0,-999,.1]))}},vertexShader:"varying vec2 v; varying vec3 w; varying float cg; void main(){ v=uv; cg=cos((uv.x-.5)*3.1416); vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:U}));p.position.set(d.x,d.a,d.z),p.renderOrder=6,e.add(p),i.push({m:p,x:d.x,a:d.a,b:d.b,k:1,z:d.z,r:d.r*(d.kieu===4?.5:.6)});for(let[x,h,m]of d.da)r.push([d.x+x*1.12,h,d.z-.2,m,1.9]);if(d.kieu===1)for(let[x,h,m]of[])r.push([d.x+x,d.a+h,d.z+.5,m]);if(d.kieu===5)for(let[x,h,m]of[[-2.1,0,.5],[2.05,-.05,.42]])r.push([d.x+x,d.a+h,d.z+.7,m]);if(d.kieu===1||d.kieu===4)continue;let l=!0;for(let x=d.b;x>d.a;x-=.15){let h=B.dh.d(d.x,x)<0;if(h&&!l){let m=new CB(new Qe(1,28),a$(t));m.rotation.x=-Ic/2,m.scale.set(d.r*.52,1.4,1),m.position.set(d.x,x+.24,d.z+.5),m.renderOrder=7,e.add(m),i.push({m,x:d.x,a:x,b:x,k:1,z:d.z,r:d.r*.5})}l=h}}let A=new Li(s,n,r.length),a=new Dt;return r.forEach(([d,o,c,p,l=1],x)=>{a.position.set(d,o,c),a.rotation.set(.2*Bs(x*3),.3*Bs(x*1.9),.3*Bs(x*2)),a.scale.set(p*1.15,p*.8,p*.9*l),a.updateMatrix(),A.setMatrixAt(x,a.matrix)}),A.castShadow=A.receiveShadow=!0,A.frustumCulled=!1,e.add(A),i.push({m:A,x:999,a:108,b:172,k:1,z:0,r:0,im:!0}),i}var a$=e=>new St({transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{...pt},vertexShader:"varying vec2 v; void main(){ v=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 v; uniform float uT; ${e} void main(){ float r=length(v)+(nh(v*3.+uT*.3)-.5)*.5; vec3 c=mix(vec3(3.2,1.5,.25),vec3(.9,.12,.02),smoothstep(.2,.75,r+(nh(v*5.-uT*.5)-.5)*.3)); gl_FragColor=vec4(c,smoothstep(.95,.6,r)); }`});var{sin:Re,cos:A$,min:Yi,max:sU,PI:mr,exp:Wf,hypot:$c,random:lt,abs:vf,sqrt:d$}=Math,ts="float bm(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(bm(i),bm(i+vec2(1,0)),f.x),mix(bm(i+vec2(0,1)),bm(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ return nh(p)*.55+nh(p*2.1+7.)*.3+nh(p*4.3+3.)*.15; }",o$=[[-19.2,1.8,16,2.6,1.9,0],[18.6,-3,31,2.4,1.9,0],[-9.5,18.2,37,2.2,-2,0],[14.6,36.4,53,2.6,-1.9,0],[-20,18.2,46,2.4,1.7,0],[2.2,14.6,38,1.8,-2.1,0]],ed=class{constructor(B,t){this.goc=B,this.man=t,this.nam=[],this.phut=[],this.thac=[],this.buom=[],this.vo={},this.noVo=null;let i=oc.map(l=>Bt(new QB({roughness:.3,side:ht}),{ten:"namto",rim:1.3,u:{mn:{value:new LB(l)},chop:{value:0}},vDau:"varying vec3 vR,vNo;",vThan:"vR=position; vNo=normal;",fDau:`varying vec3 vR,vNo; uniform vec3 mn; float g_day,g_cham; ${ts}`,fMau:"float rr=length(vR.xz), gg=atan(vR.z,vR.x); g_day=smoothstep(-.52,-.66,vR.y)*step(rr,.99)*smoothstep(-.76,-.71,vR.y); float th=smoothstep(.0,-.75,vR.y); g_cham=0.; for(int i=0;i<13;i++){ float a=float(i)*2.4, q=.16+.8*sqrt(float(i)/13.); vec2 c=vec2(cos(a),sin(a))*q; g_cham=max(g_cham,smoothstep(1.,.75,length(vR.xz-c)/(.07+.06*bm(vec2(a,q))))); } g_cham*=1.-g_day; vec3 tr=mix(mn*.75+.06,mn*mn*.34,th); diffuseColor.rgb=mix(tr,vec3(1.,.96,.86),g_cham); if(rr<.34&&vR.y<-.7) diffuseColor.rgb=mix(vec3(.75,.80,.92),mn,.35+.25*sin(vR.y*9.)); diffuseColor.rgb=mix(diffuseColor.rgb,mn,g_day);",fSang:"float khia=.55+.45*sin(gg*34.); totalEmissiveRadiance+=mn*g_day*(.55+khia*1.5)*(.85+.15*sin(uT*2.)); totalEmissiveRadiance+=mn*.20+g_cham*vec3(.32,.30,.26); if(rr<.34&&vR.y<-.7) totalEmissiveRadiance+=mn*.22;"})),U=[[0,0],[.28,-.015],[.55,-.075],[.78,-.2],[.94,-.4],[1,-.58],[.985,-.68],[.9,-.66],[.6,-.6],[.26,-.58],[.2,-.62]].map(l=>new pB(...l)),s=new De(U,40),n=new HU(new _s([[0,-.6,0],[0,-1.15,-.05],[.06,-1.7,-.5],[.12,-2,-.9],[.16,-2.6,-1.5]].map(l=>new F(...l))),20,.19,12),r=new zt(1,22,14);{let l=r.attributes.position;for(let x=0;x<l.count;x++){let h=l.getX(x),m=l.getY(x),u=l.getZ(x),Z=1+.13*Re(h*4+u*3)+.1*Re(m*5-h*3)+.05*Re(u*11+m*9);l.setXYZ(x,h*Z,sU(m,-.7)*Z,u*Z)}r.computeVertexNormals()}let A=Bt(new QB({roughness:.9}),{ten:"danam",rim:.9,vDau:"varying vec3 vNo;",vThan:"vNo=normal;",fDau:"varying vec3 vNo;",fMau:"diffuseColor.rgb=mix(vec3(.17,.11,.36),vec3(.07,.44,.46),smoothstep(.35,.75,vNo.y));",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.32;"});t.nam.forEach((l,x)=>{let h=new ut,m=new CB(s,i[l.mau]),u=new CB(n,i[l.mau]);m.castShadow=u.castShadow=m.receiveShadow=!0,h.add(m,u),h.position.set(l.x,l.y,0),h.scale.setScalar(l.r),x%2&&(u.scale.x=-1);let Z=new CB(r,A);Z.scale.set(.8,.55,1.7),Z.position.set((x%2?-1:1)*.16,-2.8,-2.3),Z.rotation.set(.12,.2*Re(x*3),.1*Re(x*5)),Z.castShadow=Z.receiveShadow=!0,h.add(Z),B.add(h),this.nam.push({n:l,g:h,m,p:0,v:0})});for(let l of t.phut){let x=l.y1-l.y0,h=(l.x1-l.x0)/2,m=new ke(1,1,1,28,24,!0).translate(0,.5,0),u={...pt,suc:{value:0},hoi:{value:l.kieu==="hoi"?1:0},H:{value:x}},Z=[.55,.92].map((k,$)=>{let q=new CB(m,new St({transparent:!0,depthWrite:!1,side:ht,toneMapped:!1,uniforms:{...u,lop:{value:$}},vertexShader:"varying vec2 v; varying vec3 w,n; uniform float suc,uT,lop,H; void main(){ v=uv; vec3 p=position; float no=mix(.42,1.,smoothstep(0.,.5,p.y))+.35*smoothstep(.75,1.,p.y); p.xz*=no*(1.+.12*sin(p.y*14.-uT*13.+lop*2.)); vec4 q=modelMatrix*vec4(p,1.); w=q.xyz; n=normalize(vec3(position.x,0.,position.z)); gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec2 v; varying vec3 w,n; uniform float suc,uT,hoi,lop,H; ${zi} ${ts} void main(){ float y=v.y; float a=nh(vec2(v.x*14.+lop*5.,w.y*.45-uT*(hoi>.5?6.:12.)))*.6+nh(vec2(v.x*30.,w.y*.9-uT*18.))*.4; float d=abs(n.z); float k=smoothstep(.28,.72,a+.18*lop-.1)*mix(.25,1.,d); float ngon=smoothstep(1.,.72,y+(a-.5)*.35); k*=ngon*smoothstep(0.,.03,y); vec3 c=mix(mix(vec3(.45,.86,.92),vec3(1.05,1.12,1.12),smoothstep(.4,.75,a)),mix(vec3(1.,.42,.16),vec3(1.2,.86,.62),smoothstep(.35,.75,a)),hoi); c=suong(c,w); float al=k*smoothstep(0.,.25,suc)*mix(.82,.5,hoi)*(lop>.5?.6:.9); gl_FragColor=vec4(c,al); }`}));return q.position.set((l.x0+l.x1)/2,l.y0,0),q.userData.r=h*k,q.renderOrder=8+$,q.frustumCulled=!1,B.add(q),q}),I=new CB(new Ue(h*.62,.2,10,30),Bt(new QB({color:l.kieu==="hoi"?5907477:14205852,roughness:.7}),{ten:"mieng",rim:.6})),M=new CB(new Qe(h*.6,26),new ee({color:l.kieu==="hoi"?10103816:3127216}));I.rotation.x=M.rotation.x=-mr/2;let R=l.y0+.4;for(;t.dh.d((l.x0+l.x1)/2,R)>.05&&R>l.y0-4;)R-=.05;if(I.position.set((l.x0+l.x1)/2,R+.05,-.6),M.position.set((l.x0+l.x1)/2,R+.09,-.6),I.receiveShadow=!0,l.kieu==="hoi"){let[k,$]=fe.mienghoi.map(Be),q=new CB(ze(k),Bt(new QB({map:Ie($),roughness:.8}),{ten:"mienghoi",rim:.8,u:{suc:u.suc},vDau:"varying float vh;",vThan:"vh=position.y;",fDau:"uniform float suc; varying float vh;",fMau:"float g_lu=max(smoothstep(.03,.14,diffuseColor.r-diffuseColor.b),smoothstep(1.42,1.6,vh)*.7); diffuseColor.rgb*=1.9;",fSang:"totalEmissiveRadiance+=vec3(3.2,.85,.1)*g_lu*(.55+.25*sin(uT*3.)+suc*1.2);"}));R=l.y0+.5,q.scale.setScalar(1.75),q.position.set((l.x0+l.x1)/2,R-2.75,-1.5),q.rotation.x=.28,q.castShadow=q.receiveShadow=!0,B.add(q)}else B.add(I,M);l.day=R,this.phut.push({z:l,lop:Z,h:x,u,r:h,t:0})}this.bong=t.vat.filter(l=>l.loai==="bong");let a=new St({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{...pt,sap:{value:0}},vertexShader:"varying vec3 n,w,o; uniform float uT,sap; void main(){ vec3 p=position; float l=.03+.05*sap; p*=1.+l*sin(uT*3.1+p.y*3.)+l*sin(uT*4.3+p.x*4.); o=position; vec4 q=modelMatrix*vec4(p,1.); w=q.xyz; n=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 n,w,o; uniform float uT,sap; ${zi} ${ts} void main(){ vec3 N=normalize(n),V=normalize(uCam-w); float f=1.-max(dot(N,V),0.); float t=fb(o.xy*1.6+vec2(uT*.2,-uT*.13))*3.+f*4.+o.y; vec3 cv=.55+.45*cos(6.283*(t*.35+vec3(.0,.33,.67))); vec3 h=normalize(V+vec3(-.45,.75,.5)); float sp=pow(max(dot(N,h),0.),70.)*1.6+pow(max(dot(N,normalize(V+vec3(.6,-.5,.4))),0.),40.)*.35; vec3 c=mix(vec3(.75,.97,1.),cv*1.25,.55); c=mix(c,vec3(1.,.55,.5),sap*.6); float a=.10+pow(f,2.2)*.85+sp; gl_FragColor=vec4(suong(c+sp,w),min(a,1.)); }`}),d=new zt(1,36,24);this.qua=Array.from({length:14},()=>{let l=new CB(d,a.clone());return l.material.uniforms={...pt,sap:{value:0}},l.visible=!1,l.renderOrder=9,l.frustumCulled=!1,B.add(l),l}),this.lua=(t.lua||[]).map(l=>{let x=new ui(1,1,90,40),h=x.attributes.position,m=l.x1-l.x0+3;for(let Z=0;Z<h.count;Z++){let I=h.getX(Z)*m,R=1.75-12.75*(1-(.5-h.getY(Z)))**1.7,k=sU(0,R-1.1)/.65;h.setXYZ(Z,I,-k*k*.7,R)}x.computeBoundingSphere();let u=new CB(x,new St({side:ht,toneMapped:!1,uniforms:{...pt,dang:{value:0},x0:{value:l.x0},x1:{value:l.x1},cao:{value:l.cao}},vertexShader:"varying vec3 w; varying float mt; uniform float uT,dang,x0,x1,cao; void main(){ vec3 p=position; mt=p.y; float wx=(modelMatrix*vec4(p,1.)).x; float ph=dang*cao*pow(max(0.,sin((wx-x0)/(x1-x0)*3.14159)),.7)*smoothstep(-11.5,-5.,p.z)*sqrt(max(0.,1.-pow(max(0.,p.z-.3)/1.45,2.))); p.y+=ph; p.y+=(sin(p.x*.55+uT*1.3+p.z*.4)*.14+sin(p.x*1.3-uT*1.9+p.z)*.08); vec4 q=modelMatrix*vec4(p,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 w; varying float mt; uniform float uT,dang; ${zi} ${ts} float o2(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){ vec2 g=vec2(x,y); float h=bm(i+g); vec2 c=g+.5+.36*sin(uT*.35+vec2(h,fract(h*7.3))*6.28)-f; float d=dot(c,c); if(d<a){ b=a; a=d; } else if(d<b) b=d; } return sqrt(b)-sqrt(a); } void main(){ vec2 p=vec2(w.x*.42,w.z*.62-w.y*.62-uT*.14); p+=vec2(fb(p*1.4+uT*.1),fb(p*1.4+9.-uT*.08))*.9; float e=o2(p); float n=fb(p*2.4+uT*.12); float nut=smoothstep(.34,.02,e+n*.12); vec3 vo=mix(vec3(.10,.018,.012),vec3(.42,.06,.015),n); vec3 lu=mix(vec3(1.9,.34,.03),vec3(3.2,1.5,.28),smoothstep(.35,1.,nut)); vec3 c=mix(vo,lu,nut*(.8+.2*sin(uT*2.+w.x))); vec3 N=normalize(cross(dFdx(w),dFdy(w))); c*=.72+.5*abs(N.y)*(.8+dang*.45)+.35*abs(N.z)*dang; gl_FragColor=vec4(mix(c,suong(c,w),.35),1.); }`}));return u.position.set((l.x0+l.x1)/2-1.2,0,0),u.frustumCulled=!1,B.add(u),{z:l,m:u}});for(let[l,x,h,m,u,Z]of o$){let I=new ui(1,1,10,40),M=I.attributes.position;for(let k=0;k<M.count;k++){let $=M.getY(k)+.5,q=1-$;M.setXYZ(k,M.getX(k)*m*(.72+.4*q),$*(h-x),.5*Re(Yi(1,q*5)*mr/2)+A$(M.getX(k)*mr)*.3)}let R=new CB(I,new St({transparent:!0,depthWrite:!1,side:ht,toneMapped:!1,uniforms:{...pt,lua:{value:Z},H:{value:h-x},hat:{value:(l*.37+x*.11)%7}},vertexShader:"varying vec2 v; varying vec3 w; void main(){ v=uv; vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec2 v; varying vec3 w; uniform float uT,lua,H,hat; ${zi} ${ts} void main(){ float x=v.x-.5; float sp=lua>.5?1.6:9.; x+=lua*(nh(vec2(w.y*.22+uT*.25,hat))-.5)*.22; float a=nh(vec2((x+hat)*9.,w.y*.30+uT*sp*.45))*.55+nh(vec2((x+hat)*24.,w.y*.55+uT*sp*.8))*.45; float me=smoothstep(.5,.30,abs(x)+(nh(vec2(w.y*.8+uT*sp*.6,3.))-.5)*.16); float dau=smoothstep(1.,.97,v.y),cuoi=smoothstep(0.,.5/H,v.y); vec3 c; float al; if(lua>.5){ c=mix(vec3(.42,.045,.01),vec3(3.1,1.25,.18),smoothstep(.34,.74,a+.12*sin(w.y*.5+uT*1.1+hat))); c=mix(c,vec3(.28,.03,.012),smoothstep(.22,.42,abs(x))*.8); c+=vec3(2.2,.8,.12)*smoothstep(1.6/H,0.,v.y)*.6; al=me*dau*cuoi; } else { c=mix(vec3(.30,.74,.76),vec3(1.02,1.1,1.08),smoothstep(.38,.72,a)); c=mix(c,vec3(1.1),smoothstep(.16,.0,v.y)*.7); al=me*dau*cuoi*mix(.55,.95,smoothstep(.3,.7,a)); } gl_FragColor=vec4(suong(c,w),al); }`}));R.position.set(l,x,u),R.renderOrder=6,B.add(R),this.thac.push({m:R,x:l,a:x,b:h,k:Z,z:u,r:m})}this.thac.push(...al(B,t,ts));for(let l of t.vat)if(l.loai==="chim"){let x=new ut,h=Bt(new QB({color:9434111,roughness:.6,side:ht}),{ten:"buom",rim:1.2,vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR;",fMau:"float vv=length(vR.xy); diffuseColor.rgb=mix(vec3(.05,.16,.34),vec3(.25,.95,1.),smoothstep(.62,.12,vv)); float mt=length(vR.xy-vec2(.36,.12)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.5,.95),smoothstep(.09,.06,mt)); ",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*.8;"}),m=Bt(new QB({color:3814752,roughness:.8}),{ten:"buomthan",rim:1}),u=new CB(new Gn(.13,.5,6,14),m),Z=[-1,1].map(M=>{let R=new ut,k=new CB(ws(),h),$=new CB(ws(),h);return k.scale.set(2.4,2.6,1),$.scale.set(1.5,-1.9,1),$.position.y=-.12,R.add(k,$),R.scale.x=M,x.add(R),R}),I=[-1,1].map(M=>{let R=new CB(new Ue(.22,.014,6,14,1.7),m);return R.position.set(M*.05,.36,0),R.rotation.set(0,M>0?0:mr,.2),R});x.add(u,...I),x.traverse(M=>M.castShadow=!0),B.add(x),l.zRang=.3,this.buom.push({v:l,g:x,L:Z})}let o=new ui(1,1,24,44),c=o.attributes.position;for(let l=0;l<c.count;l++){let x=.5-c.getY(l),h=c.getX(l),m=1,u=x,Z=.12*Re(h*17)*u;c.setXYZ(l,h*(4.3-.5*u),-u*u*1.5,1.55+.42*d$(sU(0,1-4*h*h))-.42+Re(Yi(1,u*3)*mr/2)*.55+Z)}let p=new CB(o,new St({transparent:!0,toneMapped:!1,depthWrite:!1,side:ht,uniforms:{...pt},vertexShader:"varying vec3 w; varying vec2 v; void main(){ v=uv; vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 w; varying vec2 v; uniform float uT; ${zi} ${ts} void main(){ float d=1.; float n=fb(w.xz*1.5+uT*.4); vec3 c=mix(vec3(.05,.55,.56),vec3(.55,.96,.90),n); c+=smoothstep(.62,.7,n)*.4; float a=nh(vec2(v.x*26.,w.y*.6+uT*4.))*.55+nh(vec2(v.x*60.,w.y*1.1+uT*7.))*.45; vec3 c2=mix(vec3(.30,.74,.76),vec3(1.02,1.1,1.08),smoothstep(.36,.7,a)); c=mix(c,c2,d); float me=smoothstep(.5,.40,abs(v.x-.5)+(nh(vec2(w.y*1.1,2.))-.5)*.14*d); float al=.94*mix(1.,me*smoothstep(0.,.22,v.y+(a-.5)*.2)*mix(.55,.95,a),d); gl_FragColor=vec4(suong(c,w),al); }`}));p.position.set(6.6,-.46,0),p.renderOrder=5,B.add(p);{let l=new zt(1,22,16),x=Bt(new QB({color:16048762,roughness:.2}),{ten:"mu",rim:1,vDau:"varying float vZ;",vThan:"vZ=position.z;",fDau:"varying float vZ;",fMau:"diffuseColor.rgb=mix(vec3(.93,.20,.12),mix(vec3(.95,.66,.22),vec3(1.,.97,.70),smoothstep(.45,.95,vZ)),smoothstep(.12,.42,vZ));",fSang:"totalEmissiveRadiance+=diffuseColor.rgb*(.18+.12*sin(uT*3.2));"});this.mu=t.khoi.filter(h=>h.m===Xi).map((h,m)=>{let[u,Z,I,M]=h.hop,R=new ut,k=(I-u)/2+h.r*.6;return[[-.14,.1,.5],[.4,.3,.33],[.2,-.5,.2],[-.62,-.32,.13]].forEach(([$,q,g])=>{let f=new CB(l,x);f.scale.set(g,g*.95,g*.62),f.position.set($,q,-.32*$c($,q)**2),f.rotation.set(-q*.8,$*.8,0),R.add(f)}),R.rotation.z=m*1.1,R.position.set((u+I)/2,(Z+M)/2,.74),B.add(R),{g:R,y:Z,r:sU(.75,Yi(1.1,k))}})}}nay(B,t,i){let U=null,s=9;for(let n of this.nam){let r=$c(n.n.x-B,n.n.y-t);r<s&&(s=r,U=n)}return U&&(U.v=-Yi(9,3+i*.35)),U}mot(B,t,i,U,s=1){let n=pt.uT.value,r=(a,d)=>i>a-14&&i<d+14;for(let a of this.nam){a.v+=(-a.p*190-a.v*7)*Yi(t,.02),a.p+=a.v*Yi(t,.02),a.g.visible=r(a.n.y,a.n.y);let d=sU(-.4,Yi(.4,a.p))+Re(n*1.3+a.n.x)*.012;a.m.scale.set(1-d*.45,1+d,1-d*.45),a.g.visible&&lt()<t*2.2&&U.mot1(a.n.x+(lt()-.5)*a.n.r*1.8,a.n.y-.7,(lt()-.5)*2,(lt()-.5)*.3,-.25,0,3,.09,a.n.mau?[2.2,.5,1.6]:[.4,1.9,2.2],.9,{kieu:1,can:.2})}for(let a of this.phut){let{z:d}=a,o=d.suc(B.t),c=d.sap(B.t),p=r(d.y0,d.y1);a.t+=t;for(let m of a.lop)m.visible=p&&o>.01,m.scale.set(m.userData.r,a.h*(.25+.75*Yi(1,o*1.15)),m.userData.r);if(a.u.suc.value=o,!p)continue;let l=(d.x0+d.x1)/2,x=d.kieu==="hoi",h=x?[1.1,.62,.38]:[.95,1.08,1.1];if(o>.05){for(let m=0;m<2;m++)lt()<s&&U.mot1(l+(lt()-.5)*a.r*1.4,d.day+lt()*a.h*.7,(lt()-.3)*1.4,(lt()-.5)*2,12+lt()*7,0,.7,x?.6:.13+lt()*.12,h,x?.16:.85,{kieu:x?0:1,g:x?0:-14,can:.3,no:x?1.2:0});lt()<.6&&U.mot1(l+(lt()-.5)*a.r*2.4,d.y0+a.h*(.75+lt()*.25),(lt()-.3)*2,(lt()-.5)*3,1.5,0,1.3,.8+lt()*.8,h,.2,{no:1.6,can:1.5})}else c>0&&lt()<c*.8?U.mot1(l+(lt()-.5)*a.r*1.3,d.day+.1,lt()-.4,lt()-.5,2+lt()*4*c,0,.5,.14,h,.9,{kieu:1,g:-9,can:.2}):lt()<.1&&U.mot1(l+(lt()-.5)*a.r,d.day+.3,0,0,.8,0,1.8,.7,h,.12,{no:.6,can:.2})}for(let a of this.mu)a.g.visible=r(a.y,a.y),a.g.scale.setScalar(a.r*(1+.09*Re(n*3.2)));if(i<60)for(let a of this.ho||[])lt()<.05*s&&r(a[1],a[1])&&U.mot1(a[0]+(lt()-.5)*1.6,a[1]+.6,a[2]+.4,.15,.5+lt()*.4,0,2.6,.9+lt()*.7,[.95,1.05,1.02],.13,{no:.7,can:.15});let A=0;for(let a of this.bong){let d=B.vo?.[a.id];if(d!==this.vo[a.id]&&(this.vo[a.id]=d,d!==void 0)){let o=a.o(B.t,Yi(a.song,sU(0,B.t-(d+a.pha)*a.chu)));$c(o[0]-B.x,o[1]-B.y)<14&&(U.lapLanh(o[0],o[1],.3,16,[1.4,2.6,2.8]),U.keu?.("bop",o[0]))}if(r(a.y0,a.y1))for(let[o,c]of a.moi(B)){let p=this.qua[A++];if(!p)break;let l=a.o(B.t,c),x=B.r.tt==="can"&&B.r.vat===a&&B.r.nb===o,h=.9*Yi(1,c*2.2)*(x?1.08:1);p.visible=!0,p.position.set(l[0],l[1],.25),p.scale.set(h*(x?1.08:1),h*(x?.94:1),h),p.material.uniforms.sap.value=x?Yi(1,B.r.gio/B.r.han):sU(0,1-(a.song-c)/.5),c>a.song-t*1.5&&U.lapLanh(l[0],l[1],.3,8,[1.2,2,2.2])}}for(;A<this.qua.length;A++)this.qua[A].visible=!1;wA.value=-99;for(let{z:a,m:d}of this.lua){let o=a.muc(B.t),c=a.dang(B.t),p=a.muc(B.t,a.x0);if(wA.value=o,d.visible=r(a.y0-4,124),d.position.y=p,d.material.uniforms.dang.value=c,d.visible&&lt()<(.25+c*.9)*s){let l=a.x0+lt()*(a.x1-a.x0);U.mot1(l,a.muc(B.t,l)+.1,-4+lt()*6,(lt()-.5)*2,2+lt()*(3+c*7),0,1+lt(),.12+lt()*.14,[5,1.7,.3],1,{kieu:2,g:-4,can:.4})}}for(let a of this.thac)a.m.visible=r(a.a,a.b),!a.im&&a.m.visible&&lt()<.3*s&&U.mot1(a.x+(lt()-.5)*a.r,a.a+.4,a.z+.4,(lt()-.5)*1.5,1+lt()*2,0,1.1,a.k?.16:.7,a.k?[5,1.6,.25]:[.9,1.05,1.05],a.k?1:.16,a.k?{kieu:2,g:-5,can:.4}:{no:1,can:1});for(let a of this.buom){let d=a.v.o(B.t);a.g.visible=r(d[1],d[1]),a.g.position.set(d[0],d[1]+.05,.05);let o=Re(n*11)*.75;a.L.forEach((c,p)=>c.rotation.y=(p?-1:1)*(.35+o)),a.g.rotation.set(-.35,sU(-.5,Yi(.5,d[2]*.12)),-sU(-.3,Yi(.3,d[2]*.05))),a.g.visible&&lt()<.35&&U.mot1(d[0]+(lt()-.5),d[1]-.3,0,0,-.4,0,1.6,.12,[.5,2.2,2.6],.9,{kieu:2,can:.5})}}};var Al=self.__B["de-bin.bin"];var dl=self.__B["de-jpg.jpg"];var ol=self.__B["khi-bin.bin"];var cl=self.__B["khi-jpg.jpg"];var hl=self.__B["trau-bin.bin"];var pl=self.__B["trau-jpg.jpg"];var ll=self.__B["coc-bin.bin"];var ml=self.__B["coc-jpg.jpg"];var ul=self.__B["cu-meo-bin.bin"];var kl=self.__B["cu-meo-jpg.jpg"];var xl=self.__B["tuyet-bin.bin"];var Zl=self.__B["tuyet-jpg.jpg"];var Il=self.__B["co-bin.bin"];var $l=self.__B["co-jpg.jpg"];var Rl=self.__B["nguoinui-bin.bin"];var gl=self.__B["nguoinui-jpg.jpg"];var{sin:ci,cos:Ud,min:Rc,max:ur,abs:Ys,PI:kr,exp:C$,hypot:gc,atan2:S$}=Math,is=(e=0,B=0,t=0)=>new F(e,B,t),b$={de:[Al,dl,2,.55],khi:[ol,cl,1.7,.6],trau:[hl,pl,2,.62],coc:[ll,ml,1.65,.7],"cu-meo":[ul,kl,1.6,.68],tuyet:[xl,Zl,2,.62]},K$={1:{lay:()=>[Rl,gl],H:141,mayV:[8.5,.16],fx:.148,fy:.725,rm:8.2,ke:1,mieng:[68,13,.038,17,6.5],may:[112,8],ma:[82,27],y:85,kS:void 0,da:[".62,.33,.2",".86,.55,.38"],hoc:8014384,sang:1.1},2:{lay:()=>fe.ba.map(Be),H:150,mayV:[16,.36],fx:.128,fy:.585,rm:9.4,ke:1.12,sau:1.14,mieng:[54,12.5,.058,27.5,10],may:[101,8],ma:[72,27],y:112,kS:.6,da:[".36,.40,.42",".60,.67,.71"],hoc:1708560,sang:.9}},xr=class{constructor(B,t){this.canh=B,this.man=t,this.thu=[],this.chim=[],this.rau=[],this.chuong=[];for(let d of t.vat){if(d.loai==="thu"){let[o,c]=b$[d.con]||fe[d.con].map(Be),p=new ut,l=new CB(ze(o),Bt(new QB({map:Ie(c),roughness:.68}),t.so===2?{ten:"thu2",rim:.9,fMau:"diffuseColor.rgb=max(vec3(0.),mix(vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),diffuseColor.rgb,1.35))*1.12+.012;"}:{ten:"thu",rim:.9,fMau:"diffuseColor.rgb*=1.06;"}));l.castShadow=l.receiveShadow=!0,p.add(l),p.position.set(d.x,d.y-.05,-.1),p.rotation.y=d.huong*.45,B.add(p),d.zRang=.85;let x=new CB(id(.17,.24,.13),Bt(new QB({color:15779402,roughness:.25}),{ten:"rangsau",fSang:"totalEmissiveRadiance+=vec3(1.,.16,.05)*(.25+.35*(.5+.5*sin(uT*6.)));"}));x.rotation.z=kr,x.scale.setScalar(.72),x.position.set(d.rx,d.ry+.1,.85),B.add(x),this.thu.push({v:d,g:p,m:l,r:x,vui:0,x:p.position.x}),l.position.y=d.con==="coc"||d.con==="cu-meo"?-.08:0}if(d.loai==="chim"&&t.so===1){let o=new CB(ze(Il),Bt(new QB({map:Ie($l),roughness:.7,side:ht}),{ten:"co2",rim:.9,vDau:"",vThan:"float cx=abs(position.x)-.16; if(cx>0.&&position.y>1.0){ float f=sin(uT*6.4-cx*1.5); float a=f*.95*smoothstep(0.,.5,cx)-.12; transformed.y=mix(position.y,1.52,.75)+sin(a)*cx; transformed.x=sign(position.x)*(.16+cos(a)*cx); }"}));o.castShadow=!0;let c=new ut;c.add(o),o.position.y=-.75,B.add(c),this.chim.push({v:d,g:c})}if(d.loai==="rau"){let c=new dt,p=7,l=new Float32Array(15*p*3*5),x=new Float32Array(l.length),h=[],m=new Float32Array(15*p*5);for(let Z=0;Z<5;Z++)for(let I=0;I<=14;I++)for(let M=0;M<p;M++){let R=Z*15*p+I*p+M;if(m[R]=I/14,I<14){let k=(M+1)%p,$=R,q=Z*15*p+I*p+k;h.push($,$+p,q,q,$+p,q+p)}}c.setAttribute("position",new nt(l,3)),c.setAttribute("normal",new nt(x,3)),c.setAttribute("aT",new nt(m,1)),c.setIndex(h);let u=new CB(c,Bt(new QB({roughness:.6,side:ht}),{ten:"rau",rim:1.3,vDau:"attribute float aT; varying float vC;",vTG:"vC=aT;",fDau:"varying float vC;",fMau:"float vs=.5+.5*sin(vC*70.); diffuseColor.rgb=mix(vec3(.30,.15,.06),vec3(.78,.50,.20),smoothstep(.0,.9,vC))*(.78+.3*vs);"}));u.castShadow=!0,u.frustumCulled=!1,B.add(u),this.rau.push({v:d,m:u,n:14,S:p,lx:0,vx:0,ly:0,keo:0})}}let i=Bt(new QB({color:12157506,metalness:1,roughness:.34}),{ten:"dong",rim:1}),U=Bt(new QB({color:7224098,roughness:.75}),{ten:"go",rim:.7}),s=[[0,.98],[.12,.97],[.21,.9],[.25,.76],[.27,.55],[.3,.34],[.37,.14],[.46,0],[.42,-.02],[.34,.1],[.25,.3]].map(([d,o])=>new pB(d,o)),n=new De(s,32),r=new ke(.075,.1,2.5,10),A=new ke(.085,.085,2.3,10),a=new Ne(2.7,.09,.75,14,1,1);{let d=a.attributes.position;for(let o=0;o<d.count;o++)d.setY(o,d.getY(o)+(d.getX(o)/1.35)**2*.24-Ys(d.getZ(o))*.45);a.computeVertexNormals()}t.chuong.forEach((d,o)=>{let c=new ut,p=new CB(r,U),l=new CB(r,U),x=new CB(A,U),h=new CB(a,Bt(new QB({color:10238762,roughness:.6}),{ten:"mai",rim:.8})),m=new ut,u=new CB(n,i);p.position.set(-.95,1.2,0),l.position.set(.95,1.2,0),x.rotation.z=kr/2,x.position.y=2.2,h.position.y=2.52,u.position.y=-1.12,m.position.y=2.15,m.add(u);let Z=new CB(new zt(.17,16,12),new ee({color:3811874}));Z.scale.y=1.25,Z.position.set(1.2,1.95,.15),c.add(p,l,x,h,m,Z),c.traverse(M=>{M.isMesh&&M!==Z&&(M.castShadow=M.receiveShadow=!0)});let I=d.y;for(;t.dh.d(d.x,I)>.02&&I>d.y-1.5;)I-=.03;c.position.set(d.x,I-.06,-1.15),B.add(c),this.chuong.push({q:m,den:Z,v:0,a:0,sang:0})}),t.so===2&&(this.n2g=new ut,B.add(this.n2g),this.n2=new ed(this.n2g,t)),this.khongLo()}khongLo(){let B=this.Q=K$[this.man.so],[t,i]=B.lay(),U=ze(t),[s,n,r,A,a]=B.mieng,d=M=>M.toFixed(3),o=this.man.so===2;this.uMat={mo:{value:0},vui:{value:0},so:{value:0},m1:{value:is()},m2:{value:is()},nhin:{value:is(0,0,1)},con:{value:.35}};let c=this.uMat,p="float khe(vec3 p,vec3 m){ vec2 q=(p.xy-m.xy)/"+d(B.ke)+"; float a=1.-q.x*q.x/42.; float up="+(o?"4.7":"5.2")+"*mo*(1.-vui*"+(o?"-.02":".3")+")*max(a,0.), dn=(4.4*mo*(1.-vui*"+(o?"1.72":"1.55")+"))*max(a,0.); "+(o?"return max(max(q.y-up,-q.y-dn), -a*4.); }":"return max(q.y>0.?q.y-up:-q.y-dn, -a*4.); }");this.kl=new CB(U,Bt(new QB({map:Ie(i),roughness:.9}),{ten:"klo"+this.man.so,rim:.8,kS:B.kS,u:c,vDau:"varying vec3 vR; uniform float vui,so;"+(o?" attribute vec3 aC,aCn; varying vec3 vS;":""),vThan:o?"vR=position; vS=aC; transformed=mix(position,aC,vui); vNormal=normalize(normalMatrix*mix(normal,aCn,vui)); float ben=abs(position.x); float my=exp(-pow((position.y-"+d(B.may[0])+")/"+d(B.may[1])+",2.))*smoothstep(12.,26.,position.z)*smoothstep(44.,30.,ben); transformed.y+=my*so*(4.+3.*(1.-vui))*smoothstep(93.,101.,position.y);":"vR=position; float ben=abs(position.x); float mm=exp(-pow((position.y-"+d(s)+")/"+d(n)+",2.))*smoothstep(16.,30.,position.z)*smoothstep(50.,28.,ben); transformed.y+=vui*mm*(min(ben*ben*"+d(r)+","+d(A)+")-"+d(a)+"); float my=exp(-pow((position.y-"+d(B.may[0])+")/"+d(B.may[1])+",2.))*smoothstep(12.,26.,position.z)*smoothstep(44.,30.,ben); transformed.y+=my*(so*6.5+vui*("+d(B.mayV[0])+"-ben*"+d(B.mayV[1])+")); float ma=exp(-pow((position.y-"+d(B.ma[0])+")/9.,2.)-pow((ben-"+d(B.ma[1])+")/9.,2.))*smoothstep(8.,22.,position.z); transformed+=vec3(sign(position.x)*1.2,2.6,2.4)*ma*vui;",fDau:"varying vec3 vR; uniform float mo,vui; uniform vec3 m1,m2; "+(o?"varying vec3 vS; float g_mi;":"")+p,fMau:(o?"vec3 pm=mix(vR,vS,vui);":"vec3 pm=vR;")+" float kk=min(khe(pm,m1),khe(pm,m2)); if(mo>.02&&kk<0.&&vR.z>20.) discard; diffuseColor.rgb*="+d(B.sang)+"; if(mo>.02&&vR.z>20.) diffuseColor.rgb*=mix(.25,1.,smoothstep(0.,1.3,kk)); "+(o?"float gm=vui*smoothstep(86.,96.,vR.y)*smoothstep(122.,112.,vR.y)*smoothstep(46.,36.,abs(vR.x))*smoothstep(14.,26.,vR.z); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.60,.60)*"+d(B.sang)+",gm*.75); float hg=vui*exp(-pow((vR.y-70.)/9.,2.)-pow((abs(vR.x)-29.)/9.,2.)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.52,.46),hg*.55); { float mep=vui*smoothstep(27.,19.,abs(vR.x))*smoothstep(46.,52.,vR.y)*smoothstep(69.,64.,vR.y)*smoothstep(20.,28.,vR.z); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.60,.60)*"+d(B.sang)+",mep*.8); float b2=vS.x*vS.x, k=smoothstep(.25,1.,vui), tr=55.6+b2*.019, du=55.6-5.2*k+b2*.034, kh=min(tr-vS.y,vS.y-du); g_mi=0.; if(vS.z>20.&&k>.0){ float moi=smoothstep(-2.,-.1,kh)*smoothstep(21.,17.,abs(vS.x)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.33,.31),moi*.7*k); g_mi=smoothstep(-.12,.12,kh)*smoothstep(.12,.4,k); float sa=(tr-vS.y)/max(.1,tr-du); vec3 tm=mix(vec3(.07,.012,.02),vec3(.60,.16,.18),smoothstep(.55,.95,sa+.02*sin(vS.x))*smoothstep(13.,8.,abs(vS.x))); vec2 r1=vec2((vS.x+3.7)/2.15,(tr-vS.y)/2.5), r2=vec2((vS.x-5.1)/1.85,(tr-vS.y)/2.1); r1*=r1; r2*=r2; float e1=r1.x*r1.x+r1.y*r1.y,e2=r2.x*r2.x+r2.y*r2.y, rg=max(smoothstep(1.12,.88,e1),smoothstep(1.12,.88,e2)); tm=mix(tm,vec3(.97,.91,.76)*mix(1.,.62,smoothstep(.25,1.05,min(e1,e2)))*mix(.7,1.,smoothstep(.0,.9,tr-vS.y)),rg); tm*=mix(.55,1.,smoothstep(.0,1.1,kh)); diffuseColor.rgb=mix(diffuseColor.rgb,tm,g_mi); } }":""),fSang:o?"totalEmissiveRadiance+=diffuseColor.rgb*vui*vec3(.20,.17,.16);":""})),this.kl.position.set(0,B.y,-92),this.kl.frustumCulled=!1,this.canh.add(this.kl);let l=new Yn;l.far=400,this.kl.updateMatrixWorld();let x=(M,R)=>{l.set(is(M,R,100),is(0,0,-1));let k=l.intersectObject(this.kl)[0];return k?k.point.z+92:30};this.matCau=[];let h=B.H,m=[];[[-B.fx,B.fy,"m1"],[B.fx,B.fy,"m2"]].forEach(([M,R,k])=>{let $=M*h,q=R*h,g=x($,q+B.y);c[k].value.set($,q,g);let f=B.rm,K=new CB(new zt(f,48,32),new St({toneMapped:!1,uniforms:{...pt,...c},vertexShader:"varying vec3 n,w; void main(){ n=normalize(position); w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 n,w; uniform vec3 nhin; uniform float con,uT,mo,vui; ${zi} float b(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(b(i),b(i+vec2(1,0)),f.x),mix(b(i+vec2(0,1)),b(i+vec2(1,1)),f.x),f.y); }
 void main(){ vec3 N=normalize(n); vec3 F=normalize(nhin); vec3 X=normalize(cross(vec3(0,1,0),F)),Y=cross(F,X); vec2 p=vec2(dot(N,X),dot(N,Y)); float r=length(p),a=atan(p.y,p.x); vec3 c=mix(vec3(.92,.86,.74),vec3(.75,.35,.28),smoothstep(.62,1.,r)*.7); float gan=smoothstep(.62,.7,nh(vec2(a*9.,r*7.))) *smoothstep(.45,.9,r); c=mix(c,vec3(.7,.16,.12),gan*.6); float ir=.50; float t=nh(vec2(a*22.,r*5.)); vec3 k=mix(vec3(.95,.52,.08),vec3(.35,.12,.02),smoothstep(con,ir,r)+t*.35-.1); k=mix(k,vec3(1.,.82,.3),smoothstep(con+.12,con,r)*.8); c=mix(c,k,smoothstep(ir+.015,ir-.015,r)); c=mix(c,vec3(.06,.02,.01),smoothstep(.03,0.,abs(r-ir))*.8); c=mix(c,vec3(.01,.006,.01),smoothstep(con+.02,con-.02,r)); vec3 l=normalize(vec3(-.35,.75,.7)); c*=.35+.75*max(dot(N,l),0.); vec3 v=normalize(uCam-w),h=normalize(l+v); c+=vec3(1.)*pow(max(dot(N,h),0.),160.)*2.2+vec3(.6,.7,.9)*pow(max(dot(N,normalize(vec3(.4,.3,.8)+v)),0.),40.)*.25; c+=k*smoothstep(ir,.1,r)*.45; c*=mix(.4,1.,smoothstep(.95,.3,N.y+.25)); ${o?"float yU=1.2,yL=-1.2;":"float yU=mix(-.25,.62,mo)+.12*vui-.35*N.x*N.x, yL=mix(-.3,-.62,mo)+.2*N.x*N.x; yL=mix(yL,-.1-.55*N.x*N.x,vui);"} float mi=max(smoothstep(yU-.012,yU+.012,N.y),smoothstep(yL+.012,yL-.012,N.y)); float mep=min(abs(N.y-yU),abs(N.y-yL)); vec3 da=mix(vec3(${B.da[0]}),vec3(${B.da[1]}),nh(N.xy*7.)*.5+.3)*(${this.man.so===2?".42+.46":".42+.75"}*max(dot(N,l),0.)); da*=mix(.45,1.,smoothstep(0.,.07,mep)); da*=${this.man.so===2?".98+.02*sin(mep*30.)":".9+.1*sin(mep*46.)"}; c*=mix(.45,1.,smoothstep(0.,.13,yU-N.y)); c=mix(c,da,mi); ${o?"c=mix(c,vec3(.10,.05,.045),smoothstep(.46,.62,N.y));":""} gl_FragColor=vec4(suong(c,w),1.); }`}));K.position.set($,q,g-f*(B.sau||.8));let N=new CB(new zt(f*(B.sau?1.12:1.5),24,16),Bt(new QB({color:B.hoc,roughness:.95}),o?{ten:"hoc2",rim:0,kS:0}:{ten:"hoc",rim:0}));N.position.set($,q,g-f*1.9),this.kl.add(N),this.kl.add(K),this.matCau.push(K,N),m.push([$,q,g-f*(B.sau||.8),f])}),o&&rl(U,m);let u=id(17,56,15,.5,.12);{let M=u.attributes.position;for(let R=0;R<M.count;R++){let k=M.getY(R),$=k/56,q=S$(M.getZ(R),M.getX(R)),g=1+.05*Ud(q*4)*$;M.setX(R,M.getX(R)*g),M.setZ(R,M.getZ(R)*g),$>.86&&M.setY(R,k-2.4*ur(0,1-gc(M.getX(R),M.getZ(R))/6))}u.computeVertexNormals()}if(this.dinh=new CB(u,Bt(new QB({roughness:.25}),{ten:"dinh",kS:.4,rim:1,vDau:"varying vec3 vR;",vThan:"vR=position;",fDau:"varying vec3 vR;",fMau:"float hs=length((vR.xy-vec2(1.6,31.))/vec2(3.6,7.4)); float nn=sin(vR.x*2.1+vR.y)*.12+sin(vR.y*1.7)*.1; diffuseColor.rgb=mix(vec3(.9,.87,.8),vec3(.8,.66,.42),smoothstep(18.,2.,vR.y)*.8); if(vR.z>0.) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.04,.02),smoothstep(1.08,.92,hs+nn)); "})),this.man.so===2){let[M,R]=fe.rangkhon.map(Be),k=new CB(ze(M),Bt(new QB({map:Ie(R),roughness:.22}),{ten:"rangkhon",kS:.4,rim:1,fMau:"diffuseColor.rgb*=1.06;"}));k.scale.setScalar(15),k.frustumCulled=!1,this.dinh=new ut,this.dinh.add(k)}this.dinh.frustumCulled=!1,this.canh.add(this.dinh);let Z=new zt(1,32,20),I=Z.attributes.position;for(let M=0;M<I.count;M++){let R=I.getX(M),k=I.getY(M),$=I.getZ(M),q=1+.16*ci(R*5+k*3)+.1*ci(k*9+$*6);I.setXYZ(M,R*q,k*q,$*q)}Z.computeVertexNormals(),this.sau=new CB(Z,this.man.so===2?Bt(new QB({roughness:.24}),{ten:"sau2",rim:1.2,vDau:"varying vec3 vR,vNo;",vThan:"vR=position; vNo=normal;",fDau:"varying vec3 vR,vNo; float g_ne;",fMau:"vec3 q=vR*3.1; q+=.45*vec3(sin(q.y*1.7),sin(q.z*1.9+q.x),sin(q.x*1.5)); g_ne=smoothstep(.17,.0,abs(sin(q.x)*cos(q.y)+sin(q.z)*.5)); float lo=smoothstep(.75,1.25,length(vR)); diffuseColor.rgb=mix(vec3(.05,.012,.012),vec3(.40,.05,.035),lo)*(.55+.45*vNo.y*.5+.25);",fSang:"float np=.5+.5*sin(uT*5.); totalEmissiveRadiance+=vec3(1.5,.22,.03)*g_ne*(.35+.9*np*np);"}):Bt(new QB({color:1837830,roughness:.28}),{ten:"sau",rim:1.4,fSang:"float np=.5+.5*sin(uT*5.); totalEmissiveRadiance+=vec3(1.,.11,.03)*(.42+.5*np*np)*(.35+.65*max(0.,normal.z));"})),this.sau.position.set(this.man.dich[0],this.man.dich[1]-.15,.95),this.sau.scale.set(.72,.62,.42),this.canh.add(this.sau)}mot(B,t,i,U){let s=pt.uT.value,n=Z=>1-C$(-t*Z),r=B.r,A=i.camY??B.y,a=this.man,d=a.so===2;this.n2?.mot(B,t,A,U,i.net);for(let Z of this.thu){let{v:I,g:M,m:R}=Z,k=B.chua.includes(I.id);if(Z.r.visible=!k&&Ys(I.y-A)<30,M.visible=Ys(I.y-A)<30,!M.visible)continue;let $=r.tt==="can"&&r.vat===I,q=$?r.gio/r.han:0,g=ci(s*2.2+I.x)*.018;Z.vui=ur(0,Z.vui-t);let f=k?Ys(ci(s*3.2+I.x))*.1+(Z.vui>0?Ys(ci(s*11))*.55:0):0;M.position.y=I.y-.05+f,M.position.x=Z.x+($?ci(s*68)*.05*q:0),R.scale.set(1-g*.6+q*.12,1+g-q*.1,1-g*.6+q*.12),R.rotation.z=$?ci(s*41)*.05*q:k?ci(s*3.2+I.x)*.05:ci(s*1.1)*.035,Z.r.position.set(I.rx,I.ry+.1+g*2,.85),Z.r.rotation.z=kr+ci(s*($?50:7))*($?.3:.07),!k&&Math.random()<t*1.6&&U.nuocMat(I.rx-I.huong*.1,I.ry+.45,.8)}for(let Z of this.chim){let I=Z.v.o(B.t);Z.g.position.set(I[0],I[1]+.35,.05);let M=I[2]>=0?1:-1;Z.h=(Z.h??M)+(M-(Z.h??M))*n(5),Z.g.rotation.set(.35,Z.h*.95,-Z.h*.08),Z.v.zRang=.3}for(let Z of this.rau){let I=Z.v,M=I.an(B);if(Z.m.visible=Ys(I.y-A)<26,!Z.m.visible)continue;let R=r.tt==="can"&&r.vat===I,k=0,$=0,q=I.y-I.h*.7;if(R){let b=gc(B.x-I.x,B.y-r.yc)||1,O=ur(0,b-r.L)*.35;k=(B.x-I.x)/b*O,$=(B.y-r.yc)/b*O,q=r.yc,Z.yc=q}else gc(B.x-I.x,B.y-(I.y-I.h*.6))<1.3&&(k=-(B.x-I.x)*0+B.vx*.05);Z.vx+=((k+ci(s*1.1+I.x)*.1-Z.lx)*130-Z.vx*5)*Rc(t,.02),Z.lx+=Z.vx*Rc(t,.02),Z.ly+=($-Z.ly)*n(20);let g=I.h*(M?ur(.12,1-(B.t-B.dut[I.id])*5)*(B.t-B.dut[I.id]>3?(B.t-B.dut[I.id]-3)/2:1):1),f=Z.m.geometry.attributes.position.array,K=Z.m.geometry.attributes.normal.array,N=(I.y-(Z.yc??q))/I.h;I.lx=Z.lx,I.ly=Z.ly;for(let b=0;b<5;b++)for(let O=0;O<=Z.n;O++){let G=O/Z.n,j=G*g,v=Rc(1,G/ur(.1,N)),z=I.x+Z.lx*v+ci(s*1.4+G*3+I.x)*.05*G,y=I.y+.15-j+Z.ly*v,H=b/5*2*kr+G*9,Y=.085*(1-G*.35)+(G>.88?(G-.88)*.8:0),nB=.062*(1-G*.45)*(G>.97?.4:1),T=z+Ud(H)*Y,V=ci(H)*Y+.05;for(let iB=0;iB<Z.S;iB++){let dB=iB/Z.S*2*kr,rB=(b*(Z.n+1)*Z.S+O*Z.S+iB)*3;f[rB]=T+Ud(dB)*nB,f[rB+1]=y,f[rB+2]=V+ci(dB)*nB,K[rB]=Ud(dB),K[rB+1]=.15,K[rB+2]=ci(dB)}}Z.m.geometry.attributes.position.needsUpdate=!0,Z.m.geometry.attributes.normal.needsUpdate=!0}this.chuong.forEach((Z,I)=>{Z.v+=(-Z.a*34-Z.v*.9)*t,Z.a+=Z.v*t,Z.q.rotation.z=Z.a;let M=I<=B.chuong?1:0;Z.sang+=(M-Z.sang)*n(4),Z.den.material.color.setRGB(.12+5.5*Z.sang,.08+2.6*Z.sang,.06+.7*Z.sang)});let o=this.uMat,c=i.mat??(B.y>a.moMat||this.daMo?1:0);c&&!this.daMo&&i.mat===void 0&&(this.daMo=!0,i.sk?.("mat"));let p=c*(i.mat===void 0?.92:1),l=i.mat!==void 0||i.ketPhim?1:s%5.3<.16||s%11.7<.12?.6:1;o.mo.value+=(p*l-o.mo.value)*n(this.moXong?26:1.6),o.mo.value>.8&&(this.moXong=!0),c||(this.moXong=!1),o.vui.value+=((i.vui||0)-o.vui.value)*n(2.5),o.so.value+=((i.so?1:i.mat===void 0&&this.moXong?.35:0)-o.so.value)*n(9),this.kl.position.z=-92+(i.klz||0);let x=this._t=this._t||is();x.set((i.nhinToi?.[0]??B.x)*1.6,((i.nhinToi?.[1]??B.y)-a.dich[1]+16.7)*1.2,60).normalize(),o.nhin.value.lerp(x,n(7)).normalize(),o.con.value+=((r.tt==="can"&&B.y>a.moMat-8||i.so?.17:.27)-o.con.value)*n(6),this.matCau.forEach(Z=>Z.visible=o.mo.value>.02);let h=d&&A<80&&!i.ketPhim;this.kl.visible=d?h?A<58:A>150||!!i.ketPhim:A>60||!!i.ketPhim,this.kl.position.y=this.Q.y+ci(s*.55)*.7,this.kl.position.x=0,this.kl.scale.setScalar(1),h&&(this.kl.position.set(34+(i.camX||0)*.93,(i.cy??A)-52,-300),this.kl.scale.setScalar(.9));let m=this.sau;if(m.visible=!B.xong&&A>a.dungDich-19&&!i.ketPhim,m.visible){let Z=r.vat?.loai==="cuoi"?r.gio/r.han:0,I=1+.06*ci(s*5)+Z*.45;m.scale.set(.72*I,.62*I,.42*I),m.position.x=a.dich[0]+ci(s*61)*.08*Z,m.position.y=a.dich[1]-.15+Z*.35}let u=this.dinh;i.ketPhim||(d?(u.visible=this.kl.visible&&h,u.scale.set(.62,.72,.62),u.position.copy(this.kl.position).add(this._d||=is(17,131,14)),u.rotation.set(.2,-.2,1.28)):(u.visible=A<100,u.scale.setScalar(1.12),u.position.set(27+(i.camX||0)*.93,(i.cy??A)+3,-235),u.rotation.set(0,-.3,-.06)))}};var{sin:nU,cos:sd,min:Mc,max:NC,PI:JC,hypot:GC,atan2:Ds,random:_B,exp:N$}=Math,nd=class{constructor(B){let t=this.n=1400;this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.c=new Float32Array(t*4),this.k=new Float32Array(t*3),this.t=new Float32Array(t),this.T=new Float32Array(t).fill(1),this.f=new Float32Array(t*3),this.mau=new Float32Array(t*4),this.i=0;let i=this.g=new dt;i.setAttribute("position",new nt(this.p,3)),i.setAttribute("c",new nt(this.c,4)),i.setAttribute("k",new nt(this.k,3)),this.m=new bn(i,new St({transparent:!0,depthWrite:!1,toneMapped:!1,blending:La,blendSrc:Pa,blendDst:Dn,uniforms:{...pt,cao:{value:720}},vertexShader:"attribute vec4 c; attribute vec3 k; varying vec4 vc; varying vec3 vk; varying vec3 w; uniform float cao; void main(){ vc=c; vk=k; w=position; vec4 q=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=k.x*cao*projectionMatrix[1][1]*.5/-q.z; }",fragmentShader:`varying vec4 vc; varying vec3 vk; varying vec3 w; ${zi} void main(){ vec2 p=gl_PointCoord-.5; float a; float s=sin(vk.y),e=cos(vk.y); p=mat2(e,s,-s,e)*p; float l=length(p)*2.; if(vk.z<.5){ float n=sin(p.x*9.+vk.y*5.)*sin(p.y*11.+vk.y*3.)*.16; a=smoothstep(1.,.15,l+n); a*=a; } else if(vk.z<1.5){ a=smoothstep(1.,.5,l*.95); } else if(vk.z<2.5){ a=max(0.,1.-l)*max(max(0.,1.-abs(p.x)*16.),max(0.,1.-abs(p.y)*16.))+exp(-l*l*14.); } else { a=smoothstep(1.,.7,length(p*vec2(5.,2.))); } a*=vc.a; float ph=1.-vk.z*0.; vec3 k=vc.rgb; if(vk.z<.5) k*=.75+.5*smoothstep(.4,-.4,gl_PointCoord.y-.5); gl_FragColor=vec4(k*a, a*(vk.z>1.5&&vk.z<2.5?.0:1.)); }`})),this.m.frustumCulled=!1,this.m.renderOrder=20,B.add(this.m);let U=this.nM=90,s=this.vlM=Bt(new QB({roughness:.9}),{ten:"manh",rim:.6}),n=new Ye(1,0);this.mn=new Li(n,s,U),this.mn.castShadow=!0,this.mn.frustumCulled=!1,this.mn.setColorAt(0,new LB(1,1,1)),this.mp=Array.from({length:U},()=>({s:0,t:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,r:new mi,w:0})),this.im=0,B.add(this.mn),this.mt=new Ut,this.q=new Qt,this.vv=new F,this.vs=new F;for(let A=0;A<U;A++)this.mn.setMatrixAt(A,this.mt.makeScale(0,0,0));let r=(A,a)=>{let d=new CB(new ui(1,1),new St({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...pt,...a},vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:A}));return d.renderOrder=30,d.frustumCulled=!1,B.add(d),d};this.ngam=r("varying vec2 v; uniform float ok,a; uniform float uT; void main(){ float r=length(v)*2.; float g=atan(v.y,v.x); float k; vec3 c; if(ok>.5){ float rang=.5+.5*cos(g*12.); float vong=smoothstep(.06,.02,abs(r-.62+rang*.09))*step(.22,abs(sin(g))); k=vong+smoothstep(.13,.07,r); c=vec3(1.,1.,.96)*1.5; } else { vec2 q=abs(v); k=smoothstep(.05,.02,abs(q.x-q.y))*step(r,.62); c=vec3(.75,.78,.86); } float bong=smoothstep(.95,.5,r)*.28; gl_FragColor=vec4(mix(vec3(0.),c,k),max(k,bong)*a); }",{ok:{value:1},a:{value:1}}),this.ten=r("varying vec2 v; uniform float q,a; void main(){ float x=v.x+.5,y=abs(v.y); float than=step(x,.66)*smoothstep(.12,.10,y)*smoothstep(.0,.06,x); float dau=step(.62,x)*smoothstep(.0,.02,(1.-x)*.78-y); float k=max(than,dau); float vien=max(step(x,.68)*smoothstep(.17,.15,y),step(.58,x)*smoothstep(.0,.02,(1.05-x)*.86-y)); vec3 c=mix(vec3(1.,.96,.88),vec3(1.7,.16,.08),smoothstep(.15,.9,q)); float day=smoothstep(q+.02,q-.02,x); c=mix(vec3(.95,.93,.9)*.75,c,day); gl_FragColor=vec4(mix(vec3(.08,.03,.05),c,k),max(k,vien*.75)*a); }",{q:{value:0},a:{value:0}}),this.troi=0}mot1(B,t,i,U,s,n,r,A,a,d,o={}){let c=this.i=(this.i+1)%this.n,p=c*3;this.p[p]=B,this.p[p+1]=t,this.p[p+2]=i,this.v[p]=U,this.v[p+1]=s,this.v[p+2]=n,this.t[c]=0,this.T[c]=r,this.k[p]=A,this.k[p+1]=_B()*6.28,this.k[p+2]=o.kieu??0,this.f[p]=o.g??0,this.f[p+1]=o.no??0,this.f[p+2]=o.can??1.5,this.mau.set([a[0],a[1],a[2],d],c*4)}bui(B,t,i,U,s=10,n=1,r=[.8,.64,.46]){for(let A=0;A<s;A++){let a=Ds(U,i)+(_B()-.5)*2.6,d=(.8+_B()*3)*n;this.mot1(B,t,.3+(_B()-.4)*1.2,sd(a)*d,nU(a)*d,(_B()-.3)*1.6,.6+_B()*.7,.35+_B()*.5,r,.42,{no:1.6,can:3.4,g:-.4})}}manh(B,t,i,U,s=8,n=1,r=11039551){let A=this._c=this._c||new LB;for(let a=0;a<s;a++){let d=this.mp[this.im=(this.im+1)%this.nM],o=Ds(U,i)+(_B()-.5)*2,c=(3+_B()*6)*n;Object.assign(d,{s:.05+_B()*.13,t:0,x:B,y:t,z:.3,vx:sd(o)*c,vy:nU(o)*c+2,vz:(_B()-.2)*4,w:(_B()-.5)*20}),this.mn.setColorAt(this.im,A.set(r).multiplyScalar(.7+_B()*.6))}this.mn.instanceColor.needsUpdate=!0}lua(B,t,i,U,s=16){for(let n=0;n<s;n++){let r=Ds(U,i)+(_B()-.5)*2.2,A=3+_B()*9;this.mot1(B,t,.4,sd(r)*A,nU(r)*A,_B()*3,.2+_B()*.3,.14+_B()*.12,[6,3.4,1.2],1,{kieu:2,g:-14})}}lapLanh(B,t,i,U=14,s=[4,3.2,1.6]){for(let n=0;n<U;n++){let r=_B()*6.28,A=1+_B()*3.5;this.mot1(B,t,i,sd(r)*A,nU(r)*A+1,_B()-.5,.5+_B()*.8,.2+_B()*.25,s,1,{kieu:2,g:-2,can:2})}}nuocMat(B,t,i){this.mot1(B,t,i,(_B()-.5)*1.2,1.4,.3,.7,.09,[.7,.9,1.1],.9,{kieu:1,g:-9,can:.2})}khong2(B,t,i,U){U<.5?_B()<.6?this.mot1(B,t+4,i,.8+_B(),-.6-_B()*.5,0,6,.13+_B()*.1,_B()<.5?[1.05,.55,.68]:[1.1,.8,.84],.95,{kieu:3,can:0}):this.mot1(B,t-5,i-1,.2,.7+_B()*.6,0,5,1+_B()*1.4,[.95,1.02,1],.07,{no:.5,can:0}):U<1.5?this.mot1(B,t-2,i,(_B()-.5)*.5,.25+_B()*.5,0,6,.07+_B()*.09,_B()<.55?[.35,1.9,2.2]:[2.1,.5,1.6],.9,{kieu:_B()<.3?2:1,can:0}):U<2.5?this.mot1(B,t-7,i,(_B()-.5)*1.2,1.6+_B()*2.2,0,5,.08+_B()*.12,[4.5,1.4,.25],.9,{kieu:2,can:0}):_B()<.7?this.mot1(B,t+5,i,-.5-_B()*.6,-.7-_B()*.7,0,7,.09+_B()*.09,[.5,.47,.52],.85,{kieu:1,can:0}):this.mot1(B,t-6,i,.2,1.2+_B(),0,6,.1,[4,1.3,.3],.8,{kieu:2,can:0})}mot(B,t,i,U,s){this.m.material.uniforms.cao.value=i.caoPx||720;let n=pt.uT.value,r=[U.position.x,U.position.y];this.troi+=t;let A=i.net??1;for(;this.troi>0;){this.troi-=.045/A;let q=r[0]+(_B()-.5)*34,g=r[1]+(_B()-.35)*20,f=-5+_B()*9;if(this.man?.so===2)this.khong2(q,g,f,s);else if(s<.6)this.mot1(q,g,f,.3+_B()*.4,(_B()-.4)*.3,0,5,.06+_B()*.05,[2.2,1.9,1.1],.8,{kieu:1,can:0});else if(s<1.6)this.mot1(q,g+4,f,.9+_B(),-.6-_B()*.5,0,6,.17+_B()*.12,_B()<.5?[.85,.32,.12]:[.9,.55,.16],.95,{kieu:3,can:0,g:0});else if(s<2.6)for(let K=0;K<2;K++)this.mot1(q+(K?_B()*8:0),g+5,f,-1.2-_B(),-1.3-_B()*1.2,0,7,.07+_B()*.09,[1,1.05,1.2],.9,{kieu:1,can:0});else this.mot1(q,g,f,.3,.25+_B()*.4,0,5,.08+_B()*.1,[3,2.3,1.2],.8,{kieu:2,can:0})}if(this.man?.so===1&&Math.abs(B.y-126)<24){let q=this.man.nhip(B.t);if(_B()<Math.abs(q)*t*95){let g=q>0;this.mot1(-6.4+_B()*5.2,g?114+_B()*14:121+_B()*16,_B()*1.6-.8,(_B()-.5)*.4,q*(15+_B()*6),0,.9,.7+_B()*.8,[.75,.9,1.05],.17,{no:1.2,can:.4}),_B()<.5&&this.mot1(-6.4+_B()*5.2,g?114+_B()*12:124+_B()*13,.6,0,q*(18+_B()*8),0,.7,.14,[1.4,1.6,1.9],.8,{kieu:1,can:0})}}let{p:a,v:d,c:o,k:c,f:p,mau:l}=this;for(let q=0;q<this.n;q++){if(this.t[q]>=this.T[q]){c[q*3]=0;continue}this.t[q]+=t;let g=q*3,f=Mc(1,this.t[q]/this.T[q]),K=N$(-p[g+2]*t);d[g]*=K,d[g+1]=d[g+1]*K+p[g]*t,d[g+2]*=K,a[g]+=d[g]*t,a[g+1]+=d[g+1]*t,a[g+2]+=d[g+2]*t,c[g]+=p[g+1]*t*(1-f),c[g+2]>2.5&&(c[g+1]+=t*3,d[g]+=nU(n*2+q)*t*2);let N=q*4,b=l[N+3]*Mc(1,f*9)*(1-f*f);o[N]=l[N],o[N+1]=l[N+1],o[N+2]=l[N+2],o[N+3]=f>=1?0:b,f>=1&&(c[g]=0)}for(let q of["position","c","k"])this.g.attributes[q].needsUpdate=!0;for(let q=0;q<this.nM;q++){let g=this.mp[q];if(g.t>1.6)continue;g.t+=t,g.vy-=20*t,g.x+=g.vx*t,g.y+=g.vy*t,g.z+=g.vz*t,g.r.x+=g.w*t,g.r.y+=g.w*.7*t;let f=g.t>1.6?0:g.s*Mc(1,(1.6-g.t)*3);this.mn.setMatrixAt(q,this.mt.compose(this.vv.set(g.x,g.y,g.z),this.q.setFromEuler(g.r),this.vs.set(f,f*.75,f)))}this.mn.instanceMatrix.needsUpdate=!0;let x=this.ngam,h=i.ngam,m=B.r;if(x.visible=!!h&&m.tt==="nghi"&&!i.an,x.visible){let q=this.vn||(this.vn={x:h.x,y:h.y,g:0,t:-9}),g=n-q.t>.12,f=g?1:1-Math.exp(-(n-q.t)*26);if(q.t=n,q.x+=(h.x-q.x)*f,q.y+=(h.y-q.y)*f,h.huong){let N=Ds(h.huong[1],h.huong[0])-q.g;N=Ds(nU(N),Math.cos(N)),q.g+=N*(g?1:f*.7)}x.position.set(q.x,q.y,.9);let K=.95+nU(n*6)*.05;x.scale.setScalar(K),x.material.uniforms.ok.value=h.duoc?1:0,x.material.uniforms.a.value=.95}let u=this.ten;u.visible=!1;let Z,I,M=0,R=0,k,$;if(m.tt==="can"&&!m.vat&&m.m!==2?([Z,I]=i.huongHat(m.nx,m.ny),M=m.gio/m.han,R=1,k=m.x,$=m.y):x.visible&&h.duoc&&!h.vat&&h.m!==2&&h.huong&&(Z=Math.cos(this.vn.g),I=nU(this.vn.g),R=.6,k=this.vn.x,$=this.vn.y),R){u.visible=!0;let q=1.25+M*.75+(M>.7?nU(n*40)*.08:0);u.scale.set(q,.85+M*.3,1),u.position.set(k+Z*(.55+q*.5),$+I*(.55+q*.5),1),u.rotation.z=Ds(I,Z),u.material.uniforms.q.value=M,u.material.uniforms.a.value=R}}};var{sin:Zr,min:qc,max:J$,exp:Ml,PI:Bn,abs:XC}=Math,Ir=(e,B,t={})=>Bt(new QB({color:B,roughness:.6,...t}),{ten:e,rim:1}),G$=e=>(e.traverse(B=>B.castShadow=!0),e),rd=class{constructor(B){this.cu=B,this.g=null,this.mo=0}doi(B){this.g&&(this.g.removeFromParent(),this.g.traverse(s=>{s.geometry?.dispose(),s.material?.dispose()}));let t=this.g=new ut,i=this.cu.dau,U=this.cu.x[this.cu.i.lung2];if(this.dong=()=>{},B==="tho"){let s=Ir("tai",16775152,{roughness:.85}),n=Ir("tai",16752059,{roughness:.85}),r=[-1,1].map(d=>{let o=new ut,c=new ut,p=(l,x,h,m,u)=>{let Z=new CB(new zt(1,16,12),l);return Z.scale.set(x,u,.03),Z.position.set(0,h,m),Z};return o.add(p(s,.06,.1,0,.13)),c.position.y=.2,c.add(p(s,.058,.1,0,.14),p(n,.034,.07,.016,.11)),o.add(c,p(n,.036,.11,.016,.1)),o.position.set(d*.075,.45,-.03),t.add(o),[o,c]});i.add(t);let A=0,a=0;this.dong=(d,o,c)=>{A+=((-d.vy*.055-a)*160-A*9)*qc(o,.02),a+=A*qc(o,.02),r.forEach(([p,l],x)=>{let h=x?1:-1,m=J$(-.9,qc(1.1,a));p.rotation.set(-.12+m*.4,0,-h*(.2-m*.12)+Zr(c*1.7+x)*.03),l.rotation.set(.25+m*.7,0,-h*.18+Zr(c*2.3+x*2)*.06)})}}if(B==="ca"){let s=new $U;s.moveTo(-.17,0),s.quadraticCurveTo(-.05,.3,.24,.42),s.quadraticCurveTo(.12,.2,.17,0),s.lineTo(-.17,0);let n=new CB(new vU(s,{depth:.035,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:3,curveSegments:12}).translate(0,0,-.018),Ir("vay",5997736,{roughness:.35}));n.rotation.set(-Bn/2,0,Bn/2,"YXZ"),n.rotation.set(0,Bn/2,-Bn/2+.25,"YZX"),t.position.set(0,.06,-.13),t.add(n),U.add(t),this.dong=(r,A,a)=>t.rotation.y=Zr(a*3)*.12}if(B==="ma"){let s=Ir("doi",2756656,{side:ht}),n=[-1,1].map(r=>{let A=new ut,a=new CB(ws(),s);return a.scale.set(r*1.75,1.75,1),A.add(a),A.position.set(r*.05,.12,-.17),t.add(A),A});U.add(t),this.dong=(r,A,a)=>{this.mo+=((r.luon?1:0)-this.mo)*(1-Ml(-A*9));let d=this.mo;n.forEach((o,c)=>{let p=c?1:-1;o.rotation.set(0,p*(1.15-d*1.05)+p*Zr(a*6)*.06*(1-d),p*(-.9+d*1+Zr(a*8)*.16*d));let l=.62+d*.5;o.scale.set(l,l,1)})}}if(B==="cot"){let s=uc(Ir("kl2",15249482,{metalness:1,roughness:.25}));s.scale.setScalar(1.6),s.rotation.y=-Bn/2,t.add(s),t.position.set(0,.04,-.13),U.add(t);let n=0,r=0;this.dong=(A,a)=>{let d=A.r.tt==="can"?11:A.dat>0?1.2:4;r+=(d-r)*(1-Ml(-a*5)),n+=r*a,s.children.forEach(()=>{}),s.quaternion.setFromAxisAngle(j$,n).multiply(z$)}}if(B==="vang"){let s=kc(xc(),Bd(),.105);s.position.set(0,.475,-.035),s.rotation.set(-.12,0,.1),t.add(s),i.add(t)}G$(t)}mot(B,t){this.dong(B,t,pt.uT.value)}},j$=new F(0,0,1),z$=new Qt().setFromAxisAngle(new F(0,1,0),-Bn/2);var ad=class{constructor(B){this.kieu=matchMedia("(pointer:coarse)").matches?"cham":"chuot",this.ph={},this.mx=innerWidth*.6,this.my=innerHeight*.35,this.bam=!1,this.phai=!1,this.ngon=null,this.can2=null,this.tay=null,this.sk=[],this.tat=!0,this.rx=1,this.ry=.6;let t=(U,s)=>{if(U.repeat){/^(Key[AD]|Arrow(Left|Right))$/.test(U.code)&&(this.ph[U.code]=!0),/^(Space|Arrow)/.test(U.code)&&!(U.target.closest&&U.target.closest("button"))&&U.preventDefault();return}["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(U.code)&&!(U.target.closest&&U.target.closest("button"))&&U.preventDefault(),this.ph[U.code]=s,s&&(this.kieu==="cham"&&this.doiKieu("chuot"),(U.code==="Escape"||U.code==="KeyP")&&this.sk.push("dung"))};addEventListener("keydown",U=>t(U,!0)),addEventListener("keyup",U=>t(U,!1)),addEventListener("contextmenu",U=>U.preventDefault()),addEventListener("blur",()=>this.nhaHet()),document.addEventListener("visibilitychange",()=>document.hidden&&this.nhaHet()),B.addEventListener("pointerdown",U=>{if(U.pointerType==="touch"){this.doiKieu("cham");try{B.setPointerCapture(U.pointerId)}catch{}let s=innerWidth,n=innerHeight,r=Math.min(s*.46,300),A=Math.min(n*.52,300);if(!this.anDi&&!this.can2&&U.clientX<r&&U.clientY>n-A){this.can2={id:U.pointerId,x0:U.clientX,y0:U.clientY,x:0,y:0},this.veCan();return}this.ngon||(this.ngon={id:U.pointerId},this.mx=this.nx=U.clientX,this.my=this.ny=U.clientY,this.bam=!0);return}this.doiKieu("chuot"),this.mx=U.clientX,this.my=U.clientY,U.button===0&&(this.bam=!0),U.button===2&&(this.phai=!0)}),addEventListener("pointermove",U=>{if(U.pointerType==="touch"){if(this.can2?.id===U.pointerId){let s=this.can2,n=U.clientX-s.x0,r=U.clientY-s.y0,A=Math.hypot(n,r),a=44;if(A>a){let d=1-a/A;s.x0+=n*d,s.y0+=r*d,n-=n*d,r-=r*d}s.x=n/a,s.y=r/a,this.veCan()}else this.ngon?.id===U.pointerId&&this.bam&&(this.mx=U.clientX,this.my=U.clientY);return}this.mx=U.clientX,this.my=U.clientY,this.kieu==="cam"&&Math.hypot(U.movementX,U.movementY)>3&&this.doiKieu("chuot")});let i=U=>{if(U.pointerType==="touch"){this.can2?.id===U.pointerId&&(this.can2=null,this.veCan()),this.ngon?.id===U.pointerId&&(this.ngon=null,this.bam=!1);return}(U.type==="pointercancel"||U.button===0)&&(this.bam=!1),(U.type==="pointercancel"||U.button===2)&&(this.phai=!1)};addEventListener("pointerup",i),addEventListener("pointercancel",i)}doiKieu(B){this.kieu!==B&&(this.kieu=B,this.sk.push("kieu"))}an(B){this.anDi=!!B,document.getElementById("can2").classList.toggle("an",this.anDi),B&&(this.can2=null,this.veCan())}nhaHet(){this.ph={},this.bam=this.phai=!1,this.ngon=this.can2=null,this.veCan()}veCan(){let B=this.eCan||(this.eCan=document.getElementById("can2"));if(!B)return;let t=this.can2,i=B.firstElementChild;if(B.classList.toggle("cam",!!t),!t){B.style.transform=i.style.transform="";return}B.style.transform=`translate(${t.x0-B.offsetLeft-B.offsetWidth/2}px,${t.y0-B.offsetTop-B.offsetHeight/2}px)`,i.style.transform=`translate(${t.x*44}px,${t.y*44}px)`}doc(B,t){let i=this.ph,U=(i.KeyD||i.ArrowRight?1:0)-(i.KeyA||i.ArrowLeft?1:0),s=this.bam||!!i.Space,n=!!(i.KeyS||i.ArrowDown||i.ShiftLeft||i.ShiftRight||this.phai);if(this.can2){let o=this.can2,c=Math.abs(o.x);c>.12&&(U=Math.sign(o.x)*Math.min(1,.25+(c-.12)*1.25)),o.y>.75&&c<.6&&(n=!0)}this.kieu==="cham"&&this.bam&&t.r.tt==="nghi"&&t.giu&&Math.hypot(this.mx-this.nx,this.my-this.ny)>18&&(this.nx=this.mx,this.ny=this.my,this.lai=!0),this.lai&&(t.giu&&this.bam?s=!1:this.lai=!1);let r=B(this.mx,this.my),A=r[0]-t.x,a=r[1]-t.y,d=navigator.getGamepads?[...navigator.getGamepads()].find(o=>o&&o.connected&&o.mapping==="standard"):null;if(d){let o=d.axes,c=Z=>d.buttons[Z]?.pressed,p=Math.abs(o[0])>.25?o[0]:0,l=Math.hypot(o[2],o[3])>.35,x=Math.hypot(o[0],o[1])>.4;(p||l||c(0)||c(7)||c(5))&&this.kieu!=="cam"&&this.doiKieu("cam"),this.kieu==="cam"&&(c(14)&&(U=-1),c(15)&&(U=1),p&&(U=Math.sign(p)*Math.min(1,Math.abs(p)*1.2)),l?(this.rx=o[2],this.ry=-o[3]):x&&!this.camCan&&(this.rx=o[0],this.ry=-o[1]),A=this.rx,a=this.ry,s=c(0)||c(7)||c(5),n=c(1)||c(6)||c(4),this.camCan=s);let m=c(9);m&&!this._st&&this.sk.push("dung"),this._st=m;let u=c(0);u&&!this._ok&&this.sk.push("ok"),this._ok=u;for(let[Z,I]of[[12,"len"],[13,"xuong"]]){let M=c(Z);M&&!this["_"+Z]&&this.sk.push(I),this["_"+Z]=M}}return this.tat?{can:!1,ax:A,ay:a,x:0,tha:!1,cham:this.kieu==="cham"}:(Math.hypot(A,a)<.05&&(A=1,a=1),{can:s,ax:A,ay:a,x:U,tha:n,cham:this.kieu!=="chuot"})}};var Ad=(e,B)=>{let t=B*Math.PI/180;return(68+e*Math.cos(t)).toFixed(1)+" "+(97+e*Math.sin(t)).toFixed(1)},ql=(e,B,t,i)=>`M${Ad(e,t)}A${e} ${e} 0 0 ${i>t?1:0} ${Ad(e,i)}L${Ad(B,i)}A${B} ${B} 0 0 ${i>t?0:1} ${Ad(B,t)}Z`,fl=(e,B)=>{let t="",i=[0,31,67,105,140],U=[30,26,29,25];for(let s=0;s<4;s++)t+=`<path class="r" d="${ql(54,U[s],180-e*(i[s]+1.8),180-e*(i[s+1]-1.8))}"/>`;return`<g class="${B}"><path class="l" d="${ql(75,48,180,180-e*143)}"/>${t}</g>`},Cl="M137 161L176 41L215 39L257 159L222 161L214 135L177 136L169 160ZM184 109L208 108L196 68ZM268 160L267 40L301 39L331 99L330 41L362 40L363 160L331 161L299 101L300 159ZM404 159L405 41L437 40L469 101L467 40L499 39L500 160L468 160L436 100L437 160ZM513 41L545 40L546 111Q546 130 558 130Q570 130 570 111L569 40L602 39L603 113Q603 163 557 163Q513 162 514 113ZM618 41L651 39L652 160L617 161Z",Sl="M170 13L183 10Q196 27 210 9L223 12Q212 37 196 36Q180 36 170 13ZM206 3L222 -25L248 -23L222 5ZM553 28L571 -3L600 -2L571 30Z",bl=`<svg class="chu" viewBox="-10 -30 666 206" role="img" aria-label="Cắn Núi"><g class="bong" transform="translate(-3 6)"><path fill-rule="evenodd" d="${Cl}"/><path d="${Sl}"/></g><g transform="translate(-8 0)"><path class="net" fill-rule="evenodd" d="${Cl}"/><path class="net" d="${Sl}"/></g>${fl(1,"hd")}${fl(-1,"ht")}</svg>`;var Kl=self.__B["ham-nhua-png.png"];var Nl=self.__B["ham-tho-png.png"];var Jl=self.__B["ham-ca-png.png"];var Gl=self.__B["ham-ma-png.png"];var jl=self.__B["ham-cot-png.png"];var zl=self.__B["ham-vang-png.png"];var _l=self.__B["the-nui-1-jpg.jpg"];var Xl=self.__B["the-nui-2-jpg.jpg"];var E$={nhua:Kl,tho:Nl,ca:Jl,ma:Gl,cot:jl,vang:zl},T$={1:_l,2:Xl},fc=e=>e.toLocaleString("vi-VN")+" m",bU=e=>{let B=document.createElement("div");return B.innerHTML=e.trim(),B.firstChild},dd=e=>{e=Math.floor(e);let B=Math.floor(e/3600),t=Math.floor(e/60)%60,i=e%60;return(B?B+":"+String(t).padStart(2,"0"):t)+":"+String(i).padStart(2,"0")},yl='<svg viewBox="0 0 24 28"><path d="M4 3c3-2 5 0 8 0s5-2 8 0c3 3 2 8 .5 12C19 19 19 26 16.500 26S14 18 12 18s-2 8-4.500 8S5 19 3.500 15C2 11 1 6 4 3z"/></svg>',od=class{constructor(B,t){this.lam=t,this.g=B,B.innerHTML=`
<div class="lop mo" id="mo"><div class="treo"><i class="chi"></i><i class="chi"></i><div class="bien"><p class="hieu">Nha khoa cụ Móm</p><h1>${bl}</h1><div class="nut" id="mo-nut"></div></div><div class="ham" id="mo-ham"></div></div></div>
<div class="lop chon" id="chon"><div class="bien"><h2>Chọn bộ răng</h2><div class="hang" id="chon-ds"></div><p id="chon-ta"></p><div class="nut" id="chon-nut"></div></div></div>
<div class="lop hud" id="hud"><div id="cao"><b>0</b><i>m</i></div><div id="rang"></div><button id="b-dung" aria-label="Tạm dừng"><span></span><span></span></button><div id="can2"><i></i></div></div>
<div id="chang"><small></small><b></b></div><div id="nhac2"></div><div id="moc"><i></i>${yl}<b></b></div><div id="nui"></div><div id="nhac"></div>
<div class="lop dung" id="dung"><h2>Nghỉ tí</h2><div class="nut" id="dung-nut"></div></div>
<div class="lop ket" id="ket"><h2></h2><div id="ket-so"></div><div class="nut" id="ket-nut"></div></div>
<div class="lop hoi" id="hoi"><p></p><div class="nut" id="hoi-nut"></div></div>
<div class="lop bang" id="bang"><div class="bien"><h2>Bảng vàng leo núi</h2><div id="bang-tab"></div><ol id="bang-ds"></ol><p id="bang-duoi"></p><div class="nut" id="bang-nut"></div></div></div><button id="xep"><svg viewBox="0 0 24 24"><path d="M2 21v-8h6v8M9 21V4h6v17M16 21V10h6v11"/></svg>Xếp hạng</button><div id="den"><span></span></div><button id="b-kin" aria-label="Phủ kín màn hình"><svg viewBox="0 0 24 24"><path class="ra" d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/><path class="vao" d="M9 3v6H3M21 9h-6V3M15 21v-6h6M3 15h6v6"/></svg></button>`,B.querySelector("#b-kin").onclick=i=>{i.currentTarget.blur(),t("kin")},B.querySelector("#xep").onclick=i=>{i.currentTarget.blur(),t("bang")},this.q=i=>B.querySelector("#"+i),this.q("b-dung").onclick=()=>t("dung"),this.hang=[],this.tNhac=0}nut(B,t){let i=this.q(B);i.innerHTML="";for(let[U,s,n]of t){let r=bU(`<button class="${n||""}" id="b-${U}">${s}</button>`);r.onclick=A=>{A.stopPropagation(),this.lam(U)},r.onpointerenter=()=>this.lam("ro"),i.append(r)}}lop(B,t){if(this.q(B).classList.toggle("hien",t),t){let i=this.q(B).querySelector(".nut button");i&&this.camTay&&i.focus()}}mo(B,t){this.nut("mo-nut",t.leo?[["tiep","Leo tiếp","chinh"],["moi","Leo lại từ đầu"]]:[["choi","Leo thôi","chinh"]]),this.q("xep").classList.toggle("hien",this.bx.bat);let i=this.q("mo-nut"),U=!this.bx.coTen;i.classList.toggle("dien",U),U&&i.prepend(this.o("",t.leo?"tiep":"choi")),this.nui(B,t),this.q("mo").classList.remove("roi"),this.lop("mo",!0),this.lop("hud",!1)}vao(){this.lop("chon",!1);let B=this.q("mo");B.classList.contains("hien")&&(B.classList.add("roi"),this.lop("mo",!1),setTimeout(()=>B.classList.remove("roi"),1100))}nui(B,t){let i=this.q("mo-ham");i.innerHTML="";let U=bU('<div class="hang"></div>');for(let s of[1,2]){let n=oe(s),r=s===2?B.leo2:B.leo,A=Object.values((s===2?B.kyLuc2:B.kyLuc)||{}),a=s===2&&!t.mo2,d=a?"Leo tới 1.550 m là mở":r?.chuong>=0?"Đang ở "+fc(Math.round(n.chuong[r.chuong].y*10)):A.length?"Nhanh nhất "+dd(Math.min(...A)):"Cao "+fc(n.dinh),o=bU(`<button class="the nui ${t.so===s?"chon":""} ${a?"khoa":""} ${s===2&&!a&&!B.tham2?"moi":""}" id="b-nui-${s}"><img src="${T$[s]}" alt="" draggable="false"><b>${n.ten}</b><em>${d}</em></button>`);o.onclick=c=>{c.stopPropagation(),a&&(o.classList.remove("lac"),o.offsetWidth,o.classList.add("lac")),this.lam("nui-"+s)},U.append(o)}i.append(U)}chon(B,t,i){let U=this.q("chon-ds");if(!U.childElementCount)for(let n in de){let r=bU(`<button class="the" id="b-ham-${n}"><img src="${E$[n]}" alt="" draggable="false"><b>${de[n].ten}</b></button>`);r.onclick=A=>{A.stopPropagation(),this.lam("ham-"+n)},U.append(r)}for(let n in de)this.q("b-ham-"+n).classList.toggle("chon",n===B);let s=this.q("chon-ta");s.textContent=de[B].ta,t[B]&&s.append(bU(`<em>Nhanh nhất ${dd(t[B])}</em>`)),i&&this.nut("chon-nut",[["leo",i,"chinh"],["dongchon","Thôi"]])}o(B,t){let i=bU('<input id="o-ten" class="o-ten" maxlength="16" placeholder="Tên lên bảng vàng" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go">');i.value=B;for(let U of["keydown","keyup"])i.addEventListener(U,s=>{s.stopPropagation(),U==="keydown"&&s.key==="Enter"&&!s.isComposing&&(i.blur(),this.lam(t))});return i.oninput=()=>i.classList.remove("thieu"),i}layTen(){let B=this.g.querySelector("#o-ten");return B?this.bx.datTen(B.value)?(B.blur(),B.removeAttribute("id"),!0):(B.value="",B.placeholder="Điền tên đã nhé",B.classList.remove("thieu"),B.offsetWidth,B.classList.add("thieu"),B.focus(),!1):!0}bang(B){if(B){this.nut("bang-nut",[["dongbang","Đóng","chinh"],...this.bx.d.ten?[["doiten","Đổi tên"]]:[]]),this.q("bang-nut").classList.remove("dien");let t=this.q("bang-tab");t.innerHTML="";for(let i of[1,2]){let U=bU(`<button id="b-bang-${i}" class="${this.bx.xem===i?"chon":""}">${oe(i).ten}</button>`);U.onclick=s=>{s.stopPropagation(),this.lam("bang-"+i)},t.append(U)}this.veBang()}this.lop("bang",B),this.bangMo=B}doiTen(){this.nut("bang-nut",[["luuten","Lưu tên","chinh"],["bang","Thôi"]]);let B=this.q("bang-nut"),t=this.o(this.bx.d.ten,"luuten");B.classList.add("dien"),B.prepend(t),t.focus(),t.select()}veBang(){let B=this.bx.bang,t=this.q("bang-ds"),i=this.q("bang-duoi");if(t.innerHTML="",!B){i.textContent=this.bx.loi?"Chưa lấy được bảng, lát nữa mở lại nhé":"Đang chép sổ...";return}let U=n=>{let r=bU("<li><i></i><b></b><span></span></li>");r.classList.toggle("toi",n.toi),r.classList.toggle("dinh",!!n.gio),r.children[0].textContent=n.hang,r.children[1].textContent=n.ten,r.children[2].textContent=n.gio?"Lên đỉnh "+dd(n.gio):n.cao.toLocaleString("vi-VN")+" m",t.append(r)};B.top.forEach(U),B.toi&&B.toi.hang>B.top.length&&U(B.toi),i.textContent=B.tong?B.tong+" người đã leo"+(B.dinh?", "+B.dinh+" người lên đỉnh":". Đỉnh cao "+fc(oe(this.bx.xem).dinh)):"Chưa ai leo. Mở hàng đi!";let s=t.querySelector(".toi");s&&(t.scrollTop=s.offsetTop-t.offsetTop-t.clientHeight/2)}dung(B){this.nut("dung-nut",[["tiep2","Leo tiếp","chinh"],["doirang","Đổi bộ răng"],...this.bx.bat?[["bang","Bảng xếp hạng"]]:[],["tieng","Tiếng: "+(B.tieng?"bật":"tắt")],["nhac","Nhạc: "+(B.nhac?"bật":"tắt")],["rung","Rung màn hình: "+(B.rung?"bật":"tắt")],...this.g.className==="cham"?[["di","Nút đi: "+(B.anDi?"ẩn":"hiện")]]:[],["ve","Về màn đầu"]])}hoi(B,t){this.q("hoi").querySelector("p").textContent=B,this.nut("hoi-nut",t),this.lop("hoi",!0)}ket(B,t,i){this.q("ket").querySelector("h2").textContent=t.xongChu,this.q("ket-so").innerHTML=`<div><b>${dd(B.gio)}</b><span>${i?"nhanh nhất!":"giờ leo"}</span></div><div><b>${B.nga}</b><span>lần rơi</span></div><div><b>${B.chua.length}/6</b><span>thú hết đau răng</span></div>`,this.nut("ket-nut",[...t.so===1?[["sang","Sang "+oe(2).ten,"chinh"],["laiket","Leo bộ răng khác"]]:[["laiket","Leo bộ răng khác","chinh"],["ve","Về màn đầu"]],...this.bx.bat?[["bang","Bảng xếp hạng"]]:[]]),this.lop("ket",!0)}soCao(B){let t=Math.max(0,Math.round(B));t!==this._c&&(this._c=t,this.q("cao").firstChild.textContent=t)}soRang(B){if(B!==this._r){let t=this._r!==void 0&&B>this._r;this._r=B;let i=this.q("rang");i.innerHTML=yl.repeat(6),[...i.children].forEach((U,s)=>U.classList.toggle("co",s<B)),t&&i.children[B-1].classList.add("moi")}}moc(B,t,i,U,s,n){let r=this.q("moc");if(r.classList.toggle("hien",!!B),!B)return;(this._m!==B.id||!this._w)&&(this._m=B.id,r.lastChild.textContent="Răng "+B.ten.toLowerCase()+": chỉ dài thêm "+Math.round(tt.themTam*10)+" m",this._w=r.offsetWidth/2);let A=this._w+18,a=17,d=t>30&&t<U-30&&i>40&&i<s-40,o=Math.min(U-A,Math.max(A,t)),c=d?Math.min(s-n,Math.max(76,i-12)):Math.min(s-n,Math.max(122,i));if(r.classList.toggle("ria",!d),r.style.transform=`translate(${o.toFixed(1)}px,${c.toFixed(1)}px) translate(-50%,-50%)`,!d){let p=Math.atan2(i-c,t-o),l=Math.cos(p),x=Math.sin(p),h=Math.min((this._w-1)/Math.max(.01,Math.abs(l)),a/Math.max(.01,Math.abs(x)));r.firstChild.style.transform=`translate(${(l*h).toFixed(1)}px,${(x*h).toFixed(1)}px) rotate(${p.toFixed(2)}rad)`}}chang(B,t){let i=this.q("chang");i.innerHTML=`<small>${B}</small><b>${t}</b>`,i.style.animationDelay=this.q("mo").classList.contains("roi")?".85s":"",i.classList.remove("chay"),i.offsetWidth,i.classList.add("chay")}chuong(B){let t=this.q("nhac2"),i=this.hc||=[];if(t.onanimationend=()=>{t.classList.remove("chay"),i.length&&this.chuong(i.shift())},t.classList.contains("chay")){i[Math.min(i.length,1)]=B;return}t.textContent=B,t.classList.remove("chay"),t.offsetWidth,t.classList.add("chay")}noi(B,t=3){this.hang.length<2&&this.hang.push([B,t])}nhac(B){if(B===this._n)return;this._n=B;let t=this.q("nhac");B&&(t.innerHTML=B),t.classList.toggle("hien",!!B)}mot(B){let t=this.q("nui");if(this.tNoi>0){this.tNoi-=B,this.tNoi<=.25&&t.classList.remove("hien");return}if(this.hang.length){let[i,U]=this.hang.shift();t.textContent=i,t.classList.add("hien"),this.tNoi=U+.25}}den(B,t,i=""){let U=this.q("den");U.firstChild.textContent=i,U.style.transitionDuration=(t??.35)+"s",U.style.opacity=B}};var Fl=self.__B["bang-mp3.mp3"];var Ol=self.__B["bat-mp3.mp3"];var Wl=self.__B["bop0-mp3.mp3"];var vl=self.__B["bop1-mp3.mp3"];var Hl=self.__B["can0-mp3.mp3"];var El=self.__B["can1-mp3.mp3"];var Tl=self.__B["can2-mp3.mp3"];var Vl=self.__B["chuong-mp3.mp3"];var Ll=self.__B["chuong2-mp3.mp3"];var Pl=self.__B["co0-mp3.mp3"];var wl=self.__B["co1-mp3.mp3"];var Ql=self.__B["co2-mp3.mp3"];var Yl=self.__B["co3-mp3.mp3"];var Dl=self.__B["co4-mp3.mp3"];var Bm=self.__B["cot-mp3.mp3"];var tm=self.__B["cu0-mp3.mp3"];var im=self.__B["cu1-mp3.mp3"];var em=self.__B["cu2-mp3.mp3"];var Um=self.__B["dap0-mp3.mp3"];var sm=self.__B["dap1-mp3.mp3"];var nm=self.__B["dap2-mp3.mp3"];var rm=self.__B["dau0-mp3.mp3"];var am=self.__B["dau1-mp3.mp3"];var Am=self.__B["dau2-mp3.mp3"];var dm=self.__B["dau3-mp3.mp3"];var om=self.__B["gio-mp3.mp3"];var cm=self.__B["hatxi-mp3.mp3"];var hm=self.__B["hoet-mp3.mp3"];var pm=self.__B["keng0-mp3.mp3"];var lm=self.__B["keng1-mp3.mp3"];var mm=self.__B["keng2-mp3.mp3"];var um=self.__B["lo0-mp3.mp3"];var km=self.__B["lo1-mp3.mp3"];var xm=self.__B["luon-mp3.mp3"];var Zm=self.__B["men0-mp3.mp3"];var Im=self.__B["men1-mp3.mp3"];var $m=self.__B["men2-mp3.mp3"];var Rm=self.__B["men3-mp3.mp3"];var gm=self.__B["men4-mp3.mp3"];var Mm=self.__B["n1-mp3.mp3"];var qm=self.__B["n2-mp3.mp3"];var fm=self.__B["n3-mp3.mp3"];var Cm=self.__B["n4-mp3.mp3"];var Sm=self.__B["n5-mp3.mp3"];var bm="@n6-mp3.mp3";var Km="@n7-mp3.mp3";var Nm=self.__B["nay0-mp3.mp3"];var Jm=self.__B["nay1-mp3.mp3"];var Gm=self.__B["ngay-mp3.mp3"];var jm=self.__B["nhay-mp3.mp3"];var zm=self.__B["nho-mp3.mp3"];var _m=self.__B["nut-mp3.mp3"];var Xm=self.__B["o0-mp3.mp3"];var ym=self.__B["o1-mp3.mp3"];var Fm=self.__B["phao0-mp3.mp3"];var Om=self.__B["phao1-mp3.mp3"];var Wm=self.__B["phong0-mp3.mp3"];var vm=self.__B["phong1-mp3.mp3"];var Hm=self.__B["phong2-mp3.mp3"];var Em=self.__B["phut-mp3.mp3"];var Tm=self.__B["rau-mp3.mp3"];var Vm=self.__B["ren0-mp3.mp3"];var Lm=self.__B["ren1-mp3.mp3"];var Pm=self.__B["ren2-mp3.mp3"];var wm=self.__B["ren3-mp3.mp3"];var Qm=self.__B["rung-mp3.mp3"];var Ym=self.__B["soi-mp3.mp3"];var Dm=self.__B["tho-mp3.mp3"];var Bu=self.__B["thu0-mp3.mp3"];var tu=self.__B["thu1-mp3.mp3"];var iu=self.__B["thu2-mp3.mp3"];var eu=self.__B["tiu-mp3.mp3"];var Uu=self.__B["tuot-mp3.mp3"];var su=self.__B["tuyet0-mp3.mp3"];var nu=self.__B["tuyet1-mp3.mp3"];var ru=self.__B["tuyet2-mp3.mp3"];var au=self.__B["tuyet3-mp3.mp3"];var Au=self.__B["tuyet4-mp3.mp3"];var du=self.__B["ua-mp3.mp3"];var ou=self.__B["va0-mp3.mp3"];var cu=self.__B["va1-mp3.mp3"];var hu=self.__B["va2-mp3.mp3"];var pu=self.__B["vai-mp3.mp3"];var lu=self.__B["vo-mp3.mp3"];var mu=self.__B["xeo-mp3.mp3"];var $r={bang:Fl,bat:Ol,bop0:Wl,bop1:vl,can0:Hl,can1:El,can2:Tl,chuong:Vl,chuong2:Ll,co0:Pl,co1:wl,co2:Ql,co3:Yl,co4:Dl,cot:Bm,cu0:tm,cu1:im,cu2:em,dap0:Um,dap1:sm,dap2:nm,dau0:rm,dau1:am,dau2:Am,dau3:dm,gio:om,hatxi:cm,hoet:hm,keng0:pm,keng1:lm,keng2:mm,lo0:um,lo1:km,luon:xm,men0:Zm,men1:Im,men2:$m,men3:Rm,men4:gm,n1:Mm,n2:qm,n3:fm,n4:Cm,n5:Sm,n6:bm,n7:Km,nay0:Nm,nay1:Jm,ngay:Gm,nhay:jm,nho:zm,nut:_m,o0:Xm,o1:ym,phao0:Fm,phao1:Om,phong0:Wm,phong1:vm,phong2:Hm,phut:Em,rau:Tm,ren0:Vm,ren1:Lm,ren2:Pm,ren3:wm,rung:Qm,soi:Ym,tho:Dm,thu0:Bu,thu1:tu,thu2:iu,tiu:eu,tuot:Uu,tuyet0:su,tuyet1:nu,tuyet2:ru,tuyet3:au,tuyet4:Au,ua:du,va0:ou,va1:cu,va2:hu,vai:pu,vo:lu,xeo:mu};var uu=["gio","rung"],ku=e=>/^n\d$/.test(e),{min:g5,max:M5,random:xu,abs:q5}=Math,Zu=e=>{let B=atob(e.slice(e.indexOf(",")+1)),t=new Uint8Array(B.length);for(let i=0;i<B.length;i++)t[i]=B.charCodeAt(i);return t.buffer},cd=class{constructor(B){this.d=B,this.b={},this.nhom={},this.cu={},this.n={},this.bai=null;for(let t in $r){if(ku(t))continue;let i=t.replace(/\d+$/,"");t!=="chuong2"&&(this.nhom[i]||=[]).push(t)}this.nhom.chuong2=["chuong2"],document.addEventListener("visibilitychange",()=>{this.c&&(document.hidden?this.c.suspend():this.c.resume())})}mo(){if(this.c){this.c.state==="suspended"&&!document.hidden&&this.c.resume();return}let B=this.c=new(window.AudioContext||window.webkitAudioContext);this.chinh=B.createDynamicsCompressor(),this.chinh.threshold.value=-12,this.chinh.ratio.value=4,this.chinh.connect(B.destination),this.hu=B.createGain(),this.hu.connect(this.chinh),this.am=B.createGain(),this.am.connect(this.chinh),this.loc=B.createBiquadFilter(),this.loc.type="lowpass",this.loc.frequency.value=18e3,this.loc.connect(this.am),this.dat();for(let t in $r)ku(t)||B.decodeAudioData(Zu($r[t])).then(i=>{let U=i.getChannelData(0),s=0;for(;!uu.includes(t)&&s<U.length&&q5(U[s])<.004;)s++;if(this.b[t]=[i,s/i.sampleRate],uu.includes(t)){let n=B.createBufferSource(),r=B.createGain();n.buffer=i,n.loop=!0,n.loopStart=.06,n.loopEnd=i.duration-.06,r.gain.value=0,n.connect(r),r.connect(this.hu),n.start(),this[t]=r,this[t+"S"]=n}}).catch(()=>{});this.muon&&this.nhac(this.muon,!0)}dat(){if(!this.c)return;let B=this.c.currentTime;this.hu.gain.setTargetAtTime(this.d.tieng?.9:0,B,.05),this.am.gain.setTargetAtTime(this.d.nhac?.42:0,B,.1)}phat(B,{to:t=1,cao:i=1,lech:U=.06,tre:s=0,x:n=0}={}){let r=this.nhom[B];if(!r)return;let A=r[xu()*r.length|0];if(r.length>1&&A===this.cu[B]&&(A=r[(r.indexOf(A)+1)%r.length]),this.cu[B]=A,this.so&&this.so.push(["p",this.luc,A,t,i,n,s]),!this.c||!this.d.tieng)return;let a=this.b[A];if(!a)return;let d=this.c,o=d.createBufferSource(),c=d.createGain(),p=d.createStereoPanner?d.createStereoPanner():null;o.buffer=a[0],o.playbackRate.value=i*(1+(xu()-.5)*2*U),c.gain.value=t,o.connect(c),p?(p.pan.value=M5(-.7,g5(.7,n)),c.connect(p),p.connect(this.hu)):c.connect(this.hu),o.start(d.currentTime+s,a[1]),this.dem=(this.dem||0)+1}nhac(B,t){if(this.muon===B&&!t||(this.muon=B,this.so&&this.so.push(["n",this.luc,B]),!this.c))return;let i=this.c,U=this.bai;if(U&&(U.g.gain.setTargetAtTime(0,i.currentTime,.9),setTimeout(()=>U.a.pause(),5e3),this.bai=null),!B)return;let s=this.n[B];if(!s){let n=new Audio(URL.createObjectURL(new Blob([Zu(Be($r["n"+B]))],{type:"audio/mpeg"})));n.loop=B!==5;let r=i.createGain();r.gain.value=0,i.createMediaElementSource(n).connect(r),r.connect(this.loc),s=this.n[B]={a:n,g:r}}s.a.currentTime=0,s.a.play().catch(()=>{}),s.g.gain.cancelScheduledValues(i.currentTime),s.g.gain.setTargetAtTime(1,i.currentTime+.3,1.2),this.bai=s}nen(B,t,i=1,U=0){if(this.so&&this.so.push(["g",this.luc,B,t,i]),!this.gio||!this.rung)return;let s=this.c.currentTime;this.gio.gain.setTargetAtTime(B,s,.12),this.gioS.playbackRate.setTargetAtTime(i,s,.15),this.rung.gain.setTargetAtTime(t,s,.8),this.loc.frequency.setTargetAtTime(U?700:18e3,s,.2)}};var{sin:ge,cos:Cc,min:hd,max:pd,PI:Iu,exp:ZN}=Math,Sc=e=>(e=hd(1,pd(0,e)),e*e*(3-2*e)),f5={1:{rang:[13,146,-46],lon:[1,.58,.9],bay:[20,66,34],nhin:161,mat:188,luot:166,cy:118,dem:"Khoan! Đếm đến ba đã...",bat:"Á!",loi1:"Ơ... hết đau rồi.",loi2:"Còn ba mươi mốt cái nữa, bác sĩ ơi."},2:{rang:[6,238,-78],lon:[.85,.85,.85],bay:[6,92,20],nhin:198,mat:200,luot:181,cy:176,dem:"Hắt... hắt...",bat:"HẮT XÌ!",loi1:"Mát quá... mát quá cháu ơi.",loi2:"Mai cháu sang, bà nấu cho nồi lẩu cay."}},C5=[[2.8,.35,.12],[.1,1.9,1.3],[2.6,1.4,.12],[2.2,.2,1.6],[.2,.8,2.8]],ld=class{constructor(B){this.g=B,this.t=-1,this.lan={}}mot1(B){return this.lan[B]?!1:this.lan[B]=!0}bat(){this.t=0,this.lan={}}tat(){if(this.t<0)return;this.t=-1;let{c:B,cu:t,rang:i,vat:U}=this.g;B.nui.manh.forEach(s=>s.visible=!0),B.nui.cay.forEach(s=>s.visible=!0),U.n2g&&(U.n2g.visible=!0),B.an=!1,t.goc.visible=!0,i.m.visible=i.ham.visible=!0,U.daMo=U.moXong=!1,U.chuong.forEach(s=>s.q.parent.visible=!0),B.cam.fov=40,B.cam.updateProjectionMatrix()}anNui(){let{c:B,vat:t}=this.g;B.an=!0,B.nui.manh.forEach(i=>i.visible=!1),B.nui.cay.forEach(i=>i.visible=!1),t.n2g&&(t.n2g.visible=!1),t.chuong.forEach(i=>i.q.parent.visible=!1),[...t.thu,...t.chim].forEach(i=>{i.g.visible=!1,i.r&&(i.r.visible=!1)}),t.rau.forEach(i=>i.m.visible=!1)}phao(B,t,i,U=1){let{hat:s,tieng:n}=this.g,r=C5[Math.random()*5|0],A=58;for(let a=0;a<A;a++){let d=Math.random()*6.28,o=Math.acos(Math.random()*2-1),c=(.82+Math.random()*.3)*13*U;s.mot1(B,t,i,ge(o)*Cc(d)*c,Cc(o)*c,ge(o)*ge(d)*c,1.1+Math.random()*.8,(.3+Math.random()*.2)*U,r,1,{kieu:1,g:-5*U,can:1.9})}n.phat("phao",{to:.35+Math.random()*.25,x:pd(-.6,hd(.6,B/30))})}mot(B,t,i){let{c:U,cu:s,rang:n,vat:r,hat:A,tieng:a,gd:d}=this.g,o=r.dinh,c=this.t+=B,p=this.g.man,l=f5[p.so],x=p.so===2,[h,m]=p.dich;if(i.ketPhim=!0,i.an=!0,i.suong=.22,i.moXa=0,this.mot1("hud")&&d.lop("hud",!1),c<1.25){i.xa=.72,o.visible=!1,this.mot1("no")&&(a.phat("vo"),a.phat("nho"),A.lapLanh(h,m,.5,60),A.bui(h,m-.7,0,1,30,2,[1,.95,.85]),U.c.rung=1,a.nhac(0)),c>1&&this.mot1("toi")&&d.den(1,.18);return}this.mot1("rong")&&(this.anNui(),d.den(0,.3),s.goc.visible=!1,a.phat("ren",{cao:.8}),d.noi(l.dem,1.5),r.moXong=!0);let u={x:l.rang[0],y:l.rang[1],z:l.rang[2]};if(i.vui=0,i.cy=l.cy,c<6.2){let f=c-1.25,K=2.1;if(i.mat=f<.3?.35:f<K?.55:1,i.nhinToi=f<K?[u.x*.5,x?230:150]:[this.p?.x*.4||0,l.mat+((this.p?.y||l.mat)-l.mat)*.35],i.so=f>K,o.visible=!0,f<K){let O=Sc(f/K),G=ge(f*(12+f*9))*.16*O;o.scale.set(...l.lon),o.position.set(u.x,u.y+O*3.5+Math.abs(G)*6,u.z),o.rotation.set(.12,-.25,-.1+G),(f*7|0)!==this.k7&&(this.k7=f*7|0,a.phat("tiu",{to:.5+O*.4,cao:.6+O*.5})),U.c.rung=pd(U.c.rung,O*.75),this.p=o.position.clone(),this.v=null}else{if(!this.v){this.v=new F(...l.bay),x&&(a.phat("hatxi",{to:1.3}),a.phat("o",{to:.8,cao:1.3})),a.phat("bat"),a.phat("vo",{cao:1.2}),a.phat("dau",{to:1.2}),a.nhac(5),d.noi(l.bat,1.1),U.c.rung=1.5;for(let O=0;O<(x?190:70);O++){let G=Math.random()*6.28,j=10+Math.random()*46;A.mot1(u.x,u.y+12,u.z+6,Cc(G)*j,x?30+Math.random()*62:ge(G)*j+14,Math.random()*30,1+Math.random()*1.2,2+Math.random()*3.5,[4,3.3,1.9],1,{kieu:2,g:-20,can:1})}}this.v.y-=30*B,x&&Math.random()<B*5&&this.phao((Math.random()-.5)*130,250+Math.random()*40,-90-Math.random()*40,3.2),o.position.addScaledVector(this.v,B),o.rotation.z-=B*5,o.rotation.x+=B*2.4,this.p=o.position}let N=Sc(f/4.9),b=pd(1,1.05/(U.w/U.h));i.dat={p:[ge(.3)*40-14+N*8,l.nhin-3+N*5,172*b-N*14-28],n:[2,l.nhin+(f>K?hd(8,(f-K)*6):0),-60]},c>5.95&&this.mot1("toi2")&&d.den(1,.2);return}let Z=c-6.2;this.mot1("luot")&&(d.den(0,.45),s.goc.visible=!0,s.dat0(),s.xoay=1,t.huong=1),i.klz=-44;let I=-13,M=l.luot+ge(Z*1.5)*.35+(1-Sc(Z/1.6))*-7,R=0;t.x=I,t.y=M,t.vx=t.vy=0,t.dat=.09,t.te=0,t.nx=0,t.ny=1,t.huong=1,t.gioX=-75-ge(Z*7)*12,t.t=Z,t.r={tt:"nghi",moc:[],x:I,y:M,dx:1,dy:0,gio:0,han:1};let k=ge(Z*1.5+.6)*.07;if(o.visible=!0,o.scale.setScalar(x?.12:.088),x?(o.rotation.set(.12,0,-Iu/2+k,"ZXY"),o.position.set(I-2.55,M-1.58-k*2.5,.1)):(o.rotation.set(.55,0,Iu/2+k,"ZXY"),o.position.set(I+2.5,M-1.14+k*2.5,.1)),i.mat=.98,i.vui=Z>.9?1:0,i.nhinToi=[I*.45,l.luot+34],i.nhin=[.9,.12],i.cy=l.cy+10,x&&Math.random()<B*2.6){let f=Math.random()<.45?-1:1;this.phao(I+4+f*(17+Math.random()*13),M+7+Math.random()*13,-40,1.7)}Math.random()<B*34&&A.mot1(I-(x?2.35:2.4)-Math.random()*(x?.6:1.5),M-(x?1.7:1.1)+(Math.random()-.5)*1.6,Math.random()*.8,-9-Math.random()*5,Math.random()-.5,0,1.1,x?.3+Math.random()*.5:.18+Math.random()*.25,x?[4,1.1,.15]:[3,2.4,1.3],1,{kieu:2,can:.3}),x&&Math.random()<B*40&&A.mot1(I-2.6,M-1.7+(Math.random()-.5)*.9,Math.random()*.6,-7-Math.random()*4,Math.random()-.4,0,.55,.9,[2.4,.7,.1],.55,{no:1.2,can:.4}),Z>1.1&&this.mot1("l1")&&(d.noi(l.loi1,2.4),a.phat("ua",{cao:.42,to:1.1})),Z>4.2&&this.mot1("l2")&&(d.noi(l.loi2,3.6),a.phat("thu",{cao:.4})),Z>8.2&&this.mot1("xong")&&this.g.xongKet();let $=U.w/U.h<1,q=Z*.05,g=x&&!$?1.9:0;x&&$?i.dat={p:[I+.6+ge(q)*.5,M+.6,25],n:[I+2.2,M-2.6,-4]}:i.dat={p:[I+($?2.5:4.3-g)+ge(q)*.8,M+1.6,$?21:10.5+hd(2.5,Z*.3)],n:[I+($?2.5:4.6-g),M+($?0:x?.9:1.7),-4]}}};var gu="can-nui";var $u=()=>({v:1,nui:1,leo:null,leo2:null,ham:"nhua",xongLan:0,xongLan2:0,kyLuc:{},kyLuc2:{},thuDaChua:[],tieng:1,nhac:1,rung:1,biet:{},anDi:null,soChuong:10}),Mu={1:{leo:"leo",ky:"kyLuc",xong:"xongLan"},2:{leo:"leo2",ky:"kyLuc2",xong:"xongLan2"}},Ru=(e,B)=>{e&&e[B]==="sat"&&(e[B]="ca")};function qu(e=10){try{let B=JSON.parse(localStorage.getItem(gu));if(B&&B.v===1)return B.soChuong===11&&B.leo?.chuong>=9&&B.leo.chuong--,Ru(B,"ham"),Ru(B.leo,"ham"),B.kyLuc?.sat&&(B.kyLuc.ca??=B.kyLuc.sat,delete B.kyLuc.sat),{...$u(),...B,soChuong:e}}catch{}return $u()}function re(e){try{localStorage.setItem(gu,JSON.stringify(e))}catch{}}var Ui=2n**256n-2n**32n-977n,tn=0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,b5=[0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,1n],_e=(e,B=Ui)=>(e%B+B)%B,K5=(e,B,t)=>{let i=1n;for(e=_e(e,t);B;B>>=1n)B&1n&&(i=i*e%t),e=e*e%t;return i},fu=([e,B,t])=>{if(!B||!t)return[0n,1n,0n];let i=4n*e*B*B%Ui,U=3n*e*e%Ui,s=_e(U*U-2n*i);return[s,_e(U*(i-s)-8n*B**4n),2n*B*t%Ui]},N5=(e,B)=>{if(!e[2])return B;if(!B[2])return e;let t=e[2]*e[2]%Ui,i=B[2]*B[2]%Ui,U=e[0]*i%Ui,s=B[0]*t%Ui,n=e[1]*i*B[2]%Ui,r=B[1]*t*e[2]%Ui;if(U===s)return n===r?fu(e):[0n,1n,0n];let A=_e(s-U),a=_e(r-n),d=A*A%Ui,o=A*d%Ui,c=U*d%Ui,p=_e(a*a-o-2n*c);return[p,_e(a*(c-p)-n*o),A*e[2]*B[2]%Ui]},Kc=async e=>{let B=[0n,1n,0n],t=b5,i=0;for(;e;e>>=1n)e&1n&&(B=N5(B,t)),t=fu(t),++i%8===0&&!globalThis.document?.hidden&&await new Promise(n=>setTimeout(n));let U=K5(B[2],Ui-2n,Ui),s=U*U%Ui;return[B[0]*s%Ui,B[1]*s*U%Ui]},Jc=e=>[...e].map(B=>B.toString(16).padStart(2,"0")).join(""),en=e=>e.toString(16).padStart(64,"0"),md=e=>Uint8Array.from(e.match(/../g),B=>parseInt(B,16)),ud=e=>BigInt("0x"+Jc(e)),Nc=async(...e)=>{let B=new Uint8Array(e.reduce((i,U)=>i+U.length,0)),t=0;for(let i of e)B.set(i,t),t+=i.length;return new Uint8Array(await crypto.subtle.digest("SHA-256",B))},bc=async(e,...B)=>{let t=await Nc(new TextEncoder().encode(e));return Nc(t,t,...B)},Cu=()=>{for(;;){let e=crypto.getRandomValues(new Uint8Array(32)),B=ud(e);if(B>0n&&B<tn)return Jc(e)}},kd=async e=>en((await Kc(BigInt("0x"+e)))[0]);async function J5(e,B,t=crypto.getRandomValues(new Uint8Array(32))){let i=BigInt("0x"+e),U=await Kc(i),s=U[1]&1n?tn-i:i,n=md(en(U[0])),r=md(B),A=md(en(s^ud(await bc("BIP0340/aux",t)))),a=_e(ud(await bc("BIP0340/nonce",A,n,r)),tn),d=await Kc(a),o=d[1]&1n?tn-a:a,c=md(en(d[0])),p=_e(ud(await bc("BIP0340/challenge",c,n,r)),tn);return en(d[0])+en(_e(o+p*s,tn))}async function Su(e,B,t,i,U){let s={pubkey:U||await kd(e),created_at:i,kind:30078,tags:[["d",B],["t",B]],content:JSON.stringify(t)};return s.id=Jc(await Nc(new TextEncoder().encode(JSON.stringify([0,s.pubkey,s.created_at,s.kind,s.tags,s.content])))),s.sig=await J5(e,s.id),s}var bu=(e,B,t=9e3)=>new Promise(i=>{let U,s=r=>{clearTimeout(n);try{U.close()}catch{}i(r)},n=setTimeout(()=>s(!1),t);try{U=new WebSocket(e)}catch{return s(!1)}U.onopen=()=>U.send(JSON.stringify(["EVENT",B])),U.onerror=U.onclose=()=>s(!1),U.onmessage=r=>{try{let A=JSON.parse(r.data);A[0]==="OK"&&A[1]===B.id&&s(A[2]===!0||/duplicate|newer/i.test(A[3]||""))}catch{}}}),Ku=(e,B,t=9e3)=>new Promise(i=>{let U=new Map,s,n=!1,r=0,A=0,a=0,d=()=>{clearTimeout(o);try{s.close()}catch{}i(n?[...U.values()]:null)},o=setTimeout(d,t);try{s=new WebSocket(e)}catch{return d()}let c=()=>{A=0;let p={kinds:[30078],"#t":[B],limit:500};r&&(p.until=r),s.send(JSON.stringify(["REQ","b"+a,p]))};s.onopen=c,s.onerror=s.onclose=d,s.onmessage=p=>{try{let l=JSON.parse(p.data);l[0]==="EVENT"&&l[2].kind===30078?(A++,U.set(l[2].id,l[2]),r=r?Math.min(r,l[2].created_at):l[2].created_at):l[0]==="EOSE"?(n=!0,s.send(JSON.stringify(["CLOSE","b"+a])),A>=100&&a<12?(a++,r--,c()):d()):l[0]==="CLOSED"&&d()}catch{}}});var G5={may:["wss://nos.lol","wss://relay.primal.net","wss://relay.snort.social","wss://nostr.mom","wss://offchain.pub"],nhan:"bang-f8d3ed4d66baa093"},Gc={1:2047,2:2223},Zd={1:["cao","gio","gioDinh"],2:["cao2","gio2","gioDinh2"]},xd=(e,B)=>typeof e=="number"&&e>0?Math.min(Math.round(e),B):0,Gu=e=>(typeof e=="string"?e.slice(0,200):"").replace(/[<>\p{C}]/gu,"").replace(/\s+/g," ").trim().replace(/^[=+@'-]+/,"").trim().slice(0,16).trim();function Nu(e,B=new Map){for(let t of e)try{let i=JSON.parse(t.content);if(typeof t.pubkey!="string"||typeof t.created_at!="number")continue;let U=Gu(i?.ten);if(!U)continue;let s=B.get(t.pubkey)||{k:t.pubkey,ten:U,cao:0,gio:0,cao2:0,gio2:0,luc:0,vao:0,nga:0};t.created_at>=s.luc&&(s.ten=U,s.luc=t.created_at);for(let n of[1,2]){let[r,A]=Zd[n],a=xd(i[A],36e4),d=a>=90;d&&(s[A]=s[A]?Math.min(s[A],a):a),s[r]=Math.max(s[r],d?Gc[n]:xd(i[r],Gc[n]-1))}s.vao=Math.max(s.vao,xd(i.vao,99999)),s.nga=Math.max(s.nga,xd(i.nga,99999)),B.set(t.pubkey,s)}catch{}return B}function Ju(e,B,t=[],i=1){let[U,s]=Zd[i],n=[...e.values()].map(a=>({k:a.k,ten:a.ten,luc:a.luc,cao:a[U],gio:a[s]})).filter(a=>a.cao>0&&!t.some(d=>d===a.ten||d.length>=8&&a.k.startsWith(d))).sort((a,d)=>(a.gio||1e9)-(d.gio||1e9)||d.cao-a.cao||a.luc-d.luc),r=(a,d)=>({hang:d+1,ten:a.ten,cao:a.cao,gio:a.gio,toi:a.k===B}),A=n.findIndex(a=>a.k===B);return{ok:!0,top:n.slice(0,20).map(r),toi:A>=0?r(n[A],A):null,tong:n.length,dinh:n.filter(a=>a.gio).length}}var Id=class{constructor(B,t){this.d=B,this.ghi=t,this.noi="__NOI"in self?self.__NOI:/github\.io$|cannui/.test(location.hostname)?G5:"",this.bat=!!this.noi,this.M=new Map,this.an=[],this.bangs={},this.xem=1,this.loi=!1,this.tGui=0,this.khi=()=>{},this.bat&&(B.id||(B.id=[...crypto.getRandomValues(new Uint8Array(12))].map(i=>i.toString(16).padStart(2,"0")).join("")),B.cao||=0,B.caoGui??=-1,this.noi.may&&(B.rieng||=Cu(),/^http/.test(location.protocol)&&fetch("an.txt").then(i=>i.ok?i.text():"").then(i=>{this.an=i.split(`
`).map(U=>U.trim()).filter(Boolean)}).catch(()=>{})),t(B),this.lay(),addEventListener("online",()=>this.lay()))}get bang(){return this.bangs[this.xem]||null}get coTen(){return!this.bat||!!this.d.ten}datTen(B){return B=Gu(B),B?(this.d.ten=B,this.ghi(this.d),!0):!1}nhan(B,t){if(!B||!B.ok)throw 0;this.bangs[1]=B,this.bangs[2]=t||this.bangs[2]||{ok:!0,top:[],toi:null,tong:0,dinh:0},this.loi=!1,this.khi()}get no(){let B=this.d;return B.cao>B.caoGui||(B.gioDinh||0)!==(B.gioGui||0)||(B.cao2||0)>(B.cao2Gui||0)||(B.gioDinh2||0)!==(B.gio2Gui||0)}async layChung(){let B=this.d.chung||=await kd(this.d.rieng),t=0,i=!1;if(await Promise.all(this.noi.may.map(async U=>{let s=await Ku(U,this.noi.nhan);s&&(t++,i||=s.some(n=>n.pubkey===B),Nu(s,this.M),this.veHai(B))})),!t)throw 0;this.d.ten&&(!i||this.no)&&this.gui()}async guiChung(B,t,i,U,s){let n=this.d,r=n.chung||=await kd(n.rieng);B.vao&&(n.vaoLan=(n.vaoLan||0)+1);let A=n.lucGui=Math.max(Math.floor(Date.now()/1e3),(n.lucGui||0)+1),a=await Su(n.rieng,this.noi.nhan,{ten:n.ten,cao:t,gio:i,...U?{cao2:U,gio2:s}:{},nga:n.leo?.nga||0,vao:n.vaoLan||0},A,r);if(!(await Promise.all(this.noi.may.map(o=>bu(o,a)))).some(Boolean))throw 0;Nu([a],this.M),this.veHai(r)}veHai(B){this.nhan(Ju(this.M,B,this.an),Ju(this.M,B,this.an,2))}async lay(){if(this.bat){if(this.noi.may){if(this.dangLay)return;this.dangLay=!0;try{await this.layChung()}catch{this.loi=!0,this.khi()}this.dangLay=!1;return}try{this.nhan(await(await fetch(this.noi+"?id="+this.d.id,{signal:AbortSignal.timeout(12e3)})).json()),this.no&&this.gui()}catch{this.loi=!0,this.khi()}}}async gui(B={}){if(!this.bat||!this.d.ten)return;if(this.dang){this.cho={...this.cho,...B};return}this.dang=!0;let t=this.d.cao,i=this.d.gioDinh||0,U=this.d.cao2||0,s=this.d.gioDinh2||0;this.tGui=performance.now();try{this.noi.may?await this.guiChung(B,t,i,U,s):this.nhan(await(await fetch(this.noi,{method:"POST",body:JSON.stringify({id:this.d.id,ten:this.d.ten,cao:t,gio:i,nga:this.d.leo?.nga||0,...B}),signal:AbortSignal.timeout(15e3),keepalive:!0})).json()),this.d.caoGui=t,this.d.gioGui=i,this.d.cao2Gui=U,this.d.gio2Gui=s,this.ghi(this.d)}catch{this.loi=!0,this.khi()}if(this.dang=!1,this.cho){let n=this.cho;this.cho=null,this.gui(n)}}leo(B,t=1){let[i,,U]=Zd[t],s=this.d,n=s[i]||0;if(!this.bat||B<=n||(s[i]=Math.min(Gc[t]-1,Math.floor(B)),s[i]<=n)||(performance.now()-this.tGui>6e4&&s[i]-(s[i+"Gui"]||0)>=20&&this.gui(),s[U]))return null;let r=(this.bangs[t]?.top||[]).filter(A=>!A.toi&&!A.gio&&A.cao>n&&A.cao<=s[i]);return r.length?r[0].ten:null}luu(){this.bat&&this.no&&this.gui()}xong(B,t=1){if(!this.bat||B<90)return;let i=Zd[t][2];this.d[i]=Math.min(this.d[i]||1e9,Math.round(B)),this.gui()}};var{hypot:Xe,min:Ci,max:Un,abs:sn,sin:ju,random:vi,PI:j5}=Math,zu={tho:{cao:1.4},ca:{cao:.72,them:"nho",to:.35,cao2:.8},ma:{cao:.9,them:"bop",to:.4,cao2:.6},cot:{cao:1.15,them:"lo",to:.35,cao2:1.5},vang:{cao:.95,them:"keng",to:.3,cao2:1.4}},z5=(e,B)=>e/B<1?[.35,-1.55,.62]:[-2.15*(e/B)/1.78,.55,.46];(async()=>{let e=performance.now(),B=qu(10),t=document.getElementById("c"),i=location.hash.includes("chup"),U=()=>!!(B.mo2||B.cao>=Cd||B.leo?.chuong>=8||B.xongLan>0),s=oe(B.nui===2&&U()?2:1);if(s.so===2)try{await Sd()}catch{s=oe(1)}let n=Jr(s),r="tai",A="",a=!1,d=()=>Mu[s.so],o=await YA.tao(s,t),c=new TA(o.S),p=new td(o.S,c),l=new rd(c),x=new nd(o.S),h=new cd(B),m=new ad(t),u=new od(document.getElementById("ui"),tB),Z={c:o,cu:c,rang:p,phu:l,hat:x,tieng:h,gd:u,xongKet:Q},I=Z.vat=new xr(o.goc,s);Z.man=x.man=s;let M=W=>{p.doi(W),l.doi(W)};M(B.ham),x.keu=(W,mB)=>h.phat(W,{to:.8,x:(mB-o.c.x)/14});let R=new ld(Z),k=new Id(B,re);if(Z.bx=u.bx=k,k.khi=()=>u.veBang(),k.bat&&!B.cao){B.cao=B.xongLan?2046:B.leo?.chuong>=0?Math.floor(s.chuong[B.leo.chuong].y*10):0;let W=Object.values(B.kyLuc);W.length&&(B.gioDinh=Math.round(Ci(...W)))}let $=matchMedia("(pointer:coarse)").matches,q=$?[[1,4,2048,.85],[.85,4,1024,.7],[.72,4,1024,.5],[.6,2,1024,.35],[.48,0,1024,.35]]:[[1,4,2048,1],[.85,4,2048,1],[.74,2,1024,.8],[.62,0,1024,.6],[.5,0,1024,.35]],g=(()=>{try{let W=o.r.getContext(),mB=W.getExtension("WEBGL_debug_renderer_info");return mB?W.getParameter(mB.UNMASKED_RENDERER_WEBGL):""}catch{return""}})(),f=0,K=!1,N=$?1:/Mali|Adreno|PowerVR|SwiftShader|Basic Render|Intel(?!.*Arc)/i.test(g)?3:0,b=0,O=0,G=0,j=!1,v=()=>{let W=innerWidth,mB=innerHeight,MB=Ci(devicePixelRatio||1,$?3:2,Math.sqrt(($?26e5:23e5)/(W*mB))),DB=q[N];o.hk.msaa!==DB[1]&&(o.hk.msaa=DB[1]),o.den.shadow.mapSize.x!==DB[2]&&o.datBong(DB[2]),o.net=DB[3],o.co(W,mB,MB*DB[0]),o.hk.net($)};v(),addEventListener("resize",v),addEventListener("orientationchange",()=>setTimeout(v,200));let z=W=>{if(j||W>250||document.hidden||(b++,b<=0)||(O+=W,b<(N?70:90)&&!($&&b>=25&&O/b>32)))return;let mB=O/b;if(b=O=0,mB<=20.5){G=0,f=mB<17.6?f+1:0,$&&N&&!K&&f>2&&(N--,f=0,v(),b=-15);return}K=!0,G||=mB,N<q.length-1?(N=Ci(q.length-1,N+(mB>32?2:1)),v(),b=-15):(j=!0,mB>G*.9&&(N=1,v()))},y=new o.cam.position.constructor,H=(W,mB)=>{y.set(W/innerWidth*2-1,1-mB/innerHeight*2,.5).unproject(o.cam).sub(o.cam.position);let MB=-o.cam.position.z/y.z;return[o.cam.position.x+y.x*MB,o.cam.position.y+y.y*MB]};o.dongBo.push((W,mB,MB)=>{for(let DB=0;DB<6;DB++){let Jt=W.dau[DB],NB=pt.uDau.value[DB];Jt?NB.set(Jt.x,Jt.y,Jt.v,0):NB.z=0}MB.camX=o.c.x,MB.camY=MB.ketPhim?1e4:o.c.y,MB.cy=o.troi.u.cy.value,c.mot(W,mB,MB),l.mot(W,mB),p.mot(W,mB,MB),I.mot(W,mB,MB,x),x.mot(W,mB,MB,o.cam,o.troi.t.chang)});let Y=Object.create(n),nB=Object.create(n.r),T=n.x,V=n.y,iB=0,dB=0,rB=0,lB=0,EB=1,oB={can:!1,ax:1,ay:.5,x:0,tha:!1},JB=0,XB=0,BB=-1,cB=-9,AB=-9,GB=0,SB=0,et=0,HB=3,ct=0,mt=0,Zt=0,E=0,vt=!0,at={},Ct=[],qB=(W,mB)=>Ct.push([W,mB]),Ft=()=>{Y=Object.create(n),nB=Object.create(n.r),T=n.x,V=n.y,c.dat0(),x.rong?.()};function PB(W){R.tat(),A="";let mB=d().leo;(W||!B[mB])&&(B[mB]={chuong:-1,chua:[],nga:0,gio:0,ham:B.ham}),B.nui=s.so,s.so===2&&(B.tham2=1),re(B);let MB=B[mB];s.ham=de[MB.ham]?MB.ham:"nhua",n=Jr(s,MB),MB.chuong<0&&(n.x=s.dau[0],n.y=s.dau[1]),M(s.ham),Ft(),u.vao(),u.lop("hud",!0),u._r=void 0,u.soRang(n.chua.length),r="choi",m.tat=!1,m.nhaHet(),n.giu=!0,BB=-1,cB=JB,MB.chuong>=0&&(o.c.x=n.x,o.c.y=n.y,u.den(1,0),qB(.06,()=>u.den(0,.6)))}function wB(){R.tat(),u.lop("dung",!1),u.lop("ket",!1),u.lop("hoi",!1),n=Jr(s),Ft(),n.x=s.dau[0],n.y=s.dau[1],r="mo",m.tat=!0,o.c.x=n.x-3,o.c.y=n.y+2,A="",u.lop("chon",!1),u.mo(B,{so:s.so,leo:B[d().leo],mo2:U()}),u.hang=[],u.nhac(""),h.nhac(s.nhac[0]),u.den(0,.8),p.loai!==(B[d().leo]?.ham||B.ham)&&M(B[d().leo]?.ham||B.ham)}let J=W=>{A=W,W==="doi"&&(B.ham=B[d().leo].ham),p.loai!==B.ham&&M(B.ham),u.lop("hoi",!1),u.lop("mo",!1),u.chon(B.ham,B[d().ky],W==="doi"?"Leo tiếp":"Leo thôi"),u.camTay=m.kieu==="cam",u.lop("chon",!0)};async function C(W,mB){if(!a){if(W!==s.so){a=!0;let MB="Đang sang "+oe(W).ten;u.den(1,.25,MB),await new Promise(DB=>setTimeout(DB,330));try{W===2&&await Sd(NB=>a&&I&&u.den(1,0,MB+" "+NB+"%")),await new Promise(NB=>setTimeout(NB,30));let DB=oe(W);R.tat(),I=null,await o.doiNui(DB);let Jt=new xr(o.goc,DB);await o.nap(),s=Z.man=x.man=DB,Z.vat=I=Jt,B.nui=W,re(B)}catch(DB){if(console.warn(DB),a=!1,!I)return location.reload();wB(),u.chuong("Mạng yếu, thử lại nhé");return}b=-30,a=!1}wB(),mB?.()}}function Q(){let W=s.ham,mB=d(),MB=B[mB.ky],DB=!MB[W]||n.gio<MB[W];DB&&!B[mB.leo]?.doi&&(MB[W]=n.gio),B[mB.xong]++,s.so===1&&(B.mo2=1),k.xong(n.gio,s.so),B[mB.leo]=null,re(B),u.ket(n,s,DB)}let hB=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),aB=!1;function $B(W){let mB=document.documentElement;try{W&&!hB()?(mB.requestFullscreen||mB.webkitRequestFullscreen)?.call(mB,{navigationUI:"hide"})?.catch?.(()=>{}):!W&&hB()&&(aB=!0,(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch?.(()=>{}))}catch{}}let fB=()=>{let W=hB();document.getElementById("b-kin").classList.toggle("dang",W),!W&&!aB&&r==="choi"&&tB("dung"),aB=!1};document.fullscreenEnabled||document.webkitFullscreenEnabled?(document.addEventListener("fullscreenchange",fB),document.addEventListener("webkitfullscreenchange",fB)):document.getElementById("b-kin").remove();function tB(W){let mB=u.bangMo;if(W==="ro"){h.phat("nut",{to:.25,cao:1.5});return}if(h.mo(),h.phat("nut"),!a){if(W==="dung"&&u.bangMo)u.bang(!1);else if(W==="dung"&&A)tB("dongchon");else if(W==="bang-1"||W==="bang-2")k.xem=+W[5],u.bang(!0);else if(W==="bang")k.xem=s.so,k.lay(),u.bang(!0);else if(W==="dongbang")u.bang(!1);else if(W==="doiten")u.doiTen();else if(W==="luuten")u.layTen()&&(k.gui(),u.bang(!0));else if(W==="choi"||W==="tiep"){if(!u.layTen())return;W==="choi"&&((B.biet.hat||0)>1||s.so===2)?J("moi"):UB(!1)}else if(W==="leo"){if(A==="doi"){let MB=B[d().leo];MB.ham!==B.ham&&(MB.ham=B.ham,MB.doi=1)}UB(A!=="doi")}else if(W==="dongchon")wB();else if(W==="doirang")xB(),wB(),J("doi");else if(W==="laiket")wB(),J("moi");else if(W==="sang")C(2,()=>J("moi"));else if(W==="nui-1"||W==="nui-2"&&U())C(+W[4]);else if(W==="kin")B.kin=hB()?0:1,$B(B.kin),re(B);else if(W==="moi")u.hoi("Bỏ lượt đang leo, leo lại từ chân núi?",[["thoi","Thôi","chinh"],["moi2","Leo lại"]]);else if(W==="moi2"){if(u.lop("hoi",!1),!u.layTen())return;J("moi")}else W==="thoi"&&u.lop("hoi",!1);W==="dung"&&mB||(W==="dung"&&r==="choi"?(r="dung",m.tat=!0,m.nhaHet(),xB(),k.luu(),u.dung(B),u.camTay=m.kieu==="cam",u.lop("dung",!0)):(W==="tiep2"||W==="dung")&&r==="dung"?(r="choi",m.tat=!1,n.giu=!0,u.lop("dung",!1)):W==="ve"?wB():W==="di"?(B.anDi=B.anDi?0:1,m.an(B.anDi),re(B),u.dung(B)):["tieng","nhac","rung"].includes(W)?(B[W]=B[W]?0:1,h.dat(),re(B),u.dung(B)):W.startsWith("ham-")&&(B.ham=W.slice(4),re(B),u.chon(B.ham,B[d().ky]),p.loai!==B.ham&&(M(B.ham),h.phat("can",{cao:(zu[B.ham]?.cao||1)*1.05}),x.lapLanh(n.x+.5,n.y+.4,.6,22))))}}let UB=W=>{k.gui({vao:1}),B.kin!==0&&$B(!0),PB(W)},xB=()=>{let W=B[d().leo];W&&!n.xong&&r!=="mo"&&(Object.assign(W,{chuong:n.chuong,chua:[...n.chua],nga:n.nga,gio:n.gio}),re(B))},X=W=>{B.biet[W]=(B.biet[W]||0)+1},eB=W=>(W-o.c.x)/14,D=W=>{B.rung&&(o.c.rung=Un(o.c.rung,W))},RB=(W,mB)=>{if(m.kieu==="cham"&&B.rung&&navigator.vibrate)try{navigator.vibrate(mB)}catch{}},kB=(W,mB)=>W===jt?[[.16,.17,.22],2764088]:W===ni?[[.75,.9,1.05],11066608]:W===Bi?[[.95,.92,.85],15788244]:W===Kt?[[.4,.2,.08],4858896]:W===Xi?[[.95,.4,.35],13650490]:s.so===2?mB<52?[[.95,.86,.7],14204821]:mB<106?[[.5,.38,.85],6965416]:mB<169?[[.62,.26,.14],8007704]:[[.6,.55,.56],8022632]:mB>98&&mB<152?[[.95,1,1.1],14674677]:[[.72,.56,.4],10118710];function gB(){for(let W of n.sk){let mB=kB(W.m??ZB,n.y);switch(W.k){case"phong":h.phat("phong",{to:.7}),c.nem=1;break;case"can":m.kieu==="cham"&&B.anDi===null&&++VB>=14&&(B.anDi=1,m.an(1),re(B),st="Nút đi ẩn rồi, bật lại trong Tạm dừng",KB=4.5);{let MB=zu[s.ham];h.phat("can",{x:eB(W.x),to:.95,cao:MB?.cao||1}),MB?.them&&h.phat(MB.them,{to:MB.to,cao:MB.cao2||1})}W.m===jt&&(x.lua(W.x,W.y,W.nx,W.ny,10),D(.2)),W.vat==="bong"&&(X("bong"),h.phat("soi",{to:.6,cao:1.6})),W.vat==="rau"?h.phat("rau"):W.vat||(x.bui(W.x,W.y,W.nx,W.ny,7,.6,mB[0]),x.manh(W.x,W.y,W.nx,W.ny,5,.6,mB[1]),W.m===ni&&h.phat("bang",{to:.6})),lB=.035,at.can1||X("can"),W.vat==="cuoi"&&(u.noi(s.loiNho,2.4),h.phat("ren",{cao:1.2}));break;case"keng":(KU[1]=(KU[1]||0)+1)<5&&(st=W.m===Bi?"Men răng trơn lắm, tìm chỗ sâu mà cắn":"Đá đen cứng quá, cắn không nổi",KB=1.8),h.phat("keng",{x:eB(W.x),to:.8}),x.lua(W.x,W.y,W.nx,W.ny),D(.18);break;case"hut":(KU[0]=(KU[0]||0)+1)<6&&(st="Xa quá, răng không tới",KB=1.6),h.phat("keng",{to:.2,cao:1.7});break;case"nay":{I.n2?.nay(W.x,W.y,W.v),h.phat("nay",{to:.75,cao:.8+W.v/40}),x.lapLanh(W.x,W.y,.4,16,[.8,2.4,2.6]),X("nam"),W.v>16&&c.lonNhao(-(n.vx>=0?1:-1)*7),(at.nam=(at.nam||0)+1)===5&&u.noi("Đã bảo nhột mà!",1.8);break}case"nhay":h.phat("nhay",{to:.7}),x.bui(n.x,n.y-.5,0,-1,7,.7,[1,.96,.9]);break;case"bong":h.phat("xeo",{to:.9}),h.phat("cu",{to:1,cao:1.35}),h.phat("hoet",{to:.35,cao:1.3}),D(.6),RB(1,60),x.lua(W.x,W.y,0,1,26),c.lonNhao((n.vx>=0?-1:1)*12),X("lua"),vi()<.4&&u.noi(vi()<.5?"Nóng không cháu?":"Mông ai khét thế?",1.8);break;case"nha":h.phat("lo",{to:.16,cao:1.6}),n.dat<=0&&Xe(n.vx,n.vy)>9&&(c.lonNhao(-(n.vx>=0?1:-1)*6.5),h.phat("vai",{to:.5}));break;case"hat":{h.phat("dau",{to:1}),h.phat("lo",{to:.55}),vi()<.6&&h.phat("cu",{to:.55,tre:.12}),D(W.m===Xi?1.05:.85),W.m===Xi&&s.so===2&&X("not"),RB(1,40),lB=.075,x.bui(W.x,W.y,W.dx,W.dy,20,1.5,mB[0]),x.manh(W.x,W.y,W.dx,W.dy,14,1.2,mB[1]),c.lonNhao((W.dx>=0?-1:1)*9.5),X("hat"),AB=JB,(E<1||vi()<.22&&u.hang.length===0)&&(u.noi(s.loiHat[E%s.loiHat.length],1.6),E++);break}case"tuot":h.phat("tuot"),x.bui(W.x,W.y,0,1,8,.7,[.8,.95,1.1]);break;case"va":W.v>6&&(h.phat("va",{to:Ci(1,W.v/16),x:eB(W.x)}),x.bui(W.x,W.y,W.nx,W.ny,Ci(16,W.v|0),Ci(1.4,W.v/13),kB(ZB,n.y)[0]),W.v>11&&D(Ci(.55,W.v/34)));break;case"dap":h.phat("dap"),h.phat("cu",{to:.8,cao:.9}),D(.8),RB(1,60),x.manh(n.x,n.y-.5,0,1,10,.8,kB(ZB,n.y)[1]),lB=.06;break;case"het":if(W.loai==="thu"){h.phat("bat"),h.phat("thu",{tre:.2}),x.lapLanh(W.x,W.y,.9,34),D(.5),lB=.09,X("nho");let MB=I.thu.find(DB=>DB.v.id===W.id);MB&&(MB.vui=2.2),u.soRang(n.chua.length),u.chuong("Chỉ dài thêm "+Math.round(tt.themTam*10)+" m!"),xB()}else W.loai==="rau"&&(h.phat("nho"),h.phat("dau",{to:.6,cao:1.3}));break;case"chuong":{let MB=I.chuong[W.i];MB.v=9*(n.vx>=0?1:-1)+2,h.phat("chuong",{to:1,lech:0}),h.phat("chuong2",{to:.4,tre:.42,lech:0}),x.lapLanh(s.chuong[W.i].x,s.chuong[W.i].y+1.4,-.3,26),u.chuong(s.chuong[W.i].ten);{let DB=s.loi[W.i];DB&&qB(1.5,()=>r==="choi"&&R.t<0&&u.noi(DB,2.8))}xB(),k.luu();break}case"roi":h.phat("hoet",{to:.5,cao:.8}),u.den(1,0),qB(.13,()=>u.den(0,.45)),c.dat0(),o.c.x=n.x,o.c.y=n.y+1,T=n.x,V=n.y,xB();break}}n.sk.length=0}let yB=W=>`<kbd>${W}</kbd>`;function ot(){let W=null,mB=30,MB=null,DB=0;if(r==="choi"&&!n.xong&&JB-cB>3.4&&n.r.vat?.loai!=="thu"&&n.y<s.dungDich){let L=(s.chuong[n.chuong]?.y??-9)-11;for(let P of s.vat)if(P.loai==="thu"&&(P.id===s.thuDau||(B.biet.hat||0)>1)&&!n.chua.includes(P.id)&&P.y>L&&P.y>n.y-13&&P.y<n.y+17){let IB=Xe(P.rx-n.x,P.ry-n.y);P===uB&&IB<32&&(MB=P,DB=IB),IB<mB&&(mB=IB,W=P)}}if(MB&&mB>DB*.6&&(W=MB),uB=W,!W)return u.moc(null);let Jt=innerWidth,NB=innerHeight,Vt=m.kieu==="cham",S=y.set(W.rx,W.ry+1.25,.8).project(o.cam),_=(S.x+1)/2*Jt,w=(1-S.y)/2*NB;u.moc(W,_,w,Jt,NB,!Vt||m.anDi?80:Jt<NB?250:_<240?172:80)}let uB=null,VB=0,st="",KB=0,Mt=0,Tt=-9,Di=0,KU=[],es=null,rU=0;function Rr(){if(KB>0&&r==="choi")return st;if(r!=="choi"||n.xong)return"";let W=B.biet,mB=n.r,MB=m.kieu,DB=mB.tt==="can"&&mB.cang&&n.dat<=0,Jt=MB==="cham"?"Giữ ngón tay":MB==="cam"?"Giữ "+yB("A"):yB("Giữ chuột");if(n.y>s.dungDich)return mB.tt==="can"||Xe(s.dich[0]-n.x,s.dich[1]-n.y)>8.2+n.chua.length*tt.themTam?"":Jt+" vào cục sâu đỏ trên đỉnh, đừng thả!";if((W.nho||0)<2){for(let NB of s.vat)if(NB.loai==="thu"&&!n.chua.includes(NB.id)&&Xe(NB.rx-n.x,NB.ry-n.y)<7.5)return mB.vat===NB?"Giữ chặt!":Jt+" vào răng "+NB.ten.toLowerCase()+": chỉ dài thêm "+Math.round(tt.themTam*10)+" m"}if(s.so===2){if(Us>0)return"Lửa đang dâng, leo lên cao!";if((W.phut||0)<1){for(let NB of s.phut)if(n.x>NB.x0-6&&n.x<NB.x1+6&&n.y>NB.y0-1&&n.y<NB.y0+6)return NB.kieu==="hoi"?"Chờ hơi nóng phụt, nó đẩy lên":"Vào chỗ sủi bọt, nước phụt đẩy lên"}if((W.bong||0)<1){for(let NB of s.vat)if(NB.loai==="bong"&&sn(n.x-NB.x)<8&&n.y>NB.y0-4&&n.y<NB.y1-4)return mB.tt==="can"&&mB.vat?"":"Cắn bong bóng, nó chở lên rồi vỡ"}if((W.not||0)<1){for(let NB of s.khoi)if(NB.m===Xi&&Xe(NB.hop[0]-n.x,NB.hop[1]-n.y)<7)return"Nốt đỏ sưng: cắn vào là văng thật xa"}if((W.nam||0)<2){for(let NB of s.nam)if(sn(n.x-NB.x)<7&&n.y>NB.y-1&&n.y<NB.y+6)return"Rơi xuống nấm, rơi mạnh thì nảy cao"}}if(m.anDi&&MB==="cham")return n.chuong<0&&(W.hat||0)<1?mB.tt==="can"?"Đừng thả, chờ núi giật mình!":Jt+" xuống đất":"";if(n.chuong<0){let NB=MB==="cham"?"Nút tròn: đi, và lái lúc đang bay":MB==="cam"?"Cần trái: đi, và lái lúc đang bay":yB("A")+" "+yB("D")+" đi, và lái lúc đang bay",Vt=JB-Mt;if((W.hat||0)<1)return mB.tt==="can"?"Đừng thả, chờ núi giật mình!":Jt+" xuống đất";if((W.di||0)<1)return NB;if(s.so===1&&n.dat>0&&mB.tt!=="can"){if(n.y<6.5&&n.x<10.5&&Vt>5)return"Cắn đất, bay lên thì lái sang phải";if(n.y>6.5&&n.y<8&&Vt>5)return n.x<14.2?"Cắn bệ đất này, bay lên thì lái sang phải":"Lùi về bệ đất vàng rồi cắn xuống";if(n.x<0&&n.y>11&&Vt>3)return"Cắn đất, bay lên thì lái sang trái";if(n.y>11&&n.y<13&&Vt>6||n.y>15&&Vt>6)return"Bay sang trái, cắn mép đá bên kia"}}return JB-Mt>28&&JB-Mt<34&&n.dat>0?"Mũi tên chỉ hướng núi sẽ hất":s.so===1&&n.chuong<0&&n.x>4&&n.y<7.5&&n.y>3&&(W.hat||0)<3?mB.tt==="can"?"Đừng thả, chờ núi giật mình!":"Cắn xuống đất cho núi hất lên":DB&&(W.du||0)<2?MB==="cham"?"Gạt nút tròn để đu":MB==="cam"?"Gạt cần trái để đu":yB("A")+" "+yB("D")+" để đu":s.so===1&&DB&&n.y>48&&n.y<100&&(W.giu||0)<2?MB==="cham"?"Kéo nút tròn xuống: treo yên, không bị kéo lên":MB==="cam"?yB("B")+" treo yên, không bị kéo lên":yB("S")+" treo yên, không bị kéo lên":""}function nn(W){JB+=W;for(let _ of m.sk.splice(0))if(_==="dung")tB("dung");else if(_==="kieu")document.getElementById("ui").className=m.kieu;else if(_==="ok"&&r!=="choi")document.activeElement?.click?.();else if(_==="len"||_==="xuong"){let w=[...document.querySelectorAll(".lop.hien .nut button,.lop.hien .the")],L=w.indexOf(document.activeElement);w.length&&w[(L+(_==="len"?-1:1)+w.length)%w.length].focus()}if(r==="dung"||a)return;for(let _=Ct.length-1;_>=0;_--)(Ct[_][0]-=W)<=0&&Ct.splice(_,1)[0][1]();oB=m.doc(H,n);let mB=de[s.ham];Z.may&&(oB=Z.may(n)||oB);let MB=1;if(R.t>=0&&R.t<1.25&&(MB=.3),n.xong&&R.t<0&&R.bat(),R.t<1.25)for(lB>0&&(lB-=W,MB=.04),rB+=Ci(W,.1)*MB;rB>=tt.dt;){rB-=tt.dt,T=n.x,V=n.y,iB=n.r.x,dB=n.r.y;let _=n.nga;Z.tung&&(oB=Z.tung(n)||oB),r==="choi"?zr(s,n,oB):(n.t+=tt.dt,zr(s,n,{can:!1,ax:1,ay:.4,x:0})),Z.ghi&&Z.ghi(n,oB),n.sk.length&&gB(),n.nga>_&&(T=n.x,V=n.y)}let DB=rB/tt.dt;Y.x=T+(n.x-T)*DB,Y.y=V+(n.y-V)*DB,(n.r.tt==="bay"||n.r.tt==="ve"||n.r.tt==="can"&&n.r.vat)&&Xe(n.r.x-iB,n.r.y-dB)<1.5?(nB.x=iB+(n.r.x-iB)*DB,nB.y=dB+(n.r.y-dB)*DB):(nB.x=n.r.x,nB.y=n.r.y),Y.r=nB;let NB={huongHat:Gr,caoPx:o.h*o.tl,net:o.net},Vt=Xe(oB.ax,oB.ay)||1;NB.nhin=[oB.ax/Vt,oB.ay/Vt];let S=Ci(1,Vt/6);if(NB.nhinMay=[NB.nhin[0]*S,NB.nhin[1]*S],r==="choi"&&!n.xong&&n.r.tt==="nghi"){let _=jr(s,n,mB,oB.ax,oB.ay,oB.cham?tt.hoTroCham:tt.hoTro);if(_){if(_.duoc&&!_.vat){let w=s.dh.phap(_.x,_.y);_.huong=Gr(w[0],w[1])}NB.ngam=_}m.kieu==="cham"&&!m.ngon&&(NB.ngam=null)}if(r==="mo"){let _=o.w/o.h<1,w=k.coTen;if(NB.toi=_?[n.x+.4,n.y+(w?7.4:4.2)]:[n.x-6.4,n.y+(w?1.6:2.6)],NB.xa=_?1:.86,NB.nhin=[.75,.75],NB.lac=.1+ju(JB*.12)*.12,NB.an=!1,A){let[L,P,IB]=z5(o.w,o.h);NB.toi=[n.x+L,n.y+P],NB.xa=IB,NB.lac=.22+ju(JB*.5)*.1,NB.cao=.5,NB.nhanh=1.6,NB.moGan=.5,NB.nhin=[.8,.1]}}if(I.n2&&(I.n2.ho=o.nui.hoi),s.so===2&&r==="choi"&&!n.xong&&(n.y>171&&n.y<182&&n.dat>0&&es!==n&&(es=n,rU=3.4,u.noi("Răng khôn to thế đấy cháu.",2.6)),(oB.can||oB.x)&&rU<1.8&&(rU=Ci(rU,.25)),rU>0&&(rU-=W,NB.toi=[1,200],NB.nhanh=1.7,NB.xa=o.w/o.h<1?2:3.1,NB.moGan=.5)),n.r.tt==="can"&&n.r.vat&&n.r.vat.loai!=="rau"&&n.r.vat.loai!=="chim"&&n.r.vat.loai!=="bong"&&(NB.rung=Ci(1,n.r.gio/n.r.han)),n.r.vat?.loai==="cuoi"&&(NB.xa=.85-.2*Ci(1,n.r.gio/5),D(.2+.5*n.r.gio/5)),n.y>s.dich[1]-28.7&&!n.xong&&!NB.xa&&(NB.xa=1.12),n.r.tt==="can"&&!n.r.vat&&n.r.m!==ni&&(NB.xa=(NB.xa||1)-.05*Ci(1,n.r.gio/n.r.han)),R.t>=0&&R.mot(W,Y,NB),ye(W,oB),Z.mu||o.mot(Y,W,NB),u.mot(W),r==="choi"){let _=Math.max(...s.chang.map((w,L)=>n.y>=w.y-1.5?L:0));if(_>BB?(n.dat>0||BB<0)&&(BB=_,R.t<0&&(cB=JB,u.chang("Chặng "+(_+1),s.chang[_].ten),h.nhac(s.nhac[_+1]))):_<BB-1&&(BB=_),u.soCao(n.y*10),!n.xong&&(n.dat>0||n.r.tt==="can")){let w=k.leo(n.y*10,s.so);if(w&&u.chuong("Vượt "+w+"!"),s.so===1&&!B.mo2&&n.y*10>=Cd){let L=U();B.mo2=1,re(B),(!L||!B.tham2)&&(u.chuong("Mở "+oe(2).ten+"!"),h.phat("chuong2",{to:.7}))}}if(n.chay>0&&vi()<.8){let w=n.chay>.9;x.mot1(n.x+(vi()-.5)*.3,n.y-.25,-.1,vi()-.5,.6+vi(),0,.9,w?.4:.7,w&&vi()<.5?[4,1.3,.2]:[.1,.09,.1],w?.9:.45,{kieu:w&&vi()<.5?2:0,no:.9,can:1})}n.gioY>20&&(rn+=W)>.35&&(rn=-1e9,X("phut")),XB+=W,XB>8&&(XB=0,xB()),n.r.tt==="can"&&n.r.cang&&n.dat<=0&&oB.x&&(mt+=W,mt>.9&&(mt=-1,X("du"))),n.r.tt==="can"&&oB.tha&&n.dat<=0&&(Zt+=W,Zt>.8&&(Zt=-2,X("giu"))),(n.y>Tt+.6||n.y<Tt-14)&&(Tt=n.y,Mt=JB),KB-=W,oB.x&&(B.biet.hat||0)>0&&(Di+=W,Di>.7&&(Di=-1e9,X("di"))),m.can2&&sn(m.can2.x)>.3&&(VB=-1e9),u.nhac(Rr()),n.y<5&&(at.mat=0),I.daMo&&!at.mat&&!n.xong&&n.r.vat?.loai!=="cuoi"&&(at.mat=1,D(.5),h.phat("ren",{cao:.7,to:1.2}),u.noi(s.loiMat,2.8))}else u.nhac("");ot()}function ye(W,mB){if(!h.c&&!h.so)return;let MB=n.r,DB=Xe(n.vx,n.vy),Jt=n.y,NB=s.nhip(n.t),Vt=s.so===1?Un(0,1-sn(Jt-126)/26):0,S=Vt*sn(NB);if(h.nen(Ci(.75,.05+(n.dat>0?0:DB/30)+Jt/1500+S*.55),R.t>1?0:Un(0,.42-Jt/220),.75+DB/45+S*.35,r==="dung"?1:0),Vt>.02&&R.t<0&&(NB>.04&&et<=.04&&h.phat("ngay",{to:Vt*1.1,lech:.02}),NB<-.03&&et>=-.03&&h.phat("tho",{to:Vt*.7})),et=NB,MB.tt==="can"&&MB.v>.5&&!mB.tha&&Xe(n.vx,n.vy)>1.2&&(GB+=MB.v*W,GB>.46&&(GB=0,h.phat("cot",{to:.16,cao:1+Ci(.5,MB.gio*.3)}))),MB.tt==="can"){let _=MB.gio/MB.han;_>.4&&(!MB.vat||MB.vat.loai==="thu"||MB.vat.loai==="cuoi")&&MB.m!==ni&&(ct-=W,ct<=0&&(ct=.11-_*.06,h.phat("cot",{to:.2+_*.3,cao:1.7+_*.6}))),MB.vat?.loai==="cuoi"&&vi()<W*2.4&&h.phat("tiu",{to:.8,cao:.6+_*.6})}if(n.dat>0){let _=Math.floor(c.buocChan/j5);_!==SB&&(SB=_,sn(n.vx)>.5&&h.phat(s.so===2?Jt>104?"men":"co":Jt>150?"men":Jt>98?"tuyet":"co",{to:.5}))}n.luon&&r==="choi"?(aU-=W,aU<=0&&(aU=.34,h.phat("luon",{to:.35}))):aU=0,s.so===2&&R.t<0&&gr(W),r==="mo"&&(HB-=W,HB<=0&&(HB=9+vi()*5,h.phat("ren",{to:.8}),D(.3),innerWidth>innerHeight&&!A&&u.noi(vt?s.loiCho[0]:s.loiCho[vi()*s.loiCho.length|0],2.6),vt=!1))}let aU=0,rn=0,Us=0,ae={};function gr(W){Us-=W,s.phut.forEach((mB,MB)=>{let DB=(mB.x0+mB.x1)/2,Jt=Un(0,1-Xe((n.x-DB)*.7,Un(0,mB.y0-n.y,n.y-mB.y1))/13),NB=mB.suc(n.t)>0,Vt=mB.sap(n.t)>0;Jt>0&&(NB&&!ae[MB]&&h.phat("phut",{to:Jt*.85,x:eB(DB),cao:mB.kieu==="hoi"?.8:1}),Vt&&!ae["s"+MB]&&h.phat("soi",{to:Jt*.6,x:eB(DB)})),ae[MB]=NB,ae["s"+MB]=Vt});for(let mB of s.lua){let MB=mB.dang(n.t+.7)>0;MB&&!ae.lua&&n.y>mB.y0-6&&n.y<mB.y0+24&&(h.phat("o",{to:1}),D(.55),(B.biet.lua||0)<2&&n.y<mB.y0+9&&(Us=2.6,X("lua")),vi()<.35&&u.noi("Ợ...",1.3)),ae.lua=MB}}document.getElementById("ui").className=m.kieu,addEventListener("pointerdown",()=>{h.mo(),h.nhac(h.muon||s.nhac[0])},!0),addEventListener("keydown",()=>h.mo(),!0),addEventListener("beforeunload",xB),document.addEventListener("visibilitychange",()=>{document.hidden&&r==="choi"&&!n.xong&&!i&&tB("dung")}),m.an(B.anDi),await o.nap(),wB();let ss=0,AU=W=>{if(requestAnimationFrame(AU),Z.tay)return;let mB=ss?W-ss:16.7;ss=W,nn(Ci(.1,mB/1e3)),r!=="dung"&&z(mB)};requestAnimationFrame(AU),Object.defineProperties(Z,Object.getOwnPropertyDescriptors({d:B,sangNui:C,get s(){return n},get tt(){return r},vao:()=>oB,get muc(){return N},set muc(W){N=W,j=!0,v()},khoa(){j=!0},khung:nn,lam:tB,nhap:m,ket:R,S:tt,buoc:zr,ngam:jr,dat(W,mB,MB={}){Object.assign(n,{x:W,y:mB,vx:0,vy:0},MB),n.r.tt="nghi",n.r.moc=[],T=W,V=mB,c.dat0(),o.c.x=W,o.c.y=mB;for(let DB=s.chuong.length-1;DB>=0;DB--)if(s.chuong[DB].y<=mB){n.chuong=Un(n.chuong,DB);break}},t:performance.now()-e})),window.__g=Z})();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
