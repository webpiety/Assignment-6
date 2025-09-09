const load = () =>{
    fetch('https://openapi.programming-hero.com/api/plants')
    .then((res) => res.json()).then((tree) => console.log(tree))
}