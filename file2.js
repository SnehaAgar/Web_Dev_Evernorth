let count=0;
const display=document.getElementById("count");
document.getElementById("increment").onclick=()=>{
    count++;
    display.textContent=count;
}
document.getElementById("decrement").onclick=()=>{
    if(count>0){
    count--;}
    display.textContent=count;
}