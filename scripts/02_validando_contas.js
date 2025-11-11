const db = connect("mongodb://localhost:27017/showbank");

db.createCollection("contas", {
    validator:{
        $jsonSchema:{
            bsonType: "object",
            required:["Numero_Conta", "Tipo", "CPF"],
            properties:{
                Numero_Conta:{
                    bsonType: "string",
                    description: "o tipo de dado de numero conta deve ser uma String"
                }, 
                Tipo:{
                    bsonType: "string",
                    enum:["Conta corrente", "Conta poupança", "Conta salário"],
                    description: "o tipo de dado do campo tipo deve ser uma String"
                },
                CPF:{
                    bsonType: "string",
                    description: "o tipo de dado de cpf deve ser uma String"
                }
            }
        }
    }
})