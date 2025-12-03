function obterClassificacao(imc) {
            if (imc < 18.5) {
                return 'Abaixo do peso';
            } else if (imc >= 18.5 && imc < 24.9) {
                return 'Peso normal';
            } else if (imc >= 25 && imc < 29.9) {
                return 'Sobrepeso';
            } else if (imc >= 30 && imc < 34.9) {
                return 'Obesidade grau I';
            } else if (imc >= 35 && imc < 39.9) {
                return 'Obesidade grau II';
            } else {
                return 'Obesidade grau III';
            }
        }

        function calcularIMC() {
            const pesoInput = document.getElementById("peso");
            const alturaInput = document.getElementById("altura");

            const imcCalculadoElemento = document.getElementById("imc_calculado");
            const situacaoElemento = document.getElementById("situacao");
            const resultadoContainer = document.getElementById("resultadoContainer");
            const mensagemErro = document.getElementById("mensagemErro");

            mensagemErro.classList.add("hidden");
            resultadoContainer.classList.add("hidden");

            const peso = parseFloat(pesoInput.value);
            const altura = parseFloat(alturaInput.value);

            if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
                mensagemErro.textContent = "Por favor, insira valores válidos e positivos para peso e altura.";
                mensagemErro.classList.remove("hidden");
                imcCalculadoElemento.textContent = "Seu IMC é: --";
                situacaoElemento.textContent = "Situação: --";
                return;
            }

            const imc = peso / (altura * altura);
            const classificacao = obterClassificacao(imc);

            imcCalculadoElemento.textContent = `Seu IMC é: ${imc.toFixed(1)}`;
            situacaoElemento.textContent = `Situação: ${classificacao}`;

            resultadoContainer.classList.remove("hidden");
        }