let imagem = [
    {
        nome: 'megumin',
        url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAdXTc3Y_Xni1zr_RGDEjPz9CT9EpBLbS4uvD3IkNHvlHSZeN-tpxS3ac&s=10'
    },
    {
        nome: 'aqua',
        url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNNEbSsHdeSHvj8J_zXtlcpk-ZT7zLm-EEBs-Fz9sKbhZG7XqlxdCMSIwf&s=10'
    },
    {
        nome: 'kazuma',
        url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSClDVE5iUoFcPWDITpuxyLc1XG4E0_AEPfuyI-j27Dc_Qz7AQPDX9JIeI&s=10'

    }
]
let modal = document.querySelector('.modal')
let caixa = document.querySelector('.caixa')
let botao = document.querySelector('.botao')


imagem.forEach(imgen => {
    let imag = document.createElement('img')

    imag.src = imgen.url

    document.querySelector('.imagens').append(imag)

    imag.addEventListener('click',()=>{
        modal.style.display = 'flex'
        modal.querySelector('img').src = imgen.url
        modal.querySelector('h1').textContent = imgen.nome
    })

})

botao.addEventListener('click',()=>{
        modal.style.display = 'none'
    })
