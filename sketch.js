class ANIMAL {
  //special function that takes incoming parameters
  constructor(breed="human", name="nobody",lang="silence"){
    //personal properties
    this.breed= breed
    this.name=name
    this.language=lang
  }
  
  //personal function
  talk() {
    print(this.language);
  }
  
  expressYourself() {
  //string concotention example
  print("Hey, I'm " + this.breed, "I say " + this.language)
}
}

function setup() {
 //create squirrel
  let squirrel = new ANIMAL ("squirrel","stufu","squeak")
  //let them talk
  squirrel.talk();
  squirrel.expressYourself();
}

