"use strict";
/*    JavaScript 7th Edition
      Chapter 6
      Project 06-03

      Script to complete a form containing billing and shipping address information
      Author: 
      Date:   

      Filename: project06-03.js
*/


let useShip = document.getElementById("useShip");



useShip.addEventListener('click', copyShippingToBilling);

function copyShippingToBilling() { 

	if (useShip.checked){
		// Get values from shipping address fields
		let firstNameShip = document.getElementById("firstnameShip").value;
		let lastNameShip = document.getElementById("lastnameShip").value;
		let address1Ship = document.getElementById("address1Ship").value;
		let address2Ship = document.getElementById("address2Ship").value;
		let cityShip = document.getElementById("cityShip").value;
		let countryShip = document.getElementById("countryShip").value;
		let codeShip = document.getElementById("codeShip").value;

		// Set values in billing address fields
		document.getElementById("firstnameBill").value = firstNameShip;
		document.getElementById("lastnameBill").value = lastNameShip;
		document.getElementById("address1Bill").value = address1Ship;
		document.getElementById("address2Bill").value = address2Ship;
		document.getElementById("cityBill").value = cityShip;
		document.getElementById("stateBill").value = document.getElementById("stateShip").value;
		document.getElementById("countryBill").value = countryShip;
		document.getElementById("codeBill").value = codeShip;
		
		// Update the billing state dropdown based on the shipping state
		let stateship = document.getElementById("stateShip");
		let stateBill = document.getElementById("stateBill");
		stateBill.selectedIndex = stateship.selectedIndex;
		
	}
	
}
	
	//checks for all cases that the css type is text 
let formElements = document.querySelectorAll('input[type="text"]');

let fieldCount = formElements.length;

//take the error box from html document
let errorBox = document.getElementById("errorBox");

for (let i = 0; i < formElements.length; i++){
	//always show the braces around a node list
	formElements[i].addEventListener('input',showValidationError);
	
}
	
	//function to tell user they have entered all of the info fields
function showValidationError(evt){
	
	//prevents the event from happening
	evt.preventDefault();
	
	//set event target to the input the user enters
	let inputElem = evt.target;
	inputElem.classList.add('error');
	errorBox.textContent = "Complete all highlighted fields."
	
}
	




