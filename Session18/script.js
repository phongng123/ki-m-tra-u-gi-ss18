let form = document.getElementById("product-form");
let tbody = document.getElementById("product-tbody");

let codeInput = document.getElementById("product-code");
let nameInput = document.getElementById("product-name");
let priceInput = document.getElementById("product-price");

let listProduct = [
    {code:"SP001", name:"Laptop Dell XPS 15", price:25000000},
    {code:"SP002", name:"iPhone 15 Pro Max", price:32900000},
    {code:"SP003", name:"Samsung Galaxy S24 Ultra", price:28900000},
    {code:"SP004", name:"Tai nghe AirPods Pro 2", price:5990000},
    {code:"SP005", name:"Bàn phím cơ Logitech MX Keys", price:2990000},
    {code:"SP006", name:"Chuột Logitech MX Master 3", price:2490000},
    {code:"SP007", name:"Màn hình Dell UltraSharp U2720Q", price:12900000},
    {code:"SP008", name:"MacBook Pro 14 M3", price:45900000},
    {code:"SP009", name:"iPad Pro 12.9 M2", price:28900000},
    {code:"SP010", name:"Loa JBL Flip 6", price:3990000}
];
let page = 1;
let limit = 5;

form.addEventListener("submit", function(e){
    e.preventDefault();

    let code = codeInput.value.trim();
    let name = nameInput.value.trim();
    let price = Number(priceInput.value);

    if(code === ""){
        alert("Mã sản phẩm không được để trống!");
        return;
    }

    for(let i = 0; i < listProduct.length; i++){
        if(listProduct[i].code === code){
            alert("Mã sản phẩm đã tồn tại!");
            return;
        }
    }

    if(name === ""){
        alert("Tên sản phẩm không được để trống!");
        return;
    }

    if(name.length < 3){
        alert("Tên sản phẩm phải có ít nhất 3 ký tự!");
        return;
    }

    if(priceInput.value === ""){
        alert("Giá sản phẩm không được để trống!");
        return;
    }

    if(price < 1000){
        alert("Giá sản phẩm phải là số dương và tối thiểu 1,000 đ!");
        return;
    }

    let product = {
        code: code,
        name: name,
        price: price
    };

    listProduct.push(product);

    alert("Thêm sản phẩm thành công!");

    form.reset();

    showProduct();
});

function showProduct(){

    tbody.innerHTML = "";

    let start = (page - 1) * limit;
    let end = start + limit;

    let data = listProduct.slice(start, end);

    for(let i = 0; i < data.length; i++){

        let tr = document.createElement("tr");

        tr.innerHTML = `
        <td>${start + i + 1}</td>
        <td>${data[i].code}</td>
        <td>${data[i].name}</td>
        <td>${data[i].price.toLocaleString("vi-VN")} đ</td>
        <td>
            <div class="action-buttons">
                <button class="btn-edit">Sửa</button>
                <button class="btn-delete" onclick="deleteProduct(${start + i})">Xóa</button>
            </div>
        </td>
        `;

        tbody.appendChild(tr);
    }

    if(listProduct.length === 0){
        tbody.innerHTML = `
        <tr>
            <td colspan="5">Chưa có sản phẩm</td>
        </tr>
        `;
    }

    showPagination();
}

function deleteProduct(index){

    let check = confirm("Bạn có chắc muốn xóa không?");

    if(!check) return;

    listProduct.splice(index,1);

    showProduct();
}

function showPagination(){

    let old = document.getElementById("pagination");

    if(old){
        old.remove();
    }

    let totalPage = Math.ceil(listProduct.length / limit);

    if(totalPage <= 1) return;

    let div = document.createElement("div");
    div.id = "pagination";
    div.style.marginTop = "20px";
    div.style.textAlign = "center";

    for(let i = 1; i <= totalPage; i++){

        let btn = document.createElement("button");

        btn.innerText = i;
        btn.style.margin = "5px";
        btn.style.padding = "6px 12px";

        btn.onclick = function(){
            page = i;
            showProduct();
        };

        div.appendChild(btn);
    }

    document.querySelector(".table-section").appendChild(div);
}

showProduct();