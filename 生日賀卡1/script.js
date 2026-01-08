function celebrate() {
 
const wElement = document.getElementById('w');
wElement.style.display = 'block';
 
  
  // 發射五彩碎紙
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
  });
  setInterval(confetti, 2000);

  event.target.style.display = 'none';
  // 更改標題
  document.getElementById('title').innerText = "🎂 Happy Birthday! 🎂";
  document.getElementById('t').innerText = "";
}