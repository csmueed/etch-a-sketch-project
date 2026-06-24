const container = document.querySelector(".container");
for (let i = 1; i <= 256; i++) {
  let div = document.createElement("div");
  div.className = "box";
  container.append(div);
}
const boxes = document.querySelectorAll(".box");

const randomColor = function () {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r},${g},${b})`;
};

boxes.forEach((box) => {
  console.log("box");
  box.addEventListener("mouseover", (e) => {
    box.style.backgroundColor = `${randomColor()}`;
  });
});
