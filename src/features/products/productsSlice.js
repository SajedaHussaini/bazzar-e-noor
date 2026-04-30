import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getProducts } from "./productsAPI";

export const fetchProducts= createAsyncThunk("products/fetchProducts",
    async()=>{
        return await getProducts();
    });

const productsSlice= createSlice({
    name:"products",
    initialState:{
        items: [],
        //idle means loading,success,failed, it is run for the first time
        status: "idle",
        error: null,
        category:"all",
        query:"",//it is the input of search that filter the data
        sort:"features",//it can have quantities like price-asc, price-desc,...
    },
    
    reducers:{
        setCategory(state, action){
            state.category= action.payload;
        },

        setQuery(state, action){
            state.query= action.payload;
        },

        setSort(state, action){
            state.sort= action.payload;
        },
    },

    extraReducers(builder) {
        builder.addCase(fetchProducts.pending, (state)=>{
            state.status= "loading";
            state.error= null;
        })
        .addCase(fetchProducts.fulfilled, (state, action)=>{
            state.status= "succeeded";
            state.items= action.payload;
        })
        .addCase(fetchProducts.rejected, (state, action)=>{
            state.status= "failed";
            state.error= action.error?.message || "Something went wrong";
        })
    }
})  

export const {setCategory, setQuery, setSort} = productsSlice.actions;
export default productsSlice.reducer;
