const fs = require("node:fs"); // file system
const path = require("node:path"); // for path manipulation

// creates the full path to tasks.json file.
const filePath = path.join(__dirname, "tasks.json");

// --dirname It gives you the absolute path of the current file's folder
// path.join(...) Safely combines paths together

// loads tasks from tasks.json file
function loadTasks() {
    try {
        if (!fs.existsSync(filePath)) { // check if the file does not exist if so create it with an empty array
            fs.writeFileSync(filePath, "[]", "utf-8");
        }

        const data = fs.readFileSync(filePath, "utf-8"); // data stores the content of the file
        return JSON.parse(data); // read the file and parse it into a JSON object

    } catch (error) { // if there is an error catch it
        console.error("Error loading tasks:", error.message);
        return []; // return an empty array if there is an error
    }
}

// save tasks to file
function saveTasks(tasks) {
    try { // try to save the tasks to the file
        fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2), "utf-8");
    }catch (error) { // if there is an error catch it
        console.error("Error saving tasks:", error.message);
    }
}

// add a new task
function addTask(taskText) {
    if (!taskText) {
        console.log("Please enter a task");
        return;
    }

    const tasks = loadTasks();

    const newTask = { // define a new task
        id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
        text: taskText,
        done: false
    };

    tasks.push(newTask); // add the new task to the tasks array
    saveTasks(tasks); // save the updated tasks array

    console.log(`Task added: ${newTask.text}`);
}

// list all tasks
function listTasks() {
    const tasks = loadTasks(); // load tasks from file

    if (tasks.length === 0) { // if there are no tasks
        console.log("No tasks found.");
        return;
    }

    console.log("\nYour Tasks: ");
    tasks.forEach(task => { // loop through each task
        const status = task.done ? "[✅]" : "[ ]" // check if the task is done and display a checkmark if it is;
        console.log(`${status} ${task.id} ${task.text}`);
    });
}

// mark tasks as done
function markDone(taskId) {
    const tasks = loadTasks();
    const task = tasks.find((t) => t.id === Number(taskId)); // find the task with the given ID

    if (!task) { // if the task is not found return an error
        console.log(`Task with ID ${taskId} not found.`);
    }

    task.done = true; // mark the task as done
    saveTasks(tasks); // save the updated tasks array

    console.log(`Task ${taskId} marked as done.`);
}

// delete a task
function deleteTask(taskId) {
    const tasks = loadTasks();
    const updatedTasks = tasks.filter((t) => t.id !== Number(taskId)); //

    if (tasks.length === updatedTasks.length) { // if the task is not found, return an error
        console.log(`Task with ID ${taskId} not found.`);
        return;
    }

    saveTasks(updatedTasks);
    console.log(`Task ${taskId} deleted.`);
}

// clear al tasks
function clearTasks() {
    saveTasks([]); // save an empty array to clear all tasks
    console.log("All tasks cleared.");
}

// help menu
function showHelp() {
    console.log("Available commands:");
    console.log("add <task> - Add a new task");
    console.log("list - List all tasks");
    console.log("done <id> - Mark a task as done");
    console.log("delete <id> - Delete a task");
    console.log("clear - Clear all tasks");
    console.log("help - Show this help menu");
}

// Read command line arguments
const command = process.argv[2];
const argument = process.argv.slice(3).join(" ");

const commands = {
    add: () => addTask(argument),
    list: () => listTasks(),
    done: () => markDone(process.argv[3]),
    delete: () => deleteTask(process.argv[3]),
    clear: () => clearTasks(),
    help: () => showHelp(),
};

// Execute command
(commands[command] || commands.help)();