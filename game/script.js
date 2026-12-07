
let currencies = {};

fetch("data.json")
    .then(response => response.json())
    .then(data => {
        currencies = data;

        let from = document.getElementById("from");
        let to = document.getElementById("to");

        for (let currency in currencies) {
            let option1 = document.createElement("option");
            option1.value = currency;
            option1.textContent = currencies[currency].name;
            from.appendChild(option1);

            let option2 = document.createElement("option");
            option2.value = currency;
            option2.textContent = currencies[currency].name;
            to.appendChild(option2);
        }

        to.value = "keys";
    });

function convert() {
    let amount = Number(document.getElementById("amount").value);

    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;

    let result = amount * currencies[from].rate / currencies[to].rate;

    document.getElementById("result").textContent =
        "Результат: " + result.toFixed(2) +
        " " + currencies[to].name;
}
