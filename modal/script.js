let abrir = document.querySelector('.abrir')
let fechar = document.querySelector('.fechar')
let modal = document.querySelector('.modal')


abrir.addEventListener('click',()=>{
    modal.style.display = 'flex'
})

fechar.addEventListener('click',()=>{
    modal.style.display = 'none'
})