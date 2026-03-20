// Step 1: Import React and Component
import React, { Component } from "react";

/*
Step 2: Define an interface for the component state.
This tells TypeScript what data exists in the state.
*/
interface CounterState {
  count: number;
}

/*
Step 3: Define the class component with type parameters.

Component<Props, State>

Since this component does not receive props,
we use {} for props and CounterState for state.
*/
class Counter extends Component<{}, CounterState> {

  /*
  Step 4: Initialize the state with the correct type.
  */
  state: CounterState = {
    count: 0
  };

  /*
  Step 5: Define the increment function.
  This updates the state using setState.
  */
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  /*
  Step 6: Render method returns JSX
  */
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>

        <button onClick={this.increment}>
          Increment
        </button>

      </div>
    );
  }
}

// Step 7: Export the component
export default Counter;