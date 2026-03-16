fetch("http://localhost:8080/api/produtos")
    .then(response => response.json())
    .then(produtos => {
        const row = document.getElementById("lista-produtos");

        produtos.forEach(produto => {
            const col = document.createElement("div");
            col.className = "col";
            col.innerHTML = `
                <div class="card h-100">
                    <div style="display:flex; gap:10px; overflow-x:auto;">
                        ${produto.imagens.map(img => `
                            <img src="${img}" class="card-img-top" alt="${produto.nome}" style="width:300px;">
                        `).join('')}
                    </div>
                    <div class="card-body">
                        <h5 class="card-title">${produto.nome}</h5>
                        <p class="card-text text-success fw-bold">$${produto.preco}</p>
                        <a href="#" class="btn btn-primary">Comprar</a>
                    </div>
                </div>
            `;
            row.appendChild(col);
        });
    })
    .catch(error => console.error("Erro ao buscar produtos:", error));