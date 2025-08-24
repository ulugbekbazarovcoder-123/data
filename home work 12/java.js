const part1 = document.querySelector('.part1')
const part2 = document.querySelector('.part2')
const part3 = document.querySelector('.part3')
const part4 = document.querySelector('.part4')
const part5 = document.querySelector('.part5')
const btn1 = document.querySelector('.btn1')
const btn2 = document.querySelector('.btn2')
const btn3 = document.querySelector('.btn3')
const btn4 = document.querySelector('.btn4')
const btn5 = document.querySelector('.btn5')

part1.addEventListener('click' ,function(){
    if(part1.classList.contains('show')){
        btn1.classList.remove('button')
        part1.classList.remove('show')
    }else{
        btn1.classList.add('button')
    part1.classList.add('show')
}
})
part2.addEventListener('click' ,function(){
    if(part2.classList.contains('show')){
        part2.classList.remove('show')
        btn2.classList.remove('button')
    }else{
        part2.classList.add('show')
        btn2.classList.add('button')
    }
 })
 part3.addEventListener('click' ,function(){
     if(part3.classList.contains('show')){
         part3.classList.remove('show')
         btn3.classList.remove('button')
}else{
    part3.classList.add('show')
    btn3.classList.add('button')
}
 })
 part4.addEventListener('click' ,function(){
     if(part4.classList.contains('show')){
         part4.classList.remove('show')
         btn4.classList.remove('button')
    }else{
        part4.classList.add('show')
        btn4.classList.add('button')
        
    }
 })
 part5.addEventListener('click' ,function(){
     if(part5.classList.contains('show')){
         part5.classList.remove('show')
         btn5.classList.remove('button')
    }else{
        btn5.classList.add('button')
        part5.classList.add('show')

    }
 })