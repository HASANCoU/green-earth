const categoryContainer=document.getElementById("category-container");
const allTreeContainer = document.getElementById("all-tree-container");
const spinner = document.getElementById('loading-spinner');
const allBtns = document.querySelectorAll("#category-container button, #all-tree-btn");
const allTreeBtn = document.getElementById('all-tree-btn');
const treeModal = document.getElementById("detailsModal");
const modalContainer = document.getElementById('modal-container');
const treeName = document.getElementById("tree-name");
const treeImage = document.getElementById("tree-image")
const treeCategory = document.getElementById("tree-category")
const treeDescription = document.getElementById("tree-description")
const treePrice = document.getElementById("tree-price")
const cartContainer = document.getElementById('cart-container')
const totalPrice = document.getElementById("total-price");
const emptyMessage = document.getElementById('empty-message');
let cart=[];



const loadSpinner = () =>{
  spinner.classList.remove("hidden");
  //allTreeContainer.innerHTML="";
}

const stopSpinner = () =>{
  spinner.classList.add("hidden");
}


const addToCart = (id,treeName,price) =>{
  console.log(id,treeName,price);
  const existingItem = cart.find((item)=>item.id==id);
  if(existingItem){
    existingItem.quantity +=1;
  }
  else{
    cart.push({id,
    treeName,
    price,
    quantity:1
  });
  }
  
  

  updateCart();
}

const updateCart = () =>{

 cartContainer.innerHTML="";
 if(cart.length === 0){
  emptyMessage.classList.remove("hidden");
  totalPrice.textContent=`${0}`;
  return;
 }
 emptyMessage.classList.add("hidden");

  let total=0;
 
  cart.forEach((itemCart)=>{
  total += itemCart.price * itemCart.quantity;
  const card = document.createElement('div');
  card.classList ="cart bg-green-50 flex flex-col p-2 rounded-xl";
  card.innerHTML=`
  <div class="flex justify-between items-center">
  <div class="space-y-1">
                  <h2 class="font-semibold">${itemCart.treeName}</h2>
                  <p class="text-gray-500">${itemCart.price} X ${itemCart.quantity}</p>
                </div>
                <div onClick="removeFromCart(${itemCart.id})" class="btn btn-ghost cursor-pointer">X</div><br>
  </div>
                <p class="font-semibold text-right">${itemCart.price * itemCart.quantity}</P>
  `
  cartContainer.appendChild(card);
  })
  totalPrice.textContent=total;
}

const removeFromCart = (treeId) =>{
  const updatedCartElements = cart.filter((item)=>item.id !=treeId);
  cart = updatedCartElements;
  updateCart(cart);
}

async function displayTrees(trees) {
  stopSpinner();
  allTreeContainer.innerHTML=""
  trees.forEach(tree=>{
        const card = document.createElement('div');
        card.innerHTML = `
        <div class="h-full p-4 bg-[#ededed] space-y-3 rounded-2xl h-fit">
            <div>
              <img onclick="treeDetailsModal(${tree.id})"
                class="h-48 w-full object-cover rounded-2xl  cursor-pointer"
                src=${tree.image}
                title="${tree.name}"
              />
            </div>
            <h3 onclick="treeDetailsModal(${tree.id})" class="font-bold text-sm  cursor-pointer">${tree.name}</h3>
            <p class="line-clamp-4 text-xs text-justify">
              ${tree.description}
            </p>
            <div class="flex items-center justify-between">
              <div
                class="rounded-full badge badge-success bg-[#DCFCE7] text-[#15803D]"
              >
                ${tree.category}
              </div>
              <p><i class="fa-solid fa-bangladeshi-taka-sign"></i>${tree.price}</p>
            </div>
            <button onClick="addToCart(${tree.id},'${tree.name}',${tree.price})" class="w-full btn rounded-full bg-primary text-white">
              Add to Cart
            </button>
          </div>
        `

        allTreeContainer.appendChild(card);
    })
}

 async function selectCategory(id,btn) {
  loadSpinner();
  const response = await fetch(`https://openapi.programming-hero.com/api/category/${id}`)
  const data = await response.json();
  const trees = data.plants;
  displayTrees(trees);

  const allBtns = document.querySelectorAll("#category-container button, #all-tree-btn");
  allBtns.forEach((btn)=>{
    btn.classList.remove("bg-primary","text-white");
  })
  btn.classList.add("bg-primary", "text-white");
  stopSpinner();
}

allTreeBtn.addEventListener("click", ()=>{

  const allBtns = document.querySelectorAll("#category-container button, #all-tree-btn");
  allBtns.forEach((btn)=>{
    btn.classList.remove("bg-primary","text-white");
  })
    allBtns.forEach((btn)=>{
    btn.classList.remove("bg-primary","text-white");
  })
  allTreeBtn.classList.add("bg-primary","text-white");
  loadAllTrees();
})

async function loadCategories() {
    const response = await fetch("https://openapi.programming-hero.com/api/categories")
    const data = await response.json();

    const categories = data.categories;
    categories.forEach(item => {
         const newCategory = document.createElement("button");

        newCategory.className = "btn border w-full";
        newCategory.innerText = item.category_name;

        newCategory.onclick = () => selectCategory(item.id,newCategory);

        categoryContainer.appendChild(newCategory);
    });
}



async function loadAllTrees() {
    loadSpinner();
    //card.innerHTML="";
    const response = await fetch("https://openapi.programming-hero.com/api/plants");
    const data = await response.json()
    const trees = data.plants;
    displayTrees(trees);
  
    
     stopSpinner();
}



async function treeDetailsModal(id){
  const response = await fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
  const data = await response.json();
  
  const tree = data.plants;
  console.log(tree);

  treeName.textContent = `${tree.name}`;
  treeImage.src = tree.image;
  treeDescription.textContent=`${tree.description}`
  treeCategory.textContent = `${tree.category}`
  treePrice.textContent = `${tree.price}`;
  treeModal.showModal();
}
//treeDetailsModal();
loadCategories();
loadAllTrees();