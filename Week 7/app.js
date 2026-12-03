// --- Activity A ---
const heading = document.querySelector("h1");
heading.textContent = "Web Development";

const paragraph = document.querySelector("p");
paragraph.classList.add("highlight");
paragraph.style.color = "yellow";

document.title = "Abdullah Hussain";

console.log(document.querySelector("#missing"));


const skills = ["HTML", "CSS", "JS"];
const list = document.querySelector("#list");
const goButton = document.querySelector("#go");


list.replaceChildren();


skills.forEach((skill) => {
  const li = document.createElement("li");
  li.textContent = skill;
  list.append(li);
});


goButton.addEventListener("click", () => {
  const gitLi = document.createElement("li");
  gitLi.textContent = "Git";
  list.append(gitLi);
});