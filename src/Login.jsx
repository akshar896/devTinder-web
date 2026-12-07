import React from 'react'
import {useState} from 'react'
import axios from "axios"
const Login = () => {
  const [emailId,setEmailId]=useState("");
  const [password,setPassword]=useState(""); 
  const handleLogin=async()=>{
    try{
        const res= await axios.post("http://localhost:3000/login",{
            emailId,
            password
        },{
            withCredentials:true
        })
    }
    catch(err){

    }
  }
  return (
    <div className="flex justify-center mt-10">

            <div className="card bg-base-300 w-96 shadow-xl">

                <div className="card-body">

                    <h2 className="card-title justify-center">
                        Login
                    </h2>
                    <span>EmailId:{emailId}</span>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={emailId}
                        onChange={(e)=>setEmailId(e.target.value)}
                        className="input input-bordered"
                    />

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        className="input input-bordered mb-3"
                    />

                    <button className="btn btn-primary " onClick={handleLogin}>
                        Login
                    </button>

                </div>

            </div>

        </div>
  )
}

export default Login

// # CORS & Cookie Handling (React + Node.js)

// ## 1. What is CORS?

// CORS (Cross-Origin Resource Sharing) is a browser security mechanism that controls communication between different origins.

// Example:
// - Frontend: `http://localhost:5173`
// - Backend: `http://localhost:3000`

// Different ports mean different origins.

// ## 2. Installing CORS

// ```bash
// npm install cors
// ```

// ## 3. Backend Configuration (app.js)

// ```javascript
// const cors = require("cors");

// app.use(cors({
//     origin: "http://localhost:5173",
//     credentials: true
// }));
// ```

// **Why these properties?**

// - `origin`: Specifies which frontend is allowed to access the backend.
// - `credentials: true`: Allows credentialed cross-origin requests, including cookies.

// **Important:**

// ```javascript
// app.use(cors());
// ```

// By default, this allows all origins using `Access-Control-Allow-Origin: *`.

// However, wildcard `*` cannot be used for credentialed requests. Therefore, we specify the exact frontend origin when using cookies.

// ## 4. Frontend Configuration (Axios)

// Inside `handleLogin`:

// ```javascript
// const res = await axios.post(
//     "http://localhost:3000/login",
//     {
//         emailId,
//         password
//     },
//     {
//         withCredentials: true
//     }
// );
// ```

// **Why `withCredentials: true`?**

// - Allows existing cookies to be sent with cross-origin requests.
// - Allows the browser to accept cookies from cross-origin responses, subject to cookie policies.

// ## 5. Setting Cookies in Backend

// After successful login:

// ```javascript
// res.cookie("token", jwtToken, {
//     httpOnly: true,
//     secure: false,
//     sameSite: "lax"
// });
// ```

// - `httpOnly`: Prevents JavaScript from accessing the cookie.
// - `secure`: Controls whether HTTPS is required.
// - `sameSite`: Controls cross-site cookie sending behaviour.

// ## 6. Complete Authentication Flow

// 1. User clicks Login.
// 2. Axios sends email and password to the backend.
// 3. Backend validates credentials.
// 4. Backend generates a JWT token.
// 5. Backend sends the JWT through `res.cookie()`.
// 6. Axios `withCredentials: true` and backend `credentials: true` enable cross-origin cookie handling.
// 7. Browser stores the cookie if its security policies are satisfied.

// ## 7. Debugging Cookies

// Use Chrome DevTools:

// 1. Open Network tab.
// 2. Click Login.
// 3. Select the `/login` request.
// 4. Check Response Headers for `Set-Cookie`.
// 5. Check Application → Cookies to verify storage.
// 6. Check browser warnings if the cookie is blocked.

// **Note:** CORS configuration does not create cookies. The backend creates cookies; CORS and Axios configurations enable cross-origin cookie handling.

// ## Quick Revision

// | Property | Location | Purpose |
// |---|---|---|
// | `origin` | Backend | Specifies allowed frontend |
// | `credentials: true` | Backend | Allows credentialed CORS requests |
// | `withCredentials: true` | Frontend | Enables cross-origin credentials |
// | `res.cookie()` | Backend | Creates/sends the cookie |

// **Remember:** For cookie-based authentication across different origins, configure both frontend and backend correctly. Wildcard `*` cannot be combined with credentialed CORS requests.