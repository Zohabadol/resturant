import { Toastify } from "@/components/Toastify/Toastify";
import { publicRequest } from "@/utils/axios"
import { networkErrorHandeller, setToken } from "@/utils/helpers"
// call get chef submit api here 
export const fetchCookApi =async()=>{
    try { 
         const result = await publicRequest.get("/api/cook") 
         if(result.status ===200 || result.status === 201){
            return result.data.data;
         } else{
            networkErrorHandeller("something went wrong")
         }
    } catch (error) { 
        networkErrorHandeller(error )
    }
}
// call chef submit api here 
export const handleCookSubmit  = async(authValue)=>{ 
    try { 
         const result = await publicRequest.post("/api/cook",authValue) 
         if(result.status ===200 || result.status === 201){
            setToken(result.data.data.token);
            Toastify.Success("Cook Added successfully")
            return true;
         }else{
            networkErrorHandeller("something went wrong")
         }
    } catch (error) { 
        networkErrorHandeller(error )
    }
}
// show single chef api 
 export const showCookApi = async(cookId)=>{ 
        try { 
         const result = await publicRequest.get(`/api/cook/${cookId}`) 
         if(result.status ===200 || result.status === 201){
            return result.data.data;
         } else{
            networkErrorHandeller("something went wrong")
         }
    } catch (error) { 
        networkErrorHandeller(error )
    }
}
// update api 
    export const updateCookApi = async(cookId, cookValue)=>{ 
        try { 
         const result = await publicRequest.post(`/api/cook/${cookId}`,cookValue)   
         if(result.status ===200 || result.status === 201){
            Toastify.Success("Cook updated successfully")
            return true;
         } else{
            networkErrorHandeller("something went wrong")
         }
    } catch (error) { 
        networkErrorHandeller(error )
    }
}
// delete api 
    export const deleteCookApi = async(chefId)=>{ 
        try { 
         const result = await publicRequest.delete(`/api/cook/${chefId}`) 
         if(result.status ===200 || result.status === 201){
            Toastify.Success("Cook deleted successfully")
            return true;
         } else{
            networkErrorHandeller("something went wrong")
         }
    } catch (error) { 
        networkErrorHandeller(error )
    }
}