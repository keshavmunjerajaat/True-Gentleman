const productContainer =
document.getElementById(
"productContainer"
);

if(productContainer){

products.forEach(product=>{

productContainer.innerHTML += `

<div class="product-card">

<img
src="${product.image}"
alt="${product.name}"
>

<h3>${product.name}</h3>

<p>${product.fabric}</p>

<h4>₹${product.price}</h4>

<select id="size-${product.id}">
<option>S</option>
<option>M</option>
<option>L</option>
<option>XL</option>
</select>

<button
onclick="addToCart(
products.find(
p=>p.id===${product.id}
),
document.getElementById(
'size-${product.id}'
).value
)"
>
Add To Cart
</button>

</div>

`;

});

}