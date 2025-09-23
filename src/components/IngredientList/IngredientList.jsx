const IngredientList = ({ ingredients, addToBurger }) => {
  return (
    <ul>
      {ingredients.map((ingredient, index) => (
        <div key={index}>
          <li>{ingredient.name}</li>
          <button onClick={() => addToBurger(ingredient)}>Add</button>
        </div>
      ))}
    </ul>
  );
};

export default IngredientList;
