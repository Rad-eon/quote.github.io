const quoteButton = document.querySelector(".button")
const closeButton = document.querySelector(".close")
const container = document.querySelector(".container")
const ranQuo = document.querySelector(".ranQuo")


function generateQuote(){
    var quoteList = [
    "Reach for the stars.",
    "Never give up.",
    "Sometimes good things fall apart so better things can fall together.",
    "If you really want to do something, you'll find a way. If you don't, you'll find an excuse.",
    "Never do something permanently foolish just because you are temporarily upset.",
    `“One thing I have learned is that I am not the owner of my talent, I am the manager of it.” - Madonna"`,
]
    return ranQ = quoteList[Math.floor(Math.random() * quoteList.length)]
}

quoteButton.addEventListener("click", function(){
    container.classList.add('show');
        ranQuo.textContent = generateQuote();
    
})
closeButton.addEventListener("click", function(){
    container.classList.remove('show');

    
})