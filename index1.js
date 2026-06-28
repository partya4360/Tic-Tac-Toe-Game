let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let newGameBtn=document.querySelector("#new-btn");
let msg=document.querySelector("#msg");
let msgContainer=document.querySelector(".msg-container");

let turnO = true;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5], 
    [6,7,8],
];

boxes.forEach((box) =>{
    box.addEventListener("click", ()=>{
        console.log("box was clicked..");
        
        if(turnO){
            box.textContent="O";
            turnO=false;
        }else{
            box.textContent="X";
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
    });
});

const resetGame = () => {
    turnO=true;
    enableBtn();
    msgContainer.classList.add("hide");
    newGameBtn.classList.add("show");
}

const disableBtn = () => {
    for(let box of boxes){
        box.disabled=true;
    }
};

const enableBtn = () => {
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};
const showWinner = (Winner) => {
    msg.innerText=`Congratulation Winner is ${Winner}`;
    msgContainer.classList.remove("hide");
    newGameBtn.classList.remove("show");
    disableBtn();
};

  const checkwinner = () =>{
    for(let pattern of winPatterns){
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;

        if(pos1val !="" && pos2val !="" && pos3val !=""){
            if(pos1val === pos2val && pos2val === pos3val){
               console.log("Winner",pos1val);
               showWinner(pos1val);
            }
        }
    }

};

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);