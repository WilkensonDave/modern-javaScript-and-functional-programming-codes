'strict mode';

const budget = Object.freeze([
  { value: 250, description: 'Sold old TV 📺', user: 'jonas' },
  { value: -45, description: 'Groceries 🥑', user: 'jonas' },
  { value: 3500, description: 'Monthly salary 👩‍💻', user: 'jonas' },
  { value: 300, description: 'Freelancing 👩‍💻', user: 'jonas' },
  { value: -1100, description: 'New iPhone 📱', user: 'jonas' },
  { value: -20, description: 'Candy 🍭', user: 'matilda' },
  { value: -125, description: 'Toys 🚂', user: 'matilda' },
  { value: -1800, description: 'New Laptop 💻', user: 'jonas' },
]);

//with the Object.freeze we make the object immutable
const spendingLimit = Object.freeze({
  jonas: 1500,
  matilda: 100,
});

// budget[0].value = 68888;

// spendingLimit.jay = 200;
// console.log(spendingLimit);

const getLimit = function (limits, user) {
  const limit = limits?.[user] ?? 0;
  return limit;
};

//Impure function because it provides side effect.
//side effect means it modifies something outside of the function
//or does something other than return a value.

//this function is not longer produces side affect
// and now it is a pure function
const addExpense = function (
  state,
  limits,
  value,
  description,
  user = 'Jonas',
) {
  const cleanUser = user.toLowerCase();

  // const limit = spendingLimit[user] ? spendingLimit[user] : 0;
  const limit = getLimit(limits, cleanUser);

  return value <= limit
    ? [...state, { value: -value, description, cleanUser }]
    : state;
};

const newBudget1 = addExpense(budget, spendingLimit, 10, 'Pizza 🍕');

const newBudget2 = addExpense(
  newBudget1,
  spendingLimit,
  100,
  'Going to movies 🍿',
  'Matilda',
);
console.log(newBudget2);
const newBudget3 = addExpense(newBudget2, spendingLimit, 200, 'Stuff', 'Jay');
console.log(newBudget3);

const checkBudget = function (state, limits) {
  return state.map(entry => {
    return entry.value < -getLimit(limits, entry.user)
      ? { ...entry, flag: 'limit' }
      : entry;
  });
  // for (const entry of newBudget3) {
  //   const limit = getLimit(entry.user);
  //   if (entry.value < -limits) {
  //     entry.flag = 'limit';
  //   }
  // }
};

const finalBudget = checkBudget(newBudget3, spendingLimit);
console.log(finalBudget);

//impure because  of the console.log
const LogBigExpenses = function (state, bigLimit) {
  const bigExpenses = state
    .filter(entry => entry.value <= -bigLimit)
    .map(entry => entry.description.slice(-2))
    .join(' / ');
  console.log(bigExpenses);

  // let output = '';
  // for (const entry of budget) {
  //   output +=
  //     entry.value <= -bigLimit ? `${entry.description.slice(-2)} /` : '';
  // }
  // output = output.slice(0, -2); // Remove last '/ '
  // console.log(output);
};

console.log(budget);
console.log(budget);
LogBigExpenses(finalBudget, 500);
