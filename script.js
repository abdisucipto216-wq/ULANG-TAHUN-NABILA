const gate = document.getElementById('gate');
const welcome = document.getElementById('welcome');
const site = document.getElementById('site');
const music = document.getElementById('music');
const musicButton = document.getElementById('musicButton');

document.getElementById('passwordForm').addEventListener('submit', function(e){
  e.preventDefault();
  const value = document.getElementById('passwordInput').value.trim();
  if(value === '29062019'){
    gate.classList.add('hidden');
    welcome.classList.remove('hidden');
    document.getElementById('errorMsg').textContent = '';
  }else{
    document.getElementById('errorMsg').textContent = 'Hehe, belum tepat. Coba ingat tanggal jadian kita ya 💗';
  }
});

document.getElementById('openButton').addEventListener('click', async function(){
  welcome.classList.add('hidden');
  site.classList.remove('hidden');
  musicButton.classList.remove('hidden');
  try { await music.play(); musicButton.textContent = '♫ Jeda musik'; }
  catch(e) { musicButton.textContent = '♫ Putar musik'; }
  for(let i=0;i<14;i++) setTimeout(createHeart, i*180);
});

musicButton.addEventListener('click', async function(){
  if(music.paused){
    try { await music.play(); musicButton.textContent = '♫ Jeda musik'; }
    catch(e) { musicButton.textContent = '♫ Musik tidak tersedia'; }
  }else{
    music.pause(); musicButton.textContent = '♫ Putar musik';
  }
});

document.getElementById('wishButton').addEventListener('click', function(){
  document.getElementById('wishMessage').textContent = 'Semoga semua harapan baikmu menjadi nyata. Aku ikut mendoakanmu! ♡';
  for(let i=0;i<18;i++) setTimeout(createHeart, i*100);
});

function createHeart(){
  const heart = document.createElement('span');
  heart.className = 'heart-particle';
  heart.textContent = Math.random() > .5 ? '♡' : '♥';
  heart.style.left = Math.random()*100+'%';
  heart.style.fontSize = (14+Math.random()*20)+'px';
  heart.style.animationDuration = (4+Math.random()*4)+'s';
  document.getElementById('hearts').appendChild(heart);
  setTimeout(()=>heart.remove(),8500);
}
