function isValid(s) {
    const stack = [];
    const pairs = {
        ')': '(',
        ']': '[',
        '}': '{'
    };
    
    for (let char of s) {
        if (pairs[char]) {
            if (stack.length === 0 || stack.pop() !== pairs[char]) {
                return false;
            }
        } else if (char === '(' || char === '[' || char === '{') {
            stack.push(char);
        } else {
            return false;
        }
    }
    
    return stack.length === 0;
}

// Тесты
console.log(isValid("()"));       // true
console.log(isValid("()[]{}"));   // true
console.log(isValid("(]"));       // false
console.log(isValid("([)]"));     // false
console.log(isValid("{[]}"));     // true
console.log(isValid(""));         // true (пустая строка)
