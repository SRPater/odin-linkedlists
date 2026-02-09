import LinkedList from "./linkedList.js";

const list = new LinkedList();

console.log("Testing all functions on empty list");
console.log(`size(): ${list.size()}`);
console.log(`head(): ${list.head()}`);
console.log(`tail(): ${list.tail()}`);
console.log(`at(index): ${list.at(2)}`);
console.log(`pop(): ${list.pop()}`);
console.log(`contains(value): ${list.contains("dog")}`);
console.log(`findIndex(value): ${list.findIndex("dog")}`);
console.log(`toString(): ${list.toString()}`);
console.log("");

console.log("Appending 6 items: dog, cat, parrot, hamster, snake, turtle");
list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(`Size: ${list.size()}, head: ${list.head()}, tail: ${list.tail()}`);
console.log(`List: ${list.toString()}`);
console.log("");

console.log("Prepending 1 item: guinea pig");
list.prepend("guinea pig");

console.log(`Size: ${list.size()}, head: ${list.head()}, tail: ${list.tail()}`);
console.log(`List: ${list.toString()}`);
console.log("");

console.log(`Value at existing index 3: ${list.at(3).value}`);
console.log(
  `Value at non-existing index 17: ` +
  `${list.at(17) ? list.at(17).value : undefined}`
);
console.log("");

console.log(`Popping item: ${list.pop()}`);
console.log(`List: ${list.toString()}`);
console.log("");

console.log(`Contains existing value "cat": ${list.contains("cat")}`);
console.log(`Contains non-existing value "goat": ${list.contains("goat")}`);
console.log("");

console.log(`Index of existing value "parrot": ${list.findIndex("parrot")}`);
console.log(`Index of non-existing value "cow": ${list.findIndex("cow")}`);
console.log("");

console.log("Inserting 'sheep' and 'cow' at index 3");
list.insertAt(3, "sheep", "cow");
console.log(`List: ${list.toString()}`);
console.log("");

console.log("Removing node at index 5");
list.removeAt(5);
console.log(`List: ${list.toString()}`);
