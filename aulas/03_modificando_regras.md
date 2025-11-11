# Aula 03 - Modificando as Regras

## 🎯 Objetivo:
Alterar as validações para que se encaixem e funcionem melhor.

## ℹ️ Retirando Informações das Collections:
Utilizar o `getCollectionInfo` para analizar as informações das Collections e também pode utilizar o `listCollections` (que te permite retirar informações de várias collections ao mesmo tempo).

## 🔨 Alterando Validações:
Collection clientes:
* Utilizar o `maxLength` em nome para limitar o máximo de caracteres permitidos.
* Em cpf utilizar `maxLength` e `minLength` para limitar a faixa de limite dos caracteres.

Collection contas:
* Em cpf utilizar `maxLength` e `minLength` para limitar a faixa de limite dos caracteres.
* Adicionar o novo campo de 'valor' que será de tipo Double

➡️ [Abrir script de modificação das validações](../scripts/04_modificando_validacoes.js)

## 📩 Inserindo Dados:
Iremos inserir mais dados após as modificações das validações.

Tentamos um insert em 'contas' para testar a alteração de validações e o novo campo 'valor':
```
    db.contas.insertOne({
        "Numero_Conta": "1786128-P",
        "Agência": "2885", 
        "Tipo": "Conta salário",
        "CPF": "587.179.508-05", 
        "Valor": "3041"
    })
```

Que apresenta o erro:
```
    {
        "name" : "WriteError",
        "message" : "Document failed validation",
        "code" : 121,
        "index" : 0,
        "errInfo" : {
            "failingDocumentId" : ObjectId("69126f2cd88bfa79f397e9e7"),
            "details" : {
                "operatorName" : "$jsonSchema",
                "schemaRulesNotSatisfied" : [
                    {
                        "operatorName" : "properties",
                        "propertiesNotSatisfied" : [
                            {
                                "propertyName" : "Valor",
                                "description" : "o tipo de dado de valor deve ser um Double",
                                "details" : [
                                    {
                                        "operatorName" : "bsonType",
                                        "specifiedAs" : {
                                            "bsonType" : "double"
                                        },
                                        "reason" : "type did not match",
                                        "consideredValue" : "3041",
                                        "consideredType" : "string"
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        },
        "stack" : "script:1:11"
    }       
```

Pois o tipo de 'valor' é Double, não String.

➡️ [Abrir script dos inserts](../scripts/05_insert_modificacao_validacoes.js)

---

## 🔨 Novas Modificações:
Faremos algumas alterações recomendadas pela própria MongoDB, que são apenas os campos passados nas propriedades são válidos e que campos que não tenham valor especificado sejam considerados null.

Primeiro adicionamos `additionalProperties` igual a false, tanto em clientes quanto em contas.

E também adiciono `null` como possível tipo de 'data_nascimento'.

Também adiciono verificação nos campos '_id', 'genero' e 'profissao'.

➡️ [Abrir script das modificações](../scripts/06_modificacoes_prop_null.js)

## 📩 Inserindo Dados:
Iremos inserir mais dados após as modificações das validações.

Agora inserimos dados errados para testar as modificações das validações:
```
    db.clientes.insertOne({
        "nome": "Filipe Leonardo Corte Real",
        "cpf": "280.448.684-29", 
        "profissao": "Surpevisor de vendas comercial",
        "data_nascimento": null,
        "endereco": "Avenida Aeroclube, número 156, Tambor, Campina Grande, PB, 58414-710",
        "status_civil": "Casado(a)"
    })
```

Que da o erro:
```
    {
        "name" : "WriteError",
        "message" : "Document failed validation",
        "code" : 121,
        "index" : 0,
        "errInfo" : {
            "failingDocumentId" : ObjectId("691273cfd88bfa79f397e9e9"),
            "details" : {
                "operatorName" : "$jsonSchema",
                "schemaRulesNotSatisfied" : [
                    {
                        "operatorName" : "required",
                        "specifiedAs" : {
                            "required" : [
                                "_id",
                                "nome",
                                "cpf",
                                "status_civil",
                                "data_nascimento",
                                "endereco",
                                "genero",
                                "profissao"
                            ]
                        },
                        "missingProperties" : [ "genero" ]
                    }
                ]
            }
        },
        "stack" : "script:1:13"
    }
```

Pois o campo 'genero' não foi definido no insert.

➡️ [Abrir script do insert](../scripts/07_insert_modificacoes_prop_null.js)

---

## 🎚️ Nível de Validação:
Definir os níveis de validação que a ferramenta aplicará para os documentos que já existem no banco.

Primeiramente utilizamos o `getCollectionInfos` para descobrir qual é o level e vemos que está 'strict', que significa que a ferramenta ira validar todas as alterações e inserções de todos os documentos existentes (novos e antigos).

➡️ [Abrir script de infos](../scripts/08_niveis_validacao.js)