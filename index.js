// yh link hai html se tou yahan receive karna hai
  import myName from "./app.js"
  console.log(myName) 
  
  // function receive
import  { sub, multi,sum } from "./app.js"
sum(2,2)
sum(9,0)
sub(5,9)
multi(5,6)
console.log( myName, sum , sub , multi)

// CLASSES are the blueprints to create obj
class saylaniFoam{
  fill(Fname , Lname , course , email , cnic){
  this.Fname = Fname
  this.Lname = Lname 
  this.course = course
  this.email = email
  this.cnic = cnic
}
submitted(){
console.log("foam submit")
}
cancelled(){
  console.log("foam cancel")
}
}
let alishba = new saylaniFoam()
let anosha = new saylaniFoam()
alishba.submitted()
anosha.cancelled()
alishba.fill("alishba")
anosha.fill("anosha")