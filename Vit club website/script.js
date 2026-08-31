class Club{

    constructor(name, founder){
        this.name = name;
        this.founder = founder;
    }

    displayClub(){
        return this.name + " founded by " + this.founder;
    }
}

class TechnicalClub extends Club{

    constructor(name, founder, domain){
        super(name, founder);
        this.domain = domain;
    }

    showDomain(){
        return this.domain;
    }
}

class CulturalClub extends Club{

    constructor(name, founder, activity){
        super(name, founder);
        this.activity = activity;
    }

    showActivity(){
        return this.activity;
    }
}

let codingClub = new TechnicalClub("Coding Club","VIT Students","Web Development");

let danceClub = new CulturalClub("Dance Club","VIT Students","Dance Competition");

console.log(codingClub.displayClub());
console.log(codingClub.showDomain());

console.log(danceClub.displayClub());
console.log(danceClub.showActivity());

function addCommittee(){
    let member = document.getElementById("committeeInput").value;

    if(member == ""){
        alert("Enter member name");
    }
    else{

        let li = document.createElement("li");

        li.innerHTML = member;

        document.getElementById("committeeList").appendChild(li);

        localStorage.setItem("committeeMember", member);

        alert("Committee Updated Successfully");
    }
}

function updateStory(){

    let story = document.getElementById("storyInput").value;

    if(story == ""){
        alert("Enter success story");
    }
    else{

        document.getElementById("storyBox").innerHTML = story;

        localStorage.setItem("successStory", story);

        alert("Story Updated Successfully");
    }
}

function sendStoryEmail(){

    let story = document.getElementById("storyBox").innerText;

    window.location.href = "mailto:students@vit.edu?subject=Club Success Story&body=" + story;
}

function addEvent(){

    let eventName = document.getElementById("eventInput").value;

    if(eventName == ""){
        alert("Enter event name");
    }
    else{

        let li = document.createElement("li");

        li.innerHTML = eventName;

        document.getElementById("eventList").appendChild(li);

        localStorage.setItem("event", eventName);

        alert("Event Added Successfully");
    }
}

let feedbackForm = document.getElementById("feedbackForm");

if(feedbackForm){

feedbackForm.addEventListener("submit", function(e){

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let phone = document.getElementById("phone").value.trim();

    if(name == ""){
        alert("Enter name");
        e.preventDefault();
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!emailPattern.test(email)){
        alert("Enter valid email");
        e.preventDefault();
        return;
         }

    let phonePattern = /^[0-9]{10}$/;

    if(!phonePattern.test(phone)){
        alert("Enter valid phone number");
        e.preventDefault();
        return;
    }

    localStorage.setItem("studentName", name);
    localStorage.setItem("studentEmail", email);

    alert("Feedback Submitted Successfully");
});
}