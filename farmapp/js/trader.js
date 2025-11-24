// JavaScript to manage product addition

// Function to show the Add Product Form
function showAddProductForm() {
    document.getElementById('add-product-form').style.display = 'block';
  }
  
  // Function to hide the Add Product Form
  function hideAddProductForm() {
    document.getElementById('add-product-form').style.display = 'none';
  }
  
  // Function to handle form submission and dynamically add the product
  function addProduct(event) {
    event.preventDefault();
  
    // Get the form values
    const category = document.getElementById('category').value;
    const title = document.getElementById('title').value;
    const price = document.getElementById('price').value;
    const location = document.getElementById('location').value;
    const image = document.getElementById('image').value;
  
    // Create the new product card
    const productCard = `
      <div class="product-card">
        <img src="${image}" alt="${title}">
        <div class="product-info">
          <h3>${title}</h3>
          <p>Price: ₹${price}</p>
          <p>Location: ${location}</p>
          <a href="seemlesstransaction.html" class="button">Buy Now</a>
        </div>
      </div>
    `;
  
    // Append the product to the corresponding category list
    document.getElementById(`${category.toLowerCase()}-list`).innerHTML += productCard;
  
    // Reset the form
    document.getElementById('product-form').reset();
  
    // Close the form
    hideAddProductForm();
  }
  