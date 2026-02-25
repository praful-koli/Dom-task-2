// 1️ Greater Than Average
function greaterThanAverage(arr) {
  const avg = arr.reduce((sum, num) => sum + num, 0) / arr.length;
  return arr.filter(num => num > avg);
}

document.getElementById("avgBtn").addEventListener("click", () => {
  const input = document.getElementById("numberInput").value;

  const numbers = input
    .split(",")
    .map(num => Number(num.trim()))
    .filter(num => !isNaN(num));

  if (numbers.length === 0) {
    document.getElementById("avgResult").textContent = "Enter valid numbers!";
    return;
  }

  const result = greaterThanAverage(numbers);

  document.getElementById("avgResult").textContent =
    "Greater than average: " + result.join(", ");
});


// 2️ Theme Switcher
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
}

themeToggle.addEventListener("click", () => {
  const newTheme =
    localStorage.getItem("theme") === "dark" ? "light" : "dark";
  localStorage.setItem("theme", newTheme);
  applyTheme(newTheme);
});

applyTheme(localStorage.getItem("theme"));


// 3️ Rotate Div
let rotationCount = 0;
const rotateBox = document.getElementById("rotateBox");

rotateBox.addEventListener("dblclick", () => {
  rotationCount++;
  rotateBox.style.transform = `rotate(${rotationCount * 360}deg)`;
  rotateBox.textContent = rotationCount;
});


// 4️ Custom Map Function
function customMap(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i], i, arr));
  }
  return result;
}

console.log("Custom Map:", customMap([1, 2, 3], x => x * 2));


// 5️ Gambling Button
document.getElementById("gambleBtn").addEventListener("click", () => {
  const randomNum = Math.floor(Math.random() * 10) + 1;
  const message = randomNum > 7 ? "You Win!" : "Try Again!";
  document.getElementById("gambleResult").textContent =
    `Number: ${randomNum} - ${message}`;
});


// 6️ Hoisting Example
console.log(a); // undefined
var a = 10;

// console.log(b); // ReferenceError if uncommented
let b = 20;

test(); // Works because function is hoisted

function test() {
  console.log("Function Hoisted!");
}


// 7️ Live Character Counter
const textArea = document.getElementById("textArea");
const charCount = document.getElementById("charCount");

textArea.addEventListener("input", () => {
  const length = textArea.value.length;
  charCount.textContent = `${length} characters`;

  if (length > 100) {
    charCount.classList.add("warning");
  } else {
    charCount.classList.remove("warning");
  }
});


// 8️ Product Filter
const products = ["Apple", "Banana", "Mango", "Orange", "Pineapple"];
const productList = document.getElementById("productList");
const filterInput = document.getElementById("filterInput");

function displayProducts(items) {
  productList.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    productList.appendChild(li);
  });
}

displayProducts(products);

filterInput.addEventListener("input", () => {
  const value = filterInput.value.toLowerCase();
  const filtered = products.filter(p =>
    p.toLowerCase().startsWith(value)
  );
  displayProducts(filtered);
});


// 9 Dynamic Card Generator
const cardContainer = document.getElementById("cardContainer");

document.getElementById("addCard").addEventListener("click", () => {
  const name = document.getElementById("cardName").value;
  const imgUrl = document.getElementById("cardImg").value;

  if (!name || !imgUrl) return;

  const card = document.createElement("div");
  card.className = "card";

  const img = document.createElement("img");
  img.src = imgUrl;

  const title = document.createElement("p");
  title.textContent = name;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";

  delBtn.addEventListener("click", () => {
    card.remove();
  });

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(delBtn);
  cardContainer.appendChild(card);
});


//10 Clone Object Without Spread
function cloneAndUpdate(obj, key, value) {
  const newObj = {};
  for (let prop in obj) {
    newObj[prop] = obj[prop];
  }
  newObj[key] = value;
  return newObj;
}

document.getElementById("cloneBtn").addEventListener("click", () => {
  const name = document.getElementById("userName").value;
  const age = Number(document.getElementById("userAge").value);
  const city = document.getElementById("userCity").value;

  if (!name || !age || !city) return;

  const user = { name, age, city };
  const clonedUser = cloneAndUpdate(user, "age", age + 1);

  document.getElementById("cloneResult").textContent =
    `Original Age: ${user.age}, Cloned Age: ${clonedUser.age}`;
});