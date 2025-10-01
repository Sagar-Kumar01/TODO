let addbtn = document.querySelector("#addbtn");
let shownew = document.querySelector("#shownew");
let inputfield = document.querySelector("#inputfield");


window.onload = function() {
  for (let i = 0; i < localStorage.length; i++) {
    let savedNote = localStorage.getItem(localStorage.key(i));
      createCard(savedNote, localStorage.key(i));
  }
  
};

addbtn.addEventListener("click", () => {
  let text = inputfield.value;
  if (text == "") {
    alert("write Something First...");
  } else {
    let uniqueKey = `todo${Date.now()}-${Math.random()}`;
    localStorage.setItem(uniqueKey, text);   
    createCard(text, uniqueKey);             
                                        
  }
});

function createCard(text, btnvalue) {
  let divc = document.createElement("div");
  divc.classList.add("card");

  let paragraph = document.createElement("p");
  paragraph.textContent = text;

  let deletebtn = document.createElement("button");
  deletebtn.textContent = "delete";
  deletebtn.classList.add("delete-btn");
  deletebtn.value = btnvalue;

  deletebtn.addEventListener("click", () => {
    localStorage.removeItem(deletebtn.value);
    divc.remove();
  });

  divc.addEventListener("click", () => {
    paragraph.style.textDecoration = "line-through";
  });

  divc.append(paragraph, deletebtn);
  shownew.prepend(divc);
  inputfield.value = "";
}
