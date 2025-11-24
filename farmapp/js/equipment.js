function showAddProductForm() {
    document.getElementById("add-product-form").style.display = "block";
  }
  
  function hideAddProductForm() {
    document.getElementById("add-product-form").style.display = "none";
  }
  
  function addProduct(event) {
    event.preventDefault();
  
    const category = document.getElementById("category").value;
    const title = document.getElementById("title").value;
    const price = document.getElementById("price").value;
    const location = document.getElementById("location").value;
    const image = document.getElementById("image").value;
  
    const productHTML = `
      <div class="product-card">
        <img src="${image}" alt="${title}">
        <div class="product-info">
          <h3>${title}</h3>
          <p>Price: ₹${price}</p>
          <p>Location: ${location}</p>
        </div>
        <a href="#" class="button">Buy Now</a>
      </div>
    `;
  
    // Insert the product into the corresponding category
    const productList = document.getElementById(`${category.toLowerCase().replace(/ /g, "-")}-list`);
    productList.insertAdjacentHTML('beforeend', productHTML);
  
    hideAddProductForm();
  }
  