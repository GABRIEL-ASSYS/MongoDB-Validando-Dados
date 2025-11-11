const db = connect("mongodb://localhost:27017/showbank");

db.clientes.insert({
    "nome": "Emanuelly Raquel Peixoto", 
    "cpf": "587.179.508-05", 
    "data_nascimento": "24/05/1966", 
    "genero": "Feminino", 
    "profissao": "Gerente de loja", 
    "endereco": "Rua São Bento Abade, número 833, Jardim Marilena, Guarulhos, SP, 07140-450", 
    "status_civil": "Viúvo(a)"
});

db.contas.insertOne({
    "Numero_Conta": "1786128-P",
    "Agência": "2885", 
    "Tipo": "Conta salário",
    "CPF": "587.179.508-05", 
    "Valor": 3.041
});