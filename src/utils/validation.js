export const formValidation=(email,password,name)=>{
  //   
const isEmailvalidation= /^[a-zA-Z0-9._:$!%-]+@[a-zA-Z0-9.-]+.[a-zA-Z]$/.test(email)
 
 const isPasswordvalidation =  /^(?=.*?[A-Za-z])(?=.*?[0-9]).{6,}$/.test(password) 
 const isNameValidatio=/^[a-zA-Z]/.test(name)
 if(!isEmailvalidation) return  "email is invalid"
  if(!isPasswordvalidation) return  "incorrect password"
  if(!isNameValidatio)return 'name invalid'
    return  null
}
// export const formValidation = (email, password) => {
//   // Email validation
//   const isEmailValid = /^[a-zA-Z0-9._:$!%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

//   // Password validation (min 6 chars, at least one letter and one number)
//   const isPasswordValid = /^(?=.*?[A-Za-z])(?=.*?[0-9]).{6,}$/.test(password);

//   if (!isEmailValid) {
//     alert("❌ Email is invalid");
//     return false;
//   }

//   if (!isPasswordValid) {
//     alert("❌ Password must be at least 6 characters and contain letters & numbers");
//     return false;
//   }

//   // ✅ Passed validation
//   return true;
// };
