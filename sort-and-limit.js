// building the inventory collection
db.inventory.insertMany([
   { item: "journal", qty: 25, tags: ["blank", "red"], size: { h: 14, w: 21, uom: "cm" } },
   { item: "mat", qty: 85, tags: ["gray"], size: { h: 27.9, w: 35.5, uom: "cm" } },
   { item: "mousepad", qty: 25, tags: ["gel", "blue"], size: { h: 19, w: 22.85, uom: "cm" } }
])

db.inventory.find().limit(1) //will return the first document
db.inventory.find().sort({ qty: -1 }).limit(5) //will return the top 5 documents sorted by qty in descending order
db.inventory.find().sort({ qty: 1 }).skip(2).limit(3) //will skip the first 2 documents and return the next 3 sorted by qty in ascending order
