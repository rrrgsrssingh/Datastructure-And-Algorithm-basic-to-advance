// Linked List Node ka Structure
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

function reverseList(head) {
    let prev = null;
    let curr = head;
    let next = null;

    while (curr !== null) {
        next = curr.next;  // 1. Aage ka rasta save karein
        curr.next = prev;  // 2. Link ko ulta ghumayein (pointer reverses)
        
        // 3. Pointers ko ek-ek kadam aage badhayein
        prev = curr;       
        curr = next;       
    }

    // Jab loop khatam hoga, toh 'prev' hamara naya head ban chuka hoga
    return prev;
}

// ---- Testing the Code ----
// Ek temporary list banate hain: 1 -> 2 -> 3 -> null
const head = new ListNode(1, new ListNode(2, new ListNode(3)));

console.log("Original Head:", head.val); // 1

const reversedHead = reverseList(head);
console.log("New Reversed Head:", reversedHead.val); // 3 (Ab list ho gayi: 3 -> 2 -> 1 -> null)