const db = connect("mongodb://localhost:27017/showbank");

// Consultando as infos da Collection para ver o level
db.getCollectionInfos( { name: "contas" } );