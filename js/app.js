import ProductDB from "./classes.js";
import { bulkcreate, getData, creatEle } from "./utils.js";

console.log('App module loaded — running in module context');

// Initialize DB
export const db = ProductDB.create("productdb", {
  products: `++id, name, seller,price`
});

// DOM references and UI logic moved from main
const userid = document.getElementById("userid");
const proname = document.getElementById("proname");
const seller = document.getElementById("seller");
const price = document.getElementById("price");

const btncreate = document.getElementById("btn-create");
const btnread = document.getElementById("btn-read");
const btnupdate = document.getElementById("btn-update");
const btndelete = document.getElementById("btn-delete");
const notfound = document.getElementById("notfound");

// CREATE
btncreate.onclick = (event) => {
  let flag = bulkcreate(db.products, {
    name: proname.value,
    seller: seller.value,
    price: price.value
  });
  proname.value = seller.value = price.value = "";
  // update next id safely
  getData(db.products, (data) => {
    userid.value = (data && data.id) ? data.id + 1 : 1;
  });
};

// READ
btnread.onclick = table;

// UPDATE
btnupdate.onclick = () => {
  const id = parseInt(userid.value || 0);
  if (id) {
    db.products.update(id, {
      name: proname.value,
      seller: seller.value,
      price: price.value
    }).then((updated) => {
      table();
    }).catch(err => console.error(err));
  }
};

// DELETE ALL
btndelete.onclick = () => {
  // Dexie way to delete a database is Dexie.delete(dbname) but db.delete() also works in recent versions.
  db.delete();
  // recreate the DB instance so the app can continue using it
  
  // Recreate using ProductDB.create
 
  location.reload();
};

// On window load set next id
window.onload = () => {
  textID(userid);
};

function textID(textboxid) {
  getData(db.products, data => {
    if (data && data.id) textboxid.value = data.id + 1; else textboxid.value = 1;
  });
}

function table() {
  const tbody = document.getElementById("tbody");
  tbody.innerHTML = '';
  notfound.textContent = '';
  getData(db.products, (data) => {
    if (data) {
      creatEle("tr", tbody, tr => {
        // id cell
        creatEle("th", tr, th => { th.scope = 'row'; th.textContent = data.id; });
        // name, seller, price cells
        creatEle("td", tr, td => { td.textContent = data.name; });
        creatEle("td", tr, td => { td.textContent = data.seller; });
        creatEle("td", tr, td => { td.textContent = `R$${data.price}`; });

        creatEle("td", tr, td => {
          creatEle("i", td, i => {
            i.className += "fa-solid fa-user-pen btnedit ";
            i.setAttribute("data-id", data.id);
            i.onclick = edithbtn;
          });
        });

        creatEle("td", tr, td => {
          creatEle("i", td, i => {
            i.className += "fa-solid fa-trash btntrash ";
            i.setAttribute("data-id", data.id);
            i.onclick = deletebtn;
          });
        });
      });
    } else {
      notfound.textContent = "Nenhum registro encontrado no banco de dados !!!";
    }
  });

  function edithbtn(event) {
    let id = parseInt(event.target.dataset.id);
    db.products.get(id).then(data => {
      if (data) {
        userid.value = data.id || 0;
        proname.value = data.name || "";
        seller.value = data.seller || "";
        price.value = data.price || "";
      }
    }).catch(err => console.error(err));
  }
}

function deletebtn(event) {
  let id = parseInt(event.target.dataset.id);
  db.products.delete(id).then(() => table()).catch(err => console.error(err));
}

// Export for testing/debugging if needed
export { table };
