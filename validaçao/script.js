let email = document.querySelector('.email')
let senha = document.querySelector('.senha')
let botao = document.querySelector('.botao')
let tel = document.querySelector('.tel')
let cpf = document.querySelector('.cpf')

function validarEmail(email) {
    let emailValor = email.value.trim()

    if (emailValor === '' || !emailValor.includes('@') || !emailValor.includes('.com')) {

        document.querySelector('.erroEmail').textContent = 'email invalido'

        email.classList.add('error')

        email.classList.remove('certo')
        return false
    }
    else {
        document.querySelector('.erroEmail').textContent = ''
        email.classList.remove('error')
        email.classList.add('certo')
        return true
    }
}

function validarSenha(senha) {
    let senhaValor = senha.value.trim()

    if (senhaValor.length < 8) {

        document.querySelector('.erroSenha').textContent = 'Senha muito curta'

        senha.classList.add('error')
        senha.classList.remove('certo')

        return false
    }
    else {

        document.querySelector('.erroSenha').textContent = ''

        senha.classList.remove('error')
        senha.classList.add('certo')

        return true
    }
}

function validarCpf(cpf) {
    let cpfValor = cpf.value.replace(/\D/g, '').trim()
    let telValor = tel.value.replace(/\D/g, '').trim()

    if (cpfValor.length < 11) {

        document.querySelector('.erroCpf').textContent = 'cpf invalido'

        cpf.classList.add('error')
        cpf.classList.remove('certo')

        return false
    }

    else {

        document.querySelector('.erroCpf').textContent = ''

        cpf.classList.remove('error')
        cpf.classList.add('certo')

        return true
    }
}

function validarTel(tel) {
    let telValor = tel.value.replace(/\D/g, '').trim()

    if (telValor.length < 12) {
        document.querySelector('.erroTel').textContent = 'telefone invalido'

        tel.classList.add('error')
        tel.classList.remove('certo')

        return false
    }
    else {

        document.querySelector('.erroTel').textContent = ''

        tel.classList.remove('error')
        tel.classList.add('certo')

        return true
    }
}

email.addEventListener('input', () => {
    validarEmail(email)
})
senha.addEventListener('input', () => {
    validarSenha(senha)

})
tel.addEventListener('input', () => {
    validarTel(tel)
})
cpf.addEventListener('input', () => {
    validarCpf(cpf)

})
email.addEventListener('blur', () => {
    validarEmail(email)
})
senha.addEventListener('blur', () => {
    validarSenha(senha)
})

tel.addEventListener('blur', () => {
    validarTel(tel)
})
cpf.addEventListener('blur', () => {
    validarCpf(cpf)

})



botao.addEventListener('mouseover', (e) => {
    e.preventDefault()
    if (!validarEmail(email) || !validarSenha(senha)) {
        alert('preencha corretament')
    }
    else if (!validarCpf(cpf) || !validarTel(tel)) {
        alert('preencha corretament')
    }
    else {
        alert('validaçao com sucesso')

        localStorage.setItem('nome', email.value)
        localStorage.setItem('senha', senha.value)
    }
})

