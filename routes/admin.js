const express=require('express');
const router=express.Router();

var mysql=require('mysql2');
var util=require('util');
var session=require('express-session');
var fs=require('fs');
var path=require('path');
var fileupload=require('express-fileupload');


// router.use(fileupload());

const conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "alexa_rivera"
});
router.use(session({
    secret:'a2zithub',
    resave:false,
    saveUninitialized:true
}))
const exe = util.promisify(conn.query).bind(conn);
function session_check(req,res,next){
    if(req.session.lid){
        next();
    }else{
        res.redirect('/admin/login')
    }
}

// LOGIN FORGOT FORM 

router.get('/',session_check,(req,res)=>{
    // res.send(req.session)
    var username=req.session.username;
    res.render('admin/dashboard.ejs',{username:username});
})

router.get('/login',(req,res)=>{
    res.render('admin/login.ejs');
})
router.post('/login_check',async(req,res)=>{
    // res.send(req.body)
    var {username,password}=req.body;
    var sql='select * from login where username=? and password=?';
    var ins=await exe(sql,[username,password]);
    // res.send(ins)
    if(ins[0]){
        // res.send(ins)
        req.session.lid=ins[0].lid;
        req.session.username=ins[0].username;
        res.redirect('/admin')
    }else{
        res.redirect('/admin/login')
    }
})

router.get('/forgot',(req,res)=>{
    res.render('admin/forgot.ejs');
})
router.get('/logout',(req,res)=>{
    req.session.destroy();
    // res.render('admin/logout.ejs');
    res.redirect('/admin/login')
})




// SKILL CRUD

router.get('/skill_add',(req,res)=>{
    res.render('admin/skill_add.ejs')
})
router.post('/add_skill', async(req, res) => {
    var { tech_name,tech_per } = req.body;
    var sql = "INSERT INTO technical_skills (tech_name, tech_per) VALUES (?,?)";
    var ins=await exe(sql,[tech_name, tech_per])
    // res.send(req.body);
    res.redirect("/admin/skill_list");
});
router.get('/skill_list',async(req,res)=>{
    // res.render('admin/skill_list.ejs')
    var sql='select * from technical_skills'
    var result = await exe(sql);

    res.render('admin/skill_list.ejs',{skill:result});
})
router.get('/delete/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id);   
    var sql='delete from technical_skills where ts_id=?';
    await exe(sql,[id]);
    // res.send(sql);
    res.redirect('/admin/skill_list')
})
router.get('/edit/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='select * from technical_skills where ts_id=?';
    var result=await exe(sql,[id]);
    // res.send(id);
    res.render('admin/skill_update.ejs',{skill:result[0]});
})
router.post('/update_skill/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id);
    const { tech_name,tech_per } = req.body;
    var sql='update technical_skills set tech_name=?,tech_per=? where ts_id=?';
    // res.send(sql)
    var updt=await exe(sql,[tech_name,tech_per,id]);
    // res.send(updt)
    res.redirect('/admin/skill_list');
})




// EXPERIENCE CRUD

router.get('/experience_add',(req,res)=>{
    res.render('admin/experience_add.ejs')
})
router.post('/add_experience', async(req, res) => {
    var {exp_duration,exp_position,exp_company,exp_desc} = req.body;
    var sql = "INSERT INTO experience (exp_duration,exp_position,exp_company,exp_desc) VALUES (?,?,?,?)";
    var ins=await exe(sql,[exp_duration,exp_position,exp_company,exp_desc]);
    // res.send(req.body);
    res.redirect("/admin/experience_add");
});
router.get('/experience_list',async(req,res)=>{
    // res.render('admin/skill_list.ejs')
    var sql='select * from experience'
    var result = await exe(sql);

    res.render('admin/experience_list.ejs',{experience:result});
})
router.get('/experience_delete/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id);
    var sql='delete from experience where eid=?';
    var del=await exe(sql,[id]);
    // res.send(del);
    res.redirect('/admin/experience_list');
})
router.get('/experience_update/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id);
    var sql='select * from experience where eid =?';
    var result=await exe(sql,[id]);
    // res.send(updt)
    res.render('admin/experience_update.ejs',{experience:result[0]});
})
router.post('/update_experience/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id);
    var {exp_duration,exp_position,exp_company,exp_desc} = req.body;
    var sql='update experience set exp_duration=?,exp_position=?,exp_company=?,exp_desc=? where eid=?';
    var updt=await exe(sql,[exp_duration,exp_position,exp_company,exp_desc,id]);
    // res.send(updt);
    res.redirect('/admin/experience_list')
})



// EDUCATION CRUD

router.get('/education_add',(req,res)=>{
    res.render('admin/education_add.ejs')
})
router.post('/add_education', async(req, res) => {
    var {edu_duration,edu_name,edu_university} = req.body;
    var sql = "INSERT INTO education (edu_duration,edu_name,edu_university) VALUES (?,?,?)";
    var ins=await exe(sql,[edu_duration,edu_name,edu_university]);
    // res.send(ins);
    res.redirect("/admin/education_add");
});
router.get('/education_list',async(req,res)=>{
    // res.render('admin/skill_list.ejs')
    var sql='select * from education'
    var result = await exe(sql);

    res.render('admin/education_list.ejs',{education:result});
})
router.get('/education_delete/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id);
    var sql='delete from education where edu_id=?';
    var del=await exe(sql,[id]);
    // res.send(del);
    res.redirect('/admin/education_list');
})
router.get('/education_update/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id);
    var sql='select * from education where edu_id =?';
    var result=await exe(sql,[id]);
    // res.send(updt)
    res.render('admin/education_update.ejs',{education:result[0]});
})
router.post('/update_education/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id);
    var {edu_duration,edu_name,edu_university} = req.body;
    var sql='update education set edu_duration=?,edu_name=?,edu_university=? where edu_id=?';
    var updt=await exe(sql,[edu_duration,edu_name,edu_university,id]);
    // res.send(updt);
    res.redirect('/admin/education_list')
})



// BLOG CRUD

router.get('/blog_add',(req,res)=>{
    res.render('admin/blog_add.ejs')
})
router.post('/add_blog',async(req,res)=>{
    // res.send(req.body);
    var  {publish_date,blog_title,blog_desc}=req.body;
    // res.send(req.files);
    const img=req.files.image;
    var imgname=Date.now()+img.name;
    // res.send(imgname);
    var imgpath=path.join(__dirname,'../','public',imgname);
    img.mv(imgpath,(err)=>{ 
        // res.send(err)
    })

    var sql='insert into blog(image,publish_date,blog_title,blog_desc)values(?,?,?,?)';
    var ins=await exe(sql,[imgname,publish_date,blog_title,blog_desc]);
    // res.send(ins);
    res.redirect('/admin/blog_add');
})
router.get('/blog_manage',async(req,res)=>{
    var sql='select * from blog';
    var result=await exe(sql);

    res.render('admin/blog_manage.ejs',{blog:result});
})
router.get('/blog_delete/:id/:img',async(req,res)=>{
    var id=req.params.id;
    var img=req.params.img;
    // res.send(img);
    var sql='delete from blog where blog_id=?';
    var result=await exe(sql,[id]);
    // res.send(result);

    var imgpath=path.join(__dirname,'../','public',img);
    fs.unlink(imgpath,(err)=>{});
    
    res.redirect('/admin/blog_manage');
})
router.get('/blog_update/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id);

    var sql='select * from blog where blog_id=?';
    var result=await exe(sql,[id]);
    res.render('admin/blog_update.ejs',{blog:result[0]});
})
router.post('/update_blog/:id/:img',async(req,res)=>{
    var id=req.params.id;
    var oldimg=req.params.img;
    // res.send(req.body);
    // res.send(req.files);
    if(req.files){
        const img=req.files.image;
        var imgname=Date.now()+img.name;
        // res.send(imgname);
        var imgpath1=path.join(__dirname,'../','public',imgname);
        img.mv(imgpath1,(err)=>{
            // res.send(err);
        })

        var imgpath=path.join(__dirname,'../','public',oldimg);
        fs.unlink(imgpath,(err)=>{
            res.send(err);
        });
    }else{
        var imgname=oldimg;
    }
    // res.send(req.files);
    var  {publish_date,blog_title,blog_desc}=req.body;
    var sql='update blog set image=?,publish_date=?,blog_title=?,blog_desc=? where blog_id=?';
    var updt=await exe(sql,[imgname,publish_date,blog_title,blog_desc,id]);
    // res.send(updt);
    res.redirect('/admin/blog_manage');
})



// SERVICE CRUD

router.get('/service_add',(req,res)=>{
    res.render('admin/service_add.ejs');
})
router.post('/add_service',async(req,res)=>{
    // res.send(req.body);
    var {icon,service_title,service_desc}=req.body;
    var sql='insert into service(icon,service_title,service_desc)values(?,?,?)';
    var ins=await exe(sql,[icon,service_title,service_desc]);
    // res.send(ins);
    res.redirect('/admin/service_add');
})
router.get('/service_list',async(req,res)=>{
    var sql='select * from service';
    var result=await exe(sql);
    res.render('admin/service_list.ejs',{service:result});
})
router.get('/service_delete/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id);
    var sql='delete from service where service_id=?';
    var result=await exe(sql,[id]);
    // res.send(result);
    res.redirect('/admin/service_list');
})
router.get('/service_update/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id);
    var sql='select * from service where service_id=?';
    var result=await exe(sql,[id]);
    // res.send(result);
    res.render('admin/service_update.ejs',{service:result[0]});
})
router.post('/update_service/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id)
    var {icon,service_title,service_desc}=req.body;
    var sql='update service set icon=?,service_title=?,service_desc=? where service_id=?';
    var updt=await exe(sql,[icon,service_title,service_desc,id]);
    // res.send(updt);
    res.redirect('/admin/service_list');
})




// TESTIMONIALS CRUD

router.get('/testimonials_add',(req,res)=>{
    res.render('admin/testimonials_add.ejs');
})
router.post('/add_testimonials',async(req,res)=>{
    // res.send(req.body);
    var {icon,review,client_name,company_name}=req.body;
    // res.send(req.files);
    const img=req.files.image;
    var imgname=Date.now()+img.name;
    // res.send(imgname);
    var imgpath=path.join(__dirname,'../','public',imgname);
    img.mv(imgpath,(err)=>{});

    var sql='insert into testimonials(icon,review,photo,client_name,company_name)values(?,?,?,?,?)';
    var ins=await exe(sql,[icon,review,imgname,client_name,company_name]);
    // res.send(ins);
    res.redirect('/admin/testimonials_add')
})
router.get('/testimonials_list',async(req,res)=>{
    var sql='select * from testimonials';
    var result=await exe(sql);

    res.render('admin/testimonials_list.ejs',{testimonials:result});
})
router.get('/testimonials_delete/:id/:img',async(req,res)=>{
    var id=req.params.id;
    var img=req.params.img;
    // res.send(id);
    var imgpath=path.join(__dirname,'../','public',img);
    fs.unlink(imgpath,(err)=>{
        // res.send(err);
    })

    var sql='delete from testimonials where testimonial_id=?';
    var result=await exe(sql,[id]);
    // res.send(result);
    res.redirect('/admin/testimonials_list');
})

router.get('/testimonials_update/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id);

    var sql='select * from testimonials where testimonial_id=?';
    var result=await exe(sql,[id]);
    res.render('admin/testimonials_update.ejs',{testimonials:result[0]});
})
router.post('/update_testimonials/:id/:img',async(req,res)=>{
    var id=req.params.id;
    var oldimg=req.params.img;
    // res.send(req.body);
    // res.send(req.files);
    if(req.files){
        const img=req.files.image;
        var imgname=Date.now()+img.name;
        // res.send(imgname);
        var imgpath1=path.join(__dirname,'../','public',imgname);
        img.mv(imgpath1,(err)=>{
            // res.send(err);
        })

        var imgpath=path.join(__dirname,'../','public',oldimg);
        fs.unlink(imgpath,(err)=>{
            // res.send(err);
        });
    }else{
        var imgname=oldimg;
    }
    // res.send(req.files);
    var  {icon,review,client_name,company_name}=req.body;
    var sql='update testimonials set icon=?,review=?,photo=?,client_name=?,company_name=? where testimonial_id=?';
    var updt=await exe(sql,[icon,review,imgname,client_name,company_name,id]);
    // res.send(updt);
    res.redirect('/admin/testimonials_list');
})



// PORTFOLIO CRUD

router.get('/portfolio_add',(req,res)=>{
    res.render('admin/portfolio_add.ejs');
})
router.post('/add_portfolio',async(req,res)=>{
    // res.send(req.body)
    var {name,project_type,icon}=req.body;
    // res.send(req.files);
    const img=req.files.image;
    var imgname=Date.now()+img.name;
    // res.send(imgname)
    var imgpath=path.join(__dirname,'../','public',imgname);
    // res.send(imgpath)
    img.mv(imgpath,(err)=>{ })
    
    var sql='insert into portfolio(image,name,project_type,icon)values(?,?,?,?)';
    var ins=await exe(sql,[imgname,name,project_type,icon]);
    // res.send(ins)
    res.redirect('/admin/portfolio_add');
})
router.get('/portfolio_list',async(req,res)=>{
    var sql='select * from portfolio';
    var result=await exe(sql);

    res.render('admin/portfolio_list.ejs',{portfolio:result});
})
router.get('/portfolio_delete/:id/:img',async(req,res)=>{
    var id=req.params.id;
    var img=req.params.img;
    // res.send(id);
    var imgpath=path.join(__dirname,'../','public',img);
    fs.unlink(imgpath,(err)=>{
        // res.send(err);
    })

    var sql='delete from portfolio where pid=?';
    var result=await exe(sql,[id]);
    // res.send(result);
    res.redirect('/admin/portfolio_list');
})
router.get('/portfolio_update/:id',async(req,res)=>{
    var id=req.params.id;
    // res.send(id);

    var sql='select * from portfolio where pid=?';
    var result=await exe(sql,[id]);
    res.render('admin/portfolio_update.ejs',{portfolio:result[0]});
})
router.post('/update_portfolio/:id/:img',async(req,res)=>{
    var id=req.params.id;
    var oldimg=req.params.img;
    // res.send(req.body);
    // res.send(req.files);
    if(req.files){
        const img=req.files.image;
        var imgname=Date.now()+img.name;
        // res.send(imgname);
        var imgpath1=path.join(__dirname,'../','public',imgname);
        img.mv(imgpath1,(err)=>{
            // res.send(err);
        })

        var imgpath=path.join(__dirname,'../','public',oldimg);
        fs.unlink(imgpath,(err)=>{
            // res.send(err);
        });
    }else{
        var imgname=oldimg;
    }
    // res.send(req.files);
    var {image,name,project_type,icon}=req.body;
    var sql='update portfolio set image=?,name=?,project_type=?,icon=? where pid=?';
    var updt=await exe(sql,[imgname,name,project_type,icon,id]);
    // res.send(updt);
    res.redirect('/admin/portfolio_list');
})


// SETTING UPDATE

router.get('/settings',async(req,res)=>{
    var sql='select * from contact';
    var data=await exe(sql);
    var sql1='select * from social';
    var data1=await exe(sql1);
    res.render('admin/settings.ejs',{data:data[0],data1:data1[0]});
})


// CONTACT_SAVE

router.post('/contact_save',async(req,res)=>{
    // res.send(req.body);
    var {email,phone,address,map,old_logo}=req.body;
    // res.send(req.files);
    if(req.files){
        var img=req.files.logo;
        var imgname=Date.now()+img.name;
        // res.send(imgname);
        var imgpath=path.join(__dirname,'../','public',imgname);
        // res.send(imgpath);
        img.mv(imgpath,(err)=>{
            // res.send(err);
        })

        var imgpath1=path.join(__dirname,'../','public',old_logo);
        fs.unlink(imgpath1,(err)=>{
            // res.send(err);
        })
    }else{
        var imgname=old_logo;
    }
    var sql='update contact set email=?,phone=?,address=?,map=?,logo=? where cid=1';
    var updt=await exe(sql,[email,phone,address,map,imgname]);
    // res.send('updt');
    res.redirect('/admin/settings');
})


// SOCIAL MEDIA

router.post('/social_save',async(req,res)=>{
    // res.send(req.body);
    var {facebook,twitter,instagram,linkedin,github,youtube}=req.body;
    var sql='update social set facebook=?,twitter=?,instagram=?,linkedin=?,github=?,youtube=? where sid=1';
    var updt=await exe(sql,[facebook,twitter,instagram,linkedin,github,youtube]);
    // res.send(updt)
    res.redirect('/admin/settings');
})


// ABOUT 

router.get('/about_add',async(req,res)=>{
    var sql='select * from about';
    var data=await exe(sql);
    res.render('admin/about_add.ejs',{data:data[0]});
})
router.post('/About_edit',async(req,res)=>{
    // res.send(req.body);
    var {old_image,position,description,name,email,location,freelance}=req.body;
    // res.send(req.files);
    if(req.files){
        var img=req.files.image;
        var imgname=Date.now()+img.name;
        // res.send(imgname);
        var imgpath=path.join(__dirname,'../','public',imgname);
        // res.send(imgpath);
        img.mv(imgpath,(err)=>{ });

        var imgpath1=path.join(__dirname,'../','public',old_image);
        fs.unlink(imgpath1,(err)=>{
            // res.send(err)
        })
    }else{
        var imgname=old_image;
    }
    var sql='update about set image=?,position=?,description=?,name=?,email=?,location=?,freelance=? where aid=1';
    var updt=await exe(sql,[imgname,position,description,name,email,location,freelance])
    // res.send(updt);
    res.redirect('/admin/about_add');
})


// ABOUT STATISTICS 

router.get('/about_statistics',async(req,res)=>{
    // res.send(req.body);
    var sql='select * from about_statistics';
    var data=await exe(sql);
    res.render('admin/about_statistics.ejs',{data:data[0]});
})
router.post('/about_statistics_edit',async(req,res)=>{
    // res.send(req.body);
    var {position,clients,awards,experience}=req.body;
    var sql='update about_statistics set position=?,clients=?,awards=?,experience=? where sid=1';
    var updt=await exe(sql,[position,clients,awards,experience]);
    // res.send(updt);
    res.redirect('/admin/about_statistics');
})



// HERO SECTION 

router.get('/edit_hero',async(req,res)=>{
    var sql='select * from hero_sec'
    var hero=await exe(sql);
    res.render('admin/hero_edit.ejs',{hero:hero[0]});
})
router.post('/hero_edit',async(req,res)=>{
    // res.send(req.body);
    var {name,position,description,old_image}=req.body;
    // res.send(req.files)
    if(req.files){
        const img=req.files.image;
        var imgname=Date.now()+img.name;
        // res.send(imgname)
        var imgpath=path.join(__dirname,'../','public',imgname);
        img.mv(imgpath,(err)=>{ })

        var imgpath1=path.join(__dirname,'../','public',old_image);
        fs.unlink(imgpath1,(err)=>{});
    }else{
        var imgname=old_image;
    }
    var sql='update hero_sec set name=?,position=?,description=?,image=? where hid=1';
    var updt=await exe(sql,[name,position,description,imgname]);
    // res.send(updt);
    res.redirect('/admin/edit_hero');
})


// ENQUIRY
router.get('/pending_enq',async(rq,res)=>{
    var sql='select * from contact_save where cstatus="pending"';
    var data=await exe(sql);
    // res.send(data);
    res.render('admin/pending_enq.ejs',{data:data});
}) 
router.get('/pending_enq_confirm/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='update contact_save set cstatus="confirm" where csid=?';
    var updt=await exe(sql,[id]);
    // res.send(updt)
    res.redirect('/admin/pending_enq')
})
router.get('/confirm_enq',async(rq,res)=>{
    var sql='select * from contact_save where cstatus="confirm"';
    var data=await exe(sql);
    // res.send(data);
    res.render('admin/confirm_enq.ejs',{data:data});
}) 
router.get('/reject_enq',async(rq,res)=>{
    var sql='select * from contact_save where cstatus="reject"';
    var data=await exe(sql);
    // res.send(data);
    res.render('admin/reject_enq.ejs',{data:data});
}) 
router.get('/pending_enq_reject/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='update contact_save set cstatus="reject" where csid=?';
    var updt=await exe(sql,[id]);
    // res.send(updt)
    res.redirect('/admin/pending_enq')
}) 



module.exports=router;