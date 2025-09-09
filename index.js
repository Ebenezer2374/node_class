// console.log('I am up and running');
const express = require('express')
const app =express()
// const port = 5196
const dotenv = require("dotenv")
const ejs = require('ejs')
app.set('view engine', 'ejs')
const mongoose = require('mongoose')
dotenv.config()
const customerRouter = require("./routes/user.route")
app.use(express.urlencoded({extended: true}))
// let URI ="mongodb+srv://ebenezerishola2:MfOrYncOwjCAEz8v@cluster0.wy79wpe.mongodb.net/jumia_db?retryWrites=true&w=majority&appName=Cluster0"
const URI = process.env.URI
mongoose.connect(URI)
.then(()=>{
    console.log('connected to Mongodb'); 
})
.catch((err)=>{
    console.error("MongoDB connection error:", err);
    
});
let allcustomers = [];
// const bodyparser = require("body-parser")
// app.use(bodyparser.urlencoded({extended: true}))
// require ('ejs')
// const customerRouter = require("./routes/user.route")
app.use("/user", customerRouter)
const port = process.env.PORT || 5196;
app.listen(port, ()=>{
    console.log(`Server is running on http://localhost:${port}`);
    
});
// const nigerianpresiidents = [
//     {name: 'Nnamdi Azikiwe', term: '1963-1966'},
//     {name: 'major General Johnson Aguiyi-Ironsi', term: '1966'},
//     {name: 'Shehu Shaqari', term: '1979-1983'}
// ]
                                                                                                    


// let customerSchema = mongoose.Schema({
//     fullname:{type: String, required: true},
//     email:{type: String, required: true},
//     password:{type: String, required: true},
//     address:{type: String, required: true},
//     phonenumber:{type: String, required: true},
// })

// let customerModel = mongoose.model("customer", customerSchema);

// app.get('/', (request, response)=>{
//     console.log('slash accessed');
//     response.send('Hello world')
    
// })

// app.get('/users', (req, res)=>{
//     res.send(nigerianpresiidents)
// })

// app.get('/html', (req, res)=>{
//     res.sendFile(`${__dirname}/test.html`)
//     // console.log(__dirname);
    
// })

// app.get('/dashboard', (req, res)=>{
//       customerModel.find()
//     .then((data)=>{
//         console.log(data);
//         allcustomers = data;
//         res.render('index',{allcustomers});
//     })
//     // res.rerouter.get('/signin', userController.getSignin);nder('index',{name: "Ebenezer"})
// })
// app.get('/signup', (req, res)=>{
//     res.render('signup')
// })
// app.post('/signup', (req, res)=>{
//     // res.render('confirmed')
//     console.log(req.body);
//     // allcustomers.push(req.body)
//     let newCustomer = new customerModel(req.body);
//     newCustomer.save()
//     .then(()=>{
//         res.redirect("/dashboard")
//     })
//     .catch((err) =>{
//         console.error("Error registering customer:", err);
        
//     })

    
// })
// app.get('/signin', (req, res)=>{
//     res.render('signin')
// })
// app.post('/signin', (req, res)=>{
//     res.render('comfirmed again')
// })





