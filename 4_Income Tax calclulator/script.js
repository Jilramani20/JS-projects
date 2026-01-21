const form = document.querySelector('form');

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const income = document.querySelector("#income");

     //* input is always in string
    //* convert in integer
    const amount = parseInt(income.value);

    const result = document.querySelector('h2');
    let totalTax = 0;
    if(amount<=1200000){
        totalTax = 0; //& 0%
    }
    else if(amount<=1600000){
        totalTax = (amount-1200000)*0.15; //& 15%
    }
    else if(amount<=2000000){
        totalTax = (amount-1600000)*0.20 + 60000; //& 20% && (400000)15%
    }
    else if(amount<=2400000){
        totalTax = (amount-2000000)*0.25 + 80000 +60000; //& 25% && (400000)20% && (400000)15%
    }
    else{
        totalTax = (amount-2400000)*0.30 + 100000 + 80000 + 60000 //& 30% && (400000)25% && (400000)20% && (400000)15%
    }

    result.textContent = `Total Tax : ${totalTax}`;
    form.reset();
})