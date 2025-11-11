// Crie primeiramente o banco: use showbank

// Conectando ao banco "showbank"
const db = connect("mongodb://localhost:27017/showbank");

db.createCollection("clientes", {
    validator:{
        $jsonSchema: {
            bsonType: "object",
            required:["nome", "cpf", "status_civil", "data_nascimento", "endereco"],
            properties:{
                nome:{
                    bsonType: "string",
                    description: "o tipo de dado do nome do cliente deve ser uma String."
                },
                cpf:{
                    bsonType: "string",
                    description: "o tipo de dado do cpf deve ser uma String."
                },
                status_civil:{
                    bsonType: "string",
                    enum:["Solteiro(a)", "Casado(a)", "Separado(a)", "Divorciado(a)", "Viúvo(a)"],
                    description: "o tipo de dado do status_civil deve ser uma String."
                },
                data_nascimento:{
                    bsonType: "string",
                    description: "o tipo de dado da data de nascimento deve ser uma String."
                },
                endereco:{
                    bsonType: "string",
                    description: "o tipo de dado do endereco deve ser uma String."
                }
            }
        }
    }
});

