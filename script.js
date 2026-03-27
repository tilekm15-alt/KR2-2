var a = Number(prompt("Баллы за тест (0-50)"))
var b = Number(prompt("Баллы за домашнее задание (0–30)"))
var c = Number(prompt("Баллы за посещаемость (0–20)"))

if (!isNaN(a) && !isNaN(b) && !isNaN(c) &&
    a >= 0 && a <= 50 && b >= 0 && b <= 30 && c >= 0 && c <= 20) {
    console.log("Баллы за тест:", a, "Баллы за домашнее задание:", b, "Баллы за посещаемость:", c,);
} else {
    console.log("Ошибка! Вы ввели либо буквы, либо баллы больше максимума.");
}

var d = a + b + c

if (d <= 100) {
    console.log("Общий балл за месяц:", d)
} else {
    console.log("Ошибка! Вы ввели больше максимума", d > a + b + c)
}

if (d >= 90 && d <=100) {
    console.log("Итоговая оценка: Отлично")
} else if (d >= 75 && d <=89) {
    console.log("Итоговая оценка: Хорошо")
} else if (d >= 60 && d <=74) {
    console.log("Итоговая оценка: Удовлетворительно")
} else if (d <= 59) {
    console.log("Итоговая оценка: Неудовлетворительно")
}


var numbers = [5, 12, 8, 130, 44, 2, 9];
var sum = 0

for (var i = 0; i < numbers.length; i++) {
    if (numbers[i] > 10) {
        console.log("Число больше 10:", numbers[i]);
    }
}

for (var i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}
    console.log("Сумму всех чисел массива:", sum);

var max = numbers [0];
var min = numbers [0];

for (var i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
    if (numbers[i] < min) {
        min = numbers[i];
    }
}
console.log("Максимальное число:", max);
console.log("Минимальное число:", min);

var quantityNumber = 0;
for (var i = 0; i < numbers.length; i++) {
    if (numbers[i] > 10 ) {
        quantityNumber++;
    }
}
console.log("Количество чисел больше 10:", quantityNumber);