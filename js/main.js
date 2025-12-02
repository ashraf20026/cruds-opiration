/*Select Elements*/
const productName = document.getElementById("productName");
const productCategory = document.getElementById("productCategory");
const productPrice = document.getElementById("productPrice");
const productDescription = document.getElementById("productDescription");

const btnUpdate = document.getElementById("Update");
const btnAdd = document.getElementById("Add");

/*   Variables*/
let productContainer = [];
let currentIndex = -1;

/* Load LocalStorage Data*/
if (localStorage.getItem("localData") !== null) {
    productContainer = JSON.parse(localStorage.getItem("localData"));
    displayData(productContainer);
}

/*   Add Product*/
function addProduct() {
    if (validateProductName() && validateProductPrice() && validateProductCategory()) {
        const product = {
            productName: productName.value,
            productCategory: productCategory.value,
            productPrice: productPrice.value,
            productDescription: productDescription.value,
        };

        productContainer.push(product);
        localStorage.setItem("localData", JSON.stringify(productContainer));

        displayData(productContainer);
        clearForm();
    } else {
        alert("Enter valid data in all required fields");
    }
}

/*   Clear Form*/
function clearForm() {
    productName.value = "";
    productCategory.value = "";
    productPrice.value = "";
    productDescription.value = "";

    btnUpdate.classList.add("d-none");
    btnAdd.classList.remove("d-none");

    /* remove validation classes from all inputs*/
    productName.classList.remove("is-valid","is-invalid");
    productCategory.classList.remove("is-valid","is-invalid");
    productPrice.classList.remove("is-valid","is-invalid");
    productDescription.classList.remove("is-valid","is-invalid");

    currentIndex = -1;
}

/*   Display Data*/
function displayData(list) {
    let rows = "";
    list.forEach((item, i) => {
        rows += `
        <tr>
            <td>${i}</td>
            <td>${item.productName}</td>
            <td>${item.productCategory}</td>
            <td>${item.productPrice}</td>
            <td>${item.productDescription}</td>
            <td><button onclick="editProduct(${i})" class="btn btn-outline-warning btn-sm">Update</button></td>
            <td><button onclick="deleteProduct(${i})" class="btn btn-outline-info btn-sm">Delete</button></td>
        </tr>
        `;
    });
    document.getElementById("myTable").innerHTML = rows;
}

/*   Delete Product*/
function deleteProduct(index) {
    productContainer.splice(index, 1);
    localStorage.setItem("localData", JSON.stringify(productContainer));
    displayData(productContainer);
}

/*   Edit Product*/
function editProduct(index) {
    currentIndex = index;

    const product = productContainer[index];

    productName.value = product.productName;
    productCategory.value = product.productCategory;
    productPrice.value = product.productPrice;
    productDescription.value = product.productDescription;

    btnUpdate.classList.replace("d-none", "d-inline-block");
    btnAdd.classList.add("d-none");
}

/*   Save Update*/
function saveUpdate() {
    if (currentIndex > -1 && validateProductName() && validateProductPrice() && validateProductCategory()) {
        productContainer[currentIndex] = {
            productName: productName.value,
            productCategory: productCategory.value,
            productPrice: productPrice.value,
            productDescription: productDescription.value,
        };

        localStorage.setItem("localData", JSON.stringify(productContainer));
        displayData(productContainer);
        clearForm();
    } else {
        alert("Enter valid data in all required fields before updating");
    }
}

/*   Search Products*/
function SearchByName(text) {
    const results = productContainer.filter(p => p.productName.toLowerCase().includes(text.toLowerCase()));
    displayData(results);
}

/*   Validate Product Name*/
function validateProductName() {
    const regx = /^[A-Z][a-z]{2,15}$/;
    productName.classList.remove("is-valid", "is-invalid");

    if (regx.test(productName.value)) {
        productName.classList.add("is-valid");
        return true;
    } else {
        productName.classList.add("is-invalid");
        return false;
    }
}

/*   Validate Product Price (100-1000)*/
function validateProductPrice() {
    const regx = /^(?:[1-9][0-9]{3}|10000)$/;
    productPrice.classList.remove("is-valid", "is-invalid");

    if (regx.test(productPrice.value)) {
        productPrice.classList.add("is-valid");
        return true;
    } else {
        productPrice.classList.add("is-invalid");
        return false;
    }
}

/*   Validate Product Category*/
function validateProductCategory() {
    const regx = /^[A-Za-z\s]{3,30}$/;
    productCategory.classList.remove("is-valid", "is-invalid");

    if (regx.test(productCategory.value)) {
        productCategory.classList.add("is-valid");
        return true;
    } else {
        productCategory.classList.add("is-invalid");
        return false;
    }
}
