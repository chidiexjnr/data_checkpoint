function sumOfDistinctElements(set1, set2) {
    let sum = 0;
    let found;

    // Check elements of set1 not in set2
    for (let i = 0; i < set1.length; i++) {
        found = false;
        for (let j = 0; j < set2.length; j++) {
            if (set1[i] === set2[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            sum += set1[i];
        }
    }

    // Check elements of set2 not in set1
    for (let i = 0; i < set2.length; i++) {
        found = false;
        for (let j = 0; j < set1.length; j++) {
            if (set2[i] === set1[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            sum += set2[i];
        }
    }

    return sum;
}

// Example
let set1 = [3, 1, 7, 9];
let set2 = [2, 4, 1, 9, 3];

console.log("Sum of distinct elements:", sumOfDistinctElements(set1, set2));
// Output: 13







function dot_product(v1, v2, result) {
    result.ps = 0;

    for (let i = 0; i < v1.length; i++) {
        result.ps += v1[i] * v2[i];
    }
}





function areOrthogonal(v1, v2) {
    let result = { ps: 0 };

    dot_product(v1, v2, result);

    if (result.ps === 0) {
        return true;
    } else {
        return false;
    }
}

// Example
let v1 = [1, 2, -1];
let v2 = [2, 1, 4];

console.log("Are vectors orthogonal?", areOrthogonal(v1, v2));
function dotProduct(v1, v2) {
    let ps = 0;

    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }

    return ps;
}





function areOrthogonalUsingFunction(v1, v2) {
    return dotProduct(v1, v2) === 0;
}

// Example
console.log(
    "Are vectors orthogonal (function version)?",
    areOrthogonalUsingFunction([1, -1], [1, 1])
);
