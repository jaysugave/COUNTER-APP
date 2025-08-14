let num=document.getElementById('displaynumber');
    const h2 = num.querySelector("h2");
const incrementbutton=document.getElementById('increment');
const decrementbutton=document.getElementById('decrement');
const resetbutton=document.getElementById('reset');

incrementbutton.addEventListener('click',function(){
 h2.textContent = parseInt(h2.textContent) + 1;
})

resetbutton.addEventListener('click',function(){
h2.textContent=0;
})

decrementbutton.addEventListener('click',function(){

h2.textContent=parseInt(h2.textContent)-1;

})
