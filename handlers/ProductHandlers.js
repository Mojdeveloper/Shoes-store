class ProductHandler {
    static dataList = new Array()

    static addData(Product) {
        this.dataList.push(Product)
    }

    static setData(list) {
        for (let data of list) {
            this.dataList.push(data)
        }
    }
    static getDataById(id) {
        return this.dataList.find((value) => value.id == id);
    }
    static getData() {
        return this.dataList
    }

    static createData() {
        let list = new Array()
        for (let index = 1; index <= 14; index++) {
            let product = new Product(index, "Fresh fowm X 860v" + index, this.random(150, 400), "src/images/shoes" + index + ".jpeg",1)
            list.push(product)
        }
        return list;
    }

    static random(min, max) {
        return Math.floor(Math.random() * (max - min + 1) + min)

    }
}