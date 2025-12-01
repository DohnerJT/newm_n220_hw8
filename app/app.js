

function getTarget(e) {
        if (!e) {
            e = window.event;
        }
        return e.target || e.srcElement;
    }

var viewInfo = document.querySelector('main');
viewInfo.addEventListener('click', displayInfo, false);

function displayInfo(e) {
    var target = getTarget(e);
    if (target.tagName == "H2") {
        var tParent = target.parentNode;
        var parentDiv = tParent.children;
        console.log(parentDiv[1]);
        if (parentDiv[1].style.display == "none") {
            parentDiv[1].style.display = "block";
        } else {
            parentDiv[1].style.display = "none";
        }
    }
}
var myList = document.querySelector("#codeBox ul");
var addBtn = document.getElementsByTagName('input')[0];

addBtn.addEventListener('click', addItem, false);

function addItem() {
    var newItem = prompt("New Item:");
    var newLI = document.createElement('li');
    var newLIText = document.createTextNode(newItem);

    var image = document.createElement('img');
    image.src = "https://s3-us-west-2.amazonaws.com/s.cdpn.io/27019/trashcanIcon.png";
    image.className = "listIcon";
    newLI.appendChild(image);

    newLI.appendChild(newLIText);
    myList.appendChild(newLI);

    newLI.querySelector('.listIcon').addEventListener('click', removeItem, false);
    newLI.addEventListener('click', CheckGray, false);
}

function AddTrashCanButtons() {
    var listItems = myList.querySelectorAll('li');

    var image = document.createElement('img');
    image.src = "https://s3-us-west-2.amazonaws.com/s.cdpn.io/27019/trashcanIcon.png";
    image.className = "listIcon";

    listItems.forEach(item => {
        item.appendChild(image.cloneNode(true));
    });

    listItems.forEach(item => {
        var icon = item.querySelector('.listIcon');
        icon.addEventListener('click', removeItem, false);
        item.addEventListener('click', CheckGray, false);
    });
}

    function removeItem(e) {
        var target = getTarget(e);
        var li = target.parentNode;
        var ul = li.parentNode;
        ul.removeChild(li);
    }

    function CheckGray(e) {
        var target = getTarget(e);
        if (target.style.backgroundColor == "gray") {
            target.style.backgroundColor = "mediumSeaGreen";
        } else {
            target.style.backgroundColor = "gray";
        }
    }


AddTrashCanButtons()
