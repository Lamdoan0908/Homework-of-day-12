let products = [
    {id:1,name:"Laptop",price:1500},
    {id:2,name:"Phone",price:800},
    {id:3,name:"Tablet",price:600},

];
function getProductById(id){
    return products.find(products=>products.id===id)
}
console.log(getProductById(2));

function getTotalPrice(){
    return products.reduce((plus,products)=>plus+products.price,0);
}
console.log(getTotalPrice());

products.push({id:4,name:"Headphone", price:200});
let filterProducts = products.filter(p => p.price > 700);

let print = document.getElementById("print");
filterProducts.forEach(p => {
  print.innerHTML += `<p>${p.name} - ${p.price}$</p>`;
});