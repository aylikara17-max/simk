const animl="Dog" //string
const age=5; //number 
const isHomeAnimal=false; //boolean (true, false)

const summa= age+age

console.log(summa);
console.log(isHomeAnimal);

//if else, switch case 
// 10<5=false
//5=5-true
// 5=4false
if(age ===5){
        console.log("This is puppy");
} else {
        console.log ("This is dog");
}

if (isHomeAnimal){
        console.log ("Sorry, we do nit have this option");
              
} else{
        console.log("This is wild dog");

}


// const pogoda = prompt("введите погоду")

// if(pogoda>30){
//     console.log("hot");
    
// } else if(pogoda > 15){
//     console.log("normal");
    
// }else{
//     console.log("cold");
    
// }


const ball=parseInt(prompt("Введите балл от 1 до 5"))

if(ball==5){
    console.log("Отлично");
} else if(ball==4){
    console.log("Хорошо");
} else if(ball==3){
    console.log("Средне");
} else if(ball==2){
    console.log("Плохо");
} else if(ball==1){
    console.log("Ужвсно");
} else{
    console.log("Такого балла нетб введи от 1 до 5");
}








