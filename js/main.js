import productdb, { 
   bulkcreate,
   getData,
   creatEle
} from "./module.js";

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
const notfound = document.getElementById("notfound")

//insert values into the btn(buttons)

btncreate.onclick = (event) => {
   let flag = bulkcreate(db.products, {
      name: proname.value,
      seller: seller.value,
      price: price.value
   });
   //console.log(flag)
   proname.value = seller.value = price.value = "";
   // update next id safely
   getData(db.products, (data) => {
      userid.value = (data && data.id) ? data.id + 1 : 1;
   });
};

//create event for btn read button

btnread.onclick = table;

//update event on btn 

btnupdate.onclick = ()=>{
   const id = parseInt(userid.value || 0)
      if(id){
         db.products.update(id, {
            name: proname.value,
            seller: seller.value,
            price: price.value
         }).then((updated) => {
            let get = updated ? `data updated` : `couldn't update`;
            table(); // Refresh the table after update
         });
      }
}
//delete all records
   btndelete.onclick =() =>{
      db.delete();
      db = productdb("productdb",{
   products:`++id, name, seller,price`
      });
            db.open();
            table();
   }

   //window onload event

   window.onload = ()=>{
      textID(userid)
   }
         function textID(textboxid){
            getData(db.products,data=>{
               if(data && data.id){
                  textboxid.value = data.id + 1;
               }else{
                  textboxid.value = 1;
               }
            })
         }
function table(){
   const tbody = document.getElementById("tbody");
   tbody.innerHTML = ''; // Clear existing content
   getData(db.products, (data) => {
      if(data){
         creatEle("tr", tbody, tr =>{
            for (const value in data) {
               creatEle("td",tr,td=>{
                  td.textContent = data.price === data[value]?`R$${data[value]}`: data[value];
               });
            }
            creatEle("td",tr,td=>{
               creatEle("i",td, i =>{
                  i.className += "fa-solid fa-user-pen btnedit ";
                  i.setAttribute("data-id", data.id);
                  i.onclick = edithbtn;
               });
            });
            creatEle("td",tr,td=>{
               creatEle("i",td, i =>{
                  i.className += "fa-solid fa-trash btntrash ";
                    i.setAttribute("data-id", data.id);
                  i.onclick = deletebtn;
               });
            });
         });
      }else{
         notfound.textContent = "Nenhum registro encontrado no banco de dados !!!"
      }
   });
   function edithbtn(event){
      let id = parseInt (event.target.dataset.id);
      db.products.get(id).then(data=>{
         if(data){
            userid.value = data.id || 0;
            proname.value= data.name || "";
            seller.value = data.seller || "";
            price.value = data.price || "";
         }
      }).catch(err => console.error(err));
   }
}
   function deletebtn(event){
      let id = parseInt(event.target.dataset.id);
      db.products.delete(id);
      table();
   }
