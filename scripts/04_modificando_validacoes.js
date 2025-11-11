const db = connect("mongodb://localhost:27017/showbank");

// Informações das Collections
db.getCollectionInfos({name:"clientes"});

db.getCollectionInfos({name:"contas"});

// Alterando as Validações em clientes
db.runCommand({collMod: "clientes",
    validator:{
        $jsonSchema: {
            bsonType: "object",
            required:["nome", "cpf", "status_civil", "data_nascimento", "endereco"],
            properties:{
                nome:{
                    bsonType: "string",
                    maxLength: 150,
                    description: "o tipo de dado do nome do cliente deve ser uma String."
                },
                cpf:{
                    bsonType: "string",
                    maxLength: 14,
                    minLength: 14,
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

// Alterando Validações em contas
db.runCommand({collMod: "contas",
    validator:{
        $jsonSchema:{
            bsonType: "object",
            required:["Numero_Conta", "Tipo", "CPF", "Valor"],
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