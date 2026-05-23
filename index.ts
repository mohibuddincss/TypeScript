// console.log("Hello world");

// const user:string  = "Mohib";
// console.log(user);

// const age:number = 12;
// console.log(age);

// Type Annotations

// const userName: string = "Mohib"
// const userAge: number = 20
// const isLogin: boolean = true
// // console.log(userName , userAge  , isLogin  );
// console.log(`Name ${userName} Age${userAge} Log Status ${isLogin}`);

// const users:string[] = ["Abdullah" , "ALi " , "Jawed"]
// const ages: number[] = [23 , 34 , 45]
// console.log(users);
// console.log(ages);


// function sum(user1:string , user2:number):string {
//     return user1 
// }
// console.log("Abdullah" , 23 );


// Type Interference


// let cities = ['Karachi' , 'Islamabad' , 'Pindi']
// cities.push('Quetta')
// console.log(cities);

// Type Aliases 

// type user = {
//     userName: string,
//     userAge: number
// }
// let user1:user ={
//     userName: "Mohib",
//     userAge: 20
// }
// console.log(user1);
// let user2:user = {
//     userName: "Abdullah",
//     userAge: 23
// }
// console.log(user2);


// type Users = {
//     fullName: string,
//     age: number,
//     isLoggedin: boolean,
//     greetUser: ()=>string
// }

// const user:Users = {
//     fullName: "Abdullah",
//     age: 23,
//     isLoggedin: true,
//     greetUser: function (){
//         return `hello ${this.fullName}`
//     }
// }
// console.log(user);

// Union Types

// let id:string | number;
// id = 15200;
// console.log(id);


// id = '123pf'
// console.log(id);

// function privateVlaue(value:string|number| boolean){
//     console.log(value);
    
// }
// privateVlaue('abcd');
// privateVlaue(12);
// privateVlaue(true);
// let data: (string | number)[] = [1 , 'hello' , 2 , 'World'];
// console.log(data);

// interface
// interface student {
//     name: string,
//     age: number
// }
// let student1 : student ={
//     name: "Mohib",
//     age: 34
// }
// console.log(student1);

// Enums

//  enum CardinalDirections{
//     Norh,
//     East,
//     South,
//     West,
//  }
//  let currentDirection = CardinalDirections.West;
//  console.log(currentDirection);
 
// enum StatusCodes{
//     NotFound = 404,
//     Success = 200,
//     Accepted = 202,
//     BadRequest = 400
// }
// console.log(StatusCodes.Accepted);

// enum UserRole {
//     Admin = "ADMIN",
//     Student = "STUDENT"
// }
// let role = UserRole.Admin;
// console.log("My Role is : ",role);

// Type Guards

// function hello(value:string | number){
//     if(typeof(value) === "number"){
//         return `Number ${value}`
//     }

//     return `Value ${value}`
// }
// console.log(hello('123 HEllo func'));

// function Raju(value: string | boolean){
//     if(typeof(value) === 'string'){
//         return `String ${value}`
//     }
//     return `Boolean ${value}`
// }

// console.log(Raju("Babu Bhiya ka bhai Raju Bhai===> 36 din ma paisa duble"));


// Genrics

// function greetUser<T>(username:T):T{
//     return username
// }
// console.log(greetUser("Helllo world"));


function greetUser (username:any):any{
    return username
}
console.log(greetUser("I Can type any type of value in this function"));
console.log(greetUser(34));
console.log(greetUser(true));

