const valor = document.querySelector("#valor");
const moeda = document.querySelector("#moeda");
const bandeira = document.querySelector("#bandeira");
const resultado = document.querySelector("#resultado");
const mensagem = document.querySelector("#mensagem");
const btnConverter = document.querySelector("#btnConverter");

moeda.addEventListener("change", trocarBandeira);

function trocarBandeira() {

    switch (moeda.value) {

        case "usd":
            bandeira.innerHTML = "🇺🇸";
            break;

        case "eur":
            bandeira.innerHTML = "🇪🇺";
            break;

        case "jpy":
            bandeira.innerHTML = "🇯🇵";
            break;

        default:
            bandeira.innerHTML = "🌎";
    }
}

btnConverter.addEventListener("click", converter);

function converter() {

    const valorReal = Number(valor.value);

    mensagem.innerHTML = "";
    valor.classList.remove("erro");

    if (valor.value.trim() === "") {
        mensagem.innerHTML = "Digite um valor.";
        valor.classList.add("erro");
        return;
    }

    if (isNaN(valorReal)) {
        mensagem.innerHTML = "Digite apenas números.";
        valor.classList.add("erro");
        return;
    }

    if (valorReal <= 0) {
        mensagem.innerHTML = "O valor deve ser maior que zero.";
        valor.classList.add("erro");
        return;
    }

    if (moeda.value === "") {
        mensagem.innerHTML = "Escolha uma moeda.";
        return;
    }

    let taxa;
    let simbolo;

    switch (moeda.value) {

        case "usd":
            taxa = 5.50;
            simbolo = "US$";
            break;

        case "eur":
            taxa = 6.30;
            simbolo = "€";
            break;

        case "jpy":
            taxa = 0.038;
            simbolo = "¥";
            break;
    }

    const conversao = valorReal / taxa;

    resultado.innerHTML =
        `${simbolo} ${conversao.toFixed(2)}`;
}