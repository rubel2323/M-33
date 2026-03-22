const logo = {
  owner: "rubek",
  details: { name: "lenvo", ram: "8gb", price: 77000 },

  product: ["lenovo", "HP", "MacBook", "Dell"],
  location: "Dhaka",
};

const jsonString = JSON.stringify(logo);
console.log(jsonString);

const jsonParse = JSON.parse(jsonString);
console.log(jsonParse);
