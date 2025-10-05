let P1 = "PLAYER1";
let P2 = "PLAYER2";
function changeName() {
  P1 = prompt("Name of the player who choose : 'X' !!");
  P2 = prompt("Name of the player who choose : 'O' !!");

  let str1 = P1 + " : X";
  let str2 = P2 + " : O";
  document.getElementById("player").innerHTML = str1 + "<br>" + str2;
  document.getElementById("player").style.color = "antiquewhite";
  document.getElementById("player").style.fontSize = "30px";
}

let flag = true;
let moves = 0;
function game() {
  if (flag == true) {
    document.activeElement.innerHTML = "X";
    document.activeElement.removeAttribute("onclick");
    document.activeElement.style.backgroundColor = "#2a74f0";
    moves++;
    flag = false;
    let final = checkplayer();
    if (final == "stop") {
      document.getElementById("player").innerHTML = P1 + " WINS !!";
      document.getElementById("player").style.fontSize = "30px";
      document.getElementById("player").style.color = "antiquewhite";
      removeATT();
    } else if (moves == 9) {
        document.getElementById("player").innerHTML = "MATCH DRAW !!";
        document.getElementById("player").style.fontSize = "30px";
    }
} else {
    document.activeElement.innerHTML = "O";
    document.activeElement.removeAttribute("onclick");
    document.activeElement.style.backgroundColor = "hotpink";
    moves++;
    flag = true;
    let final = checkplayer();
    if (final == "stop") {
        document.getElementById("player").innerHTML = P2 + " WINS !!";
        document.getElementById("player").style.fontSize = "30px";
        document.getElementById("player").style.color = "antiquewhite";
        removeATT();
    } else if (moves == 9) {
        document.getElementById("player").innerHTML = "MATCH DRAW !!";
        document.getElementById("player").style.fontSize = "30px";
    }
  }
}

function checkplayer() {
  const cells = [];
  for (let i = 1; i <= 9; i++) {
    cells[i] = document.getElementById("b" + i).innerHTML;
  }

  const winPatterns = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    [1, 4, 7],
    [2, 5, 8],
    [3, 6, 9],
    [1, 5, 9],
    [3, 5, 7],
  ];

  for (let [a, b, c] of winPatterns) {
    if (
      cells[a] &&
      cells[a] === cells[b] &&
      cells[a] === cells[c] &&
      (cells[a] === "X" || cells[a] === "O")
    ) {
      return "stop";
    }
  }
}


function removeATT() {
  for (let i = 1; i <= 9; i++) {
    document.getElementById("b" + i).removeAttribute("onclick");
  }
}



function replay() {
  for (let i = 1; i <= 9; i++) {
    const cell = document.getElementById("b" + i);
    cell.innerHTML = "";
    cell.style.backgroundColor = "";
    cell.setAttribute("onclick", "game()");
  }

  flag = true;
  moves = 0;

  document.getElementById("player").innerHTML = P1 + " : X<br>" + P2 + " : O";
  document.getElementById("player").style.fontSize = "20px";
  document.getElementById("player").style.color = "antiquewhite";

}

