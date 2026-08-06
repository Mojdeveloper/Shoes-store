let loadData = () => {
    let holder = document.getElementById("section-items")
    ProductHandler.getData().forEach((product, index) => {
        if (index < 6) {
            holder.innerHTML += `<a href="item.html?id=${product.id}">
                <div class="item">
                    <img src="src/images/shoes${product.id}.jpeg" width="100%">
                    <div class="info-item">
                        <h3>Fresh fowm X 860v${product.id} <span style="float: right;font-size: 14px; ">$${product.price}</span></h3>
                        <h5 style="float: left;">Men's Running</h5>
                    </div>
                </div>
            </a>`

        }
    })
}