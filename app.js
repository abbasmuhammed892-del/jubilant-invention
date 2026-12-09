// Hemedoo Asistan - Sesli + Fotoğraflı + PDF
let recognition;

function konus(metin){
  const ses = new SpeechSynthesisUtterance(metin);
  ses.lang = 'tr-TR';
  speechSynthesis.speak(ses);
  document.getElementById('cevap').innerText = metin;
}

function dinle(){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR){ alert('Bu tarayıcı sesi desteklemiyor, Chrome kullan'); return; }
  recognition = new SR();
  recognition.lang = 'tr-TR';
  recognition.onresult = (e) => {
    const soru = e.results[0][0].transcript;
    document.getElementById('soru').innerText = 'Sen: ' + soru;
    cevapVer(soru);
  };
  recognition.start();
  document.getElementById('cevap').innerText = 'Dinliyorum abi...';
}

function cevapVer(soru){
  soru = soru.toLowerCase();
  let cevap = '';
  if(soru.includes('pdf')){
    cevap = 'Tamam abi, bunu PDF yapıyorum.';
    pdfYap();
  } else if(soru.includes('film') || soru.includes('video')){
    cevap = 'Tamam abi, film açıyorum.';
    window.open('https://www.youtube.com/results?search_query=' + soru, '_blank');
  } else if(soru.includes('merhaba') || soru.includes('selam')){
    cevap = 'Selam abi, buradayım. Ne yapayım?';
  } else {
    cevap = 'Anladım abi: ' + soru + '. Şimdilik bunu not ettim, devamını da yapacağım.';
  }
  konus(cevap);
}

function fotoOku(){
  document.getElementById('fotoInput').click();
}

function pdfYap(){
  const metin = document.getElementById('cevap').innerText;
  const pencere = window.open('', '_blank');
  pencere.document.write('<h1>Hemedoo Asistan</h1><p>' + metin + '</p>');
  pencere.document.close();
  pencere.print();
}
