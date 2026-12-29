let displayHours = document.querySelector(".time")

let displaySeconds = document.querySelector(".seconds")

let displayMinutes = document.querySelector(".time-minutes ")

let displayDate = document.querySelector(".date")

let displayAmPm = document.querySelector(".ampm")


//simple function
function updateClock() {
  const now = new Date()

  const originalHours = now.getHours()
  
  //for 12 hours format
  const hours = originalHours % 12 || 12
  const ampm = originalHours >= 12 ? "PM" : "AM"
  //-----------


  const getMinutes = now.getMinutes()
  const getSeconds = now.getSeconds()
  const getDate = now.getDate()

  
displayHours.textContent = String(hours).padStart(2, "0")
displayMinutes.textContent = String(getMinutes).padStart(2, "0")
displaySeconds.textContent = String(getSeconds).padStart(2, "0")
}



//intervacal
setInterval(() => {
  updateClock()
}, 1000);




//date
displayDate.textContent = new Date().toDateString();

