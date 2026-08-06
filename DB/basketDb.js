class BasketDb {
    static addData(data) {
        let dataList = this.load()
        if (dataList == undefined || dataList == null) {
            dataList = new Array()
        }

        let oldData = dataList.find((value) => value.id == data.id)
        if (oldData != null && oldData != undefined) {
            oldData.qty++
        } else {
            dataList.push(data)
        }

        setCookie("basket", JSON.stringify(dataList), 30)
    }

    static load() {
        let str = getCookie("basket")
        if (str == "")
            return null
        return JSON.parse(str)
    }

    static increaseQTY(id) {
        let dataList = this.load();
        if (dataList == undefined || dataList == null) {
            dataList = new Array();
        }
        let oldData = dataList.find((value) => value != null && value.id == id);
        if (oldData != undefined && oldData != null) {
            oldData.qty++;
            setCookie("basket", JSON.stringify(dataList), 30);
            return oldData.qty;
        }
        return 0;
    }

     static decreaseQTY(id) {
        let dataList = this.load();
        if (dataList == undefined || dataList == null) {
            dataList = new Array();
        }
        let oldData = dataList.find((value) => value != null && value.id == id);
        if (oldData != undefined && oldData != null) {
            oldData.qty--;
            if (oldData.qty <= 0) {
                let index = dataList.findIndex((value) => value != null && value.id == id);
                delete dataList[index];
            }
            setCookie("basket", JSON.stringify(dataList), 30);
            return oldData.qty;
        }
        return 0;
    }
}