let student = {
    name: "hunain",
    age: 14,
    skills: ["html", "css", "java script"],
    isgraduated: false,                                
};

console.log(student.name);
console.log(student.age);

const title = document.queryselector("#main-tittle");
title.textcontent = "welcome to my creative space!"


title.style.color = "purple";
title.style.background = "#16461f";

const button = document.queryselector("#magic-btn");

button.addEventlistener("click", () => {
    alert("boom! Magic Happened!");
    button.style.transform = "scale(1.1)";
});
