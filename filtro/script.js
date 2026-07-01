let nomes = [
    'luany',
    'ludmilla',
    'luiza',
    'demar',
    'emilly'
]

let ul = document.querySelector('ul')
let text = document.querySelector('.text')

nomes.forEach(nome =>{
    let li = document.createElement('li')

    li.textContent = nome

    ul.append(li)

})

text.addEventListener('input',()=>{
    ul.innerHTML =''
    let filtro = nomes.filter((e)=> e.toLowerCase().includes(text.value.toLowerCase()))
    filtro.forEach(lista =>{
        let li = document.createElement('li')

    li.textContent = lista

    ul.append(li)
    })


})