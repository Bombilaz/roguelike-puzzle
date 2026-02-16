const arrCells = [];
for (let i = 0; i < 12; i++) {

    const row = [];

    for (let j = 0; j < 12; j++) {
        row.push(['closed']);
    }

    arrCells.push(row);

}

function placeMines() {
    let minesPlaced = 0;
    while (minesPlaced < 20) {
        const row = Math.floor(Math.random() * 12);
        const col = Math.floor(Math.random() * 12);
        if (arrCells[row][col][0] === 'closed') {
            arrCells[row][col][0] = 'mine';
            minesPlaced++;
        }
    }
}


function calculateNumbers() {
    for (let row = 0; row < 12; row++) {
        for (let col = 0; col < 12; col++) {
            if (arrCells[row][col][0] === 'mine') continue;
            let count = 0;

            for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                    const nr = row + dr;
                    const nc = col + dc;
                    if (nr >= 0 && nr < 12 && nc >= 0 && nc < 12 && arrCells[nr][nc][0] === 'mine') {
                        count++;
                    }
                }
            }
            arrCells[row][col][0] = count;
        }
    }
}


placeMines();
calculateNumbers();


const gameBoard = document.querySelector('.square');

arrCells.forEach((row, rowIndex) => {
    row.forEach((column, colIndex) => {
        const button = document.createElement('button');
        button.className = 'btn';
        button.onclick = () => {
            const value = arrCells[rowIndex][colIndex][0];
            if (value === 'mine') {
                button.textContent = '💣';
                button.style.backgroundColor = 'red';
                alert('Смэрть');
                setTimeout(function () { location.reload(); }, 500);

            } else {
                button.textContent = value;
                button.disabled = true;
                button.style.backgroundColor = 'grey';

            }
        };
        gameBoard.appendChild(button);
    });
    gameBoard.appendChild(document.createElement('br'));
});



console.log(arrCells);