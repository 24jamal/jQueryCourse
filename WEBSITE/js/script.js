$("document").ready(function () {

    $(".table_of_contents_title").waypoint(function () {
        $(".table_of_contents_title").addClass("animate__animated animate__backInLeft");

        console.log("Reach to top");
    }, { offset: "80%" });


    $("#intro").waypoint(function () {
        $("#intro").addClass("animate__animated animate__backInLeft");

        console.log("Reach to top");
    }, { offset: "80%" });



    $("#history").waypoint(function () {
        $("#history").addClass("animate__animated animate__backInLeft");

        console.log("Reach to top");
    }, { offset: "80%" });



    $("#features").waypoint(function () {
        $("#features").addClass("animate__animated animate__backInLeft");

        console.log("Reach to top");
    }, { offset: "80%" });


})

