let terminal = document.getElementById("terminal");

function typeText(text, delay = 40) {
    return new Promise(resolve => {
        let i = 0;
        let interval = setInterval(() => {
            terminal.innerHTML += text.charAt(i);
            i++;
            if (i >= text.length) {
                clearInterval(interval);
                resolve();
            }
        }, delay);
    });
}

function beep() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
    gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.2);
}


async function startHack() {
    
    
    beep();
      if ("vibrate" in navigator) {
    navigator.vibrate([300, 50, 400, 30, 600,10,700]);
  }

    document.querySelector(".center").style.display = "none";
    terminal.style.display = "block";
    document.body.classList.add("shake");
   
    await typeText("Started Hacking...\n");
    
    
    await typeText("Initializing secure connection...\n");
    await typeText("Detecting IP address...\n");
    
    await typeText("IP Found: 192.168.0." + Math.floor(Math.random()*255) + "\n");
    
    await typeText("Tracking mouse movement...\n");
    await typeText("Cursor X: " + Math.floor(Math.random()*1000) + "\n");
    
    await typeText("Cursor Y: " + Math.floor(Math.random()*800) + "\n");
    await typeText("Accessing private files...\n");
    await typeText("CAPTURING CHROME HISTORY...\n");
    
    await typeText("Downloading photos...\n");
    await typeText("Uploading data to dark server...\n");
   
    await typeText("System breach detected!\n");

    await typeText("\nSelf Destruct in:\n");
    document.body.classList.add("glitch");
    for (let i = 3; i >= 1; i--) {
        await typeText(i + "...\n",200);
    }
    document.body.classList.remove("glitch");

    document.body.classList.remove("shake");

    terminal.style.color = "green";
    await typeText("Destruction completed...\n\n", 30);
    await typeText("Personal details captured...\n", 30);

    for (let i = 1; i <= 5; i++) {
        await typeText("error..", 10);
    }
let link = document.createElement("a");
link.href = "reveal.html";
link.innerText = "\n\nClick here to see what are the information hacked";
link.style.color = "red";
link.style.fontSize = "18px";

terminal.appendChild(link);

}
