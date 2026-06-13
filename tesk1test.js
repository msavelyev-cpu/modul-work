function summarizeNumbers(numbers) {
    let sum = 0;
    let evenCount = 0;
    let max = numbers[0];

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];

        if (numbers[i] % 2 === 0) {
            evenCount++;
        }

        if (numbers[i] > max) {
            max = numbers[i];
        }
    }

    return {
        count: numbers.length,
        sum,
        evenCount,
        max,
        category: numbers.length === 0
            ? "empty"
            : sum > 0
                ? "positive"
                : "non-positive"
    };
}

console.log(summarizeNumbers([4, 7, 2, 9]));
console.log(summarizeNumbers([]));