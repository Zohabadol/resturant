import { Toastify } from "@/components/Toastify/Toastify";
import { publicRequest } from "@/utils/axios"
import { networkErrorHandeller, setToken } from "@/utils/helpers"

// call login api here 
export const handleLoginSubmit  = async(authValue)=>{ 
    try { 
         const result = await publicRequest.post("/api/login",authValue) 
         if(result.status ===200 || result.status === 201){
           
            Toastify.Success("Login successfully done")
            return result;
         }else{
            networkErrorHandeller("something went wrong")
         }
    } catch (error) { 
        networkErrorHandeller(error )
    }
}