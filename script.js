const btns = document.querySelectorAll('.btn');
const counter = document.querySelector('.counter');
const text = document.querySelector('.counter__text')
const number = document.querySelector('.number')




let count = 0;
let countPlus = 0;

btns.forEach(btn => btn.addEventListener('click', handleCounter))

function handleCounter(event) {

    let target = event.currentTarget;

    if(target.classList[1] === 'minus') {
        count--
    } else {
        count++
    }
    counter.textContent = count

    countPlus++
    number.textContent = countPlus
}


