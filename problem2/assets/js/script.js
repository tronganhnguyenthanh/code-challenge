let urlPriceAPI = "https://interview.switcheo.com/prices.json"
document.querySelector(".btn.btn-exchangeCurrency").addEventListener("click", function(){
 let originalCurrency = document.querySelector("#originalCurrency").value
 let convertCurrency = document.querySelector("#convertCurrency").value
 let amount = document.querySelector("#amount").value
 validateInputForm(originalCurrency, convertCurrency, amount)
})

function validateInputForm(originalCurrency, convertCurrency, amount){
 if(originalCurrency === "" || convertCurrency === "" || amount === ""){
  document.querySelector("#errorMsg").innerHTML = `<p class="text-center text-danger">Please enter all fields</p>`
 }else{
   document.querySelector("#errorMsg").innerHTML = ""
   getPrices(originalCurrency, convertCurrency, Number(amount))
 }   
}

async function getPrices(originalCurrency, convertCurrency, amount){
 let res = await fetch(urlPriceAPI)
 let output = await res.json()
 const from = output.find(i => i.currency === originalCurrency);
 const to = output.find(i => i.currency === convertCurrency);
 if (!from || !to) {
  document.querySelector(".convertExchange").innerHTML =
   `<p class="text-danger">Currency not found</p>`;
    return;
  }
  const convertedAmount = amount * (from.price / to.price)
  document.querySelector(".convertExchange").innerHTML = `
    <p class="text-center">
      ${amount} <strong>${originalCurrency}</strong> =
      <strong>${convertedAmount.toFixed(6)}</strong> ${convertCurrency}
    </p>
  `
}
