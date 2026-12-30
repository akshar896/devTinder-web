import { BrowserRouter,Routes,Route} from "react-router-dom"
import Login from "./components/Login"
import Connections from "./components/Connections"
import Requests from "./components/Requests"
import Profile from "./components/Profie"
import Body from "./components/Body"
import Feed from "./components/Feed"
import UserAbout from "./components/UserAbout"
import { Provider } from "react-redux"
import appStore from "./utils/appStore"
function App() {
  return (
    <>
    <Provider store={appStore}>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Body />} >
        <Route path="/" element={<Feed />}/>
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/connections" element={<Connections />} />
        <Route path="/requests" element={<Requests />} />
        <Route path="/about" element={<UserAbout />} />
      </Route>
    </Routes>
    </BrowserRouter>
    </Provider>
    </>
  )
}

export default App

//relative z-[any number]..if you want your navbar dropdown to not get hide in 
//feed so in navbar class name you set relative z-[to a number > than which is set
// in your feed class name]
//In this lecture we built the User cards, feed page and how to access users in the
//user card by props concept...
