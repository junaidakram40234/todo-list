function showPassword() {
  let password = document.getElementById("password");
  if (password.type === "password") {
    password.type = "text";
  } else {
    password.type = "password";
  }
}
gsap.from("#lunch-page-left-part  ", {
  duration: 1.5,
  x: -100,
  opacity: 0,
  ease: "power2.out",
});
gsap.from("#lunch-page-right-part", {
  duration: 1.5,
  x: 100,
  opacity: 0,
  ease: "power2.out",
});
function signIn() {
  let tl = gsap.timeline();
  tl.to("#inner-lunch-page-right", {
    y: -600,
    duration: 0.5,
    opacity: 0,
  });
  tl.to("#sign-in", {
    y: "-130%",
    duration: 0.5,
    opacity: 1,
    display: "block",
    ease: "power2.out",
  });
}
let a = true;
document.querySelector("#sign-in-link").addEventListener("click", function () {
  if (a) {
    document.querySelector("#name").style.display = "none";
    document.querySelector("#sign-in-link").innerHTML = "Sign in";
    a = false;
  } else {
    document.querySelector("#name").style.display = "flex";
    document.querySelector("#sign-in-link").innerHTML = "Sign up";
    a = true;
  }
});
