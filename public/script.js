const data = {

    produtos: [
        
        {
            id: 1,
            nome: "Pizza de Calabresa",
            preco: 50.00,
            categoria: "Pizzas",
            imagem: "img/pizza-calabresa.jpg",
            descricao: "Ingredientes: Molho de tomate, queijo mussarela e calabresa.",
            emEstoque: true
        },
        {
            id: 2,
            nome: "Pizza de Frango com Requeijão",
            preco: 52.00,
            categoria: "Pizzas",
            imagem: "img/pizza-frango.jpg",
            descricao: "Ingredientes: Molho de tomate, queijo mussarela, frango desfiado e requeijão.",
            emEstoque: true
        },
        {
            id: 3,
            nome: "Hamburguer de Carne",
            preco: 34.00,
            categoria: "Hamburgueres",
            imagem: "img/hamburgue-carne.jpg",
            descricao: "Ingredientes: Pão, carne, queijo mussarela e salada",
            emEstoque: true
        },
        {
            id: 4,
            nome: "Hamburguer de Frango",
            preco: 30.00,
            categoria: "Hamburgueres",
            imagem: "img/hamburguer-frango.jpg",
            descricao: "Ingredientes: Pão, frango empanado, queijo e salada.",
            emEstoque: false
        },
        {
            id: 5,
            nome: "Combinado - Hot",
            preco: 129.00,
            categoria: "Japonesa",
            imagem: "img/combinado-hot.jpg",
            descricao: "Combinado - 10 peças de hot",
            emEstoque: false
        },
        {
            id: 6,
            nome: "Temaki de Salmão",
            preco: 45.00,
            categoria: "Japonesa",
            imagem: "img/temaki.jpg",
            descricao: "Temaki de Salmão",
            emEstoque: true
        },
        {
            id: 7,
            nome: "Guacamole",
            preco: 25.00,
            categoria: "Mexicana",
            imagem: "img/guacamole.jpg",
            descricao: "Ingredientes: Abacate, cebola roxa, tomate e doritos",
            emEstoque: false
        },
        {
            id: 8,
            nome: "Donuts",
            preco: 18.00,
            categoria: "Doces",
            imagem: "img/donuts.jpg",
            descricao: "Ingredientes: Rosquinha fritas cobertura de açucar.",
            emEstoque: false
        },

    ]
}

const productList = document.getElementById("product-list");
const productDetails = document.getElementById("product-details");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const btnRender = document.querySelector("#btnRender");

function formatPrice(preco) {
    return preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function createProductCard(produto) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.setAttribute("data-id", produto.id)

    card.style.opacity = produto.emEstoque ? "1" : "0.7";

    const img = document.createElement("img");
    img.setAttribute("src", produto.imagem);
    img.setAttribute("alt", produto.nome);

    const body = document.createElement("div");
    body.classList.add("card-body");

    const categoria = document.createElement("span");
    categoria.classList.add("card-category");
    categoria.textContent = produto.categoria;

    const nome = document.createElement("h2");
    nome.classList.add("card-title");
    nome.textContent = produto.nome;

    const estoque = document.createElement("p");
    estoque.classList.add("card-stock");
    if (produto.emEstoque) {
        estoque.textContent = "Em estoque";
    } else {
        estoque.textContent = "Fora de estoque";
    }

    const preco = document.createElement("p");
    preco.classList.add("card-price");
    preco.textContent = formatPrice(produto.preco);

    body.appendChild(categoria);
    body.appendChild(nome);
    body.appendChild(preco);
    body.appendChild(estoque);

    const actions = document.createElement("div");
    actions.classList.add("card-actions");

    const btnDetalhes = document.createElement("button");
    btnDetalhes.classList.add("btn-details");
    btnDetalhes.textContent = "Ver detalhes";

    const btnDestaque = document.createElement("button");
    btnDestaque.classList.add("btn-highlight");
    btnDestaque.textContent = ("Destacar");

    btnDetalhes.addEventListener("click", () => showProductDetails(produto));
    btnDestaque.addEventListener("click", () => card.classList.toggle("highlight"));

    actions.appendChild(btnDetalhes);
    actions.appendChild(btnDestaque);

    card.appendChild(img);
    card.appendChild(body);
    card.appendChild(actions);

    return card;

}

function renderProducts(produtos) {
    productList.innerHTML = "";

    if (produtos.length === 0) {
        const msg = document.createElement("p");
        msg.classList.add("no-results");
        msg.textContent = "Nenhum produto encontrado";
        productList.appendChild(msg);
        return;
    }
    produtos.forEach(produto => {
        const card = createProductCard(produto);
        productList.appendChild(card);
    });

    const todosCards = document.querySelectorAll(".card");
    todosCards.forEach(card => {
        console.log("Card renderizado - data-id: ", card.getAttribute("data-id"));

    });


}




function renderCategories() {
    const categorias = [... new Set(data.produtos.map(p => p.categoria))]

    categorySelect.innerHTML = `<option value="">Todas</option>`;
    categorias.forEach(cat => {
        const option = document.createElement("option");
        option.setAttribute("value", cat);
        option.textContent = cat;
        categorySelect.appendChild(option);


    });

}

function showProductDetails(produto) {
    productDetails.innerHTML = `
    <img class="details-img" src="${produto.imagem}" alt="${produto.nome}"/>
    <span class="details-cat">${produto.categoria} </span>
    <h2 class="details-nome"> ${produto.nome}</h2>
    <p class="details-preco"> ${formatPrice(produto.preco)}</p>
    <p class="details-desc"> ${produto.descricao} </p>
    <span class="details-estoque ${produto.emEstoque ? "in" : 'out'} ">
      ${produto.emEstoque ? "Em estoque" : "Fora de Estoque"}
    </span>
    `;
}

function filterProducts() {
    const texto = searchInput.value.toLowerCase().trim();
    const categoria = categorySelect.value;

    return data.produtos.filter(produto => {
        const nomeMatch = produto.nome.toLowerCase().includes(texto);
        const categoriaMatch = categoria === "" || produto.categoria === categoria;
        return nomeMatch && categoriaMatch;
    });
}

searchInput.addEventListener("input", () => renderProducts(filterProducts()));
categorySelect.addEventListener("change", () => renderProducts(filterProducts()));
btnRender.addEventListener("click", () => renderProducts(filterProducts()));

renderCategories();
renderProducts(data.produtos);
productDetails.innerHTML = `<p class="details-empty">Clique em "Ver detalhes" para ver as informações do produto.</p>`;