db.inventory.find()
db.inventory.find({qty:90})

db.inventory.find( { tags: { $in: [ "red", "g" ] } } )


db.inventory.find( { status: { $in: [ "A", "D" ] } } )  //IN
db.inventory.find( { status: "A", qty: { $lt: 30 } } ) //AND 
db.inventory.find( { $or: [ { status: "A" }, { qty: { $lt: 30 } } ] } ) //OR