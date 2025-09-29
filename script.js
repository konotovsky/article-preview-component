"use strict";

let btn = document.getElementById("share");
let shareBlock = document.getElementById("shareBlock");

btn.addEventListener("click", function () {
  shareBlock.classList.toggle("open");
  btn.classList.toggle("author__share--active");
});
