let editIndex = null;
let editCategory = null;

function showAddForm(index = null, category = null) {
  const formContainer = document.getElementById("form-container");
  const formTitle = document.getElementById("form-title");
  const form = document.getElementById("land-form");

  editIndex = index;
  editCategory = category;

  if (index !== null) {
    formTitle.textContent = "Edit Land";
    const data = JSON.parse(localStorage.getItem(category));
    const item = data[index];
    document.getElementById("category").value = category;
    document.getElementById("title").value = item.title;
    document.getElementById("location").value = item.location;
    document.getElementById("price").value = item.price;
    document.getElementById("area").value = item.area;
    document.getElementById("image").value = item.image;
  } else {
    formTitle.textContent = "Add New Land";
    form.reset();
  }

  formContainer.style.display = "block";
}

function hideForm() {
  document.getElementById("form-container").style.display = "none";
}

function handleFormSubmit(event) {
  event.preventDefault();

  const category = document.getElementById("category").value;
  const title = document.getElementById("title").value;
  const location = document.getElementById("location").value;
  const price = document.getElementById("price").value;
  const area = document.getElementById("area").value;
  const image = document.getElementById("image").value;

  const newData = { title, location, price, area, image };
  let data = JSON.parse(localStorage.getItem(category)) || [];

  if (editIndex !== null) {
    data[editIndex] = newData;
  } else {
    data.push(newData);
  }

  localStorage.setItem(category, JSON.stringify(data));
  hideForm();
  loadData();
}

function loadData() {
  ["rent-lands", "lease-lands", "buy-lands"].forEach(category => {
    const container = document.getElementById(category);
    container.innerHTML = "";
    const data = JSON.parse(localStorage.getItem(category)) || [];

    data.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "item";
      div.innerHTML = `
        <img src="${item.image}" alt="${item.title}" />
        <div>
          <strong>${item.title}</strong><br>
          Location: ${item.location}<br>
          Price: ₹${item.price}<br>
          Area: ${item.area} sq km<br>
        </div>
        <button class="edit-btn" onclick="showAddForm(${index}, '${category}')">Edit</button>
      `;
      container.appendChild(div);
    });
  });
}

window.onload = loadData;
