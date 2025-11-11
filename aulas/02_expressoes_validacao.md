# Aula 02 - Expressões de Validação

## 🎯 Objetivo:
Conhecer expressões de validação do MongoDB.

## 🛠️ Expressões:
* `$expr`: Permite o uso de expressões de agregação na linguagem de consulta;
* `$mod`: Executa uma operação de módulo no valor de um campo e seleciona documentos com um resultado especificado;
* `$regex`: Seleciona documentos em que os valores correspondem a uma expressão regular especificada;
* `$text`: Executa a pesquisa de texto;
* `$where`: Corresponde a documentos que atendem a uma expressão JavaScript;
* `$jsonSchema`: Valide documentos em relação ao esquema JSON fornecido.

## 🔨 Criando o Banco de Dados:
Para começarmos temos que criar o banco de dados, o script está disponível na pasta /scripts.

## 🔨 Criando Validações:
A validação que utilizaremos é a `$jsonSchema`, onde definimos o `bsonType` como 'object', escrevemos o `required` para especificar quais campos são obrigatórios, e em `proprieties` escrevemos campo por campo, definindo o `bsonType` e a `description` de cada campo, no campo 'status_civil' também colocamos o `enum` para criar uma lista das opções aceitas.

➡️ [Abrir script de validação de clientes](../scripts/01_criando_banco_dados_validando_clientes.js)
<br>
➡️ [Abrir script de validação de contas](../scripts/02_validando_contas.js)

## 📩 Inserindo Dados:
Agora vamos inserir dados nas Collections recém criadas.

Primeiramente fazemos um teste para ver se inserirmos com erros, e aparece o código:

Quando tentamos inserir:
```
    db.clientes.insertOne({
        "nome": "Allana Esther Lara Monteiro",
        "cpf": "207.588.7003-96",
        "data_nascimento": "15/03/1962",
        "genero": "Feminino",
        "profissao": "Servente de obras",
        "endereco": "Rua Deputado João Moura Santos, número 155, Matadouro, Teresina, PI, 64004-340"
    })
```

Aparece o erro:
```
    WriteError({
    "index" : 0,
    "code" : 121,
    "errmsg" : "Document failed validation",
    "op" : {
        "_id" : ObjectId("635b1580799424c1331d15e6"),
        "nome" : "Allana Esther Lara Monteiro",
        "cpf" : "207.588.7003-96",
        "data_nascimento" : "15/03/1962",
        "genero" : "Feminino",
        "profissao" : "Servente de obras",
        "endereco" : "Rua Deputado João Moura Santos, número 155, Matadouro, Teresina, PI, 64004-340"
    },
    "errInfo" : {
        "failingDocumentId" : ObjectId("635b1580799424c1331d15e6"),
        "details" : {
            "operatorName" : "$jsonSchema",
            "schemaRulesNotSatisfied" : [{
                    "operatorName" : "required",
                    "specifiedAs" : {
                        "required" : [ "nome", "cpf", "status_civil", "data_nascimento", "endereco" ]
                    },
                    "missingProperties" : [ "status_civil" ]
                }]
            }
        }
    })
```
Pois está faltando o campo 'status_civil'.

Também quando tentamos inserir:
```
    db.clientes.insert({
        "nome": "Cauê Luan da Paz",
        "cpf": "426.239.760-23",
        "data_nascimento": "16/02/1967",
        "genero": "Masculino", 
        "profissao": "Vendedor em comércio atacadista", 
        "endereco": "Rua Vinte e Quatro, número 121, Três Vendas, Pelotas, RS, 96071-380", 
        "status_civil": "união estavel"
    })
```

Aparece o erro:
```
    {
        "name" : "WriteError",
        "message" : "Document failed validation",
        "code" : 121,
        "index" : 0,
        "errInfo" : {
            "failingDocumentId" : ObjectId("6912594cd88bfa79f397e9e6"),
            "details" : {
                "operatorName" : "$jsonSchema",
                "schemaRulesNotSatisfied" : [
                    {
                        "operatorName" : "properties",
                        "propertiesNotSatisfied" : [
                            {
                                "propertyName" : "status_civil",
                                "description" : "o tipo de dado do status_civil deve ser uma String.",
                                "details" : [
                                    {
                                        "operatorName" : "enum",
                                        "specifiedAs" : {
                                            "enum" : [ "Solteiro(a)", "Casado(a)", "Separado(a)", "Divorciado(a)", "Viúvo(a)" ]
                                        },
                                        "reason" : "value was not found in enum",
                                        "consideredValue" : "união estavel"
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        },
        "stack" : "script:1:13"
    }
```
Pois o 'status_civil' 'união estavel' não existe no 'enum'.

➡️ [Abrir script de inserção em clientes e contas](../scripts/03_inserindo_dados_clientes_contas.js)
