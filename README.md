1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
getElementById: This selects an element from the DOM using its HTML ID. Since IDs must be unique, it returns only a single element.

getElementsByClassName: This selects elements using their class names. Because the same class can be used on multiple elements, it returns an HTMLCollection (similar to a list).

querySelector: This uses CSS-style selectors to find an element. It returns only the first element that matches the criteria.

querySelectorAll: Similar to querySelector, but it returns all matching elements as a static NodeList.

2. How do you create and insert a new element into the DOM?

 Selecting the parent element
let section = document.getElementById('section');

 Creating a new 'div' element
const newEl = document.createElement('div');

 Inserting the new element into the parent
section.appendChild(newEl);

3. What is Event Bubbling? And how does it work?
Event Bubbling is a process where, when an event is triggered on a child element, that event "bubbles up" to its parent, then to the grandparent, and so on, until it reaches the top of the DOM tree.

4. What is Event Delegation in JavaScript? Why is it useful?
Event Delegation is a technique where, instead of adding individual event listeners to multiple child elements, you add a single listener to their parent element. By using event bubbling, the parent can detect which child was clicked.

Why it’s useful:

It makes the code cleaner and more efficient.

You don't need to manually add listeners to every single item, especially when adding new items dynamically.

5. What is the difference between preventDefault() and stopPropagation() methods?
preventDefault(): This stops the default browser behavior associated with an event (e.g., preventing a link from opening a URL or a form from submitting).

stopPropagation(): This stops the event bubbling process. It prevents the event from traveling up to parent elements.
