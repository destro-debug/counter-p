cNum = 0;
cNum = Number(cNum);
document.getElementById(`count`).textContent = cNum;

const decB = document.getElementById(`dec`);
const resB = document.getElementById(`res`);
const incB = document.getElementById(`inc`);

decB.onclick = function(){
  let cF = document.getElementById(`fct`).value.trim();
  cF = Number(cF);
  if (cF){
    cNum = cNum - cF;
    document.getElementById(`count`).textContent = cNum;
  }else{
   window.alert(`Please input a number into the factor field`)
  }
}

resB.onclick = function(){
  cNum = 0;
  document.getElementById(`count`).textContent = cNum;
}

incB.onclick = function(){
  let cF = document.getElementById(`fct`).value.trim();
  cF = Number(cF);
  if (cF){
    cNum = cNum + cF;
    document.getElementById(`count`).textContent = cNum;
  }else{
    window.alert(`Please input a number into the factor field`)
  }
}