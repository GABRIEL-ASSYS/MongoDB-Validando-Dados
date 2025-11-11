const db = connect("mongodb://localhost:27017/showbank");

db.clientes.insertOne({
    "nome": "Filipe Leonardo Corte Real",
    "cpf": "280.448.684-29", 
    "genero": "Masculino",
    "profissao": "Surpevisor de vendas comercial",
    "data_nascimento": null,
    "endereco": "Avenida Aeroclube, número 156, Tambor, Campina Grande, PB, 58414-710",
    "status_civil": "Casado(a)"
});

db.clientes.find();