let button = document.querySelectorAll(".game button");
let reset = document.querySelector(".reset");
let heading = document.querySelector(".container h1");

let turn = true;
let win = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

reset.addEventListener("mouseover", ()=>{
    reset.style.transform = "scale(1.18)";
    reset.style.transition = "0.2s"
})
reset.addEventListener("mouseout", ()=>{
    reset.style.transform = "scale(1)";
})
function re(){ 
       
    button.forEach(buttons =>{
        buttons.innerHTML = "";
        buttons.style.backgroundColor = "#494949";
        buttons.disabled = false;
    })   
    heading.innerHTML = "Tic Tac Toe";
    heading.style.color = "#494949";
    heading.style.transform = "scale(1)"
   
}
reset.addEventListener("click", ()=>{
    re();
});

button.forEach(buttons =>{
    buttons.addEventListener("mouseover", ()=>{
        buttons.style.transform = "scale(1.09)";
        buttons.style.transition = "0.2s";
    })
    buttons.addEventListener("mouseout", ()=>{
        
        buttons.style.transform = "scale(1)";
    })
})


button.forEach((buttons) => {
    buttons.addEventListener("click", (e)=>{
        if(turn){
            buttons.innerHTML = "X";
            buttons.style.backgroundColor = "transparent"
            turn = false;
        }
        else{
            buttons.innerHTML = "O";
            buttons.style.backgroundColor = "transparent";
            turn = true;
        }
        check();
        buttons.disabled = true;
    })
})


function check(){
    for(let wins of win){
        let pos1 = button[wins[0]].innerHTML;
        let pos2 = button[wins[1]].innerHTML;
        let pos3 = button[wins[2]].innerHTML;
        if(pos1 !== "" && pos2 !== "" && pos3 !== ""){
            if(pos1 === pos2 && pos2 === pos3){
                heading.innerHTML = "Congratulation You Win 🎉";
                heading.style.color = "black";
                heading.style.transform = "scale(1.4)"
                heading.style.transition = "0.5s";
                setTimeout(()=>{
                    re();

                }, 1500);
            }
        }
    }
}