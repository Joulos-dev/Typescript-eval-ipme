import {Fruit} from "./class/Fruit";

let input: HTMLInputElement| null = document.querySelector('#fruitSelect');
let btnAdd: HTMLButtonElement | null = document.querySelector('#addBtn');
let container: HTMLDivElement | null = document.querySelector("#fruitList");
let counter: HTMLDivElement | null = document.querySelector("#counter");
let counterValue: number = 0;

btnAdd?.addEventListener("click", () => {

    if(input !== null){

        let value :string = input.value;

        // Salut Jules , j'y arrive pas :)
        // if( fruit.name === "Pomme" && value === "Pomme" ){
        //     console.log("eureka")
        //     return
        // } else

            let fruit : Fruit = new Fruit(value);
            fruit.describe();
            console.log(fruit);
            console.log(value);

            let liElement: HTMLLIElement = document.createElement('li');
            liElement.innerHTML = value;

            if (container !== null){
                container.appendChild(liElement);
                counterValue += 1 ;
            }
        }

        if (counter !== null) {
            counter.innerHTML = "Total : " + counterValue + " fruit(s)";
        }

})
