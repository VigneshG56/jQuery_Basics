$(document).ready(function(){
    // Add a task in a list 
    $("#addTask").click(function(){
        var task = $("#taskInput").val(); 
        if(task){
            // append list items to the list
            $("#taskList").append('<li><span class="taskText">'+task+'</span>  <span class="editButton">Edit</span>   <span class="removeButton">Remove</span></li>');
            $("#taskInput").val("");
        }
    })

    // highlighting the input tag (addClass)

    $("#taskInput").focus(function(){
        $(this).addClass("highlight");
    }) 

    //removeClass

    $("#taskInput").blur(function(){
        $(this).removeClass("highlight");
    }) 

    // Mark task as completed
    $("#taskList").on("click",".taskText",function(){
        $(this).toggleClass('completed');
    })

    //remove task from the list
    $("#taskList").on("click",".removeButton",function(){
        $(this).parent().remove();
    }) 

    // Edit task text
    $("#taskList").on("click",".editButton",function(){
        var $taskText = $(this).siblings(".taskText");
        var currentText = $taskText.text();
        var newText = prompt('Edit Task:',currentText);
        if(newText){
        $taskText.text(newText);
        }
    }) 

    // Event for mouseenter
    $("#taskList").on("mouseenter",".taskText",function(){
        $(this).css("cursor","pointer");
    })

})