const notifyAssignment = (task, user) => {
  console.log("========== Assignment Notification ==========");
  console.log(`Task: ${task.title}`);
  console.log(`Assigned To: ${user.name} (${user.email})`);
  console.log(`Status: ${task.status}`);
  console.log("============================================");
};

module.exports = { notifyAssignment };