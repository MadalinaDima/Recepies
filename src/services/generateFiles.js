import { writeFileSync } from "fs";

const categories = [
  "Beef",
  "Chicken",
  "Dessert",
  "Lamb",
  "Miscellaneous",
  "Pasta",
  "Pork",
  "Seafood",
  "Side",
  "Starter",
  "Vegan",
  "Vegetarian",
  "Breakfast",
  "Goat",
];
categories.forEach((name) => {
  const content = `import React from 'react'; 
    
    const ${name} = () =>{
        return <div>${name} category page < /div>;
        };

        export default ${name};
    `;

  writeFileSync(`${name}.jsx`, content);
});
