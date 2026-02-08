const customers = [
  {
    name: "Ana Lopez",
    email: "ana@email.com",
    purchases: ["USB Cable", "Phone Case"]
  },
  {
    name: "Carlos Rivera",
    email: "carlos@email.com",
    purchases: ["Wireless Mouse"]
  },
  {
    name: "Sofia Martinez",
    email: "sofia@email.com",
    purchases: ["Notebook", "Pen"]
  }
];

// Add new customer
customers.push({
  name: "Luis Gomez",
  email: "luis@email.com",
  purchases: ["HDMI Adapter"]
});

// Remove first customer
customers.shift();

// Update email
customers[0].email = "carlos@newmail.com";

// Add purchase
customers[0].purchases.push("Keyboard");

// Display info
customers.forEach(customer => {
  console.log(`Name: ${customer.name}, Email: ${customer.email}, Purchases: ${customer.purchases.length}`);
});

