// ------------------------
// Problem 1: Sum of distinct elements
// ------------------------

let set1 = [3, 1, 7, 9];
let set2 = [2, 4, 1, 9, 3];
let sum = 0;

// Elements in set1 not in set2
for (let i = 0; i < set1.length; i++) {
    if (!set2.includes(set1[i])) {
        sum += set1[i];
    }
}

// Elements in set2 not in set1
for (let i = 0; i < set2.length; i++) {
    if (!set1.includes(set2[i])) {
        sum += set2[i];
    }
}

console.log("Problem 1: Sum of distinct elements =", sum); // Output: 13

// ------------------------
// Problem 2: Dot product and orthogonal vectors
// ------------------------

// Dot product function
function dot_product(v1, v2) {
    let ps = 0;
    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }
    return ps;
}

// Example vectors
let vectors = [
    {v1: [1, 2, 3], v2: [3, -6, 3]},  // orthogonal
    {v1: [1, 0, 0], v2: [0, 1, 1]}    // not orthogonal
];

// Check orthogonality
for (let pair of vectors) {
    let ps = dot_product(pair.v1, pair.v2);
    console.log("Dot product:", ps);
    if (ps === 0) {
        console.log("Vectors are orthogonal");
    } else {
        console.log("Vectors are NOT orthogonal");
    }
    console.log("-----");
}
