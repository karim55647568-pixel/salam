// آدرس Worker خودت را اینجا قرار بده.
const API_BASE = "https://YOUR-WORKER.your-subdomain.workers.dev";
const $=id=>document.getElementById(id); let adminPassword="";
$("login").onclick=login;
$("password").addEventListener("keydown",e=>{if(e.key==="Enter")login()});
async function login(){adminPassword=$("password").value.trim();if(!adminPassword)return;await loadDevices();}
async function loadDevices(){
 if(API_BASE.includes("YOUR-WORKER")){ $("loginError").textContent="ابتدا API_BASE را در site/app.js تنظیم کن.";return;}
 try{
  const r=await fetch(API_BASE+"/api/devices",{headers:{"X-Admin-Password":adminPassword}});
  if(!r.ok)throw new Error(r.status===401?"رمز اشتباه است.":"خطای سرور: "+r.status);
  const data=await r.json();$("loginPanel").classList.add("hidden");$("devicesPanel").classList.remove("hidden");$("loginError").textContent="";
  const target=$("devices");target.innerHTML="";
  if(!data.devices.length){target.className="empty";target.textContent="هنوز دستگاهی ثبت نشده است.";return;}
  target.className="";
  for(const d of data.devices){const card=document.createElement("div");card.className="device";
   const name=document.createElement("strong");name.textContent=d.device_name||"گوشی اندرویدی";
   const state=document.createElement("span");state.className=d.online?"online":"offline";state.textContent=d.online?"● آنلاین":"● آفلاین";
   const meta=document.createElement("div");meta.className="meta";meta.textContent=`${d.model||"مدل نامشخص"} · Android ${d.android_version||"؟"} · آخرین ارتباط: ${d.last_seen?new Date(d.last_seen).toLocaleString("fa-IR"):"—"}`;
   card.append(name,state,meta);target.appendChild(card);
  }
 }catch(e){$("loginError").textContent=e.message;$("devicesPanel").classList.add("hidden");$("loginPanel").classList.remove("hidden");}
}
$("refresh").onclick=loadDevices;
$("logout").onclick=()=>{adminPassword="";$("password").value="";$("devicesPanel").classList.add("hidden");$("loginPanel").classList.remove("hidden");};
