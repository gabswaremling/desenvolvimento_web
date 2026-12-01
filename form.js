 window.onload = function () {

    const inputNome = document.querySelector("#nome");
    const inputNota1 = document.querySelector("#nota1");
    const inputNota2 = document.querySelector("#nota2");
    const btnCalcular = document.querySelector("#calcular");
    const resultado = document.querySelector("#resultado");

    // Evento de clique para calcular a média
    btnCalcular.addEventListener("click", function () {

        const nome = inputNome.value;
        const nota1 = parseFloat(inputNota1.value);
        const nota2 = parseFloat(inputNota2.value);

        // Verificar se os campos foram preenchidos
        if (nome.trim() === "" || inputNota1.value === "" || inputNota2.value === "") {
            alert("Preencha todos os campos!");
            return;
        }

        // Calcular a média
        const media = (nota1 + nota2) / 2;

        // Mostrar o resultado na tela
        resultado.textContent = nome + " - " + media.toFixed(1);

    });

};