//   hide
const navication = document.getElementById("navication");
navication.style.display = "none";
const mainDisplayNone = document.getElementById("mainDisplayNone");
// mainDisplayNone.style.display = "none";
const aleartlesson =document.getElementById('aleartlesson')
aleartlesson.style.display='none'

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
  // console.log(btn);
  const div = document.getElementById("divbtn");
  div.innerHTML = "";

  for (let btns of btn) {
    const button = document.createElement("button");
    const img = document.createElement("img");
    img.src = "image/logo.png";
    img.classList.add("w-4", "h-4", "mr-2");
    button.classList.add(
      "btn",
      "border-2",
      "border-blue-600",
      "focus:bg-blue-800",
      "focus:text-white",
      "hover:text-white",
      "hover:bg-blue-700",
      "flex",
      "items-center"
    );

    const textNode = document.createTextNode("Lesson-" + `${btns.level_no}`);

    button.appendChild(img);
    button.appendChild(textNode);
    div.appendChild(button);

    // lesson button effect

    button.addEventListener("click", () => {
      const level = btns.level_no;
      // console.log(level);
const nonebtn = document.getElementById('nonebtn')
nonebtn.style.display='none'
      btnlesson.innerHTML = "";

      fetch(`https://openapi.programming-hero.com/api/level/${level}`).then((res)=>res.json()).then((value)=>{
        btnvalue(value.data);

        if(value.data&&value.data.length==0){
           aleartlesson.style.display='block'
        }
      })
    })
  }
}

// lesson button close


const btnvalue = (man) => {
  const btnlesson = document.getElementById("btnlesson");
  man.forEach((mans) => {
    // console.log(mans);
    const div = document.createElement("div");
    div.classList.add("bg-white", "p-8", "m-10", "rounded-lg", "text-center");
  
    
    // console.log(img3);
    div.innerHTML = `
  <h4 class="font-bold text-xl">${mans.word}</h4>
  <p class="font-semibold text-xs py-6">meaning/pronounciation</p>
  <h5 class="font-semibold text-2xl pb-8">${mans.meaning}/${mans.pronunciation}</h5>
  <div class="flex justify-between">
    <img onclick="loadDataHistory(${mans.id})" class="bg-base-200 w-10 rounded-md h-10 p-2" src="image/icons8-history-24.png" alt="history">
    <img class="bg-base-200 w-10 rounded-md h-10 p-2" src="image/icons8-sound-50.png" alt="sound">
  </div>
  
  `;
 btnlesson.appendChild(div)


})
  }
  const loadDataHistory = async (id) => {
    const response = await fetch(`https://openapi.programming-hero.com/api/word/${id}`);
    const { data } = await response.json();
    console.log(data);
    
    const historydetail = document.getElementById('history-detail');
    historydetail.classList.remove('hidden');
    // historydetail.style.display = 'flex';
    historydetail.innerHTML = '';

    const btnvalue = data.synonyms.map((item) => `<button class="px-2 py-1 bg-blue-50 rounded">${item}</button>`).join(' ');

    const div1 = document.createElement('div');
    div1.innerHTML = `
        <div class="h-[400px] w-[400px] bg-gray-200 z-10 rounded-md p-4">
            <pre class="font-bold text-xl flex items-center">${data.word}  (<img src="image/icons8-microphone-24.png" alt="">: ${data.pronunciation})</pre>
            <p class="font-bold py-3">Meaning</p>
            <p>${data.meaning}</p>
            <h4 class="font-bold pt-4">Example</h4>
            <p class="py-4">${data.sentence}</p>
            <p class="pt-4 font-bold">সমার্থক শব্দ গুলো</p>
            <div class="flex items-center justify-start gap-4 py-2">${btnvalue}</div>
            <button onclick="completeLearning()" class="bg-indigo-700 text-white mt-5 py-3 px-4 rounded-lg">Complete Learning</button>
        </div>
    `;
  
    historydetail.appendChild(div1);
};

function completeLearning() {
  const historydetail = document.getElementById('history-detail');
  console.log('hdhd');
  historydetail.classList.add('hidden');
  console.log(historydetail);
}

