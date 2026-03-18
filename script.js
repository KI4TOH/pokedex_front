const grid = document.getElementById("grid")
const search = document.getElementById("search")
const modal = document.getElementById("modal")
const modalContent = document.getElementById("modalContent")

let pokemons = []

async function load(){

    grid.innerHTML = skeleton(12)

    const res = await fetch("https://pokedex-ajkz.onrender.com/data/pokedex")
    const data = await res.json()

    pokemons = Object.values(data)

    render(pokemons)
}

function render(list){

    grid.innerHTML = ""

    list.forEach(p => {

        const card = document.createElement("div")
        card.className = "card"

        card.innerHTML = `
            <img src="${p.url}">
            <h2>${p.name}</h2>
        `

        card.onclick = ()=> openDetails(p.name)

        grid.appendChild(card)
    })
}

async function openDetails(name){

    modal.classList.add("show")
    modalContent.innerHTML = "Carregando..."

    const res = await fetch(`https://pokedex-ajkz.onrender.com/data/${name}`)
    const p = await res.json()

    modalContent.innerHTML = `
        <h2>${p.name}</h2>
        <img src="${p.url}" width="150">
        <p><strong>Tipo:</strong> ${p.type || "?"}</p>
        <p><strong>Altura:</strong> ${p.height || "?"}</p>
        <p><strong>Peso:</strong> ${p.weight || "?"}</p>
    `
}

modal.onclick = ()=> modal.classList.remove("show")

search.oninput = ()=>{

    const value = search.value.toLowerCase()

    const filtered = pokemons.filter(p =>
        p.name.toLowerCase().includes(value)
    )

    render(filtered)
}

function skeleton(n){

    let s = ""

    for(let i=0;i<n;i++){
        s += `<div class="card" style="height:200px;opacity:.3"></div>`
    }

    return s
}

load()