let user = {
    hobby: "cycling",
    premium: true,
}

user.mood = "happy"
user.hobby = "skydiving"
user.premium = false

for (element of Object.keys(user)) {
    console.log(`${element}: ${user[element]}`);
}

//

function countProps(obj) {
    let counter = 0
    for (element of Object.values(obj)) {
        counter ++
    }

    return counter
}

console.log(countProps(user));

//

function countTotalSalary(employees) {
    let money = 0
    for(element of Object.values(employees)) {
        money += element
    }

    return console.log(money);
    

}

let salary = {
    Michalina: 500,
    Julka: 300,
    Adam: 450,
    Olga: 300,
}

countTotalSalary(salary)


//

function getAllPropValues(arr, prop) {
    for (let index = 0; index < arr.length; index++) {
        console.log(
            arr[index][prop]
        );
        

    }

}

let movies = [
{movie: "flow", rating: 9},
{movie: "How to train your dragon", rating: 10},
{movie: "Ne Zha", rating: 8.7},
]

getAllPropValues(movies, "movie")





//

function calculateTotalPrice(allProdcuts, productName) {
    let needToPay = 0
    for (let element of allProdcuts) {

        if (element.name == productName) {
            needToPay = element.price * element.quantity
            break
        }

    }
    return needToPay

}

let Products = [
    {name: "apples", price: 50, quantity: 5},
    {name: "oranges", price: 100, quantity: 30},
    {name: "watremelons", price: 1000, quantity: 6},
]

console.log(calculateTotalPrice(Products, "watremelons"));
 

