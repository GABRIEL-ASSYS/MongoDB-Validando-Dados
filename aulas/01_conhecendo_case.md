# Aula 01 - Conhecendo o Case

## 🎯 Objetivo:
Entender o case do projeto.

## 🗂️ Sobre o Projeto:
Utilizaremos a base de dados da empresa ShowBank, um banco digital. A empresa está passando por alguns problemas em sua base de dados:
* Tipos de dados diferentes em um mesmo campo;
* Campos obrigatórios que não estãos sendo informados;
* Informações incorretas;

Esses problemas ocorreram por conta do MongoDB utilizar Esquemas Flexíveis, criando o mesmo campo com diversos tipos de dados diferentes. O objetivo para criar regras e evitar que isso aconteça novamente é utilizar a Modelagem de Dados, um dos recursos do MongoDB para isto é a Validação de esquema.