const box = document.querySelector(".box")

const mapper = kinolar.map( s => `
    <div class="boxy">
    <h2 class="title">${s.title}</h2>
    <p class="p">${s.year}</p>
    <a href="https://www.youtube.com/watch?v=__2bjWbetsA" class="a">treiler</a>
   <p class="casts">${s.cast}</p>
    <p class="janr">${s.genres}</p>
     </div>
    `)
    box.innerHTML = mapper.join("")