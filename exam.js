//   hide
const navication = document.getElementById("navication");
navication.style.display = "none";
const mainDisplayNone = document.getElementById("mainDisplayNone");
mainDisplayNone.style.display = "none";

// form

const getStarted = document
  .getElementById("getStarted")
  .addEventListener("click", function () {
    const name = document.getElementById("name").value.trim();

    const password = document.getElementById("password").value.trim();

    if (name === "") {
      return alert("please type your name");
    }
    if (password === "") {
      return alert("please enter write password");
    }
    if (password !== "123456") {
      return alert("please enter write password");
    } else {
      navication.style.display = "block";
      const inputStudent = document.getElementById("inputStudent");
      inputStudent.style.display = "none";
      mainDisplayNone.style.display = "block";
    }
  });

// btn
const faqbtn = document
  .getElementById("faqbtn")
  .addEventListener("click", () => {
    document.getElementById("faqscrol").scrollIntoView({
      behavior: "smooth",
    });
  });
const learnbtn = document
  .getElementById("learnbtn")
  .addEventListener("click", () => {
    document.getElementById("learnscrol").scrollIntoView({
      behavior: "smooth",
    });
  });

// learn

fetch("https://openapi.programming-hero.com/api/levels/all")
  .then((res) => res.json())
  .then((data) => {
    btndata(data.data);
  });

const btndata = (btn) => {
  const div = document.getElementById("divbtn");
  div.innerHTML = "";
  
  for (let btns of btn) {

    const button = document.createElement("button")
    const img = document.createElement('img');
    img.src = 'image/logo.png'; 
    img.classList.add('w-4', 'h-4', 'mr-2'); 
    button.classList.add('btn', 'border-2', 'border-blue-600', 'focus:bg-blue-800', 'focus:text-white', 'hover:text-white', 'hover:bg-blue-700', 'flex', 'items-center');
    
    const textNode = document.createTextNode("Lesson-" + `${btns.level_no}`);
    
    button.appendChild(img);
    button.appendChild(textNode);
    div.appendChild(button);
  }
};

