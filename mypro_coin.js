let headsCount = 0;
let tailsCount = 0;
const flipSound = document.getElementById('flipSound');

function flipCoin() {
    const coin = document.getElementById('coin');
    const result = Math.random() < 0.5 ? 'HEADS' : 'TAILS';
    flipSound.play();
    coin.style.transform = 'rotateY(180deg)';
    setTimeout(() => {
        coin.textContent = result;
        coin.style.transform = 'rotateY(0deg)';
        if (result === 'HEADS') {
            coin.style.backgroundColor = '#3CB371'; // green for Heads
            headsCount++;
            document.getElementById('headsCount').textContent = headsCount;
        } else {
            coin.style.backgroundColor = 'violet'; // purple for Tails
            tailsCount++;
            document.getElementById('tailsCount').textContent = tailsCount;
        }
    }, 300);
}

document.getElementById('coin').addEventListener('click', flipCoin);
document.body.onkeyup = function(e) {
    if (e.keyCode == 32) 
        
    {
        flipCoin();
    }

}