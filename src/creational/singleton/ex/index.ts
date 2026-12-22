import { LogRecorder } from './logs-module';
import { LogsSingleton } from './logs-singleton';


const recorder = new LogRecorder();

recorder.add({
    msg: 'log 1',
    createdAt: new Date(),
})

recorder.add({
    msg: 'log 2',
    createdAt: new Date(),
})

console.log('Antes da remoção');
recorder.show();

console.log('Depois da remoção');
recorder.allRemove();
recorder.show();