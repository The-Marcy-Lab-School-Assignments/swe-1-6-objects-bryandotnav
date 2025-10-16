const coolGreeting = (person) => {
    if(person.isCool){
      return `What is UP ${person.name.toUpperCase()}? How you been doin'?`
    }  
    return `Greetings ${person.name}, how have you been lately?`;
};

const haveBirthday = (person) => {
    person.age += 1
};

const becomeSecretAgent = (person,spyHandle) => {
  const key = "spyHandle";
  person[key] = spyHandle;
  delete person.name;
};

const carMaker = (name, maker, year, needsOilChange) => {
  const car={
    name: name,
    maker: maker,
    year: year,
    needsOilChange: false,
  };
  return car;
};

const weAreNotFriends = (person) => {
  return person.friends.pop();
};

const listHobbies = (person) => {
  for(let i=0; i<person.hobbies.length;i++){
    console.log(`${person.name} likes ${person.hobbies[i]}.`);
  }
};

const getNextOpponent = (team) => {
  if(team.matches.length === 0){
    return null;
  }
  return team.matches[0].teamName;
};

const listAllKeys = (object) => {
  return Object.keys(object);
};

const listAllValues = (object) => {
  return Object.values(object);
};

const convertToMatrix = (arr) => {
  if (arr.length === 0) return [];
  const keys = Object.keys(arr[0]);
  const values = arr.map(obj => Object.values(obj));
  return [keys].concat(values);
};

module.exports = {
  coolGreeting,
  haveBirthday,
  becomeSecretAgent,
  carMaker,
  weAreNotFriends,
  listHobbies,
  getNextOpponent,
  listAllKeys,
  listAllValues,
  convertToMatrix,
};
