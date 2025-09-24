document.addEventListener("DOMContentLoaded", () => {
    const dropdown = document.getElementById("days");
    const checklistDiv = document.getElementById("checklist");


    const tasks = {
        monday: [
            "Vacuum and Disinfect Sinks in Kindergarten rooms",
            "Vacuum and Disinfect/Remove Hard Water Sinks <span class='emphasis'>East</span> Classsrooms",
            "Vestibule Windows",
            "Vacuum Front Entrance",
            "Vacuum Office Area",
            "Vacuum Teacher Workroom",
            "Vacuum Conference Room"],
        tuesday: [
            "Vacuum and Disinfect Sinks in Kindergarten rooms",
            "Vacuum and Disinfect/Remove Hard Water Sinks <span class='emphasis'>West</span> Classsrooms",
            "Vestibule Windows"],
        wednesday: [
            "Vacuum and Disinfect Sinks in Kindergarten rooms",
            "Vacuum and Disinfect/Remove Hard Water Sinks <span class='emphasis'>East</span> Classsrooms",
            "Vestibule Windows",
            "Vacuum Front Entrance",
            "Vacuum Office Area",
            "Vacuum Teacher Workroom",
            "Vacuum Conference Room"],
        thursday: [
            "Vacuum and Disinfect Sinks in Kindergarten rooms",
            "Vacuum and Disinfect/Remove Hard Water Sinks <span class='emphasis'>West</span> Classsrooms",
            "Vestibule Windows"],
        friday: [
            "Vacuum Kindergarten rooms",
            "Vacuum <span class='emphasis'>ALL</span> classrooms (skip sinks on fridays)",
            "Vestibule Windows"],
    }

    function renderChecklist(day) {
        checklistDiv.innerHTML = "";
        tasks[day].forEach(task => {
            const label = document.createElement("label");
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            label.appendChild(checkbox); // add checkbox element to label
            const text = document.createElement("span");
            text.innerHTML = " " + task;

            label.appendChild(text); // add task text to label
            checklistDiv.appendChild(label); // add label element
            //checklistDiv.appendChild(document.createElement("br")); // add break

        });
    }

    renderChecklist(dropdown.value)
    dropdown.addEventListener("change", () => { renderChecklist(dropdown.value) })
});