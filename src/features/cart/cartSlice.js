import { createSlice, nanoid } from "@reduxjs/toolkit";

const cartSlice= createSlice({
    name: "cart",
    initialState: {
        items:[]
    },

    reducers:{
        addToCart: {
            reducer(state, action){
                const p= action.payload;
                const existing= state.items.find((x)=> x.productId === p.productId)

                if(existing){
                    existing.qty += 1;
                }
                else{
                    state.items.push(p);
                }
            },
            //prepare always perform or run before reducer, it is for changing the payload
            prepare(product){
                return{
                    payload:{
                        //in react redux nano itself gives id for our items or product
                        id: nanoid(),
                        productId: product.id,
                        title: product.title,
                        price: product.price,
                        image: product.image,
                        qty:1
                    }
                }
            }
        },
        
        removeFromCart (state, action){
            const id= action.payload;
            state.items= state.items.filter((x)=> x.id !== id)
        },
        //incQty: means increment quantity
        incQty (state, action){
            const id= action.payload;
            const item= state.items.find((x)=> x.id == id)
            if(item)
                item.qty +=1;
        },
        //decQty: means decrement quantity
        decQty (state, action){
            const id= action.payload;
            const item= state.items.find((x)=> x.id == id)
            if(!item)
                return;
            item.qty -=1;

            if(item.qty <=0){
                state.items= state.items.filter((x)=> x.id !== id)
            }
        },
        clearCart (state, action){
            state.items= [];
        },
    }
})

export const {addToCart, removeFromCart, incQty, decQty, clearCart }= cartSlice.actions;
export default cartSlice.reducer;

export const selectCartCount= (state)=> state.cart.items.reduce((sum, x)=> sum+ x.qty, 0);
export const selectCartTotal= (state)=> state.cart.items.reduce((sum, x)=> sum+ x.price * x.qty, 0);
