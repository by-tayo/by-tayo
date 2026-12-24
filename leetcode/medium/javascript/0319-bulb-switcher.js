// 319. Bulb Switcher (Medium)
// https://leetcode.com/problems/bulb-switcher/
//
// Bulb i is toggled once for each of its divisors, so it ends up on only if it
// has an odd number of divisors. Only perfect squares do, so the answer is the
// number of perfect squares from 1 to n.
//
// Time: O(1), Space: O(1)

/**
 * @param {number} n
 * @return {number}
 */
var bulbSwitch = function(n) {
    return Math.floor(Math.sqrt(n));
};
