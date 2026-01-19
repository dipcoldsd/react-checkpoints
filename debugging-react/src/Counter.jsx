function Counter(props) {
  return <h2>Count: {props.counter}</h2>;
}

export default Counter;
// corected//
function Counter({ count }) {
  return <h2>Count: {count}</h2>;
}

export default Counter;
