const arr = [2, 6, 8, 9, 4];
arr.forEach((element, index, array) => {
    if (element < 5) {
        console.log("Element:", element);
        console.log("Index:", index);
    }
});