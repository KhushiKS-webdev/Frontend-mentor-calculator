# Frontend Mentor - Calculator app solution
   
   This is a solution to the Calculator app challenge on Frontend Mentor.I built this using HTML, CSS and Javascript(vanilla) , focusing on clean logic, responsive design and smooth user interaction.


## Overview

### The challenge
The challenge wad to build fully functional Calculator app that matches a specific design.
Users should be able to:

- See the size of the elements adjust based on their device's screen size
- Perform mathmatical operations like addition, subtraction, multiplication, and division
- Adjust the color theme based on their preference

### Features
- **Multi-theme Support:**  Three distinct themes (Dark, Light and High Contrast)that users can toggle between.
-**Dynamic Formatting:** Numbers are formatted using tha Indian numbering system(`en-IN`) with commas(e.g.,`1,23,456`) for better readability.
-**Precision Logic:** Uses JavaScript `eval()` with specialized string sanitization to handle multiplication (`x`) and division operators.
-**Audio Feedback:** A subtle click sound effect added to every button to improve User Experience (UX).
-**Keyboard Support:** Fully functional via keyboard-type numbers,operators , and use 'Enter' for 
results and 'Backspace or Delete' to delete.
-**Error Handling:** Robust `try...catch` blocks to prevent crashes during invalid mathematical operations.


### Screenshot

![Main Calculator Preview](./images/Calculator-Preview.png)
![Theme1](./images/Theme1.png)
![Theme2](./images/Theme2.png)
![Theme3](./images/MobileView.png)


### Links

- Solution URL: [View Frontendmentor solution](https://www.frontendmentor.io/solutions/responsive-calculator-with-three-themes-and-sound-effects-2UUpjvUd1n)
- Live Site URL: [View Live Calculator](https://khushiks-webdev.github.io/Frontend-mentor-calculator/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (Variables) for theme switching.
- Flexbox for layout
- Indian Numbering System (en-IN) for dynamic formatting.


### What I learned

During this project, I improved my skills in handling complex string manipulations ,I learned how to add themes ,I first time tried formatting .Specifically ,I learned how to Regex to sanitize user input before evaluation:
//Example of how I handled 'x' and commas before calculation
```js
let expression=currentInput.replace(/,/g, '').replace(/x/gi, '*');
let result=eval(expression);
```      
I also Learned how to integrate audio feedback usind the Audio Object and manage the volume property for a better User Experience (UX).

some html ,css , js codes i proud of :
```html
<div class="toggle">
         <h3>Calc</h3>
         <div class="rightSide">
            <p id="one">1</p> 
            <p id="two">2</p> 
            <p id="three">3</p> 


          </div>
      </div>
```
```css
.control .box{
    width: 60px;
    height: 15px;
    border-radius: 30px;
    background-color:hsl(223, 31%, 20%) ;
    position: relative;
    margin-left: 4px;
}
body.theme2 .control .box{
    background-color:hsl(0, 5%, 81%) ;
}
body.theme3 .control .box{
    background-color:hsl(268, 71%, 12%) ;
}
```
```js
{
function formatNumber(num){
    if(num===''|| num==='error') return num;
    let str=num.toString().replace(/,/g, '')
    if(/[+\-*/x]/.test(str)){
         return num;
    }
    if(str.includes('.')){
        let parts=str.split('.')
        parts[0]=Number(parts[0]).toLocaleString('en-IN');
        return parts.join('.')
    }
    let val=Number(str)
        if(isNaN(val))  return num;
    
       return val.toLocaleString('en-IN')
}

}

```

### Continued development

In the next phase of my learning journey, I want to master the following area which I found challenging yet exciting during this project:
-**Advanced Responsive Design(Fluid Typography & Layouts):**While I made this calculator responsive,I want to move beyond basic Media Queries. I aim to learn Clamp() functions and Container Queries to create layouts that scale perfectly on any screen size without breaking.

-**Deep Dive into Regular Expressions:** Handling the input sanitization for this project was a great introduntion to Regex. I want to become proficient in writing complex patterns for form validation and data parsing to make my apps more secure and robust.

-**Complex data Formatting:** Mastering Intl.NumberFormat in depth Beyond just commas, I want to learn how to handle different currencies,percentages and unit conversions dynamically based on the user's locale.

-**State Management & Scalability:** I want to learn how to manage application state more efficiently,perhaps by moving from Vanilla Js to a framework like React, to handle more complex UI updates without re-rendering the entire DOM.

### Useful resources

**MDN Web Docs:**for deep-diving into toLocaleString() and eval() safety.
**Stack Overflow:** Helped in debugging the "NaN" issues during formatting.

### AI Collaboration

I leveraged AI assistants (like Gemini) throughout the development of this project to enhace my productivity and solve complex logical hurdles.

- What tools did you use ?
  I primarily used Gemini to assist with debugging ,code refactoring and logic explanation.

- How did you use them ?
  *Debugging:* AI helped me identify and fix the 'NaN issue that occurred during the number formatting process.

  *Logic Building:* I used AI to brainstrom the best way sanitize the input string before passind it to tha eval() function.

  *Refactoring:*It helped me reorganize my Javascript code to make the formateNumber function more robust and reusable.

- Outcome: AI helped me understand the underlying concepts of en-IN formatting and the Audio API.

## Author
- LinkedIn -[Khushi Soni] https://www.linkedin.com/in/khushi-soni-dev
- Frontend Mentor - [@KhushiKS-webdev](https://www.frontendmentor.io/profile/KhushiKS-webdev)
- GitHub - [KhushiKS-webdev](https://github.com/KhushiKS-webdev)

