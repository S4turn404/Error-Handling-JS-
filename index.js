try {
    let result = 10/0
    console.log(result)
}

catch(error) {
    console.error("There is a HUGEEE horrible massive error, this is bad CODE", error.messege)
}

finally {
    console.log("hello")
}