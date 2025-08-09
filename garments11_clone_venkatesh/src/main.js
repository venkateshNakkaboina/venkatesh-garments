const sampleKey = 'venkatesh_products_v1'

function getProducts(){
  const raw = localStorage.getItem(sampleKey)
  if(!raw){
    const sample = [
      {id:1, name:'Blue T-Shirt', price:299, img:'/src/assets/img/sample1.jpg'},
      {id:2, name:'Denim Jacket', price:1299, img:'/src/assets/img/sample2.jpg'}
    ]
    localStorage.setItem(sampleKey, JSON.stringify(sample))
    return sample
  }
  return JSON.parse(raw)
}

function saveProducts(list){ localStorage.setItem(sampleKey, JSON.stringify(list)) }

function renderProducts(){
  const list = getProducts()
  const container = document.getElementById('productsList')
  container.innerHTML = ''
  list.forEach(p=>{
    const col = document.createElement('div')
    col.className='col-12 col-md-6 col-lg-4'
    col.innerHTML = `
      <div class="card">
        <img src="${p.img}" class="card-img-top" onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'" />
        <div class="card-body">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text">₹${p.price}</p>
          <div class="d-flex">
            <button class="btn btn-sm btn-outline-secondary me-2" data-id="${p.id}" onclick="editProduct(${p.id})">Edit</button>
            <button class="btn btn-sm btn-danger" data-id="${p.id}" onclick="deleteProduct(${p.id})">Delete</button>
          </div>
        </div>
      </div>
    `
    container.appendChild(col)
  })
}

window.deleteProduct = function(id){
  if(!confirm('Delete product?')) return
  const list = getProducts().filter(p=>p.id!==id)
  saveProducts(list)
  renderProducts()
}

window.editProduct = function(id){
  const list = getProducts()
  const p = list.find(x=>x.id===id)
  const name = prompt('Product name', p.name)
  if(name==null) return
  const price = prompt('Price', p.price)
  if(price==null) return
  p.name = name
  p.price = Number(price)
  saveProducts(list)
  renderProducts()
}

document.getElementById('addProductBtn').addEventListener('click', ()=>{
  const list = getProducts()
  const id = Date.now()
  const name = prompt('Product name', 'New Product')
  if(!name) return
  const price = Number(prompt('Price', '100'))
  const img = '/src/assets/img/sample1.jpg'
  list.push({id,name,price,img})
  saveProducts(list)
  renderProducts()
})

renderProducts()