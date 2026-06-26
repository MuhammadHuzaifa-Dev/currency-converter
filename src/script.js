const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const showResult = document.getElementById("resultText");
const form = document.getElementById("converterForm");

async function getExchangeRate() {
    const url = `https://open.er-api.com/v6/latest/${fromCurrency.value}`;
    const response = await fetch(url);
    const data = await response.json();
    // console.log(data); 
    const rate = data.rates[toCurrency.value];
    const finalResult = (amountInput.value * rate).toFixed(2);
    showResult.innerText = `${amountInput.value} ${fromCurrency.value} = ${finalResult} ${toCurrency.value}`;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    getExchangeRate();
})

getExchangeRate();