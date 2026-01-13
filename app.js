

console.log ("Hello, World!"); 

const myarray = ["Pizza", "Burger", "Pasta", "Shawarma"];
myarray.push("Fries");
myarray[5] = "Soda";







for (let i = 0; i < myarray.length; i++) {
    const h2 = document.createElement("h2");
    h2.innertext = myarray[i];
    document.body.append(h2);
    console.log(myarray[i]);
}