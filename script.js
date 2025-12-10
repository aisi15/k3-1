const students = [
  { 
    id: 1,
    name: "Tom", 
    age: 18, 
    city: "Bishkek",
    grades: [5, 4, 3, 5],
    hobbies: ["football", "gaming"],
    isGraduated: false
  },
  { 
    id: 2,
    name: "Anna", 
    age: 20, 
    city: "Osh",
    grades: [3, 2, 4, 3],
    hobbies: ["reading", "painting", "yoga"],
    isGraduated: true
  },
  { 
    id: 3,
    name: "Bob", 
    age: 19, 
    city: "Karakol",
    grades: [5, 5, 5, 4],
    hobbies: [],
    isGraduated: false
  },
  { 
    id: 4,
    name: "Lisa", 
    age: 22, 
    city: "Bishkek",
    grades: [4, 5, 5, 5],
    hobbies: ["volleyball", "travel"],
    isGraduated: true
  },
  { 
    id: 5,
    name: "John", 
    age: 21, 
    city: "Talas",
    grades: [2, 3, 2, 4],
    hobbies: ["movies", "football"],
    isGraduated: false
  },
  { 
    id: 6,
    name: "Mila", 
    age: 23, 
    city: "Osh",
    grades: [5, 4, 4, 5],
    hobbies: ["reading", "cooking"],
    isGraduated: true
  },
  { 
    id: 7,
    name: "Alex", 
    age: 19, 
    city: "Naryn",
    grades: [3, 3, 4, 3],
    hobbies: ["music", "football"],
    isGraduated: false
  },
  { 
    id: 8,
    name: "Kate", 
    age: 20, 
    city: "Bishkek",
    grades: [4, 4, 5, 5],
    hobbies: ["dance", "photography"],
    isGraduated: true
  },
  { 
    id: 9,
    name: "Nick", 
    age: 18, 
    city: "Talas",
    grades: [5, 5, 4, 5],
    hobbies: ["gaming", "reading"],
    isGraduated: false
  },
  { 
    id: 10,
    name: "Sara", 
    age: 21, 
    city: "Osh",
    grades: [4, 5, 3, 4],
    hobbies: ["travel", "yoga"],
    isGraduated: true
  }
];
 //       ЗАДАНИЕ 1
function renderStudents(arr) {
    const container = document.getElementById("studentsContainer");
    
    for (let i = 0; i < arr.length; i++) {
    const card = document.createElement("div");
    card.classList.add("card");

    let status = document.createElement("span");
    status.classList.add("status");
    if (arr[i].isGraduated === true) {
      status.classList.add("green");
    } else {
      status.classList.add("red");
    }
    let name = document.createElement("h3");
    name.innerText = arr[i].name;
    let age = document.createElement("p");
    age.innerText = "Age: " + arr[i].age;
    let city = document.createElement("p");
    city.innerText = "City: " + arr[i].city;
    let grades = document.createElement("p");
    grades.innerText = "Grades: " + arr[i].grades.join(", ");
    let hobbies = document.createElement("p");
    if (arr[i].hobbies.length === 0) {
      hobbies.innerText = "Hobby: нет";
    } else {
      hobbies.innerText = "Hobby: " + arr[i].hobbies.join(", ");
    }
    card.appendChild(status);
    card.appendChild(name);
    card.appendChild(age);
    card.appendChild(city);
    card.appendChild(grades);
    card.appendChild(hobbies);
    container.appendChild(card);
    }
}
renderStudents(students);
//       ЗАДАНИЕ 2
document.getElementById("itemBtn").onclick = function (){
    const value = document.getElementById("itemInput").value.toLowerCase();
    let foundIndex = -1;
    for (let i = 0; i < students.length; i++) {
        if (students[i].name.toLowerCase() === value) {
           foundIndex = i; 
        }
    }
    if (foundIndex === -1) {
        alert("Пользователь не найден");
    } else {
        alert("Индекс пользователя: " + foundIndex);
    }
};
///   ЗАДАНИЕ 3
const names = students.map(function (s) {
    return s.name;
});
console.log("Имена:", names);

// ЗАДАНИЕ 4
const young = students.filter(function (s) {
  return s.age <= 19;
});
console.log("Младше 20:", young);

///  ЗАДАНИЕ 5
const short = students.map(function (s) {
  let sum = 0;
  for (let i = 0; i < s.grades.length; i++) {
    sum += s.grades[i];
  }
  const avg = sum / s.grades.length;

  return {
    id: s.id,
    name: s.name,
    grade: avg
  };
});
console.log("Список:", short);

///  ЗАДАНИЕ 6 тут мне помог GPT
const ages = students.map(function (s) {
  return s.age;
});
const minAge = Math.min.apply(null, ages);
const maxAge = Math.max.apply(null, ages);
console.log("Разница возраста:", maxAge - minAge);
///   ЗАДАНИЕ 7
const grads = students.filter(function (s) {
  return s.isGraduated === true;
});
console.log("Выпускников:", grads.length);
///  ЗАДАНИЕ 8
const reversed = students.slice().reverse();
console.log("Перевёрнутый:", reversed);
