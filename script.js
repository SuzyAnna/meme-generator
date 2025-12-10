document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const memeForm = document.getElementById('meme-form');
    const imageInput = document.getElementById('image-input');
    const topTextInput = document.getElementById('top-text');
    const bottomTextInput = document.getElementById('bottom-text');
    const memesContainer = document.getElementById('memes-container');
    
    // Handle form submission
    memeForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const imageUrl = imageInput.value.trim();
        const topText = topTextInput.value.trim();
        const bottomText = bottomTextInput.value.trim();
        
        // Validate form (HTML5 validation handles required fields)
        if (!imageUrl || !topText || !bottomText) {
            alert('All fields are required!');
            return;
        }
        
        // Create meme
        createMeme(imageUrl, topText, bottomText);
        
        // Clear form fields
        memeForm.reset();
    });
    
    // Function to create and append a meme to the DOM
    function createMeme(imageUrl, topText, bottomText) {
        // Create meme container div
        const memeDiv = document.createElement('div');
        memeDiv.className = 'meme';
        
        // Create meme content div (holds image and text)
        const memeContent = document.createElement('div');
        memeContent.className = 'meme-content';
        
        // Create image element
        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = 'Meme image';
        
        // Handle image load error
        img.onerror = function() {
            alert('Failed to load image. Please check the URL and try again.');
            memeDiv.remove();
        };
        
        // Create top text element
        const topTextDiv = document.createElement('div');
        topTextDiv.className = 'meme-text meme-text-top';
        topTextDiv.textContent = topText.toUpperCase();
        
        // Create bottom text element
        const bottomTextDiv = document.createElement('div');
        bottomTextDiv.className = 'meme-text meme-text-bottom';
        bottomTextDiv.textContent = bottomText.toUpperCase();
        
        // Create delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Remove';
        deleteBtn.addEventListener('click', function() {
            memeDiv.remove();
        });
        
        // Assemble meme
        memeContent.appendChild(img);
        memeContent.appendChild(topTextDiv);
        memeContent.appendChild(bottomTextDiv);
        memeDiv.appendChild(memeContent);
        memeDiv.appendChild(deleteBtn);
        
        // Add meme to container
        memesContainer.appendChild(memeDiv);
    }
});
