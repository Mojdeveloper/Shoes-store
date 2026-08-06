window.onload = () => {

    localStorage.clear() 
    let dataList = ProductDb.load()
    if (dataList == null) {
        
        dataList = ProductHandler.createData()
        ProductDb.save(dataList)
    }
    ProductHandler.setData(dataList)
    console.log("FULL DATA LIST:", dataList)
    console.log("FIRST ITEM:", dataList[0])
    loadData()
    
}




getParameterByName = (name, url = window.location.href) => {
    name = name.replace(/[\[\]]/g, '\\$&');
    var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

