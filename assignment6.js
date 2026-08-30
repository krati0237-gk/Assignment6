// Section 1 – map() and Immutability 


// 1. Convert Product Names to Uppercase 
// let productNames = ["laptop", "mobile", "headphones"];
// console.log(productNames);

// let upperProducts = productNames.map((value) => {
//     return value.toUpperCase();
// });

// console.log(upperProducts);


// 2. Add a Currency Symbol to Prices 

//  const productPrices = [100, 250, 500] 

//  const newPrices = productPrices.map((value) => {
//     return  "₹" + value;
//  })
//  console.log(newPrices);


//3. Extract User Names 

// const user = [ 
// { name: "Rahul", email: "rahul@example.com" }, 
// { name: "Priya", email: "priya@example.com" } 
// ] 

// const names = user.map((value) => {
//     return value.name;
// })
// console.log(names);


//4. Create Updated Product Price

// const productPrices =  [100, 200, 300] ;
// const updatePrices = productPrices.map((value) => {
//     return value + (value * 10 / 100)
// })
// console.log(updatePrices);



//5. Update Object Data Immutably 

// const userdetails =  [ 
// { name: "Rahul", role: "student" }, 
// { name: "Priya", role: "student" } 
// ] 

// const updatedDetails = userdetails.map((user) => {
//     return{...user , role: "developer" }
// })
// console.log(updatedDetails);


// 6. Add a New Property Using map() 

// const product = [ 
// { name: "Laptop", price: 50000 }, 
// { name: "Mouse", price: 500 } 
// ] 
// const newProduct = product.map((value) => {
//     return { ...value , inStock : "true" }
// })
// console.log(newProduct);


//---------------------------------------------------------------------------

//Section 2 – map() vs forEach() 


//7. Display Technologies Using forEach() 

// const frontendTechnologies  = ["HTML", "CSS", "JavaScript"];
//  frontendTechnologies.forEach(function(value){
//     console.log(value);
//  })



// 8. Create a New Array Using map() 

// const frontendTechnologies  = ["HTML", "CSS", "JavaScript"];

// let upperTechnologies = frontendTechnologies.map((value) => {
//     return value.toUpperCase();
// });

// console.log(upperTechnologies);


//9. Format User Names Using map() 

// const names = ["Rahul", "Priya", "Aman"];

// const addText = names.map((value) => {
//     return "User:" + value ;
// })
// console.log(addText);


//----------------------------------------------------------------

//Section 3 – filter() 

//10. Filter Available Products 

// const product = [ 
// { name: "Laptop", inStock: true }, 
// { name: "Mouse", inStock: false } 
// ] 

// const inStockProduct = product.filter((value) =>{
//     return value.inStock == true;
// })
// console.log(inStockProduct);


//11. Filter Users by Role 

// const user = [ 
// { name: "Rahul", role: "developer" }, 
// { name: "Priya", role: "student" } 
// ] 

// const userDev = user.filter((value) =>{
//     return value.role == "developer";
// })
// console.log(userDev)



//12. Filter Expensive Products 

// const product =  [ 
// { name: "Mouse", price: 500 }, 
// { name: "Keyboard", price: 1500 } 
// ] 
// const expensiveProduct = product.filter((value) =>{
//     return value.price > 1000 ;
// })
// console.log(expensiveProduct)


//13. Filter Active Users 

// const users = [ 
// { name: "Rahul", isActive: true }, 
// { name: "Priya", isActive: false } 
// ] 

// const activeUsers = users.filter((value) =>{
//     return value.isActive == true ;
// })
// console.log(activeUsers)



//14. Filter Gmail Addresses 

// const emailAddress = ["rahul@gmail.com", "priya@yahoo.com", "aman@gmail.com"];

// const validEmails = emailAddress.filter((value) =>{
//     return value.includes("@gmail.com") ;
// })
// console.log(validEmails)



//-------------------------------------------------------------------
//Section 4 – reduce() and Accumulator Pattern 

//15. Calculate the Total Cart Price 

// const productPrices = [500, 1200, 300];

// const totalPrice = productPrices.reduce((totalPrice , price) => {
//     return totalPrice + price;
// })

// console.log(totalPrice);


//16. Count Total Products 

// const productNames = ["Laptop", "Mouse", "Keyboard"] ;
// const total = productNames.reduce((acc, value) => {
//     return acc + 1;
// }, 0);

// console.log(total);



//17. Calculate the Total Quantity 

// const cartItem = [ 
// { name: "Laptop", quantity: 1 }, 
// { name: "Mouse", quantity: 2 } 
// ] 
// const quantity = cartItem.reduce((acc, value) => {
//     return acc + value.quantity;
// }, 0);

// console.log(quantity);


//18. Calculate Total Order Amount 

// const amount = [ 
// { amount: 500 }, 
// { amount: 1000 }, 
// { amount: 750 } 
// ] 
// const totalAmount = amount.reduce((acc, value) => {
//     return acc + value.amount;
// }, 0);

// console.log(totalAmount);


//19. Create a Comma-Separated String 

const technologies = ["HTML", "CSS", "JavaScript"];

const result = technologies.reduce((acc, value) => {
    return acc === "" ? value : acc + ", " + value;
}, "");

console.log(result);


//20. Calculate Final Cart Total 

const cartItem =  [ 
{ name: "Mouse", price: 500, quantity: 2 }, 
{ name: "Keyboard", price: 1000, quantity: 1 } 
] 

const totalCart = cartItem.reduce((acc, value) => {
     return (value.price * value.quantity) + acc; 
    }, 0);

    console.log(totalCart);
