import productdb, { 
   bulkcreate
}from"./module.js";

let db = productdb("productdb",{
   products:`++id, name, seller,price`
});

//input tags

const userid = document.getElementById("userid");
const proname = document.getElementById("proname");
const seller = document.getElementById("seller");
const price = document.getElementById("price");

//get buttons

const btncreate = document.getElementById("btn-create");
const btnread = document.getElementById("btn-read");
const btnupdate = document.getElementById("btn-update");
const btndelete = document.getElementById("btn-delete");


//insert values into the btn(buttons)

btncreate.onclick = (event) =>{
   let flag = bulkcreate(db.products,{
      name:  proname.value,
      seller: seller.value,
      price: price.value

     
   });
    console.log(flag)
    proname.value = "";
    seller.value = "";
    price.value = "";
}