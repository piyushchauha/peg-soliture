    let selected = "";

    function createTable() {
      let table = document.createElement("table");
      table.id = "table";
      let tbody = document.createElement("tbody");
      for (let i = 0; i < 7; i++) {
        let tr = document.createElement("tr");
        for (let j = 0; j < 7; j++) {
          if (
            (i < 2 && j < 2) ||
            (i < 2 && j > 4) ||
            (i > 4 && j < 2) ||
            (i > 4 && j > 4)
          ) {
            let td1 = document.createElement("td");
            td1.id = "td1";
            tr.append(td1);
          } else {
            let td = document.createElement("td");
            let div = document.createElement("div");

            if (i === 3 && j === 3) {
              div.classList.add("mydiv", "white");
            } else {
              div.classList.add("mydiv", "black");
            }
            div.addEventListener("click", handleClick);
            div.dataset.col = j;
            div.dataset.row = i;
            td.append(div);
            tr.append(td);
          }
        }
        tbody.append(tr);
        table.append(tbody);
        displaytable.append(table);
      }
    }

    function handleClick(e) {
      let div = e.target;
      let row = parseInt(div.dataset.row);
      let col = parseInt(div.dataset.col);
console.log(row,col);

      if (div.classList.contains("black")) {
        if (!selected) {
          selected = div;
          selected.classList.add("toggle");
        } else {
          if (selected === div) {
            selected.classList.remove("toggle");
            selected = "";
          } else {
            selected.classList.remove("toggle");
            selected = div;
            selected.classList.add("toggle");
          }
        }
      }

      if (div.classList.contains("white")) {
        let selectedrow = parseInt(selected.dataset.row);
        let selectedcol = parseInt(selected.dataset.col);

        rowdif = Math.abs(row - selectedrow);
        coldif = Math.abs(col - selectedcol);

        if ((rowdif === 2 && coldif === 0) || (rowdif === 0 && coldif === 2)) {
          midrow = (row + selectedrow) / 2;
          midcol = (col + selectedcol) / 2;
          let midval = document.querySelector(
            `div[data-row="${midrow}"][data-col="${midcol}"]`
          );

          if (midval && midval.classList.contains("black")) {
            midval.classList.remove("black");
            midval.classList.add("white");
            selected.classList.remove("black");
            selected.classList.add("white");
            div.classList.remove("white");
            div.classList.add("black");
            selected.classList.remove("toggle");
            selected = "";
              checkWin();
          } else {
            selected.classList.remove("toggle");
            selected = "";
          }
        } else {
          selected.classList.remove("toggle");
          selected = "";
        }
      }
    }
   
    function checkWin(){
      let blackdiv=document.querySelectorAll('.black');
      if(blackdiv===1){

      alert("you have won");
      }
    
    
      else{
        return;
      }
    }

    function restartGame(){
      let table=document.getElementById('table');
      table.remove();
      createTable()
    }
