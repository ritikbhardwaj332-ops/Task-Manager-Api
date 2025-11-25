
class validator{
    static validateTaskInfo(taskInfo , taskData){
        let valueFound = taskData.tasks.some(val => val.id == taskInfo.id);
        if(valueFound) return false;
        return true;
    }
}

module.exports = validator;
