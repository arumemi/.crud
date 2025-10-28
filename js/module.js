const productdb = (dbname, table) =>{

   const db = new Dexie(dbname);
   db.version(1).stores(table);
   db.open();

   return db;
}
//insert functions
const bulkcreate =(dbtable,data)=>{ 
   let flag = empty(data);
   if(flag){
      dbtable.bulkAdd([data]);
      console.log("Dados adicionados com sucesso...")
   }else{
      console.log("OBJECT not added")
   }
   return flag;
}

// check textbox validation: return true only if ALL fields are non-empty
const empty = obj =>{
   for(const key in obj){ 
      if(Object.prototype.hasOwnProperty.call(obj, key)){
         if(String(obj[key]).trim() === ""){
            return false;
         }
      }
   }
   return true;
}

//get data from the data base

const getData = (dbtable, fn) =>{
   let index = 0;
   
   // use promises to get count and iterate records
   dbtable.count().then(count =>{
      if(count){
         dbtable.each(table => {
            const obj = sortobj(table);
            fn(obj, index++);
         });
      }else{
         fn(null);
      }
   }).catch(err => {
      console.error(err);
      fn(null);
   });
}
//sort objects

const sortobj = record =>{
   return {
      id: record.id,
      name: record.name,
      seller: record.seller,
      price: record.price
   };
}
//creating a dynamic element

const creatEle =(tagname, appendTo, fn)=>{
   const element = document.createElement(tagname);
   if(appendTo)appendTo.appendChild(element);
      if(fn)fn(element);

}


export default productdb;
export {
   bulkcreate,
   getData,
   creatEle
}