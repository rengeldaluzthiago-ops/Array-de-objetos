let pessoa = {
    nome: "Thiago",
    email: "thiago@gemail.com",
    telefone: "11999999999"
};
pessoa.idade = 25;

delete pessoa.telefone;

console.log(pessoa);

let cadastro = [
    {
        nome: "João",
        email: "joao123@gmail.com",
        idade: 30,
        telefone: "111111111",
        bebidas: ["Coca-Cola", "Suco", "Água", "Café"]
    },
    {
        nome: "Maria",
        email: "maria321@hotmail.com",
        idade: 22,
        telefone: "222222222",
        bebidas: ["Refrigerante", "Chá", "Água", "Suco de laranja"]
    },
    {
        nome: "Carlos",
        email: "carlos987@gmail.com",
        idade: 28,
        telefone: "333333333",
        bebidas: ["Cerveja", "Água", "Vinho", "Whisky"]
    },
    {
        nome: "Ana",
        email: "aninhabananinha@gmaisl.com",
        idade: 19,
        telefone: "444444444",
        bebidas: ["Suco", "Água", "Refrigerante", "Chá gelado"]
    },
    {
        nome: "Lucas",
        email: "lucaslukinha@hotmail.com",
        idade: 35,
        telefone: "555555555",
        bebidas: ["Café", "Leite", "Água", "Achocolatado"]
    }
];

cadastro.forEach(pessoa => {
    console.log(pessoa.bebidas[0]); // mostra a primeira bebida de cada pessoa
});

const app = document.getElementById("app");

// mostrar pessoa
app.innerHTML += `<h2>${pessoa.nome}</h2>`;
app.innerHTML += `<p>Email: ${pessoa.email}</p>`;
app.innerHTML += `<p>Idade: ${pessoa.idade}</p>`;

// mostrar cadastro
cadastro.forEach(p => {
    app.innerHTML += `
    <div style="margin-top:20px;">
      <h3>${p.nome}</h3>
      <p>Idade: ${p.idade}</p>
      <p>Bebida favorita: ${p.bebidas[0]}</p>
    </div>
  `;
});