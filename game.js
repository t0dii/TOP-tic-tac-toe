const players = {
  playerOne: {
    marker: 'X'
  },
  playerTwo: {
    marker: 'O'
  }
}

function gameBoard() {
  //Method for creating the board 3x3
  function createBoard() {
    return Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => ""));
  }
  //Store the board
  let board = createBoard();

  //Markers for the board
  function placeMarker(row, col, marker) {
    //Grab the board's position
    let boardPos = board[row][col];
    //Check if its empty
    if (boardPos === "") {
      //assign marker into that position
      board[row][col] = marker;
      return true;
    } else {
      return false;
    }
  }
  //remove later
  console.log(placeMarker(1, 2, "X")); //true
  console.log(placeMarker(1, 2, "X")); //false
  console.log(placeMarker(2, 2, "O")); //true

  //Return the board
  return {
    board,
    placeMarker
  }
}
console.log(gameBoard());

function gameFlow() {

}
