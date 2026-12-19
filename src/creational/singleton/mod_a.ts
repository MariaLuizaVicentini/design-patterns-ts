import { MyDatabaseClassic } from './db/my-database-classic';


const myDatabaseClassic = MyDatabaseClassic.getInstance();
myDatabaseClassic.add({ name: 'malu', age: 23 });
myDatabaseClassic.add({ name: 'amelia', age: 15 });
myDatabaseClassic.add({ name: 'joao', age: 45 });
myDatabaseClassic.add({ name: 'lucas', age: 26 });

export { myDatabaseClassic };
