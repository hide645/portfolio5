'use strict';

function changeButton(){
  document.getElementById('target').textContent = '大成功！！！！';
}

document.getElementById('trigger').addEventListener('click',changeButton);
