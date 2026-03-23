let pessoa = {
  nome: "Thiago",
  email: "thiago@email.com",
  telefone: "11999999999"
};
pessoa.idade = 25;

delete pessoa.telefone;

console.log(pessoa);

let cadastro = [
  {
    nome: "João",
    idade: 30,
    telefone: "111111111",
    bebidas: ["Coca-Cola", "Suco", "Água", "Café"]
  },
  {
    nome: "Maria",
    idade: 22,
    telefone: "222222222",
    bebidas: ["Refrigerante", "Chá", "Água", "Suco de laranja"]
  },
  {
    nome: "Carlos",
    idade: 28,
    telefone: "333333333",
    bebidas: ["Cerveja", "Água", "Vinho", "Whisky"]
  },
  {
    nome: "Ana",
    idade: 19,
    telefone: "444444444",
    bebidas: ["Suco", "Água", "Refrigerante", "Chá gelado"]
  },
  {
    nome: "Lucas",
    idade: 35,
    telefone: "555555555",
    bebidas: ["Café", "Leite", "Água", "Achocolatado"]
  }
];

cadastro.forEach(pessoa => {
  console.log(pessoa.bebidas[0]); // mostra a primeira bebida de cada pessoa
});