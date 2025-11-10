let count = document.querySelector('p')
let counter = 0
window.addEventListener("keydown",function(event){
    if (event.key === "ArrowUp"){
        count.textContent = `${counter++}`
    }
    else if(event.key === "ArrowDown"){
        count.textContent = `${counter--}`
    }
})