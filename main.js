const billInput = document.getElementById('bill');
const tipInput = document.getElementById('tipInput');
const tipAmount = document.getElementById('tipAmount');
const totalAmount = document.getElementById('totalAmount');


function calculateTip() {
    let bill = parseFloat(billInput.value);
    let tip = parseFloat(tipInput.value);


    if(isNaN(bill) || bill <= 0) {
        tipAmount.textContent = "₦0.00";
        totalAmount.textContent = "₦0.00"
        return;
    }

    tipValue = bill * tip
   let total = bill + tipValue;

    
    tipAmount.textContent = "₦" + tipValue.toFixed(2);
    totalAmount.textContent = "₦" + total.toFixed(2);
}


billInput.addEventListener("input", calculateTip);
tipInput.addEventListener("input", calculateTip);

calculateTip();