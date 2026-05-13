
console.log("Welcome to jQuery Starter...");

$("document").ready(function () {
    console.log("Document is ready");
})

// $("p.second").hide();
//which select p tag with class second

// $("#third").hide();

// $("#btn-submit").click(function () {
//     console.log("button is clicked");
//     $("#third").slideToggle();
// });

$(document).ready(function () {
    $("#btn-submit").click(function () {
        $(".box").animate({
            width: "200px",
            height: "200px",
            fontSize: "20px"
        }, slow);
    });
})


$(document).ready(function () {
    $("#btn-addcolor").click(function () {
        console.log("Add Color triggered...")

        let colour = $("div.box").css("background-color");
        console.log(colour);
        $("#third").css({ "backgroundColor": "black", "color": colour });
    });
})




$(document).ready(function () {
    $("#btn-addclass").click(function () {

        $(".second").toggleClass("box");
    });
})


$(document).ready(function () {
    $("#text-submit").click(function () {

        console.log("setting text...");
        $("#third").text("This is Jquery tutorial");
        console.log($("#third").text());
        console.log("setting html...");
        console.log($(".second").html());
        $("#third").html("<em>This is Jquery tutorial</em>");
        console.log("setting val...");
        console.log($("#text-submit").val("NEW_BTN"));

        console.log($("#text-submit").val());
        console.log("show attr...");

        console.log($("#text-submit").attr("type"));
    });
})


$("body").keydown((event) => {
    if (event.which == 83) {
        console.log("show");
        $("p").eq(2).show(2000);
    }
    if (event.which == 72) {
        console.log("hide");

        $("p").eq(2).hide(2000);
    }
})


$("document").ready(function () {

    $('input').focus(function () {
        console.log("Hello2");

        $(this).css("background-color", "tomato");
    });

    $('input').blur(function () {
        console.log("hi2");

        $(this).css("background-color", "");
    });

    $('input').change(function () {
        console.log($(this).val());

        $(this).css("background-color", "");
    });

    $('#form-input').submit(function (event) {
        event.preventDefault();
        console.log($(this).val());

        console.log("Form successfully submitted");

    });


});


$("document").ready(function () {

    $("#output").load("sample.txt", function (response, statusTxt, xhr) {

        if (statusTxt === "success") alert("Success");

        if (statusTxt === "error") alert(`error : ${xhr.statusText}`);
        console.log(response);
        console.log(statusTxt);
        console.log(xhr);
    })
});




$("document").ready(function () {


    console.log("ffff");
    $.get("https://jsonplaceholder.typicode.com/users", function (data, status) {

        console.log(data);
        console.log(status);
    });

    $.post("https://jsonplaceholder.typicode.com/users", { "title": "this is title", "body": "this is body" }, function (data, status) {

        console.log(data);
        console.log(status);
    })
});
