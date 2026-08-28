const pricing = {


shirts:[
[1,1,43],
[2,4,38],
[5,9,33],
[10,14,29],
[15,24,24],
[25,49,22],
[50,99,20],
[100,149,18],
[150,249,16],
[250,99999,14]
],


pullovers:[
[1,1,54],
[2,4,49],
[5,9,44],
[10,14,40],
[15,24,36],
[25,49,33],
[50,99,31],
[100,149,29],
[150,249,27],
[250,99999,25]
],


hoodies:[
[1,1,57],
[2,4,52],
[5,9,47],
[10,14,43],
[15,24,39],
[25,49,36],
[50,99,34],
[100,149,32],
[150,249,30],
[250,99999,28]
],


hats:[
[1,1,39],
[2,4,34],
[5,9,29],
[10,14,25],
[15,24,21],
[25,49,18],
[50,99,16],
[100,149,14],
[150,99999,12]
],


totes:[
[1,1,34],
[2,4,29],
[5,9,25],
[10,14,21],
[15,24,17],
[25,49,14],
[50,99,12],
[100,149,10],
[150,99999,8]
]


};



function getPrice(product,qty){

for(let tier of pricing[product]){

if(qty>=tier[0] && qty<=tier[1]){

return tier[2];

}

}

}



function calculate(){


let product =
document.getElementById("garment").value;


let qty =
Number(document.getElementById("quantity").value);



let garmentPrice =
getPrice(product,qty);



let total =
garmentPrice * qty;



if(document.getElementById("back").checked){

total += qty * (qty < 5 ? 10 : 8);

}



if(document.getElementById("tag").checked){

total += qty * 5;

}



document.getElementById("each").innerHTML =
"$" + (total / qty).toFixed(2);



document.getElementById("total").innerHTML =
"$" + total.toFixed(2);



document.getElementById("quote").value =
"$" + total.toFixed(2);



}



document.querySelectorAll("input,select")
.forEach(item=>{

item.addEventListener(
"change",
calculate
);

item.addEventListener(
"input",
calculate
);

});


calculate();
