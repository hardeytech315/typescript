// Step 1: Import React
import React from "react";

/*
Step 2: Define an interface for the component props.
This tells TypeScript what type of data the component expects.
Here we specify that 'name' must be a string.
*/
interface GreetingProps {
  name: string;
}

/*
Step 3: Add the type to the functional component.
React.FC<GreetingProps> tells TypeScript this is a React Functional Component
that receives props defined in GreetingProps.
*/
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

// Step 4: Export the component
export default Greeting;