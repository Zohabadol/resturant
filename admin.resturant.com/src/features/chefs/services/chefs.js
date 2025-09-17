import { Toastify } from "@/components/Toastify/Toastify";
import { publicRequest } from "@/utils/axios"
import { networkErrorHandeller, setToken } from "@/utils/helpers"
// call get chef submit api here 
export const fetchChefsApi =async()=>{
    try { 
         const result = await publicRequest.get("/api/chef") 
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
export const handleChefSubmit  = async(authValue)=>{ 
    try { 
         const result = await publicRequest.post("/api/chef",authValue) 
         if(result.status ===200 || result.status === 201){
            setToken(result.data.data.token);
            Toastify.Success("Chef Added successfully")
            return true;
         }else{
            networkErrorHandeller("something went wrong")
         }
    } catch (error) { 
        networkErrorHandeller(error )
    }
}
// show single chef api 
 export const showChefApi = async(chefId)=>{ 
        try { 
         const result = await publicRequest.get(`/api/chef/${chefId}`) 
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
    export const updateChefApi = async(chefId, chefValue)=>{ 
        try { 
         const result = await publicRequest.post(`/api/chef/${chefId}`,chefValue)   
         if(result.status ===200 || result.status === 201){
            Toastify.Success("Chef updated successfully")
            return true;
         } else{
            networkErrorHandeller("something went wrong")
         }
    } catch (error) { 
        networkErrorHandeller(error )
    }
}
// delete api 
    export const deleteChefApi = async(chefId)=>{ 
        try { 
         const result = await publicRequest.delete(`/api/chef/${chefId}`) 
         if(result.status ===200 || result.status === 201){
            Toastify.Success("Chef deleted successfully")
            return true;
         } else{
            networkErrorHandeller("something went wrong")
         }
    } catch (error) { 
        networkErrorHandeller(error )
    }
}