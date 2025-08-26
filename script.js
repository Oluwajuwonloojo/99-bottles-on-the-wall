for (let index = 99; index >= 0; index--) {
    if (index > 1) {
        show.innerHTML += `<br>${index} bottles of beer on the wall, ${index} bottles of beer.<br>`;
        show.innerHTML += `Take one down and pass it around, ${index - 1} ${index - 1 === 1 ? 'bottle' : 'bottles'} of beer on the wall.<br><br>`;
    } else if (index === 1) {
        show.innerHTML += `1 bottle of beer on the wall, 1 bottle of beer.<br>`;
        show.innerHTML += `Take one down and pass it around, no more bottles of beer on the wall.<br><br>`;
    } else {
        show.innerHTML += `No more bottles of beer on the wall, no more bottles of beer.<br>`;
        show.innerHTML += `Go to the store and buy some more, 99 bottles of beer on the wall.<br><br>`;
    }
}
