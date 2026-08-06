let loadData = () => {
    let id = getParameterByName("id")
    let item = ProductHandler.getDataById(id)
    document.getElementById('product-image').src = item.image
    document.getElementById('product-title').innerText = item.title
    document.getElementById('product-price').innerText = item.price


}

let addToBasket = () => {
    let id = getParameterByName("id")
    let item = ProductHandler.getDataById(id)
    BasketDb.addData(item)

}