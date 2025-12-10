//1
const students = [
  { name: "John", grade: 85, attendance: 95 },
  { name: "Jane", grade: 75, attendance: 92 },
  { name: "Mike", grade: 90, attendance: 88 },
];

function getTopStudents(students) {
  return students.filter(
    (student) => student.grade > 80 && student.attendance > 90
  );
}

const result = getTopStudents(students);
console.log(result);

//2

const products = [
  { name: "Apple", price: 2, quantity: 5 },
  { name: "Banana", price: 1, quantity: 10 },
];
function transformProducts(products) {
  return products.map((product) => {
    const total = product.price * product.quantity;

    return {
      ...product,
      total_price: total,
      formatted_string: `${product.name}: $${total}`,
    };
  });
}

const resultProduct = transformProducts(products);
console.log(resultProduct);

//3
const fruitColors = {
  apple: "Red",
  orange: "Orange",
  grape: "Purple",
  kiwi: "Green",
};

const selectFruit = document.querySelector("#fruitSelect");
const colorInfo = document.querySelector("#colorInfo");

selectFruit.addEventListener("change", () => {
  const choice = selectFruit.value;

  if (!choice) {
    colorInfo.textContent = "Fruit Color";
    colorInfo.style.color = "";
    return;
  }

  const colorName = fruitColors[choice] || "Unknown";
  colorInfo.textContent = `${
    selectFruit.options[selectFruit.selectedIndex].text
  }: ${colorName}`;
  colorInfo.style.color = colorName.toLowerCase();
});

//4
const input = document.querySelector("#textInput");
const btn = document.querySelector("#addBtn");
const list = document.querySelector("#list");

btn.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = input.value;
  list.appendChild(li);
  input.value = "";
});

//5
const box = document.querySelector("#box");
const colorBtn = document;
colorBtn.querySelector("#btn").addEventListener("click", () => {
  const randColor =
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0");
  box.style.background = randColor;
});

//6
const num = document.querySelector("#num");
const step = document.querySelector("#step");
const increase = document.querySelector("#increase");
const decrease = document.querySelector("#decrease");

increase.addEventListener("click", () => {
  const s = Number(step.value) || 1;
  num.textContent = Number(num.textContent) + s;
});

decrease.addEventListener("click", () => {
  const s = Number(step.value) || 1;
  num.textContent = Number(num.textContent) - s;
});

//7
function countCh(str, char) {
  let count = 0;
  for (let c of str) {
    if (c === char) count++;
  }
  return count;
}

console.log(countCh("Hippopotamus", "p"));

//11
function removeLetters(str) {
  {
    let result = "";
    const vowels = "aeiouAEIOU";

    for (let char of str) {
      if (!vowels.includes(char)) {
        result += char;
      }
    }

    return result;
  }
}

console.log(removeLetters("Winter"));

//12

function sxvaoba(arr) {
  return Math.max(...arr) - Math.min(...arr);
}

console.log(sxvaoba([3, 7, 2, 9, 4]));

//13
const containerPost = document.querySelector("#posts");

fetch("https://jsonplaceholder.typicode.com/posts")
  .then((res) => res.json())
  .then((posts) => {
    posts.forEach((post) => {
      const div = document.createElement("div");
      div.innerHTML = `
          <h3>${post.title}</h3>
          <p>${post.body}</p>
          <hr>
        `;
      containerPost.appendChild(div);
    });
  });

//15
const postId = 3;
const container = document.querySelector("#postTitle");

fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
  .then((res) => res.json())
  .then((post) => {
    container.textContent = post.title;
  });

//9
function mostFrequent(arr) {
  const freq = {};
  let max = 0,
    result;

  for (let x of arr) {
    freq[x] = (freq[x] || 0) + 1;
    if (freq[x] > max) {
      max = freq[x];
      result = x;
    }
  }

  return result;
}

console.log(mostFrequent([1, 2, 2, 3, 3, 3, 2]));

//14
Promise.all([
  fetch("https://jsonplaceholder.typicode.com/posts").then((res) => res.json()),
  fetch("https://jsonplaceholder.typicode.com/comments").then((res) =>
    res.json()
  ),
]).then(([posts, comments]) => {
  console.log("Posts:", posts);
  console.log("Comments:", comments);
});
