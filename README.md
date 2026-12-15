#DevTinder

-Create a vite+react application
-Remove unnecessary code
-Create a Hello World app
-Install tailwind css
-Install daisy UI
-Add navbar component to App.jsx
-Create a NavBar.jsx seperate Component files
-Install react router dom
-Create BrowserRouter > Routes > Route=/Body > RouteChildren
-Create an Outlet in your Body Component
-Create a footer

-Create Login Page
-Install axios
-CORS- Install cors in backend=> add middleware to with configurations: origin,
credentials:

-install react-redux + @reduxjs/toolkit
-configureStore => Provider => createSlice => add reducer to the store
-add redux devtools in your chrome
-login and see if your data is coming properly in the store
-NavBar should update as soon as the user logs in 
-Refactor our code to add constants file + create a component folder

-You should not be able to access other routes without login
-If token is not present, redirect user to the login page

Body
    NavBar
    Route=/ => Feed
    Route=/login => Login
    Route=/connections => Connections
    Route=/profile => Profile