const produtdb = (dbname, table) =>{



const db = new Dexie(dbname)
db.version(1).stores(table);
db.open();

/*
const productdb = () => {
   //create database
   const db = new Dexie('myDb');
   db.version(1).stores({
   friends:`name, age`
*/
return db;
}
//insert functions
const bulkcreate =(dbtable,data)=>{ 
   let flag = empty(data);
   if(flag){
      
      dbtable.bulkAdd([data]);
      console.log("data addes successfully...")
   }else{
      console.log("OBJECT not added")
   }
   return flag;
   
}

//chect textbox validation

const empty = Object =>{
   let flag = false;
   
   for(const value in Object){ 
      if(Object[value] != "" && Object.hasOwnProperty(value)){
         flag = true;
      }else{
         flag = false
      }
      }
      return flag;
}
export default produtdb;
export{
   bulkcreate
}