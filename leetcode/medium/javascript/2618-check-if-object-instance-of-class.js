// 2618. Check if Object Instance of Class (Medium)
// https://leetcode.com/problems/check-if-object-instance-of-class/
//
// Walk up the value's prototype chain and look for the class's prototype.
// Object.getPrototypeOf also works on primitives, so 5 counts as a Number here
// even though `5 instanceof Number` is false.
//
// Time: O(d), Space: O(1), where d is the length of the prototype chain

/**
 * @param {*} obj
 * @param {*} classFunction
 * @return {boolean}
 */
var checkIfInstanceOf = function(obj, classFunction) {
    if (obj === null || obj === undefined || typeof classFunction !== 'function') {
        return false;
    }

    let proto = Object.getPrototypeOf(obj);
    while (proto !== null) {
        if (proto === classFunction.prototype) return true;
        proto = Object.getPrototypeOf(proto);
    }

    return false;
};
