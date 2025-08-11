'use stratic'

function criarImagem(imagem) {

    const galeria = document.getElementById('galeria')
    const img = document.createElement('img')
    img.src = imagem.url

    galeria.appendChild(img)

    const legenda = document.createElement('p')
    legenda.textContent = imagem.nome

    galeria.appendChild(legenda)

}

function carregarImagens() {
    const imagens = [{
            nome: 'Macaco',
            url: './img/macaco.jpg',
        },
        {
            nome: 'Coelho',
            url: './img/coelho.jpg',
        },
        {
            nome: 'Esquilo',
            url: './img/esquilo.jpg',
        },
        {
            nome: 'Guaxinim',
            url: './img/guaxinim.jpg',
        },
        {
            nome: 'Koala',
            url: './img/koala.jpg',
        },
        {
            nome: 'Ovelha',
            url: './img/ovelha.jpg',
        },
        {
            nome: 'Passaro',
            url: './img/passaro.jpg',
        },
        {
            nome: 'Raposa',
            url: './img/raposa.jpg',
        },
        {
            nome: 'Tartaruga',
            url: './img/tartaruga.jpg',
        },
        {
            nome: 'Leão',
            url: './img/leao.jpg',
        }
    ]
    imagens.forEach(criarImagem)
}

carregarImagens()