const apiKey = "9060e67526ed3ada67260d49ad6ccda7"; 
const newsContainer = document.getElementById("news-container");
const refreshBtn = document.getElementById("refreshBtn");

const apiUrl = `https://gnews.io/api/v4/top-headlines?lang=es&country=mx&max=5&apikey=${apiKey}`;

async function fetchNews() {
    newsContainer.innerHTML = '<p class="loading">Cargando noticias...</p>';

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("No se pudo obtener la información de la API.");
        }

        const data = await response.json();

        if (!data.articles || data.articles.length === 0) {
            newsContainer.innerHTML = '<p class="error">No hay noticias disponibles.</p>';
            return;
        }

        displayNews(data.articles);

    } catch (error) {
        newsContainer.innerHTML = `<p class="error">Error: ${error.message}</p>`;
    }
}

function displayNews(articles) {
    newsContainer.innerHTML = "";

    articles.forEach(article => {
        const articleDiv = document.createElement("div");
        articleDiv.classList.add("article");

        articleDiv.innerHTML = `
            ${article.image ? `<img src="${article.image}" alt="Imagen de la noticia">` : ""}
            <h2 onclick="window.open('${article.url}', '_blank')">
                ${article.title}
            </h2>
            <p>${article.description || "Sin descripción disponible."}</p>
            <a href="${article.url}" target="_blank">Leer noticia completa</a>
        `;

        newsContainer.appendChild(articleDiv);
    });
}

// Evento para refrescar noticias sin recargar la página
refreshBtn.addEventListener("click", fetchNews);

// Cargar noticias al iniciar
fetchNews();