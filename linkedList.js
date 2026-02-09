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

    return current;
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

  insertAt(index, ...values) {
    if (index < 0 || index > this.size()) {
      throw new RangeError("Index is out of bounds!");
    }

    let prev = index === 0 ? null : this.at(index - 1);
    let next = this.at(index);

    values.forEach((value) => {
      const node = new Node(value);

      if (!prev) {
        this.first = node;
      } else {
        prev.nextNode = node;
      }

      node.nextNode = next;
      prev = node;
    });
  }

  removeAt(index) {
    if (index < 0 || index > this.size()) {
      throw new RangeError("Index is out of bounds!");
    }

    const prev = index === 0 ? null : this.at(index - 1);
    const next = this.at(index + 1) || null;

    if (!prev) {
      this.pop();
    } else {
      prev.nextNode = next;
    }
  }
}
