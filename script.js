const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// Fade-in on scroll

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });

});

document.querySelectorAll("article, .images, .book").forEach((el)=>{

    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "all 1s ease";

    observer.observe(el);

});


function fname(event) {
  event.preventDefault();
  let name = prompt("Enter a name for your account");

  if (name === null || name.trim() === "") {
    alert("Please enter a name");
    return;
  }

  alert("Welcome " + name + "!");
}

let form = document.querySelector("form");
form.addEventListener("submit", fname);