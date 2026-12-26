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
Body
    NavBar
    Route=/ => Feed
    Route=/login => Login
    Route=/connections => Connections
    Route=/profile => Profile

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
-Logout feature
-Get the feed and add the feed in the store
-Edit profile feature
-Show toast message on save of profile

- New page to see all my connections
-New page to see all my connection requests 
-Feature- Accept/reject connection requests

Remaining:
-Send/ignore the user card from the feed
-Signup new user
-E2ETesting

#Deployment
-Signup on AWS
-Launch Instance
-chmod 400 <secret>.pem
-ssh -i "devConnect-secret.pem" ubuntu@ec2-65-0-122-174.ap-south-1.compute.amazonaws.com
-Install node version same as the one you are using in your local system(22.16.0 in my case)
-Git clone (both frontend and backend)
-Frontend
    -npm install(installs the dependencies)
    -npm run build
    -sudo apt update(to update the system)
    -sudo apt install nginx
    -sudo systemctl start nginx(command to start nginx)
    -sudo systemctl enable nginx
    -Copy code from dist(build files) to nginx http server which is located in (/var/www/html)
    -sudo scp -r dist/* /var/www/html
    -Enable port 80 
