const indexDB = 
    window.indexedDB ||
    window.mozIndexedDB ||
    window.webkitIndexedDB ||
    window.msIndexedDB ||
    window.shimIndexedDB;


const request = indexDB.open("quizDatabase", 2);

request.onerror = function (event) {
    console.error("An error occuered with IndexedDB");
    console.error(event);
};

const dbPromise = new Promise((resolve, reject) => {
    request.onupgradeneeded = () => {
        const db = request.result;
    
        if (!db.objectStoreNames.contains("multiple-choice")){
            db.createObjectStore("multiple-choice", {
                keyPath: "quiz_id"
            });
        }
        
        if (!db.objectStoreNames.contains("fill-in")){
            db.createObjectStore("fill-in", {
                keyPath: "quiz_id"
            });
        }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
});
    

export async function putEntry(storeName, data){
    const db = await dbPromise;

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, "readwrite");
        const store = transaction.objectStore(storeName);
        const rq = store.put(data);

        rq.onsuccess = () => {
            resolve(rq.result);
        };

        rq.onerror = () => {
            reject(rq.error);
        };
    });
}

export async function getEntry(storeName, key) {
    const db = await dbPromise;

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, "readonly");
        const store = transaction.objectStore(storeName);
        const rq = store.get(key);

        rq.onsuccess = () => resolve(rq.result);
        rq.onerror = () => reject(rq.error);
    });

}

export async function deleteEntry(storeName, key) {
    const db = await dbPromise;

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, "readwrite");
        const store = transaction.objectStore(storeName);

        const rq = store.delete(key);

        rq.onsuccess = () => resolve();
        rq.onerror = () => reject(rq.error);

        transaction.onabort = () => reject(transaction.error);
    });
}

