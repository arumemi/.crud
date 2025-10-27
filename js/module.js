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
export default productdb;
export{
   bulkcreate
}