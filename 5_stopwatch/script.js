let displaymilliseconds = document.querySelector(".milliseconds")
let displayseconds =  document.querySelector(".seconds")
let displayminutes =  document.querySelector(".minutes")

let start = document.querySelector(".start-btn")
let pause = document.querySelector(".pause-btn")
let lap = document.querySelector(".lap-btn")
let reset = document.querySelector(".reset-btn")


let minutes = 0
let seconds = 0
let milliseconds = 0
let intervalId = null



//start
start.addEventListener("click", ()=>{
  intervalId = setInterval(()=>{
    updateCount()
  })
})



//pause
pause.addEventListener("click", ()=>{
  clearInterval(intervalId)
})


//rest
reset.addEventListener("click", ()=>{
  clearInterval(intervalId)
  intervalId = null

  minutes = 0
  seconds = 0
  milliseconds = 0

  displaymilliseconds.textContent = "00"
  displayminutes.textContent = "00"
  displayseconds.textContent = "00"
})







function updateCount() {
  if(milliseconds < 99){
    milliseconds++
  }else {
    milliseconds = 0
    seconds++
  }

  if(seconds=== 60){
    seconds = 0
    minutes++
  }

  displayminutes.textContent = String(minutes).padStart(2, "0")
  displayseconds.textContent = String(seconds).padStart(2, "0")
  displaymilliseconds.textContent = String(milliseconds).padStart(2, "0")
}

