let loadData = () => {
    let holder = document.getElementById("table-holder")
    BasketDb.load().forEach((product, index) => {
        debugger
        holder.innerHTML += `<tr id="basket-item-${product.id}">
                    <td style="width: 200px;"><img src="src/images/shoes${product.id}.jpeg" width="150px"></td>
                    <td>
                        <h2>Fresh fowm X 860v${product.id}</h2>
                        <h3 >${product.price}$</h3>
                    </td>
                    <td>
                        <h3 id="qty${product.id}">${product.qty}</h3>
                    </td>
                    <td style="width: 25px;">
                    <input type="button" class="btn-basket" value="+" onclick="increaseQTY(${product.id})"/>
                    <br/>
                    <input type="button" class="btn-basket" value="-" onclick="decreaseQTY(${product.id})"/>
                </td>
                </tr>`

    })
}

increaseQTY = (id) => {
    let result = BasketDb.increaseQTY(id);
    if (result > 0) {
        document.getElementById("qty" + id).innerText = result;
    }
}

decreaseQTY = (id) => {
    let result = BasketDb.decreaseQTY(id);
    if (result > 0) {
        document.getElementById("qty" + id).innerText = result;
    } else {
        document.getElementById("basket-item-" + id).remove();
        
    }
}