// Acervo de Projetos Artísticos dos Alunos
const projects = [
    {
        title: "Campanha Vestibular",
        author: "Thamy Longobardi",
        category: "Composição visual",
        image: "https://i.ibb.co/NdVxZvR1/Thamy-7.png",
        description: "Exploração de texturas naturais e iluminação etérea inspirada nos mestres da pintura clássica em composição digital contemporânea."
    },
    {
        title: "Plataforma vestibular",
        author: "Thamy Longobardi",
        category: "Layout",
        image: "https://i.ibb.co/wrhYHd5M/Captura-de-tela-2026-06-16-164031.png",
        description: "Ensaio fotográfico intimista focado em luz natural de fim de tarde, expressividade e gradação cromática suave."
    },
    {
        title: "Validando dados com JAVASCRIPT",
        author: "Thamy Longobardi",
        category: "desenvolvimento front-end",
        image:"https://i.ibb.co/N2TM19m5/Captura-de-tela-2026-08-20-123730.png" ,
        description: "Estudo de ritmo visual e espaço negativo aplicado a um manifesto sobre arte e sustentabilidade."
    },
    {
        title: "Dança das Formas",
        author: "Gabriel Souza",
        category: "Arte Generativa",
        image: "https://i.ibb.co/1wdhrCx/Captura-de-tela-2026-08-20-122926.png",
        description: "Algoritmos em JavaScript gerando padrões visuais orgânicos a partir de frequências harmônicas sonoras."
    },
    {
        title: "DEsenvolvimento da marca",
        author: "Thamy Longobardi",
        category: "Identidade Visual",
        image: "https://i.ibb.co/HLGSHVw9/Captura-de-tela-2026-06-09-120019.png",
        description: "Pintura conceitual combinando técnicas tradicionais de aquarela com camadas digitais de pigmento e luz."
    },
    {
        title: "Desafio de raciocinio logico",
        author: "Thamy Longobardi",
        category: "lógica da PROGRAMAÇÃO",
        image: "https://i.ibb.co/0jjPjT9c/Captura-de-tela-2026-04-23-122054.png",
        description: "Série minimalista explorando o contraste entre a arquitetura brutalista e a fragilidade da natureza."
    },
    {
        title: "Desenvolvimento de Pensamento Computacional",
        author: "Thamy Longobardi",
        category: "logica da programaçõ ",
        image: "https://i.ibb.co/TdjRCDG/Captura-de-tela-2026-08-11-104105.png",
        description: "Instalação virtual explorando materiais nobres, reflexos dourados e atmosfera contemplativa de museu."
    },
    {
        title: "Cartilha de Illustrator ",
        author: "Thamy Longobardi",
        category: "diagramação ",
        image: "https://i.ibb.co/gMmtqkBH/Captura-de-tela-2026-03-24-115330.png",
        description: "Paisagem panorâmica criada para narrativa de curta-metragem animado, inspirada no impressionismo."
    }
];

// Seletores do DOM
const galleryGrid = document.getElementById('gallery-grid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTag = document.getElementById('lightbox-tag');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxAuthor = document.getElementById('lightbox-author');
const lightboxDescription = document.getElementById('lightbox-description');
const lightboxCounter = document.getElementById('lightbox-counter');

const closeBtn = document.getElementById('close-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let currentIndex = 0;

// Renderização dos Quadros na Galeria
function renderGallery() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = '';
    projects.forEach((proj, index) => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <div class="thumbnail-container">
                <img src="${proj.image}" alt="${proj.title}" class="project-thumbnail" loading="lazy">
            </div>
            <div class="card-details">
                <span class="card-tag">${proj.category}</span>
                <h3 class="card-title">${proj.title}</h3>
                <p class="card-author">Por ${proj.author}</p>
            </div>
        `;
        card.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(card);
    });
}

// Atualização do Modal com dados da obra
function updateLightboxContent(index) {
    const proj = projects[index];
    if (!proj) return;
    if (lightboxImg) { lightboxImg.src = proj.image; lightboxImg.alt = proj.title; }
    if (lightboxTag) lightboxTag.textContent = proj.category;
    if (lightboxTitle) lightboxTitle.textContent = proj.title;
    if (lightboxAuthor) lightboxAuthor.textContent = `Obra concebida por ${proj.author}`;
    if (lightboxDescription) lightboxDescription.textContent = proj.description;

    const currentFormatted = String(index + 1).padStart(2, '0');
    const totalFormatted = String(projects.length).padStart(2, '0');
    if (lightboxCounter) lightboxCounter.textContent = `${currentFormatted} / ${totalFormatted}`;
}

function openLightbox(index) {
    currentIndex = index;
    updateLightboxContent(currentIndex);
    if (lightbox) { lightbox.classList.add('active'); lightbox.setAttribute('aria-hidden', 'false'); }
}

function closeLightbox() {
    if (lightbox) { lightbox.classList.remove('active'); lightbox.setAttribute('aria-hidden', 'true'); }
}

function navigate(direction) {
    currentIndex += direction;
    if (currentIndex >= projects.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = projects.length - 1;
    updateLightboxContent(currentIndex);
}

// Listeners de Interação
if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
if (prevBtn) prevBtn.addEventListener('click', () => navigate(-1));
if (nextBtn) nextBtn.addEventListener('click', () => navigate(1));

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
}

document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') navigate(1);
    if (e.key === 'ArrowLeft') navigate(-1);
});

// Inicializa a galeria quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderGallery);
} else {
    renderGallery();
}
