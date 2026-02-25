// let animal=[1,2,8,4,5,6];

// console.log(animal);
// animal[2]="lion";
// console.log(animal);
// var x=animal.length
// for(var i=0;i<x;i++)
//     console.log(animal[i]);
// animal.slice(1,2);
// animal.reverse((a,b)=>(b-a));
// console.log(animal
// );
// console.log(animal.sort((a,b)=>(b-a)));

// let arr=[
//     {
//         name:"alice",
//         mark:35,
//         place:"kannur"
//     },
//     {
//         name:"bob",
//         mark:28,
//         place:"palakkad",
//     },
//     {
//         name:"arun",
//         mark:44,
//         place:"trissur",
//     }

// ];

// let jack=arr.reduce((total,item)=>{
//    return total+item.mark;
// },0);

// console.log(jack);


// let fun=function(){
//     console.log("hii");
// }

// fun()

// let b="ajay";
// function greet(){
//     let a="ajmal";
//     // console.log(a);
// }

// greet() 
// console.log(b);


// function hello(a,b) {
//   // return name1,name2;
//   // console.log();
//   return a+b;


// }

// console.log(10,20);


// function sum (num1,num2,...num){
  
// }

// sum(10,20,30,40,50);

// let arr1=[ "calicut","malappuram","kannur","kochi"];
// // let state=arr1[0];
// // let port=arr1[1];
// // let ship=arr1[2];
// // console.log(port);
// let [state,place,port,raw ]=arr1;
// console.log(port);



// function details(name,model,place,){
//     this.name=name;
//     this.model=model;
//     this.place=place;
//     // this.horsepower=horsepower;

// }

// let c1=new details("bmw",1997,"germany","600nm");
// console.log(c1);

// let c2=new details("porshe",1998,"england","650nm");
// console.log(c2);


// setTimeout(function(){
//     console.log("hi its me");
// },5000);
// console.log("yes its me");


// setTimeout(function(){
// console.log("fooled");
// },5000);

// console.log("wanna know the truth");



// setTimeout(function(){
//     console.log("its messi!!");
// },5000)
// console.log("who is the goat of football");

// var student1={
//     name:"alen",
//     age:20,
//     place:"kochi",
// };

    // function details(name,age,place,){
    //     this.name=name;
    //     this.age=age;
    //     this.place;
    // }

    // let hi=new details("alen",21,"kochi");
    // console.log(hi);



//  let student1 ={ name:"hisham",place:"malappuram",age:21,job:"devop"};
//  let student2={ name:"siyad",place:"kondotty",age: 25};



    // class person {
    //     constructor(name,age,place,job){
    //         this.name=name;
    //         // this.place=place;
    //         this.age=age;
    //         this.job=job;
        // }
    // }

        // greet(){
            // console.log("hi this is" +this.name+"coming from"+this.place);
        // }
    
    
    


// let cc=new person("hisham",21,"malappuram","devop" );
// console.log(cc);


// let c2=new person("siyad",21,"kondotty");
// console.log(c2);
 
// let c3=new person("ajay",25,"palakkad");
// console.log(c3)


//  let promisesArray =[p1,p2,p3];
//  promise.all(promisesarray)
//  .then((result)=>{
//     console.log(result);
//  })
//  .catch((err)=>{
//     console.log(error);
//  })

// let fetchData=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         let success=true;
//         if(success){
//             let data={nam:"amal",age:22};
//             resolve(data);
//         }else{
//             reject("cant fetch your data");
//         }
        
//     },2000)
// });
    
//      fetchData.then((result)=>{
//         console.log("Name+result.name, Age:${result.age}");
//         return result.age;
//      })
//      .then((age)=>{
//         console.log("in 5 years you will be ${ age+5} years old");
//      })
//      .catch((err)=>{
//         console.log( "error:err");
//      });


//  function siyad(name,callback){
//     console.log("hello  "+ name);
//     callback();
//  }
//  function sayhi(){
//     console.log("hey bro");
//  }

// siyad("poda kunne",sayhi);


// let promise=new promise((resolve,reject)=>{
//     let sucess=true;
//     if(success){
//         resolve("task completed");
//     }else{
//         reject("task failed");
//     }
// })

//  let prm=new Promise((resolve,reject)=>{
//     setTimeout(()=>{console.log("function executed")},2000);

//     resolve("sucess")
// });
//  prm.then((result)=>{console.log(result)})
//  .catch((error)=>{console.log(error)});

 
//  let prm2=new Promise((resolve,reject)=>{
//     setTimeout(()=>{console.log("function executed")},2000);

//     reject("failed")
// });
//  prm2.then((result)=>{console.log(result)})
//  .catch((error)=>{console.log(error)});





//  let prm=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("function executed")
//     },2000);

//     resolve("success")
//  });

//  prm.then((result)=>{
//     console.log(result)}
// );


// let prm2=new Promise((resolve,reject)=>
// {
//  setTimeout(()=>{
//     console.log("function failed")

//  },2000);

//  reject("failed")
// });


// prm2.then((result)=>{
//     console.log(result)

// })
// .catch((error)=>{
//     console.log(error)
// });





// let prm=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("function success")
//     },2000)
//     resolve("success")
// });
// prm.then((result)=>{
//     console.log(result)
// })
// .catch((error)=>{
//     console.log(error)
// });


//   let prm=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("function executed")
//     },2000);
//     resolve("sucess")
//   });

//   prm.then((result)=>{
//     console.log(result)
//   })
//   .catch((error)=>{
//     console.log(error)
//   });


//   setTimeout(()=>{
//     console.log("hi its mee");
//   },2000)
//   console.log("who is this");


// let prm=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("failed to proceed");
//     },2000)
//     reject("failed")
// });

// prm.then((result)=>{
//     console.log(result);
// })
// .catch((error)=>{
//     console.log(error)
// });



// function siyad(name,callback){
//     console.log("hello   "     + name);
//     callback();
// }
//  function sayhi(){
//     console.log("all good");

//  }

//  siyad(  "how are u bro",sayhi);
   


//  function siyad(name,callback){
//     console.log("yendhaa parupadi  "+ name);
//     callback();
//  }
//  function sayhi(){
//     console.log("sett aak tta");
//  }

//  siyad("sett alle",sayhi);


// function hello(name,callback){
//     console.log("yendhaa parupadi  "+name);
//     callback();
// }

// function sayhi(){
//     console.log("sett aak tta");
// }

// hello("sett alle",sayhi);



// let prm= new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("congrats");

//     },5000)
//     resolve('success')
    
// });

// prm.then((result)=>{
//     console.log(result);
// })
// .catch((error)=>{
//     console.log(error);

// });


// let prm =new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("function executed");

//     },2000)
//     resolve("success")

// });
//  prm.then((result)=>{
//     console.log(result);
//  })
//  .catch((error)=>
// {console.log(error);

// });



// let prm =new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("its done");
//     },2000)
//     resolve("success")
// });
// prm.then((result)=>{
//     console.log(result);
// })
// .catch((error)=>{console.log(error);

// });


// setTimeout(()=>{
//     console.log("its meee");
// },2000)
// console.log("who is this");


// function siyad(name,callback){
//     console.log("hello  "+name);
//     callback();
// }

// function sayhi(){
//     console.log("all good");
// }

// siyad("how are u",sayhi);



// function siyad(name,callback){
//     console.log("hi bro  "+name);
//     callback();
// }

// function sayhi(){
//     console.log("all good");
// }
// siyad(" how are u ",sayhi);


//  array sum  //

// let arr=[10,20,30,40];
// arr.reduce((total,value)=>(sum=total+value),0)
// console.log(sum);
 
//arr.sort((a,b)=>(b-a));
// console.log(arr[2]);


// let arr=[200,300,400,500];
// arr.reduce((total,value)=>(sum=total+value),0)
// console.log(sum);
// arr.sort((a,b)=>(a-b));
// console.log(arr[2]);

// arr.reduce((total,value)=>(sum=total+value),0)
// console.log(sum);



// let prm = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("its done");
//     },2000)
//     resolve("sucess");
// })

// prm.then((result)=>{
//     console.log(result);
// })
// .catch((error)=>{
//     console.log(error)
// });


// function siyad(name,callback){
//     console.log("hello bro  "+name);
//     callback();
// }

// function sayhi(){
//     console.log("nice to meet u");
// }
//  siyad("all good",sayhi);    


// let arr=[10,20,30,40];//
// arr.reduce((total,value)=>(sum=total+value),0)
// console.log(sum);
// arr.sort((a,b)=>(b-a));
// console.log(arr[1]);

// let prm =new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("its done");
//     },2000)
//     resolve("success")
// });

// prm.then((result)=>{
//     console.log(result)
// })
// .catch((error)=>{
//     console.log(error)
// });

// let arr=[10,20,30,40,50];
// arr.reduce((total,value)=>(sum=total+value),0);
// console.log(sum);/

// let animal=["cat,dog,fish"];
// let x=animal.length
// for (let i=0;i<5;i++){
//     console.log(animal);
// }

// let prm=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("failed");
//     },2000)
//     reject("error");
// });

// prm.then((result)=>{
//     console.log(result)
// })
// .catch((error)=>{
//     console.log(error)
// });
 


// let arr=[15,2,3,74,51 ,6]
// // arr.reduce((total,value)=>(sum=total+value),0)
// // console.log(sum);
// arr.sort((a,b)=>(b-a));
// console.log(arr[1])
// // arr.reduce((total,value)=>(sum=total+value),0)
// // console.log(sum);

let nums = [ 10 , 30 , 30 , 40 , 50 , 50 , 80 ]

let newnums=[...new Set(nums)]
console.log(newnums)
