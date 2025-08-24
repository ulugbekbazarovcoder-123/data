const input = document.querySelector(".input")
const word = document.querySelector(".word")
const word2 = document.querySelector(".word2")
const form = document.querySelector(".form")
const secret = document.querySelector(".secret")

form.addEventListener("submit", function(sub){
    sub.preventDefault()

    if(input.value === "my_secret?touch@!"){
        secret.classList.remove("hide")
        secret.classList.add("shown2")
        word2.classList.add("shown")
        word2.classList.remove("hide")
        word.classList.remove("shown")
        word.classList.add("hide")
    } else {
        secret.classList.remove("shown2")
        secret.classList.add("hide")
        word.classList.remove("hide")
        word.classList.add("shown")
        word2.classList.remove("shown")
        word2.classList.add("hide")
    }

    input.value = ""  
})
