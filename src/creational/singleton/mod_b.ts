// import { MyDatabaseClassic } from './db/my-database-classic';
import { MyDatabaseModule } from './db/my-database-module';
import { myDatabaseClassic as myDatabaseClassicFromModA } from './mod_a';

// const myDatabaseClassic = MyDatabaseClassic.instance;
const myDatabaseClassic = MyDatabaseModule;
myDatabaseClassic.add({ name: 'roberto', age: 23 });
myDatabaseClassic.add({ name: 'juca', age: 15 });
myDatabaseClassic.add({ name: 'luiza', age: 45 });
myDatabaseClassic.add({ name: 'lekao', age: 26 });

myDatabaseClassic.show();

console.log(myDatabaseClassic == myDatabaseClassicFromModA);