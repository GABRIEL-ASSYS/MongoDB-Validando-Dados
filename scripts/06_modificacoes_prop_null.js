const db = connect("mongodb://localhost:27017/showbank");

db.runCommand({collMod: "clientes",
    validator:{
        $jsonSchema: {
            bsonType: "object",
            "additionalProperties": false,
            required:["_id", "nome", "cpf", "status_civil", "data_nascimento", "endereco", "genero", "profissao"],
            properties:{
                _id:{
                    bsonType: "objectId",
                    description: "o tipo de dado de _id deve ser um objectId."
                },
                nome:{
                    bsonType: "string",
                    maxLength: 150,
                    description: "o tipo de dado de nome do cliente deve ser uma String."
                },
                cpf:{
                    bsonType: "string",
                    maxLength: 14,
                    minLength: 14,
                    description: "o tipo de dado de cpf deve ser uma String."
                },
                status_civil:{
                    bsonType: "string",
                    enum:["Solteiro(a)", "Casado(a)", "Separado(a)", "Divorciado(a)", "Viúvo(a)"],
                    description: "o tipo de dado do status_civil deve ser uma String."
                },
                data_nascimento:{
                    bsonType: ["string", "null"],
                    description: "o tipo de dado da data de nascimento deve ser uma String."
                },
                endereco:{
                    bsonType: "string",
                    description: "o tipo de dado de endereco deve ser uma String."
                },
                genero:{
                    bsonType: "string",
                    description: "o tipo de dado de genero deve ser uma String."
                },
                profissao:{
                    bsonType: "string",
                    description: "o tipo de dado de profissao deve ser uma String."
                }
            }
        }
    }
});

db.runCommand({collMod: "contas",
    validator:{
        $jsonSchema:{
            bsonType: "object",
            "additionalProperties": false,
            required:["_id", "Numero_Conta", "Tipo", "CPF", "Valor"],
            properties:{
                _id:{
                    bsonType: "objectId",
                    description: "o tipo de dado de _id deve ser um objectId."
                },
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
                    maxLength: 14,
                    minLength: 14,
                    description: "o tipo de dado de cpf deve ser uma String"
                },
                Valor:{
                    bsonType: "double",
                    description: "o tipo de dado de valor deve ser um Double"
                }
            }
        }
    }
});