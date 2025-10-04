// spread operator =...allows an iterable such as an array or string to be expanded into separate elements (unpacks the element)


/*const student = {
    name: "Linh",
    age: 30,
    mother:{
        name: "Nguyen Thi To Nhu",
        age:60,
        address:"Tay Ninh",
        phoneNumber:"2434"
    },
    children:[
        {
            name:"Le Thi Ba",
            age:4,
        },
        {
name:"Quynh Nhi",
age:8,
        }
    ]


};
console.log(student.children.name);

console.log(student);
student.address="Hanoi";
student.isStudent=true;
student.name="new value";
delete student.isStudent;
console.log(student);

const information= {
name:"Lam",
age: 18,
address:"Doi Can"
}
information.email='lam123@gmail.com';
information.address="Ngoc Ha";
delete age.information;
console.log(information)

//tham trị, tham chiếu
let a="1";
let b=a;
console.log(a);
console.log(b);
b="2";
console.log(a,b);)

const user = {
    name: "An",
    contact:{
     email:"an@example.com"
    }
};
const newUser=user;
newUser.contact.email="new@example.com";
console.log(user.contact.email);

const student={
    name:"Nguyen Vu Linh",
    age:34,
}
const newStudent=JSON.parse(JSON.stringify(student))
newStudent.name="Nguyen Van B";
console.log(student,"student");)

const student{
info:{
    name:"Nhi Dong",
    age: 27,
    grade:{
math: 8,
english:7,
    }
},
students2 :{
    name:"Thanh Nien",
    age: 43,
    grade:{
math: 5,
english:3,
    
}
}
}
student.info.grade.math;*/


const product = [
    {name:'Iphone',price:1000},
    {name:'Laptop',price:1500},
    {name:'Mouse',price:50},
]
product.forEach(product(element,index)){
    console.log(index,element.name);
};

product.push({name:'Keyboard',price: 100});

console.log()


