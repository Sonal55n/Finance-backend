const express=require("express");
const bodyParser=require("body-parser");
const db = require("./db.js");
const cors = require("cors");

const multer = require("multer");
const path = require("path");

// Storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Folder to store uploaded images
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  }
});

const upload = multer({ storage: storage });



const app=express();
app.use(cors());
app.use("/uploads", express.static("uploads"));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());


app.post("/jobposting",(req,res)=>{
    const {hrname,company,role,requirement,package,brief_detail}=req.body;

    const query_job="INSERT INTO `jobposting` (hrname,company,role,requirement,package,brief_detail) VALUES(?,?,?,?,?,?)";
    db.query(query_job,[hrname,company,role,requirement,package,brief_detail],(err,result)=>{
        if(err){
            res.send("<p>error occur</p>");
        }
        res.send("<h1> job listed sucessfully. ");
    })
})

app.post("/Apply", upload.single("image"), (req, res) => {
    const { name, email, phone, qualification } = req.body;
    const image = req.file ? req.file.filename : null;

    const query_apply = "INSERT INTO `apply` (name, email, phone, qualification, image) VALUES (?, ?, ?, ?, ?)";
    db.query(query_apply, [name, email, phone, qualification, image], (err, result) => {
        if (err) {
            console.log(err);
            return res.send("<p>Error occurred</p>");
        }
        res.send("<h1>Your application has been submitted successfully.</h1>");
    });
});


app.get("/jobdata",(req,res)=>{
    query2="SELECT * FROM `jobposting` ";
    db.query(query2,(err,result) => {
        if(err){
            res.send("<h1>error occured</h1>");
        }
        res.json(result);
        
    })
})

app.get("/jobdetail",(req,res)=>{
    const jobid=req.query.id;
    
    query2="SELECT * FROM `jobposting` WHERE id=? ";
    db.query(query2,[jobid],(err,result) => {
        if(err){
            res.send("<h1>error occured</h1>");
        }
        res.json(result);
        
    })
})

app.post("/Apply",(req,res)=>{
    const [name,email,phone,qualification]=req.body;

    const query_apply="INSERT INTO `apply` (name,email,phone,qualification) VALUES(?,?,?,?)";
    db.query(query_apply,[name,email,phone,qualification],(err,result)=>{
        if(err){
            res.send("<p>error occur</p>");
        }
        res.send("<h1> your application is submitted sucessfully. ");
    })
})

app.listen(2000,()=>{
    console.log("server listen at port 8000");
})