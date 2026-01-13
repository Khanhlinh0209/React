import React from "react";

const Greeting = ({ name }: { name: string }) => {
  const message = `hello ${name}`;
  return <div>{message}</div>;
};

export default Greeting;
