import MainDishBuilder from './classes/main-dish-builder';
import { MealBox } from './classes/meal-box';
import { Beans, Meat, Rice } from './classes/meals';
import VeganDishBuilder from './classes/vegam-dish-builder';

const rice = new Rice('Arroz', 5);
const beans = new Beans('Feijão', 10);
const meat = new Meat('Feijão', 20);

const mealBox = new MealBox();
mealBox.add(rice, beans, meat);

console.log(mealBox);
console.log(mealBox.getPrice());

const mainDishBuilder = new MainDishBuilder();
console.log(mainDishBuilder.getMeal());
console.log(mainDishBuilder.getPrice());

mainDishBuilder.reset();


const veganDishBuilder = new VeganDishBuilder();
const veganMeal = veganDishBuilder.makeMeal().getMeal();
console.log(veganMeal);
console.log(veganMeal.getPrice());
