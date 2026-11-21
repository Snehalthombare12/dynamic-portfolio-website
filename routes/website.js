const express=require('express');
const router=express.Router();
var mysql=require('mysql2');
var util=require('util');
var fileupload=require('express-fileupload');

const conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "alexa_rivera"
});

const exe = util.promisify(conn.query).bind(conn);
router.use(express.urlencoded({extended:true}))


router.get('/',async(req,res)=>{
    var sql='select * from hero_sec'
    var home = await exe(sql);
    res.render('website/home.ejs',{home:home[0]});
})
router.get('/about',async(req,res)=>{
    var sql='select * from about'
    var about = await exe(sql);
    res.render('website/about.ejs',{about:about[0]})
})
router.get('/resume',async(req,res)=>{
    var sql='select * from technical_skills'
    var skill = await exe(sql);

    var sql1='select * from experience'
    var experience = await exe(sql1);

    var sql2='select * from education'
    var education = await exe(sql2);

    res.render('website/resume.ejs',{skill:skill,experience:experience,education:education})
})
router.get('/services',async(req,res)=>{
    var sql='select * from service'
    var service = await exe(sql);

    res.render('website/services.ejs',{service:service})
})
router.get('/portfolio',async(req,res)=>{
    var sql='select * from portfolio'
    var portfolio = await exe(sql);
    res.render('website/portfolio.ejs',{portfolio:portfolio})
})
router.get('/testimonials',async(req,res)=>{
    var sql='select * from testimonials'
    var testimonials = await exe(sql);

    res.render('website/testimonials.ejs',{testimonials:testimonials})
})
router.get('/blogs',async(req,res)=>{
    var sql='select * from blog'
    var blog = await exe(sql);

    res.render('website/blogs.ejs',{blog:blog})
})
router.get('/contact',async(req,res)=>{
    var sql='select * from contact'
    var contact = await exe(sql);
    res.render('website/contact.ejs',{contact:contact[0]})
})
router.post('/contact_save',async(req,res)=>{
    // res.send(req.body)
    var {name,email,subject,message}=req.body;
    var status='pending';
    var date = new Date()
    .toISOString()
    .slice(0, 19)
    .replace('T', ' ');
    var sql='insert into contact_save(cname,cemail,csubject,cmessage,cstatus,cdate)values(?,?,?,?,?,?)';
    var ins=await exe(sql,[name,email,subject,message,status,date]);
    // res.send(ins)
    res.redirect('/contact')
})

router.get('/pending_enq',async(req,res)=>{
    var sql='select * from contact_save where cstatus="pending"';
    var data=await exe(sql);
    res.render('admin/pending_enq.ejs',)
})

router.get('/footer',(req,res)=>{
    res.render('website/footer.ejs')
})


module.exports = router;