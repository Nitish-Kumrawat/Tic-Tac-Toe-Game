let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let msg = document.querySelector("#msg");

let playerX = true;
let winPat = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];

resetbtn.addEventListener("click", () => {
    resetGame();
})

const resetGame = () => {
    playerX = true;
    for(box of boxes) {
        box.disabled = false;
        box.innerText = "";
        msg.innerText = "";
        box.style.backgroundColor = "white";
    }
}
let count=0;
boxes.forEach((box)=> {
    box.addEventListener("click", () => {

        if(playerX){
            box.innerText = "X";
            box.style.backgroundColor = "red";
            playerX = false;
        }
        else {
            box.innerText = "O";
            box.style.backgroundColor = "blue";
            playerX = true;
        }
        box.disabled = true;
        count++;
        getWinner();
    });
});


const getWinner = () => {
    for(let pattern of winPat) {
    
        let p1 = boxes[pattern[0]].innerText;
        let p2 = boxes[pattern[1]].innerText;
        let p3 = boxes[pattern[2]].innerText;

        if(p1 != "" && p2 != "" && p3 != "") {
            if(p1 === p2 && p2 === p3) {
                showWinner(p1);
            }
        }
    }
    if(count === 9) {
        isDraw();
    }
}

const showWinner = (p1) => {
    msg.innerText = `${p1} Wins`;

    for(box of boxes) {
        box.disabled = true;
    }
}

const isDraw = () => {
    if(msg.innerText === "") {
        msg.innerText = `Draw`;
    }
}

