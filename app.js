// Anahtar GitHub'da yok, telefonda saklanıyor
function getKey(){
  let k = localStorage.getItem('gemini_key');
  if(!k){
    k = prompt("Gemini anahtarını yapıştır abi (bir kere soracağım):");
    if(k) localStorage.setItem('gemini_key', k);
  }
  return k;
}

let fotoBase64 = "";
function konus(metin){ const u = new SpeechSynthesisUtterance(metin); u.lang='tr-TR'; speechSynthesis.speak(u); }

async function geminiSor(soru){
  const KEY = getKey();
  if(!KEY) return "Abi önce anahtarı girmen lazım.";
  try{
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key="+KEY, {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({contents:[{parts:[{text:"Sen Hemedoo ailesinin asistanısın. Samimi, abi diye hitap eden, kısa ve anlaşılır Türkçe konuş. Soru: "+soru}]}]})
    });
    const data = await res.json();
    return data.candidates[0].content.parts[0].text;
  }catch(e){ return "Abi internette bir sorun oldu, tekrar sorar mısın?"; }
}

function baslaDinleme(){
  const r = new (window.SpeechRecognition||window.webkitSpeechRecognition)();
  r.lang='tr-TR'; r.start();
  r.onresult = async e => {
    const s = e.results[0][0].transcript;
    document.getElementById('soru').innerText='Sen: '+s;
    const cevap = await geminiSor(s);
    document.getElementById('cevap').innerText=cevap;
    konus(cevap);
  };
}

document.getElementById('fotoInput').addEventListener('change', function(e){
  const f=e.target.files[0]; if(!f) return;
  const r=new FileReader();
  r.onload=()=>{ fotoBase64=r.result; document.getElementById('fotoOnizleme').src=fotoBase64; document.getElementById('fotoOnizleme').style.display='block'; document.getElementById('fotoYazi').innerText="Fotoğraf yüklendi abi."; };
  r.readAsDataURL(f);
});
function pdfOlustur(){
  const icerik=document.getElementById('cevap').innerText || "Hemedoo Asistan Notu";
  const w=window.open(''); w.document.write('<h1>Hemedoo Asistan</h1><p>'+icerik+'</p>'); w.print();
}
