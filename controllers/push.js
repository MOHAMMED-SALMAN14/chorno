const mongoose = require('mongoose')
const usermodel = require('../models/usermodel')
const cookieparser = require('cookie-parser')
async function push(name,email,password,phone ,req,res){
  let userfind = await usermodel.findOne({
    email:email
  })
  if(userfind){
      let suc= req.flash("error","Already Have an Account please Login")
        res.redirect("/register/user")
  }else{
      let user = await usermodel.create({
        fullname:name,
        email:email,
        password:password,
        phone:phone,
        isAdmin:"No"
    })
    if(user){
        res.cookie("email",user.email)
        res.redirect("/home")
    }
  }
}

module.exports = push