import toast from "react-hot-toast";

export const useAuth = () => {
    // functions for auth
    // register, login, logout, currentUser
    // return for all function and state in the hook

    const register = ({userData})=> {
       //busisniss logic
       //read an vailedation
       //1-not null
       if(!userData.name || !userData.email || !userData.password || !userData.confirmPassword){
        toast.error("please fill all input fileds")
        return
       }
       //2-invailed data
       if(userData.name.length <=3 || userData.name.length >=15 )
        {toast.error("Your name must be up 3 char and less 20 char")
        return
       }
       const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
       if(!emailRegex.test(userData.email)){
        toast.error("inviled email")
        return
       }

       const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
       if(!passwordRegex.test(userData.password)){
        toast.error("invailed password")
        return


       }

       if(userData.password !=userData.confirmPassword){
        toast.error("Your password do not match")
        return
       }
    };

    const login=()=>{
         toast.success("Login Successfully!");
    };

    return { register,login };
};
