// class Validator {
//   static validateTask(data) {
//     const { title, description, completed } = data;

//     if (!title || title.trim() === "") {
//       return "Title is required and cannot be empty";
//     }
//     if (!description || description.trim() === "") {
//       return "Description is required and cannot be empty";
//     }
//     if (completed !== undefined && typeof completed !== "boolean") {
//       return "Completed must be a boolean value (true/false)";
//     }

//     return null; // No error
//   }
// }

class validator{
    static validateTaskInfo(taskInfo , taskData){
        let valueFound = taskData.tasks.some(val => val.id == taskInfo.id);
        if(valueFound) return false;
        return true;
    }
}

module.exports = validator;