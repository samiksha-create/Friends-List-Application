const express = require('express');

const router = express.Router();

let friends = {
    "johnsmith@gamil.com": {
        "firstName": "John",
        "lastName": "Doe",
        "DOB": "22-12-1990"
    },
    "annasmith@gamil.com": {
        "firstName": "Anna",
        "lastName": "smith",
        "DOB": "02-07-1983"
    },
    "peterjones@gamil.com": {
        "firstName": "Peter",
        "lastName": "Jones",
        "DOB": "21-03-1989"
    }
};


// GET all friends
router.get("/", (req, res) => {

    res.send(JSON.stringify(friends, null, 4));

});


// GET friend by email
router.get("/:email", (req, res) => {

    const email = req.params.email;

    if (friends[email]) {
        res.send(friends[email]);
    } 
    else {
        res.status(404).send("Friend not found");
    }

});


// POST add new friend
router.post("/", (req, res) => {

    const email = req.body.email;

    if (email) {

        friends[email] = {
            "firstName": req.body.firstName,
            "lastName": req.body.lastName,
            "DOB": req.body.DOB
        };

        res.send(
            "The user " + req.body.firstName + " Has been added!"
        );

    } 
    else {
        res.status(400).send("Email is required");
    }

});


// PUT update friend
router.put("/:email", (req, res) => {

    const email = req.params.email;

    let friend = friends[email];

    if (friend) {

        if(req.body.firstName){
            friend.firstName = req.body.firstName;
        }

        if(req.body.lastName){
            friend.lastName = req.body.lastName;
        }

        if(req.body.DOB){
            friend.DOB = req.body.DOB;
        }

        friends[email] = friend;

        res.send(`Friend with the email ${email} updated.`);

    }
    else {

        res.status(404).send("Unable to find friend!");

    }

});


// DELETE friend
router.delete("/:email", (req, res) => {

    const email = req.params.email;

    if(friends[email]){

        delete friends[email];

        res.send(`Friend with the email ${email} deleted.`);

    }
    else{

        res.status(404).send("Friend not found");

    }

});


module.exports = router;