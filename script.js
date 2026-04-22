const soat = document.querySelector(".soat")
const sec = document.querySelector(".secund")
const min = document.querySelector(".minute")
const hour = document.querySelector(".hour")


setInterval(() => {
    let data = new Date()
    let hour = data.getHours()
    let minute = data.getMinutes()
    let secund = data.getSeconds()
    soat.textContent = hour
    min.textContent = minute < 10 ? "0" + minute : minute
    sec.textContent = secund < 10 ? "0" + secund : secund 
}, 1000)