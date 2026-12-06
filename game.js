function gameBoard() {
  function createBoard() {
    return Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => ""));
  }
  let board = createBoard(); 
  return {
    board
  }
}
console.log(gameBoard());

function gameFlow() { 
  
}