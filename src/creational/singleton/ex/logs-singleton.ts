import { LogRecorder } from './logs-module';

export class LogsSingleton {
    private static _instance: LogRecorder | null = null;

    private constructor() {}

    static get instance(): LogRecorder {
        if (LogsSingleton._instance === null) {
            LogsSingleton._instance = new LogRecorder();
        }

        return LogsSingleton._instance;
    }
};
