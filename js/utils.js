// Helper functions: CRUD helpers, validation and DOM utilities

// Validate that all properties on obj are non-empty (trimmed)
export const isNotEmptyObject = obj => {
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      if (String(obj[key]).trim() === "") return false;
    }
  }
  return true;
};

// Bulk create records into the Dexie table (dbTable should be a Dexie.Table)
export const bulkcreate = (dbtable, data) => {
  const ok = isNotEmptyObject(data);
  if (ok) {
    dbtable.bulkAdd([data]);
    console.log("Dados adicionados com sucesso...");
  } else {
    console.log("OBJECT not added");
  }
  return ok;
};

// Convert a raw Dexie record to the simplified object used by the app
export const sortobj = record => ({
  id: record.id,
  name: record.name,
  seller: record.seller,
  price: record.price
});

// Get data from the dbtable. Keeps the callback style used by the app.
// fn will be called as fn(obj, index) for each record; if no records or on error, fn(null).
export const getData = (dbtable, fn) => {
  let index = 0;
  dbtable.count().then(count => {
    if (count) {
      dbtable.each(rec => {
        const obj = sortobj(rec);
        fn(obj, index++);
      });
    } else {
      fn(null);
    }
  }).catch(err => {
    console.error(err);
    fn(null);
  });
};

// Small helper to create elements and optionally append and run initializer
export const creatEle = (tagname, appendTo, fn) => {
  const element = document.createElement(tagname);
  if (appendTo) appendTo.appendChild(element);
  if (fn) fn(element);
  return element;
};

export default {
  isNotEmptyObject,
  bulkcreate,
  sortobj,
  getData,
  creatEle
};
