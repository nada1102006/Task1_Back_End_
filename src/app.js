// &&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&


const mongodb=require('mongodb')
const MongoClient=mongodb.MongoClient
const connectionUrl='mongodb://127.0.0.1:27017';

const dbname='Task1'

MongoClient.connect(connectionUrl,(error,res)=>{
  if(error){
    return console.log("ERROR HAS OCCURED")
  }
 console.log("ALL THINGS ARE PERFECT")
  const db=res.db('Task1')
   db.collection('Users').insertOne({
    name:"Nada Yasser",
    age:19,
    city:"fayoum"
  },(error,resp)=>{
    if(error){
        console.log("Can Not Take Data")
    }
    console.log(resp.insertedId)
  })
    db.collection('Users').insertOne({
    name:"Ali Ahmed",
    age:29,
    city:"cairo"
  },(error,resp)=>{
    if(error){
        console.log("Can Not Take Data")
    }
    console.log(resp.insertedId)
  })

db.collection('Members').insertMany([
    {
        name:"Nada",
        age:19,
        city:"Fayoum"
    },
     {
        name:"Ali",
        age:27,
        city:"Cairo"
    },
     {
        name:"Nancy",
        age:22,
        city:"Alex"
    },
     {
        name:"Hoda",
        age:27,
        city:"Fayoum"
    },
     {
        name:"Ahmed",
        age:30,
        city:"Mansoura"
    },
     {
        name:"Nora",
        age:27,
        city:"Cairo"
    },
     {
        name:"Mohammed",
        age:29,
        city:"Fayoum"
    },
     {
        name:"Ola",
        age:27,
        city:"Fayoum"
    },
     {
        name:"Islam",
        age:30,
        city:"Mansoura"
    },
     {
        name:"Fatema",
        age:27,
        city:"Fayoum"
    },

],(error,data)=>{
    if(error){
         console.log("ERROR")
    }
    console.log(data.insertedCount)
})


db.collection('Members').findOne({_id: mongodb.ObjectId('6939caec09eac07773efa746')},
(error,data)=>{
    if(error){
       console.log("ERROR")
    }
    console.log(data)
})

db.collection('Members').find({age:27}).limit(5).toArray((error,user)=>{
    if(error){
        console.log('unable To Insert Data')
    }
    console.log(user)
})


db.collection('Members').find({age:27}).limit(5).count((error,user)=>{
    if(error){
        console.log('unable To Insert Data')
    }
    console.log(user)
})

})
