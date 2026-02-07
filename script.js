function showSurprise() {
  document.getElementById("intro").style.display = "none";
  document.getElementById("surprise").style.display = "block";
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";

  const edge = Math.floor(Math.random() * 4);

  if (edge === 0) { // top
    heart.style.top = "0px";
    heart.style.left = Math.random() * window.innerWidth + "px";
  } else if (edge === 1) { // right
    heart.style.top = Math.random() * window.innerHeight + "px";
    heart.style.right = "0px";
  } else if (edge === 2) { // bottom
    heart.style.bottom = "0px";
    heart.style.left = Math.random() * window.innerWidth + "px";
  } else { // left
    heart.style.top = Math.random() * window.innerHeight + "px";
    heart.style.left = "0px";
  }

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 300);

function askForPhoto() {
  alert("I’m happy you liked it 💖\nCan you send me a picture? 📸😊");
}