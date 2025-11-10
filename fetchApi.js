const url = "https://jsonplaceholder.typicode.com/users";
fetch(url)
.then(response => response.json())
.then((users)=>{
    const emails = users.map(user => user.email.toLowerCase())
    console.log(emails)
}).catch(error => console.log(error.massage))

const toLowerCase = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`not found`);
    }
    const result = await response.json();
    const emails = result.map(user => user.email.toLowerCase())
    console.log(emails);
  } catch (error) {
    console.log(error.massage);
  }
};
toLowerCase(url);

// tanpa methode toLowerCase()
function toLowerCaseManual(string){
    let lowerCase = ''
    for (let i =0 ; i< string.length; i ++){
        let char = string.charCodeAt(i)
        if(char >= 65 && char <= 90){
            lowerCase += String.fromCharCode(char + 32)
        }else{
            lowerCase += string[i]
        }
    }
    return lowerCase
}


fetch(url)
.then(response => response.json())
.then((users)=>{
    const emails = users.map(user => toLowerCaseManual(user.email))
    console.log(emails)
}).catch(error => console.log(error))

const whitoutMethod = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`not found`);
    }
    const result = await response.json();
    const emails = result.map(user => toLowerCaseManual(user.email))
    console.log(emails);
  } catch (error) {
    console.log(error.massage);
  }
};
whitoutMethod(url);