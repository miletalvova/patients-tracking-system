class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(value) {
    this.items.push(value);
  }

  dequeue() {
    if (this.isEmpty()) return null;
    return this.items.shift();
  }

  nextInLine() {
    if (this.items.length === 0) return null;
    return this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  print() {
    if (this.isEmpty()) {
      console.log("Queue is empty");
      return;
    }
    const queueString = this.items.join(" -> ");
    console.log(queueString);
    return queueString;
  }
}

module.exports = Queue;
