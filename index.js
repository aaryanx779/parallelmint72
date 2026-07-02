let scoreHome = 12
let scoreGuest = 5

document.getElementById('score-home').textContent = scoreHome
document.getElementById('score-guest').textContent = scoreGuest

function plusonehome() {
    scoreHome += 1;
    document.getElementById('score-home').textContent = scoreHome
}

function plustwohome() {
    scoreHome += 2;
    document.getElementById('score-home').textContent = scoreHome
}

function plusthreehome() {
    scoreHome += 3;
    document.getElementById('score-home').textContent = scoreHome
}

function plusoneguest() {
    scoreGuest += 1;
    document.getElementById('score-guest').textContent = scoreGuest
}

function plustwoguest() {
    scoreGuest += 2;
    document.getElementById('score-guest').textContent = scoreGuest
}

function plusthreeguest() {
    scoreGuest += 3;
    document.getElementById('score-guest').textContent = scoreGuest
}