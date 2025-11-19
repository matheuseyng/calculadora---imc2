document.addEventListener('DOMContentLoaded', () => {

    const botao = document.querySelector('.botao')

    botao.addEventListener('click', calcularIMC)
        

    function calcularIMC() {
        const nome = document.getElementById('nome').value;
        const altura = document.getElementById('altura').value;
        const peso = document.getElementById('peso').value;
        const resultado = document.querySelector('.quadrado')

        if(nome == '' || altura == '' || peso == '') {
            resultado.innerText = 'preencha todos os campos';
        } else {
            let imc = peso / (altura * altura);
     
             if (imc < 18.5) {
                 resultado.innerText = 'Abaixo do peso';
             } else if (imc >= 18.5 && imc < 24.9) {
                 resultado.innerText = 'Peso normal';
             } else if (imc >= 25 && imc < 29.9) {
                 resultado.innerText = 'Sobrepeso';
             } else if (imc >= 30 && imc < 34.9) {
                 resultado.innerText = 'Obesidade Grau I';
             } else if (imc >= 35 && imc < 39.9) {
                 resultado.innerText = 'Obesidade Grau II';
             } else {
                 resultado.innerText = 'Obesidade Grau III';
             }
        }
        

    }

})


