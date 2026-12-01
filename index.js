let scoreT1 = document.getElementById('score-t1')
    let currentScoreT1 = 0;

let addOneT1 = document.getElementById('addOneT1')
let addTwoT1 = document.getElementById('addTwoT1')
let addThreeT1 = document.getElementById('addThreeT1')

function addOneHome () {
    currentScoreT1 += 1
    scoreT1.textContent = currentScoreT1;
}
function addTwoHome () {
    currentScoreT1 += 2
    scoreT1.textContent = currentScoreT1;
}
function addThreeHome () {
    currentScoreT1 += 3
    scoreT1.textContent = currentScoreT1;
}



let scoreT2 = document.getElementById('score-t2')
    let currentScoreT2 = 0;

let addOneT2 = document.getElementById('addOneT2')
let addTwoT2 = document.getElementById('addTwoT2')
let addThreeT2 = document.getElementById('addThreeT2')

function addOneAway () {
    currentScoreT2 += 1
    scoreT2.textContent = currentScoreT2;
}
function addTwoAway () {
    currentScoreT2 += 2
    scoreT2.textContent = currentScoreT2;
}
function addThreeAway () {
    currentScoreT2 += 3
    scoreT2.textContent = currentScoreT2;
}

function newGame() {
    currentScoreT1 = 0
    currentScoreT2 = 0
    scoreT1.textContent = currentScoreT1
    scoreT2.textContent = currentScoreT2
}
