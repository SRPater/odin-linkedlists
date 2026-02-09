import  Node  from "./node.js";

export default class LinkedList {
  constructor() {
    this.first = null;
  }

  append(value) {
    const node = new Node(value);
    
    if (!this.first) {
      this.first = node;
    } else {
      let current = this.first;

      while (current.nextNode) {
        current = current.nextNode;
      }

      current.nextNode = node;
    }
  }

  prepend(value) {
    const node = new Node(value);

    if (this.first) {
      node.nextNode = this.first;
    }

    this.first = node;
  }

  size() {
    let count = 0;

    if (this.first) {
      count++;
      let current = this.first;

      while (current.nextNode) {
        count++;
        current = current.nextNode;
      }
    }

    return count;
  }

  head() {
    return this.first ? this.first.value : undefined;
  }

  tail() {
    if (!this.first) return undefined;

    let current = this.first;

    while (current.nextNode) {
      current = current.nextNode;
    }

    return current.value;
  }

  at(index) {
    if (!this.first) return undefined;

    let current = this.first;

    for (let i = 0; i < index; i++) {
      current = current.nextNode;
      if (!current) return undefined;
    }

    return current.value;
  }

  pop() {
    if (!this.first) return undefined;
    
    const popped = this.first;

    if (popped) {
      this.first = popped.nextNode;
    }

    return popped.value;
  }

  contains(value) {
    let current = this.first;

    while (current) {
      if (current.value === value) return true;
      current = current.nextNode;
    }

    return false;
  }

  findIndex(value) {
    let index = 0;
    let current = this.first;

    while (current) {
      if (current.value === value) return index;
      index++;
      current = current.nextNode;
    }

    return -1;
  }

  toString() {
    let string = "";

    if (this.first) {
      let current = this.first;

      while (current) {
        string += `( ${current.value} ) -> `;
        current = current.nextNode;
      }

      string += "null";
    }

    return string;
  }
}
