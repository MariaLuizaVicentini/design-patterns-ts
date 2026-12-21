export class MyDatabaseClassic {
    private static _instance: MyDatabaseClassic | null = null;

    private constructor() {}

    static get instance(): MyDatabaseClassic {
        if (MyDatabaseClassic._instance === null) {
            MyDatabaseClassic._instance = new MyDatabaseClassic();
        }

        return MyDatabaseClassic._instance;
    }
}
