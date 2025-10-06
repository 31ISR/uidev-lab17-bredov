// эээ ну крч все переменные
const secondsCircle = document.getElementById('seconds-circle'),
    minutesCircle = document.getElementById('minutes-circle'),
    hoursCircle = document.getElementById('hours-circle'),
    circumference = 2 * Math.PI * 52,
    startBtn = document.getElementById('startBtn'),
    stopBtn = document.getElementById('stopBtn'),
    lapBtn = document.getElementById('lapBtn'),
    resetBtn = document.getElementById('resetBtn'),
    lapList = document.getElementById('lapList'),
    lapsContainer = document.getElementById('lapsContainer'),
    seconds = document.getElementById('seconds'),
    minutes = document.getElementById('minutes'),
    hours = document.getElementById('hours'),
    timeValue = document.querySelectorAll('.time-value'),
    circleContent = document.querySelector('.circle-content')

let startTime = 0,
    elapsedTime = 0,
    lapCount = 0,
    isRunning = false,
    timerInterval = null

//knopochka start
function startCircle() {
    isRunning || (startTime = Date.now() - elapsedTime,
        timerInterval = setInterval(updateClock, 1000),
        isRunning = true,
        startBtn.disabled = false,
        stopBtn.disabled = true,
        lapBtn.disabled = true,
        resetBtn.disabled = false
    )
}
//knopochka stop
function stopCircle() {
    if (isRunning) {
        clearInterval(timerInterval)
        isRunning = false
        startBtn.disabled = false
        stopBtn.disabled = true
        lapBtn.disabled = true
        resetBtn.disabled = false
    }
}
//knopochka lap
function LapCircle() {
    isRunning = true
    startBtn.disabled = true
    stopBtn.disabled = false
    lapBtn.disabled = false
    resetBtn.disabled = false
    updateLapsContainer()
}
//knopochka reset(вот тут я вообще че-то смешное написал)
function ResetCircle() {
    clearInterval(timerInterval)
    isRunning = false
    elapsedTime = 0
    lapCount = 0
    updateClock()
    startBtn.disabled = false
    stopBtn.disabled = true
    lapBtn.disabled = true
    lapList.innerHTML = ""
    lapsContainer.style.display = "none"

}
//превращение секунд в минуты часы и секунды 
function updateClock() {
    isRunning && (elapsedTime = Date.now() - startTime)
    const count = Math.floor(elapsedTime / 1000)
    const hours = Math.floor(count / 3600)
    const minutes = Math.floor((count % 3600) / 60)
    const seconds = count % 60

    const formattedHours = hours.toString().padStart(2, '0')
    const formattedMinutes = minutes.toString().padStart(2, '0')
    const formattedSeconds = seconds.toString().padStart(2, '0')

    updateCircleProgress(hoursCircle, hours, 24),
    updateCircleProgress(minutesCircle, minutes, 60),
    updateCircleProgress(secondsCircle, seconds, 60)
    
    timeValue[0].textContent = formattedHours
    timeValue[1].textContent = formattedMinutes
    timeValue[2].textContent = formattedSeconds
    }
//изменение прогресса круга
function updateCircleProgress(circle, value, max) {
    const progress = (value / max) * circumference
    circle.style.strokeDasharray = `${progress} ${circumference}`
}
//форматирование миллисекунд в читабельный строковый формат времени
function formatTime(milis) {
    const totalSeconds = Math.floor(milis / 1000)
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60
    const ms = Math.floor((milis % 1000) / 10)
    return `${hours.toString()
        .padStart(2, '0')}:${minutes.toString()
            .padStart(2, '0')}:${seconds.toString()
                .padStart(2, '0')}.${ms.toString()
                    .padStart(2, '0')}`
}
//создание записи круга
function updateLapsContainer() {
    if (isRunning) {
        lapCount++
        const lapTime = Date.now() - startTime
        const currentTime = formatTime(lapTime)
        const lapItem = document.createElement("div")
        lapItem.className = "lap-item"
        lapItem.innerHTML = `
                    <span class="lap-number">Lap ${lapCount}</span>
                    <span class="lap-time">${currentTime}</span>
                `
        lapList.insertBefore(lapItem, lapList.firstChild)
        lapsContainer.style.display = "block"
    }
}
//слушатели для кнопок
startBtn.addEventListener('click', startCircle),
startBtn.addEventListener('click', toggleStopLapBtnsDisabled),
stopBtn.addEventListener('click', stopCircle),
lapBtn.addEventListener('click', LapCircle),
resetBtn.addEventListener('click', ResetCircle)
//включение кнопок стоп и лап
function toggleStopLapBtnsDisabled() {
    stopBtn.disabled = false
    lapBtn.disabled = false
    startBtn.disabled = true
}
// инициализирует прогресс кругов при загрузке страницы
function initCircle() {
    [secondsCircle, minutesCircle, hoursCircle].forEach(circle => {
        circle.style.strokeDasharray = `0 ${circumference}`
    })
}
document.addEventListener('DOMContentLoaded', function () {
    initCircle()
    ResetCircle()
})
//vsё