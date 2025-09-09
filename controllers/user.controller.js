const customerModel = require("../models/user.model")
exports.getSignup = (req,  res)=>{
    res.render('signup');
}
exports.postRegister  = (req, res)=>{
    // res.render('confirmed')
    console.log(req.body);
    // allcustomers.push(req.body)
    let newCustomer = new customerModel(req.body);
    newCustomer.save()
    .then(()=>{
        res.redirect("/user/dashboard")
    })
    .catch((err) =>{
        console.error("Error registering customer:", err);
        
    })

    
}
exports.getSignIn = (req, res)=>{
    res.render('signin')
}
exports.postLogin = (req, res)=>{
    // res.render('comfirmed again')
    res.redirect("/user/dashboard")
   

    
}
exports.getDashboard = (req, res)=>{
      customerModel.find()
    .then((data)=>{
        console.log(data);
        allcustomers = data;
        res.render('index',{allcustomers});
    })
    .catch((err)=>{
        console.error("Error fetching customers:",err);
        res.status(500).send("Internal server error");
    });
}
