// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}


// Task 1: Variables
const studentName = "Rachel";
const city = "Toronto";
let visits = 0;
visits = visits + 1;
show(`Hello, ${studentName} from ${city}. Visits: ${visits}.`);


// Task 2: Function and if (ticketLabel)
//checks given age and returns child adult of senior 
function ticketLabel(age){
  if (age < 12 ) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  }
  return "Senior";
}

show (ticketLabel (8));
show (ticketLabel (30));
show (ticketLabel (70));

// Task 3: Array of places
// displays number of cities and the last one 
const places = ["Toronto", "Chengdu", "Athens", "Barcelona", "Tokyo"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(place);
}


// Task 4: Array of objects
// displays each products name and price 
const products = [
  {title: "Latte", category: "Drink", price: 4},
  {title: "Croissant", category: "Pastries", price: 5},
  {title: "Refresher", category: "Drink", price: 6 },
  {title: "French Toast", category: "Meals", price: 18},
];

for (const product of products) {
  show(`${product.title}: $${product.price}`);
}


// Task 5: Function with a loop (totalPrice)
// calculate and return the total price
function totalPrice(items){
  let total = 0;
  for (const item of items) {
    total = total + item.price;
  }
  return total;
}

show (`Total price: $${totalPrice(products)}`);
