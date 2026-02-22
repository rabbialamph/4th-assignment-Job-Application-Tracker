## Answers to Questions

### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
Answer: getElementById only one element selects , find by id , Always one element return. getElementsByClassName multiple element selects in the same class, return HTMLCollection, its not array, but works like an array. querySelector use css selector and first matching element return. querySelectorAll use css selector and all matching element return and return nodeList.


### 2. How do you create and insert a new element into the DOM?
answer: First JavaScript with a new HTML element create Then the element in the text, attribute set (id, class) Finally, the element existing any parent element's inside is to add.


### 3. What is Event Bubbling? And how does it work?
answer: Event bubbling is when an event occurs on a child element, that event gradually climbs up to its parent > grandparent > document. How does it work? Suppose you click on a small element— First, the event of that element will run Then its parent's event will run Then its parent's parent This can go all the way up to the document. That is, event propagation is from bottom to top.


### 4. What is Event Delegation in JavaScript? Why is it useful?
answer: Event Delegation means setting an event on a parent instead of setting separate events on multiple child elements, and using that parent to handle all child events. This works because of Event Bubbling when an event occurs on a child, it goes up to the parent. Then the parent understands which child the event came from and acts accordingly. This is useful because it requires less code, has better performance, and even if new elements are added later, you don't have to set a separate event. In short, a smart way to handle multiple elements.


### 5. What is the difference between preventDefault() and stopPropagation() methods?
 answer:  preventDefault() stop default behavior, stopPropagation() event bubbling or capturing closed