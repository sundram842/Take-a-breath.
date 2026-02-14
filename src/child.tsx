import React from "react";

export const Child = React.memo(({ onClick, name }: { onClick: () => void, name: string }) => {
  console.log("Child Rendered", name);
  return <button onClick={onClick}>Child Button</button>;
});