function filteritems(){
    const input=document.querySelector("input").value.toLowerCase();
    const items=document.querySelectorAll("#fruitlist li");

    items.forEach(item =>{
        const text=item.textContent.toLowerCase();
        if(text.includes(input)){
            item.style.display="";
        }else{
            item.style.display="none";
        }
    });
}