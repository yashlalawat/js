let user ={
  name: "Yash",
  address: {
    personal: {
      city: "Yamuna Nagar",
      state: "Haryana",
      area: "Bank colony",
    },
    office: {
      city: "Hyderabad",
      area: {
        landmark: "Hi Tech",
      }
    }
  }
}
let magic = (obj, parent, finalObj) => {
  for(let key in obj){
    if(typeof obj[key] === "object"){
      magic(obj[key], parent + "_" + key, finalObj);
    }
    else {
      finalObj[parent + "_" + key] = obj[key];
    }
  }
}

let finalObj= {};
magic(user, "user", finalObj);

console.log(finalObj);


// Output
// {
//   user_name: 'Yash',
//   user_address_personal_city: 'Yamuna Nagar',
//   user_address_personal_state: 'Haryana',
//   user_address_personal_area: 'Bank colony',
//   user_address_office_city: 'Hyderabad',
//   user_address_office_area_landmark: 'Hi Tech'
// }