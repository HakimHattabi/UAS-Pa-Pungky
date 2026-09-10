// Add auth headers to all fetch requests
function getHeaders() {
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`
    };
}

async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/products`, {
            headers: getHeaders()
        });
        const result = await response.json();
        // ... rest same
    } catch (error) {
        console.error('Error:', error);
    }
}

async function saveProduct(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    const id = data.id;
    delete data.id;

    try {
        const url = id ? `${API_URL}/products/${id}` : `${API_URL}/products`;
        const method = id ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method: method,
            headers: getHeaders(),
            body: JSON.stringify(data)
        });

        const result = await response.json();
        // ... rest same
    } catch (error) {
        console.error('Error:', error);
    }
}

// ... (other functions with auth headers)