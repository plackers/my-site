
const btn = document.querySelector('.button');
const btn1 = document.querySelector('.button1');
const btn2 = document.querySelector('.button2');

const input = document.getElementById('input1');
const list = document.getElementById('list');

// Add a link
function print() {
    const link = input.value.trim();

    if (link === "") {
        return;
    }

    // Check if the link is a YouTube URL
    if (!link.includes("youtube.com") && !link.includes("youtu.be")) {
        alert("Please enter a valid YouTube link.");
        return;
    }

    // Create a new list item
    const newItem = document.createElement('li');

    newItem.textContent = link;

    list.appendChild(newItem);

    // Clear input
    input.value = "";
}

// Add button
btn1.addEventListener('click', print);

// Enter key
input.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        print();
    }
});

// Clear button
function remove() {
    list.innerHTML = "";
}

btn2.addEventListener('click', remove);

// Download button
function download() {

    const links = Array.from(list.querySelectorAll('li'))
        .map(li => li.textContent);

    if (links.length === 0) {
        alert("Add at least one link first.");
        return;
    }

    const blob = new Blob(
        [links.join('\n') + '\n'],
        { type: 'text/plain' }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');

    a.href = url;
    a.download = 'ezplaylist.txt';

    document.body.appendChild(a);
    a.click();

    a.remove();

    URL.revokeObjectURL(url);
}

btn.addEventListener('click', download);
