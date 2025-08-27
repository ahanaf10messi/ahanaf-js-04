// alert("hello")

let input = document.querySelector('.input')

let generate = document.querySelector('.button')

let qr = document.querySelector(`.img`)

generate.addEventListener("click", function (e) {

    e.preventDefault();

    let currentValue = input.value;

    qr.src = "https://quickchart.io/qr?text=" + currentValue;

});

let increment = document.querySelector(`.in`)

let decrement = document.querySelector(`.de`)

let result = document.querySelector(`.result`)


increment.addEventListener('click', function () {

   if(result.value >= 10){
    increment.style.cursor = "not-allowed"
   }else{
    result.value++;
    increment.style.cursor = "pointer"
   }
});

decrement.addEventListener('click', function(){
  
   if (result.value <=1 ){
    decrement.style.cursor = "not-allowed"
   }else{
    result.value--;
    decrement.style.cursor = "pointer"
   }

});


