
// 1. Наши игровые валюты в JSON
let game = JSON.parse(`{
    "coins": 1000,
    "keys": 50,
    "hoverboards": 20,
    "mega_jackpots": 5,
    "season_tokens": 100
}`);

// 2. Выводим игровые валюты
console.log("Монеты:", game.coins);
console.log("Ключи:", game.keys);
console.log("Ховерборды:", game.hoverboards);
console.log("Мега-джекпоты:", game.mega_jackpots);
console.log("Сезонные жетоны:", game.season_tokens);

// 3. Выбираем валюту
let from = "keys";
let to = "coins";

let result;

// 4. Конвертер валют
if (from == "coins" && to == "keys") {
    result = game.coins / 100;
}
else if (from == "keys" && to == "coins") {
    result = game.keys * 100;
}
else if (from == "coins" && to == "hoverboards") {
    result = game.coins / 50;
}
else if (from == "hoverboards" && to == "coins") {
    result = game.hoverboards * 50;
}
else if (from == "coins" && to == "mega_jackpots") {
    result = game.coins / 200;
}
else if (from == "mega_jackpots" && to == "coins") {
    result = game.mega_jackpots * 200;
}
else if (from == "coins" && to == "season_tokens") {
    result = game.coins / 10;
}
else if (from == "season_tokens" && to == "coins") {
    result = game.season_tokens * 10;
}
else if (from == to) {
    result = game[from];
}
else {
    result = "Такой перевод пока не поддерживается";
}

// 5. Выводим результат
console.log("--------------------");
console.log("Из валюты:", from);
console.log("В валюту:", to);
console.log("Результат перевода:", result);

/*меняем эти значения просто*/ 
/*let from = "coins";
let to = "keys";*/