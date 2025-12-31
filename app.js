const form = document.getElementById('medicineForm');
const reminderList = document.getElementById('reminderList');

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById('medicineName').value;
    const time = document.getElementById('medicineTime').value;

    const li = document.createElement('li');
    li.textContent = `${name} at ${time}`;
    reminderList.appendChild(li);

    scheduleNotification(name, time);
});

function scheduleNotification(name, time) {
    if("Notification" in window) {
        Notification.requestPermission().then(permission => {
            if(permission === "granted") {
                const [hours, minutes] = time.split(':');
                const now = new Date();
                const reminderTime = new Date();
                reminderTime.setHours(hours, minutes, 0, 0);

                const delay = reminderTime.getTime() - now.getTime();
                if(delay > 0) {
                    setTimeout(() => {
                        new Notification('Medicine Reminder', {
                            body: `Time to take your ${name}!`
                        });
                    }, delay);
                }
            } 
        });
    }   
}