const express = require("express");
const fs = require("fs");
const validator = require("./helpers/validator");
const tasksData = require('../Task-Api/task.json');
const path = require("path");

const app = express();
app.use(express.json());

// const TASKS_FILE = "./task.json";

let port = 3000;    // assigning port to an app then listening to that app using app.listen

app.get('/', function(req , res) {
    return res.status(200).send('Welcome to my Task-Manager');
});

app.get('/tasks' , function(req , res) {
    return res.status(200).send(tasksData);
});

app.get('/tasks/:id' , function (req , res){
    let taskIdPassed = req.params.id;
    let taskdata = tasksData.tasks;
    let result = taskdata.filter(val => val.id == taskIdPassed);

    return res.status(200).send(result);
});

app.post('/tasks' , function(req , res){
    let taskDetails = req.body;
    if(validator.validateTaskInfo(taskDetails , tasksData)){
        let taskDataModified = JSON.parse(JSON.stringify(tasksData));
        taskDataModified.tasks.push(taskDetails);
        let writePath = path.join(__dirname , '.' , 'task.json');
       // console.log(taskDataModified);
        fs.writeFileSync(writePath , JSON.stringify(taskDataModified) , {encoding: 'utf-8' , flag: 'w'});
        return res.status(200).send('Task info has been added');
    } else{
        return res.status(400).send("Request you send has something incorrect");
    }
});

app.put('/tasks/:id', function (req, res) {
    let taskId = parseInt(req.params.id);
    let updatedDetails = req.body;

    // Validate if title, description, completed fields are valid
    if (!updatedDetails.title || !updatedDetails.description) {
        return res.status(400).send("Title and description cannot be empty");
    }

    if (updatedDetails.completed !== undefined && typeof updatedDetails.completed !== "boolean") {
        return res.status(400).send("Completed must be boolean (true/false)");
    }

    // Make copy of tasks
    let taskDataModified = JSON.parse(JSON.stringify(tasksData));

    let taskIndex = taskDataModified.tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).send("Task not found");
    }

    // Update the task
    taskDataModified.tasks[taskIndex] = {
        ...taskDataModified.tasks[taskIndex],
        title: updatedDetails.title,
        description: updatedDetails.description,
        completed: updatedDetails.completed
    };

    // Write back to task.json
    let writePath = path.join(__dirname, '.', 'task.json');
    fs.writeFileSync(writePath, JSON.stringify(taskDataModified, null, 2), { encoding: 'utf-8', flag: 'w' });

    return res.status(200).send("Task updated successfully");
});


app.delete('/tasks/:id', function (req, res) {
    let taskId = parseInt(req.params.id);

    // copy of tasks
    let taskDataModified = JSON.parse(JSON.stringify(tasksData));

    let taskIndex = taskDataModified.tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).send("Task not found");
    }

    // Remove the task
    taskDataModified.tasks.splice(taskIndex, 1);

    // Save updated data to task.json
    let writePath = path.join(__dirname, '.', 'task.json');
    fs.writeFileSync(writePath, JSON.stringify(taskDataModified, null, 2), {
        encoding: 'utf-8',
        flag: 'w'
    });

    return res.status(200).send(`Task with id ${taskId} deleted successfully.`);
});


app.listen(port, (err) => {
    if(err){
        console.log('Some error encountered');
    }
    else {
        console.log('Servver started on port 3000');
    }
});