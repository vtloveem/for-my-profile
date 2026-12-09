const idDiscord='1150059108943282296';
const emailLienHe='vtloveem@gmail.com';
const repoNhac='vtloveem/for-my-profile';
function tachTenBaiVaNgheSi(tenFile){
const sach=tenFile.replace(/\.(mp3|wav|ogg|m4a)$/i,'').replace(/\s*\(?official music video\)?/gi,'').trim();
const viTri=sach.indexOf(' - ');
if(viTri>0){
return{ngheSi:sach.slice(0,viTri).trim(),ten:sach.slice(viTri+3).trim()};
}
return{ten:sach,ngheSi:'vtloveem · Playlist'};
}
const taoBaiTuFile=(tenFile)=>({
...tachTenBaiVaNgheSi(tenFile),
nguon:`https://raw.githubusercontent.com/${repoNhac}/main/${encodeURIComponent(tenFile)}`
});
let danhSachNhac=[
'ANH ĐÃ KHÔNG BIẾT CÁCH YÊU EM.mp3',
'AZEZ REMIX.mp3',
'BÔNG HOA ĐẸP NHẤT.mp3',
'EM THUA CÔ TA.mp3',
'HẾT THƯƠNG CẠN NHỚ.mp3',
'KHÔNG BUÔNG.mp3',
'TÌM EM.mp3'
].map(taoBaiTuFile);
let chiSoHienTai=0;
let dangPhat=false;
let dangTua=false;
let cheDoLap=false;
let cheDoNgauNhien=false;
const trinhPhat=new Audio();
trinhPhat.preload='metadata';
trinhPhat.volume=0.7;
const manChaoMung=document.getElementById('manChaoMung');
const theProfile=document.getElementById('theProfile');
const anhBiaDiscord=document.getElementById('anhBiaDiscord');
const anhDaiDien=document.getElementById('anhDaiDien');
const vienTrangTri=document.getElementById('vienTrangTri');
const chamTrangThai=document.getElementById('chamTrangThai');
const tenHienThi=document.getElementById('tenHienThi');
const daiTuNhanXung=document.getElementById('daiTuNhanXung');
const bongBongTrangThai=document.getElementById('bongBongTrangThai');
const chuBongBong=document.getElementById('chuBongBong');
const theClan=document.getElementById('theClan');
const bieuTuongClan=document.getElementById('bieuTuongClan');
const tenClan=document.getElementById('tenClan');
const tenNguoiDung=document.getElementById('tenNguoiDung');
const nutSaoChepId=document.getElementById('nutSaoChepId');
const khayHuyHieu=document.getElementById('khayHuyHieu');
const nhanTrangThai=document.getElementById('nhanTrangThai');
const bieuTuongTrangThai=document.getElementById('bieuTuongTrangThai');
const chuTrangThai=document.getElementById('chuTrangThai');
const khungRpc=document.getElementById('khungRpc');
const anhRpcLon=document.getElementById('anhRpcLon');
const anhRpcNho=document.getElementById('anhRpcNho');
const nhanLoaiRpc=document.getElementById('nhanLoaiRpc');
const thoiGianRpc=document.getElementById('thoiGianRpc');
const tieuDeRpc=document.getElementById('tieuDeRpc');
const moTaRpc=document.getElementById('moTaRpc');
let mocThoiGianRpc=null;
let boDemRpc=0;
let coPresenceCongKhai=false;
let daTaiDcdn=false;
let daCoHuyHieuDayDu=false;
const bieuTuongRpcMacDinh=(loai)=>{
const duong=(loai===2)?`<path d="M18 35v-3a14 14 0 0 1 28 0v3" fill="none" stroke="#4ade80" stroke-width="2.6"/><rect x="15" y="33" width="6" height="11" rx="3" fill="#4ade80"/><rect x="43" y="33" width="6" height="11" rx="3" fill="#4ade80"/>`:(loai===1||loai===3)?`<rect x="16" y="21" width="32" height="22" rx="4" fill="none" stroke="#38bdf8" stroke-width="2.5"/><polygon points="29,27 39,32 29,37" fill="#38bdf8"/>`:`<path d="M21 26h22a6 6 0 0 1 6 6v8a4 4 0 0 1-7 2.6l-3.4-3.6H25.4L22 42.6A4 4 0 0 1 15 40v-8a6 6 0 0 1 6-6z" fill="none" stroke="#7dd3fc" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="33" r="2" fill="#7dd3fc"/><circle cx="40" cy="31" r="1.7" fill="#7dd3fc"/><circle cx="43" cy="35" r="1.7" fill="#7dd3fc"/>`;
return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#11182c"/>${duong}</svg>`)}`;
};
const diaNhac=document.getElementById('diaNhac');
const nutSaoChepEmail=document.getElementById('nutSaoChepEmail');
const chuEmail=document.getElementById('chuEmail');
const tenBaiHat=document.getElementById('tenBaiHat');
const chiSoBaiHat=document.getElementById('chiSoBaiHat');
const tenNgheSi=document.getElementById('tenNgheSi');
const thoiGianHienTai=document.getElementById('thoiGianHienTai');
const tongThoiLuong=document.getElementById('tongThoiLuong');
const thanhTuaNhac=document.getElementById('thanhTuaNhac');
const nutNgauNhien=document.getElementById('nutNgauNhien');
const nutBaiTruoc=document.getElementById('nutBaiTruoc');
const nutPhatDung=document.getElementById('nutPhatDung');
const nutBaiSau=document.getElementById('nutBaiSau');
const nutLapLai=document.getElementById('nutLapLai');
const bieuTuongPhat=document.getElementById('bieuTuongPhat');
const thanhAmLuong=document.getElementById('thanhAmLuong');
const nutTatTieng=document.getElementById('nutTatTieng');
const bieuTuongLoa=document.getElementById('bieuTuongLoa');
function dinhDangThoiGian(giay){
if(isNaN(giay)||giay<0)return'0:00';
const phut=Math.floor(giay/60);
const giayDu=Math.floor(giay%60);
return`${phut}:${giayDu<10?'0':''}${giayDu}`;
}
function capNhatThanhTua(phanTram){
thanhTuaNhac.value=phanTram;
thanhTuaNhac.style.setProperty('--tien-do',`${phanTram}%`);
}
function taiBaiHat(chiSo){
const bai=danhSachNhac[chiSo];
tenBaiHat.textContent=bai.ten;
tenNgheSi.textContent=bai.ngheSi;
chiSoBaiHat.textContent=`${chiSo+1}/${danhSachNhac.length}`;
trinhPhat.src=bai.nguon;
capNhatThanhTua(0);
thoiGianHienTai.textContent='0:00';
tongThoiLuong.textContent='0:00';
}
async function taiDanhSachNhacTuGithub(){
try{
const phanHoi=await fetch(`https://api.github.com/repos/${repoNhac}/contents`);
if(!phanHoi.ok)return;
const tapTin=await phanHoi.json();
if(!Array.isArray(tapTin))return;
const moi=tapTin.filter(f=>f.type==='file'&&f.size>1000&&!f.name.startsWith('.')&&!/\.(md|txt|json|yml|yaml|png|jpe?g|gif|svg|webp)$/i.test(f.name)).map(f=>({
...tachTenBaiVaNgheSi(f.name),
nguon:f.download_url||`https://raw.githubusercontent.com/${repoNhac}/main/${encodeURIComponent(f.name)}`
}));
if(moi.length>0){
const tenDangPhat=danhSachNhac[chiSoHienTai]&&danhSachNhac[chiSoHienTai].ten;
const nguonCu=danhSachNhac[chiSoHienTai]&&danhSachNhac[chiSoHienTai].nguon;
danhSachNhac=moi;
const timLai=moi.findIndex(b=>b.ten===tenDangPhat);
chiSoHienTai=timLai>=0?timLai:0;
if(danhSachNhac[chiSoHienTai].nguon!==nguonCu){
taiBaiHat(chiSoHienTai);
if(dangPhat)trinhPhat.play().catch(()=>{});
}else{
chiSoBaiHat.textContent=`${chiSoHienTai+1}/${danhSachNhac.length}`;
}
}
}catch{}
}
function capNhatTrangThaiPhat(){
if(dangPhat){
bieuTuongPhat.innerHTML='<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';
diaNhac.classList.add('dang-phat');
theProfile.classList.add('dang-phat-nen');
}else{
bieuTuongPhat.innerHTML='<path d="M8 5v14l11-7z"/>';
diaNhac.classList.remove('dang-phat');
theProfile.classList.remove('dang-phat-nen');
}
}
function phatHoacDung(){
if(dangPhat){
trinhPhat.pause();
dangPhat=false;
}else{
trinhPhat.play().catch(()=>{});
dangPhat=true;
}
capNhatTrangThaiPhat();
}
function chuyenBai(huong){
if(cheDoNgauNhien&&danhSachNhac.length>1){
let ngauNhien=chiSoHienTai;
while(ngauNhien===chiSoHienTai){
ngauNhien=Math.floor(Math.random()*danhSachNhac.length);
}
chiSoHienTai=ngauNhien;
}else{
chiSoHienTai=(chiSoHienTai+huong+danhSachNhac.length)%danhSachNhac.length;
}
taiBaiHat(chiSoHienTai);
if(dangPhat)trinhPhat.play().catch(()=>{});
capNhatTrangThaiPhat();
}
function capNhatBieuTuongLoa(){
if(trinhPhat.muted||trinhPhat.volume===0){
bieuTuongLoa.innerHTML='<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>';
}else{
bieuTuongLoa.innerHTML='<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>';
}
}
trinhPhat.addEventListener('loadedmetadata',()=>{
tongThoiLuong.textContent=dinhDangThoiGian(trinhPhat.duration);
});
trinhPhat.addEventListener('timeupdate',()=>{
if(dangTua||!trinhPhat.duration)return;
const phanTram=(trinhPhat.currentTime/trinhPhat.duration)*100;
capNhatThanhTua(phanTram);
thoiGianHienTai.textContent=dinhDangThoiGian(trinhPhat.currentTime);
});
trinhPhat.addEventListener('ended',()=>{
if(cheDoLap){
trinhPhat.currentTime=0;
trinhPhat.play().catch(()=>{});
}else{
chuyenBai(1);
}
});
thanhTuaNhac.addEventListener('input',()=>{
dangTua=true;
thanhTuaNhac.style.setProperty('--tien-do',`${thanhTuaNhac.value}%`);
if(trinhPhat.duration){
thoiGianHienTai.textContent=dinhDangThoiGian((thanhTuaNhac.value/100)*trinhPhat.duration);
}
});
thanhTuaNhac.addEventListener('change',()=>{
if(trinhPhat.duration){
trinhPhat.currentTime=(thanhTuaNhac.value/100)*trinhPhat.duration;
}
dangTua=false;
});
thanhAmLuong.addEventListener('input',()=>{
trinhPhat.volume=thanhAmLuong.value/100;
trinhPhat.muted=trinhPhat.volume===0;
thanhAmLuong.style.setProperty('--am-luong',`${thanhAmLuong.value}%`);
capNhatBieuTuongLoa();
});
nutTatTieng.addEventListener('click',()=>{
trinhPhat.muted=!trinhPhat.muted;
const giaTri=trinhPhat.muted?0:Math.round(trinhPhat.volume*100);
thanhAmLuong.value=giaTri;
thanhAmLuong.style.setProperty('--am-luong',`${giaTri}%`);
capNhatBieuTuongLoa();
});
nutPhatDung.addEventListener('click',phatHoacDung);
nutBaiTruoc.addEventListener('click',()=>chuyenBai(-1));
nutBaiSau.addEventListener('click',()=>chuyenBai(1));
nutLapLai.addEventListener('click',()=>{
cheDoLap=!cheDoLap;
nutLapLai.classList.toggle('kich-hoat',cheDoLap);
});
nutNgauNhien.addEventListener('click',()=>{
cheDoNgauNhien=!cheDoNgauNhien;
nutNgauNhien.classList.toggle('kich-hoat',cheDoNgauNhien);
});
nutSaoChepId.addEventListener('click',async()=>{
try{
await navigator.clipboard.writeText(idDiscord);
nutSaoChepId.textContent='Đã chép ID';
setTimeout(()=>{nutSaoChepId.textContent=`ID: ${idDiscord}`;},1400);
}catch{}
});
nutSaoChepEmail.addEventListener('click',async()=>{
try{
await navigator.clipboard.writeText(emailLienHe);
chuEmail.textContent='Đã chép';
setTimeout(()=>{chuEmail.textContent='Email';},1400);
}catch{}
});
function vaoTrangChinh(){
if(!manChaoMung||manChaoMung.classList.contains('da-an'))return;
manChaoMung.classList.add('da-an');
manChaoMung.setAttribute('aria-hidden','true');
if(!dangPhat){
dangPhat=true;
capNhatTrangThaiPhat();
trinhPhat.play().catch(()=>{
dangPhat=false;
capNhatTrangThaiPhat();
});
}
}
if(manChaoMung){
manChaoMung.addEventListener('click',vaoTrangChinh);
manChaoMung.addEventListener('keydown',(e)=>{
if(e.code==='Enter'||e.code==='Space'){
e.preventDefault();
vaoTrangChinh();
}
});
}
document.addEventListener('keydown',(e)=>{
if(manChaoMung&&!manChaoMung.classList.contains('da-an'))return;
if(e.code==='Space'&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='BUTTON'){
e.preventDefault();
phatHoacDung();
}
});
const BANG_HUY_HIEU={
STAFF:{bit:1<<0,ten:'Discord Staff',anh:'https://cdn.discordapp.com/badge-icons/5e74e9b61934fc1f67c65515d1f7e60d.png'},
PARTNER:{bit:1<<1,ten:'Partnered Server Owner',anh:'https://cdn.discordapp.com/badge-icons/3f9748e53446a137a052f3454e2de41e.png'},
HYPESQUAD:{bit:1<<2,ten:'HypeSquad Events',anh:'https://cdn.discordapp.com/badge-icons/bf01d1073931f921909045f3a39fd264.png'},
HYPESQUAD_ONLINE_HOUSE_1:{bit:1<<6,ten:'HypeSquad Bravery',anh:'https://cdn.discordapp.com/badge-icons/8a88d63823d8a71cd5e390baa45efa02.png'},
HYPESQUAD_ONLINE_HOUSE_2:{bit:1<<7,ten:'HypeSquad Brilliance',anh:'https://cdn.discordapp.com/badge-icons/011940fd013da3f7fb926e4a1cd2e618.png'},
HYPESQUAD_ONLINE_HOUSE_3:{bit:1<<8,ten:'HypeSquad Balance',anh:'https://cdn.discordapp.com/badge-icons/3aa41de486fa12454c3761e8e223442e.png'},
CERTIFIED_MODERATOR:{bit:1<<18,ten:'Moderator Programs Alumni',anh:'https://cdn.discordapp.com/badge-icons/fee1624003e2fee35cb398e125dc479b.png'},
ACTIVE_DEVELOPER:{bit:1<<22,ten:'Active Developer',anh:'https://cdn.discordapp.com/badge-icons/6bdc42827a38498929a4920da12695d9.png'},
NITRO:{bit:0,ten:'Discord Nitro',anh:'https://cdn.discordapp.com/badge-icons/2ba85e8026a8614b640c2837bcdfe21b.png'},
GUILD_BOOSTER_LVL1:{bit:0,ten:'Server Booster',anh:'https://cdn.discordapp.com/badge-icons/51040c70d4f20a921ad6674ff86fc95c.png'},
LEGACY_USERNAME:{bit:0,ten:'Originally known as',anh:'https://cdn.discordapp.com/badge-icons/6de6d34650760ba5551a79732e98ed60.png'}
};
function svgTrangThai(trangThai){
if(trangThai==='online')return'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="#23a55a"/></svg>';
if(trangThai==='idle')return'<svg viewBox="0 0 16 16" aria-hidden="true"><defs><mask id="mIdle"><rect width="16" height="16" fill="#fff"/><circle cx="5.2" cy="5.2" r="4.6" fill="#000"/></mask></defs><circle cx="8" cy="8" r="6" fill="#f0b232" mask="url(#mIdle)"/></svg>';
if(trangThai==='dnd')return'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="#f23f43"/><rect x="4" y="6.8" width="8" height="2.4" rx="1.2" fill="#0e1320"/></svg>';
return'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="#80848e"/><circle cx="8" cy="8" r="2.9" fill="#0e1320"/></svg>';
}
function capNhatTrangThaiTaiKhoan(trangThai,daDongBo){
const ma=(trangThai==='online'||trangThai==='idle'||trangThai==='dnd')?trangThai:'offline';
const tenMap={online:'Trực tuyến',idle:'Chờ',dnd:'Không làm phiền',offline:daDongBo?'Vô hình / Ngoại tuyến':'Ngoại tuyến'};
const nhan=tenMap[ma];
const hinh=svgTrangThai(ma);
chamTrangThai.className=`cham-trang-thai ${ma}`;
chamTrangThai.title=nhan;
chamTrangThai.innerHTML=hinh;
nhanTrangThai.className=`nhan-trang-thai ${ma}`;
nhanTrangThai.title=daDongBo?nhan:'Vào discord.gg/lanyard để đồng bộ Trực tuyến / Chờ / Không làm phiền / Vô hình';
bieuTuongTrangThai.innerHTML=hinh;
chuTrangThai.textContent=nhan;
}
function hienThiHuyHieu(goi){
const danhSach=[];
const daCo=new Set();
if(Array.isArray(goi.badges)&&goi.badges.length>0){
for(const huyHieu of goi.badges){
const anh=huyHieu.simple_icon_url||(huyHieu.icon?`https://cdn.discordapp.com/badge-icons/${huyHieu.icon}.png`:'');
const ma=huyHieu.id||anh;
if(anh&&!daCo.has(ma)){
daCo.add(ma);
danhSach.push({ten:huyHieu.description||huyHieu.id||'Huy hiệu',anh});
}
}
}
const coFlag=Number(goi.public_flags||0);
for(const [khoa,thongTin]of Object.entries(BANG_HUY_HIEU)){
if(thongTin.bit&&(coFlag&thongTin.bit)===thongTin.bit&&!daCo.has(khoa)&&!daCo.has(thongTin.anh)){
daCo.add(khoa);
daCo.add(thongTin.anh);
danhSach.push(thongTin);
}
}
if(Array.isArray(goi.public_flags_array)){
for(const tenFlag of goi.public_flags_array){
if(BANG_HUY_HIEU[tenFlag]&&!daCo.has(tenFlag)&&!daCo.has(BANG_HUY_HIEU[tenFlag].anh)){
daCo.add(tenFlag);
daCo.add(BANG_HUY_HIEU[tenFlag].anh);
danhSach.push(BANG_HUY_HIEU[tenFlag]);
}
}
}
if(danhSach.length===0&&(goi.banner||goi.avatar_decoration_data||(goi.avatar&&goi.avatar.startsWith('a_')))){
danhSach.push(BANG_HUY_HIEU.NITRO);
}
if(danhSach.length===0){
khayHuyHieu.classList.add('an');
return;
}
khayHuyHieu.innerHTML=danhSach.map(h=>`<span class="muc-huy-hieu" title="${h.ten}"><img src="${h.anh}" alt="${h.ten}" class="anh-huy-hieu"></span>`).join('');
khayHuyHieu.classList.remove('an');
}
async function taiHoSoDayDuDcdn(epTai){
if(daTaiDcdn&&!epTai)return;
daTaiDcdn=true;
try{
const phanHoi=await fetch(`https://dcdn.dstn.to/profile/${idDiscord}`);
if(!phanHoi.ok)return;
const duLieu=await phanHoi.json();
if(Array.isArray(duLieu.badges)&&duLieu.badges.length>0){
daCoHuyHieuDayDu=true;
hienThiHuyHieu({badges:duLieu.badges,public_flags:duLieu.user&&duLieu.user.public_flags});
}
if(duLieu.user_profile&&duLieu.user_profile.pronouns){
daiTuNhanXung.textContent=duLieu.user_profile.pronouns;
daiTuNhanXung.classList.remove('an');
}
if(duLieu.user&&duLieu.user.display_name_styles){
apDungStyleTen(duLieu.user.display_name_styles);
}
}catch{}
}
setInterval(()=>{if(coPresenceCongKhai&&!document.hidden)taiHoSoDayDuDcdn(true);},300000);
function apDungStyleTen(kieu){
tenHienThi.classList.remove('kieu-gothic','hieu-ung-neon');
tenHienThi.style.removeProperty('--mau-ten');
tenHienThi.style.removeProperty('color');
if(!kieu)return;
if(kieu.font_id===15){
tenHienThi.classList.add('kieu-gothic');
}
if(Array.isArray(kieu.colors)&&kieu.colors.length>0){
const hex=`#${Number(kieu.colors[0]).toString(16).padStart(6,'0')}`;
tenHienThi.style.setProperty('--mau-ten',hex);
if(kieu.effect_id===3){
tenHienThi.classList.add('hieu-ung-neon');
}else if(kieu.effect_id===1){
tenHienThi.style.color=hex;
}
}
}
async function taiThongTinDiscord(){
try{
const phanHoi=await fetch(`https://japi.rest/discord/v1/user/${idDiscord}`);
if(!phanHoi.ok)throw new Error('japi');
const toanBo=await phanHoi.json();
const goi=toanBo.data;
if(!goi)return;
tenHienThi.textContent=goi.global_name||goi.username||'vtloveem';
tenNguoiDung.textContent=`@${goi.username||idDiscord}`;
if(goi.avatarURL){
anhDaiDien.src=`${goi.avatarURL}?size=512`;
}else if(goi.avatar){
const duoi=goi.avatar.startsWith('a_')?'gif':'png';
anhDaiDien.src=`https://cdn.discordapp.com/avatars/${idDiscord}/${goi.avatar}.${duoi}?size=512`;
}
if(goi.bannerURL){
anhBiaDiscord.src=`${goi.bannerURL}?size=600`;
}
if(goi.avatar_decoration_data&&goi.avatar_decoration_data.asset){
vienTrangTri.src=`https://cdn.discordapp.com/avatar-decoration-presets/${goi.avatar_decoration_data.asset}.png`;
vienTrangTri.style.display='block';
}else{
vienTrangTri.style.display='none';
}
if(goi.clan&&goi.clan.tag){
tenClan.textContent=goi.clan.tag;
if(goi.clan.badge&&goi.clan.identity_guild_id){
bieuTuongClan.src=`https://cdn.discordapp.com/clan-badges/${goi.clan.identity_guild_id}/${goi.clan.badge}.png`;
}
theClan.style.display='inline-flex';
}else{
theClan.style.display='none';
}
if(!daCoHuyHieuDayDu){
hienThiHuyHieu(goi);
}
apDungStyleTen(goi.display_name_styles);
if(toanBo.presence&&!toanBo.presence.error){
apDungDuLieuPresence(toanBo.presence);
}
}catch{}
}
function giaiMaAnhRpc(asset,appId){
if(!asset)return'';
if(asset.startsWith('mp:external/'))return`https://media.discordapp.net/${asset.slice(3)}`;
if(asset.startsWith('spotify:'))return`https://i.scdn.co/image/${asset.slice(8)}`;
if(asset.startsWith('http://')||asset.startsWith('https://'))return asset;
if(appId)return`https://cdn.discordapp.com/app-assets/${appId}/${asset}.png`;
return'';
}
function dinhDangThoiLuongRpc(ms){
const giayTong=Math.max(0,Math.floor(ms/1000));
const gio=Math.floor(giayTong/3600);
const phut=Math.floor((giayTong%3600)/60);
const giay=giayTong%60;
const pp=phut<10&&gio>0?`0${phut}`:`${phut}`;
const gg=giay<10?`0${giay}`:`${giay}`;
return gio>0?`${gio}:${pp}:${gg}`:`${pp}:${gg}`;
}
function capNhatDongHoRpc(){
if(!mocThoiGianRpc||!mocThoiGianRpc.start){
thoiGianRpc.textContent='';
return;
}
const daQua=Date.now()-mocThoiGianRpc.start;
if(mocThoiGianRpc.end&&mocThoiGianRpc.end>mocThoiGianRpc.start){
const tong=mocThoiGianRpc.end-mocThoiGianRpc.start;
const hienTai=Math.min(daQua,tong);
thoiGianRpc.textContent=`${dinhDangThoiLuongRpc(hienTai)} / ${dinhDangThoiLuongRpc(tong)}`;
}else{
thoiGianRpc.textContent=`${dinhDangThoiLuongRpc(daQua)} đã trôi qua`;
}
}
function apDungDuLieuPresence(duLieu){
if(!duLieu||Object.keys(duLieu).length===0){
if(!coPresenceCongKhai){
khungRpc.classList.add('an');
khungRpc.classList.remove('co-hoat-dong');
mocThoiGianRpc=null;
thoiGianRpc.textContent='';
capNhatTrangThaiTaiKhoan('offline',false);
}
return;
}
coPresenceCongKhai=true;
taiHoSoDayDuDcdn();
capNhatTrangThaiTaiKhoan(duLieu.discord_status||'offline',true);
const dsHoatDong=Array.isArray(duLieu.activities)?duLieu.activities:[];
const trangThaiRieng=dsHoatDong.find(a=>a.type===4);
if(trangThaiRieng&&(trangThaiRieng.state||trangThaiRieng.emoji)){
const bieuCam=trangThaiRieng.emoji&&!trangThaiRieng.emoji.id?`${trangThaiRieng.emoji.name} `:'';
chuBongBong.textContent=`${bieuCam}${trangThaiRieng.state||''}`.trim();
bongBongTrangThai.classList.remove('an');
}else{
bongBongTrangThai.classList.add('an');
}
if(duLieu.kv&&duLieu.kv.pronouns){
daiTuNhanXung.textContent=duLieu.kv.pronouns;
daiTuNhanXung.classList.remove('an');
}else{
daiTuNhanXung.classList.add('an');
}
if(duLieu.listening_to_spotify&&duLieu.spotify){
const sp=duLieu.spotify;
khungRpc.classList.remove('an');
khungRpc.classList.add('co-hoat-dong');
nhanLoaiRpc.className='nhan-loai-rpc nghe';
nhanLoaiRpc.textContent='Đang nghe Spotify';
tieuDeRpc.textContent=sp.song||'Spotify';
moTaRpc.textContent=`${sp.artist||''}${sp.album?` · ${sp.album}`:''}`;
anhRpcLon.src=sp.album_art_url||bieuTuongRpcMacDinh(2);
anhRpcNho.classList.add('an');
mocThoiGianRpc=sp.timestamps||null;
capNhatDongHoRpc();
return;
}
const hoatDong=dsHoatDong.find(a=>a.type!==4);
if(!hoatDong){
khungRpc.classList.add('an');
khungRpc.classList.remove('co-hoat-dong');
mocThoiGianRpc=null;
thoiGianRpc.textContent='';
return;
}
const bangLoai={
0:{nhan:'Đang chơi',lop:'choi'},
1:{nhan:'Đang phát trực tiếp',lop:'stream'},
2:{nhan:'Đang nghe',lop:'nghe'},
3:{nhan:'Đang xem',lop:'xem'},
5:{nhan:'Đang thi đấu',lop:'choi'}
};
const thongTinLoai=bangLoai[hoatDong.type]||{nhan:'Đang hoạt động',lop:'choi'};
khungRpc.classList.remove('an');
khungRpc.classList.add('co-hoat-dong');
nhanLoaiRpc.className=`nhan-loai-rpc ${thongTinLoai.lop}`;
nhanLoaiRpc.textContent=thongTinLoai.nhan;
if(hoatDong.type===2){
tieuDeRpc.textContent=hoatDong.details||hoatDong.name||'Âm nhạc';
moTaRpc.textContent=[hoatDong.state,hoatDong.name].filter(Boolean).join(' · ')||'Đang phát';
}else{
tieuDeRpc.textContent=hoatDong.name||'Ứng dụng';
moTaRpc.textContent=[hoatDong.details,hoatDong.state].filter(Boolean).join(' · ')||thongTinLoai.nhan;
}
const anhLon=giaiMaAnhRpc(hoatDong.assets&&hoatDong.assets.large_image,hoatDong.application_id);
const anhNho=giaiMaAnhRpc(hoatDong.assets&&hoatDong.assets.small_image,hoatDong.application_id);
const anhApp=hoatDong.application_id?`https://dcdn.dstn.to/app-icons/${hoatDong.application_id}.png`:'';
anhRpcLon.onerror=()=>{anhRpcLon.onerror=null;anhRpcLon.src=bieuTuongRpcMacDinh(hoatDong.type);};
anhRpcLon.src=anhLon||anhApp||bieuTuongRpcMacDinh(hoatDong.type);
if(anhNho){
anhRpcNho.onerror=()=>anhRpcNho.classList.add('an');
anhRpcNho.src=anhNho;
anhRpcNho.classList.remove('an');
}else{
anhRpcNho.classList.add('an');
}
mocThoiGianRpc=hoatDong.timestamps||null;
capNhatDongHoRpc();
}
function ketNoiLanyardSocket(){
let boNhip=0;
let ws=null;
const moKetNoi=()=>{
ws=new WebSocket('wss://api.lanyard.rest/socket');
ws.onmessage=(suKien)=>{
try{
const goi=JSON.parse(suKien.data);
if(goi.op===1&&goi.d&&goi.d.heartbeat_interval){
ws.send(JSON.stringify({op:2,d:{subscribe_to_id:idDiscord}}));
clearInterval(boNhip);
boDemRpc=boDemRpc||setInterval(capNhatDongHoRpc,1000);
boNhip=setInterval(()=>{
if(ws&&ws.readyState===1)ws.send(JSON.stringify({op:3}));
},goi.d.heartbeat_interval);
}else if(goi.t==='INIT_STATE'||goi.t==='PRESENCE_UPDATE'){
apDungDuLieuPresence(goi.d);
}
}catch{}
};
ws.onclose=()=>{
clearInterval(boNhip);
setTimeout(moKetNoi,8000);
};
};
moKetNoi();
}
anhDaiDien.addEventListener('error',()=>{
anhDaiDien.src='https://cdn.discordapp.com/embed/avatars/3.png';
});
function khoiTaoNenShader(){
const khungVe=document.getElementById('nenShader');
const giamChuyenDong=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let chuotMucTieu={x:0.5,y:0.32};
let chuotHienTai={x:0.5,y:0.32};
let nangLuong=0;
window.addEventListener('pointermove',(e)=>{
chuotMucTieu.x=e.clientX/Math.max(1,window.innerWidth);
chuotMucTieu.y=e.clientY/Math.max(1,window.innerHeight);
const hop=theProfile.getBoundingClientRect();
theProfile.style.setProperty('--chuot-x',`${e.clientX-hop.left}px`);
theProfile.style.setProperty('--chuot-y',`${e.clientY-hop.top}px`);
},{passive:true});
const gl=khungVe.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
if(!gl){
const ctx=khungVe.getContext('2d');
if(!ctx)return;
const capNhat2D=()=>{
khungVe.width=window.innerWidth;
khungVe.height=window.innerHeight;
const g=ctx.createLinearGradient(0,0,0,khungVe.height);
g.addColorStop(0,'#091834');
g.addColorStop(0.45,'#050a18');
g.addColorStop(1,'#02040a');
ctx.fillStyle=g;
ctx.fillRect(0,0,khungVe.width,khungVe.height);
};
window.addEventListener('resize',capNhat2D);
capNhat2D();
return;
}
const nguonDinh=`attribute vec2 a_viTri;void main(){gl_Position=vec4(a_viTri,0.0,1.0);}`;
const nguonManh=`
precision highp float;
uniform vec2 u_kichThuoc;
uniform float u_thoiGian;
uniform vec2 u_chuot;
uniform float u_nangLuong;
float bam(vec2 p){
p=fract(p*vec2(123.34,456.21));
p+=dot(p,p+45.32);
return fract(p.x*p.y);
}
float nhieu(vec2 p){
vec2 i=floor(p);
vec2 f=fract(p);
f=f*f*(3.0-2.0*f);
float a=bam(i);
float b=bam(i+vec2(1.0,0.0));
float c=bam(i+vec2(0.0,1.0));
float d=bam(i+vec2(1.0,1.0));
return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
vec3 manCucQuang(float x,float y,float t,vec4 a,vec4 b,float chiSo){
float dx=x-a.x;
float dauMut=1.0-smoothstep(a.y*0.45,a.y,abs(dx));
if(dauMut<=0.001)return vec3(0.0);
float troi=t*(0.42+0.12*chiSo);
float doCong=b.x*1.55;
float pha=b.y*dx+b.z+troi*0.65+0.7*sin(dx*b.y*0.36+b.z);
float u=dx+doCong*sin(pha)+0.035*nhieu(vec2(dx*2.2+troi*0.3,chiSo*3.1));
float du=abs(1.0+doCong*b.y*cos(pha));
float sp=pha*0.9+0.6;
float sw=sin(sp+0.42*sin(sp));
float vienDuoi=a.z+0.08*nhieu(vec2(x*0.6+chiSo*4.7,troi*0.14))+0.055*sw+0.012*nhieu(vec2(u*8.0+troi,chiSo*5.0+2.0));
float gocQuay=abs(cos(sp+0.42*sin(sp)));
float nepGap=min(2.2,1.15/(0.34+du))*(0.65+0.85*gocQuay*gocQuay*gocQuay);
float d=vienDuoi-y;
float lv=nhieu(vec2(u*1.3-t*0.22,9.0+chiSo*3.3));
float tamVoi=a.w*(0.55+0.85*smoothstep(0.15,0.85,lv));
float phiaTren=0.6*exp(-max(d,0.0)/(0.05+0.2*tamVoi))+0.4*exp(-max(d,0.0)/tamVoi);
float phiaDuoi=0.84*exp(min(d,0.0)/0.038)+0.16*exp(min(d,0.0)/0.16);
float tiaSang=mix(1.0,clamp(0.55+1.25*nhieu(vec2(u*28.0+troi,y*0.8+chiSo*7.0)),0.15,1.75),0.72*(0.45+0.55*smoothstep(0.0,0.22,d)));
float sangVien=0.16*exp(-abs(d)*24.0);
float vungSang=0.32+0.68*smoothstep(0.2,0.85,lv);
float cuongDo=(phiaTren*(d>0.0?tiaSang:1.0)+sangVien)*phiaDuoi*nepGap*vungSang*dauMut*b.w;
float lenCao=clamp(d/(tamVoi*2.1),0.0,1.0);
float quangSang=exp(-abs(d-0.015)/0.18)*dauMut*vungSang;
return vec3(cuongDo,lenCao,quangSang);
}
void main(){
vec2 uv=gl_FragCoord.xy/u_kichThuoc;
float tyLe=u_kichThuoc.x/max(1.0,u_kichThuoc.y);
vec2 chuotLech=(u_chuot-0.5)*vec2(tyLe,1.0);
float x=(uv.x-0.5)*tyLe-chuotLech.x*0.14;
float y=1.0-uv.y-chuotLech.y*0.06;
float t=u_thoiGian*(0.15+0.1*u_nangLuong);
vec3 troiTren=vec3(0.012,0.022,0.058);
vec3 troiGiua=vec3(0.018,0.038,0.092);
vec3 troiDuoi=vec3(0.008,0.012,0.026);
vec3 bauTroi=mix(troiTren,troiGiua,smoothstep(0.0,0.45,y));
bauTroi=mix(bauTroi,troiDuoi,smoothstep(0.45,1.0,y));
vec3 m0=manCucQuang(x,y,t,vec4(-0.12,1.35,0.34,0.23),vec4(0.28,2.5,0.4,0.9),0.0);
vec3 m1=manCucQuang(x,y,t,vec4(0.24,1.25,0.25,0.2),vec4(0.26,3.1,2.2,0.8),1.0);
vec3 m2=manCucQuang(x,y,t,vec4(-0.02,1.4,0.41,0.19),vec4(0.32,2.0,4.2,0.68),2.0);
vec3 hemNgoc=vec3(0.11,0.72,0.62);
vec3 dinhLam=vec3(0.18,0.35,0.82);
vec3 hemBiec=vec3(0.16,0.62,0.92);
vec3 dinhTim=vec3(0.42,0.24,0.78);
vec3 mauPhoi=vec3(0.0);
mauPhoi+=mix(hemNgoc,dinhLam,m0.y)*m0.x;
mauPhoi+=mix(hemBiec,dinhTim,m1.y)*m1.x;
mauPhoi+=mix(vec3(0.22,0.52,0.88),dinhTim,m2.y)*m2.x;
float giongTren=1.0-smoothstep(0.4,0.68,y);
float tongChe=(m0.x+m1.x+m2.x)*giongTren;
mauPhoi/=max(m0.x+m1.x+m2.x,0.0001);
float quang=(m0.z+m1.z*0.85+m2.z*0.7)*giongTren;
float doPhu=1.0-exp(-tongChe*(0.68+0.28*u_nangLuong));
vec3 mauTong=mix(bauTroi,vec3(0.04,0.12,0.24),clamp(quang*0.25,0.0,0.35));
mauTong=mix(mauTong,mauPhoi,clamp(doPhu,0.0,0.82));
vec2 kChuot=vec2((uv.x-u_chuot.x)*tyLe,(1.0-uv.y)-u_chuot.y);
mauTong+=vec3(0.08,0.24,0.48)*exp(-length(kChuot)*3.5)*(0.12+0.1*u_nangLuong);
vec2 oSaoLon=floor(gl_FragCoord.xy/38.0);
vec2 viTriLon=fract(gl_FragCoord.xy/38.0)-0.5;
float hatLon=bam(oSaoLon+37.0);
vec2 lechLon=(vec2(bam(oSaoLon+11.0),bam(oSaoLon+53.0))-0.5)*0.65;
float kcLon=length(viTriLon-lechLon)*38.0;
float nhayLon=0.5+0.5*sin(u_thoiGian*1.7+hatLon*50.0);
float saoLon=step(0.76,hatLon)*exp(-kcLon*kcLon*0.55)*nhayLon*(1.0-smoothstep(0.05,0.55,doPhu))*(1.0-smoothstep(0.18,0.82,y));
vec2 oSaoNho=floor(gl_FragCoord.xy/18.0);
vec2 viTriNho=fract(gl_FragCoord.xy/18.0)-0.5;
float hatNho=bam(oSaoNho+91.0);
vec2 lechNho=(vec2(bam(oSaoNho+17.0),bam(oSaoNho+73.0))-0.5)*0.65;
float kcNho=length(viTriNho-lechNho)*18.0;
float nhayNho=0.45+0.55*sin(u_thoiGian*2.4+hatNho*70.0);
float saoNho=step(0.84,hatNho)*exp(-kcNho*kcNho*1.1)*nhayNho*(1.0-smoothstep(0.05,0.45,doPhu))*(1.0-smoothstep(0.12,0.74,y));
mauTong+=vec3(0.86,0.94,1.0)*saoLon*0.9+vec3(0.7,0.82,1.0)*saoNho*0.55;
float hatPhim=(bam(gl_FragCoord.xy+fract(u_thoiGian*10.0))-0.5)*0.02;
mauTong=clamp(mauTong+hatPhim,0.0,1.0);
gl_FragColor=vec4(mauTong,1.0);
}`;
function bienDichShader(loai,nguon){
const s=gl.createShader(loai);
gl.shaderSource(s,nguon);
gl.compileShader(s);
return s;
}
const chuongTrinh=gl.createProgram();
gl.attachShader(chuongTrinh,bienDichShader(gl.VERTEX_SHADER,nguonDinh));
gl.attachShader(chuongTrinh,bienDichShader(gl.FRAGMENT_SHADER,nguonManh));
gl.linkProgram(chuongTrinh);
if(!gl.getProgramParameter(chuongTrinh,gl.LINK_STATUS))return;
gl.useProgram(chuongTrinh);
const boDem=gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER,boDem);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const viTriThuocTinh=gl.getAttribLocation(chuongTrinh,'a_viTri');
gl.enableVertexAttribArray(viTriThuocTinh);
gl.vertexAttribPointer(viTriThuocTinh,2,gl.FLOAT,false,0,0);
const uKichThuoc=gl.getUniformLocation(chuongTrinh,'u_kichThuoc');
const uThoiGian=gl.getUniformLocation(chuongTrinh,'u_thoiGian');
const uChuot=gl.getUniformLocation(chuongTrinh,'u_chuot');
const uNangLuong=gl.getUniformLocation(chuongTrinh,'u_nangLuong');
const datKichThuoc=()=>{
const dpr=Math.min(window.devicePixelRatio||1,1.75);
khungVe.width=Math.floor(window.innerWidth*dpr);
khungVe.height=Math.floor(window.innerHeight*dpr);
gl.viewport(0,0,khungVe.width,khungVe.height);
};
window.addEventListener('resize',datKichThuoc);
datKichThuoc();
let mocBatDau=performance.now();
function vongLap(bayGio){
if(document.hidden){
requestAnimationFrame(vongLap);
return;
}
const thoiGian=(bayGio-mocBatDau)*0.001;
chuotHienTai.x+=(chuotMucTieu.x-chuotHienTai.x)*0.06;
chuotHienTai.y+=(chuotMucTieu.y-chuotHienTai.y)*0.06;
const mucTieuNangLuong=dangPhat?1:0;
nangLuong+=(mucTieuNangLuong-nangLuong)*0.05;
gl.uniform2f(uKichThuoc,khungVe.width,khungVe.height);
gl.uniform1f(uThoiGian,giamChuyenDong?0.0:thoiGian);
gl.uniform2f(uChuot,chuotHienTai.x,chuotHienTai.y);
gl.uniform1f(uNangLuong,nangLuong);
gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
if(!giamChuyenDong){
requestAnimationFrame(vongLap);
}
}
requestAnimationFrame(vongLap);
}
taiBaiHat(chiSoHienTai);
taiDanhSachNhacTuGithub();
taiThongTinDiscord();
ketNoiLanyardSocket();
khoiTaoNenShader();