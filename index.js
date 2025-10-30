const cart = {
    name: "Soap",
    price: 45, 
    quantity: 25 ,
  
};

  function shop(){
   let discount=0
   let afterPay=0
  let total=cart.price*cart.quantity
  
  if(total>500){
    discount=total*10/100
    afterPay=total-discount
  }else{
    afterPay=total-discount
  }
  console.log(`amount : ${total}`);
  console.log(`discount : ${discount}`);
  console.log(`total amount : ${afterPay}`);
  
  
}
shop(cart)
