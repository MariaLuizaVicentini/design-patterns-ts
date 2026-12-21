export class Logs {
    private static _instance: Logs | null = null;

    private constructor() { }

    static get instance(): Logs {
        if (Logs._instance === null) {
            Logs._instance = new Logs();
        }

        return Logs._instance;
    }

    
};
