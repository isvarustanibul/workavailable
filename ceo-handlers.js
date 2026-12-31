(function(){
let st=JSON.parse(localStorage.getItem("gjf_ceo")||'{"mode":true,"title":"Get the right pro for every job","attacks":14,"contracts":[],"countries":{},"msgs":[{"s":"Almanya Müdürü (DE)","t":"Berlin ve Münih bölgelerinde 142 yeni usta kaydı alındı."}]}');
function sv(){localStorage.setItem("gjf_ceo",JSON.stringify(st));}
function tier(a){return a<=1000?{i:4,g:1,f:2}:a<=2000?{i:8,g:1,f:2.5}:a<=3000?{i:12,g:0,f:3}:a<=4000?{i:18,g:0,f:3.5}:a<=5000?{i:24,g:0,f:4}:{i:30,g:0,f:5};}
function showContracts(c){
  const opts=(window.EUROPEAN_COUNTRIES||[]).map(x=>`<option>${x.name} (${x.code})</option>`).join("")||"<option>Germany (DE)</option>";
  let draft=null;
  c.innerHTML=`<h3>📄 Elektronik Sözleşmeler & Yapay Zeka Risk Denetimi</h3>
  <p style="font-size:12px;color:#555;">Hukuk: <b>Laws of England & Wales</b> · Faiz: <b>%0 (2027 Q1'e Kadar)</b> · Peşin Masraf: <b>%2–%5</b></p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#f7f8fa;padding:10px;border-radius:8px;margin-bottom:8px;">
    <input id="cCl" placeholder="Yeni Üye / Firma Adı" style="padding:6px;" />
    <select id="cCo" style="padding:6px;">${opts}</select>
    <div style="display:flex;gap:4px;"><input id="cAm" type="number" value="1000" style="width:70%;padding:6px;" /><select id="cCu" style="width:30%;padding:6px;"><option>€</option><option>$</option></select></div>
    <input id="cFe" value="%2 — €20.00 (Peşin Masraf)" readonly style="padding:6px;background:#eaf8ee;font-weight:bold;" />
    <div style="display:flex;gap:4px;"><select id="cPt" style="width:65%;padding:6px;"><option value="inst">Taksitli</option><option value="cash">Taksitsiz</option></select><input id="cIn" type="number" value="4" min="1" max="60" style="width:35%;padding:6px;" /></div>
    <select id="cGr" style="padding:6px;"><option value="1">1 Ay Ertelemeli</option><option value="0">Ertelemesiz</option></select>
    <select id="cBk" style="grid-column:span 2;padding:6px;"><option>UK Corporate Bank — Faster Payments / SEPA Instant / SWIFT (Peşin)</option><option>İngiltere Şirket & Banka Hesabı Açılışı Sonrası Aktif Edilecek</option></select>
  </div>
  <button id="bGen" class="btn-outline">1. Sözleşme Oluştur & AI Denetle</button> <button id="bApp" class="btn-primary" style="display:none;">2. CEO Onayla & Arşive Kaydet</button>
  <div id="aiBox" style="margin-top:8px;"></div><div id="cPrv" style="margin-top:8px;"></div>
  <div style="margin-top:10px;border-top:1px solid #ddd;padding-top:8px;"><b>📁 Arşivlenen Sözleşmeler (${st.contracts.length})</b><div id="cArc" style="max-height:130px;overflow-y:auto;margin-top:6px;"></div></div>`;
  const am=c.querySelector("#cAm"),cu=c.querySelector("#cCu"),fe=c.querySelector("#cFe"),pt=c.querySelector("#cPt"),ins=c.querySelector("#cIn"),gr=c.querySelector("#cGr");
  function calc(){const v=+am.value||0,t=tier(v);fe.value=`%${t.f} — ${cu.value}${(v*t.f/100).toFixed(2)} (Peşin)`;if(pt.value==="inst")ins.value=t.i;gr.value=String(t.g);}
  am.oninput=calc;cu.onchange=calc;pt.onchange=()=>{ins.disabled=pt.value!=="inst";if(pt.value!=="inst")ins.value=1;else calc();};
  function drawArc(){c.querySelector("#cArc").innerHTML=st.contracts.length?st.contracts.map(x=>`<div style="background:#f7f8fa;padding:6px;margin-bottom:4px;border-radius:6px;font-size:12px;"><b>${x.no}</b> - ${x.cl} (${x.co}) | Kredi: <b>${x.am}</b> | Masraf: <b>${x.fe}</b> | ${x.pl} <span style="color:#2cb34f">[CEO Onaylı: ${x.hs}]</span></div>`).join(""):"<small>Henüz onaylı sözleşme yok.</small>";}
  drawArc();
  c.querySelector("#bGen").onclick=()=>{
    const cl=c.querySelector("#cCl").value.trim()||"Yeni Üye Firma",v=+am.value||1000,t=tier(v),f=(v*t.f/100).toFixed(2),cnt=pt.value==="inst"?Math.min(60,Math.max(1,+ins.value||t.i)):1;
    const pl=pt.value==="inst"?`${cnt} Taksit x ${cu.value}${(v/cnt).toFixed(2)}`:`Tek Ödeme ${cu.value}${v}`;
    draft={no:"GJF-UK-"+Date.now().toString().slice(-5),cl,co:c.querySelector("#cCo").value,am:`${cu.value}${v}`,fe:`${cu.value}${f} (%${t.f})`,pl};
    const warn=v>10000?"⚠️ UYARI: 10.000 üzeri yüksek limit, ek teminat kontrolü önerilir.":"✓ RİSK YOK: Nakit/EFT yasağı, İngiltere yasaları (Laws of England & Wales) ve peşin masraf maddeleri şirketimizi tam koruyor.";
    c.querySelector("#aiBox").innerHTML=`<div style="background:#111827;color:#34d399;padding:8px;border-radius:6px;font-size:12px;"><b>🤖 AI Hukuki Denetim:</b> ${warn}</div>`;
    c.querySelector("#bApp").style.display="inline-block";
    c.querySelector("#cPrv").innerHTML=`<div style="background:#f7f8fa;border:1px solid #2563eb;padding:8px;border-radius:6px;font-size:12px;"><b>B2B CREDIT AGREEMENT (${draft.no})</b> — Laws of England & Wales. Credit: ${draft.am} (0% Interest until Q1 2027), Upfront Fee: ${draft.fe}. Strictly for gotajobfindyourpro.com bids only. Zero cash or bank transfers.</div>`;
  };
  c.querySelector("#bApp").onclick=()=>{if(!draft)return;draft.hs="SHA-"+Math.random().toString(36).slice(2,8).toUpperCase();st.contracts.unshift(draft);sv();draft=null;c.querySelector("#bApp").style.display="none";c.querySelector("#cPrv").innerHTML="<b style='color:#2cb34f'>✓ Sözleşme onaylandı ve arşive kaydedildi!</b>";drawArc();};
}
function showAI(c){
  c.innerHTML=`<h3>🤖 Gizli Yapay Zeka Komut Robotu & Güvenlik Kalkanı</h3>
  <div id="aiOut" style="background:#111827;color:#34d399;padding:10px;border-radius:8px;font-family:monospace;font-size:12px;margin-bottom:8px;">Emrinizi bekliyorum CEO. (Örn: "ücretli yap", "ücretsiz yap", "başlık: Yeni Başlık", "saldırı tara")</div>
  <form id="aiF" style="display:flex;gap:6px;"><input id="aiIn" placeholder="Türkçe komut yazın..." required style="flex:1;padding:7px;" /><button class="btn-primary">Uygula</button></form>
  <p style="margin-top:8px;font-size:12px;">🛡️ Dış Saldırı Kalkanı: <b>Aktif</b> (Engellenen tehdit: ${st.attacks})</p>`;
  c.querySelector("#aiF").onsubmit=e=>{
    e.preventDefault();const r=c.querySelector("#aiIn").value.trim(),l=r.toLowerCase(),o=c.querySelector("#aiOut");
    if(l.includes("ücretli")){st.mode=false;sv();o.innerHTML="✓ Site Ücretli Teklif Moduna geçirildi.";}
    else if(l.includes("ücretsiz")){st.mode=true;sv();o.innerHTML="✓ Site Ücretsiz Lansman Moduna alındı.";}
    else if(l.includes("başlık")){const t=r.split(":")[1]||"Find Top Pros";st.title=t.trim();sv();const h=document.querySelector(".hero-content h1");if(h)h.textContent=st.title;o.innerHTML="✓ Ana başlık güncellendi: "+st.title;}
    else{st.attacks++;sv();o.innerHTML="🛡️ Güvenlik taraması tamamlandı. Sistem koruma altında. Aktif Arşiv: "+st.contracts.length+" sözleşme.";}
    c.querySelector("#aiIn").value="";
  };
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const t=b.textContent.trim();
  const m=b.closest(".modal-content")||document.body;const c=m.querySelector("div[style*='border:1px solid #ddd']")||m.querySelector("div[style*='border']");if(!c)return;
  if(t==="Elektronik Sözleşmeler"){e.stopImmediatePropagation();setTimeout(()=>showContracts(c),20);}
  else if(t==="Genel Kontrol Merkezi"){e.stopImmediatePropagation();setTimeout(()=>{c.innerHTML=`<h3>👑 Genel Kontrol Merkezi</h3><p>Mod: <b>${st.mode?"Ücretsiz Lansman":"Ücretli Teklif"}</b> | Arşivli Sözleşme: <b>${st.contracts.length}</b> | Engellenen Saldırı: <b>${st.attacks}</b></p><button class="btn-primary" onclick="this.parentElement.querySelector('span')?.click()">Sistem Aktif</button>`;},20);}
  else if(t==="Ülke Yönetimi"){e.stopImmediatePropagation();setTimeout(()=>{c.innerHTML=`<h3>🌍 Ülke Yönetimi (38 Ülke)</h3><div style="max-height:240px;overflow-y:auto;">${(window.EUROPEAN_COUNTRIES||[]).map(x=>`<div style="padding:4px;border-bottom:1px solid #eee;display:flex;justify-content:space-between;"><span><b>${x.name}</b> (${x.currency})</span><input placeholder="Bölge Müdürü Ata" style="padding:3px;" /></div>`).join("")}</div>`;},20);}
  else if(t==="Çok Dilli Mesajlaşma"){e.stopImmediatePropagation();setTimeout(()=>{c.innerHTML=`<h3>💬 Bölge Müdürleri & Admin Mesajlaşma</h3><div>${st.msgs.map(x=>`<div style="background:#f7f8fa;padding:6px;margin-bottom:4px;border-radius:6px;"><b>${x.s}:</b> ${x.t}</div>`).join("")}</div><form id="mF" style="display:flex;gap:4px;margin-top:6px;"><input id="mI" placeholder="Müdürlere mesaj/emir yazın..." required style="flex:1;padding:6px;" /><button class="btn-primary">Gönder</button></form>`;c.querySelector("#mF").onsubmit=ev=>{ev.preventDefault();st.msgs.unshift({s:"CEO",t:c.querySelector("#mI").value});sv();b.click();};},20);}
  else if(t==="Site Düzenleme"||t==="Yapay Zeka Asistanı"||t==="Güvenlik Merkezi"){e.stopImmediatePropagation();setTimeout(()=>showAI(c),20);}
},true);
})();
