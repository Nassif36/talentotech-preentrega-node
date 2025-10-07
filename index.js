

const API_URL = 'https://fakestoreapi.com/products';

const getProducts = async () => {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Error fetching products:', error);
    }
};

const getProductById = async (id) => {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Error fetching product:', error);
    }
};

const createProduct = async (title, price, category) => {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, price, category }),
        });
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Error creating product:', error);
    }
};

const updateProduct = async (id, title, price, category) => {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, price, category }),
        });
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Error updating product:', error);
    }
};

const deleteProduct = async (id) => {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        });
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Error deleting product:', error);
    }
};

// CLI logic
const [,, method, resource, ...args] = process.argv;

if (method && resource) {
    if (method === 'GET') {
        if (resource.startsWith('products/')) {
            const id = resource.split('/')[1];
            getProductById(id);
        } else if (resource === 'products') {
            getProducts();
        } else {
            console.log('Unknown GET resource');
        }
    } else if (method === 'POST' && resource === 'products') {
        const [title, price, category] = args;
        if (!title || !price || !category) {
            console.log('Usage: npm run start POST products <title> <price> <category>');
        } else {
            createProduct(title, price, category);
        }
    } else if (method === 'PUT' && resource.startsWith('products/')) {
        const id = resource.split('/')[1];
        const [title, price, category] = args;
        if (!id || !title || !price || !category) {
            console.log('Usage: npm run start PUT products/<productId> <title> <price> <category>');
        } else {
            updateProduct(id, title, price, category);
        }
    } else if (method === 'DELETE' && resource.startsWith('products/')) {
        const id = resource.split('/')[1];
        if (!id) {
            console.log('Usage: npm run start DELETE products/<productId>');
        } else {
            deleteProduct(id);
        }
    } else {
        console.log('Unknown command');
    }
} else {
    console.log('Usage: npm run start <METHOD> <RESOURCE> [args]');
}