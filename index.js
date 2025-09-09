let cart = [];

// load Data
const loadPlants = () => {
   manageSpinner(true)
  fetch('https://openapi.programming-hero.com/api/plants')
    .then((res) => res.json())
    .then((data) =>DisplayPlants(data.plants))
}
// ---------------------------------------------------
// remove class
const removeAction = () => {
const removeButtons = document.querySelectorAll('.category-btn')
removeButtons.forEach(button => button.classList.remove('active'))
};
// manage spinner
const manageSpinner = (status) =>{
  if(status == true){
    document.getElementById('spinner').classList.remove('hidden');
    document.getElementById('cart-container').classList.add('hidden');

  }else{
    document.getElementById('cart-container').classList.remove('hidden');
    document.getElementById('spinner').classList.add('hidden');
  }
}


// load categories
const loadCategories = () =>{
  fetch('https://openapi.programming-hero.com/api/categories')
  .then((res) => res.json()).then((data) => displayCategories(data.categories))
}
// add to cart function
const addToCart = (id, name, price) => {
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ id, name, price, quantity: 1 });
  }
  
if(cart.length>24){
  cart.pop()
  alert('You Rich Maximum Order')
}
  displayCart();
};

// display cart
const displayCart = () => {
  const cartContainer = document.getElementById('cart-container');
  cartContainer.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    const div = document.createElement('div');
    div.innerHTML = `
      <div class="bg-[#f0fdf4] p-2 rounded-sm">
        <div class="flex justify-between items-center">
          <div>
            <h4 class="text-[#1f2937] text-sm font-medium">${item.name}</h4>
            <p class="text-base text-[#1f2937]">
              ৳<span>${item.price}</span> 
              <span class="ml-2">x ${item.quantity}</span>
            </p>
          </div>
          <div>
            <i class="fa-solid fa-xmark text-lg cursor-pointer" onclick="removeFromCart(${item.id})"></i>
          </div>
        </div>
      </div>
      <div class="bg-[#dadedb] py-[0.5px] mt-2"></div>
    `;
   
    cartContainer.appendChild(div);

  });

  // total
  const totalDiv = document.createElement('div');
  totalDiv.classList.add("font-bold", "mt-2", "flex", "justify-between");
  totalDiv.innerHTML = `<h3>Total:</h3><h3>৳${total}</h3>`;
  cartContainer.appendChild(totalDiv);
};

//remove item from cart
const removeFromCart = (id) => {
  cart = cart.filter(item => item.id !== id);
  displayCart();
};



//load plants by category
const loadPlantByCategory = (id, event) =>{
   manageSpinner(true)
  if (event) event.preventDefault();
  const url = `https://openapi.programming-hero.com/api/category/${id}`
  fetch(url)
  .then((res) => res.json()).then((data)=> {
    removeAction();
    const categoryBtn = document.getElementById(`category-selector-${id}`)
    categoryBtn.classList.add('active')
    
    
    displayPlantsByCategory(data.plants)})
}

// Load plant details
const loadPlantDetails = async (id) =>{
   manageSpinner(true)
  const url = `https://openapi.programming-hero.com/api/plant/${id}`
    console.log(url)
  const res = await fetch(url)
  const plantDetails = await res.json()
  displayTreeDetails(plantDetails.plants)
}
const displayTreeDetails = (plantData) => {
console.log(plantData)
const plantDetailContainer = document.getElementById('plant-detail-container');
plantDetailContainer.innerHTML =`
<div class="bg-white p-5 rounded-lg flex flex-col w-full">
        <!-- Card Content -->
        <div class="space-y-3">
          <div class="mx-auto">
            <img class="h-[200px] w-full object-cover rounded-md" src="${plantData.image}" alt="${plantData.name}" />
          </div>
          <h3 class="text-sm font-semibold text-[#1F2937]">${plantData.name}</h3>
          <p class="text-xs font-normal text-[#1F2937] line-clamp-2">${plantData.description}</p>
          <div class="flex justify-center items-center">
            <h3 class="text-lg font-semibold"><span>৳</span>${plantData.price}</h3>
          </div>
        </div>
        <div class="mt-3">
          <button class="btn btn-active btn-primary rounded-3xl w-full bg-[#15803D]">Add to Cart</button>
        </div>
      </div>
`
document.getElementById('my_modal_5').showModal()
 manageSpinner(false)
}

// display all plants
const showAllPlants = (event) => {
   manageSpinner(true)
  if (event) event.preventDefault();

  removeAction();

  const allBtn = document.getElementById(`all-plants-btn`);
  allBtn.classList.add('active')

  loadPlants();
};




// display plants by category
const displayPlantsByCategory = (elements) =>{
  const treeContainer = document.getElementById('card-container');
  treeContainer.innerHTML = '';
  elements.forEach(Element =>{
    const treeContainerDiv = document.createElement('div')

    treeContainerDiv.innerHTML = `
        <div class="bg-white p-5 rounded-lg flex flex-col w-full">
        <!-- Card Content -->
        <div class="space-y-3">
          <div class="mx-auto">
            <img class="h-[200px] w-full object-cover rounded-md" src="${Element.image}" alt="${Element.name}" />
          </div>
          <h3 class="text-sm font-semibold text-[#1F2937]">${Element.name}</h3>
          <p class="text-xs font-normal text-[#1F2937] line-clamp-2">${Element.description}</p>
          <div class="flex justify-between items-center">
            <button onclick="loadPlantDetails(${Element.id})" class="bg-[#DCFCE7] rounded-3xl text-sm py-1 px-2">${Element.category}</button>
            <h3 class="text-sm font-semibold"><span>৳</span>${Element.price}</h3>
          </div>
        </div>

        <!-- Fixed Bottom Button -->
        <div class="mt-3">
          <button onclick="addToCart(${Element.id}, '${Element.name}', ${Element.price})" class="btn btn-active btn-primary rounded-3xl w-full bg-[#15803D] hover:bg-green-500">Add to Cart</button>
        </div>
      </div>
    `;
     treeContainer.append(treeContainerDiv)
  })
   manageSpinner(false)
}

// display Categories
const displayCategories = (categories) => {
  const categoriesContainer = document.getElementById('categories-container');
  categoriesContainer.innerHTML = '';

  for(let category of categories){
    const categoriesDiv = document.createElement('div');
    categoriesDiv.innerHTML = `
    <div class="mb-3">
    <a id="category-selector-${category.id}" onclick="loadPlantByCategory(${category.id}, event)" href="#" class="category-btn text-[1.4rem] md:text-sm font-normal text-center md:text-left text-[#1F2937] rounded-sm hover:bg-[#15803D] hover:text-white py-2 px-2 block w-full">${category.category_name}</a>
    </div>
    `;
    categoriesContainer.append(categoriesDiv)
  }
}
// Display Plants
const DisplayPlants = (trees) => {
  const plantContainer = document.getElementById('card-container');
  plantContainer.innerHTML = '';
  
  for (let tree of trees) {
    const plantDiv = document.createElement('div');
    plantDiv.innerHTML = `
      <div class="bg-white p-5 rounded-lg flex flex-col w-full">
        <!-- Card Content -->
        <div class="space-y-3">
          <div class="mx-auto">
            <img class="h-[200px] w-full object-cover rounded-md" src="${tree.image}" alt="${tree.name}" />
          </div>
          <h3 class="text-sm font-semibold text-[#1F2937]">${tree.name}</h3>
          <p class="text-xs font-normal text-[#1F2937] line-clamp-2">${tree.description}</p>
          <div class="flex justify-between items-center">
            <button onclick="loadPlantDetails(${tree.id})" class="bg-[#DCFCE7] rounded-3xl text-sm py-1 px-2">${tree.category}</button>
            <h3 class="text-sm font-semibold"><span>৳</span>${tree.price}</h3>
          </div>
        </div>

        <!-- Fixed Bottom Button -->
        <div class="mt-3">
          <button onclick="addToCart(${tree.id}, '${tree.name}', ${tree.price})" class="btn btn-active btn-primary rounded-3xl w-full bg-[#15803D] hover:bg-green-500">Add to Cart</button>
        </div>
      </div>
    `;
    if (plantContainer.children.length >= 9) {
      plantContainer.removeChild(plantContainer.lastChild);
    }

    plantContainer.appendChild(plantDiv);
  }
 manageSpinner(false)
  
};


loadPlants();
loadCategories()

document.getElementById('all-plants-btn').addEventListener('click', showAllPlants);