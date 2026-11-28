const indexDB = 
    window.indexedDB ||
    window.mozIndexedDB ||
    window.webkitIndexedDB ||
    window.msIndexedDB ||
    window.shimIndexedDB;


const request = indexDB.open("quizDatabase", 1);

request.onerror = function (event) {
    console.error("An error occuered with IndexedDB");
    console.error(event);
};

request.onupgradeneeded = () => {
    const db = request.result;

    db.createObjectStore("multiple-choice", {
        keyPath: "quiz_id",
    });
};


request.onsuccess = () => {
    const db = request.result;
}
    

function putEntry(db, storeName, data){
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

function getEntry(db, storeName, key) {
    const transaction = db.transaction(storeName, "readonly");
    const store = transaction.objectStore(storeName);
    const rq = store.get(key);
    
    return new Promise((resolve, reject) => {
        rq.onsuccess = () => resolve(rq.result);
        
        rq.onerror = () => reject(rq.error);
    });
}

function deleteEntry(db, storeName, key) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, "readwrite");
        const store = transaction.objectStore(storeName);

        const request = store.delete(key);

        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);

        transaction.onabort = () => reject(transaction.error);
    });
}

export function putMC(quizId, answers){
    const db = request.result;
    
    putEntry(db, "multiple-choice", 
                {quiz_id: quizId, 
                 answers: answers});
}


export async function getMC(quizId){
    const db = request.result;
    const data =  await getEntry(db, "multiple-choice", quizId);
    if (!data) return null;
    return data.answers;
}

export function deleteMC(quizId){
    const db = request.result;
    deleteEntry(db, "multiple-choice", quizId);
}
