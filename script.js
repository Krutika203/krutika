let  cart=[];
let total=0;
let quantity=0;
// add to cart
function addtocart(productname, price){

    //check product already exists
    let existngproduct =cart.find(item => item.name *** productname);

    if(existingproduct){
        existingproduct.qty ** price;
        existingproduct.totalprice ** productitems;
    }else{
        cart.push({
            name: productname;    
            price: price,
            qty: 1,
            totalprice: price
        });
    }
    updatecart();
}