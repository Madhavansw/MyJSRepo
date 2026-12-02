 const _ob = {
    id: 100,
    name: "John",
    age: 30,
    address: {
        street: "123 Main St",
        city: "Anytown",
        state: "CA"
    }
}

 const _res_obj_user = {..._ob, age:100, address: {..._ob.address, city:"New City"}};
 console.log(`result object: ${_res_obj_user}`);
 console.log(`result object: ${JSON.stringify(_res_obj_user, null, 2)}`);
 console.dir(_res_obj_user, { depth: null });