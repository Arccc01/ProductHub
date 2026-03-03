import instance from '../../api/axiosconfig'
import { loadproduct,updateProduct,deleteProduct } from '../reducers/productSlice'

export const asyncLoadProducts = ()=>async(dispatch,getState) =>{
    try {
       const {data}  = await instance.get('/products')
       dispatch(loadproduct(data))
    } catch (err) {
       console.error(err) 
    }
}

export const asyncCreateProduct = (product)=>async(dispatch,getState)=>{
    try {
       await instance.post('/products',product)
       dispatch(asyncLoadProducts())
    } catch(err){
         console.error(err)
    }
}
export const asyncUpdateProduct = (id,product)=>async(dispatch)=>{
    try {
       const { data } = await instance.patch(`/products/${id}`, product);
       dispatch(updateProduct(data));
    } catch(err){
         console.error(err)
    }
}
export const asyncDeleteProduct = (id)=>async(dispatch)=>{
    try {
       await instance.delete(`/products/${id}`)
       dispatch(deleteProduct(id))
    } catch(err){
         console.error(err)
    }
}