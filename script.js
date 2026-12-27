let rainy = "rain";
let season;
if (rainy === "day") {
    console.log(summar);

}
else if (rainy === "night") {
    console.log(winter);

}
else {
    console.log(rainy);
}

//Practice Questions
let str = "NASTCollege";
for (let val of str) {
    console.log(val);
}

let color = "Purple";
for (let i of color) {
    console.log(i);
}


/*For a given array with prices of 5 items -> [250, 645, 300, 900, 50]
All items have an offer of 10% OFF on them. Change the array to store the final price after applying the offer.*/


let items = [250, 645, 300, 900, 50];
let i = 0;
for (let val of items) {
    offer = val / 10;
    items[i] = items[i] - offer;
    console.log(`value after offer =${items[i]}`);
}

let item = [300, 775, 295, 380, 890];
for (let i = 0; i < item.length; i++) {
    let offer = item[i] / 10;
    item[i] -= offer;
}
console.log(item);