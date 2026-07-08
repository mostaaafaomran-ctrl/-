function check(value) {
    const isFiniteResult = Number.isFinite(value);
    const greaterThanZero = value > 0;
    const isValid = isFiniteResult && greaterThanZero;
    console.log(`Value: ${JSON.stringify(value)} | isFinite: ${isFiniteResult} | > 0: ${greaterThanZero} | isValid: ${isValid}`);
    return isValid;
}

console.log("Testing numerical validation logic:");
check(100);
check(-50);
check(0);
check(NaN);
check(Infinity);
check("100");
check({ amount: 100 });
check([100]);
check(null);
check(undefined);
