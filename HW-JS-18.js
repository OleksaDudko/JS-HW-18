// Напиши скрипт, який виконає наступні операції.

// Порахує і виведе в консоль кількість категорій в ul#categories, тобто елементів li.item. Вийде 'У списку 3 категорії.'.

// Для кожного елемента li.item в списку ul#categories, знайде і виведе в консоль текст заголовка елемента (тега h2) і кількість елементів в категорії (всіх вкладених в нього елементів li).

const categories = `У списку ${document.querySelectorAll(".item").length} категорії`;
console.log(categories);

const itemEl = document.querySelectorAll(".item");
itemEl.forEach((item) => {
    const titles = item.querySelector("h2").textContent;
    console.log(`Категорія:${titles}`);
    const elements = item.querySelectorAll("li").length;
    console.log(`Кількість елементів: ${elements}`);
})

// ====================================================================================================

// Напиши скрипт, який для кожного елемента масиву ingredients створить окремий li, після чого вставить всі li за одну операцію в список ul.ingredients. Для створення DOM-вузлів використовуй document.createElement().

const ingredients = [
 'Картопля',
 'Гриби',
 'Часник',
 'Помідори',
 'Зелень',
 'Приправи',
];

const listEl = document.querySelector("#ingredients");

const ingredientList = ingredients.map((item) => {
    const itemRef = document.createElement("li");
    itemRef.textContent = item;
    return itemRef
})
listEl.append(...ingredientList)
console.log(ingredientList);

// ======================================================================================================

// Напиши скрипт для створення галереї зображень по масиву даних.

// Використовуй масив об'єктів images для створення тегів img вкладених в li. Для створення розмітки використовуй шаблонні рядки і insertAdjacentHTML().

// Всі елементи галереї повинні додаватися в DOM за одну операцію вставки.
// Додай мінімальне оформлення галереї флексбоксами або грід через css-класи.

const galleryRef = document.querySelector("#gallery");

const images = [
 {
  url: 'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
//   alt: 'White and Black Long Fur Cat',
 },
 {
  url: 'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
 },
 {
  url: 'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'Group of Horses Running',
 },
]

const imgGallery = images.map(({url}) => `<li class="gallery-item"><img src="${url}"></li>`).join("")
galleryRef.insertAdjacentHTML("beforeend", imgGallery);
console.log(galleryRef);