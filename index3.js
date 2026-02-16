const express=require("express");
const app=express();
app.use(express.json()); //to read JSON body

//in memory array(acts like DB)
let users=[
    {id:1,name:"ali",age:25},
    {id:2,name:"sars",age:22}
];
app.post("/users",(req,res)=>{
    const newUser={
        id:users.length+1,
        name:req.body.name,
        age:req.body.age
    };
    users.push(newUser);
    res.send(newuser);
});
app.get("/users",(req,res)=>{
    res.send(users);
});
app.get("/users/:id",(req,res)=>{
    const user=users.find(u=>u.id==req.params.id);
    if(!user) return res.status(404).send("user not found");
    res.send(user);
});
//update
app.put("/users/:id",(req,res)=>{
    const user=users.find(u=>u.id==req.params.id);
    if(!user) return res.status(404).send("user nont found");
    user.name=req.body.name;
    user.age=req.body.age;
    res.send(user);
});

//delete
app.delete("/users/:id",(req,res)=>{
    users=users.filter(u=>u.id!=req.params.id);
    res.send("user deleted");
});

app.listen(3000,()=>{
    console.log("server running on port 3000");
}); 
//comitt