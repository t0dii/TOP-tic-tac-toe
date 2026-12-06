const players = { 
  
}

function gameBoard() {
  //Method for creating the board 3x3
  function createBoard() {
    return Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => ""));
  }
  //Store the board
  let board = createBoard(); 

  //Markers for the board
  function marker() { 
    //methods for interacting with the board
    
  }

  //Return the board
  return {
    board
  }
}
console.log(gameBoard());

function gameFlow() { 
  
}