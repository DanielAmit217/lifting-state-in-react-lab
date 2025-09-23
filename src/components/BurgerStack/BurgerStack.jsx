const BurgerStack = ({ stack, removeFromBurger }) => {
  return (
    <ul>
      {stack.map((ingredient, index) => (
        <div key={index}>
          <li>{ingredient.name}</li>
          <button onClick={() => removeFromBurger(ingredient)}>Remove</button>
        </div>
      ))}
    </ul>
  );
};

export default BurgerStack;
