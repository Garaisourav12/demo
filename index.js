function isEven(number) {
    if(number % 2 === 0) {
        return true;
    } 
    return false;
}

const not = (cb) => {
    return (...params) => {
        return !cb(...params);
    }
}

const isOdd = not(isEven)

isOdd();
// new code