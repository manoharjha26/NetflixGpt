 import { useState, useRef } from "react"
import { formValidation } from "../utils/validation"
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
// import { USER_AVATAR } from "../utils/constants";
import { Auth } from "../utils/Firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/UserSlice"

const Login = () => {
  const disatech = useDispatch()
  const navigate = useNavigate()

  const [isLogin, setIsLogin] = useState(true) // ✅ true = Sign In, false = Sign Up
  const [errorMessage, setErrorMessage] = useState({}) // ✅ always object

  const emailRef = useRef(null)
  const passwordRef = useRef(null)
  const nameRef = useRef(null)

  // sign-up validation
  const handleValidationSignup = () => {
        // window.location.reload()
    const message = formValidation(
      emailRef.current.value,
      passwordRef.current.value,
      nameRef.current.value
    )
    setErrorMessage(message) // ✅ always set object

    if (message) return
    if (!isLogin) {
      createUserWithEmailAndPassword(Auth,
        emailRef.current.value,
        passwordRef.current.value,
      ).then((userCredential) => {
        const user = userCredential.user;
        updateProfile(user, {
          displayName: nameRef.current.value,
          photoURL: 'https://res.cloudinary.com/ddthlutz4/image/upload/v1753164266/IMG20250615071024_ialxqc.jpg'
        }).then(() => {
          const { uid, email, displayName, photoURL } = Auth.currentUser;
          disatech(addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL
          }))
        })
        console.log(user);
        setIsLogin(true) // ✅ switch back to Sign In after successful signup
      })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
    
          setErrorMessage(  errorMessage + errorCode )
        });
    }
  }

  // sign-in validation
  const signinValidation = () => {
        //  window.location.reload()
    const massages = formValidation(
      emailRef.current.value,
      passwordRef.current.value
    )
    setErrorMessage(massages)
    if (massages) return
    signInWithEmailAndPassword(Auth, 
      emailRef.current.value,
      passwordRef.current.value)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log(user);
        navigate("/browser")
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        setErrorMessage(errorCode + errorMessage);
        alert("user invalid")
      });
  }

  return (
    <div className="h-screen w-screen">
      <img
        alt="bg-image"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/0b0dad79-ad4d-42b7-b779-8518da389976/web/IN-en-20250908-TRIFECTA-perspective_0647b106-80e1-4d25-9649-63099752b49a_large.jpg"
        className="h-full w-full object-cover"
      />

      {isLogin ? (
        // ---------------- Sign In ----------------
        <div className="absolute inset-0 flex justify-center items-center">
          <div className="w-[400px] bg-black/70 p-8 rounded-md">
            <h1 className="font-bold text-2xl text-white mb-6">Sign In</h1>
            <form onSubmit={(e) => {e.preventDefault()}} className="flex flex-col gap-4 text-white">
              <input
                ref={emailRef}
              
                className="h-12 rounded-sm px-2 bg-gray-800 focus:outline-none"
                placeholder="Email or mobile number"
                required
              />
              {errorMessage?.email ?(<span>{errorMessage.email}</span>):("")}

              <input
                ref={passwordRef}
                type="password"
                className="h-12 rounded-sm px-2 bg-gray-800 focus:outline-none"
                placeholder="Password"
                required
              />
               

              <button
                onClick={signinValidation}
            
                type="submit"
                className="font-bold h-12 bg-orange-700 rounded-md mt-4"
              >
                Sign In
              </button>

              <h1 className="text-center font-bold">{errorMessage ? (  "OR"):(<span className="text-red-600">put the current email </span>
)}</h1>

              <button type="button" className="font-bold h-12 bg-slate-800 rounded-md">
                Use a sign-in code
              </button>

              <div>
                <input className="size-5 text-xs" type="checkbox" /> Remember me
              </div>

              <div>
                New to Netflix?{" "}
                <button type="button" onClick={() => setIsLogin(false)} className="underline">
                  Sign up now
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        // ---------------- Sign Up ----------------
        <div className="absolute inset-0 flex justify-center items-center">
          <div className="w-[400px] bg-black/70 p-8 rounded-md">
            <h1 className="font-bold text-2xl text-white mb-6">Sign up</h1>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4 text-white">
              <input
                ref={nameRef}
                type="text"
                className="h-12 rounded-sm px-2 bg-gray-800 focus:outline-none"
                placeholder="User name"
                required
              />
              {errorMessage?.name && <span>{errorMessage.name}</span>}

              <input
                ref={emailRef}
                type="email"
                className="h-12 rounded-sm px-2 bg-gray-800 focus:outline-none"
                placeholder="Email or mobile number"
                required
              />
              {errorMessage?.email && <span>{errorMessage.email}</span>}

              <input
                ref={passwordRef}
                type="password"
                className="h-12 rounded-sm px-2 bg-gray-800 focus:outline-none"
                placeholder="Password"
                required
              />
              {errorMessage?.password && <span>{errorMessage.password}</span>}

              <button
                onClick={handleValidationSignup}
                type="submit"
                className="font-bold h-12 bg-orange-700 rounded-md mt-4"
              >
                Sign Up
              </button>

              <h1 className="text-center font-bold">OR</h1>

              <button type="button" className="font-bold h-12 bg-slate-800 rounded-md">
                Use a sign-in code
              </button>

              <div>
                <input className="size-5 text-xs" type="checkbox" /> Remember me
              </div>

              <div>
                Already have an account?{" "}
                <button type="button" onClick={() => setIsLogin(true)} className="underline">
                  Sign in
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Login
