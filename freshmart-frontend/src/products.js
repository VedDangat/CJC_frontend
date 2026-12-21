const u = (id) => `https://images.unsplash.com/photo-${id}?w=700`;
// id, name, category, price, mrp, unit, rating, emoji, photo (optional: add your own URL)
export const products = [
  [1,"Kashmiri Apples","Fruits",180,220,"1 kg",4.8,"🍎",u("1560806887-1e4cd0b6cbd6")],
  [2,"Avocados","Fruits",139,169,"2 pcs",4.7,"🥑",u("1523049673857-eb18f1d7b578")],
  [3,"Fresh Broccoli","Vegetables",79,99,"500 g",4.6,"🥦",u("1459411552884-841db9b3cc2a")],
  [4,"Farm Fresh Milk","Dairy",68,75,"1 litre",4.9,"🥛",u("1563636619-e9143da7973b")],
  [5,"Strawberries","Fruits",120,149,"250 g",4.8,"🍓",u("1464965911861-746a04b4bca6")],
  [6,"Crunchy Carrots","Vegetables",49,60,"1 kg",4.5,"🥕",u("1445282768818-728615cc910a")],
  [7,"Brown Eggs","Dairy",95,110,"6 pcs",4.7,"🥚",u("1506976785307-8732e854ad03")],
  [8,"Orange Juice","Beverages",110,135,"1 litre",4.6,"🍊",u("1600271886742-f049cd451bba")],
  [9,"Fresh Bananas","Fruits",55,65,"6 pcs",4.7,"🍌",u("1571771894821-ce9b6c11b08e")],
  [10,"Wholegrain Bread","Bakery",60,70,"400 g",4.5,"🍞",u("1509440159596-0249088772ff")],
  [11,"Alphonso Mangoes","Fruits",449,520,"6 pcs",4.9,"🥭"],
  [12,"Nashik Grapes","Fruits",90,115,"500 g",4.8,"🍇"],
  [13,"Pomegranate","Fruits",160,190,"1 kg",4.6,"🔴"],
  [14,"Red Onions","Vegetables",40,55,"1 kg",4.4,"🧅"],
  [15,"Tomatoes","Vegetables",35,48,"1 kg",4.5,"🍅"],
  [16,"Potatoes","Vegetables",38,45,"1 kg",4.4,"🥔"],
  [17,"Spinach","Vegetables",25,32,"250 g",4.6,"🥬"],
  [18,"Fresh Paneer","Dairy",95,110,"200 g",4.8,"🧀"],
  [19,"Salted Butter","Dairy",60,65,"100 g",4.7,"🧈"],
  [20,"Butter Croissants","Bakery",149,180,"4 pcs",4.7,"🥐"],
  [21,"Choco Cookies","Bakery",85,100,"200 g",4.5,"🍪"],
  [22,"Tender Coconut","Beverages",60,70,"1 pc",4.8,"🥥"],
  [23,"Filter Coffee","Beverages",210,250,"250 g",4.7,"☕"],
  [24,"Green Tea","Beverages",175,220,"25 bags",4.5,"🍵"],
].map(([id,name,category,price,mrp,unit,rating,emoji,image]) => ({id,name,category,price,mrp,unit,rating,emoji,image}));

export const categories = { All:["🧺","#2f8f4e"], Fruits:["🍓","#e0475b"], Vegetables:["🥦","#3f9142"], Dairy:["🥛","#3178c6"], Bakery:["🥐","#c27a1e"], Beverages:["🍊","#e8650f"] };
