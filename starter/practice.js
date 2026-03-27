const orders = [
  { id: 1, customer: 'John', total: 120, status: 'completed' },
  { id: 2, customer: 'Sarah', total: 80, status: 'pending' },
  { id: 3, customer: 'Mike', total: 200, status: 'completed' },
  { id: 4, customer: 'Anna', total: 50, status: 'cancelled' },
  { id: 5, customer: 'Tom', total: 150, status: 'completed' },
];

const allCompletedOrders = function (state) {
  return state.filter(order => order.status === 'completed');
};

console.log(allCompletedOrders(orders));

const allNames = function (state) {
  const newMap = state.map(order => order.customer);
  return newMap;
};
console.log(allNames(orders));

const totalOrder = function (state) {
  const amount = state
    .map(order => order.total)
    .reduce((acc, curr) => {
      return acc + curr;
    }, 0);
  return amount;
};
console.log(totalOrder(orders));

const totalCompletedOrder = function (state) {
  const amount = state
    .filter(order => order.status === 'completed')
    .map(order => order.total)
    .reduce((acc, curr) => {
      return acc + curr;
    }, 0);
  return amount;
};

console.log(totalCompletedOrder(orders));
