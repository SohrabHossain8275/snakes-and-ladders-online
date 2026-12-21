// Construct Single Node
class Node {
  constructor(data, next = null) {
    this.data = data;
    this.next = next;
  }
}

export class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  // Insert first node
  insertFirst(data) {
    const node = new Node(data);

    if (!this.head) {
      this.head = node;
      node.next = this.head; // Point to itself
    } else {
      let current = this.head;
      // Find the tail node
      while (current.next !== this.head) {
        current = current.next;
      }
      node.next = this.head;
      this.head = node;
      current.next = this.head; // Update tail to point to new head
    }

    this.size++;
  }

  // Insert last node
  insertLast(data) {
    const node = new Node(data);

    if (!this.head) {
      this.head = node;
      node.next = this.head; // Point to itself
    } else {
      let current = this.head;
      // Find the tail node
      while (current.next !== this.head) {
        current = current.next;
      }
      current.next = node;
      node.next = this.head; // Point new tail back to head
    }

    this.size++;
  }

  // Insert at index
  insertAt(data, index) {
    if (index < 0 || index > this.size) {
      return;
    }

    if (index === 0) {
      this.insertFirst(data);
      return;
    }

    if (index === this.size) {
      this.insertLast(data);
      return;
    }

    const node = new Node(data);
    let current = this.head;
    let previous;
    let count = 0;

    while (count < index) {
      previous = current;
      count++;
      current = current.next;
    }

    node.next = current;
    previous.next = node;

    this.size++;
  }

  // Get at index
  getAt(index) {
    if (index < 0 || index >= this.size || !this.head) {
      return null;
    }

    let current = this.head;
    let count = 0;

    while (count < index) {
      current = current.next;
      count++;
    }
    
    return current.data;
  }

  // Remove at index
  removeAt(index) {
    if (index < 0 || index >= this.size || !this.head) {
      return;
    }

    let current = this.head;

    // Remove first
    if (index === 0) {
      if (this.size === 1) {
        this.head = null;
      } else {
        // Find the tail so we can update its next pointer
        let tail = this.head;
        while (tail.next !== this.head) {
          tail = tail.next;
        }
        this.head = current.next;
        tail.next = this.head;
      }
    } else {
      let previous;
      let count = 0;

      while (count < index) {
        count++;
        previous = current;
        current = current.next;
      }

      previous.next = current.next;
    }

    this.size--;
  }

  // Clear list
  clearList() {
    this.head = null;
    this.size = 0;
  }

  // Print list data
  printListData() {
    if (!this.head) return;

    let current = this.head;

    // Use a do...while loop so it runs at least once before hitting head again
    do {
      console.log(current.data);
      current = current.next;
    } while (current !== this.head);
  }
}