let input = document.querySelector(".message")

let characters = document.querySelector(".characters")
let reset = document.querySelector(".reset-btn")

let total = document.querySelector(".total")

let dark = document.querySelector(".dark")


dark.addEventListener("click", ()=>{
    document.body.classList.toggle("dark-mode");
})


input.addEventListener("input", ()=>{
  let countChr = input.value.length
  let remain = 200 - countChr
  total.textContent = remain
})


reset.addEventListener("click", ()=>{
  input.value = ""
})